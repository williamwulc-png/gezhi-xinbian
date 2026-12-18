"""Build the standalone HTML of 格致新编. Python stdlib only, never edits the source tree."""
import argparse, base64, hashlib, json, os, pathlib, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent
PROOF = '原刊校读表.html'
OUT = ROOT.parent / '格致新编·便携版.html'
TYPES = {'.woff2':'font/woff2','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp'}
EMBED = '<!--GZ-PROOF-PAYLOAD-AT-RUNTIME-->'
PRE = '<!--GZ-ARCHIVE-STREAM-->'
FRONT = re.compile(r'<script\s+src="([^"]+)"\s*>\s*</script>',re.I)
SHEETS = re.compile(r'<link\s+rel="stylesheet"\s+href="([^"]+)"\s*/?>',re.I)
ARTREF = re.compile(r'''(src|href)="(?:\./)?((?:art|fonts)/[\w. -]+)"''')
STYLE = re.compile(r'''url\(\s*(['"]?)(?:\./)?((?:art|fonts)/[\w. -]+)\1\s*\)''')
PAGEJS = re.compile(r"""'pages/'\s*\+\s*(\w+)\s*\+\s*'\.jpg'""")
ARTJS = re.compile(r"""src="art/'\s*\+\s*(.+?)\s*\+\s*'\.svg""" + '"')
LITERAL = re.compile(r'''src="(?:\./)?art/([\w-]+)\.svg"''')
def b64(data): return base64.b64encode(data).decode('ascii')
def html_script(text):
    return '<script>' + text.replace('</script', r'<\/script') + '</script>'
def binary(tag, data):
    return '<script type="application/octet-stream" id="{}">{}</script>\n'.format(tag,b64(data))
