'use strict';
let transient='',stageTimer=0,lecture=0;
const clearStudio=()=>{transient='';clearTimeout(stageTimer);lecture=0};
const qSide=(n,phrase)=>readings[n].a.includes(phrase)?'a':'q';
function sceneOf(k){return window.storyArt[idOf(k)]||art(F(idOf(k)).art)}
function landing(){
 const l=lastSlot(),t=slots[l];
 return '<section class="panorama"><div class="daybreak"></div><img class="port" alt="上海江面与轮船，今绘" src="art/bund.svg"><div class="tide"></div><div class="titleSeal">上 海　 ·　 格 致 书 院</div><h1>格致新编'+mark('晚清<br>来信')+'</h1><div class="tagline">一封信，隔了几卷，才等来另一封。</div></section>'+
 '<div class="dock">'+(t?mainBtn('load',t.view==='end'?'翻开合订本':'继续办刊',l):mainBtn('new','接印上任'))+
 (t?'<p>'+esc(t.editor||'未署名')+' · '+progressOf(t)+'</p>':'')+
 '<div class="portNav">'+(t?link('new','新开一局'):'')+link('slots','存档')+link('library','原刊库')+link('settings','设置')+link('about','关于')+'</div></div>'
}
function takeOffice(){
 return head(link('home','‹ 主界面'),mark('交印')+'格致书院')+
 '<div class="contract"><img src="art/stamp.svg" alt="">'+heading('六期之后，交一部合订本')+
 '<p>问答栏交给你了。有些信，问在这一卷，答在另一卷。把散在各处的七条线索接起来。</p></div>'+
 '<div class="terms">据《格致汇编》28 则原刊节录。分期、插画与编务为今拟，旧说勿作今日操作依据。'+link('about','详见刊例')+'</div>'+
 '<label class="field">接任人<input id="editor" maxlength="14" placeholder="可不署名" value="'+esc(state.editor)+'"></label>'+pickText('editor')+
 foot('<label class="tick"><input id="teach" type="checkbox" '+(state.guide?'checked':'')+'> 新手带教</label>',mainBtn('begin','拆开第一封信'))
}
function journalArt(){
 const k=cur(),a=chapter(),i=state.part,fold=state.issues.length===6,work=!!k&&['letter','activity','answer','ink'].includes(state.view),pending=waiting().filter(s=>done(s[0]));
 const masked=false;
 const goal=state.part===1&&work&&val(40)==='long'?(movedTriangle()?'三角田移至第三期':'详解版 · 三角田'):state.part===3&&work?(val(76)==='move'?'校钟移入第五期':val(1062)==='later'||val(76)==='long'&&val(1062)==='full'?'第五期补刊矿图':val(1062)==='full'?'井下图已占整版':val(62)==='promise'?'兑现矿井图的约定':'给矿图和算题排版'):fold?'合订全书':work?bounties[i][1]:({layout:'定下卷首',proof:'校对末行',press:'用印',printed:'收好本期'})[state.view];
 $('goal').innerHTML='<span>'+chapterLabel()+'</span>'+icon('right');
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
 const msg=k===1?(!a?'一　按住猫背轻划，或轻点金圈':!step().inked?'二　点「落笔写答」，誊下“電氣”':'三　把这则问答排进本期'):k===2&&!a?'三　照着书影，把水位拨到结冰后的刻度':k===8&&a?'四　答稿还没到。定下处理办法，再系线等回音':'';
 return msg?'<div class="teach">'+mark('带教')+msg+'</div>':''
}
function stampChoices(k){
 let opts=choices(k),p=step(),s=sideFor(k);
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
 let target=hot&&!isAnswer?ui('touchPrint','<span></span>','marker '+(n===204?'veiled':''),'', 'aria-label="'+t[3]+'" style="left:'+x+'%;top:'+y+'%"'):'';
 const obj='<div class="plateau '+(isAnswer||p.revealed?'seen':'')+' m-'+mode+'" id="scene">'+
 '<div class="artwork">'+sceneOf(k)+'</div>'+target+(mode==='light'&&!isAnswer?'<i id="glow"></i>':'')+
 (mode==='river'||mode==='ship'||mode==='ice'||mode==='ruler'?'<div class="simOverlay"></div>':'')+
 (isAnswer&&k===1?'<i class="sparks">✧　✦　✧</i>':'')+
 '<span class="modern">今绘</span></div>';
 return obj
}
function inquiry(){
 const k=cur(),n=N(),t=cases[k],mode=t[2],v=state.view,a=v==='answer',s=sideFor(k),replyTo=s&&k===s[1],p=step();
 const badge=replyTo?'续件 · '+s[2]:k>1000?'查卷':F(n).who;
 const current=replyTo?state.answers[s[0]]:null;
 let desc=k===1008&&a&&!p.picked?(val(8)==='ask'?'上期已登问题。如今只答了为何便宜，没说哪种机器。还要原样重登问题吗？':'等了一期，答稿只讲了为何便宜。张某问的机器仍没有名字。照登，还是改题？') :k===2&&a&&!p.picked?'九格水，结冰后占了十格。给这篇选个刊名，后面的读者会照它翻旧稿。':a?(p.picked?choices(k)[p.picked-1]?.summary||t[8]:t[8]):t[1];
 if(!a)desc=callbackLine(k)||desc;
 if(k===113&&a&&!p.picked)desc='同样不属格致，退稿关乎一人，邮资却牵涉每个订户。要把杨君的账登给大家看吗？';
 if(k===40&&a&&!p.picked)desc='两腰合起来还差五丈。无解的田题，要拿本期唯一的详解版来讲吗？';
 if(k===46&&a&&!p.picked)desc=val(40)==='long'?'每人十五两二钱一分，约为原答的十倍。若照录再详注，三角田的整页就要让出来。':'复算得十五两二钱一分。原答少了将近九成，谁在哪一步弄错，还不知道。';
 if(k===46&&a&&p.picked===2&&val(40)==='long')desc='原答照录，另附复算。三角田的详解挪至第三期。';
 if(a&&k===48&&!p.picked)desc='水结冰后会胀，水银渐冷时却收缩。这两份答稿说的是同一时刻吗？';
 if(a&&k===78)desc=val(76)==='move'?'第一响，正是午炮。你给井下图和长解让了版，这篇随第五期刊出。':'钟声第一下对准午炮。徐君不必等到第十二声。';
 if(!a&&k===8&&val(2)==='jar')desc='水缸一问从日常物件说起。上海又有人拿着一匣自来火来问价钱。';
 if(a&&!p.picked&&k===1069)desc='第四卷早于严君的来函。这幅图能说明后文刊出了，能证明是为严君而刊吗？';
 if(a&&k===76&&!p.picked&&val(1062)==='full')desc='井下图和长解都要整版。要给两篇都腾出位置，只能让等着对午炮的徐君再等一期。';
 if(k===208&&p.touched&&!a)desc='何君说的树生在江溪间，旧答猜它在山林。仅凭产地，你敢断定两地说的是同一种树吗？';
 if(k===208&&a&&!p.picked)desc='何君一函五问，原刊登了后三问。除软木，还有电报和性善性恶。你的版面怎么留？';
 if(k===201&&!a)desc=p.touched?(p.guess===1?'你猜光会立刻消失。':'你猜仍有余光。')+'星源已经熄灭，往后拨动时间。':'假如此刻星源熄灭，地面上的人还看得到这颗星吗？';
 if(k===201&&a&&!p.picked)desc=(p.guess===1?'晚了一步。':'正如你所料。')+'源头断了，江水还没流尽。旧刊拿江水来解释眼前为何仍有星光。';
 let board=k===1008&&!a?lostLeaf():gameBoard(k);
 let headline='<div class="caseHead">'+ui('record',icon('book')+(k===1008?' 续答 · ':' 原刊 · ')+n,'caseLink',n)+'<strong>'+badge+'</strong>'+(a?trans():ui('locateText','书影 '+icon('scan'),'caseLink',n+'-'+(k>1000||[179,48,155,113].includes(k)?'a':'q')))+'</div>';
 if(k===1008&&!a)headline='<div class="caseHead">'+ui('locateText','首卷 · 问 '+icon('scan'),'caseLink','8-q')+'<strong>续件 · 张某</strong>'+ui('locateText','三卷 · 答 '+icon('scan'),'caseLink','8-a')+'</div>';
 let previous=replyTo&&!a&&k!==1008&&k!==73?'<div class="past">'+ui('trace','↳ '+issueTitle(vol(s[0]))+' · '+current.label+'　'+icon('link'),'recall',s[0])+'</div>':'';
 const material=!a?challenge(k):k===1069?ui('plainScan','第四卷「養蜂之法與理必另卷論之」 '+icon('scan'),'snippet','198'):testimony(k);
 const actions=!a?'<div class="directive">'+hintBtn()+'<b>'+(k===208&&p.touched?'哪一步最能辨认树种？':k===201&&!p.touched?'先猜一猜，随后验证':t[3])+'</b></div>':stampChoices(k);
 const alert=transient?'<div class="hintPop" role="status">'+transient+'</div>':'';
 return '<div class="caseFile '+(a?'found':'')+' puzzle-'+mode+'">'+headline+'<div class="viewport">'+board+previous+(a?'<span class="proofSeal">查<br>得</span>':'')+alert+'</div>'+
 '<div class="writing">'+('')+'<h2>'+t[0]+'</h2><p>'+desc+'</p></div>'+
 '<div class="caseFeet">'+tutor(k)+(!a?actions:'')+material+(a?actions:'')+'</div></div>'
}
function challenge(k){
 const t=cases[k],m=t[2],a=t[4],p=step();
 if(m==='touch'||m==='light')return '';
 if(m==='money')return '<div id="beadMath">'+[1,5,2,1].map((x,i)=>'<b>'+x+'</b>'+(i<3?ui('testKey','●','placeDot',i,'aria-label="第'+(i+1)+'位后落点"'):'')).join('')+' 两</div>';
 if(k===201&&!p.touched)return '<div class="pieces">'+ui('predict','立刻消失','piece',0)+ui('predict','仍有余光','piece',1)+'</div>';
 if(k===208&&p.touched)return '<div class="pieces">'+ui('testKey','产地有异，必非同种','piece',1)+ui('testKey','需寄木段和图，再认树','piece',0)+'</div>';
 if(['ice','ruler','ship','river'].includes(m)){
 if(m==='ice')return '<div class="gauging"><div class="levelLabels"><b>八</b><b>九</b><b>十</b><b>十一</b></div><div class="measure"><input id="meter" type="range" min="8" max="11" step="1" value="9" aria-label="冰面格数"></div>'+ui('locateText',icon('scan')+' 看原答','hintIce','2-a')+'</div>';
 const ends={ice:['水 · 九格','冰 · 十格'],ruler:['合尺','九十五丈'],ship:['裸船','厚裹'],river:['断源','多年后']}[m];
 return '<div class="measure"><span>'+ends[0]+'</span><input id="meter" type="range" min="0" max="100" step="1" value="0" aria-label="'+t[3]+'">'+ui('maximum',ends[1]+' ›','unit')+'</div>'
 }
 if(k===1008)return '<div class="pieces scraps">'+['機器為之','其價甚廉','是何機器'].map((x,i)=>ui('testKey',x,'piece',[2,0,1][i])).join('')+'</div>';
 if(m==='word'||m==='pair')return markPassage(k);
 if(k===48)return '<div class="pieces scraps">'+['過冷則縮','凍冰則漲','性情不同'].map((x,i)=>ui('testKey',x,'piece',i)).join('')+'</div>';
 if(m==='match')return '<div class="matchCards">'+a.map((n,j)=>ui('testKey',asIcon(n)+'<span>'+prompts[n]+'<small>'+F(n).who+'</small></span>','miniSlip',j)).join('')+'</div>';
 if(m==='plates')return '<div class="matchCards plates">'+a.map((n,j)=>'<div>'+ui('testKey',imgPage(n),'realPlate',j,'aria-label="取书影 '+n+'"')+ui('scan',icon('scan')+n,'plateLens',n)+'</div>').join('')+'</div>';
 if(m==='type'||m==='page')return '<div class="pageTrays">'+ui('dropForm',(m==='type'?'<span class="linesOfType">令馬車所行之路<br>為四倍天之里數</span>長解':imgPage(165)+' 井下图'),'sortType')+'<i>→</i><div class="chase" id="chase">'+(m==='type'&&val(1062)==='full'?'井下图 · 已满':'空　版')+'</div></div>';
 const q=m==='word'?({26:'惟於格物致知似覺無甚相關',42:cases[42][7],51:cases[51][7],69:'敬求將養蜂始末緣由之法詳細示明',77:'本館以為第一第二兩題無甚深意',113:cases[113][7],155:cases[155][7]})[k]:m==='order'?(k===159?'在中國照相，送至倫敦':'藉此鋼板所印之一張，以脫石之油墨，依法印於石之面上'):m==='pair'?({64:'前卷論此事尚未詳述，水銀既凍後，或縮或漲',156:'驗水 · 下次再論　　玻璃 · 并圖兩張已經備好',179:'前卷之答，不過為隨意說出',208:'我粵東省確產此木，名曰袍木，俗名水叢枚，但生江溪之間'})[k]:'';
 let extra=k===156?'<div class="pieces">'+ui('locateText','驗水 · 下次再論','snippet','155-a')+ui('locateText','玻璃 · 并圖兩張已經備好','snippet','156-a')+'</div>':m==='clock'?'<div class="clockTest">'+ui('chime','◷ 听十二响','listen')+'<div class="dial"><b></b></div><span id="beat">午正</span></div>':m==='money'?'<div class="decimal">1 5 2 1 0 0 0　÷　100000</div>':q?ui('locateText','「'+q+'」 '+icon('scan'),'snippet',N()+'-'+(k===69||k===64||k===208?'q':'a')):'';
 const count=m==='order'&&p.picked<3?p.picked||0:0;
 return extra+'<div class="pieces">'+a.map((word,j)=>{
 const rank=m==='order'?t[5].indexOf(j):-1, used=rank>=0&&rank<count;
 return ui('testKey',(used?SEQ[rank]+' · ':'')+word,'piece '+(used?'placed':''),j,used?'disabled':'')
 }).join('')+'</div>'
}
function composeArt(){
 const b=draftIssue(),top=b.pages[0],q=top.k;
 return head(link('undo','‹ 重办末件'),'<span>'+issueTitle(state.part)+' · 选卷首绣像</span>'+link('log','处理记录'))+
 '<div class="leadPrint"><div class="seen">'+sceneOf(q)+'</div><span>卷首　'+esc(top.title)+'</span></div>'+
 '<div class="articleChips">'+columns(state.part).map(k=>b.pages.find(p=>p.k===k)).map(p=>ui('lead',asIcon(p.n)+'<span>'+prompts[p.n]+(p.plate?' · 图':p.long?' · 长解':'')+'</span>','chip '+(q===p.k?'front':'') ,p.k)).join('')+'</div>'+
 (state.part===3?small(printingNote()):[1,2].includes(state.part)&&movedTriangle()?small(state.part===1?'详解版已排保命会校记，三角田转往第三期。':'上期移入 · 三角田详解') :'')+foot(link('viewDraft','翻看清样'),mainBtn('proof',state.part?'校最后一行　›':'送版房　›'))
}
panels.viewDraft=l=>{const list=sheets(draftIssue());return ['本期清样',trans()+leafBody(list[l.page])+pager(l,list.length)+foot(link('resume','回到排版'),mainBtn('proof',state.part?'校最后一行':'送版房'))]};
function proofArt(){
 let [label,quoted,choices,ok,n,side]=termJob();
 return head(link('layout','‹ 回排样'),'<span>终校　·　'+issueTitle(state.part)+'</span>'+locate(n,side,'原件'))+
 ([3,4].includes(state.part)?'<div class="boundline">'+draftIssue().pages.map(p=>'<span>'+asIcon(p.n)+'</span>').join('')+'</div>':'<div class="proofInset">'+archiveSliver(n,side)+'</div>')+heading(label)+'<div class="proofPuzzle">'+quoted+'</div>'+
 '<div class="pieces">'+choices.map((x,i)=>ui('proofKey',x,'piece',i)).join('')+'</div>'+
 foot(hintBtn(),'<span id="proofHint">'+(transient||'')+'</span>')
}
function printedArt(){
 let b=state.issues.at(-1);
 return head('<span class="stampedSeal">印成</span>',link('readIssue','翻本期',state.part))+
 '<div class="leadPrint poster"><div class="seen">'+sceneOf(b.pages[0].n)+'</div><span>'+issueTitle(state.part)+'　'+b.pages[0].title+'</span></div>'+
 '<div class="boundline">'+books.map(([t],i)=>i<=state.part?ui('readIssue',asIcon(state.issues[i].pages[0].n),'miniBound',i,'aria-label="读'+issueTitle(i)+'"'):'<i>'+SEQ[i]+'</i>').join('')+'</div>'+
 '<p class="bridge">'+(state.part===1&&movedTriangle()?'你给三角田留到了下期。新安那位读者，竟又寄来六大张信。':forward[state.part])+'</p>'+foot(link('saveIssue','存下本期',state.part),mainBtn('advance',state.part===5?'进装订房':'开'+issueTitle(state.part+1)+'　›'))
}
function endArt(){
 return ending().replace('<div class="endFacts">','<div class="dedication">'+esc(state.add)+'</div><div class="endFacts">').replace('<div class="finishPoem">','<div class="boundline">'+state.issues.map((b,i)=>ui('readIssue',asIcon(b.pages[0].n),'miniBound',i,'aria-label="读'+issueTitle(i)+'"')).join('')+'</div><div class="finishPoem">')
}
function conjecture(msg){
 transient=msg;
 const v=paper.querySelector('.viewport');
 if(!v){if($('proofHint'))$('proofHint').textContent=msg;return}
 let tag=v.querySelector('.hintPop');
 if(!tag){tag=document.createElement('div');tag.className='hintPop';tag.setAttribute('role','status');v.append(tag)}
 tag.textContent=msg
}
function solvedScene(){
 const k=cur(),s=step();if(state.view==='answer'||paper.classList.contains('animating'))return;
 s.solved=s.revealed=true;s.picked=0;
 (state.finds??={})[k]=s.tries?1:2;
 if(k===46)s.calc=2;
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
 if(id==='atlas'){panel('atlas');return true}
 if(id==='returnQuill'){step().inked=true;if(k===1&&state.guide){state.view='answer';act('vote','fire')}else go('answer');return true}
 if(id==='proofKey'||(id==='whisper'&&state.view==='proof')){
   const t=termJob(),p=step(2000+state.part);
   if(id==='proofKey'&&j===t[3]){p.solved=true;go('press',true)}
   else {p.tries=Math.min(99999,1+(p.tries||0));conjecture(t[6]);save()}
   return true
 }
 if((id==='proof'||id==='proofEnd')&&state.part===0){go(id==='proof'?'press':'layout');return true}
 if(id==='viewDraft'){panel('viewDraft');return true}
 if(id==='rback'){go('letter');return true}
 if(!c||home)return false;
 const p=step();
 if(id==='whisper'){conjecture(c[6]);if(paper.querySelector('.marker'))paper.querySelector('.marker').classList.add('obvious');return true}
 if(id==='previewVote'){p.picked=j;play('turn');draw();return true}
 if(id==='unpick'){p.picked=0;draw();return true}
 if(id==='maximum'){let meter=$('meter');if(meter){meter.value=100;meter.oninput();}return true}
 if(id==='touchPrint'||id==='dropForm'){
  if(id==='dropForm')paper.querySelector('.pageTrays')?.classList.add('snapped');
  solvedScene();return true
 }
 if(id==='predict'){p.touched=true;p.guess=j+1;play('write');draw();return true}
 if(id==='testKey'){
  if(a)return true;
  if(k===208&&p.touched&&j!==0){conjecture('只凭生长的地方，认得出同一种树吗？');return true}
 if(k===208&&!p.touched&&j===0){p.touched=true;play('write');transient='';draw();return true}
 if(k===46){for(let b of paper.querySelectorAll('.placeDot'))b.classList.toggle('selected',+b.dataset.v===j)}
 if(c[2]==='clock'){
 clearInterval(chimeTime);p.guess=j+1;
 if(j!==0){p.tries=Math.min(99999,(p.tries||0)+1);
  const diff=j===1?'迟了约五响半':'迟了十一响';
  $('beat').textContent=diff;paper.querySelector('.dial b').style.transform='rotate('+(j===1?195:360)+'deg)';
  $('scene').classList.add('seen');conjecture('炮响了，正午却早已过去。'+diff+'。再校一次。');
  paper.querySelectorAll('[data-do=testKey]').forEach((b,i)=>b.classList.toggle('wrong',j===i));
  play('stamp');save();return true}
 solvedScene();return true
 }
  const ordered=c[2]==='order',count=p.picked<3?p.picked||0:0;
  if(k===42&&j===6){conjecture('“應能”也表示推测。试找句首引出整段猜想的一个字。');return true}
  if(j!==(ordered?c[5][count]:c[5])){
   p.tries=Math.min(99999,(p.tries||0)+1);
   paper.querySelector('[data-do=testKey][data-v="'+j+'"]')?.classList.add('wrong');
   conjecture(c[6]);save();return true
  }
  paper.querySelector('[data-do=testKey][data-v="'+j+'"]')?.classList.add('circled');
  if(ordered&&count<2){p.picked=count+1;play('write');transient='';draw();return true}
  solvedScene();return true
 }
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
  fig.onpointerup=()=>{start=null;if(n===204&&!step().solved){play('write');conjecture('这里还很坚固。试试别处。');fig.classList.remove('wrong');void fig.offsetWidth;fig.classList.add('wrong')}};fig.onpointercancel=()=>{start=null};
 }
 const m=$('meter');
 if(m)m.oninput=()=>{
  if(+m.value>=97)m.value=100;const x=n===2?Math.max(0,(+m.value-9)*100):Number(m.value);
  fig.style.setProperty('--u',x/100);
  const overlay=fig.querySelector('.simOverlay');
  if(n===2)overlay.innerHTML='<div class="iceGauge"><i style="height:'+(+m.value*8)+'%"></i><em style="bottom:'+(+m.value*8)+'%">'+['八','九','十','十一'][+m.value-8]+'格</em></div>';
  if(n===40)overlay.innerHTML='<div class="spanLabel">'+(x>=100?'差五丈':x>0?'离合拢还差一点':'底边百丈')+'</div>';
  if(n===201)overlay.innerHTML='<div class="lightYears"><i style="left:'+x+'%"></i></div>';
  if(n===239)overlay.innerHTML='<div class="bow" style="border-right-width:'+Math.floor(1+x/4)+'px"></div>';
  if(n===201||n===239)fig.classList.toggle('seen',n===201||x>30);
  if(n!==2&&x>=97)solvedScene()
 };
 if(m)m.oninput();
 if(n===46){
  const beads=()=>[...paper.querySelectorAll('.placeDot')];
  let chosen;
  const read=e=>{
   let r=fig.getBoundingClientRect();chosen=Math.min(2,Math.max(0,Math.floor(((e.clientX-r.left)/r.width-.18)/.214)));
   beads().forEach((b,i)=>b.classList.toggle('selected',i===chosen))
  };
  fig.style.touchAction='pan-y';fig.style.cursor='ew-resize';
  fig.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;fig.setPointerCapture(e.pointerId);read(e)};
  fig.onpointermove=e=>{if(fig.hasPointerCapture(e.pointerId))read(e)};
  fig.onpointerup=e=>{if(chosen!==undefined)act('testKey',chosen);chosen=undefined};
  fig.onpointercancel=()=>{chosen=undefined}
 }
 if(n===2&&m)m.onchange=()=>{if(+m.value===10){solvedScene()}else{conjecture(+m.value>10?'超过了。再看原答的“十立方寸”。':'是水冻成冰后多出来的那一格。');m.value=9;m.oninput()}};
 if(m){
 let begin=null;
 fig.style.touchAction='pan-y';fig.style.cursor='ew-resize';
 const pull=e=>{
   if(!begin)return;
   const dx=(e.clientX-begin.x)/fig.clientWidth,dy=(e.clientY-begin.y)/fig.clientHeight;
   const part=n===40?Math.max(Math.abs(dx),dy):n===2?Math.abs(dy)>Math.abs(dx)?-dy:dx:dx;
   const add=n===2?Math.round(part*6):Math.round(part*285);
   m.value=String(Math.min(+m.max,Math.max(+m.min,begin.value+add)));m.oninput()
 };
 fig.onpointerdown=e=>{if(e.button!==0||!e.isPrimary)return;begin={x:e.clientX,y:e.clientY,value:+m.value};fig.setPointerCapture(e.pointerId)};
 fig.onpointermove=pull;
 fig.onpointerup=e=>{if(!begin)return;pull(e);begin=null;m.onchange?.()};
 fig.onpointercancel=()=>{begin=null}
 }
 const sort=paper.querySelector('.sortType');
 if(sort){
  let from=null;
  sort.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;from=[e.clientX,e.clientY];sort.setPointerCapture(e.pointerId)};
  sort.onpointermove=e=>{if(from)sort.style.transform='translate('+(e.clientX-from[0])+'px,'+(e.clientY-from[1])+'px) rotate(4deg)'};
  sort.onpointerup=e=>{if(!from)return;let dx=e.clientX-from[0];from=null;sort.style.transform='';if(dx>30)act('dropForm','')};
  sort.onpointercancel=()=>{from=null;sort.style.transform=''}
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
function termJob(){
 if(state.part===1){
  const fix=val(46)==='fix';
  const defer=val(46)==='defer',printed=fix||defer?'一兩五錢有餘':'十五兩二錢一分';
  return ['核对样条 · '+(fix?'按复算改答':defer?'照录，合订时再核':'照录，另附校记'),'<div class="proofRows"><span>原刊</span><b>各人應出銀一兩五錢有餘</b><span>样条</span><b>各人應出銀'+printed+'</b></div>',['照此盖印','退回重排'],defer?0:1,46,'a',fix?'你的复算数是十五两二钱一分。':'照录须保留原文，复算数另记。']
 }
 if(state.part===4){
 const pr=val(155)==='promise',gr=val(156)==='promise';
 return ['核对你这一期留下的承诺','验水和玻璃，你给哪一项约了下期？',['只约验水','只约玻璃','两件都约','都没约'],pr?gr?2:0:gr?1:3,156,'a','验水“'+state.answers[155].label+'”，玻璃“'+state.answers[156].label+'”。']
 }
 if(state.part===3){
 const other=columns(4).includes(1062)?1:columns(4).includes(78)?2:0;
 return ['交接第五期的排单','哪份稿件要留给下期版房？',['本期已排完','井下图','校钟'],other,76,'a',printingNote()]
 }
 if(state.part===5)return ['校合订本的索引','福州的瓶塞和粤东的树，放在哪一栏？',['已证为同种','待查实物','已证为异种'],1,208,'a','原刊请何君寄木段和树图。能否断定种属？'];
 if(state.part)return proofJobs[state.part];
 return val(8)==='ask'?['张某只交来问题，末尾排哪枚签？','自来火何以这样便宜？',['已有确答','俟后卷答','原题未刊'],1,8,'q','你的决定是先刊问题，之后再接答。']:['哪一封该暂存，不能混进本期？','创刊号 · 两篇付印，一封待答',['黑猫','自来火','水缸'],1,8,'q','张某问的是低价背后的机器。'];
}
const inscriptions={
 26:[['惟於',0],['格物致知',2],['似覺',1],['無甚相關',3]],
 42:[['想',0],['中國',3],['之南數省',4],['有山林之處',5],['應能',6],['產',1],['此樹',2]],
 51:[['此方',3],['從西書譯出',1],['向未試過',2],['故不能保其必靈',0]],
 69:[['敬求',2],['將',3],['養蜂始末緣由之法',1],['詳細示明',0]],
 77:[['第一',0],['第二',1],['兩題無甚深意',3],['第三題',2],['以意為之',4]],
 113:[['但此洋銀',1],['祇作',2],['四角半',0],['又本館已出來信酒資',3],['八十文',4]],
 155:[['本月之彙編',0],['篇幅已滿',1],['下次再論',2]]
};
const joins={
 73:[[51,'a','待冷則仍得原色'],[73,'a','裂紋幾可不見']],
 64:[[48,'a','水銀過冷則縮'],[64,'q','水銀既凍後，或縮或漲']],
 156:[[155,'a','篇幅已滿，下次再論'],[156,'a','并圖兩張已經備好']],
 179:[[179,'a','而胡君之說亦似乎有理'],[179,'a','不過為隨意說出']],
 208:[[208,'q','但生江溪之間'],[42,'a','有山林之處，應能產此樹']]
};
function markPassage(k){
 if(k===179)return '<div class="evidenceLine">'+joins[k].map(([,side,str],i)=>ui('testKey',str,'segment',i)).join('')+'</div>';
 if(joins[k])return '<div class="joinQuotes">'+joins[k].map(([n,side,str],i)=>'<div>'+ui('locateText','第'+n+'则 '+icon('scan'),'joinLens',n+'-'+side)+ui('testKey',str,'lineToMark',i)+'</div>').join('')+'</div>';
 return '<div class="evidenceLine">'+inscriptions[k].map(([str,i])=>ui('testKey',str,'segment',i)).join('')+'</div>'
}
const suspense={8:'等答稿，看看张某问的事答全了没有',42:'待地方见闻',48:'留意冻住的一刻',51:'留意有人拿旧方来问',69:'替严君留意图说',159:'等下一幅像',173:'留心有无新说'};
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
