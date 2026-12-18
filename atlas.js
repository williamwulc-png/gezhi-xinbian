'use strict';
const trails={
 8:['问在首卷，答还没来','对读原问，看漏答了什么','隔卷续答','张某的第八问和答分列第一、第三卷。'],
 42:['福州问树，原答只说“想”','用粤东来报核对山林','来信明引','何君写明“上年第六卷答福州玻璃瓶塞一問”。产地有别，树种仍未核实。'],
 48:['答了渐冷，冻后呢','查贾君追问的是哪一刻','追问前卷','贾君明说“前卷論此事尚未詳述”。'],
 51:['旧方连原答者也没试过','擦看裂纹，核对旧方','来信明引','江君开篇点明第七卷的珍珠旧方。'],
 69:['严君要的是做法','替严君找到养蜂的图版','按题追卷','后卷刊有养蜂法，是否因严君而刊尚未可知。'],
 159:['两张画像都从照片转画','取印徐像，排定图版','编者对照','编者拿两幅李氏像说明徐像的不同做法。'],
 173:['镜背透花，前答只是假说','重看胡君所述的光圈','回顾前答','第179则回看“前卷之答”，胡君写的是转述。']
};
const shortVol=k=>['第二期','第六期','第三期','第四期','第五期','第六期','第六期'][subNo(k)];
const asIcon=n=>art(F(idOf(n)).art);
function traceArt(l){
 const [a,b,label]=sideFor(l.n),t=trails[a],ready=cur()===b,end=done(b),first=state.answers[a];
 const node=(n,name)=>ui([1008,179,190].includes(n)?'locateText':n===1069?'plainScan':'record',asIcon(n)+'<span>'+issueTitle(vol(n))+'　·　'+name+'<strong>'+(n===1069?'《西国养蜂法》及续篇':n===1008?'第三卷的答复':prompts[idOf(n)])+'</strong></span>'+icon('scan'),'branchNode',n===1008?'8-a':[179,190].includes(n)?n+'-a':n===1069?'199,206':idOf(n));
 return [label,node(a,'第'+a+'则')+'<div class="chainCopy"><small>你曾决定</small><b>'+esc(first?.label||'未定稿')+'</b><p>'+t[0]+'</p><i></i></div>'+
 (ready||end?node(b,b>1000?'后续图文':'第'+b+'则'):'<div class="waitNode">'+shortVol(a)+'　·　待后文到馆</div>')+
 '<div class="chit">'+(end?'已合线 · '+t[2]+'<p>'+t[3]+'</p>':(ready?'现在　':'到'+shortVol(a)+'　')+t[1])+'</div>'+
 foot(link('atlas','往来图谱'),mainBtn('resume',ready?'去比对':'回案头'))]
}
function atlasPage(l){
 const layer=l.filter==='real',published=l.filter==='binding';
 const norm=t=>layer?Math.sqrt(t/205)*83+7.5:t*16.8+8;
 const contents=postLines(state.issues,{books:state.issues.map((_,i)=>i),slips:[]});
 const rows=sides.map(([a,b,label],i)=>{
  const active=done(a),finish=done(b);
  const [first,second]=contents[i].sources;
  const u=published?first[0]:layer?readings[a].qp:vol(a);
  const v=published?second[0]:layer?(b===1069?199:readings[idOf(b)][[1008,179,190].includes(b)?'ap':'qp']):vol(b);
  const left=layer?u:a,right=finish||cur()===b?(layer?v:b===1069?'图':idOf(b)):'?';
  const x=norm(u),y=norm(v);
  let graph='';
  if(published&&u==null&&v==null)graph='<span class="notPress">尚未刊印</span>';
  else if(published&&u!=null&&u===v)graph='<em class="sameLeaf" style="left:'+x+'%">'+(a===8?'8问答':a+'·'+right)+'</em>';
  else graph=(u!=null&&v!=null?'<i style="left:'+Math.min(x,y)+'%;width:'+Math.abs(y-x)+'%"></i>':'')+
   (u!=null?'<em style="left:'+x+'%">'+left+'</em>':'')+(v!=null?'<em class="far" style="left:'+y+'%">'+right+'</em>':'');
  const tag=published?(u==null?'前件未刊':v==null?'待印续件':u===v?'同册刊出':first.length>1?'后卷再附前件':trails[a][2]):active?(finish?trails[a][2]:shortVol(a)+'待查'):'第'+SEQ[vol(a)]+'期见';
  return ui(active?'trace':'none','<span>'+label+'<small>'+tag+'</small></span><span class="threads'+(Math.abs(y-x)<14&&x!==y?' offsetDots':'')+'">'+graph+'</span>','threadRow '+(finish?'resolved':cur()===b?'live':'loose'),a,active?'':'disabled')
 });
 const axis=layer?['1','10','35','75','128','199']:['壹','贰','叁','肆','伍','陆'];
 const tabs=[['story','到馆期次'],['binding','我的刊本'],['real','原刊书影']].map(([v,t])=>ui('trackLayer',t,(layer?'real':published?'binding':'story')===v?'on':'',v)).join('');
 return ['往来图谱　'+storiesDone()+' / 7','<div class="layerBar">'+tabs+'</div>'+
 '<div class="rulerChart"><span>'+(layer?'本地页':published?'刊印期次':'到馆期次')+'</span><div>'+axis.map((x,i)=>'<b style="left:'+norm(layer?+x:i)+'%">'+x+'</b>').join('')+'</div></div>'+rows.join('')+small(layer?'圆点是本地书影页码。按页码平方根缩放，便于区分相邻页。':published?'按你的刊本标出前后件首次出现的期次。方签表示两件同册，夹笺另见寄单。':'按游戏里的收件次序排列，数字是原刊则号。点一路看前后件。')+
 foot(link('library','原刊库'),mainBtn('resume','回案头'))]
}
function locateNotice(){
 const el=$('ribbon'),pin=$('pins').querySelector('.nowTask');
 if(!pin||el.hidden)return;
 const r=pin.getBoundingClientRect();
 if(!r.width||!r.height){el.hidden=true;return}
 el.style.left=(r.left+scrollX+r.width/2)+'px';
 el.style.top=(r.top+scrollY+Math.max(0,(r.height-60)/2))+'px';
 el.style.width=r.width+'px';
 el.classList.toggle('slimNote',r.height<61)
}
window.addEventListener('resize',locateNotice);
const noticeArt=(a,mode)=>{
 if(!prefs.alerts||home)return;
 const s=sideFor(a),el=$('ribbon'),t=trails[a];
 clearTimeout(ribbonTime);el.dataset.v=a;
 el.innerHTML=mark(mode==='end'?'合':mode==='start'?'系':'续')+'<span><small>'+(a===42&&mode==='start'?'福州 · 产地待核':s[2])+' · '+(mode==='start'?shortVol(a):mode==='end'?'已合线':'后文到馆')+'</small><b>'+(mode==='end'?t[2]+'　'+storiesDone()+'/7':mode==='start'?t[0]:t[1])+'</b></span>'+icon('right');
 el.hidden=false;locateNotice();el.classList.remove('slide');void el.offsetWidth;el.classList.add('slide');ribbonTime=setTimeout(()=>el.hidden=true,3400)
};
Object.assign(panels,{atlas:atlasPage,trace:traceArt,trail:atlasPage});
