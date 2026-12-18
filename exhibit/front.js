'use strict';
const el=id=>document.getElementById(id);
const escapeHTML=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={
 arrow:'M4 12H20M14 6L20 12L14 18',back:'M20 12H4M10 6L4 12L10 18',
 up:'M5 19L19 5M7 5H19V17',down:'M12 4V20M6 14L12 20L18 14',
 next:'M9 5L16 12L9 19',prev:'M15 5L8 12L15 19',
 search:'M16 16L21 21M18 10.5A7.5 7.5 0 1 1 3 10.5A7.5 7.5 0 1 1 18 10.5Z',
 mark:'M6 3H18V21L12 17L6 21Z',
 close:'M5 5L19 19M19 5L5 19',plus:'M5 12H19M12 5V19',minus:'M5 12H19',
 expand:'M14 4H20V10M4 10V4H10M4 14V20H10M14 20H20V14',
 reset:'M4 11V5M4 11H10M4.5 10A8 8 0 1 1 5 16',
 book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20M5 9Q7 8 9 9M5 12Q7 11 9 12',
 ink:'M14 13L21 4Q22 1 19 3L10 10L14 13M10 10C4 10 7 18 2 20Q12 21 14 13M4 20Q8 19 9 16',
 link:'M9 15L15 9M10 7L13 4A5 5 0 0 1 20 11L17 14M14 17L11 20A5 5 0 0 1 4 13L7 10',
 download:'M12 3V16M6 10L12 16L18 10M4 16V21H20V16',
 leaf:'M6 3H19V21H6ZM10 3V21M13 6H16V13H13ZM4 7H8M4 12H8M4 17H8',
 fit:'M4 9H9V4M15 4V9H20M4 15H9V20M15 20V15H20'
};
function icon(k){return `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`}
const main = el('main'), frame = el('lightbox');
const {issues,frames,supplement}=exhibit;
const catalogue=[...archive];catalogue.splice(270,0,supplement);
const byId=id=>Number(id)===325?supplement:archive[Number(id)-1];
const issueByName=new Map(issues.map((v,i)=>[v.name,i+1]));
const at=(id,i=0)=>issueByName.get(byId(id).parts[i].issue);
const source=n=>sources[Number(n)-1];
const numberOf=r=>r.n===null?'无号回函':`第 ${r.n} 号`;
const repeated=new Set([289,293,294,295]);
const lettersWithLinks=new Set(edges.flatMap(e=>[e.source,e.target]));
const seenLinks=new Set(edges.filter(e=>e.category==='新回应').flatMap(e=>[e.source,e.target]));
const PAGE=12;
const storageName='wanqing:bookmarks:1';
let saved=new Set();
try {saved=new Set(JSON.parse(localStorage.getItem(storageName)||'[]').filter(id=>Number.isInteger(id)&&byId(id)))}catch{}
let toastTimer;
function say(t){clearTimeout(toastTimer);el('message').textContent=t;el('message').classList.add('show');toastTimer=setTimeout(()=>el('message').classList.remove('show'),2400)}
function bookmark(id,withText=false){
 const on=saved.has(id), title=on?'移除书签':'加入书签';
 return `<button type="button" data-save="${id}" class="bookmark${on?' on':''}" aria-pressed="${on}" title="${title}" aria-label="${title} · ${numberOf(byId(id))}">${icon('mark')}${withText?`<span>${on?'已收藏':'收藏'}</span>`:''}</button>`
}
const converted=Array.from(exhibit.toChars),cc=new Map(Array.from(exhibit.fromChars).map((ch,i)=>[ch,converted[i]]));
for(const [a,b] of Object.entries({'猫':'猫','鑑':'鉴','鑒':'鉴','舘':'馆','響':'响','綠':'绿','靑':'青','爲':'为','啓':'启','圗':'图','甁':'瓶','彚':'汇','氷':'冰','麽':'么','衞':'卫','裏':'里','刋':'刊','臺':'台','窓':'窗','卽':'即','眞':'真','歴':'历','畧':'略','濶':'阔'}))cc.set(a,b);
const simplify=s=>Array.from(s,c=>cc.get(c)||c).join('').toLowerCase();
const searchable=catalogue.map(r=>({r,title:simplify(r.title),texts:r.parts.map(v=>simplify(v.text)),
 other:simplify([r.parts.map(v=>v.issue).join('|'),...(readings[r.id]?['q','qt','a','at'].map(k=>readings[r.id][k]):[])].join('|'))}));
