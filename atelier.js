'use strict';
let transient='',stageTimer=0,lecture=0;
const clearStudio=()=>{transient='';clearTimeout(stageTimer);lecture=0};
const qSide=(n,phrase)=>readings[n].a.includes(phrase)?'a':'q';
function sceneOf(k){return k===204&&val(204)==='intact'?glassPicture(true):k===179&&!home&&shop().mirror?inkMirror():window.storyArt[idOf(k)]||art(F(idOf(k)).art)}
function landing(){
 const l=lastSlot(),t=slots[l];
 return '<section class="panorama"><div class="daybreak"></div><img class="port" alt="上海江面与轮船，今绘" src="art/bund.svg"><div class="tide"></div>'+(typeof window.embeddedPage==='function'?'':'<a href="./index.html" class="returnExhibit" aria-label="回晚清来信展厅"><span aria-hidden="true">‹</span> 晚清来信</a>')+'<div class="titleSeal">上 海　 ·　 格 致 书 院</div><h1>格致新编'+mark('晚清<br>来信')+'</h1><div class="tagline">一封信，隔了几卷，才等来另一封。</div></section>'+
 '<div class="dock">'+(t?mainBtn('load',t.view==='end'?'翻开合订本':'继续办刊',l):mainBtn('new','接印上任'))+
 (t?'<p>'+esc(t.editor||'未署名')+' · '+progressOf(t)+'</p>':'')+
 '<div class="portNav">'+(t?link('new','新开一局'):'')+link('slots','存档')+link('library','原刊库')+link('settings','设置')+link('about','关于')+'</div></div>'
}
function takeOffice(){
 return head(link('home','‹ 主界面'),mark('交印')+'格致书院')+
 '<div class="contract"><img src="art/stamp.svg" alt="">'+heading('六期之后，交一部合订本')+
 '<p>问答栏交给你了。有些信，问在这一卷，答在另一卷。碰上收不齐全套的读者，也得让他读懂前因后果。</p></div>'+
 '<div class="terms">据《格致汇编》28 则原刊节录。分期、插画、选寄与编务今拟，旧说勿作今日操作依据。'+link('about','详见刊例')+'</div>'+
 '<label class="field">接任人<input id="editor" maxlength="14" placeholder="可不署名" value="'+esc(state.editor)+'"></label>'+pickText('editor')+
 foot('<label class="tick"><input id="teach" type="checkbox" '+(state.guide?'checked':'')+'> 新手带教</label>',mainBtn('begin','拆开第一封信'))
}
function earlierRun(){
 if(!Number.isInteger(state.copyOf))return null;
 const same=(s,i)=>i!==active&&s?.view==='end'&&s.issues?.length===6&&
   (state.copyKey==null?i===state.copyOf:state.copyKey===editionKey(s));
 return same(slots[state.copyOf],state.copyOf)?slots[state.copyOf]:slots.find(same)||null
}
function labelEarlier(k){
 const prev=earlierRun()?.answers?.[k];
 if(!prev)return '';
 if(k===155)return (prev.id==='promise'?'预告验水':'验水未定')+' · '+(earlierRun().answers[156].id==='promise'?'预告两图':'图未定');
 if(k===78)return '校钟'+beatNames(earlierRun().bench?.strike??0);
 if(k===76)return {short:'车速简答',long:'推迟矿图',move:'推迟校钟'}[prev.id];
 if(k===190)return {both:'留玻璃两图',grind:'撤吹瓶图',bottle:'撤磨片图'}[earlierRun().answers[1156].id]||prev.label;
 return prev.label
}
function labelPriorChoice(k){
 const id=earlierRun()?.answers[k]?.id;
 if(!id)return;
 for(const button of paper.querySelectorAll('[data-do]')){
  const action=button.dataset.do,v=button.dataset.v;
  let entry;
  if(action==='previewVote')entry=choices(k)[+v-1]?.id;
  if(action==='artFile'||action==='mineSet')entry=v;
  if(action==='placeNote')entry=choices(k)[+v-1]?.id;
  if(action==='touchGlass')entry=+v===1?'intact':'shard';
  if(action==='indexClip')entry=rubrics[v-1]?.[11];
  if(entry===id){
    button.classList.add('priorPick');
    button.setAttribute('aria-label',button.textContent+'，旧版所选')
  }
 }
}
function pressAgenda(k){
 if(k===1062)return val(62)==='promise'&&val(63)==='math'?'两面余版 · 两处有约':val(62)==='promise'?'广州等着矿图':'试排井下图';
 if(k===76)return '两面余版 · 定下三稿';
 if(k===69)return '为镇江严君查养蜂法';
 if(k===73)return '重看珍珠旧方';
 if(k===77)return '退稿理由登不登';
 if(!done(76)){
  if(val(1062)==='later')return val(63)==='math'?'矿图在外 · 长解有约':'矿图在外 · 算稿待排';
  return val(63)==='math'?'暂排 · 矿图与长解':'矿图占一面 · 尚可换版'
 }
 if(val(76)==='move')return '校钟改期 · 第五期刊';
 if(val(1062)==='later'||val(76)==='long')return '矿图改期 · 第五期刊';
 return '井下图入版 · 车速摘登'
}
function currentAgenda(k,i,work,fold){
 if(fold)return state.view==='end'?'合订成书':'合订全书';
 if(!work)return ({layout:'定下卷首',proof:i===4?'增配第三册':'配书 · 四册寄震泽',press:i?'题编者按':'用印',printed:'收好本期'})[state.view];
 if(i===3)return pressAgenda(k);
 if(k===64)return '追查水银冻后的答复';
 if(k===46&&val(40)==='long')return '详解版 · 田题与算账';
 if(k===113)return '收一圆，只寄四卷';
 if(k===155||k===156)return '同页两问 · 定下预告';
 if(k===190)return '印画像，重排图版';
 return bounties[i][1]
}
function journalArt(){
 const k=cur(),a=chapter(),i=state.part,fold=state.issues.length===6,work=!!k&&['letter','activity','answer','ink'].includes(state.view),pending=waiting().filter(s=>done(s[0]));
 const masked=false;
 const goal=currentAgenda(k,i,work,fold);
 const previous=work?labelEarlier(k):'';
 $('goal').classList.toggle('priorFlag',!!previous);
 $('goal').innerHTML='<span>'+(previous?'旧版 · '+esc(previous):chapterLabel())+'</span>'+icon('right');
 $('pins').innerHTML=ui('mission','<span>主线　'+(fold?'终章':issueTitle(i))+'</span><strong>'+goal+'</strong><i class="progress">'+deskOrder(i,state.answers).map((n,j)=>'<em class="'+(done(n)?'ok':n===k?'here':'')+'"></em>').join('')+'</i>','nowTask')+
 '<div class="linesTitle">'+ui('atlas',icon('link')+' 合线 '+storiesDone()+'/7'+(pending.length?' · 待 '+pending.length:''),'allRoutes')+'</div>'+
 '<div class="knots">'+pending.map(([x,y,t])=>masked?'':ui('trace',asIcon(x)+'<span>'+(x===42&&k!==208?'福州来信':t)+'<small>'+(k===y?'刚到　·　'+trails[x][1]:shortVol(x)+' · '+(suspense[x]||trails[x][1]))+'</small></span>','threadPin '+(k===y?'returning':''),x)).join('')+
 (!pending.length?'<p class="noThreads">'+(storiesDone()===7?'七条线已合拢':!i?'张某的问答尚未凑齐':'再有续信，系在此处')+'</p>':'')+'</div>';
 $('waiting').textContent=pending.length?'待查 '+pending.length:'';
 $('pressName').textContent=fold?'合订本':state.issues.length?'已印 '+state.issues.length+' 期':'本期样张';
 $('catalog').innerHTML=icon('library')+' 图鉴 '+responded()+'/28';
 $('gauge').innerHTML=books.map((_,i)=>'<i class="'+(i<state.issues.length?'filled':'')+'"></i>').join('');
 $('book').querySelector('.firstcap').textContent=fold?'合訂本':issueTitle(i);
 let port=$('fieldnotes');
 if(!port){port=document.createElement('div');port.id='fieldnotes';$('outbox').prepend(port)}
 let prior=state.issues.at(state.view==='printed'?-2:-1)?.pages[0],prev=sideFor(k),isReturn=prev&&prev[1]===k;
 port.innerHTML=masked?'':work?archiveSliver(k,k===2||k===42||k===179||k===48?'a':undefined)+(isReturn&&k!==1008&&k!==73?ui('trace',asIcon(prev[0])+'<span>前件 · '+prompts[prev[0]]+'<small>'+state.answers[prev[0]].label+'</small></span>','oldClue',prev[0]):''):prior?'<div class="oldCopy">'+asIcon(prior.n)+'<span>上次卷首</span>'+esc(prior.title)+'</div>':'';
}
function archiveSliver(k,force){
 const n=idOf(k),answer=['ink','answer'].includes(state.view)||k>1000&&k!==1008,side=force||(k===8?'q':answer||k===1008?'a':'q');
 const r=readings[n],p=r[side+'p'],box=aimAt(n,side,k),x=box[0]+box[2]/2,y=Math.min(90,box[1]+Math.min(box[3]*.35,9));
 const z=state.view==='proof'?(innerWidth<600?2.5:1.65):4;
 let bg='<span class="cutout"><img src="'+pageUrl(p)+'" alt="" style="width:'+z*100+'%;left:calc(50% - '+x*z+'%);top:50%;transform:translateY(-'+y+'%)"><i style="width:'+box[2]*z+'%"></i></span>';
 return ui('locateText','<span class="fromLibrary">格致彙編　'+icon('scan')+'</span>'+bg+'<span>'+historic(n).replace('第一年','初年')+' · 第'+n+'则</span>','strip',n+'-'+side)
}
function testimony(k){
 const n=idOf(k),t=cases[k],side=qSide(n,t[7]),r=readings[n],type=k>1000?'查卷':side==='a'?'答':'问';
 if(k===64)return '<div class="coldLines">'+
   ui('locateText','<small>第48则 · 前答 '+icon('scan')+'</small>'+pair('水銀過冷則縮','水银遇冷就收缩'),'coldSnippet','48-a')+
   ui('locateText','<small>第64则 · 追问 '+icon('scan')+'</small>'+pair('水銀既凍後，或縮或漲','冻住以后，缩还是胀？'),'coldSnippet','64-q')+'</div>';
 if(k===1008)return '<div class="pieces stitched">'+ui('locateText','首卷 · '+pair('是何機器','哪种机器'),'snippet','8-q')+'<i>⟷</i>'+ui('locateText','三卷 · '+pair('大半以機器為之','大半用机器'),'snippet','8-a')+'</div>';
 return '<div class="sourceBar">'+ui('locateText',mark(prefs.easy?'译':type)+ '<span>'+(prefs.easy?shortQuote(r[side+'t'],t[7]):t[7])+'</span>'+icon('scan'),'trueQuote',n+'-'+side)+'</div>'
}
function shortQuote(str,orig){
 const simple={1:'看到的细小亮点是电造成的。',2:'九立方寸的水结冰后占十立方寸。',8:'火柴很便宜，想必是机器造的吧？',1008:'每天能造出无数火柴，成本低，价格也低。',26:'似乎和格物致知没有多少关系。',40:'岂不是要变成一本《算学汇编》了？',42:'猜想南方几省有山林的地方应该能产这种树。',46:'每个人应出一两五钱多。',48:'水太冷结冰就胀，水银太冷就缩。',51:'这个方子译自西书，从来没有试过。',62:'这书也没有开煤洞的专图。',63:'希望你明年每月送一两篇好算稿。',64:'降到约负四十度就冻结收缩。',1062:'打算在下卷备图说明。',69:'打算今年在本刊略谈养蜂原理。',73:'象牙器已有的裂纹，没有办法修好。',76:'代数式难印，只得改成直排。',77:'第三题在算理上有不合之处。',78:'按西方习惯，以第一声钟为准。',1069:'我这里恰有几亩草园。',113:'这枚银圆只折四角半。',155:'本月篇幅已满，留待下次再谈。',156:'大致做法和两幅图都已备好。',159:'两图在中国照相，送去伦敦请行家画在石上印。',173:'如果用两种金属合铸一面镜子……',1156:'别的稿件太多，要等下次才能印。',179:'上一卷的回答，只是随口说说。',190:'把钢版印样用转印油墨印到石面上。',201:'源头突然断了，江口的水不会立刻停流。',204:'只把尖端折去一点。',208:'只长在江溪之间，不长在山林上。',239:'包得太厚，一定会妨碍船行。'};
 return simple[cur()]||str
}
function tutor(k){
 if(!state.guide)return '';
 const a=state.view==='answer';
 const msg=k===1?(!a?'一　按住猫背轻划，或轻点金圈':!step().inked?'二　点「落笔写答」，誊下“電氣”':'三　把这则问答排进本期'):k===2&&!a?'三　看原答或推冰面，看看是哪一格撑破了缸':k===8&&a?'四　答稿还没到。定下处理办法，再系线等回音':'';
 return msg?'<div class="teach">'+mark('带教')+msg+'</div>':''
}
function stampChoices(k){
 let opts=choices(k).filter(o=>!(k===208&&o.id==='scope')),p=step(),s=sideFor(k);
 let i=p.picked>0?opts[p.picked-1]:null;
 const prefix=k===1062&&i?.id==='later'?'图移第五期':k===76&&i?.id==='move'?'校钟改期':k===76&&i?.id==='long'&&val(1062)==='full'?'矿图改期':s&&s[0]===k?'系线 · '+shortVol(k)+'追查':s?'合线 · '+s[2]:i?.private?'存入案卷':k===46&&i?.id==='note'&&val(40)==='long'?'调版付排':'排入本期';
 if(k===1&&state.guide&&!p.inked)return mainBtn('ink',icon('brush')+' 落笔写答');
 if(opts.length===1&&!s)return mainBtn('vote',(k===1?'收稿入版':opts[0].label)+' '+icon('right'),opts[0].id);
 if(!i)return '<div class="routes">'+opts.map((o,j)=>ui('previewVote',o.label,'tileChoice',j+1)).join('')+'</div>';
 const info=s&&s[0]===k?(suspense[k]||trails[k][1]):'';
 return '<div class="commitLine">'+link('unpick','‹ 改选')+'<span>'+i.label+'<small>'+info+'</small></span>'+mainBtn('vote',prefix,i.id)+'</div>'
}
function hintBtn(){return ui('whisper',icon('help')+' 提示','tipButton')}
function gameBoard(k){
 const t=cases[k],p=step(),mode=t[2],isAnswer=state.view==='answer',n=idOf(k);
 const pos=window.storyPoint[n]||[300,180],hot=mode==='touch'||mode==='light';
 const x=pos[0]/6,y=pos[1]/3.6;
 let target=hot&&!isAnswer?ui('touchPrint','<span></span>','marker','', 'aria-label="'+t[3]+'" style="left:'+x+'%;top:'+y+'%"'):'';
 const obj='<div class="plateau '+(isAnswer||p.revealed?'seen':'')+' m-'+mode+'" id="scene">'+
 '<div class="artwork">'+sceneOf(k)+'</div>'+target+(mode==='light'&&!isAnswer?'<i id="glow"></i>':'')+
 (mode==='ice'||mode==='ruler'?'<div class="simOverlay"></div>':'')+
 (k===46&&!isAnswer?'<div class="tally"></div>':'')+(isAnswer&&k===1?'<i class="sparks">✧　✦　✧</i>':'')+
 '<span class="modern">今绘</span></div>';
 return obj
}
function inquiry(){
 const k=cur(),n=N(),t=cases[k],mode=t[2],v=state.view,a=v==='answer',s=sideFor(k),replyTo=s&&k===s[1],p=step();
 const badge=replyTo?'续件 · '+s[2]:k>1000?'查卷':F(n).who;
 const current=replyTo?state.answers[s[0]]:null;
 let desc=k===1008&&a&&!p.picked?(val(8)==='ask'?'上期已登问题。如今只答了为何便宜，没说哪种机器。还要原样重登问题吗？':'等了一期，答稿只讲了为何便宜。张某问的机器仍没有名字。照登，还是改题？') :k===2&&a&&!p.picked?'九格水，结冰后占了十格。给这篇选个刊名，后面的读者会照它翻旧稿。':a?(p.picked?choices(k)[p.picked-1]?.summary||t[8]:t[8]):t[1];
 if(!a)desc=callbackLine(k)||desc;
 if(k===1008&&a&&p.picked===2&&val(8)==='ask')desc='多用几行。只买这一期的读者，也读得到张某究竟问了什么。';
 if(k===113&&a&&!p.picked)desc='同样不属格致，退稿关乎一人，邮资却牵涉每个订户。要把杨君的账登给大家看吗？';
 if(k===42&&a&&!p.picked)desc=shop().corkWord===5?'你圈住了山林。原答有个「想」字，这个地点还只是推测。':'「想」和「應能」都留了余地。中国有没有这种树，答者其实没有把握。';
 if(k===40&&a&&!p.picked)desc='差五丈。原答还有个主意，把百丈那条直边弯成弧。这就换了一道题，值得拿整页来画吗？';
 if(k===46&&a&&!p.picked)desc=val(40)==='long'?'每人十五两二钱一分，约为原答的十倍。若照录再详注，三角田的整页就要让出来。':'复算得十五两二钱一分。原答少了将近九成，谁在哪一步弄错，还不知道。';
 if(k===46&&a&&p.picked===2&&val(40)==='long')desc='原答照录，另附复算。三角田的详解挪至第三期。';
 if(a&&k===64&&!p.picked)desc='这次说到冻住以后了。'+ui('locateText',pair('「減熱約至負四十度，則凍冰而縮」','冷到约零下四十度，水银凝固并收缩。')+icon('scan'),'coldSource','64-a');
 if(a&&k===48&&!p.picked)desc='说的是水冻了会胀，水银遇冷会缩。水银冻住的那一刻，答稿漏了。';
 if(a&&k===78)desc=noonReceipt()+(!val(76)?'徐君的校钟图解也得占一面。':val(76)==='move'?'这封信要跟第五期走。':'徐君可以照此对钟。');
 if(!a&&k===8&&val(2)==='jar')desc='水缸一问从日常物件说起。上海又有人拿着一匣自来火来问价钱。';
 if(k===208&&a&&!p.picked)desc=(val(239)==='stopper'?'刚刚那张瓶塞旧笺，何君也引过原答。':'')+'何君说溪边有树。是不是同种？原答请他寄木段和树图。另有电报、性善性恶两问，你给这封信留多少篇幅？';
 if(k===179&&a&&!p.picked)desc='胡君说，镜背添线或画圈，照在墙上的光也会留下印记。馆方承认，前卷只是推想，自己也没见过这面镜。';
 if(k===73&&a&&!p.picked)desc='擦去尘垢，裂纹淡了，裂口还在。江君从珍珠问到象牙，读者要不要同时看到那份未经验证的旧方？';
 let board=k===40&&a?arcDesk():k===1008&&!a?lostLeaf():gameBoard(k);
 let headline='<div class="caseHead">'+ui('record',icon('book')+(k===1008?' 续答 · ':' 原刊 · ')+n,'caseLink',n)+'<strong>'+badge+'</strong>'+(a?trans():ui('locateText','书影 '+icon('scan'),'caseLink',n+'-'+(k>1000||[179,48,155,113].includes(k)?'a':'q')))+'</div>';
 if(k===1008&&!a)headline='<div class="caseHead">'+ui('locateText','首卷 · 问 '+icon('scan'),'caseLink','8-q')+'<strong>续件 · 张某</strong>'+ui('locateText','三卷 · 答 '+icon('scan'),'caseLink','8-a')+'</div>';
 let previous=replyTo&&!a&&k!==1008&&k!==73?'<div class="past">'+ui('trace','↳ '+issueTitle(vol(s[0]))+' · '+current.label+'　'+icon('link'),'recall',s[0])+'</div>':'';
 const material=!a?challenge(k):k===40?ui('arcLine',mark('答')+' '+pair('若以百丈之邊為弧線','如果把百丈那条边看作弧线')+' '+icon('scan'),'snippet','40-a'):testimony(k);
 const actions=!a?'<div class="directive">'+hintBtn()+'<b>'+t[3]+'</b></div>':stampChoices(k);
 const alert=transient?'<div class="hintPop" role="status">'+transient+'</div>':'';
 return '<div class="caseFile '+(a?'found':'')+' puzzle-'+mode+'">'+headline+'<div class="viewport">'+board+previous+(a?'<span class="proofSeal">查<br>得</span>':'')+alert+'</div>'+
 '<div class="writing"><h2>'+t[0]+'</h2><p>'+desc+'</p></div>'+
 '<div class="caseFeet">'+tutor(k)+(!a?actions:'')+material+(a?actions:'')+'</div></div>'
}
function challenge(k){
 const t=cases[k],m=t[2],a=t[4],p=step();
 if(m==='touch'||m==='light')return '';
 if(m==='money')return '<div id="beadMath">'+[1,5,2,1].map((x,i)=>'<b>'+x+'</b>'+(i<3?ui('testKey','●','placeDot',i,'aria-label="第'+(i+1)+'位后落点"'):'')) .join('')+' 两</div><div id="recount"></div>';
 if(['ice','ruler'].includes(m)){
 if(m==='ice')return '<div class="measure iceTrial">'+ui('locateText',icon('scan')+' 原答','unit','2-a')+'<input id="meter" type="range" min="0" max="100" step="1" value="0" aria-label="水结冰">'+ui('maximum','结冰 ›','unit')+'</div>';
 const ends=['合尺','九十五丈'];
 return '<div class="measure"><span>'+ends[0]+'</span><input id="meter" type="range" min="0" max="100" step="1" value="0" aria-label="'+t[3]+'">'+ui('maximum',ends[1]+' ›','unit')+'</div>'
 }
 if(k===1008)return '<div class="pieces scraps">'+['機器為之','其價甚廉','是何機器'].map((x,i)=>ui('testKey',x,'piece',[2,0,1][i])).join('')+'</div>';
 if(k===42)return markPassage(k);
 return ''
}
function composeArt(){
 const b=draftIssue(),top=b.pages[0],q=top.k;
 return head(link('undo','‹ 重办末件'),'<span>'+issueTitle(state.part)+' · 选卷首绣像</span>'+(state.part?link('pressNote',state.note?'改编者按':'题编者按'):link('log','处理记录')))+
 '<div class="leadPrint">'+coverPanel(top)+'<span>卷首　'+esc(top.title)+'</span></div>'+
 '<div class="articleChips">'+columns(state.part).map(k=>b.pages.find(p=>p.k===k)).map(p=>ui('lead',asIcon(p.n)+'<span>'+prompts[p.n]+(p.plate?!prompts[p.n].endsWith('图')?' · 图':'':p.long?' · 长解':'')+'</span>','chip '+(q===p.k?'front':'') ,p.k)).join('')+'</div>'+
 (state.part===3?small(printingNote()):[1,2].includes(state.part)&&movedTriangle()?small(state.part===1?'详解版已排保命会校记，三角田转往第三期。':'上期移入 · 三角田详解') :'')+foot(link('viewDraft','翻看清样'),(state.part>0&&state.part<4?deskSeal('proof','盖印定稿'):mainBtn('proof',layoutNext())))
}
panels.viewDraft=l=>{const list=sheets(draftIssue());return ['本期清样','<div class="readingActions">'+translateLeaf(list[l.page])+link('resume','回到排版')+'</div><div class="proofScroll">'+leafBody(list[l.page])+'</div>'+pager(l,list.length)]};
function deskSeal(id,caption,v='',ready=true){return ui(id,'<img src="art/stamp.svg" alt="">'+caption,'dateSeal primary',v,ready?'':'disabled')}
function layoutNext(){return state.part===4?'继续配书　›':state.part===5?'封好寄本　›':'送版房　›'}
function printedArt(){
 if(state.part===5&&state.post?.books?.length===4)return packetClose();
 const b=state.issues.at(-1);
 const inherit=state.part<5&&!!earlierRun();
 return head('<span class="stampedSeal">印成</span>',link('readIssue','翻本期',state.part))+
 '<div class="leadPrint poster">'+coverPanel(b.pages[0])+'<span>'+issueTitle(state.part)+'　'+b.pages[0].title+'</span></div>'+
 '<div class="boundline">'+books.map(([t],i)=>i<=state.part?miniature(i):'<i>'+SEQ[i]+'</i>').join('')+'</div>'+
 '<p class="bridge">'+nextLetter()+'</p>'+(inherit?foot(link('advance','开'+issueTitle(state.part+1)),mainBtn('carry','沿用后稿 ›')):foot(link('saveIssue','存下本期',state.part),mainBtn('advance',state.part===5?'进装订房':'开'+issueTitle(state.part+1)+'　›')))
}
function endArt(){
 return ending().replace(link('issue','重读六期'),state.post?.books.length===4?link('postLedger','杨君的四册'):link('remail','给杨君配书')).replace('<div class="finishPoem">','<div class="boundline">'+state.issues.map((b,i)=>miniature(i)).join('')+'</div><div class="finishPoem">')
}
function conjecture(msg){
 transient=msg;
 const v=paper.querySelector('.viewport');
 if(!v)return;
 let tag=v.querySelector('.hintPop');
 if(!tag){tag=document.createElement('div');tag.className='hintPop';tag.setAttribute('role','status');v.append(tag)}
 tag.textContent=msg
}
function solvedScene(){
 const k=cur(),s=step();if(state.view==='answer'||paper.classList.contains('animating'))return;
 s.solved=s.revealed=true;s.picked=0;
 (state.finds??={})[k]=s.tries?1:2;
 if(k===46)s.calc??=1;
 if(k===76)s.long=true;
 if(k===208)s.scope=true;
 if(comparisons.includes(k))s.excerpt=({64:'64-q',73:'73-a',156:'155-a',179:'179-a',208:'208-q'})[k];
 clearInterval(chimeTime);play('stamp');
 const v=$('scene');v?.classList.add('seen');paper.classList.add('animating');
 save();clearTimeout(stageTimer);
 stageTimer=setTimeout(()=>{if(k===cur()&&!home){go('answer',false,true)}},prefs.motion?580:100);
}
function studioAct(id,value){
 const k=cur(),j=+value,c=cases[k],a=state.view==='answer';
 if(id==='trackLayer'){let l=layers.at(-1);l.filter=value;paintPanel();return true}
 if(id==='atlas'){
  const i=folio.open?layers.findLastIndex(l=>l.type==='atlas'):-1;
  if(i>=0){layers.length=i+1;paintPanel()}else panel('atlas');
  return true
 }
 if(id==='returnQuill'){step().inked=true;if(k===1&&state.guide){state.view='answer';act('vote','fire')}else go('answer');return true}
 if(id==='viewDraft'){panel('viewDraft');return true}
 if(id==='rback'){go('letter');return true}
 if(!c||home)return false;
 const p=step();
 if(id==='whisper'){conjecture(c[6]);if(paper.querySelector('.marker'))paper.querySelector('.marker').classList.add('obvious');return true}
 if(id==='previewVote'){p.solved=true;p.picked=j;play('turn');draw();return true}
 if(id==='unpick'){p.picked=0;draw();return true}
 if(id==='maximum'){let meter=$('meter');if(meter){meter.value=100;meter.oninput();}return true}
 if(id==='touchPrint'){solvedScene();return true}
 if(id==='ink'&&k===8)return true;
 if(id==='vote'&&a){
  const s=sideFor(k);p.picked=0;
  if(s&&k===s[0])state.started[k]=true;
  if(s&&k===s[1])(state.evidence??={})[s[0]]=2;
  const opt=choices(k).find(q=>q.id===value);
  if(opt){if(k===46)p.pressed=value==='note'&&val(40)==='long';liftType(k,!!s);play('stamp');commit(value);if(s&&(!cur()||sideFor(cur())?.[1]!==cur()))noticeArt(s[0],s[0]===k?'start':'end');}
  return true
 }
 return false
}
function instant(label){
 const el=$('toast');clearTimeout(noticeTime);el.innerHTML=mark('录')+' '+esc(label);el.classList.add('show');noticeTime=setTimeout(()=>el.classList.remove('show'),1550)
}

