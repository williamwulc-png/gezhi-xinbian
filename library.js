'use strict';
const folio=$('folio'),inside=$('inside'),zoom=$('zoom');
let layers=[],zPages=[],zi=0,zLetter=null;
function shut(){folio.close();layers=[]}
$('close').onclick=shut;folio.oncancel=()=>{layers=[]};
$('prior').onclick=()=>{layers.pop();paintPanel()};
for(const modal of [folio,zoom])modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal===folio?shut():zoom.close()}};
function panel(type,p={}){
 if(!folio.open)layers=[];
 if(layers.length)layers.at(-1).scroll=inside.scrollTop;
 layers.push({type,page:0,filter:'all',q:'',...p});paintPanel()
}
function paintPanel(){
 const l=layers.at(-1);
 const content=panels[l.type](l);
 $('folioTitle').textContent=content[0];inside.innerHTML=content[1];
 $('prior').hidden=layers.length<2;
 if(!folio.open)folio.showModal();
 inside.scrollTop=l.scroll||0;
 if($('query'))$('query').oninput=e=>{l.q=e.target.value;l.page=0;$('hits').innerHTML=hits(l)};
 if($('readPace'))pens.sync();
 if($('jump'))$('jump').onsubmit=e=>{
  e.preventDefault();const page=Number($('pageNo').value);
  if(!Number.isInteger(page)||page<1||page>sources.length)return;
  l.scanAt=page;zPages=sources.map((_,i)=>i+1);zi=page-1;zLetter=null;openScan()
 }
}
function pager(l,total){
 return total<=1?'':'<div class="pagination">'+link('pg',icon('left')+'上页',-1,l.page===0?'disabled':'')+'<span>'+(l.page+1)+' / '+total+'</span>'+link('pg','下页'+icon('right'),1,l.page>=total-1?'disabled':'')+'</div>'
}
function paged(l,arr,size,func){
 const len=Math.ceil(arr.length/size);
 l.page=Math.min(l.page,Math.max(0,len-1));
 return '<div class="rows">'+(arr.length?arr.slice(l.page*size,(l.page+1)*size).map(func).join(''):'<p>这里暂时没有信件。</p>')+'</div>'+pager(l,len)
}
function row(k,v,x,y,extra=''){return ui(k,'<span><small>'+x+'</small><b>'+esc(y)+'</b></span>'+icon('right'),'row '+extra,v)}
function splitReading(text){
 let t=Array.from(text),out=[],limit=matchMedia('(max-width:520px)').matches?115:204;
 while(t.length>limit){
  let i=limit;
  while(i>limit*.74&&!/[。！？；⋯]/.test(t[i-1]))i--;
  if(i<=limit*.74)i=limit;
  while(t[i]&&/[。！？，、”）》」；：]/.test(t[i]))i++;
  out.push(t.splice(0,i).join(''))
 }
 if(t.length)out.push(t.join(''));
 return out
}
function hits(l){
 const q=l.q.trim();
 const list=archive.filter(r=>!q||String(r.n)===q||r.title.includes(q)||
  ['q','a','qt','at'].some(k=>readings[r.id]?.[k]?.includes(q))||
  r.parts.some(p=>p.issue.includes(q)||p.text.includes(q)));
 return small('共 '+list.length+' 则　·　原号、题名、刊文或白话')+paged(l,list,4,r=>row('record',r.id,r.parts[0].issue+'　·　第'+r.n+'则',r.title))
}

