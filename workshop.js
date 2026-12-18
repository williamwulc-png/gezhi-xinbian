'use strict';
// Material states, never historical text or executable content, go into saves.
const benchFields={queue:2,strike:22,corkWord:6,fireWord:2,rack76:2,rack190:2,oldMine:1,oldGlass:3,oldBee:2,curve:100,seenPaper:3,portrait:2,traceMark:3,overlap:1,selection:4,
 slice:4,hat:1,chime:12,pulse:1,flag:5,parted:3,scrub:1,open:1};
const shop=()=>state.bench??={};
function validStroke(path){
 return Array.isArray(path)&&path.length>=2&&path.length<=72&&path.every(t=>Array.isArray(t)&&t.length===2&&t.every(Number.isInteger)&&Math.hypot(t[0]-191,t[1]-190)<=105)
}
function inkMirror(points=shop().mirror){
 const scene=window.storyArt[179];
 if(!validStroke(points))return scene;
 const path='M'+points.map(p=>p.join(' ')).join('L');
 const cut='<path stroke-linecap="round" stroke-linejoin="round" fill="none" d="'+path+'" ';
 const echoed=cut+'stroke="#3a2a18" stroke-width="7"/>'+cut+'stroke="#f9d48a" stroke-width="4"/>'+cut+'stroke="#f7c05d" stroke-width="11" opacity=".86" transform="translate(265 -21)"/>'+cut+'stroke="#fff9ce" stroke-width="6" transform="translate(265 -21)"/>';
 return scene.replace('class="revealed"','style="display:none"').replace('</svg>',echoed+'</svg>')
}
function readBench(o){
 const result={};
 if(!o||Array.isArray(o)||typeof o!=='object')throw Error('版面记录不合');
 for(const [field,n] of Object.entries(o)){
  if(field==='mirror'&&validStroke(n)){result.mirror=n.map(t=>t.slice());continue}
  if(!Object.hasOwn(benchFields,field)||!Number.isInteger(n)||n<0||n>benchFields[field])throw Error('版面记录不合');
  result[field]=n
 }
 return result
}
function clearBench(k){
 const b=shop();
 if(k===76||k===190)restoreSetting(k);
 if([76,1062].includes(k)){delete b.rack76;delete b.oldMine}
 if([1156,190].includes(k)){delete b.rack190;delete b.oldGlass}
 if([155,156].includes(k))delete b.flag;
 if(k===159){if(b.oldBee!=null&&done(1069))replaceAnswer(1069,['reference','picture','comb'][b.oldBee]);delete b.oldBee;delete b.portrait}
 if(k===42)delete b.corkWord;
 if(k===40)delete b.curve;
 if(k===1008)delete b.fireWord;
 if(k===179){delete b.traceMark;delete b.mirror}
 if(k===1156)delete b.seenPaper;
 if(k===73)delete b.scrub;
 if(k===208)delete b.overlap;
 if(k===78){delete b.chime;delete b.strike}
}
const woodNames={36:'直行算解',165:'井下采煤',176:'吹制玻璃瓶',178:'磨玻璃片',199:'三蜂图',206:'蜂房今绘',213:'李中堂像',214:'李壬叔像',215:'徐雪村像'};
const woodFraming={
 36:[.6,.56,.25,.21],165:[.472,.75,.54,.25],176:[.459,.405,.65,.36],178:[.666,.409,.385,.40],199:[.615,.28,.254,.16],
 206:[.5,.5,1,.644],213:[.5,.475,.77,.58],214:[.48,.508,.79,.528],215:[.466,.51,.52,.465]
};
// Vol. XI, p.206 compares the three tilings in words. This woodcut is
// an editorial diagram. Its reference always opens the original text.
const hivePhrase='其六面形者能省儉材料';
const hiveCaption='第十一卷 · 「'+hivePhrase+'」 · 依文今绘';
function hiveDrawing(){
 let cells='';
 const ink='#503b27',tint='#a27943';
 const hex=(x,y,r)=>Array.from({length:6},(_,i)=>[x+Math.cos(i*Math.PI/3)*r,y+Math.sin(i*Math.PI/3)*r].map(v=>v.toFixed(1)).join(',')).join(' ');
 for(let col=-2;col<=2;col++)for(let row=0;row<(col%2?2:3);row++){
  const x=190+53.7*col,y=195+(row+Math.abs(col%2)*.5)*62;
  const hot=!col&&row===1;
  cells+='<g class="builtCell" style="--d:'+Math.round(Math.abs(col)*65+row*85)+'ms"><polygon points="'+hex(x,y,35.8)+'" fill="'+(hot?'#b97031':(col+row)%3===0?'#e7b769':'#f5d699')+'" stroke-width="2.4"/><polygon points="'+hex(x,y,31.2)+'" fill="none" stroke-width="1"/>'+
    '<path d="M'+(x-14)+' '+(y-24)+'h28l14 24m-50 -7l8 -13h22m-26 4h21m-17 4h12" stroke="'+(hot?'#fceabb':tint)+'" fill="none" stroke-width="2.1"/></g>'
 }
 return '<svg class="hiveDrawing" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 380" role="img" aria-label="方形、三角形与六边形蜂房，据第十一卷文字今绘">'+
  '<rect width="380" height="380" fill="#f1dfb8"/><g stroke="'+ink+'" fill="none">'+
  '<path d="M11 11H369V369H11Z" stroke-width="2"/><path d="M16 16H364V364H16Z M25 146H355M185 34V132" stroke-width="1"/>'+
  '<path fill="#dabe8a" d="M63 51h25v25H63ZM88 76h25v25H88ZM113 101h25v25h-25Z"/>'+
  '<path d="M63 51h75v75H63z M88 51v75 M113 51v75 M63 76h75 M63 101h75" stroke-width="2.2"/>'+
  '<g stroke-width="2"><path d="M214 135h120L274 31.08Z" fill="#e5c58a"/><path d="M234 100.36h80M254 65.72h40M254 135l40-69.28M294 135l-40-69.28M234 100.36l20 34.64m60-34.64-20 34.64" fill="none"/></g>'+
  cells+'</g><g fill="'+ink+'" font-family="serif" font-size="19" text-anchor="middle"><text x="100" y="42">方</text><text x="229" y="48">三角</text><text x="190" y="355" font-size="18" letter-spacing="3">蜂房 · 据文今绘</text></g></svg>'
}
function hiveFigure(){
 return '<figure class="beeFigure hiveFigure">'+ui('hiveKey',hiveDrawing(),'beeScan',206,'aria-label="查第十一卷蜂房原文"')+
   ui('hiveKey',hiveCaption+' '+icon('scan'),'beeKey')+'</figure>'
}
function beeChoice(){
 return val(1069)==='comb'?206:val(1069)==='picture'?199:0
}
function woodPic(p,extra=''){
 if(p===206)return '<span class="facClip combClip '+extra+'" data-page="206" style="--fr:1">'+hiveDrawing()+'</span>';
 const [x,y,w,h]=woodFraming[p],z=Math.round(100/w);
 return '<span class="facClip '+extra+'" data-page="'+p+'" style="--fw:'+z+'%;--fx:'+(50-x*z)+'%;--fy:'+(-y*100)+'%;--fr:'+(w*.644/h)+'"><img alt="'+woodNames[p]+'" draggable="false" src="'+pageUrl(p)+'"></span>'
}
const woodLift=(p,cls='')=>ui(p===206?'hiveKey':'plainScan',woodPic(p)+'<em>'+woodNames[p]+icon('scan')+'</em>','woodLift '+cls,p);
function postHeader(n,name='',side='q'){
 return '<div class="caseHead">'+ui('record',icon('book')+' 原刊 · '+n,'caseLink',n)+'<strong>'+(name||F(n).who)+'</strong>'+ui('locateText','书影 '+icon('scan'),'caseLink',n+'-'+side)+'</div>'
}
function editCommit(k,value){
 const p=step(k);
 p.solved=true;p.picked=0;(state.finds??={})[k]=2;
 state.view='answer';
 studioAct('vote',value)
}
function replaceAnswer(k,value){
 const opt=choices(k).find(o=>o.id===value);
 if(opt)state.answers[k]={...opt}
}
function restoreSetting(k){
 const b=shop();
 if(k===76&&b.oldMine!=null&&done(1062))replaceAnswer(1062,b.oldMine?'full':'later');
 if(k===76&&done(78))replaceAnswer(78,'chime');
 if(k===190&&b.oldGlass!=null&&done(1156))replaceAnswer(1156,['both','bottle','grind','links'][b.oldGlass])
}
// The third block cannot fit in a two-place forme. Exchange either in-place block with it.
function selectedOut(k){
 const b=shop();
 if(k===76){
   return b.rack76??(val(1062)==='later'?0:val(63)==='math'?2:1)
 }
 return b.rack190??(val(1156)==='both'?2:val(1156)==='grind'?0:1)
}
function formeData(k,out=selectedOut(k)){
 const early=k===76;
 const slips=early?[
  [165,'井下图',val(62)==='promise'?'广州 · 约了整页':'广州 · 图已到','延期一册'],
  [76,'车速长解',val(63)==='math'?'新安 · 约了长解':val(63)==='balance'?'新安 · 原拟短答':'新安 · 邀过稿','改成短答'],
  [78,'听钟校时','徐君 · 正午一响','延期一册']
 ]:[
  [176,'吹瓶图','陈君 · 瓶','仅附出处'],[178,'磨片图','陈君 · 片','仅附出处'],[215,'徐雪村像','数君问刻工','文字对读']];
 const action=early?[
  (val(62)==='promise'?'广州那一约要迟一期。':'')+'留长解与校钟，井下图移入第五期。',
  (val(63)==='math'?'新安那一约得改口。':'')+'保住井下图与校钟，车速只刊摘要。',
  '图和长解都能刊。徐君要到第五期才能读到校钟答复。'
 ]:[0,1,2].map(i=>i===2?'两图都给陈君。徐像不入版，附上旧答与新版法对读。':
  (val(156)==='promise'?'陈君少收到一幅，须更正预告。':'')+['吹瓶','磨片'][i]+'图只列出处，另一面留给徐像。');
 return {early,slips,action:action[out]}
}
function printForme(k){
 const out=selectedOut(k),{early,slips,action}=formeData(k,out);
 const block=j=>{
  const [n,name,due,loss]=slips[j],off=out===j;
  const image=n>=165?woodPic(n):n===76?woodPic(36):'<div class="shrinkScene seen">'+sceneOf(78)+'</div>';
  return ui('switchPlate','<span class="blockFace">'+image+'</span><strong>'+name+'</strong><small>'+(off?loss:due)+'</small>','plateBlock'+(off?' setAside':''),j,'aria-label="'+name+'　'+(off?'在版外':'点此换出')+'" aria-pressed="'+!off+'"')
 };
 return '<section class="caseFile imposition">'+postHeader(k,early?'新安 · 亦爱莲室主人':'后卷对照 · 徐像','a')+
 '<div class="workHead"><h2>'+(early?'两面余版，三份稿':'第三幅像也要入版')+'</h2><p>'+(early?'原刊难排代数式，请读者另拿纸改写。点版内一篇，和右边换位。':'两面只容两幅。点版内的图，跟右边那幅交换。')+'</p></div>'+
 '<div class="formeDesk"><div class="formeBody"><label>第'+SEQ[state.part]+'期　·　版内</label>'+[0,1,2].filter(j=>j!==out).map(block).join('')+'</div><i>⇄</i><div class="formeRest"><label>版外</label>'+block(out)+'</div></div>'+
 '<div class="caseFeet"><div class="formePay" role="status">'+action+'</div>'+
 foot(early?ui('straightText','「不得已改作直行」 '+icon('scan'),'link'):ui('plainScan','核对三图 '+icon('scan'),'link','176,178,215'),mainBtn('lockForme',early?'锁版 · 交排':'合线 · 定图'))+'</div></section>'
}
function decideForme(k){
 const out=selectedOut(k),b=shop();
 if(k===76){
  b.oldMine=+(val(1062)==='full');b.rack76=out;
  replaceAnswer(1062,out===0?'later':'full');
  if(done(78))state.answers[78]={...state.answers[78],label:out===2?'移到第五期':'刊入第四期'};
  editCommit(76,['long','short','move'][out])
 }else{
  b.oldGlass=['both','bottle','grind','links'].indexOf(val(1156));b.rack190=out;
  replaceAnswer(1156,['grind','bottle','both'][out]);
  editCommit(190,out===2?'compare':'plate')
 }
}
function movePlate(j){
 const k=cur(),out=selectedOut(k);
 if(out===j){
  const n=formeData(k).slips[j][0];
  if(n>=165)act('plainScan',String(n));else act('record',String(n));
  return
 }
 const before={};
 for(const b of paper.querySelectorAll('.plateBlock'))before[b.dataset.v]=b.getBoundingClientRect();
 shop()['rack'+k]=j;play('board');draw();
 if(!prefs.motion||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 for(const b of paper.querySelectorAll('.plateBlock')){
  const r=b.getBoundingClientRect(),a=before[b.dataset.v];
  if(a&&b.animate)b.animate([{transform:'translate('+(a.x-r.x)+'px,'+(a.y-r.y)+'px) rotate(-4deg)'},{transform:'none'}],{duration:280,easing:'cubic-bezier(.15,.6,.23,1)'})
 }
}
// Picture workshop. The centre of each plate comes from the local scan.
// Ink reveals the actual impression. A tap operates the same roller as a drag.
function printPortrait(k){
 const n=k===190?215:shop().portrait===1?214:213;
 const old=val(159)==='ren'||val(159)==='plain'&&shop().portrait===1?214:213;
 const prior=k===190?(val(159)==='plain'?'上期你给蜂图让了版，只谈印工。':'上期你附了'+woodNames[old]+'。'):'两张李氏像，同在中国照相，送伦敦画到石上。';
 const move=k===159?'从石版取一张印样':'把钢版印样转到石上';
 const intro=k===190?'徐雪村像比旧像更细，原来钢版也插了一手。':'陆君既问刻工，又问价钱。选一幅试印。';
 return '<section class="caseFile studioPage">'+postHeader(k,k===159?'平湖 · 陆君':'石印房 · 第三幅像','q')+
 '<div class="workHead"><h2>'+move+'</h2><p>'+prior+intro+'</p></div>'+
 '<div class="rubbing"><div class="portraitTools">'+(k===159?[213,214].map((x,i)=>ui('selectSitter',woodPic(x)+'<span>'+woodNames[x]+'</span>','printTool'+(x===n?' useTool':''),i)).join(''):'<div class="sourceModel">'+woodPic(old)+'<strong>照片 → 石版</strong><small>'+(val(159)==='plain'?'未刊印样':'上期附图')+'</small></div>')+'</div>'+
 '<button data-do="rollPaper" class="rollPaper" style="--swipe:9%" aria-label="'+move+'"><span class="impression">'+woodPic(n)+'</span><span class="bareStone">'+(k===190?'转　印':'石　印')+'</span><i class="roller"></i></button></div>'+
 '<div class="rollInfo">'+ui('plainScan',woodNames[n]+' '+icon('scan'),'link',n)+'<b>往下拖墨辊，或点纸取印</b></div></section>'
}
function turnLeaves(){
 const left=val(155)==='promise',right=val(156)==='promise',stage=shop().seenPaper||0;
 const hint=stage===3?'两图齐备。'+(left?'你还欠一篇验水答稿。':'下卷未核见验水专答。'):stage?'还有一幅，翻开看看。':'翻开第七卷的两张图。';
 return '<section class="caseFile spreadReview">'+postHeader(156,'第二年第七卷 · 图说','a')+
 '<div class="workHead"><h2>约好的「下次」</h2><p>验水'+(left?'约了再谈':'没定日子')+'，玻璃'+(right?'预告了两图':'等见图再说')+'。这包来稿只有图说。</p></div>'+
 '<div class="paperSpread">'+[176,178].map((p,i)=>{
  const open=stage&(1<<i);
  return ui(open?'plainScan':'leafOpen',woodPic(p)+(open?'<b>'+woodNames[p]+icon('scan')+'</b>':'<i><strong>格致彙編</strong><span>图 '+SEQ[i]+'　揭开</span></i>'),'foldPicture'+(open?' lifted':''),open?p:i)
 }).join('')+'</div>'+
 '<div class="caseFeet"><p class="rollNote">'+hint+'</p>'+
 (stage===3?foot(ui('locateText','核前约 '+icon('scan'),'link','155-a'),mainBtn('receivePair',right?'暂排两图':'先排一面，留待复核')):'')+'</div></section>'
}
function bindMovingBlock(){
 let current=null;
 const getOther=(x,y)=>[...paper.querySelectorAll('.plateBlock')].find(b=>{
   if(b===current?.el)return false;
   const r=b.getBoundingClientRect();
   return x>r.left-12&&x<r.right+12&&y>r.top-16&&y<r.bottom+16
 });
 for(const b of paper.querySelectorAll('.plateBlock')){
  b.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||current)return;
   current={el:b,x:e.clientX,y:e.clientY,id:e.pointerId};
   b.setPointerCapture(e.pointerId)
  };
  b.onpointermove=e=>{
   if(!current||current.id!==e.pointerId)return;
   const x=e.clientX-current.x,y=e.clientY-current.y;
   if(Math.hypot(x,y)<7&&!current.moved)return;
   b.style.transform='translate('+x+'px,'+y+'px) rotate(3deg)';
   current.moved=true;b.classList.add('liftedBlock');
   current.over=getOther(e.clientX,e.clientY);
   for(const c of paper.querySelectorAll('.plateBlock'))c.classList.toggle('receiving',c===current.over)
  };
  const reset=()=>{b.style.transform='';b.classList.remove('liftedBlock');current=null;for(const c of paper.querySelectorAll('.plateBlock'))c.classList.remove('receiving')};
  b.onpointercancel=reset;
  b.onpointerup=e=>{
   if(!current||current.id!==e.pointerId)return;
   const v=+b.dataset.v,other=current.over,aside=selectedOut(cur()),moved=current.moved;
   const cross=(aside===v?other&&(other!==b):other&&+other.dataset.v===aside);
   reset();
   if(moved){
    b.onclick=evt=>{evt.stopPropagation();evt.preventDefault();b.onclick=null};
    setTimeout(()=>b.onclick=null,120);
    if(cross)movePlate(aside===v?+other.dataset.v:v)
   }
  }
 }
}
function bindRoll(){
 const surface=paper.querySelector('.rollPaper');
 if(!surface)return false;
 let origin;
 const view=e=>{
  const r=surface.getBoundingClientRect();
  let y=100*(e.clientY-r.top)/r.height;
  if(Math.abs(origin-e.clientY)>6)surface.dataset.pulled='1';
  surface.style.setProperty('--swipe',Math.min(99,Math.max(6,y))+'%');
  if(surface.dataset.pulled)play('write')
 };
 surface.onpointerdown=e=>{if(!e.isPrimary||e.button)return;origin=e.clientY;surface.setPointerCapture(e.pointerId);view(e)};
 surface.onpointermove=e=>{if(origin!=null&&surface.hasPointerCapture(e.pointerId))view(e)};
 surface.onpointercancel=()=>{origin=null;surface.style.setProperty('--swipe','9%')};
 surface.onpointerup=e=>{if(origin==null)return;origin=null;finishPull()};
 return true
}
function finishPull(){
 const el=paper.querySelector('.rollPaper');
 if(!el||el.classList.contains('pulled'))return;
 el.classList.add('pulled');
 requestAnimationFrame(()=>el.style.setProperty('--swipe','104%'));
 play('turn');
 clearTimeout(stageTimer);
 step().solved=true;
 stageTimer=setTimeout(()=>{if(!home&&['letter','activity'].includes(state.view)&&[159,190].includes(cur()))go('answer',true)},prefs.motion?700:90)
}
function inksReady(){
 const n=shop().portrait===1?214:213,id=n===214?'ren':'li',bee=beeChoice();
 const budget=bee?woodNames[bee]+'已占余版，换上人像就得给严君另列出处。':'你给严君列了卷页。余版可以刊人像，也可以补回蜂图。';
 return '<section class="caseFile readyPull">'+postHeader(159,'平湖 · 陆君','a')+
 '<div class="finishedPhoto">'+woodLift(n)+'<div><h2>'+woodNames[n]+'</h2><p>每张二十至三十文。印到几千张，画工才不另算。</p>'+ui('locateText',pair('須印數千張，則畫之工夫不另算','印几千张，画工不另计')+icon('scan'),'photoCite','159-a')+'</div></div>'+
 '<div class="caseFeet"><div class="looseBlock">'+woodLift(bee||199)+'<p>'+budget+'</p></div>'+
 '<div class="routes artWays">'+ui('tryPrint','重印','link')+
 ui('artFile',bee?'留蜂图，只谈印工':'补蜂图，只谈印工','tileChoice','plain')+ui('artFile',(bee?'换上':'刊入')+woodNames[n],'tileChoice',id)+'</div></div></section>'
}
// One issue carried both postponements on the same page. Both slips stay in view.
function nextMask(){
 if(shop().flag!=null)return shop().flag;
 return (val(155)==='open'?0:1)|(val(156)==='index'?0:2)
}
function promises(k){
 const m=nextMask();
 const item=(n,i)=>{
  const kept=!!(m&(1<<i)),words=i?'必待下次方能印之':'下次再論';
  return '<section class="noteLeaf '+(kept?'promiseLive':'')+'">'+
    '<div class="lamina seen">'+sceneOf(n)+ui('record',icon('book')+' '+n,'slipRecord',n)+'</div><h3>'+(i?'陈君 · 制玻璃':'上海友人 · 验水')+'</h3>'+
    ui('locateText',pair(i?'并圖兩張已經備好':'本月之彙編篇幅已滿',i?'两张图已备好':'本月篇幅已满')+icon('scan'),'slipInk',n+'-a')+
    ui('promiseFlip','<span>'+pair(words,i?'下次才能刊印':'下回再谈')+'</span><i>'+(kept?'留':'删')+'</i>','tearStrip',i,'aria-pressed="'+kept+'"')+'</section>'
 };
 const pay=[
 '两封都不约期。验水留案，玻璃先登来问。',
 '验水留一句下次。玻璃暂不许图，等见图再定。',
 '只许刊两张玻璃图。验水可以继续等，却没有约期。',
 '两边都得回音。验水尚无详稿，另两幅图要占去整版。'
 ];
 return '<div class="caseFile nextPair">'+postHeader(155,'第二年第六卷 · 同页两信','a')+
 '<div class="workHead"><h2>两个「下次」，都敢印吗？</h2><p>点末句划掉或恢复。印下的承诺，下期要交代。</p></div>'+
 '<div class="twinSheet">'+item(155,0)+item(156,1)+'</div>'+
 '<div class="caseFeet"><p class="promisePay">'+pay[m]+'</p>'+foot(trans(),mainBtn('promiseSet','两封一起交排'))+'</div></div>'
}
function keepPromises(k){
 const m=nextMask();
 shop().flag=m;
 const first=m&1?'promise':'open';
 if(k===155){step().solved=true;(state.finds??={})[155]=2;state.pos++}
 replaceAnswer(155,first);editCommit(156,m&2?'promise':'index')
}
function corkTerm(i,original=false){
 const terms=['想','產','此樹','中國','之南數省','有山林之處','應能'];
 return (original||!prefs.easy?terms:['推想','生长','这种树','中国','南方几省','有山林的地方','应该能'])[i]
}
function boundRecord(s=state){
 const plate=extraLeaf(s)?.num===156;
 if(!plate)return s.water||'';
 return (s.water||'').replace('为徐雪村像让出一面，','第六期为徐雪村像让出一面，').replace('图仅列出处。','图原仅列出处，今见卷末补遗。')
}
function waterLedger(){
 const glass=val(156)==='promise',both=val(1156)==='both';
 const water=(val(155)==='promise'?'第155则曾约下期详答验水，':'第155则验水未定续期，')+'第二年第七卷暂未核见专答。';
 const plate=(both?'吹瓶、磨片两幅俱全。':val(1156)==='links'?'两幅仅列出处。':'为徐雪村像让出一面，'+(val(1156)==='bottle'?'磨片':'吹瓶')+'图仅列出处。');
 return water+'第156则'+(glass?'预告图两幅，':'未先约图，')+plate
}
function lateReview(){
 const promised=val(155)==='promise',glass=val(156)==='promise',both=val(1156)==='both';
 return (promised?'验水 · 约了下次，查卷未见专答。':'验水 · 没定期限，仍然待考。')+
 (glass?(both?'玻璃 · 两图已履约。':'玻璃 · 两图只排一幅，已附变更说明。'):(both?'玻璃 · 两图俱全。':'玻璃 · 排一幅，另一幅列出处。'))
}
function surfaceScene(k){
 const mirror=k===179,ivory=k===73,wood=k===208,old=mirror?173:ivory?51:42;
 const text=mirror?byKey(173,{guess:'你上期保留了两种金属的说法。',reserve:'上期题前，你写了「推测」。',seek:'你向读者征解，胡君却也只说「有人」。'})+'胡君说，在镜背划过，墙上的光也会添一道痕。':
 ivory?(val(51)==='caveat'?'你特地把「未试」写进题目。':'你把「未试」留在了文末。')+'江君读到漂白珍珠一文，又问象牙的旧裂纹能不能补好。':
 byKey(42,{hold:'福州稿你压了四期。何君却读过原刊，来信直指那句「山林」。',hill:'你当时留了「想」字。何君却说，粤东的树长在溪边。',care:'你删去了产地。何君引用的「山林」，出自历史刊本。'});
 const title=mirror?'镜背再添一笔':ivory?'看不见，就算补好了吗？':'一只瓶塞，两地见闻';
 const instruction=mirror?'划过左边镜背，或点一下画圈':ivory?'在裂纹上擦一擦，看看还剩什么':'左右移动分界，或点画看粤东来信';
 const figure=wood?'<div class="twoGrounds" style="--seam:80%"><div class="verso">'+sceneOf(208)+'<i>粤东 · 江溪</i></div><div class="recto">'+sceneOf(42)+'<i>福州 · 问瓶塞</i></div><b class="seamHandle">↔</b></div>':
  '<div class="fieldLayer '+(ivory?'seen':'')+'">'+sceneOf(k)+'</div>'+
  (ivory?'<svg class="soot" viewBox="0 0 600 360"><defs><mask id="cleanIvory"><rect width="600" height="360" fill="white"/><path id="sweep" stroke="black" fill="none" stroke-width="58" stroke-linecap="round"/></mask></defs><g mask="url(#cleanIvory)" fill="none" stroke="#562812" stroke-width="8" stroke-linecap="round"><path d="M389 72L387 91 404 122 392 133 404 148 400 165 413 184 406 212 418 233 407 250 417 278 410 303M404 122L420 142 420 164 436 179M413 184L394 203 389 224 365 237"/></g></svg>':
   '<svg class="etching" viewBox="0 0 600 360"><path id="awlPath" fill="none" stroke="#f9d48a" stroke-width="5" stroke-linecap="round"/><path id="casting" fill="none" stroke="#fff9cb" stroke-width="7" transform="translate(265 -21)" stroke-linecap="round"/></svg>');
 const picked=shop().corkWord, remembered=Number.isInteger(picked);
 const oldNote=wood?ui('locateText',(remembered?'你圈了':'旧答 · ')+ '「'+corkTerm(remembered?picked:5)+'」','oldClipping','42-a'):
 ui('locateText','前件 · '+pair(ivory?'向未試過':'若將兩種金類',ivory?'没有试过':'假如用两种金属'),'oldClipping',old+'-a');
 return '<section class="caseFile contactCase">'+postHeader(k,sideFor(k)[2])+
 '<div id="contactCanvas" class="contactCanvas contact'+k+'" role="button" tabindex="0" aria-label="'+instruction+'">'+figure+'<em class="modern">今绘</em></div>'+
 '<div class="workHead"><h2>'+title+'</h2><p>'+text+'</p></div>'+
 '<div class="rollInfo">'+oldNote+'<b>'+instruction+'</b></div></section>'
}
function bindContact(k){
 const el=$('contactCanvas');if(!el)return false;
 const mirror=k===179,ivory=k===73,wood=k===208;
 let current=null,trail=[],finish=false;
 const coords=e=>{const r=el.getBoundingClientRect(),ratio=Math.min(r.width/600,r.height/360);return [Math.round((e.clientX-r.left-r.width/2)/ratio+300),Math.round((e.clientY-r.top-r.height/2)/ratio+180)]};
 const update=p=>{
  if(wood)el.querySelector('.twoGrounds').style.setProperty('--seam',Math.min(94,Math.max(6,p[0]/6))+'%');
  if(mirror||ivory){
   if(mirror&&Math.hypot(p[0]-191,p[1]-190)>104)return;
   if(trail.length&&trail.at(-1)[0]===p[0]&&trail.at(-1)[1]===p[1])return;
   if(trail.length>=256)trail=trail.filter((_,i)=>i%2===0);
   trail.push(p);
   const path='M'+trail.map(q=>q.join(' ')).join('L');
   if(ivory)$('sweep').setAttribute('d',path);
   else{$('awlPath').setAttribute('d',path);$('casting').setAttribute('d',path)}
  }
 };
 const complete=()=>{
  if(finish)return;
  finish=true;
  if(mirror){
    const first=trail[0],free=trail.length>1&&trail.some(pt=>Math.hypot(pt[0]-first[0],pt[1]-first[1])>9);
    if(free){
     const len=Math.min(72,trail.length);
     shop().mirror=Array.from({length:len},(_,i)=>trail[Math.round(i*(trail.length-1)/(len-1))]);
    }else{
     delete shop().mirror;el.querySelector('.fieldLayer').classList.add('seen')
    }
   }
  if(wood)el.querySelector('.twoGrounds').style.setProperty('--seam','0%');
  const note=ivory?'尘垢擦去，裂纹还在。':mirror?'胡君所闻，尚未亲验。':'「但生江溪之間」';
  el.classList.add('result');el.insertAdjacentHTML('beforeend','<strong class="told">'+note+'</strong>');
  step().solved=true;play('stamp');clearTimeout(stageTimer);
  stageTimer=setTimeout(()=>{if(cur()===k&&!home)go('answer',false,true)},prefs.motion?1140:220)
 };
 el.onpointerdown=e=>{if(!e.isPrimary||e.button||finish)return;current=e.pointerId;el.setPointerCapture(current);update(coords(e))};
 el.onpointermove=e=>{if(current!==e.pointerId||finish)return;update(coords(e));play('write')};
 el.onpointerup=e=>{if(e.pointerId!==current||finish)return;current=null;update(coords(e));complete()};
 el.onpointercancel=()=>{current=null;trail=[]};
 el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();complete()}};
 return true
}

