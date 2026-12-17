'use strict';
const printingNote=()=>state.part===3?(val(76)==='move'?'本期保留图和长解，校钟改入第五期。':columns(4).includes(1062)?'矿井图改在第五期刊出。':'矿井图与车速摘要同刊。'):state.part===0?'点篇名定头篇。刊出后，读者能从后来各期追溯前问。':'点篇名更换头篇，翻阅清样后方可付印。';
function outline(){
 const b=draftIssue();
 return head(link('undo',icon('left')+'重办末件'),'<span>'+issueTitle(state.part)+' · 排样</span>')+
 heading('哪篇放在卷首？')+small(printingNote())+
 '<div class="contents">'+b.pages.map((p,i)=>ui('lead','<b>'+(i?SEQ[i]:'头篇')+'</b><span>'+((p.k>1000&&p.k!==1008)?titleOf(p.k):p.k===78&&state.part===4?'正午校钟 · 移入':prompts[p.n])+'</span><small>'+(p.plate?'附原图':p.long?'详解':p.paired?'对读':p.decision==='试编改答'?'改答':'')+'</small>'+icon(i?'right':'book'),'issueLine '+(i?'':'selected'),p.k)).join('')+'</div>'+
 foot(link('log','处理记录'),primaryLink('逐页校样','proof'))
}
function sheets(b){
 let leaves=[];
 b.pages.forEach(p=>{
  if(p.prior)leaves.push({p,type:'pair'});
  leaves.push({p,type:'main'});
  if(p.longText)leaves.push({p,type:'long'});
  if(p.plate)leaves.push({p,type:'image'})
 });return leaves
}
function leafBody({p,type}){
 const r=readings[p.n],title=heading(p.title),m=small(p.who+' · '+p.issue+' · 第'+p.n+'则');
 if(type==='image')return heading(captions[p.plate])+ui('plainScan',imgPage(p.plate),'fac',p.plate)+small('原刊图版 · 图题今拟，点图放大');
 if(type==='pair')return heading('前件 · '+prompts[p.paired])+small(historic(p.paired)+' · 原刊第'+p.paired+'则，附录对读')+cap('問','',pair(p.prior,p.priorT))+cap('答','',pair(p.oldA,p.oldAT));
 if(type==='long')return heading(p.n===76?'车速之比':'三角田疑题')+small('据原解今述 · 详解')+'<p class="expanded">'+p.longText+'</p>'+source(r.ap,'核对原算稿');
 return '<div class="proofBody">'+title+m+(p.q?'<p>'+mark('問')+' '+pair(p.q,p.qt)+'</p>':'')+
 (p.a?'<p class="original">'+mark(p.at?'答':'擬')+' '+(p.at?pair(p.a,p.at):esc(p.a))+'</p>':'')+
 '<div class="annotation">'+(p.decision==='试编改答'?'试编改答 · ':'编按　')+esc(p.summary)+'</div></div>'
}
function pageProof(){
 const all=sheets(draftIssue()),j=state.proof,b=all[j],last=j===all.length-1;
 return head(link('layout',icon('left')+'目录'),'<span>校样 '+(j+1)+' / '+all.length+'</span>'+trans()+link('record','原页',b.type==='pair'?b.p.paired:b.p.n))+
 leafBody(b)+foot(j?link('prev',icon('left')+'前页'):null,primaryLink(last?'核定付印':'核过，下一页','next'))
}
function sign(){
 const b=draftIssue();
 return head(link('layout',icon('left')+'再排目录'),'<span>'+issueTitle(state.part)+' · 付印</span>')+
 '<div class="readyTitle"><button data-do="print" class="carved" aria-label="盖印付印"><img src="art/stamp.svg" alt=""><b>盖印付印</b></button>'+heading('《'+b.pages[0].title+'》')+small('卷首绣像 · 盖印后本期定稿')+'</div>'+
 '<div class="pressSlip"><span>'+b.pages.length+' 篇</span><span>'+sheets(b).length+' 页</span><span>'+b.pages.filter(x=>x.plate).length+' 张附图</span></div>'+
 '<label class="field">本期编者按<textarea rows="2" id="note" placeholder="选填，最多八十字" maxlength="80">'+esc(state.note)+'</textarea></label>'+pickText('note')+
 ''
}
const forward=['张某等到了答稿。他问的每一件事都有了下落吗？','新安又来一信，这回写满了六大张。','矿井图已到，算题却也等着版面。','订户寄来一圆银洋，够不够订全年？','铜镜和瓶塞，两个旧问题都有了新见闻。','六期皆已付印。检点旧账，准备合订。'];
function printed(){
 const b=state.issues.at(-1);
 return head('<span class="stampedSeal">印成</span>'+'<span>'+b.name+'</span>',link('issue','历期刊物'))+
 '<div class="finished"><div class="miniVolume">'+cover(issueTitle(state.part))+'</div><div>'+heading(issueTitle(state.part)+'已印成')+'<p>'+b.pages.length+' 篇　'+sheets(b).length+' 页</p>'+link('readIssue','翻阅本期',state.part)+'</div></div>'+
 '<p class="advice">'+forward[state.part]+'</p>'+foot(link('saveIssue','保存本期',state.part),mainBtn('advance',state.part===5?'整理合订':('开'+issueTitle(state.part))+icon('right')))
}
function errata(){
 const q=val(46)==='defer',u=val(155)==='promise';
 return head(mark('核')+'<span>卷末校记</span>',link('issue','翻旧刊'))+
 heading('两处旧账，如何落笔？')+
 '<div class="reviewBlock">'+link('record','第二期 · 十万人的账 '+icon('scan'),46)+'<p>'+byKey(46,{fix:'当时据复算改了答稿，原刊的异文仍应保留。',note:'当时已随文加注，可在总目再列一次。',defer:'还记得那笔未决的账吗？每人应出 15.21 两。'})+'</p></div>'+
 '<div class="reviewBlock">'+link('record','第五期 · 验水 '+icon('scan'),155)+'<p>'+(u?'你约了下次。下卷暂未查到相应专答。':'你未约定刊期。验水的后续仍待考。')+'</p></div>'+
 small('未查到后文的地方会注明“待考”。')+
 foot(link('errChoice','只列勘校索引','index'),mainBtn('errChoice',q?'补写复算校记':'写入校记','full'))
}
const formerAdd=[
 [42,'两地的软木','福州问瓶塞，粤东何君说所见之树生于江溪。原刊请寄木段和树图，是否寄达未详。'],
 [179,'铜镜的余波','前答自称只是推测。第九卷还征求解释，另可参看《门外汉漫笔》的评论。'],
 [69,'给草园主人的书目','第一年第四卷谈养蜂获利。第十卷《西国养蜂法》与第十一卷续篇可接着读。']
];
const possibleAdd=[
 [42,'致粤东何君','君言树生溪间，与前卷所猜不同。烦绘树形，附木一段。倘有下卷，愿将两地所见并陈，供读者辨认。'],
 [179,'致广东胡君','来信说镜背添一圈，日光中也添一圈。此说出自何人？若能问得亲见者，请补记当日所见，莫使猜想传成定论。'],
 [69,'致镇江严君','春来草花开时，烦记园中哪种花先引蜂来。随函奉上第十、十一卷养蜂文字，若与园中所见不合，愿再闻之。']
];
function supplements(){
 return head(link('errata',icon('left')+'校记'),'<span>卷末补遗</span>')+
 heading('最后一页，留给谁？')+small('选一封回札，随合订本寄出。')+
 '<div class="opts">'+possibleAdd.map(([n,name,note])=>ticket('add',name,note,n)).join('')+'</div>'
}
const colors={'青黛':'#244354','绛红':'#7e3028','松绿':'#2c5648'};
function bindingInfo(){
 return head(link('supplement',icon('left')+'补遗'),'<span>合订 · 题签</span>')+
 heading('在封面留下你的名字')+
 '<div class="swatches">'+Object.entries(colors).map(([s,c])=>ui('color','<i style="background:'+c+'"></i>'+s+(s===state.cover?' ✓':''),'swatch',s)).join('')+'</div>'+
 '<label class="field">编者署名<input id="editor" placeholder="可不署名" maxlength="14" value="'+esc(state.editor)+'"></label>'+pickText('editor')+'<label class="field">卷首题记<textarea maxlength="100" rows="2" id="endnote" placeholder="选填，写给翻阅这本书的人">'+esc(state.endnote)+'</textarea></label>'+pickText('endnote')+
 foot(link('issue','翻阅六期'),mainBtn('sew','穿线装订'))
}
function sewing(){
 const j=state.tie;
 return head(j?mark('訂'):link('closing',icon('left')+'题签'),'<span>四眼线装 · '+j+'/4</span>')+
 '<div class="bindWork"><div class="bound" style="--dye:'+colors[state.cover]+';--thread:'+Math.max(0,j-1)*25+'%">'+
 '<i class="cord"></i>'+[0,1,2,3].map(i=>ui('stitch',i<j?'✓':i===j?i+1:'','hole '+(j===i?'ready':i<j?'tied':''),i,'style="top:'+(12.5+25*i)+'%" aria-label="第'+(i+1)+'针" '+(i!==j?'disabled':''))).join('')+
 '<span class="nameband">格致新編</span><span class="firstcap">互相問答　六期合訂</span></div></div>'+
 small(j===4?'书已装好。翻开末页，回看读者所赠的一副对联。':'从上向下依次点亮书孔，也可按下方按钮装订。')+
 foot(j<4?link('autosew','直接装订'):null,j<4?mainBtn('stitch','落第'+SEQ[j]+'针',j):mainBtn('end','翻开合订本'))
}
function ending(){
 const len=state.issues.reduce((a,b)=>a+b.pages.length,0);
 return head(mark('合訂')+'<span>格致新编</span>',link('home','返回主界面'))+
 '<div class="finishPoem"><p>亦愛蓮室主人　來書末贈聯</p><h2>豈能盡如人意<br>但求無愧我心</h2>'+source(32,'原刊第六十三则')+'</div>'+
 '<div class="endFacts"><b>'+esc(state.editor||'未署名')+'　编</b><p>六期 · '+len+' 篇　　图鉴 '+responded()+'/28　　支线 '+storiesDone()+'/7</p></div>'+
 '<div class="endActions">'+link('issue','重读六期')+link('album','我的图鉴')+link('trail','往来始末')+'</div>'+
 foot(link('bindingNote','题记与补遗'),mainBtn('saveBound','保存合订本'))
}
Object.assign(panels,{
 issue:()=>['我的刊物',state.issues.map((b,i)=>row('readIssue',i,b.pages.length+' 篇 · '+sheets(b).length+' 页',issueTitle(i)+'　'+b.name)).join('')+
  (state.issues.length<6?row('log',0,'本期处理记录',chapterLabel()):'')+
  (state.view==='end'?foot(link('bindingNote','卷首与补遗'),mainBtn('saveBound','保存合订本')):'')+(!state.issues.length?small('创刊号尚在编辑中。可点本期记录查看已办来信。'):'')],
 log:l=>['本期记录',paged(l,chapter()[2].filter(done),5,k=>row('memo',k,state.answers[k].label,titleOf(k)))+(state.part===4&&[78,1062].some(k=>columns(4).includes(k))?small('含第四期改排的材料，见本期目录。'):'')],
 bindingNote:()=>['题记与补遗',heading(esc(state.editor||'未署名')+'　编')+(state.endnote?'<p>'+esc(state.endnote)+'</p>':'')+'<h3>校记</h3><p>'+state.errata+' '+state.water+'</p><h3>补遗</h3><p>'+state.add+'</p>'],
 readIssue:l=>{
  const b=state.issues[l.i];
  return [issueTitle(l.i)+' · '+b.name,(b.note?'<div class="annotation">'+esc(b.note)+'</div>':'')+
   paged(l,b.pages,5,p=>row('readLeaf',p.k,p.decision,p.title))+foot(link('saveIssue','保存本期',l.i),mainBtn('readLeaf','从头翻阅',b.pages[0].k))]
 },
 readLeaf:l=>{
  const rows=sheets(state.issues[l.i]),b=rows[l.page];
  return [issueTitle(l.i)+' · 已印',
   '<div class="readingActions">'+trans()+link('record','查原刊',b.type==='pair'?b.p.paired:b.p.n)+'</div>'+leafBody(b)+pager(l,rows.length)]
 }
});
const screens={letter:inquiry,answer:inquiry,activity:inquiry,ink:()=>typeof quillPage==='function'?quillPage():handwriting(),layout:composeArt,proof:proofArt,press:sign,printed:printedArt,errata,supplement:supplements,closing:bindingInfo,sew:sewing,end:endArt};
const inked=()=>state.ink[N()]?.ink||0;
let prefetchPrint=null;
function preparePrint(){
 if(typeof editionAssets!=='undefined')return Promise.resolve();
 if(!prefetchPrint)prefetchPrint=new Promise((resolve,reject)=>{
  const js=document.createElement('script');js.src='export-art.js';
  js.onload=resolve;js.onerror=()=>{prefetchPrint=null;js.remove();reject(Error('印版未载入'))};document.head.append(js)
 });
 return prefetchPrint
}
function draw(animate=false,stamp=false){
 activePen?.reset();activePen=null;clearInterval(chimeTime);
 const v=home?(setupMode?'hire':'welcome'):state.view;
 document.body.className=[home?'opening':'inGame',setupMode?'taking':'',prefs.larger?'big':'',prefs.motion?'':'still',v==='end'?'last':''].join(' ');
 $('goal').hidden=home;$('mail').disabled=$('book').disabled=home;$('toMenu').disabled=home;
 $('menu').dataset.do=home?'settings':'menu';
 $('menu').querySelector('span').textContent=home?'设置':'选单';
 if(!home)journalArt();
 paper.className='paper '+v;paper.innerHTML=home?(setupMode?takeOffice():landing()):screens[v]();
 if(v==='printed'||v==='end')preparePrint().catch(()=>{});
 bindStudio(v);if(v==='ink')typeof quillBind==='function'?quillBind():fillInk();

 if($('kitten')){
  const cat=$('kitten');
  const purr=()=>{
   if(cat.classList.contains('lit'))return;
   cat.classList.add('lit');play('write');
   if($('tip'))$('tip').textContent='火星、轻响、手指发痒。翻到答稿，看看当年怎样解释。';
   setTimeout(()=>cat.classList.remove('lit'),820)
  };
  cat.onclick=purr;cat.onpointermove=e=>{if(e.buttons)purr()}
 }
 for(const id of ['editor','note','endnote'])if($(id)){
 const wipe=paper.querySelector('[data-do=cleartext][data-v="'+id+'"]');
 if(wipe)wipe.hidden=!$(id).value;
 $(id).oninput=e=>{state[id]=e.target.value;if(wipe)wipe.hidden=!e.target.value;save()}
 }
 if($('teach'))$('teach').onchange=e=>state.guide=e.target.checked;
 if(animate){
  void paper.offsetWidth;paper.classList.add(stamp?'impressed':'unfold');
  if(v==='letter'){$('mail').classList.remove('openingMail');void $('mail').offsetWidth;$('mail').classList.add('openingMail')}
 }
 soundLabel();save();
}
function go(v,stamp=false,quiet=false){
 clearStudio();
 if(folio.open)shut();$('ribbon').hidden=true;
 if(!home)state.view=v;
 if(!quiet)play(stamp?'stamp':'turn');draw(!quiet,stamp);window.scrollTo(0,0);
 if(temporary)flash('浏览器未开放本机存储，进度只在当前页有效。')
}
function arrive(){
 const k=cur();if(!k){state.lead=0;state.proof=0;go('layout',true);return}
 const side=sideFor(k);
 if(side&&k===side[1])state.flags[k]=true;
 go('letter');
 if(side&&k===side[1]&&k!==1008)noticeArt(side[0],'new')
}
function commit(id){
 if(state.view!=='answer'||home)return;
 const k=cur(),o=choices(k).find(q=>q.id===id);if(!o)return;
 state.answers[k]={...o};state.pos++;
 const s=sideFor(k);
 state.receipt=(s&&s[1]===k?'已结 · '+s[2]:prompts[idOf(k)]+' · '+o.label);
 state.lead=0;
 arrive()
}
function modalLeaf(k){
 let i=state.issues.findIndex(b=>b.pages.some(p=>p.k===k));
 if(i<0){panel('record',{n:idOf(k)});return}
 const page=sheets(state.issues[i]).findIndex(b=>b.p.k===k);
 panel('readLeaf',{i,page})
}
function launch(v){
 if(!slots[v])return;
 active=v;state=slots[v];home=false;setupMode=false;go(state.view);
 if(cur()&&sideFor(cur())?.[1]===cur()&&state.view==='letter')noticeArt(sideFor(cur())[0],'new')
}
function act(id,value){
 if(studioAct(id,value))return;
 const v=Number(value),k=cur(),l=layers.at(-1);
 switch(id){
 case 'pause':case 'menu':panel('menu');break;
 case 'home':save();home=true;active=-1;setupMode=false;state=initial();go('welcome');break;
 case 'new':{const empty=slots.findIndex(x=>!x);if(empty<0)panel('slots',{fresh:true});else act('hire',empty);break}
 case 'prepare':if(slots[v])panel('replace',{index:v});else act('hire',v);break;
 case 'hire':active=v;home=true;setupMode=true;state=initial();go('hire');break;
 case 'begin':home=false;setupMode=false;arrive();break;
 case 'load':launch(v);break;
 case 'lang':prefs.easy=!prefs.easy;play('turn');draw();if(folio.open){l.scroll=inside.scrollTop;paintPanel()}break;
 case 'turn':go(specials.includes(k)?'activity':k===1&&state.guide?'ink':'answer');break;
 case 'back':go('letter');break;
 case 'rback':go(specials.includes(k)?'activity':'letter');break;
 case 'ink':case 'answer':case 'supplement':case 'closing':case 'errata':case 'sew':case 'layout':go(id);break;
 case 'calc':step().calc=Math.min(2,(step().calc||0)+1);play('stamp');draw();break;
 case 'underline':step().excerpt=step().excerpt===value?'':value;play('stamp');draw();break;
 case 'preset':case 'cleartext':{
  const e=$(value),arr=samples[value],i=arr.indexOf(e.value);
  e.value=state[value]=id==='cleartext'?'':arr[(i+1)%arr.length];e.dispatchEvent(new Event('input'));play('write');save();break
 }
 case 'tryset':step().long=!!v;play('turn');draw();break;
 case 'guess':step().guess=v;play('write');draw();break;
 case 'chime':chime();break;
 case 'scope':step().scope=true;go('answer');break;
 case 'vote':commit(value);break;
 case 'rollback':{delete state.steps[2000+state.part];
  if(state.pos===0||state.issues.length>state.part)return;
  if(k){delete state.started[k];delete state.flags[k]}
  state.pos--;const prev=cur();delete state.answers[prev];delete state.started[prev];
  const thread=sideFor(prev);if(thread?.[1]===prev&&state.evidence)delete state.evidence[thread[0]];
  if(k&&state.steps[k])state.steps[k].picked=0;state.receipt='已撤回，可重新处理';state.lead=0;arrive();break
 }
 case 'lead':state.lead=v;play('stamp');draw();break;
 case 'proof':state.proof=0;go('proof');break;
 case 'proofEnd':state.proof=0;go('proof');break;
 case 'prev':state.proof--;go('proof');break;
 case 'next':if(state.proof+1>=sheets(draftIssue()).length)go('press');else{state.proof++;go('proof')}break;
 case 'print':if(state.view==='press'&&state.issues.length===state.part){state.issues.push(draftIssue());state.receipt='本期已封存';go('printed',true)}break;
 case 'advance':if(state.part===5){go('errata')}else{state.part++;state.pos=0;state.note='';state.receipt='';state.proof=0;state.lead=0;arrive()}break;
 case 'errChoice':state.errata=value==='full'?'原刊第46则所列 1,521 × 1,000 ÷ 100,000，每人合十五两二钱一分。与刊本分摊数不符，成因未详。':'第46则保命会分摊数有出入，见第一年第六卷原件。';state.water='第155则验水，第二年第七卷暂未核见专答。';go('supplement');break;
 case 'add':state.add=possibleAdd.find(a=>a[0]===v).slice(1).join('　');go('closing');break;
 case 'color':state.cover=value;play('write');draw();break;
 case 'stitch':if(state.tie!==v||v>3)return;state.tie++;play('stamp');draw();break;
 case 'autosew':state.tie=4;go('sew',true);break;
 case 'end':if(state.tie===4){state.receipt='全书已合订';go('end',true)}break;
 case 'readIssue':panel(id,{i:v});break;
 case 'readLeaf':case 'leaf':modalLeaf(v);break;
 case 'saveIssue':case 'saveBound':{
 const data=exportData(id==='saveIssue'?[state.issues[v]]:state.issues);
 if(typeof editionAssets==='undefined')flash('正在取印版…');
 preparePrint().then(()=>{if(saveBound(data)===false)throw Error()}).catch(()=>flash('保存失败。请检查印版文件或下载权限。'));break
 }
 default:libraryAction(id,v,value)
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');if(!b||b.disabled)return;
 act(b.dataset.do,b.dataset.v??'')
});
document.addEventListener('keydown',e=>{
 if(folio.open||zoom.open||home||e.repeat||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 if(e.key==='Escape'){e.preventDefault();panel('menu');return}


});
window.addEventListener('pagehide',()=>{if(!home)save()});
draw()
