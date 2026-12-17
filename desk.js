'use strict';
const heading=(s,k='')=>'<h2>'+s+'</h2>'+(k?'<p class="lede">'+k+'</p>':'');
function titleScreen(){
 const l=lastSlot(), recent=slots[l];
 return '<div class="frontispiece"><div class="overline">上 海　 ·　 晚 清 来 信</div><h1>格致新编'+mark('六<br>期')+'</h1>'+
 '<img class="bund" src="art/bund.svg" alt="江岸的船与楼阁，示意图">'+
 '<p class="strap">编一栏问答，听一代人的疑问</p>'+
 '<div class="launch">'+(recent?mainBtn('load',recent.view==='end'?'重读合订本':'继续办刊',l):mainBtn('new','接印上任'))+
 (recent?'<span class="last">'+esc(recent.editor||'未署名')+'　·　'+progressOf(recent)+'</span>':'')+'</div>'+
 '<div class="homeNav">'+(recent?link('new','新开一局'):'')+link('slots','存档')+link('library','原刊库')+link('settings','设置')+link('about','关于')+'</div></div>'
}
const progressOf=b=>b.view==='end'?'六期已合订':b.issues.length===6?'合订中':issueTitle(b.part)+'　'+books[b.part][0];
function hire(){
 return head(link('home',icon('left')+'主页'),'<span>上海　·　格致书院</span>')+
 '<div class="appointment">'+mark('交接')+heading('问答一栏，今托付于君')+
 '<p>各处来函，有人问天上的星，也有人问自家的猫。请君审其来意，择要刊登。六期印毕，合订成书。</p></div>'+
 small('据《格致汇编》28 则史料试编。交接场景和六次付印为游戏安排。')+
 '<label class="field">编辑署名<input id="editor" placeholder="留空亦可" maxlength="14" value="'+esc(state.editor)+'"></label>'+pickText('editor')+
 foot('<label class="tick"><input id="teach" type="checkbox" '+(state.guide?'checked':'')+'> 随案教学</label>',mainBtn('begin','开第一封信'+icon('right')))
}
function intent(){
 const k=cur(),guide=state.guide;
 if(state.view==='letter')return guide&&k===1?'读信，试着抚摸猫背':tasks[k][0];
 if(state.view==='activity')return k===46?'拨算盘，核对总额':k===78?'选出校钟的一响':k===76?'试排两种篇幅':k===208?'对读山林与江溪':'核对手边材料';
 return ({ink:'按住字帖，向右运笔',answer:k===1?'收下第一份答稿':'决定这份稿件的去处',layout:'选头篇，排目录',proof:'逐页看清样',press:'核定后盖印',printed:state.part===5?'整理六期，准备合订':'收好刊物，开下一期',errata:'核定校记和未决事项',supplement:'择一份材料补遗',closing:'定封色，署名题记',sew:'沿书脊落针装订',end:'翻阅自己的合订本'})[state.view]||''
}
function journal(){
 const k=cur(),v=state.view;
 const act=waiting().sort((a,b)=>(b[1]===k)-(a[1]===k));
 let compact=state.issues.length===6&&v!=='printed';
 $('goal').innerHTML='<span>'+chapterLabel()+'</span>'+icon('right');
 $('pins').innerHTML=ui('mission','<small>'+mark('主')+'　'+(compact?'终章':chapter()[0])+'</small><b>'+intent()+'</b><span class="strokes">'+(compact?state.issues:chapter()[2]).map((s,i)=>'<i class="'+(compact||i<state.pos?'ok':i===state.pos?'now':'')+'"></i>').join('')+'</span>','pinMain')+
 '<div class="pinList">'+act.map(([a,b,title,w,go])=>ui('trace','<b>'+(b===k?'◆ ':'◇ ')+title+'</b><small>'+(b===k?go:w)+'</small>','pin '+(k===b?'lit':''),a)).join('')+'</div>'+
 (state.receipt?'<div class="receipt">'+esc(state.receipt)+'</div>':'');
 $('waiting').textContent=act.length?'待查 '+act.length:'';
 $('pressName').textContent=state.issues.length?'已印 '+state.issues.length+' 期':'本期校样';
 $('count').textContent=state.view==='end'?'全':'';
 $('catalog').innerHTML=icon('library')+' 来信图鉴　'+responded()+'/28';
 $('gauge').innerHTML=books.map((_,i)=>'<i class="'+(i<state.issues.length?'filled':'')+'"></i>').join('');
 $('book').querySelector('.firstcap').textContent=compact?'合訂本':issueTitle(state.part);
}
function alertSide(a,mode){
 const el=$('ribbon'),s=sideFor(a);
 if(!prefs.alerts||!s||home)return;
 clearTimeout(ribbonTime);el.dataset.v=s[0];
 el.innerHTML=mark(mode==='start'?'新':'续')+'<span><small>支线'+(mode==='start'?'开启':'有新进展')+' · '+s[2]+'</small><b>'+(mode==='start'?s[3]:s[4])+'</b></span>'+icon('right');
 el.hidden=false;el.classList.remove('slide');void el.offsetWidth;el.classList.add('slide');play('stamp');
 ribbonTime=setTimeout(()=>el.hidden=true,4250)
}
function question(){
 const k=cur(),n=N(),f=F(n),r=readings[n],base=k<1000,task=tasks[k];
 const prefix=base?f.who+'　·　第'+n+'则':({1008:'答稿　·　第一年第三卷',1062:'附图　·　第一年第九卷',1069:'附图　·　第一年第十、十一卷',1156:'查刊　·　第二年第七卷'})[k];
 const intro=k===1&&state.guide?'初上任　·　读信':base?'第'+(lettersOf(state.part).indexOf(k)+1)+' 封 / '+lettersOf(state.part).length:'待办回访';
 const line=base?txt(n,'q'):k===1156?txt(155,'a'):txt(n,k===1008?'q':'a');
 const smallprint=base?((n===8?'第一年第一卷':historic(n))+' · '+r.kind):(k===1156?'旧稿 · 验水答复':k===1008?'回看创刊卷的提问':'前答节录');
 const note=k===1&&!state.guide?'这封来信同时写了眼睛、耳朵和手指的感受。':k===2&&state.guide?'本封由你独立处理。若想回看原件，点右上角的「书影」。':task[1];
 const pic=k===1?'<button id="kitten" aria-label="抚摸猫背">'+art('cat')+'<i>✦</i><i>✧</i><i>✶</i></button>':art(f.art);
 return head('<span>'+mark(base?'函':'续')+'　'+intro+'</span>',trans()+locate(k===1156?155:n,base||k===1008?'q':'a'))+
 '<div class="letter">'+heading(titleOf(k))+'<div class="by">'+prefix+'</div><div class="question">'+pic+'<p>'+line+'</p></div>'+
 '<div class="ascribed">'+smallprint+(prefs.easy?' · 白话':'')+'</div></div>'+
 '<p class="advice" id="tip">'+note+'</p>'+foot(k===1?link('lesson','案头说明'):state.pos?link('undo',icon('left')+'重办上一件'):link('mission','办刊簿'),primaryLink(task[2],'turn'))
}
const specials=[46,63,64,76,78,73,179,190,208,173,201,204,239,155,156,159,62,69,113,77,1062,1069,1156];
const figures=[173,201,204,239];
const activityKeys={62:[162,163],69:[197,198],1062:[162,165],1069:[199,204],1156:[176,178],159:[213,214],190:[213,214,215]};
const captions={162:'钻地觅煤',163:'探煤钻具',165:'井下采煤',197:'旧文上页',198:'旧文下页',199:'《西国养蜂法》',204:'养蜂法续',176:'炉边吹瓶',178:'轮磨玻璃',213:'李中堂像',214:'李壬叔像',215:'徐雪村像'};
function plateRow(ids){
 return '<div class="viewplates">'+ids.map(i=>ui('scan',imgPage(i,captions[i])+'<span>'+captions[i]+' '+icon('scan')+'</span>','printImage',i)).join('')+'</div>'
}
function locate(n,part,label='书影'){return link('locateText',icon('scan')+label,n+'-'+part)}
const comparisons=[64,73,156,179,208];
const experiments={
 173:'镜背的纹样与墙上的亮纹相似。画面只复现来信的观察，制镜原理仍待考。',
 201:'源头停了，先前流出的水还会到达江口。原答就借此解释星光。',
 204:'读者写的是折去一点尖头，整颗玻璃就碎了。这个现象值得放在标题里吗？',
 239:'原刊担心裹得太厚会碍船行。刚才看到的是示意，不能据此测出阻力。'
};
function juxtapose(n,what,reader=false){
 const r=readings[n],page=r[what+'p'];
 let body=txt(n,what),keys={42:/想|推想|猜测|猜/,208:/江溪之間|江溪之间|江河溪流之间|溪流边|江溪边/,48:/過冷則縮|遇冷.*?缩/,64:/既凍後|冻住后|凝固后/,51:/向未試過|没有试过|没试过/,73:/無法能治之|没有办法|无法/,173:/若將|如果/,179:/前卷之答|上一卷|前一卷/,155:/下次再論|下次再谈/,156:/已經備好|已经备好|已经准备/};
 if(keys[n])body=body.replace(keys[n],s=>'<em class="annotated">'+s+'</em>');
 const tag=n+'-'+what,marked=step().excerpt===tag;
 return '<div class="comparisonItem"><div class="line"><b>'+prompts[n]+' · '+(what==='q'?'问':'答')+'</b>'+locate(n,what,'第'+n+'则')+'</div>'+(comparisons.includes(cur())?ui('underline',body,'examine '+(marked?'marked':''),tag,'aria-pressed="'+marked+'"'):'<p>'+body+'</p>')+'</div>'
}
function chime(){
 clearInterval(chimeTime);
 let i=0;
 if(!prefs.sound){prefs.sound=true;soundLabel();save()}
 play('turn');
 const tick=()=>{
  if(!$('beat')){clearInterval(chimeTime);return}
  $('beat').textContent='第 '+(++i)+' 响';
  document.querySelector('.dial b').style.transform='rotate('+i*30+'deg)';
  if(ctx&&prefs.sound){
   const b=ctx.createOscillator(),a=ctx.createGain(),t=ctx.currentTime;b.frequency.value=512;b.connect(a);a.connect(ctx.destination);
   a.gain.setValueAtTime(.08,t);a.gain.exponentialRampToValueAtTime(.001,t+.55);b.start(t);b.stop(t+.6)
  }
  if(i===12)clearInterval(chimeTime)
 };
 tick();chimeTime=setInterval(tick,490)
}
function activity(){
 const k=cur(),n=N(),c=step(),r=readings[n];
 const concise=prompt=>head(link('back',icon('left')+'来信'),comparisons.includes(k)?trans():link('record','查原刊',n))+'<h2>'+prompt+'</h2>';
 const body=()=>{switch(k){
  case 46:return '<div class="account">'+art('abacus')+'<p>十万人入会，当年若有 1,521 人身故，每户给银 1,000 两。</p></div>'+
  '<div class="ledger">'+['1,521 × 1,000','再除以 100,000'].map((x,i)=>'<p>'+x+'<b>'+((c.calc||0)>i?(i?'每人 '+(1521*1000/100000).toFixed(2)+' 两':(1521*1000).toLocaleString('en-US')+' 两'):'？')+'</b></p>').join('')+'</div>'+
  (c.calc===2?small('折合十五两二钱一分。翻到答稿，留意原刊写的是多少。'):small('拨动算盘复核。金额只按来信所举算例平摊。'));
  case 78:return '<div class="bellface"><div class="dial">'+Array.from({length:12},(_,i)=>'<i style="--r:'+i*30+'deg"></i>').join('')+'<b></b></div><div><p id="beat">午正</p>'+link('chime','听十二响')+'</div></div>'+small('哪一响和炮声对准？听钟会开启音效，也可以直接选。')+'<div class="bells">'+['第一响','六七之间','最后一响'].map((x,i)=>ui('guess',x,c.guess===i+1?'picked':'',i+1)).join('')+'</div>';
  case 63:return '<div class="reference">'+small('第二期 · 同一署名，身份未另作考证')+'<b>你的决定　'+state.answers[40].label+'</b><p>'+state.answers[40].summary+'</p>'+link('leaf','翻看第二期',40)+'</div>'+
  small('来书末尾还送了一副对联。读完回函，想一想下一期如何分配版面。');
  case 76:return '<div class="trays">'+['摘要','直行长解'].map((t,i)=>ui('tryset','<b>'+t+'</b><span class="typeSample">'+(i?'令馬車所行之路為四倍天之里數則全里數為五十六加四倍天':'車速之比一與三又二分之一')+'</span>','tray '+(c.long===!!i?'picked':''),i)).join('')+'</div>'+small(c.long===undefined?'点选一种排法，看版面如何变化。此处为排字示意。':c.long?(val(1062)==='full'?'长解需要整页。矿井图已占了这页，须将一篇改期。':'本期整页可用，长解放得下。'):'摘要只需一栏，能给更多来信留下位置。');
  case 77:case 113:return juxtapose(26,'a')+small('你当时决定「'+state.answers[26].label+'」。'+(k===77?'这回是算学题，符合范围就一定合用吗？':'刊物屡次为订户垫付邮资，是否值得破一次例？'));
  case 155:return '<div class="oldsheet">'+art('water')+'<p>此页有两封上海来函。请先读验水一问，再看“下次”是否具体。</p>'+source(71,'查两则原件')+'</div>'+small('只考察晚清刊物如何答复，不以旧闻检验今日饮水。');
  case 156:return juxtapose(155,'a')+juxtapose(156,'a')+small('两件事都说下次，有哪一件已备好图文？');
  case 64:return juxtapose(48,'a')+juxtapose(64,'q');
  case 73:return juxtapose(51,'a')+juxtapose(73,'a');
  case 179:return juxtapose(173,'a')+juxtapose(179,'a');
  case 208:return juxtapose(42,'a')+juxtapose(208,'q');
  default:if(figures.includes(k))return window.curio(k)+'<p id="finding" class="insight">'+(c.touched?experiments[k]:'点一下图中的物件，重现来信里说到的现象。')+'</p>';
   return plateRow(activityKeys[k])+small(({62:'两页旧图都与钻探有关。读者要看的井下情景还没有画出来。',69:'旧文只提养蜂获利。点书影，读严君来信之前的刊物。',1062:'右边才是开采。点图可以近看矿井和工人。',1069:'这两篇承接前文，但未能证明专为严君而写。',1156:'下卷有两张制玻璃图。暂未在该卷找到专门续答验水的文章。',159:'两幅像都由照片转画石上。点图比较笔触。',190:'徐像先刻钢版，后转石印。原刊以两幅李氏像作比。'})[k])
 }};
 const action= k===46&&c.calc!==2?mainBtn('calc',c.calc?'再拨一次，算分摊':'拨算盘，算总额'):k===78&&!c.guess?'<span>点选一响</span>':primaryLink(k===208?'处理这封长信':k>1000?'安排版面':k===78?'揭晓原答':'审阅答稿','answer');
 return concise(tasks[k][0])+body()+(comparisons.includes(k)?'<div class="margins">'+(c.excerpt?'已批第'+parseInt(c.excerpt)+'则。再点可撤回。':'点任一段，给本期留一条眉批。')+'</div>':'')+foot(k===64?link('record','另看裂缸一问',2):k===179?link('scan','读后人评论',182):k===190?link('record','回看上期',159):'<span></span>',action)
}

