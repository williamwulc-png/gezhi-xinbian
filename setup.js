'use strict';
const $=id=>document.getElementById(id), esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const paths={menu:'M3 6H21M3 12H21M3 18H21',
 brush:'M3 20Q6 20 6 16Q7 12 11 15Q13 20 3 20ZM9 14L18 3Q22 1 21 5L12 16M14 9L16 11',
 book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21M5 9Q7 8 9 9M15 9Q17 8 19 9',
 library:'M3 3H7V21H3ZM9 3H13V21H9ZM14 5L18 4L22 20L18 21ZM4 7H7M10 16H12',
 off:'M3 9H7L13 4V20L7 15H3ZM17 9L22 14M22 9L17 14',
 on:'M3 9H7L13 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19',
 help:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9C9 5 16 5 15 9Q15 11 12 12V14M12 17V17.4',
 left:'M15 5L8 12L15 19',right:'M9 5L16 12L9 19',close:'M6 6L18 18M18 6L6 18',
 eye:'M2 12Q12 -2 22 12Q12 26 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12',
 send:'M2 5H22V19H2ZM2 6L12 14L22 6M2 19L9 12M22 19L15 12',
 scan:'M3 8V4H7M17 4H21V8M21 16V20H17M7 20H3V16M7 8V16M10 8V14M14 8V16M17 8V13',
 link:'M10 8L13 5C19 -1 26 7 20 13L17 16M14 16L11 19C5 25 -2 17 4 11L7 8M8 16L16 8'};
const icon=k=>'<svg aria-hidden="true" class="icon" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));

const allLetters=[...letters,...extraLetters];
const F=id=>allLetters.find(f=>f.n===Number(id)), A=id=>archive[Number(id)-1], src=p=>sources[Number(p)-1];
const readings={}, SEQ='一二三四五六七八九十';
const key='gzxb6_2';
const books=[
 ['新任编辑','把第一批问答交给读者',[1,2,8]],
 ['何谓格致','给来稿划定范围，核对原答',[1008,26,40,42,46,48,51]],
 ['六大张来信','回应读者对本刊的建议',[62,63,64]],
 ['篇幅有限','给图说和算题安排版面',[1062,69,73,76,77,78]],
 ['下次再论','查清哪些事可以许诺',[1069,113,155,156,159,173]],
 ['前卷之答','面对新见闻，复审旧说',[1156,179,190,201,204,208,239]]
];
const route=books.flatMap(b=>b[2]),nums=route.filter(k=>k<1000);
const sides=[
 [8,1008,'迟来的答复','等张某的答稿','答稿到了，接上前问'],
 [42,208,'山林还是江溪','等地方见闻','对照何君的见闻'],
 [48,64,'冻住的那一刻','留意水银凝固','贾君追问前卷'],
 [51,73,'珍珠与象牙','留意旧方的用途','江君想照方用吗'],
 [69,1069,'严君的草园','等养蜂图说','查阅新到的图版'],
 [159,190,'画像从何而来','留意后来的画像','对照第三幅肖像'],
 [173,179,'镜背的花纹','待有人补证','胡君带来新的说法']
];
const sideFor=k=>sides.find(([a,b])=>a===k||b===k);
const idOf=k=>Number(k)%1000, vol=k=>books.findIndex(b=>b[2].includes(Number(k)));
const historic=n=>n===8?'第一年第一卷问、第三卷答':A(n).parts[0].issue;
const defaults={sound:false,larger:false,easy:false,motion:true,alerts:true};
function readStore(k,backup){try{return JSON.parse(localStorage.getItem(key+k))??backup}catch{return backup}}
let prefs={...defaults,...readStore('prefs',{})};
function initial(name='',tutorial=true){
 return {v:2,bench:{queue:2},view:'letter',part:0,pos:0,editor:name,guide:tutorial,answers:{},steps:{},issues:[],started:{},flags:{},ink:{},proof:0,lead:0,note:'',add:'',tie:0,endnote:'',cover:'青黛',receipt:'',time:0}
}
let slots=[0,1,2].map(i=>readStore('book'+i,null)).map(b=>b?.v===2?b:null);
let temporary=false,ctx,noise,lastRustle=0,noticeTime,activePen,ribbonTime,chimeTime;
let active=-1,state=initial(),home=true,setupMode=false;
const onTitle=()=>home&&!setupMode;
const lastSlot=()=>slots.reduce((best,t,i)=>t&&(!slots[best]||t.time>slots[best].time)?i:best,-1);
function persist(k,x){try{localStorage.setItem(key+k,JSON.stringify(x))}catch{temporary=true}}
function save(){
 persist('prefs',prefs);
 if(home||active<0)return;
 state.time=Date.now();slots[active]=state;persist('book'+active,state)
}
function flash(msg){const t=$('toast'),host=$('folio')?.open?$('folio'):document.body;
 if(t.parentNode!==host)host.append(t);
 clearTimeout(noticeTime);t.textContent=msg;t.classList.add('show');noticeTime=setTimeout(()=>t.classList.remove('show'),3100)}
