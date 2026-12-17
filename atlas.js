'use strict';
const trails={
 8:['问在首卷，答还没来','等答稿，按原话接回旧问','隔卷续答','张某的第八问和答分列第一、第三卷。'],
 42:['福州问树，原答只说“想”','用粤东来报核对山林','来信明引','何君写明“上年第六卷答福州玻璃瓶塞一問”。产地有别，树种仍未核实。'],
 48:['答了渐冷，冻后呢','查贾君追问的是哪一刻','追问前卷','贾君明说“前卷論此事尚未詳述”。'],
 51:['旧方连原答者也没试过','从新信找出引用的旧方','来信明引','江君开篇点明第七卷的珍珠旧方。'],
 69:['严君要的是做法','替严君找到养蜂的图版','按题追卷','后卷刊有养蜂法，是否因严君而刊尚未可知。'],
 159:['两张画像都从照片转画','排出第三幅像多出的一步','编者对照','编者拿两幅李氏像说明徐像的不同做法。'],
 173:['镜背透花，前答只是假说','找出答者对前说的修订','回顾前答','第179则回看“前卷之答”，胡君写的是转述。']
};
const shortVol=k=>['第二期','第六期','第三期','第四期','第五期','第六期','第六期'][subNo(k)];
const asIcon=n=>art(F(idOf(n)).art);
function traceArt(l){
 const [a,b,label]=sideFor(l.n),t=trails[a],ready=cur()===b,end=done(b),first=state.answers[a];
 const node=(n,name)=>ui([1008,179,190].includes(n)?'locateText':n===1069?'plainScan':'record',asIcon(n)+'<span>'+issueTitle(vol(n))+'　·　'+name+'<strong>'+(n===1069?'《西国养蜂法》及续篇':n===1008?'第三卷的答复':prompts[idOf(n)])+'</strong></span>'+icon('scan'),'branchNode',n===1008?'8-a':[179,190].includes(n)?n+'-a':n===1069?'199,204':idOf(n));
 return [label,node(a,'第'+a+'则')+'<div class="chainCopy"><small>你曾决定</small><b>'+esc(first?.label||'未定稿')+'</b><p>'+t[0]+'</p><i></i></div>'+
 (ready||end?node(b,b>1000?'后续图文':'第'+b+'则'):'<div class="waitNode">'+shortVol(a)+'　·　待后文到馆</div>')+
 '<div class="chit">'+(end?'已合线 · '+t[2]+'<p>'+t[3]+'</p>':(ready?'现在　':'到'+shortVol(a)+'　')+t[1])+'</div>'+
 foot(link('atlas','往来图谱'),mainBtn('resume',ready?'去比对':'回案头'))]
}
function atlasPage(l){
 const layer=l.filter==='real',norm=t=>layer?Math.sqrt(t/205)*88+5:t*17.4+6.5,rows=sides.map(([a,b,label],i)=>{
  const active=done(a),finish=done(b);
  const u=layer?readings[a].qp:vol(a), v=layer?(b===1069?199:readings[idOf(b)][[1008,179,190].includes(b)?'ap':'qp']):vol(b);

  let x=norm(u),y=norm(v);
  return ui(active?'trace':'none','<span>'+label+'<small>'+(active?(finish?trails[a][2]:shortVol(a)+'待查'):'第'+SEQ[vol(a)]+'期见')+'</small></span><span class="threads'+(y-x<15?' offsetDots':'')+'"><i style="left:'+x+'%;width:'+(y-x)+'%"></i><em style="left:'+x+'%">'+(layer?u:a)+'</em><em class="far" style="left:'+y+'%">'+(finish||cur()===b?(layer?v:b===1069?'图':idOf(b)):'?')+'</em></span>','threadRow '+(finish?'resolved':cur()===b?'live':'loose'),a,active?'':'disabled')
 });
 const axis=layer?['1','10','35','75','128','199']:['壹','贰','叁','肆','伍','陆'];
 return ['往来图谱　'+storiesDone()+' / 7','<div class="layerBar">'+ui('trackLayer','六期试编',layer?'':'on','story')+ui('trackLayer','原刊书影',layer?'on':'','real')+'</div>'+
 '<div class="rulerChart"><span>'+(layer?'本地页':'试编期次')+'</span><div>'+axis.map((x,i)=>'<b style="left:'+norm(layer?+x:i)+'%">'+x+'</b>').join('')+'</div></div>'+rows.join('')+small(layer?'圆点为本地书影页码，按页码平方根缩放。“迟来的答复”同一原号，分别见问页与答页。':'点开已系的红线，核对两端的原文。数字为原刊编号。')+
 foot(link('library','原刊库'),mainBtn('resume','回案头'))]
}
const noticeArt=(a,mode)=>{
 if(!prefs.alerts||home)return;
 const s=sideFor(a),el=$('ribbon'),t=trails[a];
 clearTimeout(ribbonTime);el.dataset.v=a;
 el.innerHTML=mark(mode==='end'?'合':mode==='start'?'系':'续')+'<span><small>'+(a===42&&mode==='start'?'福州 · 产地待核':s[2])+' · '+(mode==='start'?shortVol(a):mode==='end'?'已合线':'后文到馆')+'</small><b>'+(mode==='end'?t[2]+'　'+storiesDone()+'/7':mode==='start'?t[0]:t[1])+'</b></span>'+icon('right');
 el.hidden=false;el.classList.remove('slide');void el.offsetWidth;el.classList.add('slide');ribbonTime=setTimeout(()=>el.hidden=true,4250)
};
Object.assign(panels,{atlas:atlasPage,trace:traceArt,trail:atlasPage});
