'use strict';
let scrollToId=0;
const SITE='晚清来信｜《格致汇编》互相问答数字展';
function downloadFile(name,type,data){
 const url=URL.createObjectURL(new Blob([data],{type}));
 const a=document.createElement('a');a.download=name;a.href=url;document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function exportData(type){
 if(type==='json'){
  const json={name:'晚清来信',scope:'324 则编号问答与 1 篇无号回函。id 是记录号，n 是实印号，title 今拟，text 为局部校改的识别稿，未通校。frames 以记录号-从零开始的刊次为键，各页坐标为左上、右下的万分比和本页在检索稿中的结束位置。',records:catalogue,issues,frames,sources,edges,extensions,readings};
  return downloadFile('晚清来信-全刊.json','application/json;charset=utf-8',JSON.stringify(json,null,2))
 }
 const o=options();
 const matrix=[['记录号','原刊号','今拟题目','卷期（合列所有刊次）','合订页','原扫描页','原件','检索稿（未通校）']];
 for(const {r} of matched(o)){
  const join=fn=>r.parts.map(fn).join(' ｜ ');
  matrix.push([r.id,r.n??'无号',r.title,join(p=>p.issue),join(p=>p.pdfPages.join('、')),join(p=>p.pages.join('、')),join(p=>p.url),join(p=>p.text)])
 }
 const csv=matrix.map(row=>row.map(value=>'"'+String(value).replaceAll('"','""')+'"').join(',')).join('\r\n');
 downloadFile('晚清来信-'+(matrix.length-1)+'条.csv','text/csv;charset=utf-8','\ufeff'+csv)
}
async function copyAddress(id){
 const url=new URL(letterURL(id,{},activeLeaf?.part||0),location.href);url.search='';
 try{await navigator.clipboard.writeText(url.href);say('已复制这则来信的链接')}
 catch{
  const input=document.createElement('textarea');input.value=url.href;input.style.cssText='position:fixed;left:0;top:0;opacity:.02';document.body.append(input);input.select();
  try{if(document.execCommand('copy'))say('已复制链接');else throw new Error()}catch{window.prompt('复制来信链接',url.href)}
  input.remove()
 }
}
function saveMark(id,button){
 if(saved.has(id))saved.delete(id);else saved.add(id);
 try {localStorage.setItem(storageName,JSON.stringify([...saved]))}catch{say('书签仅在本页有效')}
 el('savedCount').textContent=saved.size||'';
 if(el('results')&&options().tag==='marks'){results();return}
 button.outerHTML=bookmark(id,!!activeLeaf)
}
function doFind(){
 if(!el('find'))return;
 const tag=el('tag').value,issue=+el('issue').value,q=el('q').value;
 const home=!!document.querySelector('.hero');
 const newUrl=(home?'#/':'#/all')+queryFor({q,issue,tag});
 history.replaceState(null,'',newUrl);
 el('listTitle').textContent=tag==='marks'?'我的书签':'来信总目';
 results()
}
function render(){
 if(frame.open)frame.close();
 activeLeaf=null;
 let {page,id}=route();let r=byId(id);
 if(page==='letter'&&(!r||!Number.isInteger(id)))page='absent';
 makeHeader(page);
 let title='';
 if(page==='all'||page==='home'){
  main.innerHTML=listing(page==='home');results();
  if(page==='all')title=options().tag==='marks'?'我的书签':'来信总目';
  const form=el('find');
  form.onsubmit=e=>{e.preventDefault();doFind();el('q').blur();el('listing').scrollIntoView({block:'start'})};
  el('q').oninput=e=>{if(!e.isComposing)doFind()};
  el('q').oncompositionend=doFind;el('tag').onchange=doFind;el('issue').onchange=doFind
 }else if(page==='letter'){
  title=numberOf(r)+' · '+r.title;main.innerHTML=letterPage(id);applyText();connectViewer(activeLeaf)
 }else if(page==='issues'){title='卷期年表';main.innerHTML=volumes()}
 else if(page==='about'){title='资料说明';main.innerHTML=about()}
 else{main.innerHTML='<div class="initial"><h1>没有找到这一页</h1><a href="#/all">返回来信总目</a></div>'}
 document.title=title?title+'｜晚清来信':SITE;
 window.scrollTo(0,0);
 const returnId=scrollToId||history.state?.focusId;
 scrollToId=0;
 if(el('results')&&returnId){
  const row=document.querySelector('[data-rid="'+Number(returnId)+'"]');
  if(row){
   row.scrollIntoView({block:'center'});row.focus({preventScroll:true});
   row.classList.add('returned')
  }
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('a,button');if(!b||b.disabled)return;
 if(b.matches('.skip')){e.preventDefault();main.focus();return}
 if(b.matches('a')){
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
  if(b.dataset.catalog)scrollToId=Number(b.dataset.catalog);
  if(b.dataset.rid)history.replaceState({focusId:+b.dataset.rid},'',location.href);
  if(b.getAttribute('href')===location.hash){e.preventDefault();render()}
  return
 }
 const d=b.dataset;
 if(d.view)return viewAction(d.view,b.closest('dialog')?modalLeaf:activeLeaf);
 if(d.plate)return showBig({i:0,pages:[d.plate],title:'第一年第一卷'});
 if(d.pages)return showBig({i:0,pages:d.pages.split(',').map(Number)});
 if(d.save)return saveMark(+d.save,b);
 if(d.copy)return copyAddress(+d.copy);
 if(d.action)return exportData(d.action);
 if(d.text){activeLeaf.tab=d.text;applyText();return}
 if(d.locate){
  const i=activeLeaf.pages.indexOf(+d.locate);if(i<0)return;
  if(matchMedia('(max-width:820px)').matches)return showBig({...activeLeaf,i,focus:d.focus});
  turnLeaf(activeLeaf,i,activeLeaf.focus===d.focus?null:d.focus)
 }
});
document.addEventListener('keydown',e=>{
 if(!frame.open||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();viewAction(e.key==='ArrowLeft'?'prev':'next',modalLeaf)
});
frame.addEventListener('close',()=>{if(frame.open)return;document.body.classList.remove('viewing');frame.innerHTML='';modalLeaf=null});
let width=window.innerWidth;
window.addEventListener('resize',()=>{if(width===innerWidth)return;width=innerWidth;requestAnimationFrame(()=>{arrange(activeLeaf);if(frame.open)arrange(modalLeaf)})});
window.addEventListener('hashchange',render);
history.scrollRestoration='manual';
render();