function soundLabel(){
 const label=prefs.sound?'关闭音效':'开启音效';
 $('audio').innerHTML=icon(prefs.sound?'on':'off');$('audio').title=label;$('audio').setAttribute('aria-label',label);$('audio').setAttribute('aria-pressed',prefs.sound)
}
function play(kind){
 if(!prefs.sound)return;
 try{
 if(!ctx){
  ctx=new (window.AudioContext||window.webkitAudioContext)();
  noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
  let v=noise.getChannelData(0);for(let i=0;i<v.length;i++)v[i]=Math.random()*2-1
 }
 if(ctx.state==='suspended')ctx.resume().catch(()=>{});
 const now=ctx.currentTime;
 function hiss(t,d,f,level){
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),amp=ctx.createGain();
  src.buffer=noise;filter.type='bandpass';filter.frequency.setValueAtTime(f,t);filter.frequency.exponentialRampToValueAtTime(.53*f,t+d);filter.Q.value=.95;
  amp.gain.setValueAtTime(.0001,t);amp.gain.exponentialRampToValueAtTime(level,t+d*.2);amp.gain.exponentialRampToValueAtTime(.0001,t+d);
  src.connect(filter).connect(amp).connect(ctx.destination);src.start(t,Math.random()*.4,d);
 }
 function note(freq,offset,life,gain,end=freq){
   const voice=ctx.createOscillator(),amp=ctx.createGain(),t=now+offset;
   voice.frequency.setValueAtTime(freq,t);voice.frequency.exponentialRampToValueAtTime(end,t+life);
   amp.gain.setValueAtTime(.0001,t);amp.gain.exponentialRampToValueAtTime(gain,t+.005);amp.gain.exponentialRampToValueAtTime(.0001,t+life);
   voice.connect(amp).connect(ctx.destination);voice.start(t);voice.stop(t+life+.02)
 }
 if(kind==='chime'){note(512,0,.62,.065);note(1025,0,.32,.021)}
 else if(kind==='cannon'){hiss(now,.34,170,.21);note(104,0,.34,.14,44);hiss(now+.12,.35,360,.10)}
 else if(kind==='bell'){note(660,0,1,.043);note(987.7,.32,1.24,.036);note(1320,.68,.99,.016)}
 else if(kind==='knock'){note(1340,0,.68,.04);note(2172,0,.29,.016);hiss(now,.035,2500,.046)}
 else if(kind==='breakGlass'){hiss(now,.29,4600,.16);for(let j=0;j<7;j++)note(1830+Math.random()*1312,j*.029,.32,.018)}
 else if(kind==='lift'){hiss(now,.1,1160,.075);note(186,0,.067,.061,127)}
 else if(kind==='board'){note(245,0,.095,.11,95);note(183,.08,.11,.089,89);hiss(now,.15,1100,.088)}
 else if(kind==='stitch'){hiss(now,.18,2100,.063);note(286,.06,.19,.042,331)}
 else if(kind==='write'){if(now-lastRustle<.045)return;lastRustle=now;hiss(now,.092,1800+Math.random()*1000,.036)}
 else if(kind==='stamp'){
 let o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(144,now);o.frequency.exponentialRampToValueAtTime(56,now+.12);g.gain.setValueAtTime(.17,now);g.gain.exponentialRampToValueAtTime(.0001,now+.16);o.connect(g).connect(ctx.destination);o.start();o.stop(now+.17);hiss(now,.1,610,.35)
 }else{hiss(now,.19,2600,.11);hiss(now+.081,.32,1140,.18);hiss(now+.16,.13,3500,.04)}
 }catch{prefs.sound=false;soundLabel();flash('当前浏览器无法播放音效')}
}
$('audio').onclick=()=>{prefs.sound=!prefs.sound;soundLabel();play('turn');save()};

const ui=(id,label,cls='link',data='',extra='')=>'<button class="'+cls+'" data-do="'+id+'" '+(data!==''?'data-v="'+esc(data)+'"':'')+' '+extra+'>'+label+'</button>';
const mainBtn=(id,s,v='',extra='')=>ui(id,s,'primary',v,extra);
const link=(id,s,v='',extra='')=>ui(id,s,'link',v,extra);
const art=id=>'<img class="illustration" src="art/'+id+'.svg" alt="" draggable="false">';
const imgPage=(p,alt='原刊书影')=>'<img src="'+pageUrl(p)+'" alt="'+alt+'" loading="lazy">';

