'use strict';
let activeLeaf=null;
const partLabel=i=>i?'后期续答':'首次刊问';
const holdName=n=>['g0','g1'].includes(source(n).src)?'哈佛藏本':'国图藏本';
const external=(href,label)=>`<a class="outside" href="${escapeHTML(href)}" target="_blank" rel="noopener">${label} ${icon('up')}</a>`;
const scanLink=(n,txt)=>`<button class="textLink" data-pages="${n}">${txt} ${icon('expand')}</button>`;
const sourceInfo=url=>'https://commons.wikimedia.org/wiki/File:'+url.split('#')[0].split('/').pop();
function original(pages,index){
 const n=pages[index];
 if(typeof n==='string'){
  const [id,k]=n.split('-'),s=sources.find(t=>t.src===id);
  return {path:'exhibit/plates/'+n+'.jpg',name:'哈佛藏本 · 扫描第 '+k+' 页',url:s.url.split('#')[0]+'#page='+k}
 }
 const s=source(n);
 return {path:'pages/'+n+'.jpg',name:holdName(n)+' · 扫描第 '+s.page+' 页',url:s.url}
}
function focusRegions(model){
 const key=model.focus, r=model.r;
 if(!r||!key||model.pages[model.i]!==readings[r.id]?.[key+'p'])return [];
 return window.highlights?.[r.id]?.[key]||[]
}
function viewer(model){
 const {pages,i,boxes,title}=model,page=original(pages,i),box=boxes?.[i];
 const button=(k,label,ico,disabled=false)=>`<button data-view="${k}" aria-label="${label}" title="${label}"${disabled?' disabled':''}>${icon(ico)}</button>`;
 const tools=`<div class="tools">
 ${pages.length>1?`<div class="flip">${button('prev','前一书影','prev',i===0)}<span>${i+1} / ${pages.length}</span>${button('next','后一书影','next',i===pages.length-1)}</div>`:''}
 ${button('minus','缩小','minus')}${button('plus','放大','plus')}${button('reset',box?'定位本则':'还原','reset')}
 ${!model.modal?button('full','全屏看原刊','expand'):button('close','关闭书影','close')}
 </div>`;
 const selected=focusRegions(model);
 const areas=selected.length?selected.map(([x,y,w,h])=>`<span class="highlightCol" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></span>`).join(''):box?`<span class="locator" style="left:${box[0]/100}%;top:${box[1]/100}%;width:${(box[2]-box[0])/100}%;height:${(box[3]-box[1])/100}%"></span>`:'';
 return `<div class="facsimile${model.modal?' fullscreen':''}" data-model="${model.modal?'modal':'inline'}">
 <div class="viewTop"><b>${selected.length?escapeHTML(readingLabel(readings[model.r.id],model.focus)):escapeHTML(title||'原刊书影')}</b>${tools}</div>
 <div class="stage" tabindex="0" role="region" aria-label="${page.name}，可拖动阅览">
 <div class="paper"><img src="${page.path}" alt="《格致汇编》${page.name}" draggable="false">${areas}</div>
 </div><div class="viewBottom"><span>${external(sourceInfo(page.url),page.name.split(' · ')[0])} · ${page.name.split(' · ')[1]}</span>${external(page.url,'原件')}</div></div>`
}
function arrange(model,retain=false){
 if(!model)return;
 const root=document.querySelector('[data-model="'+(model.modal?'modal':'inline')+'"]');
 if(!root)return;
 const stage=root.querySelector('.stage'),paper=root.querySelector('.paper'),im=paper.querySelector('img');
 if(!im.naturalWidth||!stage.clientWidth)return;
 const {clientWidth:w,clientHeight:h}=stage, ratio=im.naturalWidth/im.naturalHeight, box=model.boxes?.[model.i];
 const lastW=paper.offsetWidth,lastH=paper.offsetHeight;
 const focus=retain?[(stage.scrollLeft+w/2)/Math.max(w,lastW),(stage.scrollTop+h/2)/Math.max(h,lastH)]:null;
 const selected=focusRegions(model)[0], small=w<450;
 const readingWidth=ratio<1?(small?670:840):(small?1220:1530);
 const width=box?Math.max(w,readingWidth*(selected?1.18:1)):Math.min(w,h*ratio);
 const final=Math.max(Math.min(w,h*ratio),Math.min(4600,Math.round(width*model.zoom)));
 model.zoom=final/width;
 paper.style.width=final+'px';
 paper.style.marginBlock=Math.max(0,(h-final/ratio)/2)+'px';
 if(focus){
  stage.scrollLeft=focus[0]*Math.max(final,w)-w/2;stage.scrollTop=focus[1]*Math.max(final/ratio,h)-h/2
 }else if(selected){
  const [x,y,col]=selected;
  stage.scrollLeft=final*(x+col/2)/100-w*.61;
  stage.scrollTop=final*y/ratio/100-25
 }else if(box){
  const left=final*box[0]/10000,right=final*box[2]/10000,top=final*box[1]/ratio/10000;
  stage.scrollLeft=(right-left>w*.88?right-w+20:(right+left-w)/2);
  stage.scrollTop=top-22
 }else { stage.scrollLeft=(final-w)/2;stage.scrollTop=0 }
 root.querySelector('[data-view="minus"]').disabled=final<=Math.min(w,h*ratio)+1;
 root.querySelector('[data-view="plus"]').disabled=final>=4600||model.zoom>=8
}
function connectViewer(model){
 const root=document.querySelector('[data-model="'+(model.modal?'modal':'inline')+'"]');
 if(!root)return;
 const stage=root.querySelector('.stage'),im=stage.querySelector('img');let drag;
 im.addEventListener('load',()=>arrange(model),{once:true});
 im.addEventListener('error',()=>{stage.innerHTML='<p class="missing">书影加载失败，请打开下方原件。</p>'},{once:true});
 if(im.complete&&im.naturalWidth)arrange(model);
 stage.onpointerdown=e=>{
  if(e.pointerType==='touch'||e.button!==0)return;
  drag=[e.clientX,e.clientY,stage.scrollLeft,stage.scrollTop];stage.setPointerCapture(e.pointerId);stage.classList.add('grabbing')
 };
 stage.onpointermove=e=>{if(drag){stage.scrollLeft=drag[2]+drag[0]-e.clientX;stage.scrollTop=drag[3]+drag[1]-e.clientY}};
 stage.onlostpointercapture=()=>{drag=null;stage.classList.remove('grabbing')};
 stage.ondblclick=()=>{model.zoom=model.zoom>1?1:1.8;arrange(model,model.zoom>1)};
}
let modalLeaf;
function showBig(model){
 modalLeaf={...model,modal:true,zoom:1};frame.innerHTML=viewer(modalLeaf);
 if(!frame.open)frame.showModal();
 document.body.classList.add('viewing');connectViewer(modalLeaf);
 frame.querySelector('[data-view=close]').focus({preventScroll:true})
}
function turnLeaf(model,n,focus=null){
 model.focus=focus;
 model.i=Math.max(0,Math.min(n,model.pages.length-1));model.zoom=1;
 const parent=model.modal?frame:el('imagePane');parent.innerHTML=viewer(model);
 connectViewer(model);
 if(!model.modal)applyText()
}
function viewAction(k,model){
 if(k==='full')return showBig(model);
 if(k==='close')return frame.close();
 if(k==='reset'){model.zoom=1;return arrange(model)}
 if(k==='next'||k==='prev')return turnLeaf(model,model.i+(k==='next'?1:-1));
 if(k==='minus'||k==='plus'){model.zoom=Math.max(.15,Math.min(8,model.zoom*(k==='plus'?1.35:1/1.35)));arrange(model,true)}
}
function splitText(s,words){
 const pieces=s.split(/(?=答曰|答云|答覆曰|覆曰|荅曰)/u);
 return pieces.map((v,i)=>`<p>${i?'<b>'+v.slice(0,2)+'</b>':''}${highlight(i?v.slice(2):v,words)}</p>`).join('')
}
function applyText(){
 const leaf=activeLeaf,{r,part,i}=leaf, txt=r.parts[part], raw=readings[r.id];
 const o=options(),words=queryInfo(o.q).words;
 const pane=el('readText');if(!pane)return;
 const tabs=raw?`<div class="tabs">${[['quote','校读节录'],['plain','白话对译'],['ocr','识别稿']].map(([k,l])=>`<button data-text="${k}" aria-pressed="${k===leaf.tab}">${l}</button>`).join('')}</div>`:'<h2 class="minorHead">刊文识别稿</h2>';
 const sel=leaf.tab==='plain'?'t':'';
 if(raw&&leaf.tab!=='ocr'){
  const read=passageKeys(raw,txt);
  pane.innerHTML=tabs+`<div class="readingCopy">${read.map(k=>`<section class="quote"><button data-locate="${raw[k+'p']}" data-focus="${k}" title="在书影中定位这段文字" aria-pressed="${leaf.focus===k}">${escapeHTML(readingLabel(raw,k))} ${icon('leaf')}</button><p>${highlight(raw[k],words)}</p>${sel?`<p class="plainText">${highlight(raw[k+sel],words)}</p>`:''}</section>`).join('')||'<p>本期没有对应节录，可切换到识别稿。</p>'}
 <details class="check"${raw.a?'':' open'}><summary>校记</summary><p>${escapeHTML(raw.check)}</p>${window.legacyReadings.has(r.id)?external('原刊校读表.html#'+r.id,'游戏选文校读表'):''}</details></div>`
 }else{
  const content=leaf.boxes.map((b,j)=>{
   const s=txt.text.slice(j?leaf.boxes[j-1][4]:0,b[4]);
   return `<section class="pageText" id="para${j}">${txt.pages.length>1?`<button data-locate="${txt.pdfPages[j]}" class="paperNo" aria-current="${i===j}">扫描第 ${txt.pages[j]} 页 ${icon('leaf')}</button>`:''}${splitText(s,words)}</section>`
  }).join('');
  pane.innerHTML=tabs+`<div class="readingCopy ocr"><p class="note">机器识别，未经逐字校订。引文、数字和图表请核对书影。</p>${content}</div>`;
  if(i>0&&pane.querySelector('.readingCopy').scrollHeight>pane.querySelector('.readingCopy').clientHeight+10){
   const area=pane.querySelector('.readingCopy');area.scrollTop=el('para'+i).getBoundingClientRect().top-area.getBoundingClientRect().top
  }
 }
}
function related(r){
 const sections=[];
 const links=edges.filter(e=>e.source===r.id||e.target===r.id);
 if(links.length)sections.push(`<section><h2>跨期往来</h2>${links.map(e=>{
  const target=byId(e.source===r.id?e.target:e.source);
  return `<a class="relatedRow" href="${letterURL(target.id)}"><b>${numberOf(target)}　${escapeHTML(target.title)} ${icon('arrow')}</b><p>${escapeHTML(e.description)}</p><small>${escapeHTML(e.proof)}</small></a>`
 }).join('')}</section>`);
 const more=extensions.filter(e=>e.id===r.id);
 if(more.length)sections.push(`<section><h2>关联图文</h2>${more.map(e=>`<button class="relatedRow" data-pages="${e.pdfPages}"><b>${escapeHTML(e.title)} ${icon('expand')}</b><p>${escapeHTML(e.description)}</p></button>`).join('')}</section>`);
 if([286,325].includes(r.id)){
  const other=byId(r.id===286?325:286);
  sections.push(`<section><h2>炉价的出处</h2><a class="relatedRow" href="${letterURL(other.id)}"><b>${numberOf(other)}　${other.title} ${icon('arrow')}</b><p>第 286 号提及本年二卷的炉价，见这一篇另刊的回函。</p></a></section>`)
 }
 if(repeated.has(r.n)){
  const other=archive.find(s=>s.n===r.n&&s.id!==r.id);
  sections.push(`<section><h2>同号异文</h2><a class="relatedRow" href="${letterURL(other.id)}"><b>${other.parts[0].issue}　${other.title} ${icon('arrow')}</b></a></section>`)
 }
 return sections.length?`<div class="related">${sections.join('')}</div>`:''
}
function letterPage(id){
 const r=byId(id), params=route().params,o=options();
 const part=Number(params.get('part'))===1&&r.parts.length>1?1:0;
 const p=r.parts[part],boxes=frames[id+'-'+part];
 const words=queryInfo(o.q).words;
 const pos=words.length?Math.min(...words.map(w=>simplify(p.text).indexOf(w)).filter(i=>i>=0)):0;
 const raw=readings[id],query=words.filter(w=>!simplify(r.title).includes(w)),hit=readingHit(raw,p,query);
 const requested=params.get('tab');
 const tab=['quote','plain','ocr'].includes(requested)?requested:hit?.tab||(query.some(w=>simplify(p.text).includes(w))?'ocr':'quote');
 const focus=tab!=='ocr'&&hit?hit.k:null;
 const i=focus?p.pdfPages.indexOf(raw[focus+'p']):tab==='ocr'?Math.max(0,boxes.findIndex(b=>b[4]>pos)):0;
 activeLeaf={r,part,pages:p.pdfPages,i,boxes,zoom:1,title:'原刊书影',tab,focus};
 const matches=matched(o),here=matches.findIndex(v=>v.r.id===id);
 const listContext=here>=0?{...o,pg:Math.floor(here/PAGE)+1}:o;
 const adj=(item,title,ico,step)=>item?`<a class="navLetter" href="${letterURL(item.r.id,{...o,pg:Math.floor((here+step)/PAGE)+1,tab:words.length?'':tab},partOf(item,o))}" title="${escapeHTML(item.r.title)}">${step<0?icon(ico):''}${title}${step>0?icon(ico):''}</a>`:'';
 const parts=r.parts.length>1?`<div class="partNav">${r.parts.map((v,z)=>`<a href="${letterURL(r.id,{...o,tab},z)}" aria-current="${part===z}">${v.issue} · ${partLabel(z)}</a>`).join('')}</div>`:'';
 return `<article class="wrap record">
 <nav class="crumb"><a href="${listURL(listContext)}" data-catalog="${id}">${icon('back')} ${o.q||o.tag||o.issue?'返回结果':'来信总目'}</a>
 <span></span>${here>=0?adj(matches[here-1],'上一则','prev',-1)+adj(matches[here+1],'下一则','next',1):''}</nav>
 <div class="articleHead"><div><p><b>${numberOf(r)}</b> <a href="${listURL({issue:at(id,part)})}">${p.issue}</a></p>
 <h1>${escapeHTML(r.title)}</h1></div><div class="buttons">${bookmark(id,true)}<button title="复制固定链接" aria-label="复制固定链接" data-copy="${id}">${icon('link')}</button></div></div>
 ${parts}
 <div class="reader"><div id="imagePane">${viewer(activeLeaf)}</div><div id="readText"></div></div>
 ${related(r)}
 </article>`
}
