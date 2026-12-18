'use strict';
const heading=(s,k='')=>'<h2>'+s+'</h2>'+(k?'<p class="lede">'+k+'</p>':'');
const progressOf=b=>b.view==='end'?(b.cover+'本 · '+(b.post?.books?.length===4?'寄本 '+postCount(postLines(b.issues,b.post))+'/7':'已合订')):b.issues.length===6?'合订中':issueTitle(b.part)+'　'+books[b.part][0];
function intent(){
 const k=cur(),guide=state.guide;
 if(state.view==='letter')return guide&&k===1?'读信，试着抚摸猫背':tasks[k][0];
 if(state.view==='activity')return k===46?'拨算盘，核对总额':k===78?'把午炮拨到钟声之间':k===76?'试排两种篇幅':k===208?'对读山林与江溪':'核对手边材料';
 return ({ink:'按住字帖，向右运笔',answer:k===1?'收下第一份答稿':'决定这份稿件的去处',layout:'选头篇，排目录',proof:state.part===4?'给杨君留出三册':'选四册寄往震泽',press:state.part?'写下编者按，再回到排版':'落编者按，盖印付印',printed:state.part===5?'整理六期，准备合订':'收好刊物，开下一期',errata:'核定校记和未决事项',supplement:'择一份材料补遗',closing:'定封色，署名题记',sew:'沿书脊落针装订',end:'翻阅自己的合订本'})[state.view]||''
}
const specials=[46,63,64,76,78,73,179,190,208,173,201,204,239,155,156,159,62,69,113,77,1062,1069,1156];
const captions={162:'钻地觅煤',163:'探煤钻具',165:'井下采煤',197:'旧文上页',198:'旧文下页',199:'《西国养蜂法》',204:'养蜂法续',206:'蜂房 · 依文今绘',176:'炉边吹瓶',178:'轮磨玻璃',213:'李中堂像',214:'李壬叔像',215:'徐雪村像'};
const comparisons=[64,73,156,179,208];
const samples={editor:['沪上散人','江南读者','书院小编'],note:['存此一问，俟后考。','诸说并存，以待来函。','图文互证，便于查考。'],endnote:['愿读者各以所见相告。','六期问答，存疑亦存真。','一人发问，众人求解。']};
function pickText(id){
 return '<div class="samples">'+link('preset',id==='editor'?'点选笔名':'选用短句',id)+link('cleartext','清空',id)+'</div>'
}