// Some columns contain a submitted text, an editorial note, or a call for answers.
const readingSeals={'来稿节录':'稿','编者记事':'記','征题节录':'題','西友所述':'述','征询读者':'徵','贾君评语':'評','编者按语':'按','席淦解稿':'解'};
function record(l){
 const n=l.n,raw=readings[n],r=A(n),t=r.parts[l.part||0];
 if(l.type==='transcript'){
  const seg=splitReading(t.text);l.page=Math.min(l.page,Math.max(0,seg.length-1));
  return ['第'+r.n+'则 · 识别稿',small(t.issue+'　·　OCR 未通校，可能有错漏')+'<p class="ocr">'+esc(seg[l.page]||'')+'</p>'+pager(l,seg.length)+foot(link('closelayer','回资料页'),link('plainScan','对照书影',t.pdfPages.join(',')))]
 }
 const excerpts=p=>['q','a'].filter(k=>raw?.[k]&&p.pdfPages.includes(raw[k+'p']));
 const multi=r.parts.length>1?'<div class="tabs">'+r.parts.map((p,i)=>{
  const keys=excerpts(p),label=keys.length===1?(keys[0]==='q'?'问 · ':'答 · '):'';
  return ui('part',label+p.issue,(l.part||0)===i?'picked':'',i)
 }).join('')+'</div>':'';
 const page=t.pdfPages[0],ids=t.pdfPages.join(',');
 const keys=excerpts(t),canTranslate=keys.length&&keys.every(k=>raw[k+'t']);
 const show=keys.map(k=>{
  const kind=k==='q'?raw.kind||'来函节录':raw.aKind||'原答节录';
  const seal=readingSeals[kind]||(k==='q'?(raw.a?'問':'函'):(kind.includes('答')?'答':'續'));
  const label=seal==='問'?'问文':seal==='答'?'答文':k==='a'?'下文':'原文';
  const text=canTranslate?txt(n,k):raw[k];
  return '<section class="cited">'+cap(seal,esc(kind),esc(text))+link('locateText','定位'+label+icon('scan'),n+'-'+k)+'</section>'
 }).join('');
 const legacy=window.legacyReadings?.has(n)??nums.includes(n);
 const proof=legacy?'<a target="_blank" rel="noopener" href="原刊校读表.html#'+n+'">原刊校读表 ↗</a>':'';
 const note=raw?.check?'<p>'+esc(raw.check)+'</p>':'';
 const check=note||proof?'<details'+(raw?.a?'':' open')+'><summary>校记 · 字词与出处</summary>'+note+proof+'</details>':'';
 const more=related[n]||F(n)?.more||[];
 return ['第'+r.n+'则 · '+t.issue,multi+'<h3>'+esc(r.title)+'</h3>'+
 '<div class="booknote">'+ui('plainScan',imgPage(page)+'<span>放大书影</span>','thumb',ids)+'<div>'+
 '<p class="minor">'+(src(page).src==='g0'||src(page).src==='g1'?'哈佛藏本':'国图藏本')+' · 扫描第 '+src(page).page+' 页　<a href="'+esc(src(page).url)+'" target="_blank" rel="noopener">原件 ↗</a></p>'+
 (canTranslate?'<div class="readingActions">'+trans()+link('ocr','读识别稿',n)+'</div>':link('ocr','读识别稿',n))+'</div></div>'+show+check+(typeof window.embeddedPage==='function'?'':'<a class="toExhibit" href="./index.html#/letter/'+r.id+'" target="_blank" rel="noopener">在晚清来信对照原刊 ↗</a>')+
 (more.length?link('plainScan','另查相关书影（'+more.length+'页）',more.join(',')):'')]
}
function tasksPage(l){
 const i=state.part,b=chapter(),end=state.issues.length===6;
 return ['办刊簿 · '+chapterLabel(),'<h3>'+intent()+'</h3>'+(cur()&&labelEarlier(cur())?small('旧版 · '+esc(labelEarlier(cur()))+'。'+esc(earlierRun().answers[cur()].summary||'')):'')+small(end?'已印六期，末尾的合订本会收录编选结果。':b[1]+'。本期已办 '+b[2].filter(done).length+' / '+b[2].length+' 件。')+
 foot(link('trail','支线簿 · '+storiesDone()+'/7'),mainBtn('resume','回到当前工作'))+
 '<h3>当期收发</h3>'+paged(l,deskOrder(i,state.answers),4,k=>done(k)?row('memo',k,recordDecision(k).label,titleOf(k)):k===cur()?row('resume',k,'正在处理',titleOf(k)):'<div class="notYet">尚未送到　·　'+titleOf(k)+'</div>')+
 '<div class="readingActions">'+link('album','来信图鉴')+link('issue','翻阅刊物')+link('library','原刊库')+'</div>']
}
function traces(l){
 const current=sides.filter(a=>state.started[a[0]]).sort((a,b)=>Number(done(a[1]))-Number(done(b[1])));
 return ['支线簿　'+storiesDone()+' / 7',current.length?paged(l,current,4,([a,b,label,w,go])=>row('trace',a,done(b)?'已办 · '+state.answers[b].label:cur()===b?go:w,label)):small('随来信出现的线索会自动记在这里。')];
}
function follow(l){
 const [a,b,label,w,go]=sideFor(l.n);
 const description={8:'同一原号跨卷刊出。',42:'何君明确引用福州原问。',48:'贾君说前卷讲得还不够细。',51:'江君明确引用第七卷的珍珠问题。',69:'后来刊有养蜂法，不能断定是专为严君而写。',159:'编辑在答复中比较了两种制版方式。',173:'编辑回顾了前答。胡君未说他读过旧信。'};
 return [label,'<h3>'+(done(b)?'已结案':cur()===b?go:cur()===a?'先办这封信':w)+'</h3>'+
 row('record',a,'前件 · '+(state.answers[a]?.label||'在案'),titleOf(a))+(done(b)?row('memo',b,'本次 · '+state.answers[b].label,titleOf(b)):'')+
 small(done(b)||cur()===b?description[a]:'新材料会随办刊送到，毋须另外翻找。')+
 foot(link('trail','支线簿'),mainBtn('resume',cur()===b?'接着追查':'继续办刊'))]
}
function recordDecision(k){
 const o=state.answers[k];
 if(k===1062&&!done(76))return {label:o.id==='full'?'井下图暂占一面':'矿图暂放版外',summary:'校钟和新安的算稿排齐后，还能换版。'};
 if(k===1156&&!done(190))return {label:'玻璃图暂排，尚可换版',summary:'收齐本期图版后再看能刊几幅。'};
 if(k===1069&&!done(159))return {label:o.id==='picture'?'蜂图暂入版':'先列篇目',summary:'严君需要的图说已经找到，尚余一面留给图版。'};
 return o
}
function memo(l){
 const k=l.n,o=recordDecision(k),n=idOf(k);
 return [titleOf(k),'<h3>'+o.label+'</h3><p>'+esc(o.summary)+'</p>'+small(o.private?'此项未排入当期。':'当期决定存入办刊簿。')+foot(link('record','查原刊',n),mainBtn('resume','合上'))]
}
function archiveShelf(l){
 let i=l.page,ids=lettersOf(i);
 return ['来信图鉴　'+responded()+' / 28','<h3>'+issueTitle(i)+' · '+books[i][0]+'</h3>'+
 '<div class="catalogue">'+ids.map(n=>done(n)?ui('record','<img alt="" src="art/'+F(n).art+'.svg"><span><small>'+F(n).who+'　'+n+'</small><b>'+prompts[n]+'</b></span>'+mark('收'),'collectLine',n):'<div class="notYet">第'+n+'则　·　待办</div>').join('')+'</div>'+pager(l,6)+foot(link('trail','支线簿'),link('library','查阅全刊'))]
}
const settingsRows=[['sound','案头音效'],['easy','白话对译'],['larger','加大字号'],['motion','纸页动效'],['alerts','支线弹出提示']];
function settings(){
 return ['设置',settingsRows.map(([k,v])=>ui('setting',v+'<b>'+(prefs[k]?'开':'关')+'</b>','setting '+(prefs[k]?'enabled':''),k,'role="switch" aria-checked="'+prefs[k]+'"')).join('')+
 '<label class="paceField">毛笔速度<select id="readPace"><option value="0">舒缓</option><option value="1">适中</option><option value="2">轻快</option></select></label>'+small('动效遵循系统的减少动态效果偏好。关闭弹出提示后，任务仍会挂在案边。')+foot(link('lesson','操作说明'),mainBtn('resume','完成'))]
}
function slotsPage(l){
 return [l.fresh?'选择新存档':'本机存档',small(l.fresh?'空位可以直接上任。使用旧位置时会再次确认。':'点击旧档继续。每次操作后自动保存到当前浏览器。')+
 slots.map((s,i)=>row(l.fresh?'prepare':s?'load':'prepare',i,'其'+SEQ[i]+'　'+(s?new Date(s.time).toLocaleString('zh-CN',{hour12:false}):'空白'),s?(s.editor||'未署名')+' · '+progressOf(s):'接印上任')).join('')+
 small(temporary?'存储权限不足，请在本页完成。':'换设备、移动文件或清理浏览器数据可能无法接续，合订后可另存刊物。')]
}
function settingsMenu(){
 return ['案头选单','<div class="menuGrid">'+[...(state.pos&&['letter','answer'].includes(state.view)?[['undo','重办上一件']]:[]),...(state.view==='answer'&&cur()!==8?[['ink','誊写原答']]:[]),['mission','办刊簿'],['album','来信图鉴'],['issue','我的刊物'],['settings','设置'],['lesson','操作说明'],['library','原刊库'],['about','关于'],['slots','存档'],['home','回主界面']].map(([k,t])=>ui(k,t,'flat')).join('')+'</div>'+small(temporary?'本页临时进度，关闭后将丢失。':'存档'+SEQ[active]+'　·　已自动保存')+(typeof window.embeddedPage==='function'?'':'<a class="toExhibit" href="./index.html" target="_blank" rel="noopener">晚清来信展厅 ↗</a>')];
}
const panels={
 record,transcript:record,mission:tasksPage,album:archiveShelf,settings,slots:slotsPage,menu:settingsMenu,pause:settingsMenu,trace:follow,trail:traces,memo,
 library:l=>['原刊库 · 324 条','<input type="search" placeholder="查原号、篇名、刊文或白话" id="query" aria-label="搜索历史刊本" value="'+esc(l.q)+'"><div id="hits">'+hits(l)+'</div><form id="jump"><label>合订书影 <input id="pageNo" type="number" required min="1" max="'+sources.length+'" value="'+(l.scanAt||1)+'"> / '+sources.length+'</label><button class="link" type="submit">翻到此页 '+icon('right')+'</button></form><a class="minor" href="原刊校读表.html" target="_blank" rel="noopener">游戏选录 28 则校读表 ↗</a>'],
 replace:l=>['使用存档'+SEQ[l.index]+'？','<p>接印后会覆盖这一位置的原进度，已下载的刊物不变。也可返回选择别的位置。</p>'+foot(link('closelayer','返回'),mainBtn('hire','选定此处',l.index))],
 undo:()=>['重办上一件','<p>撤回上一件的编辑决定，重新审阅。当期付印后，修改须另作补记。</p>'+foot(link('resume','保留原决定'),mainBtn('rollback','重新审阅'))],
 lesson:()=>['案头说明','<h3>拆信</h3><p>试画里的物件，或在原句上点出关键字。点“原刊”读选文和对译，点书影核字。</p><h3>定稿</h3><p>遇见没答完的事，系线等后文。点案边的“合线”看前后件，点“办刊簿”查本期。选单可导出或导入本机 JSON 存档。</p><h3>印成</h3><p>排好卷首，校样用印。六期之后还可补遗、装订，存下自己的刊本。</p>'+foot(link('settings','设置'),mainBtn('resume','知道了'))],
 about:()=>['格致新编 · 晚清来信','<h3>编辑《互相问答》</h3><p>从《格致汇编》选取 28 则问答、来稿和回函，重编为六期游戏，办稿次序与原刊有别。署名、交接、版面限额、取舍及配图安排属于试编。历史来信引述的是历史刊本。</p><p>每则问答节录据书影校读，今加标点，异体字酌调。对译、插图、题名、按语和改答均为今编。旧说仅供历史阅读。术语、工艺与验方请勿仿用。</p><p>原刊库含 324 条记录，涉及 320 个不同原号，检索识别稿未经通校。216 页书影取自哈佛藏本与中国国家图书馆藏本，原件链接由维基共享资源提供。</p><p>文字字体采用霞鹜文楷与马善政楷体。美术由 SVG 与 CSS 绘制。原刊图版可在书影内单独核对。</p><a href="原刊校读表.html" target="_blank" rel="noopener">校阅选文及对译 ↗</a>'+foot(link('lesson','操作说明'),mainBtn('library','查原刊'))]
};
function libraryAction(id,v,val){
 const l=layers.at(-1);
 switch(id){
 case 'closelayer':if(layers.length>1){layers.pop();paintPanel()}else shut();break;
 case 'resume':shut();break;
 case 'pg':l.page+=v;l.scroll=0;paintPanel();break;
 case 'part':l.part=v;l.scroll=0;paintPanel();break;
 case 'record':panel('record',{n:v,part:0});break;
 case 'ocr':panel('transcript',{n:v,part:l.part||0});break;
 case 'memo':case 'trace':panel(id,{n:v});break;
 case 'album':panel('album',{page:state.part});break;
 case 'setting':prefs[val]=!prefs[val];if(val==='sound')play('turn');draw();paintPanel();break;
 case 'arcLine':openFocus(20,{clip:[59.8,63.45,3.94,15.64]});break;
 case 'clipSource':{
   const r=rubrics.find(x=>x[0]===v);
   if(r)openFocus(v,{clip:r.slice(1,5)});
   break
 }
 case 'locateText':{const [n,part]=val.split('-');openFocus(readings[n][part+'p'],{n:+n,part});break}
 case 'scan':case 'plainScan':zPages=val.split(',').map(Number);zi=0;zLetter=id==='scan'&&!home&&N()&&['letter','answer','activity','ink'].includes(state.view)?{n:N(),part:state.view==='letter'?'q':'a'}:null;openScan();break;
 default:if(panels[id])panel(id);break
 }
}
function openFocus(page,mark){
 zPages=[page];zi=0;zLetter=mark;openScan();
 const img=$('scan').querySelector('img');
 const locate=()=>{if(zoom.open&&zLetter===mark&&!$('locate').hidden&&$('locate').textContent==='定位')$('locate').click()};
 if(img.complete&&img.naturalWidth)requestAnimationFrame(locate);
 else img.onload=()=>{img.onload=null;locate()}
}
function openScan(){
 const k=zPages[zi],s=src(k),b=zLetter?.clip?[zLetter.clip]:zLetter&&readings[zLetter.n]?.[zLetter.part+'p']===k?window.highlights?.[zLetter.n]?.[zLetter.part]:null;
 if(zLetter)zLetter.box=b;
 $('scan').querySelector('img').onload=null;
 $('scan').querySelector('img').src=pageUrl(k);
 $('view').className='';$('view').scrollTo(0,0);$('large').textContent='放大';
 $('zpage').textContent=(zPages.length===1?'书影 '+k:(zi+1)+' / '+zPages.length);
 $('zprev').disabled=zi===0;$('znext').disabled=zi===zPages.length-1;
 $('zprev').hidden=$('znext').hidden=zPages.length===1;
 $('origin').href=s.url;$('locate').hidden=!b;$('locate').textContent='定位';
 $('boxes').innerHTML=b?b.map(([x,y,w,h])=>'<i style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"></i>').join(''):'';
 $('boxes').hidden=false;
 if(zPages.length===sources.length&&$('pageNo')){layers.at(-1).scanAt=k;$('pageNo').value=k}
 if(!zoom.open)zoom.showModal()
}
$('zprev').onclick=()=>{zi--;openScan()};$('znext').onclick=()=>{zi++;openScan()};$('zclose').onclick=()=>zoom.close();
function scalePoint(x=.5,y=.25,on=true){
 const v=$('view');v.classList.toggle('expand',on);$('large').textContent=on?'适屏':'放大';
 if(on)v.scrollTo($('scan').clientWidth*x-v.clientWidth/2,$('scan').clientHeight*y-v.clientHeight*.29)
}
$('locate').onclick=()=>{
 if(!zLetter?.box?.length)return;
 if($('locate').textContent==='隐藏'){$('boxes').hidden=true;$('locate').textContent='定位';return}
 $('boxes').hidden=false;const [x,y,w]=!zLetter.clip&&typeof aimAt==='function'&&!folio.open?aimAt(zLetter.n,zLetter.part,cur()||zLetter.n):zLetter.box[0];scalePoint((x+w/2)/100,y/100);$('locate').textContent='隐藏'
};
$('large').onclick=()=>scalePoint(.5,.19,!$('view').classList.contains('expand'));
let pan=null,dragged=false;
const scanEl=$('scan');
scanEl.querySelector('img').draggable=false;
scanEl.onpointerdown=e=>{
 dragged=false;
 const v=$('view');
 if(e.pointerType!=='mouse'||e.button!==0||!v.classList.contains('expand'))return;
 pan={id:e.pointerId,x:e.clientX,y:e.clientY,left:v.scrollLeft,top:v.scrollTop};scanEl.setPointerCapture(e.pointerId);
};
scanEl.onpointermove=e=>{
 if(!pan||pan.id!==e.pointerId)return;
 const dx=pan.x-e.clientX,dy=pan.y-e.clientY;
 if(!dragged&&Math.hypot(dx,dy)<5)return;
 dragged=true;scanEl.classList.add('panning');$('view').scrollTo(pan.left+dx,pan.top+dy)
};
scanEl.onlostpointercapture=()=>{pan=null;scanEl.classList.remove('panning')};
$('scan').onclick=e=>{if(dragged){dragged=false;return}const r=$('scan').getBoundingClientRect();scalePoint((e.clientX-r.x)/r.width,(e.clientY-r.y)/r.height,!$('view').classList.contains('expand'))};