function bindStudio(v){
 document.body.dataset.play=v;
 if(v==='answer')return;
 const fig=$('scene'),n=N();
 if(!fig)return;
 const mark=fig.querySelector('.marker');
 if(mark){
  const pos=window.storyPoint[n];let start;
  const drag=e=>{
   const r=fig.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*600,y=(e.clientY-r.top)/r.height*360;
   if($('glow')){const g=$('glow');g.style.left=x/6+'%';g.style.top=y/3.6+'%'}
   if(Math.hypot(pos[0]-x,pos[1]-y)<(n===1?81:49))solvedScene()
  };
  fig.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;start=e.pointerId;fig.setPointerCapture(start);drag(e)};
  fig.onpointermove=e=>{if(start===e.pointerId)drag(e)};
  fig.onpointerup=()=>{start=null};fig.onpointercancel=()=>{start=null};
 }
 const m=$('meter');
 if(m)m.oninput=()=>{
  if(+m.value>=97)m.value=100;const x=Number(m.value);
  fig.style.setProperty('--u',x/100);
  const overlay=fig.querySelector('.simOverlay');
  if(n===2)overlay.innerHTML='<div class="iceGauge"><i style="height:'+(72+x*.08)+'%"></i><em style="bottom:'+(72+x*.08)+'%">'+(x===0?'水 · 九格':x===100?'冰 · 十格':'渐冻')+'</em></div>';
  if(n===40)overlay.innerHTML='<div class="spanLabel">'+(x>=100?'差五丈':x>0?'离合拢还差一点':'底边百丈')+'</div>';
  if(x>=97)solvedScene()
 };
 if(m)m.oninput();
 if(n===46){
  if(step().calc!=null&&$('recount'))placePoint(step().calc);
  let chosen;
  const read=e=>{
   let r=fig.getBoundingClientRect();chosen=Math.min(2,Math.max(0,Math.floor(((e.clientX-r.left)/r.width-.18)/.214)));
   if(step().calc!==chosen||!$('recount').childElementCount)placePoint(chosen)
  };
  fig.style.touchAction='none';fig.style.cursor='ew-resize';
  fig.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;fig.setPointerCapture(e.pointerId);read(e)};
  fig.onpointermove=e=>{if(fig.hasPointerCapture(e.pointerId))read(e)};
  fig.onpointerup=e=>{chosen=undefined};
  fig.onpointercancel=()=>{chosen=undefined}
 }
 if(m){
 let begin=null;
 fig.style.touchAction='none';fig.style.cursor=n===40?'ns-resize':'ew-resize';
 const pull=e=>{
   if(!begin)return;
   const dx=(e.clientX-begin.x)/fig.clientWidth,dy=(e.clientY-begin.y)/fig.clientHeight;
   const part=n===40?Math.max(Math.abs(dx),dy):n===2?Math.abs(dy)>Math.abs(dx)?-dy:dx:dx;
   const add=Math.round(part*285);
   m.value=String(Math.min(+m.max,Math.max(+m.min,begin.value+add)));m.oninput()
 };
 fig.onpointerdown=e=>{if(e.button!==0||!e.isPrimary)return;begin={x:e.clientX,y:e.clientY,value:+m.value};fig.setPointerCapture(e.pointerId)};
 fig.onpointermove=pull;
 fig.onpointerup=e=>{if(!begin)return;pull(e);begin=null;m.onchange?.()};
 fig.onpointercancel=()=>{begin=null}
 }

}
function liftType(k,thread){
 if(!prefs.motion||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const pos=paper.querySelector('.caseFeet')?.getBoundingClientRect(),end=document.querySelector(thread?'#pins .allRoutes':'#pins .progress')?.getBoundingClientRect();
 if(!pos||!end||!end.width)return;
 const el=document.createElement('div');el.className='traveller';el.innerHTML=asIcon(k)+'<i>印</i>';document.body.append(el);
 const sx=pos.left+pos.width*.65-32,sy=pos.top+pos.height*.28-32,dx=end.left+end.width/2-32,dy=end.top-18;
 const film=el.animate([{transform:'translate('+sx+'px,'+sy+'px) rotate(-5deg) scale(.7)',opacity:0},{transform:'translate('+sx+'px,'+(sy-54)+'px) rotate(8deg)',opacity:1,offset:.26},{transform:'translate('+dx+'px,'+dy+'px) rotate(-16deg) scale(.4)',opacity:.8,offset:.9},{transform:'translate('+dx+'px,'+dy+'px) scale(.15)',opacity:0}],{duration:670,easing:'cubic-bezier(.22,.52,.28,.97)'});
 film.onfinish=film.oncancel=()=>el.remove()
}
function lostLeaf(){
 return '<div id="scene" class="plateau lost">'+
 '<div class="lostPaper"><span>第三卷　·　答稿</span><strong>其工課大半以機器為之<br>每日可造成無數<br>故工本輕而價甚廉</strong>'+mark('答')+'</div></div>'
}
function markPassage(k){
 const words=[['想',0],['中國',3],['之南數省',4],['有山林之處',5],['應能',6],['產',1],['此樹',2]];
 return '<div class="evidenceLine">'+words.map(([str,i])=>ui('testKey',str,'segment',i)).join('')+'</div>'
}
const suspense={8:'等答稿，看看张某问的事答全了没有',42:'核对树长在何处',48:'留意冻住的一刻',51:'留意有人拿旧方来问',69:'替严君留意图说',159:'等下一幅像',173:'留心有无新说'};
function callbackLine(k){
 switch(k){
 case 48:return '傅君怕寒暑表冻裂。原答说水「過冷凍冰則漲」，水银「過冷則縮」。';
 case 63:return (movedTriangle()?'你上期推了他的稿。':'')+'万字长信劝编者。亦爱莲室主人先前问过什么？';
 case 1062:return (val(62)==='promise'?'你应下的井下图来了。':'上回你没约定刊期。')+(val(63)==='math'?'偏偏你还给算学许了一整页。':'本期只剩一张整版。');
 case 76:return (val(1062)==='full'?'井下图占了整版。':'井下图已排到下期。')+'亦爱莲室主人质疑两种车速答数，长解排得下吗？';
 case 113:return (val(26)==='private'?'上回私事你私下回。':'上回你把退信登了出来。')+'这次是订户的账。杨君寄了一圆，馆里只寄四卷。先核折价。';
 case 1156:return '你给验水的答复是“'+state.answers[155].label+'”，制玻璃是“'+state.answers[156].label+'”。查查原刊后卷登了什么。';
 case 179:return (val(173)==='seek'?'你向读者征解。':val(173)==='guess'?'你刊出了金属假说。':'你给金属说标了存疑。')+'胡君又听说，镜背划一圈，光里便多一圈。原刊如何重评旧说？';
 case 208:return (val(42)==='hold'?'福州的信在你手里压了四期。':val(42)==='hill'?'你当年留下了“想”字。':'你没有写产地，原刊却说山林。')+'粤东何君引了旧刊。他说树在哪儿？';
 default:return ''
 }
}
// The rectangles follow the reading order. For a short excerpt, start at the
// corresponding line. Full columns remain outlined for checking the context.
function aimAt(n,side,k){
 const boxes=highlights[n][side];
 const fixed={'2-a':[1,0.44],'42-a':[1,.17],'46-a':[2,.3],'8-a':[0,.63],'208-q':[boxes.length-1,.24],'208-a':[0,.39],'64-q':[1,.26],'156-a':[0,.15],'155-a':[Math.max(0,boxes.length-2),.75]};
 const raw=readings[n][side],prompt=cases[k]?.[7]||'';
 let target=raw.indexOf(prompt);
 let h=boxes.reduce((v,b)=>v+b[3],0),y=h*Math.max(0,target)/raw.length;
 let index=0;
 while(index<boxes.length-1&&y>boxes[index][3])y-=boxes[index++][3];
 const z=fixed[n+'-'+side];
 if(z){index=Math.min(z[0],boxes.length-1);y=boxes[index][3]*z[1]}
 let b=boxes[index];return [b[0],b[1]+y,b[2],Math.max(0,b[3]-y)]
}