// The public register and the sealed envelope are both valid destinations.
function rejection(k){
 const old=k===77,first=val(26)==='open',side=step().picked||0;
 const detail=old?(first?'你刊过《恩爱篇》的退信。':'《恩爱篇》只回了本人。')+'同子斋投来三道题，前两道嫌浅，第三道不合算理。': '汉上有人寄来《恩爱篇》，题材离格致太远。稿子不登，退稿理由要登吗？';
 const line=old?pair('故不便印入彙編','所以不宜刊登'):pair('惟於格物致知似覺無甚相關','和格物致知没多少关系');
 const pay=side===1?(old?'让其他投稿人也看见取舍的规矩。':'给后来投稿的人划条界线，稿名也会一同公开。'):side===2?(old&&val(76)==='short'?'只省出几行，仍排不下车速长解。':'给来稿人单独复信，不在问答栏公开。'):'把退信放进刊物或信封。可拖，也可点。';
 return '<section class="caseFile refusal">'+postHeader(k,F(k).who,'a')+
 '<div class="workHead"><h2>'+(old?'三道题，全退了':'一篇不合栏目的文章')+'</h2><p>'+detail+'</p></div>'+
 '<div class="refuseBoard"><div class="seen refusePrint">'+sceneOf(k)+'</div>'+
 '<button class="docket side'+side+'" data-do="locateText" data-v="'+k+'-a" id="docket"><small>退　信　'+icon('scan')+'</small><b>'+line+'</b></button>'+
 '<div class="dispatchBins">'+ui('placeNote',icon('book')+' 刊出回函','dispatchBin'+(side===1?' checkedBin':''),1)+ui('placeNote',icon('send')+' 私下封还','dispatchBin'+(side===2?' checkedBin':''),2)+'</div></div>'+
 '<div class="caseFeet"><p class="promisePay">'+pay+'</p>'+foot(trans(),mainBtn('placeConfirm',side===1?'盖印付排':side===2?'封好回信':'等你定夺','',side?'':'disabled'))+'</div></section>'
}
function bindDocket(){
 const el=$('docket');if(!el)return false;
 let hold;
 el.onpointerdown=e=>{
  if(e.button||!e.isPrimary)return;
  hold=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)
 };
 el.onpointermove=e=>{
  if(!hold)return;
  const dx=e.clientX-hold[0],dy=e.clientY-hold[1];
  if(Math.hypot(dx,dy)>6){
   hold[2]=1;el.style.translate=dx+'px '+dy+'px';
   const r=el.parentElement.getBoundingClientRect();
   hold[3]=e.clientY>r.top+r.height*.5?(e.clientX<r.left+r.width/2?1:2):0;
   paper.querySelectorAll('.dispatchBin').forEach(b=>b.classList.toggle('onBin',+b.dataset.v===hold[3]))
  }
 };
 el.onpointerup=e=>{
  if(hold?.[2]){
   el.onclick=e=>e.stopPropagation();
   const j=hold[3];hold=null;
   if(j)act('placeNote',j);else draw()
  }
  hold=null
 };
 el.onpointercancel=()=>{hold=null;draw()};
 return true
}
// A printer's warning can travel from the foot of the copy to the heading.
function pearlCaution(){
 const high=step().picked===1;
 const tag=ui('swapCaution',mark('按')+pair('向未試過','从未试过')+' <i>'+(high?'↓':'↑')+'</i>','pearlWarning','', 'aria-label="把警语移到'+(high?'文尾':'题前')+'"');
 return '<section class="caseFile pearlProof">'+postHeader(51,'译方 · 清样','a')+
 '<div class="pearlTray"><div class="pearlCut">'+sceneOf(51)+'</div>'+
 '<div class="specimen"><div>'+(high?tag:'')+'<h2>'+(high?'一份未试的<br>珍珠复白方':'珍珠黄了<br>如何复白')+'</h2></div>'+
 '<div class="pearlFoot"><span>'+pair('此方從西書譯出','方子译自西书')+'</span>'+(high?'':tag)+'</div></div></div>'+
 '<div class="workHead"><p>馆里译了个方子，自己却没试过。点清样上的朱签，试试把警告移到题前或文末。</p></div>'+
 '<div class="caseFeet">'+foot(trans(),mainBtn('pearlFile',(high?'警语放题前':'照旧放文尾')+' · 系线'))+'</div></section>'
}
function authorNote(){
 const tri=movedTriangle()?'你挪到本期的三角田还没印出来，':val(40)==='long'?'你刚给三角田留过整页，':val(40)==='book'?'上回你引他去看算书，':'上回田题只登了短答，';
 return '<section class="caseFile letterFan">'+postHeader(63,'新安 · 亦爱莲室主人')+
 '<div class="inStack"><div class="underLetter">'+sceneOf(63)+'</div>'+
 '<button class="stackIt" data-do="unfoldRequest" aria-label="展开来信末尾">'+Array.from({length:6},(_,i)=>'<span style="--n:'+i+'">'+(i===5?'<b>亦愛蓮室主人</b><em>展　信</em>':'')+'</span>').join('')+'</button></div>'+
 '<div class="workHead"><h2>六大张，一万多字</h2><p>'+tri+'同一署名又来信了。这回多半在谈怎么办刊，信末还送了一副对联。</p></div>'+
 '<div class="rollInfo">'+link('record','看田题 '+icon('book'),40)+'<b>点信纸看赠联</b></div></section>'
}
function expandLetter(){
 const stack=paper.querySelector('.stackIt');if(!stack||stack.disabled)return;
 stack.disabled=true;stack.classList.add('readOut');play('turn');
 const hold=val(62)==='promise'?'矿图已经约了一整页。':'还没向广州许下刊期。';
 stack.insertAdjacentHTML('afterend','<div class="couplet"><span>豈能盡如人意</span><span>但求無愧我心</span></div>');
 paper.querySelector('.workHead').innerHTML='<h2>给爱算学的人一张版？</h2><p>'+hold+'原刊邀请他下年每月投稿。你愿意先给他留篇幅吗？</p>';
 const action=paper.querySelector('.rollInfo');
 action.className='caseFeet';action.innerHTML=stampChoices(63);
 step().solved=true;state.view='answer';save()
}
function authorize(){
 const p=step();
 const hold=val(62)==='promise'?'已经约了矿井图。长解也占整页，两者都留就会挤掉别稿。':'矿图没约定刊期。现在可以给算学许下一页。';
 return '<section class="caseFile letterFan">'+postHeader(63,'新安 · 亦爱莲室主人','a')+
 '<div class="inStack"><div class="underLetter">'+sceneOf(63)+'</div><div class="couplet openNow"><span>豈能盡如人意</span><span>但求無愧我心</span></div></div>'+
 '<div class="workHead"><h2>给爱算学的人一张版？</h2><p>'+(p.picked?choices(63)[p.picked-1]?.summary||hold:hold)+'</p></div>'+
 '<div class="caseFeet">'+stampChoices(63)+'</div></section>'
}
// The first newspaper uses an ordinary water jar. The question about mercury
// returns with a different time boundary and a different report.
function coldFront(k){
 const second=k===64;
 const story=second?(val(48)==='simple'?'你只印了「水銀過冷則縮」。':'你把水银冻后的情形留作待考。')+'上海贾君读完旧卷，追问冻住的那一刻。':
 '南汇傅君想到冻裂的缸。越冷，水银柱越短。等它也冻住，会不会反而撑破玻璃？';
 return '<section class="caseFile freezeFile">'+postHeader(k,second?'贾君 · 追前卷':'南汇 · 傅君')+
 '<button id="frostScene" class="frostScene" data-do="putCold"><div class="frostPicture">'+sceneOf(k)+'</div>'+
 '<div class="frostMemo"><span>'+(second?'「水銀既凍後」':'「水銀漸冷漸縮」')+'</span><b>'+(second?'冻住呢？':'渐冷')+'</b></div>'+
 '<div class="tube"><i></i><em></em></div><span class="modern">据原答示意</span></button>'+
 '<div class="workHead"><h2>'+(second?'再冷一步':'先让水银冷下来')+'</h2><p>'+story+'</p></div>'+
 '<div class="caseFeet"><div class="temperatureLine"><span>'+(second?'渐冷':'常温')+'</span><input id="frost" aria-label="让水银降温" type="range" min="0" max="100" value="'+(second?48:0)+'">'+ui('putCold',second?'冻住 ›':'降温 ›','link')+'</div></div></section>'
}
function runCold(){
 const board=$('frostScene'),slider=$('frost');if(!board||!slider||board.disabled)return;
 const first=cur()===48;
 slider.value=100;board.classList.add('lowered');slider.disabled=true;board.disabled=true;
 board.style.setProperty('--level',first?'44%':'25%');
 board.querySelector('.frostMemo').innerHTML=first?'<span>原答 · 過冷則縮</span><b>没提冻后</b>':'<span>原答 · 凍冰而縮</span><b>约负四十度</b>';
 board.querySelector('.frostPicture').classList.add('seen');
 play('write');step().solved=true;
 const k=cur();clearTimeout(stageTimer);
 stageTimer=setTimeout(()=>{if(!home&&cur()===k)go('answer',false,true)},prefs.motion?1100:180)
}
function bindFrost(){
 const board=$('frostScene'),slider=$('frost');if(!slider||!board)return false;
 const start=cur()===48?83:44,finish=cur()===48?44:25,min=+slider.value;
 slider.min=min;
 const read=()=>{board.style.setProperty('--level',(start-(start-finish)*(+slider.value-min)/(100-min))+'%')};
 read();slider.oninput=()=>{read();play('write')};slider.onchange=runCold;
 let from;
 board.onpointerdown=e=>{if(e.isPrimary&&!e.button){from=e.clientY;board.setPointerCapture(e.pointerId)}};
 board.onpointermove=e=>{if(from!=null){slider.value=min+Math.abs(e.clientY-from)/board.clientHeight*280;read()}};
 board.onpointerup=e=>{if(from!=null)runCold();from=null};
 board.onpointercancel=()=>{from=null};
 return true
}
function minePlate(k){
 const offer=k===62,original=k===1062&&val(62)==='promise',promised=val(63)==='math';
 const ask=offer?'广州来信已经知道如何钻探。现在他想看的，是根本下不去的矿井。':
   (original?'你答应广州本期刊图。':'广州读者等的图到了。')+(promised?'新安也约了一面长解。':'新安的算题还没排。')+'只剩两面，先试排。';
 const view=offer?'<div class="pitFan">'+sceneOf(62)+'</div><div class="bookMark">'+mark('书')+'《開煤要法》<small>四百文　·　无开煤洞专图</small></div>':
 '<button class="pitZoom" data-do="plainScan" data-v="165">'+woodPic(165)+'<em>第一年第九卷　'+icon('scan')+'</em></button>';
 return '<section class="caseFile mineFile">'+postHeader(62,offer?'广州来信':'矿图到了',offer?'q':'a')+
 '<div class="pitScene">'+view+'</div>'+
 '<div class="workHead"><h2>'+(offer?'“不能亲往西国一看”':'井下有人')+'</h2><p>'+(offer&&step().picked?choices(62)[step().picked-1]?.summary||ask:ask)+'</p></div>'+
 '<div class="caseFeet">'+(offer?stampChoices(62):'<div class="mineSplit">'+ui('mineSet','矿图先放版外','tileChoice','later')+ui('mineSet','本期先排矿图','tileChoice','full')+'</div>')+'</div></section>'
}
function swarm(k){
 const later=k===1069,p=step();
 const hold=later?(val(69)==='index'?'你给严君列过书目。':'严君等的图文到了。')+'第十卷画了三种蜂，第十一卷用文字讲蜂房。仅剩一面余版。':
 '第四卷谈养蜂获利。镇江严君有几亩花田，他想知道的却是从头到尾怎么做。';
 const select=later?p.picked||0:0;
 const panel=select===3?'<div class="apiary largeCut">'+woodLift(206)+'<em>第十一卷 · 据原文今绘</em></div>':
   select===1?'<div class="apiary largeCut">'+woodLift(199)+'<em>第十卷 · 第三十七图</em></div>':
   '<div class="apiary"><div class="cutPair">'+woodLift(199)+woodLift(206)+'</div><em>第十卷 · 原图　　　第十一卷 · 今绘</em></div>';
 const preview=['','甲为蜂王，乙为工蜂，丙为雄蜂。取这幅原图，给严君辨蜂。','第四卷谈获利，另两卷讲养法。列出卷页，把图版空出来。','原文列方形、等边三角形和六面形。画一张对照图，给严君看蜂房。'];
 const shapes=select===3?ui('hiveKey','「'+hivePhrase+'」 '+icon('scan'),'snippet',206):
 select===1?ui('beeKey','核对甲、乙、丙 '+icon('scan'),'snippet'):ui('plainScan','第四卷「養蜂之法與理必另卷論之」 '+icon('scan'),'snippet','198');
 const options=later&&!select?'<div class="routes beePicks">'+[1,3,2].map(i=>ui('previewVote',choices(k)[i-1].label,'tileChoice',i)).join('')+'</div>':stampChoices(k);
 return '<section class="caseFile swarm">'+postHeader(69,later?'追刊 · 第十、十一卷':'镇江 · 严君')+
 (later?panel:'<div class="pitScene"><div class="pitFan seen">'+sceneOf(69)+'</div></div>')+
 '<div class="workHead"><h2>'+(later?'一封信，两篇养蜂法':'草园里缺一群蜂')+'</h2><p>'+(p.picked?(later?preview[select]||hold:choices(k)[p.picked-1]?.summary||hold):hold)+'</p></div>'+
 '<div class="caseFeet">'+(later?shapes:testimony(69))+options+'</div></section>'
}
function markQuery(k,j){
 const t=cases[k];
 const terms=k===42?{0:'想',3:'中國',4:'之南數省',5:'有山林之處',6:'應能',1:'產',2:'此樹'}:{2:'機器為之',0:'其價甚廉',1:'是何機器'};
 const b=shop();
 if(!(j in terms))return;
 if(k===42)b.corkWord=j;else b.fireWord=j;
 const a=k===42?(j===0||j===6?'你圈出了推测的语气。':j===5?'你圈住了一个未经证实的地点。':'你圈了「'+terms[j]+'」。答者只说「想」，还未见到树。'):
   ['价钱 · 提到工本轻','机器名称 · 仍然没有','机器生产 · 大半如此'][j];
 paper.querySelector('[data-do=testKey][data-v="'+j+'"]')?.classList.add('circled');
 step(k).solved=true;play('write');
 const v=paper.querySelector('.writing p');if(v)v.textContent=a;
 clearTimeout(stageTimer);
 stageTimer=setTimeout(()=>{if(cur()===k&&!home)go('answer',false,true)},prefs.motion?850:140)
}
function placePoint(j){
 const p=step();
 p.calc=j;const sums=['152,100','1,521,000','15,210,000'],rate=['1.521','15.21','152.1'];
 for(const el of paper.querySelectorAll('.placeDot'))el.classList.toggle('selected',Number(el.dataset.v)===j);
 const el=$('recount');
 el.innerHTML='<div>'+rate[j]+' × 十万人 ＝ <b>'+sums[j]+'</b> 两</div>'+mainBtn('audit',j===1?'对上了 · 翻原答':'请账房复算');
 const board=$('scene').querySelector('.tally');
 board.innerHTML='<i style="width:'+([9,90,100][j])+'%"></i><b>'+['只收足一成','收支相抵','多收了九倍'][j]+'</b>';
 play('write');save()
}
function workAct(id,value){
 const k=cur(),j=+value;
 if(home||!k)return false;
 const b=shop();
 if(id==='vote'&&state.view!=='answer'&&[62,69,1069].includes(k)){editCommit(k,value);return true}
 if(id==='testKey'&&state.view!=='answer'&&[42,1008].includes(k)){markQuery(k,j);return true}
 if(id==='testKey'&&k===46&&state.view!=='answer'){placePoint(j);return true}
 if(id==='noonFire'){fireNoon();return true}
 if(id==='hearNoon'){soundNoon();return true}
 switch(id){
 case 'touchGlass':step().picked=j;play(j===1?'knock':'breakGlass');draw();return true;
 case 'keepGlass':if(step().picked)editCommit(204,step().picked===1?'intact':'shard');return true;
 case 'snuff':snuffStar();return true;
 case 'trimVerse':step().picked=step().picked===2?1:2;play('turn');draw();return true;
 case 'keepVerse':editCommit(201,step().picked===2?'direct':'river');return true;
 case 'indexClip':step().picked=j;play('lift');draw();return true;
 case 'keepClipping':if(k===239&&rubrics[step().picked-1]?.[11]===value)editCommit(k,value);return true;
 case 'audit':solvedScene();return true;
 case 'bendEdge':{const m=$('fieldBend');if(m){m.value=+m.value>99?0:100;m.oninput();save()}return true}
 case 'placeNote':step().picked=j;play('turn');draw();return true;
 case 'placeConfirm':if(step().picked)editCommit(k,choices(k)[step().picked-1].id);return true;
 case 'unfoldRequest':expandLetter();return true;
 case 'mineSet':if(k===1062&&['full','later'].includes(value))editCommit(k,value);return true;
 case 'putCold':runCold();return true;
 case 'swapCaution':step().picked=step().picked===1?2:1;play('stamp');draw();return true;
 case 'pearlFile':editCommit(k,step().picked===1?'caveat':'end');return true;
 case 'promiseFlip':b.flag=nextMask()^(1<<j);play('write');draw();return true;
 case 'promiseSet':keepPromises(k);return true;
 case 'lockForme':decideForme(k);return true;
 case 'switchPlate':movePlate(j);return true;
 case 'selectSitter':b.portrait=j;play('turn');draw();return true;
 case 'rollPaper':finishPull();return true;
 case 'tryPrint':go('letter');return true;
 case 'artFile':b.oldBee=val(1069)==='comb'?2:+(val(1069)==='picture');replaceAnswer(1069,value==='plain'?(b.oldBee===2?'comb':'picture'):'reference');editCommit(k,value);return true;
 case 'leafOpen':b.seenPaper=(b.seenPaper||0)|(1<<j);play('turn');draw();return true;
 case 'receivePair':editCommit(k,val(156)==='promise'?'both':'bottle');return true;
 }
 return false
}
function bindDeskSeal(){
 const seal=paper.querySelector('.dateSeal:not(:disabled)');
 if(!seal)return;
 const target=paper.querySelector('.leadPrint,.rack');if(!target)return;
 let move=null,block=false;
 const clear=()=>{move=null;seal.classList.remove('inHand');target.classList.remove('sealHere','readySeal');seal.style.removeProperty('--hold-x');seal.style.removeProperty('--hold-y')};
 seal.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  block=false;move={x:e.clientX,y:e.clientY};seal.setPointerCapture(e.pointerId)
 };
 seal.onpointermove=e=>{
  if(!move||!seal.hasPointerCapture(e.pointerId))return;
  const x=e.clientX-move.x,y=e.clientY-move.y;
  if(!block&&Math.hypot(x,y)<9)return;
  if(!block){block=true;seal.classList.add('inHand');target.classList.add('sealHere');play('lift')}
  const hit=target.getBoundingClientRect();
  move.over=e.clientY>=hit.top-8&&e.clientY<=hit.bottom+8&&e.clientX>=hit.left-8&&e.clientX<=hit.right+8;
  target.classList.toggle('readySeal',move.over);
  seal.style.setProperty('--hold-x',x+'px');seal.style.setProperty('--hold-y',y+'px');
 };
 seal.onpointerup=e=>{
  if(!move)return;
  const ok=block&&move.over;
  clear();if(ok)act(seal.dataset.do,seal.dataset.v||'')
 };
 seal.onpointercancel=()=>{clear();block=false};
 seal.onclick=e=>{if(block&&e.detail){e.preventDefault();e.stopPropagation();block=false}}
}
function bindWorkshop(v){
 if(!home&&(v==='layout'||v==='proof'))bindDeskSeal();
 if(home||!cur()||!['letter','activity','answer'].includes(v))return false;
 if(paper.querySelector('.plateBlock')){bindMovingBlock();return true}
 if(bindLight()||lookAtNoon()||bindEdge()||bindDocket()||bindFrost()||bindContact(cur()))return true;
 if(bindRoll())return true;
 return false
}
function deskLetter(){
 const k=cur(),after=state.view==='answer';
 if(k===26||k===77)return rejection(k);
 if(k===48||k===64){if(!after)return coldFront(k)}
 if(k===51)return pearlCaution();
 if(k===78&&!after)return noonClock();
 if(k===201)return starDesk();
 if(k===204)return glassPrint();
 if(k===239)return rubberRegister();
 if(k===63)return after?authorize():authorNote();
 if(k===62||k===1062)return minePlate(k);
 if(k===69||k===1069)return swarm(k);
 if(k===155||k===156)return promises(k);
 if([73,179,208].includes(k)&&!after)return surfaceScene(k);
 if(k===76||k===190&&after)return printForme(k);
 if(k===113&&!after)return firstParcel();
 if(k===1156)return turnLeaves();
 if(k===159&&after)return inksReady();
 if(k===190||k===159)return printPortrait(k);
 return inquiry()
}
// A 100-zhang arc and a 95-zhang total, from the remainder of answer 40.
// The angle is a play control, no value for it or for either side was given.
function fieldArc(x=0,paperCopy=false){
 const ink=paperCopy?'#29453b':'#fae9bb',clay=paperCopy?'#a33717':'#fdbe73';
 const a=Math.max(0,Math.min(1,x))*1.12,r=a?230/a:0,half=a?r*Math.sin(a):230;
 const left=300-half,right=300+half,delta=half*2-437;
 const status=delta>0.28?(x>0?'两腰仍短':'还差五丈'):delta<-.28?'两端距离已短于九十五丈':'恰好拉直';
 const cap=a?'M'+left+' 125 A'+r+' '+r+' 0 0 0 '+right+' 125':'M70 125H530';
 return '<svg class="arcChart" viewBox="0 0 600 274" aria-label="比较两腰总长、百丈弧长与两端距离" role="img" fill="'+ink+'" text-anchor="middle" font-size="22">'+
 '<text x="300" y="35">两腰合长　九十五丈</text><path d="M81.5 58H518.5M81.5 50v16M518.5 50v16" fill="none" stroke="'+ink+'" stroke-width="4"/>'+
 '<path d="M'+left+' 74V125H'+right+'V74" stroke="'+ink+'" stroke-width="2" fill="none" stroke-dasharray="6 6"/>'+
 '<path d="'+cap+'" fill="none" stroke-width="6" stroke="'+clay+'"/>'+
 [left,right].map(xx=>'<circle cx="'+xx+'" cy="125" r="7" fill="'+clay+'"/>').join('')+
 '<text x="300" y="106" fill="'+clay+'" font-size="21">'+status+'</text><text x="300" y="'+(a?Math.min(264,162+r*(1-Math.cos(a))):170)+'" fill="'+clay+'">百丈'+(a?'弧线':'直边')+'</text></svg>'
}
function arcDesk(){
 return '<div class="fieldTool" id="fieldTool"><div id="arcProof">'+fieldArc((shop().curve||0)/100)+'</div><div class="measure"><span>直边</span><input type="range" id="fieldBend" value="'+(shop().curve||0)+'" min="0" max="100" aria-label="将百丈底边拉弯成弧">'+ui('bendEdge','弯成弧 ›','unit')+'</div></div>'
}
function bindEdge(){
 const m=$('fieldBend');if(!m)return false;
 const el=$('arcProof');
 m.oninput=()=>{shop().curve=+m.value;el.innerHTML=fieldArc(+m.value/100);play('write')};
 m.onchange=save;
 let start;
 el.onpointerdown=e=>{
   if(!e.isPrimary||e.button)return;
   start={y:e.clientY,x:e.clientX,old:+m.value};el.setPointerCapture(e.pointerId)
 };
 el.onpointermove=e=>{
   if(!start||!el.hasPointerCapture(e.pointerId))return;
   const dy=e.clientY-start.y,dx=e.clientX-start.x;
   m.value=start.old+Math.round(174*(Math.abs(dy)>Math.abs(dx)?dy:dx)/el.clientHeight);m.oninput()
 };
 el.onpointerup=e=>{
   if(!start||!el.hasPointerCapture(e.pointerId))return;
   if(Math.hypot(e.clientY-start.y,e.clientX-start.x)<5){m.value=start.old>50?0:100;m.oninput()}
   start=null;save()
 };
 el.onpointercancel=()=>{start=null};
 return true
}
// The register keeps the spellings in the actual columns. Coordinates are in
// the corresponding image, including page 111 which is a two-page opening.
const rubrics=[
 [8,18.23,49.55,4.85,15.78,1569,2500,12,'树汁','所謂輭象皮者係樹汁','软橡胶来自树汁','root'],
 [111,12.7,40.59,2.44,14.33,2070,1719,239,'船头','象皮一物其用甚廣','橡胶用途很广','reader'],
 [21,50.95,38.72,4.75,15.65,1602,2500,42,'瓶塞','又有以像皮爲塞代之','也有人用橡胶做瓶塞','stopper']
];
function wordColumn(row){
 const [n,x,y,w,h,u,v,m]=row;
 return '<span class="wordColumn" style="aspect-ratio:'+(w*u/(h*v))+'"><img draggable="false" alt="原刊第'+m+'则，'+row[9]+'" src="'+pageUrl(n)+'" style="width:'+(10000/w)+'%;max-width:none;height:auto;left:'+(-x*100/w)+'%;top:'+(-y*100/h)+'%"></span>'
}
function rubberRegister(){
 const p=step(239),pick=p.picked?rubrics[p.picked-1]:null;
 const cards=rubrics.map((r,i)=>ui('indexClip',wordColumn(r)+'<span><b>'+r[8]+'</b><small>第'+r[7]+'则</small></span>','clipping'+(pick===r?' usedClip':''),i+1,'aria-pressed="'+(pick===r)+'"')).join('');
 const title=pick?pair(pick[9],pick[10]):'船头要包「象皮」？';
 const story=pick?[ '旧答说，有人以为它是大象的皮。夹这张旧答，说明材料从哪儿来。','郭君想给船头作衬。原答担心太厚碍船，单登这一问也能说清。','福州的旧答另写作「像皮」。把两种写法排在一处，读者能沿瓶塞查回去。'][p.picked-1]:'厦门郭君想给船头包上一层，原答担心太厚碍船。给「象皮」配一条旧注，或单刊船头原问。';
 return '<section class="caseFile rubberPost">'+postHeader(239,'厦门 · 郭君')+
 '<div class="lexDesk"><div class="lexShip seen">'+sceneOf(239)+'</div><div class="wordRack">'+cards+'</div></div>'+
 '<div class="workHead"><h2>'+title+'</h2><p>'+story+'</p></div>'+
 '<div class="caseFeet">'+foot((pick?trans():'')+(pick?ui('clipSource','看第'+pick[7]+'则 '+icon('scan'),'link',pick[0]):''),mainBtn('keepClipping',pick?['夹注树汁','只刊船头','夹注瓶塞'][p.picked-1]:'点一张纸签',pick?.[11]||'',pick?'':'disabled'))+'</div></section>'
}
// The two short pieces on the final desk use a demonstration and a picture proof.
// Their clocks and pictures are modern illustrations, not measured historical data.
function glassPicture(intact){
 const pic=window.storyArt[204];
 return intact?pic.replace('class="before"','style="opacity:1"').replace('class="revealed"','style="opacity:0"'):pic
}
function glassPrint(){
 const choice=step().picked||0,crack=choice===2;
 const headline=choice?(crack?'只断一尖，全碎了':'大头敲过，完好如初'):'一颗玻璃茄，画哪一刻？';
 const note=choice?(crack?'来信说声如爆竹。点粗头可以换回全形。':'敲击无损。试一下细尖，还能换幅画。'):'烟台读者记下了两个瞬间。点粗头或细尖，挑一幅随文印。';
 return '<section class="caseFile glassPrint">'+postHeader(204,'烟台 · 隘見子')+
 '<div class="crystalFrame'+(crack?' exploded':choice?' stillGlass':'')+'"><div class="sparkGlass'+(crack?' seen':'')+'">'+sceneOf(204)+'</div>'+
 ui('touchGlass','<b>敲粗头</b>','glassEnd buttGlass',1,'aria-pressed="'+(choice===1)+'"')+
 ui('touchGlass','<b>折细尖</b>','glassEnd tipGlass',2,'aria-pressed="'+crack+'"')+
 '<span class="modern">今绘</span></div>'+
 '<div class="workHead"><h2>'+headline+'</h2><p>'+note+'</p></div>'+
 '<div class="caseFeet">'+ui('locateText',mark('问')+pair(crack?'將尖處折去一點，則其物發聲如暴竹':'擲之擊之皆不易碎',crack?'尖端折去一点，便响得像爆竹':'摔了、敲了，都不容易碎')+icon('scan'),'snippet','204-q')+
 foot(trans(),mainBtn('keepGlass',choice?(crack?'印碎裂的一刻':'印完整的一滴'):'点图选一刻','',choice?'':'disabled'))+'</div></section>'
}
function starDesk(){
 const p=step(201),lit=!p.touched,fold=p.picked===2;
 const text=lit?'来信问，星光要走上几年，为何每晚都看得见？':'星熄以后，要等最后一束光走完，望远镜里才会暗下来。';
 const verse=fold?'<em>短答</em>'+esc(choices(201).find(o=>o.id==='direct').summary):pair('猶之長江之水，源頭忽斷，則江口之流不能立住。','好比长江的源头忽然断水，江口不会立刻停流。');
 const night='<span class="nightScene'+(lit?'':' seen')+'">'+sceneOf(201)+'</span>';
 const figure=lit?'<button class="lastRay" data-do="snuff">'+night+'<i class="skyMark"></i><small>点星，截住光源</small></button>':
 '<div class="lastRay passing">'+night+
 '<svg class="waterFlight" viewBox="0 0 600 360" aria-hidden="true"><path d="M326 208Q204 198 226 227C258 259 193 259 164 265Q141 273 178 329" fill="none" stroke="none" id="riverBend"/><g class="glide"><circle r="7" fill="#ffdf96"/><path d="M-25 0H0" stroke="#f4ddad" stroke-width="3"/></g></svg>'+
 '<output for="lightTrack" id="skyStep"></output><button class="skyAgain" data-do="snuff">'+(prefs.motion?'再放一次':'拨一段')+'</button></div>'+
 '<label class="lightBand"><span>星熄</span><input id="lightTrack" type="range" min="0" max="100" aria-label="拖动时间，看最后的星光走到哪里"><span>光尽</span></label>';
 return '<section class="caseFile starDesk">'+postHeader(201,'来处待考',lit?'q':'a')+figure+
 '<div class="workHead"><h2>'+(lit?'如果今夜星熄了':fold?'不借长江，怎样作答？':'让江水替星光作答')+'</h2><p>'+text+'</p></div>'+
 '<div class="caseFeet">'+(lit?testimony(201):'<button class="riverVerse'+(fold?' folded':'')+'" data-do="trimVerse" aria-pressed="'+fold+'"><span>'+verse+'</span><b>'+(fold?'展回原句':'折去比喻')+'</b></button>')+
 (lit?'':foot(fold?'':trans(),mainBtn('keepVerse',fold?'排印这句短答':'连同比喻排印')))+'</div></section>'
}
// The two paths illustrate a simile in no. 201. Their progress is ordinal, not a time scale.
const rayMoments=new WeakMap();
function bindLight(){
 const scale=$('lightTrack');
 if(!scale)return false;
 const el=paper.querySelector('.lastRay'),ray=el.querySelector('[data-light-ray]'),wave=el.querySelector('.glide'),bend=el.querySelector('#riverBend');
 const label=$('skyStep'),len=bend.getTotalLength(),p=step(201);
 let playing=false;
 const show=t=>{
   rayMoments.set(p,t);
   const a=bend.getPointAtLength(t*len),b=bend.getPointAtLength(Math.min(1,t+.01)*len);
   wave.setAttribute('transform','translate('+a.x+' '+a.y+') rotate('+Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+')');
   ray.style.cssText='transform:translate('+(t*153)+'px,'+(t*69)+'px);opacity:'+Math.min(1,(1-t)*24);
   wave.style.opacity=Math.min(1,(1-t)*20);
   el.classList.toggle('arrived',t>=1);scale.value=Math.round(100*t);
   const msg=t<.12?'星熄 · 江源断':t<.84?'光在途中 · 江口仍流':t<1?'最后的光抵达镜口':'星暗 · 江口止流';
   if(label.textContent!==msg){label.textContent=msg;scale.setAttribute('aria-valuetext',msg)}
 };
 show(rayMoments.get(p)??1);
 scale.onpointerdown=()=>{playing=false};
 scale.oninput=()=>{playing=false;show(+scale.value/100)};
 scale.animateRay=()=>{
   playing=true;const start=performance.now();
   const playFrame=now=>{
     if(!playing||!el.isConnected)return;
     const t=Math.min(1,Math.max(0,(now-start)/4850));
     show(t);if(t<1)requestAnimationFrame(playFrame);
   };
   if(prefs.motion){show(0);requestAnimationFrame(playFrame)}else {show(+scale.value>=100?0:Math.min(1,(+scale.value+25)/100))}
 };
 return true
}
function snuffStar(){
 const p=step(201);p.touched=true;p.solved=true;
 draw();play('bell');$('lightTrack')?.animateRay()
}
// The reader proposed three placements. A free half-beat scale lets a player
// try the spaces between them. The rate of the animation is illustrative.
function noonMark(){
 return shop().strike??[0,11,22][(step(78).guess||2)-1]
}
function beatNames(x=noonMark()){
 const first=Math.floor(x/2)+1;
 return x%2?'第'+first+'、'+(first+1)+'响之间':'第'+first+'响'
}
function noonReceipt(){
 const x=noonMark();
 return x?'午炮落在'+beatNames(x)+'，比原答晚'+(x===1?'半':x%2?Math.floor(x/2)+'响半':x/2+'响')+(x===1?'响':'')+'。':'炮响正对第一声，和原答相同。'
}
function noonClock(){
 const interruption=!done(76)&&val(1062)==='full'&&val(63)==='math';
 const n=noonMark(),ticks=Array.from({length:12},(_,j)=>'<b style="left:'+j*100/11+'%">'+(j+1)+'</b>').join('');
 return '<section class="caseFile noonTest">'+postHeader(78,'徐君 · 校钟')+
 '<button class="salute" data-do="noonFire" aria-label="按定下的时刻发午炮">'+sceneOf(78)+'<small id="noonSound">正午十二响</small></button>'+
 '<div class="workHead"><h2>正午炮声，落在第几响？</h2><p>'+(interruption?'两面刚好排满，徐君又寄来一道校钟题。':'徐君在第一响、六七响之间、末响拿不定主意。')+'拨好刻度，试放一炮。</p></div>'+
 '<div class="caseFeet"><div class="bellRail"><div>'+ticks+'<i id="beatMarker" hidden></i></div><input type="range" aria-label="午炮对钟，第一到第十二响" id="bellSlider" min="0" max="22" value="'+n+'" step="1"></div>'+
 foot(ui('hearNoon',prefs.sound?'听十二响':'看十二响','link'),'<strong id="tickTime">'+beatNames(n)+'</strong>'+mainBtn('noonFire','放午炮'))+'</div></section>'
}
function lookAtNoon(){
 const meter=$('bellSlider');if(!meter)return false;
 const set=()=>{shop().strike=+meter.value;$('tickTime').textContent=beatNames();meter.setAttribute('aria-valuetext',beatNames());play('lift')};
 meter.oninput=set;meter.onchange=save;
 const rail=meter.parentNode.firstElementChild;
 rail.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary)return;
   const r=rail.getBoundingClientRect();meter.value=Math.round((e.clientX-r.x)/r.width*22);set();save()
 };
 return true
}
function soundNoon(){
 const marker=$('beatMarker');
 if(!marker)return;
 clearInterval(chimeTime);
 let i=0;
 const tick=()=>{
  if(!marker.isConnected||step(78).solved&&paper.querySelector('.salute.seen')){clearInterval(chimeTime);return}
  const t=$('noonSound');t.textContent='第 '+(i+1)+' 响';
  marker.style.left=i*100/11+'%';marker.hidden=false;play('chime');
  if(++i>=12)clearInterval(chimeTime)
 };
 tick();chimeTime=setInterval(tick,490)
}
function fireNoon(){
 const p=step(78),x=noonMark(),el=paper.querySelector('.salute');
 if(!el||el.classList.contains('seen'))return;
 shop().strike=x;p.guess=x===0?1:x===22?3:2;
 el.classList.add('seen');
 $('noonSound').textContent='午炮 · '+beatNames(x);$('bellSlider').disabled=true;
 clearInterval(chimeTime);paper.querySelector('.bellRail').inert=true;
 paper.querySelectorAll('button[data-do=hearNoon],button[data-do=noonFire]').forEach(x=>x.disabled=true);
 play('cannon');p.solved=true;save();clearTimeout(stageTimer);
 stageTimer=setTimeout(()=>{if(cur()===78&&!home)go('answer',false,true)},prefs.motion?900:160)
}