function queryInfo(q){
 const word=simplify(q.trim());const parsed=word.match(/^(?:第\s*)?(\d{1,4})\s*(?:号|则)?$/);
 return {number:parsed?+parsed[1]:null,words:parsed?[]:word.split(/\s+/).filter(Boolean)}
}
function highlight(s,words){
 if(!words.length)return escapeHTML(s);
 const base=simplify(s);let at=0,out='',limit=0;
 while(at<base.length&&limit++<90){
  let found=-1,size=0;
  for(const w of words){const pos=base.indexOf(w,at);if(pos!==-1&&(found<0||pos<found)){found=pos;size=w.length}}
  if(found<0)break;
  out+=escapeHTML(s.slice(at,found))+'<mark>'+escapeHTML(s.slice(found,found+size))+'</mark>';at=found+size
 }
 return out+escapeHTML(s.slice(at))
}
function route(){
 const [path,qs='']=(location.hash.replace(/^#\/?/,'')||'home').split('?');
 const [page,id]=path.split('/');
 return {page,id:Number(id),params:new URLSearchParams(qs)}
}
function options(){
 const p=route().params;
 return {q:(p.get('q')||'').slice(0,80),issue:Math.min(60,Math.max(0,parseInt(p.get('issue'),10)||0)),tag:p.get('tag')||'',pg:Math.max(1,parseInt(p.get('pg'),10)||1)}
}
function queryFor(o){
 const p=new URLSearchParams();
 for(const key of ['q','issue','tag','pg','part','scan','tab'])if(o[key]&&!(key==='pg'&&o[key]===1))p.set(key,o[key]);
 return p.toString()?'?'+p:''
}
const letterURL=(id,opts={},part=0)=>'#/letter/'+id+queryFor({...opts,part});
const listURL=opts=>'#/all'+queryFor(opts);
const tagChoices=[['','全部来信'],['respond','读者接续'],['links','后续与互引'],['again','分期刊答'],['game','游戏选文'],['repeat','原刊重号'],['more','关联图文'],['extra','无号回函'],['marks','我的书签']];
function matched(o){
 const {number,words}=queryInfo(o.q);
 return searchable.filter(({r,title,texts,other})=>{
  if(o.issue&&!r.parts.some(v=>v.issue===issues[o.issue-1].name))return false;
  switch(o.tag){
   case 'marks':if(!saved.has(r.id))return false;break;
   case 'respond':if(!seenLinks.has(r.id))return false;break;
   case 'links':if(!lettersWithLinks.has(r.id))return false;break;
   case 'again':if(r.parts.length<2)return false;break;
   case 'game':if(!window.legacyReadings.has(r.id))return false;break;
   case 'gloss':if(!readings[r.id])return false;break;
   case 'repeat':if(!repeated.has(r.n))return false;break;
   case 'more':if(!extensions.some(e=>e.id===r.id))return false;break;
   case 'extra':if(r.id!==325)return false;break;
  }
  if(number!==null)return r.n===number;  // 实印号
  return words.every(w=>title.includes(w)||texts.some(t=>t.includes(w))||other.includes(w))
 })
}
const readingLabel=(raw,k)=>k==='q'?raw.kind:(raw.aKind||'原答节录');
const passageKeys=(raw,p)=>['q','a'].filter(k=>raw?.[k]&&p.pdfPages.includes(raw[k+'p']));
function readingHit(raw,p,words){
 if(!words.length)return;
 for(const suffix of ['','t']){
  for(const k of passageKeys(raw,p)){
   const value=raw[k+suffix],base=simplify(value),word=words.find(w=>base.includes(w));
   if(word)return {value,word,k,tab:suffix?'plain':'quote'}
  }
 }
}
function partOf(item,o){
 if(o.issue)return Math.max(0,item.r.parts.findIndex(v=>v.issue===issues[o.issue-1].name));
 const words=queryInfo(o.q).words;
 const found=item.r.parts.findIndex(p=>readingHit(readings[item.r.id],p,words));
 if(found>=0)return found;
 return words.length?Math.max(0,item.texts.findIndex(t=>words.some(w=>t.includes(w)))):0
}
function makeHeader(page){
 const home=page==='home',marks=options().tag==='marks';
 const nav=(name,link,active)=>`<a href="${link}" ${active?'aria-current="page"':''}>${name}</a>`;
 el('mast').innerHTML=`<div class="wrap topbar">
  <a class="brand" href="#/" aria-label="晚清来信首页"><img width="34" height="34" src="exhibit/mark.svg" alt="">${home?'格致汇编<span>数字展</span>':'晚清来信'}</a>
  <nav aria-label="展览导航">${nav('来信总目','#/all',page==='all'&&!marks)}${nav('卷期年表','#/issues',page==='issues')}${nav('资料说明','#/about',page==='about')}</nav>
  <a href="#/all?tag=marks" class="marks" title="我的书签" aria-label="我的书签" ${marks?'aria-current="page"':''}>${icon('mark')}<span id="savedCount">${saved.size||''}</span></a>
  <a class="game" href="./game.html" title="办刊游戏《格致新编》">${icon('ink')}<span>格致新编<small>游戏</small></span>${icon('up')}</a>
 </div>`;
 el('footer').innerHTML=`<div class="wrap foot"><a href="#/">晚清来信</a><span>《格致汇编》互相问答数字展</span><a href="#/about">资料与数据</a><a href="./game.html">办刊游戏 ${icon('up')}</a></div>`
}
function hero(){
 return `<section class="hero"><div class="wrap intro">
 <div class="lede">
  <div class="date"><i></i>上海 <span>1876 — 1892</span></div>
  <div class="title"><h1>晚清来信</h1><b aria-label="互相问答">互相<br>問答</b></div>
  <p>黑猫背上为何冒火星？钟敲到第几下算正午？</p>
  <p>一百多年前，读者把这些问题寄到上海。《格致汇编》将来信和答复刊在“互相问答”栏，下一卷里，有时还有另一位读者的回音。</p>
  <div class="totals"><span><b>60</b> 期刊物</span><span><b>325</b> 条刊文</span><span>均附节录与白话对译</span></div>
 </div>
 <figure class="engraving">
 <div class="orb"><span></span></div><div class="track"></div><div class="plate"><img width="1150" height="1835" alt="《格致汇编》第一年第一卷，格致略论第二图中的天文镜" src="exhibit/plates/g0-13.jpg" fetchpriority="high"></div>
 <figcaption><button data-plate="g0-13" title="打开创刊号原图"><span>格致略論</span> 第二圖</button></figcaption>
 <a class="inscription" href="#/letter/107"><span>第 107 号</span> 武昌王君用天文镜看月亮 ${icon('arrow')}</a>
 </figure>
 </div></section>`
}
function outOptions(choices,active){return choices.map(([k,v])=>`<option value="${k}"${String(active)===String(k)?' selected':''}>${escapeHTML(v)}</option>`).join('')}
function listing(home){
 const o=options();
 return `${home?hero():''}<section class="wrap listing" id="listing" aria-labelledby="listTitle">
 <div class="heading"><${home?'h2':'h1'} id="listTitle">${o.tag==='marks'?'我的书签':'来信总目'}</${home?'h2':'h1'}><span id="count" aria-live="polite"></span>
 <form id="find" role="search"><label class="search">${icon('search')}<input id="q" type="search" maxlength="80" value="${escapeHTML(o.q)}" autocomplete="off" aria-label="检索题意、地名、原刊号、正文或译文" placeholder="搜原刊号、地名、正文或译文"></label>
 <label class="choice"><select id="issue" aria-label="筛选卷期">${outOptions([[0,'全部卷期'],...issues.map((v,i)=>[i+1,v.name])],o.issue)}</select></label>
 <label class="choice"><select id="tag" aria-label="筛选来信">${outOptions(tagChoices,o.tag)}</select></label></form>
 </div><div id="results"></div></section>`
}
function libraryRow(item,o,words){
 const {r,title,texts}=item, part=partOf(item,o), t=r.parts[part];
 let excerpt='';
 if(words.length&&!words.every(w=>title.includes(w))){
  const hit=readingHit(readings[r.id],t,words);
  const value=hit?.value||t.text,word=hit?.word||words.find(w=>texts[part].includes(w));
  if(word){
   const i=simplify(value).indexOf(word),a=Math.max(i-17,0),b=i+word.length+26;
   excerpt=`<small>${hit?(hit.tab==='plain'?'白话':'节录'):'识别稿'} · ${a?'…':''}${highlight(value.slice(a,b),words)}${value.length>b?'…':''}</small>`
  }
 }
 const flag=r.parts.length>1?(o.issue?(part?'续答':'先刊'):'分期刊答'):seenLinks.has(r.id)?'读者接续':repeated.has(r.n)?'重号':r.id===325?'另刊':window.legacyReadings.has(r.id)?'游戏选文':'';
 return `<article class="row"><a href="${letterURL(r.id,o,part)}" data-rid="${r.id}"><span class="num">${numberOf(r)}</span><div class="rowTitle">${highlight(r.title,words)}${excerpt}</div>
 <span class="flag">${flag}</span><span class="which">${t.issue}</span>${icon('arrow')}</a>${bookmark(r.id)}</article>`
}
function pager(o,pg,max){
 const btn=(n,title,aria)=>n>max||n<1?`<span class="pass">${title}</span>`:`<a href="${listURL({...o,pg:n})}" aria-label="${aria}"${pg===n?' aria-current="page"':''}>${title}</a>`;
 const points=[...new Set([1,pg-1,pg,pg+1,max])].filter(v=>v>0&&v<=max).sort((a,b)=>a-b);
 return max<2?'':`<nav class="pager" aria-label="目录分页">${btn(pg-1,icon('prev'),'上一页')}${points.map((n,i)=>(i&&points[i-1]<n-1?'<span>…</span>':'')+btn(n,n,'第 '+n+' 页')).join('')}${btn(pg+1,icon('next'),'下一页')}</nav>`
}
function results(){
 const o=options(), rows=matched(o), pages=Math.ceil(rows.length/PAGE), pg=Math.max(1,Math.min(o.pg,pages)), start=(pg-1)*PAGE;
 el('count').textContent=rows.length+' 条';
 const words=queryInfo(o.q).words;
 const tagLine={respond:'原刊中能追到另一位读者直接回应的八组往来。',again:'同一个原刊号的问与答分在两期。',repeat:'这四个印号各自对应两条不同内容。',marks:'书签保存在本机浏览器。',game:'《格致新编》六期试编用到的 28 则刊文。',gloss:'总目各条均附节录与白话对译。',links:'含读者回应、续办和编者互引。',more:'从来信可回看相关旧文、图版与后续文章。'};
 const note=o.issue?issueNote(o.issue):'';
 const filter=!!(o.issue||o.tag||o.q);
 const controls=filter?`<div class="filtered"><span>${tagLine[o.tag]||''}</span><a href="#/all">清除筛选 ${icon('close')}</a></div>`:'';
 el('results').innerHTML=note+controls+(rows.length?
 `<div class="records">${rows.slice(start,start+PAGE).map(t=>libraryRow(t,{...o,pg},words)).join('')}</div>${pager(o,pg,pages)}<div class="listFoot"><p>题目为今拟。检索范围含节录、白话对译与尚未通校的识别稿。</p><button data-action="csv">${icon('download')} 导出${filter?'结果':'总目'} CSV</button></div>`:
 `<div class="empty">${o.tag==='marks'&&!saved.size?'还没有书签。点一封信旁的书签，便能在这里再读。':o.issue&&!issues[o.issue-1].count&&o.issue!==38?'本期未见编号问答。':'没有匹配的来信。可试试较短的字词或原刊号。'}<a href="#/all">查看全部来信 ${icon('arrow')}</a></div>`)
}
