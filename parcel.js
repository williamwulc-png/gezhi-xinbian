'use strict';
// Four volumes for Zhenze. Every link is checked against what these four books
// actually contain, including reprinted questions, replies and facing texts.
const postTopics=['自来火','软木','寒暑表','珍珠','养蜂','画像','铜镜'];
const postEnds=[
 [['首卷的问句',8,'q'],['三卷答稿',8,'a']],
 [['福州原答',42,'a'],['粤东来信',208,'q']],
 [['前卷冷缩说',48,'a'],['贾君追问',64,'q']],
 [['珍珠方',51,'a'],['江君问象牙',73,'q']],
 [['严君求法',69,'q'],['后卷养蜂图',199,'plate']],
 [['两幅李氏像',159,'a'],['徐像的印法',190,'a']],
 [['铜镜旧说',173,'a'],['胡君新说',179,'q']]
];
function dispatch(s=state){
 const draft=layers.find(l=>l.type==='remail');
 if(s===state&&draft?.type==='remail')return draft.box;
 return s.post??={books:[],slips:[],focus:-1}
}
function shipmentVolumes(){
 const list=state.issues.slice();
 if(state.part===list.length&&['layout','proof','press'].includes(state.view))list.push(draftIssue());
 return list
}
function postLines(list=shipmentVolumes(),box=dispatch()){
 const sent=list.filter((b,i)=>box.books.includes(i));
 return sides.map(([a,b],i)=>{
  function has(book,second){
   if(second)return book.pages.some(p=>p.k===b);
   return book.pages.some(p=>p.k===a||p.paired===a||a===8&&p.k===1008&&p.q)
  }
  const first=sent.some(v=>has(v,false)),last=sent.some(v=>has(v,true));
  const count=+first + +last, gap=count===1?(first?1:0):-1;
  const sources=[false,true].map(which=>list.flatMap((v,j)=>has(v,which)?[j]:[]));
  const both=sources.every(s=>s.length);
  const slip=both&&count===1&&box.slips.includes(i);
  return {a,b,i,name:postTopics[i],both,gap,first,last,slip,full:count===2||slip,sources,
    missing:gap<0?null:i===4&&gap===1&&list.some(v=>v.pages.some(p=>p.k===1069&&p.plate===206))?['蜂房今绘',206,'plate']:postEnds[i][gap]}
 })
}
function frontLabel(line){
 const split=line.sources.map(arr=>arr.map(j=>SEQ[j]).join('或')||'…');
 return split[0]===split[1]&&split[0]!=='…'?'第'+split[0]+'期内':split.join(' → ')
}
function slipContext(n){
 if(n===208&&val(42)==='care')return '何君所引“山林”来自历史刊本。本刊此前未断定产地。';
 if(n===208&&val(42)==='hold')return '前件在试编时暂未刊出，何君引用的是福州原问的历史刊本。';
 if(n===179&&val(173)==='seek')return '原刊的前答曾猜是两种金属合铸。本刊改向读者征解，胡君转述的见闻仍待核实。';
 return ''
}
function postExcerpt(line){
 const [subject,n,key]=line.missing;
 if(key==='plate'&&n===206)return {label:subject,name:'《西国养蜂法》续篇',n:69,plate:206,link:src(206).url,from:'第一年第十一卷 · 依文今绘',original:'',plain:hiveCaption};
 if(key==='plate')return {label:subject,name:'《西国养蜂法》',n:69,plate:n,link:src(n).url,
   from:'第一年第十卷',original:'',plain:'前篇谈生计，第十卷刊养蜂法，第十一卷有续篇。'};
 const r=readings[n];
 const pairData=n===8?null:{q:r.q,qt:r.qt,a:r.a,at:r.at,qp:r.qp,ap:r.ap,qurl:src(r.qp).url,aurl:src(r.ap).url,who:r.kind};
 return {label:subject,comment:slipContext(n),pairData,name:line.name,n,from:(n===8?'第一年'+(key==='a'?'第三卷':'第一卷'):historic(n))+' · 第'+n+'则',link:src(r[key+'p']).url,original:r[key],plain:r[key+'t'],key}
}
function packetData(){
 const box=dispatch(),vols=state.issues.filter((b,j)=>box.books.includes(j));
 const lines=postLines(state.issues,box);
 const data=exportData(vols);
 data.ship=true;
 data.slips=lines.filter(l=>l.slip).map(postExcerpt).concat(looseGifts(state.issues,box));
 data.add='';data.endnote='';
 data.errata=[box.books.includes(1)&&state.errata,box.books.includes(4)&&state.water].filter(Boolean).join('　');
 const open=lines.filter(x=>!x.full).map(x=>'《'+x.name+'》');
 data.charge='据《格致汇编》第113则，杨君原订十二卷，原刊记只寄四卷。本包选自试编六期，所选期号与夹笺均由本次试编决定。';
 data.charge+=open.length?'另可查全本中的'+open.join('、')+'往来。':'七组往来的前后件或其索引都已随寄。';
 return data
}
function readParcel(raw){
 const valid=(a,max,count)=>Array.isArray(a)&&a.length<=count&&a.every(v=>Number.isInteger(v)&&v>=0&&v<max)&&new Set(a).size===a.length;
 if(!raw||!valid(raw.books,6,4)||!valid(raw.slips,7,2))throw Error('寄本格式不合');
 const focus=Number.isInteger(raw.focus)&&raw.focus>=0&&raw.focus<7?raw.focus:-1;
 const order=raw.savedFive,gifts=raw.gifts;
 if(gifts!=null&&(!valid(gifts,1000,2-raw.slips.length)||gifts.some(n=>!nums.includes(n)||sideFor(n))))throw Error('选笺格式不合');
 if(order!=null&&(!valid(order,5,3)||order.length!==3))throw Error('第五期寄单不合');
 return {books:raw.books,slips:raw.slips,focus,...(gifts?{gifts}:{}),...(order?{savedFive:order}:{})}
}
const postCount=(lines=postLines())=>lines.filter(l=>l.full).length;
function postTitle(){
 const box=dispatch(),list=shipmentVolumes();
 return '寄震泽 · '+box.books.map(i=>SEQ[i]).join('、')+'期'
}
function postCaption(lines,box,need){
 if(box.books.length<need){
   if(need===2)return '先挑两册打底。点书放进包里，还能换。';
   if(need===3)return '再添一册。给尚未付印的第六期留个位置。';
   return '挑满四册。点已选的书，可以把它取出。'
 }
 if(need<4){
  const pending=lines.find(x=>x.gap>=0&&x.both);
  if(pending)return '《'+pending.name+'》缺'+pending.missing[0]+'，可在第'+pending.sources[pending.gap].map(i=>SEQ[i]).join('或第')+'期找到。';
  return need===2?'还剩两个位置，等后两期到了再定。':'第六期将有续件。封包前还可换书。'
 }
 const x=lines[box.focus];
 if(x?.slip)return '夹入「'+x.missing[0]+'」。再点这枚签可取下。';
 if(x&&!x.full){
  if(x.gap<0)return '两头都缺。选入第'+x.sources.flat().map(i=>SEQ[i]).filter((a,i,q)=>q.indexOf(a)===i).join('或第')+'期，才有地方夹笺。';
  if(!freeSpots(box))return box.gifts?.length?'两张都用完了。另捎的原文可以从「篇目」里取回。':'夹笺用尽。点已夹的笺取下，或换一本书。'
 }
 if(lines.every(x=>x.full))return freeSpots(box)?'七组都接上了。还能从「篇目」里另捎一段原文。':'七组往来都已接上，翻寄单看实文。';
 return '点“缺前”或“缺后”夹入选文。两头都没带的要换书。'
}
function mailRack(need=4){
 const vols=shipmentVolumes(),box=dispatch(),have=box.books.length,full=have===need,lines=postLines(vols,box),ready=lines.filter(l=>l.both);
 const books=vols.map((b,j)=>{
  let top=b.pages[0],chosen=box.books.includes(j);
  return ui('mailBook','<i class="seam"></i><div class="facePrint seen">'+frontImprint(top)+'</div><strong>'+SEQ[j]+'</strong><small>'+prompts[top.n]+'</small><i class="tucked">寄</i>','postBook'+(chosen?' packed':''),j,'aria-label="第'+SEQ[j]+'期，'+esc(top.title)+'" aria-pressed="'+chosen+'"')
 }).join('');
 const tags=ready.map(l=>{
  const part=l.full?l.slip?'postPatch':'postJoin':l.gap>=0?'postSplit':'postLost';
  const action=need===4&&full&&!l.full?'mailMend':l.slip?'mailMend':'mailFocus';
  let note=l.slip?'夹笺':l.full?'✓':l.gap<0?'未带':l.gap?'缺后':'缺前';
  return ui(action,'<i class="twine"></i><b>'+l.name+'</b><span>'+frontLabel(l)+'</span><small>'+note+'</small>','mailThread '+part+(l.i===box.focus?' picked':''),l.i,'aria-label="'+l.name+' '+frontLabel(l)+' '+note+'"')
 }).join('');
 const bonus=need===4&&full&&postCount(lines)===7&&freeSpots(box)>0&&otherClips(vols,box).length>0;
 const focus=lines[box.focus];
 const cue=bonus?ui('extraParcel',(focus?.slip?'已夹「'+focus.missing[0]+'」。':'七组都接上了。')+'余笺还可捎一段原文 '+icon('right'),'giftCue'):focus?.full&&!focus.slip?'《'+focus.name+'》两件都在。'+(focus.sources[0].length>1?'你曾把前件和续文一起刊出。':'可从'+frontLabel(focus)+'接着读。'):postCaption(lines,box,need);
 return '<div class="rack size'+need+'"><div class="shippingLabel"><span>上海 <i>⟶</i> 震泽杨君</span><strong>'+have+' / 4 册</strong></div>'+
  '<div class="postShelf" style="--bookcount:'+vols.length+'">'+books+'</div></div>'+
  '<section class="ticketlist"><div class="counter"><b>'+(need===4?'七条往来 · 接全 '+postCount(lines)+' 条':'已成对的来信')+'</b><span>'+(need===4?'夹笺余 '+freeSpots(box)+' 张':'数字为期号')+'</span></div>'+
  '<div class="mailThreads">'+tags+'</div></section>'+
  '<div id="mailNotice" class="parcelTip" role="status">'+cue+'</div>'
}
function parcelScreen(need){
 const box=dispatch(),ok=box.books.length===need,locked=need===4;
 const title=locked?'四册能接齐七组往来吗？':'再包一册，留下最后一格';
 return '<section class="parcelScene">'+head(link('layout','‹ 回排样'),'<span>'+issueTitle(state.part)+' · '+title+'</span>')+
 mailRack(need)+foot(link('postLedger',locked?'篇目与寄单':'看随寄单'),deskSeal('postCommit',ok?(locked?'封包付印':'盖印定稿'):'还差'+(need-box.books.length)+'册',need,ok))+'</section>'
}
function firstParcel(){
 const b=dispatch();
 return '<section class="parcelScene firstPost">'+head(link('record',icon('book')+' 原刊 · 113',113),ui('locateText','回执 '+icon('scan'),'link','113-a'))+
 '<div class="bankSlip"><div class="seen">'+sceneOf(113)+'</div><div><h2>十二卷，怎么只有四卷？</h2><p>杨君寄来一圆，馆里只折四角半，还要扣两笔邮费。</p>'+ui('locateText','「故本館祇寄本年彙編四卷」','bankQuote','113-a')+'</div></div>'+
 '<p class="postSetup">这回从你的六期里选寄四册，让他尽量读到前问后答。</p>'+mailRack(2)+
 foot(link('postLedger','随寄单'),mainBtn('packPair','包好这两册',2,b.books.length===2?'':'disabled'))+'</section>'
}
function beeWithIndex(line,vols=shipmentVolumes()){
 return line.i===4&&line.last&&!vols.some(v=>v.pages.some(p=>p.k===1069&&[199,206].includes(p.plate)))
}
function mailingEvidence(l,box){
 if(l.slip)return '附笺 · '+l.missing[0];
 if(!l.full)return '缺'+(l.gap<0?'两件':l.missing[0]);
 if(beeWithIndex(l))return '附卷页索引';
 const common=l.sources[0].find(x=>l.sources[1].includes(x)&&box.books.includes(x));
 if(common!=null)return l.a===8&&val(1008)==='repeat'?'第二期重登原问':'第'+SEQ[common]+'期内合刊';
 return '两册相接'
}
const beeLegend='第三十七图 · 甲为蜂王，乙为工蜂，丙为雄蜂';
function beeFigure(){
 return '<figure class="beeFigure">'+ui('plainScan',woodPic(199),'beeScan',199,'aria-label="放大三蜂图"')+
   ui('beeKey',beeLegend+' '+icon('scan'),'beeKey')+'</figure>'
}
// Resolve the copy actually available to Yang. A reprint or a facing page
// can stand in for the earlier issue. Only a carried slip may fill a gap.
function inParcel(line,back,vols,box){
 const index=back?1:0,n=back?line.b:line.a;
 const has=back?line.last:line.first;
 const no=back&&line.i===4&&(line.missing?.[1]===206||line.last&&vols.some(v=>v.pages.some(p=>p.k===1069&&p.plate===206)))?['蜂房今绘']:postEnds[line.i][index],tag=(back?'后件':'前件')+' · '+(back&&beeWithIndex(line,vols)?'养蜂图文索引':no[0]);
 if(!has){
  if(line.slip&&line.gap===index){
   const slip=postExcerpt(line);
   return {name:tag,body:slipDetails({...slip,comment:''}),lang:!slip.plate}
  }
  const book=line.sources[index].map(i=>issueTitle(i)).join('或');
  return {name:tag,body:'<p class="gapNotice">这件没随寄。可在全书的'+book+'查到。</p>'}
 }
 const possible=line.sources[index].filter(i=>box.books.includes(i));
 const indexOf=possible.find(i=>vols[i].pages.some(p=>p.k===n))??possible[0];
 const pages=vols[indexOf].pages;
 const own=pages.find(p=>p.k===n),p=own||pages.find(p=>p.paired===n||n===8&&p.k===1008&&p.q);
 const attached=!own&&p.paired===n;
 const q=n===1008?'':attached?pair(p.prior,p.priorT):pair(p.q,p.qt);
 const a=n===8?'':attached?pair(p.oldA,p.oldAT):p.at?pair(p.a,p.at):p.a;
 const name=tag+' · '+issueTitle(indexOf)+(attached?'附录':own?'':'重刊');
 const words=(q?'<p>'+mark('問')+' '+esc(q)+'</p>':'')+
  (a?'<p>'+mark(!attached&&!p.at?'擬':'答')+' '+esc(a)+'</p>':'');
 const image=own&&p.plate&&woodFraming[p.plate]?(p.plate===199?beeFigure():p.plate===206?hiveFigure():'<div class="mailPlate">'+woodLift(p.plate)+'</div>'):'';
 const note=own&&p.summary?'<p class="mailMargin">编按　'+esc(p.summary)+'</p>':'';
 const refs=n===1069?(beeWithIndex(line,vols)?link('plainScan','查三蜂图 '+icon('scan'),199):'')+link('plainScan','查三处卷页 '+icon('scan'),'198,199,206'):link('record','核对第'+idOf(n)+'则 '+icon('scan'),idOf(n));
 return {name,body:words+image+note+refs,lang:!!q||!!(a&&(p.at||attached))}
}
function parallelMail(l){
 const box=dispatch(),vols=shipmentVolumes(),line=postLines(vols,box)[l.i];
 const pairInHand=[inParcel(line,false,vols,box),inParcel(line,true,vols,box)];
 const adjust=line.full?'':state.view==='end'?link('remail','重配四册'):state.view==='proof'||cur()===113?link('resume','回去换书'):'';
 const toggle=pairInHand.some(o=>o.lang)?trans():'';
 const gloss=line.slip?slipContext(line.missing[1]):'';
 const block=pairInHand.map(o=>'<section><h3>'+o.name+'</h3>'+o.body+'</section>');
 return ['杨君的寄本 · '+line.name,'<div class="readingActions">'+link('closelayer','‹ 寄单')+adjust+toggle+'</div>'+
  '<div class="proofScroll mailReading">'+block[0]+'<div class="threadReason">'+(gloss||trails[line.a][3])+'</div>'+block[1]+'</div>']
}
function postLedger(){
 const pack=dispatch(),list=shipmentVolumes(),lines=postLines(list,pack);
 const inserts=lines.filter(l=>l.slip).map(postExcerpt).concat(looseGifts(list,pack));
 return ['寄往震泽 · 试编寄本', '<section class="wrapLedger"><h3>杨君亲启</h3><p>'+(pack.books.length?postTitle():'包里还没放书')+'</p><div class="listOps">'+ui('extraParcel',packetSpan(list,pack)+'　看篇目 ›','pickShelf')+(inserts.some(p=>!p.plate)?trans():'')+'</div>'+
  lines.filter(l=>l.both).map(l=>{
    return ui('mailRead','<strong>'+l.name+'</strong><small>'+frontLabel(l)+'</small><span>'+mailingEvidence(l,pack)+'</span>'+icon('right'),'postRow',l.i)
  }).join('')+inserts.map(slipDetails).join('')+
 (state.issues.length===6?'':small('夹笺可补前后件。两端都缺，先换书。'))+
 '<p>'+link('record','原刊只寄四卷的缘由 ›',113)+'</p></section>'+
 (state.issues.length===6&&pack.books.length===4?foot(state.view==='end'?link('remail','重配四册'):link('resume','返回'),mainBtn('saveParcel','保存四册寄本')):foot(null,mainBtn('resume','回案头')))]
}
function remailPanel(l){
 const ok=l.box.books.length===4;
 return ['重配寄本', '<section class="parcelScene rePost">'+mailRack(4)+
 foot(link('extraParcel','篇目与夹笺'),mainBtn('postKeep','换用这四册','',ok?'':'disabled'))+'</section>']
}
function sendBooklet(){
 if(state.issues.length!==6||dispatch().books.length!==4)return;
 const data=packetData();
 preparePrint().then(()=>flash(saveBound(data)===false?'印版已到，请再点一次保存寄本。':'已请求下载杨君的四册。')).catch(()=>flash('印版未能载入。'))
}
function parcelAct(id,value){
 if(id==='mailRead'){panel('mailRead',{i:+value});return true}
 if(id==='hiveKey'){openFocus(206,{clip:[63.78,18.18,3.62,17.36]});return true}
 if(id==='straightText'){openFocus(36,{clip:[68.85,19.43,3.67,31.18]});return true}
 if(id==='beeKey'){openFocus(199,{clip:[43.5,61.0,3.95,21.42]});return true}
 if(id==='extraParcel'){panel('extraParcel');return true}
 if(id==='giveSlip'){
  const box=dispatch(),n=+value;
  if(!otherClips(shipmentVolumes(),box).includes(n)||box.books.length!==4)return true;
  box.gifts??=[];
  if(box.gifts.includes(n))box.gifts=box.gifts.filter(x=>x!==n);else if(freeSpots(box))box.gifts.push(n);
  play('turn');if(!layers.some(l=>l.type==='remail'))draw();paintPanel();return true
 }
 if(id==='remail'&&state.view==='end'){panel('remail',{box:readParcel(JSON.parse(JSON.stringify(dispatch())))});return true}
 if(id==='postKeep'&&layers.at(-1)?.type==='remail'&&state.view==='end'){
   const draft=dispatch();if(draft.books.length!==4)return true;
   state.post=readParcel(draft);shut();draw();panel('postLedger');play('stamp');return true
 }
 if(id==='postLedger'){panel('postLedger');return true}
 if(id==='saveParcel'){sendBooklet();return true}
 if(!['mailBook','mailMend','mailFocus','packPair','postCommit'].includes(id))return false;
 const changed=layers.at(-1)?.type==='remail';
 const j=+value,box=dispatch(),need=changed?4:state.view==='proof'?state.part===4?3:4:2;
 if(id==='packPair'&&box.books.length===2){step().solved=true;go('answer');return true}
 if(id==='postCommit'&&box.books.length===need){if(need===3)box.savedFive=box.books.slice();publishIssue();return true}
 let hint='';
 if(id==='mailBook'){
  box.focus=-1;
  if(box.books.includes(j))box.books=box.books.filter(i=>i!==j);
  else if(box.books.length<need)box.books.push(j);
  else{const el=$('mailNotice');if(el)el.textContent='先点书角有「寄」的册子，取出一本再换。';play('turn');return true}
  box.books.sort((a,b)=>a-b);
  const before=freeSpots(box);
  if(box.gifts){const pool=otherClips(shipmentVolumes(),box);box.gifts=box.gifts.filter(n=>pool.includes(n))}
  const lines=postLines();
  box.slips=box.slips.filter(i=>lines[i].gap>=0);
  if(before!==freeSpots(box))hint='这次换书用不上原夹笺了，已取回。';
 }
 if(id==='mailMend'||id==='mailFocus'){
  box.focus=j;
  const line=postLines()[j];
  if(box.slips.includes(j))box.slips=box.slips.filter(n=>n!==j);
  else if(id==='mailMend'&&freeSpots(box)>0&&line.gap>=0)box.slips.push(j);
  else if(need<4||box.books.length<4)hint=line.gap>=0?'《'+line.name+'》还缺'+line.missing[0]+'，在第'+line.sources[line.gap].map(n=>SEQ[n]).join('或第')+'期。':!line.full?'两件都在包外。'+frontLabel(line):'';
 }
 play(id==='mailBook'?'turn':'stamp');if(changed)paintPanel();else draw();
 if(hint&&$('mailNotice')&&!$('mailNotice').querySelector('.giftCue'))$('mailNotice').textContent=hint;
 if(prefs.motion&&!changed&&id==='mailBook'&&box.books.includes(j))paper.querySelector('[data-do=mailBook][data-v="'+j+'"]')?.classList.add('justPacked');
 return true
}
// A selected historical plate stays on the cover, in the parcel and in the exported copy.
function frontImprint(p){
 return p.plate&&woodFraming[p.plate]?woodPic(p.plate,'woodFace'):sceneOf(p.k)
}
function coverPanel(p){
 if(!p.plate)return '<div class="seen">'+sceneOf(p.k)+'</div>';
 return '<div class="framedCut"><div>'+frontImprint(p)+'</div><b>'+(p.plate===206?'据文 · ':'原刊 · ')+woodNames[p.plate]+'</b></div>'
}
function miniature(i,cls='miniBound'){
 const top=state.issues[i].pages[0];
 return ui('readIssue','<span class="coverArt seen">'+frontImprint(top)+'</span><b>'+SEQ[i]+'</b>',cls,i,'aria-label="翻第'+SEQ[i]+'期　'+esc(top.title)+'"')
}
function nextLetter(){
 const i=state.part;
 if(i===1&&movedTriangle())return '三角田延到下期。新安那位读者，偏又寄来六大张信。';
 if(i===2)return (val(62)==='promise'?'你答应广州留一版。':'矿图没定刊期。')+(val(63)==='math'?'你还给新安许了长解。':'新安还在等答复。')+'两份稿子一起到了。';
 if(i===3)return (val(76)==='move'?'校钟推迟一期。':val(76)==='long'?'井下图推迟一期。':'车速只刊了短答。')+'寄来一圆钱的订户，也要一纸交代。';
 if(i===4)return (val(155)==='promise'&&val(156)==='promise'?'预约的两份稿子只到了一份。':val(156)==='promise'?'陈君要的两张图都到馆了。':val(155)==='promise'?'你约了下期，验水的专答却不见了。':'图已到馆，验水却没了下文。')+'铜镜又有新消息。';
 return forward[i]
}
function packetClose(){
 const box=dispatch(),lines=postLines(),slips=lines.filter(l=>l.slip).concat(looseGifts(state.issues,box));
 const open=lines.filter(l=>!l.full);
 const names=open.map(l=>'《'+l.name+'》').join('、');
 const clue=open.length?'另有'+names+'要翻全本。':beeWithIndex(lines[4])?'七组齐备。养蜂只列索引，图请查原刊。':lines[4].missing?.[1]===206||lines[4].last&&beeChoice()===206?'七组往来齐备，蜂房今绘也在包中。':'七组往来齐备，三蜂图也在包中。';
 const stack=box.books.map((i,j)=>'<div class="fanLeaf seen" style="--leaf:'+j+'">'+frontImprint(state.issues[i].pages[0])+'<b>第'+SEQ[i]+'期</b></div>').join('');
 return head('<span class="stampedSeal">印成</span> 第六期',link('readIssue','翻本期',5))+
 '<button class="parcelFinal" data-do="postLedger" aria-label="打开寄本，核对寄单"><span class="backFold"></span>'+stack+
 '<span class="paperBand"><span class="parcelString"></span><strong>震澤　楊君親啟</strong><b>上海　格致新編館</b><em>封</em></span></button>'+
 '<div class="presented"><h2>'+postTitle()+(slips.length?' · 夹笺'+slips.length+'张':'')+'</h2><p>'+clue+'</p></div>'+
 foot(link('postLedger','翻寄本 · 另存四册'),mainBtn('advance','进装订房　›'))
}
const freeSpots=box=>2-box.slips.length-(box.gifts?.length||0);
function paperGift(n){
 const key=[40,63,76,113,201,239,1,2].includes(n)?'a':'q';
 return {name:prompts[n],label:prompts[n]+' · '+(key==='q'?'问':'答')+'摘',n,key,original:readings[n][key],plain:readings[n][key+'t'],from:historic(n)+' · 第'+n+'则',link:src(readings[n][key+'p']).url}
}
function otherClips(vols,box){
 return vols.flatMap((b,i)=>box.books.includes(i)?[]:b.pages.map(p=>p.k).filter(k=>k<1000&&!sideFor(k)))
}
function looseGifts(vols,box){
 const eligible=otherClips(vols,box);
 return (box.gifts||[]).filter(n=>eligible.includes(n)).map(paperGift)
}
function packetSpan(vols,box){
 const picked=vols.filter((_,i)=>box.books.includes(i)).flatMap(b=>b.pages);
 return picked.length+' 篇 · 附图 '+picked.reduce((t,p)=>t+!!p.plate+!!p.plate2,0)+' 幅'
}
function slipDetails(p){
 if(p.pairData){
   const a=p.pairData;
   return '<section class="paperSlip">'+mark('笺')+' '+esc(p.label)+' · '+esc(p.from)+
    '<p>'+mark(a.who==='来函节录'?'問':'原')+esc(pair(a.q,a.qt))+'</p><p>'+mark('答')+esc(pair(a.a,a.at))+'</p>'+
    (p.comment?'<p class="mailMargin">编按　'+esc(p.comment)+'</p>':'')+ui('plainScan','核对问答 '+icon('scan'),'link',[...new Set([a.qp,a.ap])].join(','))+'</section>'
 }
 if(p.plate===206)return '<div class="paperSlip">'+mark('笺')+' '+esc(p.label)+' · '+esc(p.from)+hiveFigure()+'</div>';
 if(p.plate===199)return '<div class="paperSlip">'+mark('笺')+' '+esc(p.label)+' · '+esc(p.from)+beeFigure()+'</div>';
 return '<div class="paperSlip">'+mark('笺')+' '+esc(p.label)+' · '+esc(p.from)+'<p>'+(p.plate?imgPage(p.plate):esc(pair(p.original,p.plain)))+'</p>'+ui('plainScan','核对原件', 'link',p.plate||readings[p.n][p.key+'p'])+'</div>'
}
function contentsStrip(vols,box){
 return vols.map((b,i)=>'<div class="shelfWords'+(box.books.includes(i)?' sentWords':'')+'"><span>'+SEQ[i]+'　'+(box.books.includes(i)?'寄':'留')+'</span><p>'+b.pages.map(p=>esc(p.k>1000&&p.k!==1008?p.title:prompts[p.n])).join('、')+'</p></div>').join('')
}
function extraParcel(){
 const box=dispatch(),vols=shipmentVolumes(),open=otherClips(vols,box),free=freeSpots(box);
 const choices=open.map(n=>{
  const used=box.gifts?.includes(n);
  return ui('giveSlip',asIcon(n)+'<span>'+prompts[n]+'<small>'+(used?'取回':([40,63,76,113,201,239,1,2].includes(n)?'夹答':'夹问'))+'</small></span>','smallPage'+(used?' offered':''),n,!used&&!free?'disabled':'')
 }).join('');
 return ['寄出的篇目', '<section class="gifts">'+(vols.length===6&&box.books.length===4&&choices?
  '<h3>再捎一段原文　·　余笺 '+free+'</h3>'+(!free&&!box.gifts?.length?small('两张笺都用在续件上了。想捎别的，先在配书时取回一张。'):'')+'<div class="otherSlips">'+choices+'</div>'+looseGifts(vols,box).map(slipDetails).join(''):'')+
 '<h3>'+packetSpan(vols,box)+'</h3>'+contentsStrip(vols,box)+'</section>'+foot(box.gifts?.length?trans():'',mainBtn('closelayer',layers.at(-2)?.type==='postLedger'?'翻回寄单':'回到配书'))]
}
