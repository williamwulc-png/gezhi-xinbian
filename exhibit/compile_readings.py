"""Compile only the new catalogue readings. Run alongside build.py, without network access.
The transcript is the editorial input. OCR provides page geometry, never replacement words.
"""
import csv, difflib, json, re, sys, unicodedata
from pathlib import Path
from collections import defaultdict
from functools import lru_cache
import build

ROOT=Path(__file__).resolve().parent
DATA=ROOT/'data'
index=json.loads((ROOT/'index-data.js').read_text('utf8').split(' = ',1)[1].strip().rstrip(';'))
records=build.archive+[index['supplement']]
legacy=set(map(int,re.findall(r'^  (\d+):',(ROOT.parent/'focus.js').read_text('utf8'),re.M)))
mapping=dict(zip(index['fromChars'],index['toChars']))
for old,new in ['爲为','卽即','靑青','啓启','舘馆','甁瓶','衞卫','涼凉','閒闲','畧略','眞真','氷冰','纔才','敎教','箇个','圖图','葢盖','爾尔','尙尚','隂阴','裏里','夀寿','彚汇','寳宝','旣既','羣群','强强','絶绝','囘回','别别','繫系','麽么','幷并','兇凶','牀床','彆别','衆众','乆久','黄黄','値值','温温','内内','敍叙','洩泄','鈎钩','窓窗','濶阔','歴历','牠它','豫预','逺远','歎叹','姉姐']:
    mapping[old]=new

def normal(c):
    c=unicodedata.normalize("NFKC",c)
    if not c.isalnum() or len(c)!=1:return ''
    return mapping.get(mapping.get(c,c),mapping.get(c,c)).lower()

bounds={}
for row in build.table('columns'):
    a,b=int(row['合订页首']),int(row['合订页末'])
    for p in range(a,b+1):
        bounds[int(row['流水号']),p]=(int(row['起列从零起']) if p==a else 0,int(row['迄列从零起含']) if p==b else 999)
bounds[325,186]=(3,46)
bounds[325,187]=(0,19)

@lru_cache(None)
def source(id,p):
    s=build.sources[p-1]
    page=build.page(s['src'],int(s['page']))
    lo,hi=bounds[id,p]
    seq='';addr=[]
    for key in range(lo,min(hi+1,len(page['cols']))):
        for i,ch in enumerate(page['cols'][key]['text']):
            if x:=normal(ch):
                seq+=x
                addr.append((key,i))
    return page,seq,addr

def align(id,p,quote):
    obj,seq,addr=source(id,p)
    q=''.join(map(normal,quote))
    if not q:raise ValueError((id,p,quote))
    j=seq.find(q)
    if j>=0:
        score=1.;z=j+len(q);mismatch=''
    else:
        matches=difflib.SequenceMatcher(None,q,seq,autojunk=False).get_matching_blocks()
        anchor=max(matches,key=lambda m:m.size)
        pos=anchor.b-anchor.a
        opt=[]
        for off in range(max(0,pos-5),min(len(seq),pos+6)):
            for n in range(max(1,len(q)-4),len(q)+5):
                z=min(off+n,len(seq))
                dx=difflib.SequenceMatcher(None,q,seq[off:z],autojunk=False)
                opt.append((dx.ratio(),-abs(len(q)-n),-abs(off-pos),off,z))
        score,_,_,j,z=max(opt)
        dx=difflib.SequenceMatcher(None,q,seq[j:z],autojunk=False)
        mismatch=' '.join(q[x:y]+'|'+seq[j+a:j+b] for op,x,y,a,b in dx.get_opcodes()if op!='equal')
    lines=defaultdict(list)
    for col,k in addr[j:z]:
        lines[col].append(k)
    boxes=[]
    for key,chars in lines.items():
        t=obj['cols'][key]
        w,h=obj['width'],obj['height']
        spacing=t['h']/max(1,len(t['text']))
        pos=t['pos']
        yp=t['y']-t['h']/2
        if not pos or len(pos)!=len(t['text']):
            pos=[(n+.5)*spacing for n in range(len(t['text']))]
        top=max(0,yp+pos[min(chars)]-.54*spacing)
        end=min(h,yp+pos[max(chars)]+.55*spacing)
        left=max(0,t['x']-t['w']/2)
        boxes.append([round(v*100,3) for v in [left/w,top/h,min(t['w'],w-left)/w,(end-top)/h]])
    return score,mismatch,boxes