const pageUrl=p=>window.embeddedPage?window.embeddedPage(p):'pages/'+p+'.jpg';
const paper=$('paper');
const goBack=(s='返回')=>link('back',icon('left')+s);
const head=(left,right)=>'<div class="line">'+left+(right||'')+'</div>';
const foot=(left,right)=>'<footer>'+(left||'<span></span>')+right+'</footer>';
const small=x=>'<p class="hint">'+x+'</p>';
const mark=x=>'<span class="seal">'+x+'</span>';
const primaryLink=(s,act,v='')=>mainBtn(act,s+icon('right'),v);
const cite=(n,what='查原刊')=>link('record',icon('scan')+what,n);
const who=n=>'<span class="by">'+F(n).who+'　·　第'+n+'则</span>';

// Work at the desk ends with the reply from Guangdong. Keep the old printed order and honour saves between the last two items.
function deskOrder(part,answers,queue=state.bench?.queue){
 // Older saves saw the clock after imposition. Keep their position stable.
 if(part===3&&queue===2)return [1062,78,76,69,73,77];
 if(part===3&&queue===1)return [1062,69,73,78,76,77];
 const order=books[part][2];
 return part===5&&!(answers[208]&&!answers[239])?[...order.slice(0,-2),239,208]:order
}
const cur=()=>deskOrder(state.part,state.answers)[state.pos], N=()=>idOf(cur()), done=k=>!!state.answers[k], val=k=>state.answers[k]?.id||'',step=(k=cur())=>state.steps[k]??(state.steps[k]={}),responded=()=>nums.filter(n=>done(n)).length;
const chapter=()=>books[state.part], issueTitle=i=>'第'+SEQ[i]+'期', candidate=k=>chapter()[2].includes(k);
const lettersOf=i=>books[i][2].filter(n=>n<1000);
const waiting=()=>sides.filter(([a,b])=>state.started[a]&&!done(b));
const storiesDone=()=>sides.filter(([,b])=>done(b)).length;
const subNo=k=>sides.findIndex(s=>s[0]===k||s[1]===k);
const pair=(a,b)=>prefs.easy?b:a;
const txt=(n,what)=>readings[n][what+(prefs.easy?'t':'')];
const trans=()=>link('lang',prefs.easy?'原刊文字':'白话对译');
const source=(p,name='书影')=>link('scan',icon('scan')+name,p);
const cap=(who,what,t)=>'<div class="miniTag">'+mark(who)+'<span>'+what+'</span></div><p class="passage">'+t+'</p>';
const quote=(n,what='a')=>txt(n,what);
const ticket=(id,label,detail,v='',style='')=>ui(id,'<span><b>'+label+'</b>'+(detail?'<small>'+detail+'</small>':'')+'</span>'+icon('right'),'option '+style,v);
const cover=(sub='互相問答',name='格致新編')=>'<span class="bindingbook"><span class="stitches"></span><span class="nameband">'+name+'</span><span class="firstcap">'+sub+'</span></span>';
const chapterLabel=()=>state.view==='end'?'合订成册':['errata','supplement','sew','closing'].includes(state.view)?'终章 · 合订成册':issueTitle(state.part)+' · '+chapter()[0];
const related={2:[1],8:[1,8],62:[162,163,164,165,166,167,168],69:[197,198,199,200,201,202,203,204,205,206,207,208,209],156:[174,175,176,177,178],159:[213,214],179:[182],190:[213,214,215]};
const pagesFor=n=>[...new Set([readings[n]?.qp,readings[n]?.ap,...A(n).parts.flatMap(x=>x.pdfPages),...(related[n]||F(n)?.more||[])].filter(Boolean))];
const capture=(key,pair)=>String(pair).replace(/</g,'&lt;');
const prompts={1:'黑猫与火星',42:'山里有软木吗',208:'江溪边的树',46:'十万人的账',173:'铜镜透花',179:'镜背的划痕',69:'草园养蜂',78:'正午校钟',26:'辞谢《恩爱篇》',48:'寒暑表怕冻吗',64:'水银冻住时',159:'李氏画像',190:'徐雪村像',40:'算题要详解吗',63:'六张劝编信',76:'车速之争',156:'制玻璃的图',201:'星光迟到',51:'旧珍珠复白',73:'象牙开裂',62:'煤井之下',113:'一圆换几卷',2:'冻裂的水缸',204:'玻璃茄',8:'自来火',77:'三道退稿题',239:'船头裹橡胶',155:'水能喝吗'};
F(201).who='来处待考';