COMMON = r"""
(()=>{
  'use strict';
  const cache = new Map();
  function bytes(b64) {
    if (typeof Uint8Array.fromBase64==='function') return Uint8Array.fromBase64(b64);
    const d = atob(b64), b = new Uint8Array(d.length);
    for (let i=0; i<d.length; ++i) b[i]=d.charCodeAt(i);
    return b;
  }
  const source = id => {
    const encoded = document.getElementById('gzj-'+id);
    if (encoded) return encoded.textContent;
    if (typeof editionAssets!=='undefined' && editionAssets.plates[id]) return editionAssets.plates[id].split(',')[1];
    throw Error('未找到内嵌书影 '+id);
  };
  const isProof=!!document.getElementById('gz-prooftab');
  let available=false;
  window.embeddedPage = id => {
    id=String(id);
    if (cache.has(id)) return cache.get(id);
    const img=URL.createObjectURL(new Blob([bytes(source(id))],{type:'image/jpeg'}));
    cache.set(id,img);
    // The proof tab may still need an unopened copy of a particular folio.
    if(isProof||available||!proofPages.has(id))document.getElementById('gzj-'+id)?.remove();
    return img;
  };
  if(isProof)return;
  const proofPages = new Set(__PROOFNUMBERS__.map(String));
  const art=__ARTMAP__, artURLs=new Map();
  window.embeddedArt=key=>{
    if(!artURLs.has(key))artURLs.set(key,URL.createObjectURL(new Blob([bytes(art[key])],{type:'image/svg+xml'})));
    return artURLs.get(key)
  };
  let proofURL;
  function review() {
    if(proofURL)return proofURL;
    const sheet=document.getElementById('gz-proof');
    const chunks = new TextDecoder().decode(bytes(sheet.textContent)).split('__MARK__');
    const parts = [chunks[0]];
    for(const id of proofPages){
      parts.push('<script type="application/octet-stream" id="gzj-'+id+'">',source(id),'<\/script>\n');
    }
    parts.push(chunks[1]);
    proofURL=URL.createObjectURL(new Blob(parts,{type:'text/html;charset=utf-8'}));
    available=true;
    sheet.remove();
    for(const id of proofPages)if(cache.has(id))document.getElementById('gzj-'+id)?.remove();
    return proofURL;
  }
  // Replace the actual hyperlink before the browser handles normal, keyboard and auxiliary clicks.
  function bind(e){
    const a=e.target.closest?.('a[href^="#gz-proof:"]');
    if(!a)return;
    a.href=review()+a.getAttribute('href').slice('#gz-proof:'.length);
  }
  for(const t of ['pointerdown','click','auxclick','contextmenu'])document.addEventListener(t,bind,true);
})();
"""
def boot(is_proof,pages=(),svgs=None):
    if is_proof:
        # Avoid recursively including the larger production loader in the proof document.
        return '<meta id="gz-prooftab" name="gz-portable" content="proof">' + html_script(COMMON.split('  if(isProof)return;')[0]+'})();')
    return html_script(COMMON.replace('__PROOFNUMBERS__',json.dumps(pages)).replace('__MARK__',EMBED).replace('__ARTMAP__',json.dumps(svgs,separators=(',',':'))))

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--src',type=Path,default=ROOT)
    ap.add_argument('--out',type=Path,default=OUT)
    ap.add_argument('--preview',action='store_true',help='Only test packaging while the game itself is still being developed')
    ns=ap.parse_args()
    root, out=ns.src.resolve(),ns.out.resolve()
    if ns.preview:out=Path(__file__).resolve().with_name('preview.html')
    assert out.suffix.lower()=='.html' and out.name not in ('index.html','game.html',PROOF)
    out.parent.mkdir(parents=True,exist_ok=True)
    def text(rel):
        fp=root/rel
        if not fp.exists() and ns.preview and rel in ('game.css','play.js'):
            print('Preview stub:',rel)
            if rel=='game.css':return ''
            return "document.getElementById('paper').innerHTML=art('cat')+'<a target=\"_blank\" href=\"原刊校读表.html#113\">校读</a>'"
        return fp.read_text('utf-8-sig')
    def uri(rel):
        f=root/rel
        return 'data:'+TYPES[f.suffix.lower()]+';base64,'+b64(f.read_bytes())
    def styles(t):
        return STYLE.sub(lambda m:'url("'+uri(m[2])+'")',t)
    svgs={f.stem:b64(f.read_bytes())for f in (root/'art').glob('*.svg')}
    jpegs={k:root/'pages'/f'{k}.jpg' for k in range(1,217)}
    for k,j in jpegs.items():
        if not j.is_file() or j.stat().st_size<2000:raise FileNotFoundError(j)
    addresses=set()
    for t in ('texts1.js','texts2.js','texts3.js'):
        addresses.update(int(x)for x in re.findall(r'''['"]?\b[qa]p['"]?\s*:\s*(\d+)''',text(t)))
    if len(addresses)<20 or addresses-set(jpegs):raise ValueError('Check the qp/ap source-page fields: '+str(addresses))
    plates=set()
    def js(t, doc):
        if doc=='export-art.js':
            entries=json.JSONDecoder().raw_decode(t[t.index('({')+1:])[0]
            for id,src in entries.get('plates',{}).items():
                k=int(id)
                if k in jpegs and base64.b64decode(src.split(',')[1])==jpegs[k].read_bytes():plates.add(k)
            return t
        t=PAGEJS.sub(lambda m:'window.embeddedPage('+m[1]+')',t)
        t=ARTJS.sub(lambda m:"src=\"'+window.embeddedArt("+m[1]+")+'\"",t)
        t=LITERAL.sub(lambda m:"src=\"'+window.embeddedArt('"+m[1]+"')+'\"",t)
        t=t.replace('href="./'+PROOF,'href="#gz-proof:').replace('href="'+PROOF,'href="#gz-proof:')
        if re.search(r'''(?:["'])(?:\./)?(?:art|fonts|pages)/''',t):
            raise ValueError('Unmapped local JS resource in '+doc)
        return t
    def doc(page):
        t=re.sub(r'([.](?:js|css))\?v=\d+(?=")', r'\1', text(page)).replace('<!--readerBundle-->','<script src="export-art.js"></script>')
        t=SHEETS.sub(lambda m:'<style>'+styles(text(m[1]))+'</style>',t)
        t=styles(t)
        t=ARTREF.sub(lambda m:m[1]+'="'+uri(m[2])+'"',t)
        t=PAGEJS.sub(lambda m:'window.embeddedPage('+m[1]+')',t)
        t=t.replace('href="./game.html"','href="#" onclick="window.close();return false" title="关闭此页，回到案桌所在的标签页"')
        if not ns.preview and page=='game.html' and 'focus.js' not in t:
            print('NOTICE: game.html currently does not include focus.js')
        t=FRONT.sub(lambda m:html_script(js(text(m[1]),m[1])),t)
        if re.search(r'''<(?:script[^>]*\bsrc|link[^>]*rel="stylesheet")\s*=?''',t,re.I):
            raise ValueError('Unmapped external dependency in '+page)
        return t
    proof=doc(PROOF).replace('</head>',EMBED+boot(True)+'</head>',1)
    if proof.count(EMBED)!=1:raise ValueError('The proof document needs a head')
    game=doc('game.html')
    if '#gz-proof:' not in game:raise ValueError('The game has no review links')
    # A separate inert element per JPEG keeps image bytes out of every JS parse and of every scene redraw.
    loading='<div id="gz-init" style="position:fixed;z-index:100000;inset:0;background:#382218;color:#f4deab;font:23px/1.8 KaiTi,serif;display:grid;place-items:center"><span>格致新编 · 正在装订书影…</span></div>'
    gate=loading+PRE+binary('gz-proof',proof.encode('utf8'))+boot(False,sorted(addresses),svgs)
    game=game.replace('<script>',gate+'<script>',1)
    game=''.join((game.rpartition('</body>')[0],html_script("document.getElementById('gz-init').remove();"),'</body>',game.rpartition('</body>')[2]))
    prefix,suffix=game.split(PRE)
    temp=out.with_name(out.name+'.part')
    with temp.open('wb') as sink:
        sink.write(prefix.encode('utf8'))
        for k,j in jpegs.items():
            if k not in plates:sink.write(binary('gzj-'+str(k),j.read_bytes()).encode('ascii'))
        sink.write(suffix.encode('utf8'))
    os.replace(temp,out)
    print(f'{out}\n{out.stat().st_size/1048576:.2f} MiB / {len(jpegs)} JPEGs ({len(plates)} shared with export), {len(svgs)} SVGs, {len(addresses)} proof folios')
if __name__=='__main__':
    main()
