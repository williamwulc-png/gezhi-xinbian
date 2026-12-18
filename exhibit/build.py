"""Build the offline exhibition index. Uses only the Python standard library (3.10+).
The game and the exhibition share collection.js, texts1-3.js and the 216 facsimiles.
"""
from pathlib import Path
from functools import lru_cache
from difflib import SequenceMatcher
from collections import Counter
import csv
import json
import re
import zipfile

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data"
bundle = zipfile.ZipFile(DATA / "columns.zip")
lib = (ROOT.parent / 'collection.js').read_text(encoding='utf-8').splitlines()
archive, sources = [json.loads(s.split(' = ',1)[1].rstrip(';')) for s in lib[1:3]]

def table(name):
    with (DATA / f"{name}.tsv").open(encoding="utf-8-sig") as f:
        return list(csv.DictReader(f, delimiter="\t"))

@lru_cache(None)
def page(scan, number):
    return json.loads(bundle.read(f"pages/{scan}_{number:03d}.json"))

def block(scan, number, a, b, unnumbered=False):
    """Zero-based, both ends included. Match the OCR reconstruction in columns.zip.
    Store page-relative rectangles, in 1/10000 of the width and height.
    """
    pg = page(scan, number)
    w, h = pg['width'], pg['height']
    used = []
    for k,t in enumerate(pg['cols']):
        chars=t['text'].strip()
        if not chars or not a <= k <= b:
            continue
        if not unnumbered:
            x = t['x']/w
            if x < (.090 if int(scan[1:])<=4 else .036) and (len(chars)<13 or chars.startswith('格致')):
                continue
            if x>.95 and len(chars)<8:
                continue
            if re.fullmatch('[a-zA-Z0-9_+! -]+',chars):
                continue
        used.append(t)
    assert used, (scan, number, a, b)
    rect = [min(t['x']-t['w']/2 for t in used)/w, min(t['y']-t['h']/2 for t in used)/h,
            max(t['x']+t['w']/2 for t in used)/w, max(t['y']+t['h']/2 for t in used)/h]
    assert 0 <= min(rect) < max(rect) <= 1
    return ([round(c*10000) for c in rect], ''.join(t['text'].strip() for t in used))

def split_at_pages(text, originals):
    """Translate page breaks through the small set of corrections in the reading copy."""
    original = ''.join(originals)
    diffs = SequenceMatcher(None, original, text, autojunk=False).get_opcodes() if text != original else []
    def pos(n):
        for how, a, b, c, d in diffs:
            if a <= n < b:
                return c + (n-a if how == 'equal' else round((n-a)*(d-c)/(b-a)))
        return n if not diffs else len(text)
    points = [pos(sum(map(len,originals[:j+1]))) for j in range(len(originals))]
    assert points[-1] == len(text) and points == sorted(points)
    return points

def build():
    assert len(archive)==324 and len(sources)==216
    assert {r['n'] for r in archive}==set(range(1,321))
    assert [n for n,c in Counter(r['n'] for r in archive).items() if c>1]==[289,293,294,295]
    years = table('issues')
    assert len(years)==60
    issues = [dict(name=v['刊年卷期'], scan=v['扫描代号'], count=int(v['刊载次数']),
                   first=int(v['首次编号条目（按刊次去先问后答）']), note=v['备注'], url=v['扫描件']) for v in years]
    frames = {}
    counts, firsts = Counter(), Counter()
    for row in table('columns'):
        key = int(row['流水号'])
        num = int(row['刊载顺次'])-1
        item = archive[key-1]
        assert item['n']==int(row['原刊号']) and item['id']==key
        part = item['parts'][num]
        assert row['刊年卷期']==part['issue']
        counts[part['issue']] += 1
        if num==0:
            firsts[part['issue']] += 1
        start, end = int(row['起列从零起']), int(row['迄列从零起含'])
        regions, lines = [], []
        for j, (number, pic) in enumerate(zip(part['pages'], part['pdfPages'], strict=True)):
            local = ROOT.parent/'pages'/f'{pic}.jpg'
            assert local.is_file()
            assert sources[pic-1]['src']==part['scan'] and int(sources[pic-1]['page'])==number
            box, line = block(part['scan'],number,start if not j else 0,end if j==len(part['pages'])-1 else 999)
            regions.append(box)
            lines.append(line)
        assert abs(len(''.join(lines))-len(part['text']))<55, key
        ends = split_at_pages(part['text'], lines)
        frames[f'{key}-{num}'] = [box+[stop] for box,stop in zip(regions,ends)]
    assert sum(counts.values())==len(frames)==333
    for issue in issues:
        assert issue['count']==counts[issue['name']] and issue['first']==firsts[issue['name']], issue['name']
    segments = [block('g19',34,3,46,True),block('g19',35,0,19,True)]
    text = ''.join(s[1] for s in segments)
    assert text.startswith('答覆') and text.endswith('格致彙編館覆')
    frames['325-0'] = [segments[0][0]+[len(segments[0][1])],segments[1][0]+[len(text)]]
    supplement = dict(id=325,n=None,title='答覆廈門陳君問',parts=[dict(issue='第四年第二卷',year=4,scan='g19',
        pages=[34,35],pdfPages=[186,187],url=sources[185]['url'],text=text)])
    # Character equivalents only for matching a reader's search, never rewriting any source.
    dictionary = {}
    for line in (ROOT/'opencc'/'TSCharacters.txt').read_text(encoding='utf8').splitlines():
        if not line or line.startswith('#'): continue
        source, dest = line.split('\t', 1)
        if source != dest.split()[0]: dictionary[source]=dest.split()[0]
    included = set(''.join(lib)+text)
    dictionary = {k:v for k,v in dictionary.items() if k in included or v in included}
    result = dict(issues=issues, frames=frames, supplement=supplement,
                  fromChars=''.join(dictionary), toChars=''.join(dictionary.values()))
    assert len(result['fromChars'])==len(result['toChars'])
    output = '/* Generated by exhibit/build.py */\nconst exhibit = '+json.dumps(result, ensure_ascii=False,separators=(',',':'))+';\n'
    (ROOT/'index-data.js').write_text(output,encoding='utf8',newline='\n')
    print(len(issues),len(frames)-1,'+',len(segments),'unnumbered pages,',
          sum(map(len,frames.values())),'regions,',len(dictionary),'character equivalents')

if __name__=='__main__':
    build()