def read_inputs():
    items={}
    with (DATA/'readings.tsv').open(encoding='utf-8-sig',newline='') as f:
        rows=csv.reader(f,delimiter='\t',quoting=csv.QUOTE_NONE)
        assert next(rows)=='id qp q qt ap a at kind check'.split()
        for parts in rows:
            if len(parts)!=9:raise ValueError(('bad record',rows.line_num))
            k=int(parts[0])
            assert k not in items and k not in legacy,k
            items[k]=parts
    return dict(sorted(items.items()))

second_labels={
    111:'编者下文',119:'贾君评语',247:'编者按语',255:'图说下文',256:'席淦解稿',
    263:'来稿下文',283:'征询读者',317:'爱氏答语',
}

def export_readings(entries):
    # The original game edition ships with its own proof sheet.
    with (ROOT.parent/'28则选文与出处.csv').open(encoding='utf-8-sig',newline='') as f:
        first={int(v[0]):dict(kind=v[5],q=v[6],qt=v[7],qp=int(v[8]),a=v[10],at=v[11],ap=int(v[12]),check=v[14])
               for v in list(csv.reader(f))[1:]}
    assert set(first)==legacy
    all_entries=first|entries
    def passage(e,k):
        p=e[k+'p']
        if not p:return ['']*5
        label=e['kind'] if k=='q' else e.get('aKind','原答节录')
        return [label,e[k],e[k+'t'],p,build.sources[p-1]['url']]
    with (DATA/'readings.csv').open('w',encoding='utf-8-sig',newline='') as f:
        out=csv.writer(f,lineterminator='\n')
        out.writerow(['记录号','原刊号','卷期','题目（今拟）','前段性质','前段节录','前段白话','前段合订页','前段原扫描件',
                      '后段性质','后段节录','后段白话','后段合订页','后段原扫描件','校记'])
        for r in records:
            e=all_entries[r['id']]
            out.writerow([r['id'],r['n'] or '无号','、'.join(x['issue'] for x in r['parts']),r['title'],
                          *passage(e,'q'),*passage(e,'a'),e['check']])

def compile_all(audit=False):
    items=read_inputs()
    entries={};marks={};diffs=[]
    for id,(_,qp,q,qt,ap,a,at,kind,note) in items.items():
        r=records[id-1]
        assert r['id']==id
        entries[id]=entry=dict(qp=int(qp or 0),q=q,qt=qt,ap=int(ap or 0),a=a,at=at,kind=kind,check=note)
        if id in second_labels and a:entry['aKind']=second_labels[id]
        marks[id]={}
        for k in ['q','a']:
            p=entry[k+'p']
            if not p:
                assert not entry[k] and not entry[k+'t']
                print('single',id,k)
                continue
            assert entry[k] and entry[k+'t']
            if not (id,p) in bounds or not any(p in t['pdfPages'] for t in r['parts']):
                raise ValueError(('bad page',id,k,p))
            score,mis,boxes=align(id,p,entry[k])
            if score!=1:diffs.append(f'{id}{k}\t{score:.3f}\t{mis}')
            # In 133a the source scan confirms 炭質 and the small numeral 二 missing from OCR.
            assert score>=.80 and boxes,(id,k,score)
            marks[id][k]=boxes
    print(len(entries),'new readings,',sum(map(len,marks.values())),'excerpts,',len(diffs),'with OCR differences')
    if audit:
        print('\n'.join(diffs))
    assert len(legacy)==28 and set(items)|legacy==set(range(1,326))
    for i,e in entries.items():
        assert e['qp'] and e['kind'] and len(marks[i])==1+bool(e['ap']),i
        assert e['check'] and all(any(p in t['pdfPages'] for p in (e['qp'],e['ap'])) for t in records[i-1]['parts']),i
    export_readings(entries)
    js=lambda obj:json.dumps(obj,ensure_ascii=False,separators=(',',':'))
    content='/* Generated from exhibit/data/readings.tsv and digitized columns. */\nwindow.legacyReadings=new Set('+js(sorted(legacy))+');\nObject.assign(readings,'+js(entries)+');\nObject.assign(window.highlights,'+js(marks)+');\n'
    (ROOT/'more-readings.js').write_text(content,encoding='utf8',newline='\n')

if __name__=='__main__':compile_all('--audit' in sys.argv)