function reply(){
 const k=cur(),n=N(),r=readings[n],hold=k===8,skip=k>1000&&k!==1008;
 let c=contextFor(k);
 const caption=hold?'本卷尚无答稿':skip?'编务 · 图文核对':prefs.easy?'白话对译':'原刊答语节录';
 const raw=hold?'张某的问句见第一年第一卷。现在可以先刊问句，也可以等答稿齐备。':skip?'':txt(n,'a');
 if(k===46)c='复算为每人 15.21 两。不能据此断定差错由谁造成。';
 if(k===78)c='你选择了'+['','第一响','六七之间','最后一响'][step().guess]+'。原刊取第一响。';
 if(k===1&&state.guide)c='选一种处理办法。收稿后自动存档，下一封信会送到案上。';
 if(k===208&&step().scope)c='《恩爱篇》你选了“'+state.answers[26].label+'”，订阅来信选了“'+state.answers[113].label+'”。';
 const scope=k===208&&!step().scope;
 return head(link('rback',icon('left')+'回看'),(hold||skip?'':trans())+locate(n,hold?'q':'a'))+
 '<div class="replyTitle"><h2>'+(scope?'两地的树是同一种吗？':k===208?'一信数问，刊哪几件？':prompts[n])+'</h2>'+(!skip&&!hold?link('ink',icon('brush')+'誊写'):'')+'</div>'+
 '<div class="folioCaption">'+caption+'</div>'+
 (k===208&&step().scope?'<p>何君一函五问，历史刊本登了后三问。除软木，还涉及电报和性善性恶。</p>':raw?'<div class="answerText">'+raw+'</div>':'')+
 (c?'<div class="advice">'+c+'</div>':'')+
 (scope?foot(link('scan','查何君原函',95),mainBtn('scope','再看其余两问')):'<div class="opts">'+choices(k).map(o=>ticket('vote',o.label,optionHint(k,o),o.id,choices(k).length===1?'single':'')).join('')+'</div>')
}
function optionHint(k,o){
 if(o.private)return k===42?'新材料到馆时会调回':'本期不刊，保留在案卷中';
 if(k===76||k===8||k===42&&o.id==='care'||k===62||k===63&&o.id==='math')return o.summary;
 if(k===208)return o.id==='list'?'附列电报、性善性恶两问':o.id==='scope'?'注明论性一问未获详答':'另两问只在原刊库可见';
 return o.rewrite?o.summary:o.paired?'连同前稿排印':o.plate?'附原刊图版':o.long?'增加一篇详解':''
}
function handwriting(){
 const n=N();
 return head(link('answer',icon('left')+'答稿'),source(readings[n].ap))+
 heading('誊一段原答')+small('按住向右慢划，抬手可续写。也可点「一笔誊完」。')+
 '<div class="inktitle"><span>'+mark('墨')+'　原刊节录</span>'+link('fill','一笔誊完')+'</div><div id="inkpad" role="button" tabindex="0" aria-label="誊写原答"><div id="inkmarks"></div><img id="inkpen" alt="" draggable="false" src="art/brush.svg"></div>'+foot(link('settings','调整笔速'),mainBtn('answer','回去定稿'))
}
function fillInk(){
 let n=N(),c=state.ink[n]??={ink:0},txt=readings[n].a;
 const m=$('inkmarks');
 m.innerHTML=Array.from(txt).map(x=>'<span>'+esc(x)+'</span>').join('');
 const pad=$('inkpad'),p=$('inkpen'),b=paper.querySelector('[data-do=fill]');
 function draw(d=0){
  let start=c.ink;c.ink=Math.min(c.ink+d,txt.length);
  [...m.children].forEach((el,i)=>{el.classList.toggle('inked',i<c.ink);if(d&&i>=start&&i<c.ink)el.classList.add('wet')});
  b.textContent=c.ink===txt.length?'已誊毕　✓':'一笔誊完';b.disabled=c.ink===txt.length;
  p.hidden=b.disabled;
  if(d){play('write');save()}
 }
 draw();
 activePen=pens.attach(pad,p,()=>c.ink<txt.length,draw);
 b.onclick=e=>{e.stopPropagation();draw(txt.length)}
}
const samples={editor:['沪上散人','江南读者','书院小编'],note:['存此一问，俟后考。','诸说并存，以待来函。','图文互证，便于查考。'],endnote:['愿读者各以所见相告。','六期问答，存疑亦存真。','一人发问，众人求解。']};
function pickText(id){
 return '<div class="samples">'+link('preset',id==='editor'?'点选笔名':'选用短句',id)+link('cleartext','清空',id)+'</div>'
}
