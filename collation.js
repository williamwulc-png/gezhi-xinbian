'use strict';
// Compare finished impressions, not the player's transient attempts.
// Read both slots as data without ever loading either into the open game.
// A slot can be overwritten or moved between machines. Match the actual
// impression by its contents, independent of slot number and last-open time.
function editionKey(s){
 const data=JSON.stringify([s.editor,s.cover,s.endnote,s.errata,s.add,
   s.issues.map(b=>[b.note,b.pages.map(p=>[p.k,p.arc,p.drawing])]),
   route.map(k=>s.answers[k]?.id),['corkWord','fireWord','strike','portrait'].map(k=>s.bench?.[k]),
   s.post?.books,s.post?.slips,s.post?.gifts]);
 let key=2166136261;
 for(let j=0;j<data.length;j++)key=Math.imul(key^data.charCodeAt(j),16777619);
 return key>>>0
}
function otherImpressions(){
 return slots.map((s,i)=>s&&i!==active&&s.view==='end'&&s.issues?.length===6?i:-1)
   .filter(i=>i!==-1).sort((a,b)=>slots[b].time-slots[a].time)
}
function keptIn(s,k){
 const i=s.issues.findIndex(b=>b.pages.some(p=>p.k===k));
 if(i===-1){
  for(const [j,b] of s.issues.entries()){
   const linked=b.pages.find(p=>p.paired===k||k===8&&p.k===1008&&p.q);
   if(linked)return [issueTitle(j)+' · '+(k===8?'问答合刊':'附第'+linked.n+'则'),(s.answers[k]?.label||'暂缓')+'。后与《'+linked.title+'》一同刊出。']
  }
  return ['未单独刊出',s.answers[k]?.label||'未刊']
 }
 const page=s.issues[i].pages.find(p=>p.k===k);
 const name=[issueTitle(i),page.decision];
 if(page.paired)name.push('附第'+page.paired+'则');
 if(page.long)name.push('详解');
 const plates=[page.plate,page.plate2].filter(n=>woodFraming[n]);
 const copy=k===201&&page.at?pair(page.a,page.at):[page.summary,page.a&&!page.at?page.a:''].filter(Boolean).join('　');
 return [name.join(' · '),copy,plates,page.frame||'',page.title,!!page.q,!!page.a,page.arc,page.drawing]
}
function parcelSummary(s){
 const box=s.post;
 if(!box||box.books?.length!==4)return ['未配四册',''];
 const lines=postLines(s.issues,box);
 const slips=lines.filter(x=>x.slip).map(x=>x.missing[0]).concat(looseGifts(s.issues,box).map(x=>x.label));
 const missing=lines.filter(x=>!x.full).map(x=>x.name);
 return [box.books.map(i=>SEQ[i]).join('、')+'期　·　'+postCount(lines)+'/7',
  (slips.length?'夹寄'+slips.join('、')+'。':'')+(missing.length?'尚未接全的有'+missing.join('、')+'。':'七组齐备。')]
}
function editionDifferences(a,b){
 const list=[];
 const push=(title,x,y,n=null,i=null)=>{
  if(JSON.stringify(x)!==JSON.stringify(y))list.push({title,x,y,n,i})
 };
 for(const k of route){
  const prev=keptIn(a,k),now=keptIn(b,k);
  push(titleOf(k),prev,now,k,vol(k))
 }
 for(let i=0;i<books.length;i++){
  const head=s=>[s.issues[i].pages[0]?.title||'',s.issues[i].note||''];
  push(issueTitle(i)+' · 卷首与编者按',head(a),head(b),null,i)
 }
 push('震泽 · 寄单',parcelSummary(a),parcelSummary(b));
 const add=s=>[s.add?.split('　')[0]||'未补',s.add?.split('　').slice(1).join('　')||'',extraLeaf(s)?.plates||[]];
 push('卷末补遗',add(a),add(b));
 push('复算校记',['保命会',a.errata],['保命会',b.errata]);
 push('同页两信 · 卷末校记',['验水与玻璃',boundRecord(a)],['验水与玻璃',boundRecord(b)],156,4);
 const imprint=s=>[(s.editor||'未署名')+' · '+s.cover,s.endnote];
 push('题签与题记',imprint(a),imprint(b));
 return list
}
function impressionPane(s,i,entry,changedTitle,k){
 const audit=k===46&&s.answers[46]?.id==='defer'?
  '<p class="recountNote">'+(s.errata?.includes('十五两')?'卷末已补复算':'卷末只列索引')+' · 每人合 15.21 两。</p>':'';
 const [label,words,plates=[],moment,t,,,arc,drawing]=entry;
 const visual=plates.length?'<div class="parallelCuts">'+plates.map(n=>woodLift(n)).join('')+'</div>':
  moment?'<div class="glassCut seen">'+glassPicture(moment==='whole')+'</div>':validStroke(drawing)?'<div class="glassCut seen">'+inkMirror(drawing)+'</div>':arc!=null?'<div class="arcMini">'+fieldArc(arc/100,true)+'</div>':'';
 return '<div class="halfSheet"><small>存档'+SEQ[i]+'　'+esc(s.editor||'未署名')+'</small>'+
  (changedTitle&&t?'<h4>'+esc(t)+'</h4>':'')+'<b>'+esc(label)+'</b>'+visual+
  (words?'<p>'+esc(words)+'</p>':'')+audit+'</div>'
}
panels.collate=l=>{
 const others=otherImpressions();
 if(!others.length||state.view!=='end')return ['两版对读',small('再合订一版，便能在此对读。')];
 const other=others.includes(l.i)?l.i:others[0],s=slots[other];
 const all=editionDifferences(s,state),x=all[l.page]||all[0];
 const alt=others.find(i=>i!==other);
 const start=x?.i!=null?link('rebind','从'+issueTitle(x.i)+'重编',x.i):link('reissue','另编一版');
 const top='<div class="changeHead">'+start+(alt==null?'':link('changePair','换存档'+SEQ[alt]+'来比',alt))+(x?.n?link('record','核对原刊',idOf(x.n)):'')+'</div>';
 const empty=small('存档'+SEQ[other]+'和存档'+SEQ[active]+'的刊文、寄单、卷首与题记相同。');
 if(!x)return ['两版对读',top+empty];
 const titles=x.x[4]!==x.y[4];
 return ['两版对读 · '+all.length+' 处不同',top+
  '<div class="proofScroll parallelBody"><h3 class="pairTitle">'+esc(x.title)+(x.n===201?'　'+trans():'')+'</h3><div class="parallelEdit">'+impressionPane(s,other,x.x,titles,x.n)+impressionPane(state,active,x.y,titles,x.n)+'</div></div>'+
  pager(l,all.length)]
};
panels.reissue=()=>['另编一版',small('原本留存。从下列哪一期接手？合订后可逐处对读两版。')+
 '<div class="copyStart">'+state.issues.map((b,i)=>row('rebind',i,issueTitle(i)+' · '+b.name,b.pages[0].title)).join('')+'</div>'];
