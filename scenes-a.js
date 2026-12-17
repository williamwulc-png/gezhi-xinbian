/* Fourteen original interactive illustrations after the questions in 互相问答.
 * The scenes interpret the printed observations. They are not period documents. */
(() => {
  'use strict';
  const ink='#242d29', teal='#326c69', pale='#f5e8c7', red='#b7482d', gold='#d7a74d',
    cream='#fff7dc', sea='#94b5a3', ochre='#a17144', mist='#d3d8b7', dark='#234a49', umber='#7d4632', brown='#563426',
    hatch='url(#@h)', white='url(#@s)', pat='url(#@t)', grain='url(#@g)';
  let seed=337;
  const rnd=()=>(seed=48271*seed%2147483647)/2147483647;
  const rand=(x,y)=>Math.round(x+(y-x)*rnd()), N=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('');
  const g=(tf,content,more='')=>'<g transform="'+tf+'" '+more+'>'+content+'</g>';
  const put=(x,y,s,content,r=0)=>g('translate('+x+' '+y+') rotate('+r+') scale('+s+')',content);
  const reveal=(content)=>'<g class="revealed">'+content+'</g>', before=(content)=>'<g class="before">'+content+'</g>';
  const tint=(o,content)=>'<g opacity="'+o+'">'+content+'</g>';
  const attr=(f,c,w)=>' fill="'+(f||'none')+'" stroke="'+(c||'none')+'" stroke-width="'+w+'"';
  const d=(a,f='',c=ink,w=1.7)=>'<path d="'+a+'"'+attr(f,c,w)+'/>';
  const r=(x,y,w,h,f,c=ink,b=1.7,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"'+attr(f,c,b)+'/>';
  const o=(x,y,rx,ry,f,c=ink,w=1.7)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+attr(f,c,w)+'/>';
  const dot=(x,y,r,f,c='',w=1)=>o(x,y,r,r,f,c,w);
  const path=(a,c=ink,w=1.3)=>d(a,'',c,w);
  const thin=(a,c=ink)=>path(a,c,.85);
  const carved=(a,f,c=ink,w=2,h=hatch)=>d(a,f,c,w)+d(a,h,'');
  const line=(x,y,a,b,c=ink,w=1)=>path('M'+x+' '+y+'L'+a+' '+b,c,w);
  const grad=(id,a,b,extra='',axis='x2="0" y2="1"')=>'<linearGradient id="@'+id+'" '+axis+'><stop stop-color="'+a+'"/>'+extra+'<stop offset="1" stop-color="'+b+'"/></linearGradient>';
  const mid=c=>'<stop offset=".44" stop-color="'+c+'"/>';
  const style='<defs><pattern id="@h" width="6" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><path stroke="#23271f" stroke-width=".8" opacity=".42" d="M1 0v8"/></pattern>'+
  '<pattern id="@s" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(56)"><path stroke="#fff4ce" stroke-width=".5" opacity=".32" d="M1 0v5"/></pattern>'+
  '<pattern id="@t" width="26" height="24" patternUnits="userSpaceOnUse"><path fill="none" stroke="#f7d899" stroke-width=".9" opacity=".5" d="M0 12Q13 -8 26 12Q13 32 0 12M0 0Q13 20 26 0M0 24Q13 4 26 24"/></pattern>'+
  '<pattern id="@g" width="97" height="73" patternUnits="userSpaceOnUse"><g opacity=".14">'+N(88,i=>line(rand(0,95),rand(0,72),0,0).replace(/L0 0/,'l'+rand(1,4)+' '+rand(-1,1)))+'</g></pattern>'+
  grad('sky','#8ebdb3','#f7e5ba',mid('#e4debb'))+grad('wood','#c78952','#854730')+grad('night','#152b31','#488788')+
  grad('metal','#6b9692','#365e62',mid('#fff7d2'),'x2="1" y2=".06"')+grad('wall','#e8c58a','#ab6543')+
  grad('glass','#173d39','#233a38',mid('#5c9786'),'x2="1" y2=".06"')+
  '<radialGradient id="@pearl" cx=".3" cy=".26" r=".71"><stop stop-color="#fff"/><stop offset=".48" stop-color="#f3e6ca"/><stop offset=".88" stop-color="#c8b295"/><stop offset="1" stop-color="#eee6cc"/></radialGradient>'+
  '<radialGradient id="@lit"><stop stop-color="#ffe891" stop-opacity=".85"/><stop offset="1" stop-color="#ffbf35" stop-opacity="0"/></radialGradient></defs>';
  const sky='url(#@sky)',wood='url(#@wood)',wall='url(#@wall)',night='url(#@night)',metal='url(#@metal)',glass='url(#@glass)',lit='url(#@lit)',pearl='url(#@pearl)';
  const full=f=>r(-5,-5,610,370,f,'');
  const knot=(x,y,rr=0)=>put(x,y,1,path('M-2 20l6 -11 -6 -6 -7 7 7 7 8 -8 -6 -8M0 2l10 6 -6 6 -7 -7 5 -5M-2 18q-7 9 1 24 7 -19 -3 -20M-2 22v17',gold,2),rr);
  const shadow=(x,y,a,b)=>tint(.30,o(x,y,a,b,ink,''));
  const sun=(x,y,n)=>dot(x,y,n,'#cb603d')+o(x,y,n+4,n+4,'',pale,.9);
  const clouds=(x,y,s=1,c=cream)=>put(x,y,s,tint(.87,d('M0 0L60 -4C40 -6 45 -14 58 -12Q76 -32 103 -18Q117 -28 132 -10Q149 -10 142 -5L200 -4 121 1 171 4 61 7 96 1Z',c,'')+path('M50 -20q16 -17 41 -7M106 -24q18 -8 31 9M13 4h38M147 0h29',c)));
  const peak=(x,y,s,f)=>put(x,y,s,d('M-70 35L-48 24 -33 5 -22 2 -17 -14 -5 -25 7 -56 19 -69 30 -94 38 -86 40 -65 53 -49 53 -40 62 -28 63 -16 78 4 108 28 116 33Z',f,dark,1)+
  d('M30 -94L19 -52 24 -58 17 -22 12 -19 10 -3 -9 17 19 -5 29 -33 36 -38 43 -9 61 -2 38 -64 30 -71Z',hatch,'')+thin('M27 -74l-3 22 -12 19 -6 24M34 -58l14 19 4 13M-17 5L-4 0 4 -8M8 -44l4 -4 5 -12M11 -14L-2 3 -25 15',teal)+
  N(20,i=>dot(rand(-32,57),rand(4,18),rand(1,3),dark)));
  const hills=(y,s=1)=>tint(.57,N(7,i=>peak(i*111-46,y+rand(-17,7),s*rand(70,124)/100,i%3?sea:mist)))+d('M-5 '+y+'q95 -15 164 1t136 4 322 -14v48h-622Z',mist,'');
  const bird=(x,y,s)=>put(x,y,s,d('M-18 -7Q-10 -8 0 0Q5 -10 17 -13Q5 -6 1 4Q-6 -4 -18 -7Z',ink,ink,.8));
  const flock=(x,y)=>bird(x,y,1)+bird(x-49,y-8,.69)+bird(x-27,y+15,.55);
  const water=y=>r(-5,y,610,370-y,sea,'')+N(58,i=>line(rand(-20,595),y+rand(0,Math.floor((362-y)*.75)),0,0,i%4?pale:teal,1.3).replace('L0 0','h'+rand(9,65)));
  const canopy=(x,y,s,f)=>put(x,y,s,d('M-23 3Q-28 -6 -16 -8Q-12 -16 -5 -11Q4 -18 9 -11Q18 -12 20 -4Q29 -1 23 5Q10 11 3 8Q-9 14 -23 3Z',f,ink,1)+d('M-23 2q20 10 46 1q-9 9 -20 5Q-9 14 -23 2Z',hatch,'')+N(21,()=>dot(rand(-17,17),rand(-6,5),.75,ink)));
  const pine=(x,y,s)=>put(x,y,s,d('M-7 1Q-4 -41 10 -58L-6 -50 0 -55 11 -63 15 -96 9 -114 19 -99 31 -118 19 -87 16 -66 36 -80 18 -61Q4 -36 4 -1Z',brown,ink,2)+path('M0 -12Q1 -29 10 -49',ochre)+canopy(-5,-55,.83,sea)+canopy(43,-82,1,dark)+canopy(-2,-99,1.1,teal)+canopy(27,-118,1.25,teal));
  const roof=(x,y,s,snow=false)=>put(x,y,s,
    d('M-65 -6Q-31 -2 -8 -27H9Q36 -2 65 -6L52 2H-51Z',snow?cream:teal,ink,1.9)+
    N(17,i=>line((i-8)*1.25,-23,(i-8)*7.2,-1,i%3?ink:mist,.77))+
    d('M-65 -6Q0 2 65 -6L53 2H-53Z',dark,ink,1.3)+path('M-65 -6Q0 2 65 -6M-14 -29q12 5 28 0',snow?cream:gold,2)+r(-51,2,102,4,umber));
  const house=(x,y,s,snow=false)=>put(x,y,s,r(-48,-33,96,38,cream)+r(-34,-30,27,22,dark)+N(4,i=>r(-31+6*i,-28,2,19,sea,''))+r(17,-29,19,33,umber)+path('M-44 -33v37M-40 -33v37M10 -33V2M41 -33v37',brown,2.4)+roof(0,-34,1,snow));
  const desk=y=>r(-6,y,612,365-y,wood)+N(50,i=>path('M'+rand(-10,610)+' '+rand(y+2,359)+'q60 2 135 -1t171 3',i%3?umber:gold,.7))+
    line(-6,y+5,605,y+5,gold,1.8);
  const rail=(y,f=umber)=>r(-5,y,610,12,f)+r(-5,y+15,610,6,brown)+N(12,i=>r(i*55-9,y+21,8,200,f));
  const lattice=(x,y,w,h,clr=umber)=>put(x,y,1,r(0,0,w,h,clr)+r(5,5,w-10,h-10,pale)+N(Math.floor(w/17),i=>r(10+17*i,5,4,h-10,clr,ink,1))+N(4,i=>r(4,12+i*(h-26)/3,w-8,5,clr,ink,1)));
  const bamboo=(x,y,s,rot=0,c=dark)=>put(x,y,s,N(5,i=>put(0,-i*60,1,d('M-5 2Q-3 -32 -6 -59H5Q3 -30 5 2Z',c,ink,1)+thin('M-6 -55H5M-2 -48v36',sea)+
    (i?N(5,j=>put(0,-48,1,d('M0 0 Q7 -57 23 -74Q24 -38 0 0',j%2?teal:c,ink,.8)+thin('M2 -6L16 -47',sea),i%2?j*17+12:-j*16-31)):''))),rot);
  const snow=()=>act('snow',N(85,i=>dot(rand(0,600),rand(0,244),rand(7,23)/10,cream)));
  const beam=(x,w=30)=>r(x,-4,w,380,wood)+r(x+3,-4,w*.2,380,brown,'')+line(x+w-3,-3,x+w-3,366,gold,1.7);
  const star=(x,y,s)=>put(x,y,s,d('M0 -30L4 -5 21 -14 8 0 28 4 6 7 11 23 0 10 -12 27 -6 5 -24 3 -8 -3 -17 -17 -3 -6Z',cream,gold,1.8)+dot(0,0,4,'#fff'));
  // Movement stays inside the play area. Meter readings are set by the game controller.
  const act=(name,pic)=>'<g class="etch-'+name+'">'+pic+'</g>';
  const motion=String.raw`<style>
  .plateau .etch-lid{opacity:0;transform-origin:421px 120px}
  .plateau .etch-lhr{transform:rotate(calc(56deg * var(--u, 0)))}
  .plateau .etch-rhr{transform:rotate(calc(-43deg * var(--u, 0)))}
  .plateau .etch-frozen{transform:translateY(calc(-7px * var(--u, 0)))}
  .plateau.seen .etch-frozen{transform:translateY(-7px)}
  @media (prefers-reduced-motion:no-preference){
    body:not(.still):not([data-play="answer"]) .plateau .etch-lid{animation:etchBlink 3s 2}
    body:not(.still):not([data-play="answer"]) .plateau .etch-snow{animation:etchFlake 3s ease-in-out 2 alternate}
    body:not(.still):not([data-play="answer"]) .plateau .etch-bees{animation:etchFly 2.7s ease-in-out 2 alternate}
    body:not(.still):not([data-play="answer"]) .plateau.seen .etch-flare{animation:etchFlash .28s ease-in-out 2 alternate;transform-origin:285px 100px}
    body:not(.still):not([data-play="answer"]) .plateau.seen .etch-spin{animation:etchWheel .52s ease-out both}
    body:not(.still):not([data-play="answer"]) .plateau.seen .etch-open{animation:etchOpen .42s cubic-bezier(.25,.72,.25,1) both}
    body:not(.still):not([data-play="answer"]) .plateau.seen .etch-pull{animation:etchPull .4s ease-out both}
    body:not(.still):not([data-play="answer"]) .plateau.seen .etch-fall{animation:etchDrop .46s ease-out both;transform-origin:0 39px}
  }
  @keyframes etchBlink{0%,89%,94%,100%{opacity:0;transform:scaleY(.1)}90%,92%{opacity:1;transform:scaleY(1)}}
  @keyframes etchFlash{from{opacity:.7;transform:scale(.85)}to{opacity:1;transform:scale(1.05)}}
  @keyframes etchWheel{to{transform:rotate(45deg)}}
  @keyframes etchFlake{from{transform:translate(-4px,-9px)}to{transform:translate(9px,17px)}}
  @keyframes etchFly{0%{transform:translate(-5px,-9px)}45%{transform:translate(8px,0)}to{transform:translate(-4px,6px)}}
  @keyframes etchPull{from{transform:translate(-97px,19px)}}
  @keyframes etchOpen{from{transform:translateY(80px)}}
  @keyframes etchDrop{from{transform:translateY(-91px)}}
  </style>`;
  const make=(id,pic)=>('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">'+style+pic+full(grain)+'</svg>').replaceAll('@','m'+id+'_').replace('</defs>','</defs>'+motion);
  const scenes={};

  // The backward stroke is visible in the broken contour of the fur.
  const cat=()=> d('M209 239Q142 240 129 183C115 131 151 94 117 63C83 29 33 56 49 91C61 111 88 100 85 83Q86 69 97 81C112 107 72 154 91 209Q111 277 207 278Z',ink,'#131b1d',3)+
    d('M205 253Q100 252 106 170Q133 206 147 200Q148 235 205 253Z','#101c1d','')+
    path('M55 85Q46 53 89 52Q144 60 117 146M105 117Q79 199 128 237','#73918a',2.1)+
    N(11,i=>path('M'+(125+i*4)+' '+(221+i*3)+'l-5 10',teal,1.3))+
    d('M169 257Q147 227 162 185Q176 146 221 137L211 131 235 131 223 122 253 128 247 119 293 125 279 116 320 122 310 113 352 120 337 108 377 117Q420 123 448 167Q460 218 432 252L467 272C480 277 477 288 464 289L407 287Q386 287 371 257Q329 258 296 250C320 259 322 276 297 276H259Q283 280 278 293Q274 302 249 300H179Q163 300 154 285Z',ink,'#121c1b',3.4)+
    d('M155 284Q192 292 242 278L222 270Q288 257 247 197Q271 199 302 237Q346 239 407 196Q390 240 405 266L425 281Q386 289 372 257L288 247Q312 269 292 270L243 275Q264 283 269 299L192 297Z','#14201e','')+
    path('M157 207Q164 152 224 144M239 158Q262 168 268 204M194 236Q212 256 254 271L220 272M265 296q7 -10 -9 -16M251 297q6 -9 -8 -16M396 222Q409 265 445 268M458 289q5 -10 -8 -16M443 287q1 -8 -8 -14','#738d81',1.9)+
    N(33,i=>put(rand(188,346),rand(144,201),rand(6,14)/10,thin('M0 0q9 -1 15 7','#56817b'),rand(-20,61)))+
    path('M228 136l42 1 -9 -9 47 6 -6 -8 43 4M325 119L362 124 358 119 387 133',sea,1.2)+
    d('M376 151Q393 208 455 189L451 201Q395 221 369 159Z',red,ink,2)+path('M375 159Q399 211 451 195',gold,1.8)+
    dot(431,212,11,gold,ink,2)+path('M423 208Q431 212 440 209M430 215l2 6')+
    d('M357 120Q341 62 358 37Q391 56 405 82Q426 78 443 85Q458 49 478 41Q495 81 480 130L492 141 481 142 491 150 479 152Q466 183 427 190Q379 187 359 161L340 156 355 151 342 143 357 140 349 130Z',ink,'#16211e',3)+
    d('M355 46Q351 85 364 106L370 91 374 99 380 87 392 83Q373 56 355 46M475 51Q485 91 475 110L471 100 466 105 463 91 451 89Q459 67 475 51','#a36550',brown,1.8)+
    thin('M358 63L372 84 368 71 378 84M475 65L466 88 475 78 472 92',pale)+
    d('M379 107Q404 100 415 129Q388 138 379 107M465 108Q443 100 433 129Q457 135 465 108',gold,'#0c1719',2.5)+
    o(399,118,3.5,12,ink,'')+o(447,118,3.5,12,ink,'')+dot(393,114,3.1,cream)+dot(441,114,3.2,cream)+
    path('M380 101Q404 93 413 108M439 102Q451 94 464 102M423 89v16M416 88l3 13M432 89l-4 12','#728a77',1.85)+
    act('lid',o(399,119,21,15,ink,'')+o(447,119,21,15,ink,'')+path('M382 118Q401 129 414 117M433 117Q450 129 463 118',sea,1.6))+
    d('M415 142Q423 138 431 142L423 149Z','#e19c76','')+
    path('M423 149Q413 162 405 152M423 149Q432 162 441 152M414 165Q423 170 431 164','#e9c89e',1.5)+
    path('M396 145Q362 135 326 147M394 151Q358 150 334 167M403 156Q364 164 352 181M449 144Q481 131 521 143M448 151Q496 149 522 165M443 156Q486 162 502 184',pale,1.3);
  scenes[1]=make(1,full(night)+dot(187,62,48,pale)+tint(.36,clouds(9,77,1.3,sea)+clouds(270,39,1.4,sea))+
    tint(.57,house(95,194,1.54,true)+pine(225,215,.81)+house(357,155,.86,true)+house(471,175,.74,true)+pine(559,240,1.34))+
    snow()+rail(197)+lattice(-34,-16,110,250)+lattice(526,-24,100,270)+beam(70,23)+beam(514,23)+desk(238)+
    put(84,317,1,r(-80,-30,165,33,pale)+r(-80,-32,165,20,teal)+r(-80,-34,165,4,dark)+N(5,i=>r(-73+i*29,-32,4,24,gold)),-14)+
    shadow(296,277,199,31)+cat()+
    reveal(act('flare',o(283,113,93,69,lit,'')+star(259,105,.62)+star(310,89,.8)+star(228,76,.3)+star(278,48,.3)+star(343,108,.32)+
      path('M222 110l-15 -9 11 -4 -27 -11M253 82L237 66M278 94l-2 -24 8 9 10 -27M324 73l7 -13M310 117l-20 -10',gold,2.3)))+
    put(570,307,.9,d('M-35 -46H30L22 -4Q0 14 -24 -3Z',teal)+o(-2,-45,35,11,pale)+o(-3,-44,27,7,brown)+path('M-24 -36Q5 -25 23 -36M-20 -9Q3 0 17 -9',gold,2)+path('M-5 -62q-24 -14 -1 -27t-1 -30',cream,1.4)));
  const jar=(x,y,s,split=false)=>put(x,y,s,shadow(12,186,124,20)+
    carved('M-108 2Q-133 96 -72 169Q-65 197 4 193Q75 193 79 161Q132 80 107 3Z',glass,ink,2.8)+
    d('M-91 33Q-104 93 -61 148Q-75 82 -62 40Z','#81a294','')+
    d('M-107 32Q-118 75 -89 114L-95 71 -88 89 -96 42ZM19 51Q64 46 86 38Q99 85 58 130L73 56Z',white,'')+
    path('M-93 62Q-94 89 -80 110M-81 120L-73 131M-67 173Q0 200 72 166M-101 108Q4 151 99 108M-99 112Q3 158 96 112',sea,2)+
    path('M-111 61Q7 104 111 61M-109 65Q7 108 109 65M-104 41Q7 82 104 41',gold,2)+
    N(18,i=>dot(-105+i*12,69+19*Math.sin(i/17*Math.PI),1.8,gold))+
    d('M-119 -1V10C-117 47 112 46 120 9V-2Z',teal)+o(0,-1,120,29,dark,ink,3)+o(0,-1,108,24,sea,ink,2)+
    act(split?'frozen':'static',
    d('M-104 1L-71 -16 -22 -22 16 -26 67 -19 99 -10 108 1 93 8 54 18 3 21 -48 18 -93 9Z','#cfdfce',teal,1.8)+
    d('M-103 1L-40 3 -16 -18 9 2 38 -3 27 16 -39 15Z',cream,'')+
    path('M-85 2l35 -5 8 -13 16 8 28 -3 14 10 33 -4 14 -9M-30 13L-2 4l-24 -12M52 14L92 -3',teal,1.13))+
    path('M-114 -8Q-107 -20 -76 -22M-96 14Q-49 29 -24 28M28 28Q78 27 100 13M-81 18v19M-71 21v11M85 17v13',cream,4.5)+
    (split?reveal(d('M20 0L17 34 40 55 24 70 43 111 35 127 23 142 38 160 31 191 26 163 10 145 26 122 12 95 18 75 10 68 23 52 9 38Z',ink,ink,2)+
      path('M11 0L9 33 24 51 9 65 15 88 9 96 26 121 11 142 26 164 22 188M16 86L-3 100 -8 96 -23 113M41 110l20 -10 7 -14 25 -20',cream,2.8)+
      path('M-23 115L-8 101 -3 104 17 91M36 116L64 102 70 88 89 71',ink,2.4)+
      d('M111 152l31 -27 15 40 -34 2ZM-117 183l24 -19 12 25Z',teal)+d('M111 152l31 -27 -15 33ZM-117 183l24 -19 -13 22Z',sea)):''));
  const courtyard=()=>full(sky)+sun(452,52,34)+hills(123,.92)+flock(381,36)+house(96,130,1.9,true)+house(535,112,.9,true)+pine(474,173,1.1)+
    r(-6,124,615,111,mist)+r(-5,121,610,11,dark)+r(-6,118,611,5,cream)+N(4,i=>lattice(-8+i*174,143,78,65,dark))+
    d('M-1 218Q129 204 215 222T401 227Q546 201 606 212V368H-4Z',cream,teal)+
    N(36,i=>line(rand(1,530),rand(250,356),0,0,sea,1).replace('L0 0','h'+rand(7,68)));
  scenes[2]=make(2,courtyard()+bamboo(33,240,.98,9)+jar(84,171,.55)+jar(526,151,.63)+snow()+
    jar(315,95,1.18,true)+d('M-8 324Q32 316 62 322T183 329L226 361H-7Z',sea,teal,1)+
    path('M85 315l-12 -26M94 317L109 291M99 329l27 -29M545 322l34 -37M546 314l2 -21M537 325l-13 -23',teal,3));
  const cog=(x,y,s)=>put(x,y,s,act('spin',N(18,i=>put(0,0,1,r(-6,-78,12,18,teal),20*i))+
    dot(0,0,68,teal,ink,3)+dot(0,0,63,hatch,sea,2)+dot(0,0,52,dark,ink,3)+
    N(8,i=>put(0,0,1,r(-5,-53,10,47,gold,ink,1.8,2),45*i))+dot(0,0,17,teal,ink,2)+dot(0,0,11,metal)+dot(0,0,4,ink)));
  const matches=()=>r(0,0,305,127,ochre)+r(7,6,291,115,brown)+
    N(12,i=>r(9,10+i*9,260,7,cream,umber,1.3)+o(268+(i%2)*9,13+i*9,17,5.3,red,brown,1.3)+thin('M263 '+(12+i*9)+'h10',gold))+
    r(-8,-6,152,140,red,ink,3)+r(0,0,135,126,gold)+r(5,6,125,114,teal)+r(11,12,113,102,pat,cream,1)+dot(67,63,45,pale,ink,2)+
    d('M67 99Q32 91 42 57Q43 69 55 71Q47 39 77 24Q66 49 81 56Q91 47 89 43Q111 88 67 99Z',red)+
    d('M67 95Q49 88 58 75Q61 82 66 78L69 55Q93 89 67 95Z',gold,'')+
    r(-8,132,152,20,teal,ink,2)+r(144,128,161,19,ochre,ink,2)+N(5,i=>line(150,131+i*3,300,131+i*3,umber));
  const match=(x,y,s,rot)=>put(x,y,s,r(-6,0,12,187,pale,ink,2)+r(-4,0,3,185,gold,'')+o(0,-5,10,21,red,ink,2)+path('M-5 -12l2 -7',gold,2),rot);
  scenes[8]=make(8,full(wall)+lattice(-10,-90,621,245)+N(4,i=>r(33+i*169,-5,15,230,wood))+
    r(-6,152,610,68,dark)+path('M-1 157h600M-1 164h600',gold,2)+path('M-5 32L303 79M-5 144L288 116',brown,8)+
    cog(74,83,1.48)+cog(242,54,.83)+cog(527,67,1.2)+r(288,0,183,28,wood)+r(301,20,11,191,metal)+r(444,20,11,191,metal)+
    r(317,19,120,191,brown)+reveal(r(319,47,116,122,umber)+N(14,i=>r(321+8*i,62,6,104,pale,ink,1)+o(324+8*i,158,4,9,red,ink,1))+path('M318 88h118M318 145h118',teal,9))+
    before(cog(376,98,.88))+r(293,34,169,20,teal)+r(294,181,167,21,teal)+
    N(4,i=>dot(i%2===0?303:450,i<2?44:191,4,gold,ink,1))+desk(215)+
    shadow(248,314,215,26)+put(56,196,1.03,matches(),-11)+match(486,169,.92,33)+match(545,208,.85,38)+
    reveal(o(485,147,71,78,lit,'')+d('M484 163Q458 155 464 128L470 139Q463 114 490 92Q479 121 500 131L503 119Q518 161 484 163Z',gold,red,2)+d('M485 160Q470 153 483 126Q483 141 496 144Q501 154 485 160Z',cream,'')));

  const blossom=(x,y,s,f=red)=>put(x,y,s,N(5,i=>put(0,0,1,d('M0 0Q-18 -15 -8 -24Q-1 -30 7 -24Q18 -14 0 0Z',f,umber,1.5)+thin('M-4 -7l-2 -11M2 -8l4 -10',pale),i*72))+dot(0,0,5,gold)+N(7,i=>put(0,0,1,dot(0,-9,2,gold),i*52)));
  const plum=()=>d('M-3 4Q39 17 61 54L135 79 194 70 136 81 185 119 151 100 131 89 143 143 133 120 122 85 64 68 81 106 53 63 25 55 48 53 -7 25Z',brown,ink,2)+
    path('M2 16L35 34 64 60 120 80M24 39L61 63 70 84',ochre,1.45)+
    N(11,i=>blossom([44,65,130,107,84,163,172,17,117,91,62][i],[36,90,78,101,47,111,73,53,65,71,64][i],[.5,.67,.9,.48,.36,.57,.47,.44,.52,.42,.34][i],i%4?red:pale));
  const brush=(x,y,s,rot)=>put(x,y,s,r(-7,2,14,249,gold,ink,2,5)+r(-6,18,5,208,ochre,'')+
    r(-8,213,16,40,brown,ink,1.8,2)+r(-7,8,14,19,red)+path('M-7 221H7M-7 227H7M-5 15H5',gold,2)+
    d('M-6 252Q-16 273 1 307Q0 301 8 287Q14 275 6 252Z',pale)+d('M-9 267Q-7 276 -2 271L0 284Q3 270 9 277L1 307Q-6 294 -9 267Z',ink,ink,1)+
    thin('M-6 259l1 19M-3 258l1 19M1 258v27M5 255l1 15',ochre)+path('M-2 2q-10 -22 1 -16t4 15',red,2),rot);
  const scroll=(x,y,s,ang)=>put(x,y,s,shadow(0,152,87,4)+r(-62,-144,124,300,pale,ink,1.9)+
    r(-56,-135,112,283,'',red,.95)+N(10,i=>line(-50+i*11,-135,-50+i*11,147,'#c5805a',.76))+
    r(-71,-146,142,9,wood,ink,1.2,2)+r(-71,151,142,9,wood,ink,1.2,2),ang);
  const wax=(x,y,s)=>put(x,y,s,d('M0 -26L12 -24 20 -15 26 -9 25 10 21 17 10 23 -5 26 -18 21 -23 11 -27 -5 -15 -21Z',red,brown,1.3)+dot(0,0,20,'#992d25','#ed9670',1.4)+blossom(0,0,.58,red));
  const note=(s=1)=>put(0,0,s,r(-113,-90,226,197,pale,ink,1.8)+r(-102,-79,205,175,'',red,1.4)+N(16,i=>line(-96+i*12.75,-78,-96+i*12.75,95,'#d19c73',1))+
    path('M-101 -70H103M-101 86H103',red,.9));
  const tray=()=>r(-16,10,633,341,dark,ink,3,5)+r(-15,17,630,328,pat,ochre,2,5)+r(22,31,556,298,teal,gold,2.6,3)+r(28,37,544,286,hatch,gold,.85,2);
  scenes[26]=make(26,desk(-5)+tray()+plum()+put(108,237,.65,r(-78,-111,156,212,brown)+r(-72,-105,144,200,dark,ink,1,15)+
    o(0,-36,62,60,ink,ochre,2)+o(0,-33,56,53,'#171d1b',teal)+path('M-42 -56Q-27 -82 9 -78M-50 -47l-2 5',sea,2)+
    d('M-48 62L-53 41Q-26 15 1 51Q28 16 53 39L48 70Z',metal,ink,2),-15)+
    put(311,194,1,shadow(18,69,154,65)+r(-140,-68,280,161,wall,ink,2)+
      reveal(d('M-140 -68L-14 -162Q0 -171 14 -162L140 -68',wall)+act('open',put(0,-54,.95,note(),4)+put(-4,-51,.95,note(),-4)+
        d('M-98 -112Q-40 -103 -66 -65Q-122 -64 -98 -112Z',mist,teal,1)+path('M-120 -118L-68 -54M-87 -78l1 -21',teal,1.6)+blossom(-60,-87,.86,red)+blossom(-91,-114,.51,pale)))+
      d('M-140 -68L6 15 140 -68V94H-140Z','#daaa6f')+
      d('M-140 -68L-25 0 -140 93ZM140 -68L25 0 140 93Z',hatch,umber)+
      d('M-140 93L-17 -6Q1 -18 16 -6L140 93Z','#e8c687',umber)+path('M-130 90L0 -5 127 90',cream)+
      before(d('M-140 -68L-13 39Q0 48 12 38L140 -68Z',pale,umber,2)+path('M-132 -68L0 40 133 -68',ochre,1)+wax(0,29,1))+
      reveal(wax(48,55,.85)),-7)+
    brush(555,23,1.03,14)+knot(549,24,20)+blossom(442,301,.37)+blossom(67,88,.35,pale));
  const farmer=(x,y,s,color=teal)=>put(x,y,s,path('M-9 -19l-5 16 -9 6M4 -23l8 17 7 6',ink,7)+
    d('M-10 -59Q-22 -37 -20 -18L11 -15 10 -44 23 -34 28 -41 6 -57Z',color,ink,2)+
    d('M-14 -72Q-9 -51 4 -53L12 -58 9 -79Z','#cc955f',ink,2)+path('M-7 -63l3 10M2 -64h2',ink,2.5)+
    d('M-25 -65L-4 -87 31 -67Q8 -59 -25 -65Z',gold,ink,2.2)+N(6,i=>line(-4,-85,-20+i*8,-65,brown,1.2))+
    d('M-13 -54Q-26 -36 -11 -31L13 -28 18 -38 0 -40 3 -52',color,ink,2)+
    d('M16 -37l9 1 5 -5 4 2 -4 7 -15 2Z',ochre)+path('M31 -58l-8 62',brown,3));
  const lotus=(x,y,s)=>put(x,y,s,N(7,i=>put(0,0,1,d('M0 0Q-17 -18 0 -38Q16 -16 0 0Z',i%2?pale:'#e59a75',umber,1.5)+thin('M0 -34V-13M-5 -27L-3 -14',red),[76,-76,49,-49,0,-22,22][i]))+dot(0,0,4,gold));
  const fields=()=>full(sky)+sun(446,63,37)+hills(106,.98)+clouds(71,23,.8)+clouds(342,79,1.04)+flock(233,39)+
    water(119)+house(35,132,.78)+house(104,125,.61)+pine(150,135,.69)+house(572,119,.62)+pine(517,123,.75)+
    d('M0 150Q137 139 322 151T610 137V361H-5Z','#c8bb70',teal,2)+
    N(8,i=>line(i*82,149,i*195-354,352,'#8f9f62',3))+
    d('M-5 210L600 177V191L-4 236ZM-5 306L603 236V255L-4 353Z',sea,teal,1.4)+
    N(105,i=>put(rand(-2,602),rand(153,309),rand(3,9)/10,path('M0 0l-5 -7 5 3 1 -8 3 9 4 -5',teal,1.7)))+
    d('M-8 337Q109 299 338 321T630 301L615 387H-8Z',teal,ink)+
    N(11,i=>o(rand(-20,618),rand(323,365),rand(20,45),8,i%2?dark:sea,ink,1));
  const stake=(x,y,scale=1)=>put(x,y,scale,r(-6,-50,12,62,brown,ink,1.8,2)+o(0,-50,6,3,gold)+r(-8,-22,16,9,red)+path('M-8 -20H8M-8 -16H8',gold));
  const rod=(x,y,len,theta)=>put(x,y,1,act(theta===-56?'lhr':theta===223?'rhr':'laid',r(0,-5,len,10,gold,ink,1.9,2)+N(10,i=>line(i*len/10,-4,i*len/10,i%5?1:5,ink,1.4))+r(len-9,-6,10,12,red)+dot(2,0,3,ink)),theta);
  scenes[40]=make(40,fields()+farmer(531,207,.86,red)+pine(7,276,1.52)+
    d('M119 274L300 151 474 274Z',mist,teal,.9)+d('M119 274L300 151 474 274Z',hatch,teal,1)+
    stake(119,283)+stake(474,283)+r(108,268,378,12,pale,ink,2)+
    N(21,i=>line(119+i*17.75,269,119+i*17.75,i%5?275:279,ink,1.5))+
    before(rod(119,267,168.625,-56)+rod(474,267,168.625,223))+
    reveal(rod(119,267,168.625,0)+rod(474,267,168.625,180)+
      path('M284 252l-11 -17M297 250v-25M310 252l9 -18M284 283l-10 11M310 283l10 12',red,3))+
    lotus(84,321,.8)+lotus(518,345,1.2)+lotus(550,316,.57)+lotus(32,344,1.5));
  const cork=()=>d('M-32 -36L-29 13C-28 28 29 28 29 13L33 -36Z','#c78c4d',ink,2.3)+
    d('M-30 -36L-26 12Q-26 20 -12 20L-15 -28Z',hatch,'')+o(0,-37,33,10,gold,ink,2)+N(41,i=>line(rand(-24,25),rand(-26,14),0,0,i%3?umber:cream,rand(1,3)).replace('L0 0','h'+rand(1,5)))+
    N(10,i=>dot(rand(-20,20),rand(-42,-34),1,ochre));
  const schooner=(x,y,s)=>put(x,y,s,d('M-69 -19Q-5 -6 68 -21L51 -2Q23 5 -39 1Z',brown,ink,2)+path('M-53 -13Q-10 -5 57 -13',gold,1.5)+
    N(2,i=>put(i?32:-18,-18,i?.66:1,path('M0 0L-3 -116',brown,3)+
      d('M-4 -109Q-42 -90 -44 -15Q-8 -2 13 -14Q23 -70 -4 -109Z',i?gold:red,ink,1.9)+
      N(6,j=>line(-41+j*j,-22-j*13,16-j*j*.42,-23-j*13,brown,1.8))+d('M-3 -112q-14 -10 -29 -3L-3 -106Z',red,ink,1.2))));
  const corkTool=()=>d('M-63 -92Q-60 -106 -34 -99Q0 -95 34 -99Q59 -106 63 -92Q65 -77 41 -78Q0 -83 -39 -78Q-64 -77 -63 -92Z',wood,ink,2)+path('M-56 -94Q-48 -99 -37 -95L39 -95',gold,2)+
    r(-11,-101,22,27,teal)+r(-7,-74,14,9,metal)+path('M0 -65v6Q-23 -58 -2 -49T1 -31',ink,4);
  scenes[42]=make(42,full(sky)+sun(111,52,32)+hills(144,1.45)+clouds(179,81,1.3)+clouds(326,44,.86)+flock(112,78)+
    water(148)+schooner(385,210,.82)+pine(517,204,1.39)+pine(568,216,1.64)+pine(33,216,1.45)+rail(217)+desk(263)+
    shadow(240,324,119,17)+
    d('M196 131Q202 185 183 197Q136 211 136 253V309C141 343 308 343 314 309V248Q313 212 268 196Q249 189 254 131Z',glass,ink,3)+
    d('M201 131Q208 191 185 204Q155 220 156 245V308L177 314Q170 227 200 207Q223 191 215 131Z',sea,'')+
    path('M242 147Q234 188 256 201Q288 212 296 243M293 258V305',teal,4)+
    path('M156 267v21M201 189Q172 206 169 214',cream,3)+o(225,125,43,13,dark,ink,3)+
    before(put(225,113,1,cork()+corkTool()))+
    reveal(act('pull',put(322,104,.94,cork()+corkTool(),24))+path('M208 97l-14 -15M224 91l-1 -29M240 97l13 -22',red,3.5))+
    d('M181 125C179 142 271 142 269 125V144C267 161 181 161 181 144Z',teal,ink,2.5)+
    path('M185 139Q208 153 265 141M194 144l8 3',sea,2)+d('M135 245Q224 271 314 245V295Q238 323 135 295Z',pale,ink,2)+
    d('M140 252Q224 275 309 252V288Q238 316 140 288Z',pat,red,1.5)+
    put(224,278,.83,blossom(0,0,.94,red))+
    put(444,297,1.1,shadow(4,7,37,11)+cork(),64)+put(504,272,.94,cork(),21));

  const dollars=(x,y,s)=>put(x,y,s,o(1,6,38,27,ochre)+o(0,0,38,28,gold)+o(0,0,33,24,hatch,umber,1.4)+r(-10,-8,20,16,brown)+r(-8,-4,16,10,umber,'')+path('M-24 -10Q-12 -22 4 -20',cream,2));
  const ingot=(x,y,s,rot)=>put(x,y,s,shadow(5,27,68,10)+d('M-71 -21Q-62 -39 -38 -29Q1 -8 35 -30Q61 -43 73 -23L49 19Q41 35 2 34Q-34 36 -49 22Z',metal,ink,2)+
    d('M-71 -21Q-43 10 0 11Q44 11 73 -23L53 13Q34 33 0 27Q-43 26 -56 8Z',white,'')+
    d('M-63 -25Q-54 -32 -33 -21Q5 -5 38 -25Q57 -32 65 -24Q35 6 -3 5Q-35 4 -63 -25Z',dark,ink,1.6)+
    d('M-40 -5Q-1 -53 39 -6Q3 13 -40 -5Z',metal,ink,1.6)+path('M-24 -12Q-7 -27 9 -19M-22 13l21 5',cream,2),rot);
  const bead=(x,y,color)=>put(x,y,1,d('M-10 -8Q-21 -4 -11 7Q0 12 11 7Q21 -4 10 -8Q0 -12 -10 -8Z',color,ink,1.8)+
    d('M-12 0Q-5 6 14 0L10 7Q-7 12 -12 4Z',hatch,'')+path('M-9 -4l8 -2',pale,1.6));
  const abacus=()=>r(-229,-108,463,239,brown,ink,3,5)+r(-231,-118,463,239,wood,ink,2,4)+r(-215,-102,431,207,ink,ink,1.8,3)+
    N(13,i=>r(-201+i*33,-102,6,207,gold,ink,1.1,2))+
    r(-221,-28,440,17,wood,ink,2)+path('M-216 -25H217M-222 -109H219M-222 -108V111H217',gold,1.55)+
    N(5,i=>dot(-198+i*99,-20,2.4,pale))+
    N(13,i=>{
      const x=-198+i*33;
      const row=n=>N(2,j=>bead(x,-92+j*21+(j===1&&n>4?30:0),i===6?red:ochre))+
        N(5,j=>bead(x,3+j*20+(j<n%5?0:10),i===6?red:ochre));
      return i===6?before(row(0))+reveal(row(8)+path('M-24 -63l-7 -6M18 -58l6 -8M-22 -22l-5 5M23 -21l6 7',pale,2.7)):row([1,2,3,5,1,0,0,0,4,3,1,1,0][i])
    })+
    N(4,i=>put(i%2?215:-215,i<2?-104:106,1,r(-15,-13,30,25,gold,ink,1)+dot(0,0,5,brown)+path('M-2 -3l5 6',pale)));
  scenes[46]=make(46,desk(-7)+scroll(83,229,.86,-19)+scroll(484,170,1.33,12)+
    put(291,178,.95,shadow(0,30,261,117)+abacus(),-7)+
    ingot(92,58,.78,-11)+ingot(175,59,.63,14)+dollars(31,107,.68)+
    dollars(501,305,.88)+dollars(547,277,.78)+dollars(558,323,1)+brush(566,-18,1.12,4));
  const frost=(x,y,s,c=cream)=>put(x,y,s,N(6,i=>put(0,0,1,path('M0 0v-28M-8 -25l8 8 8 -8M-5 -14l5 6 5 -6',c,1.9),i*60)));
  const thermo=(x,y,s,cold)=>put(x,y,s,d('M-53 109V-99L-45 -107Q-37 -147 0 -147Q37 -147 45 -107L53 -99V109Q55 153 0 153Q-55 153 -53 109Z',wood,ink,2.6)+
    d('M-46 106V-94L-39 -103Q-31 -138 0 -138Q31 -138 39 -103L46 -94V106Q45 144 0 144Q-44 144 -46 106Z',pale,brown,1.6)+
    dot(0,-124,6,brown,ink,2)+path('M-2 -126l4 5',pale,1.5)+
    N(35,i=>line(i%5?-35:-39,-99+i*5.1,i%5?-26:-17,-99+i*5.1,i%5?ink:red,i%5?1:2.2)+line(i%5?35:39,-99+i*5.1,i%5?26:17,-99+i*5.1,i%5?ink:red,i%5?1:2.2))+
    d('M-12 81V-95A12 12 0 0 1 12 -95V81A28 28 0 1 1 -12 81Z',sea,ink,2.6)+
    d('M-6 83V-94Q-2 -103 6 -94V83Z',pale,ink,1)+
    dot(0,105,22,metal,ink,1.6)+path('M-15 90Q-23 98 -20 107M-9 -92V67',cream,2)+
    r(-5,36,10,62,metal,dark,1)+
    (cold?'':before(r(-5,-57,10,96,metal,dark,1)+o(0,-56,5,3,metal,ink,1))+
      reveal(act('fall',o(0,36,5,2,metal,ink,1.2))+path('M28 -45V14M20 3L28 14 36 3',red,4)+path('M-30 -59H30',red,2)))+
    dot(0,137,3,brown));
  scenes[48]=make(48,courtyard()+jar(171,165,.79)+path('M190 168l13 26 -22 18 10 19 -19 17 12 15 -5 30M187 225l-23 -6 -14 7',ink,3)+
    snow()+beam(393,58)+lattice(458,-9,158,378,brown)+beam(432,31)+beam(574,38)+
    desk(313)+r(-11,300,635,18,wood)+path('M-2 304H610',gold,2)+
    put(54,7,.95,plum(),12)+thermo(417,181,1.1,false)+
    frost(71,145,.54)+frost(284,79,.86)+frost(321,257,.71)+snow().replaceAll(cream,'#fff8dd'));
  const jewel=(x,y,s,aged=false)=>put(x,y,s,shadow(1,5,16,16)+dot(0,0,16,aged?gold:pearl,brown,1.5)+
    (aged?d('M-14 -3Q-10 11 12 6Q5 21 -11 9Z',ochre,'')+dot(-3,-4,7,'#ecd389'):'')+dot(-5,-6,3.7,'#fff')+dot(0,-9,1.6,'#fff'));
  const fan=(x,y,s,rot)=>put(x,y,s,
    d('M-65 27Q-139 -61 -49 -99Q0 -118 73 -98Q145 -60 67 28L-23 112Z',pale,ink,2)+
    o(0,-15,99,92,'#e8d6ac',ochre,2)+o(0,-15,93,85,pat,umber,1.5)+
    r(-9,67,18,124,wood,ink,2,5)+r(-11,92,22,19,red)+
    d('M0 68L-6 -20 21 -40 24 -31 0 -14Z',brown,ink,1.1)+
    put(0,48,.74,d('M2 0Q34 -81 63 -67Q66 -40 2 0M-12 0Q-101 -54 -72 -65Q-40 -71 -12 0',teal,ink,2)+
      thin('M13 -16L54 -59M-25 -14L-60 -55',cream)+blossom(-21,-90,1.7)+blossom(31,-97,.99,pale)),rot);
  const caseBox=()=>r(-179,-130,358,271,brown,ink,3,12)+r(-178,-138,356,268,red,ink,2,12)+r(-172,-132,344,256,pat,gold,2,11)+
    r(-152,-114,304,224,ink,gold,2.5,7)+r(-145,-108,290,212,dark,ink,2,4)+r(-137,-101,274,196,pat,teal,1,5)+
    r(-27,109,54,27,gold,brown,2,4)+dot(0,124,8,ochre,ink,1.6)+dot(0,124,3,ink)+
    N(4,i=>put(i%2?151:-151,i<2?-119:106,.5,blossom(0,0,.75,pale)));
  const necklace=(old=false)=>N(24,i=>{
    const angle=(i-6)*Math.PI/12,x=Math.cos(angle)*113,y=Math.sin(angle)*72,s=.82+.15*Math.sin(angle);
    return old&&i===12?jewel(x,y,1.2,true):i===12?before(jewel(x,y,1.2))+reveal(jewel(x,y,1.2,true)+path('M-23 49l-13 -16M-9 42l-4 -18M14 44l7 -16M23 51l18 -11',gold,2.5)):jewel(x,y,s);
  });
  scenes[51]=make(51,desk(-4)+r(-9,-7,619,375,hatch,'')+put(95,184,.99,fan(0,0,1,30),-55)+
    put(324,174,1.08,caseBox()+necklace(),7)+plum()+
    put(528,7,.82,path('M0 -27q-16 44 8 63t-1 27',red,4)+knot(3,56)+path('M0 89q12 6 8 16',red,4)+
      d('M8 94Q18 152 -2 189Q22 193 42 182Q18 128 8 94',red,ink,1.3)+path('M9 111L11 182M14 119L28 179M13 118L17 188',gold,1.4),-11)+jewel(136,307,.76)+jewel(109,281,.61)+blossom(53,305,.78,pale)+blossom(95,328,.54));

  // The shaft and the residual pillars combine elements from two illustrations
  // printed in figure 6 and figure 8, facsimile page 165.
  const pitWorker=(x,y,s)=>put(x,y,s,
    path('M-1 -23l-5 8 -4 16M3 -26l8 12 4 15',ink,7)+
    d('M-9 -26L-2 -47 19 -45 7 -19Z',red,ink,2)+
    d('M12 -55l11 -2 2 9 -4 6 -9 -2Z',ochre,ink,2)+
    d('M9 -53Q17 -72 25 -56L32 -52 10 -50Z',gold,ink,2)+
    path('M10 -39l3 8 19 2M5 -44l19 -2 4 10',brown,4)+path('M20 -21L47 -53',ochre,3.5)+path('M37 -59Q50 -53 55 -42',pale,3));
  const layers=()=>r(-5,105,612,270,ochre,ink,1)+
    N(6,i=>put(0,104+42*i,1,d('M-3 10L181 0 356 1 604 -9V41L354 52 0 55Z',[ochre,'#9b7554',brown,ink,'#b78753',brown][i],ink,2)+
      d('M0 20L610 2V36L0 48Z',hatch,'')+
      N(42,j=>line(rand(-12,601),rand(18,38),0,0,j%4?brown:gold,.9).replace('L0 0','l'+rand(14,55)+' -3'))+
      path('M-5 15L184 7 332 9 620 -3M-2 48L612 27',i%2?ochre:ink,1.5)))+
    N(5,i=>line(-11,123+i*44,614,104+i*44,ink,.8))+
    d('M28 360L186 114 196 114 106 249 134 232 90 275 61 329 43 353Z',brown,ink,1.4);
  const mill=()=>r(-53,-38,118,41,pale,ink,2)+r(-36,-49,14,48,brown)+path('M-60 -36l12 -13H53l20 13Z',dark,3)+
    d('M-42 -51L-39 -91 -27 -91 -24 -51Z',red,ink,2)+r(-42,-88,16,6,brown)+N(3,i=>r(12+i*16,-28,10,16,dark,ink,1.5))+
    r(-11,-32,14,34,ink)+path('M-5 -37v-41L-30 -35M-6 -78l25 40M-20 -56h25L-25 -46h36',brown,3)+
    dot(-5,-76,9,ochre,ink,1.7)+dot(-5,-76,3,ink)+
    N(6,i=>put(-40-i*13,-98-4*i,(.35+i*.05),canopy(0,0,1,i%2?mist:pale)));
  const pitPillar=(x,y,s)=>put(x,y,s,carved('M-49 0L-27 -21 -28 -50 -41 -67 -52 -90 26 -97 32 -87 18 -58 20 -40 39 -14 33 0Z',brown,ink,2)+
    d('M-36 -3L-22 -20 -21 -49 -34 -78 -18 -67 -9 -54 -14 -37 -11 -28 -23 -19Z',ochre,'')+
    path('M-7 -13l14 -8 -8 -21 4 -19 9 -10M-11 -25l9 -3M13 -49l-1 -19 9 -14',ink,2.4));
  const shaft=()=>r(266,100,25,189,ink,ink,2)+r(270,106,8,185,ochre)+r(282,104,5,181,gold,'')+
    N(14,i=>line(270,112+i*13,287,112+i*13,pale,1.2))+
    r(264,190,29,25,red,ink,2)+path('M264 200H293M264 204H293',gold,1.4);
  const halls=()=>d('M60 314L62 266 72 257 101 255 134 246 166 252 224 244 308 233 430 224 514 217 557 232 576 309 509 326 283 330 109 335Z',ink,ink,2)+
    d('M76 289L91 269 165 264 236 254 347 257 531 239 558 289 243 313 88 315Z',dark,'')+
    d('M72 316Q155 282 290 299Q372 311 544 270L576 309 281 331 110 334Z',ochre,brown,2)+
    o(390,273,110,79,lit,'')+pitPillar(485,315,.96)+pitPillar(186,322,.84)+
    N(28,i=>line(rand(99,532),rand(306,320),0,0,brown,.82).replace('L0 0','l'+rand(4,22)+' -2'))+
    pitWorker(384,312,.92)+put(121,314,.64,pitWorker(0,0,1))+
    put(318,311,1,r(-22,-23,47,20,teal,ink,1.9)+d('M-20 -24L-13 -35 -7 -32 2 -41 11 -36 19 -25Z',ink)+
      dot(-14,1,6,brown,ink,2)+dot(14,1,6,brown,ink,2)+path('M-19 -16H22',gold));
  scenes[62]=make(62,full(sky)+sun(474,47,29)+hills(108,.89)+clouds(62,60,.76)+flock(389,54)+
    pine(37,126,.79)+pine(92,117,.51)+house(566,106,.72)+house(506,110,.63)+
    layers()+r(262,105,33,17,brown)+put(282,111,1,mill())+
    before(r(264,114,31,59,ink)+r(268,116,23,53,ochre,'' )+
      N(4,i=>line(269,117+i*14,289,117+i*14,pale,2))+r(265,163,27,13,red)+
      path('M244 191l-21 12M282 191v26M306 190l24 14',gold,4))+
    reveal(shaft()+halls())+r(-3,100,177,9,teal)+path('M311 105L612 94M13 98H245',teal,4));
  const volume=(x,y,s,ang)=>put(x,y,s,r(-84,-106,169,218,ink,ink,2)+r(-83,-102,162,211,pale,ink,3)+
    r(-84,-116,168,218,dark,ink,2)+r(-76,-109,152,204,'',gold,1.3)+r(24,-98,31,106,pale,brown,1.3)+
    N(5,i=>r(-86,-98+i*44,22,5,cream,ink,1,1))+path('M-65 -99V80',pale,3),ang);
  const sheet=()=>r(-82,-127,164,243,wall)+r(-82,-132,164,245,pale,ink,2.2)+r(-72,-121,144,218,'',red,1.3)+
    r(-66,-116,132,208,'',red,.75)+N(10,i=>line(-60+i*13,-116,-60+i*13,92,'#c78169',.95))+
    N(10,i=>N(15,j=>path('M'+(-57+i*13)+' '+(-109+j*13)+'l4 1 -3 2 6 -1 -5 3 4 1',j%6===5?'#d1b389':'#7a6c50',.84)))+
    r(-81,-132,161,9,'#e6cc98','')+
    d('M-82 -132L-60 -132 -82 -109Z',gold,umber,1)+path('M-72 -2H70',ochre,.9);
  const six=spread=>N(6,i=>put(spread?90+83*i:289+i*3,spread?199+Math.abs(2.5-i)*12:180-i*1.4,spread?.93:1.1,sheet(),spread?(i-2.5)*5:i*1.3-8));
  scenes[63]=make(63,desk(-2)+volume(41,206,.93,-16)+volume(111,180,.96,4)+
    put(510,88,1,r(-74,-109,148,207,teal,ink,3)+r(-68,-102,136,194,pat,gold,1.5)+
      d('M-49 -44L-56 52Q-19 64 30 31T42 -52Z',ink,ink,2),21)+
    put(402,337,.8,brush(0,0,1,0),209)+
    before(six(false)+path('M207 115L386 99M219 254L396 241',red,10)+
      path('M284 32L309 302',red,12)+path('M290 32L314 302M220 257L396 243',gold,1.3)+knot(291,123,-6)+wax(295,107,.94)+
      put(292,221,1,lotus(0,0,1)))+reveal(six(true)+lotus(492,304,.72)+wax(62,61,.85))+put(6,-35,.76,plum()));
  const lens=(x,y,s,fill,content)=>put(x,y,s,
    put(121,103,1,r(-15,-42,30,209,brown,ink,3,10)+r(-17,-39,34,67,wood,ink,2.4,4)+
      r(-18,-21,36,25,gold)+path('M-9 33v107',ochre,3),-47)+
    dot(0,0,119,brown,ink,3)+o(0,-4,117,117,gold,ink,2)+o(0,-4,109,110,teal,ink,2.5)+o(0,-4,103,103,fill,ink,2)+
    content+path('M-96 -11Q-90 -71 -36 -91M43 78Q78 61 87 28',cream,3)+path('M-91 -28Q-78 -64 -51 -76M67 69L76 58',cream,1.2)+
    N(4,i=>put(0,-4,1,dot(0,-114,2,umber),45+i*90)));
  const closeUp=()=>d('M-30 -102V93A103 103 0 0 0 30 93V-102A103 103 0 0 0 -30 -102Z',sea,ink,2.1)+
    d('M-17 -104V97A103 103 0 0 0 17 97V-104A103 103 0 0 0 -17 -104Z',pale,ink,1.5)+
    before(d('M-16 -20Q0 -33 16 -20V97L-16 97Z',metal,ink,1.4))+
    reveal(d('M-15 10L-11 1 1 -1 15 4V97H-15Z',metal,ink,1.5)+d('M-15 29L7 6 13 29 -11 47 13 77 -15 85Z',hatch,'')+
      path('M-40 5H42M-58 -52V-8M-66 -20L-58 -8 -49 -19M55 -52V-8M47 -20L55 -8 64 -18',red,3)+
      frost(-63,32,.82)+frost(64,46,.61)+frost(39,-63,.56))+
    path('M-24 -85V73M25 -78V54',cream,2.3)+path('M-46 -23H46',ink,1.5)+
    N(9,i=>line(-39,-64+14*i,i%3?-48:-58,-64+14*i,ink,1.4));
  scenes[64]=make(64,full(night)+dot(449,52,31,cream)+pine(531,243,1.73)+pine(458,201,.96)+house(368,219,1.46,true)+pine(244,194,1.2)+
    snow()+lattice(-21,-12,120,350,dark)+beam(78,37)+rail(214)+desk(288)+
    put(102,181,.96,thermo(0,0,1,true),-6)+
    path('M165 214L311 68M152 257L319 282',gold,1.7)+
    frost(268,77,1.01)+frost(285,247,.69)+frost(506,81,.57)+
    lens(361,171,1.20,'#abd1c4',closeUp())+frost(569,244,.57)+frost(36,38,.56)+frost(239,319,.62));

  const petal=(x,y,s,ang,f)=>put(x,y,s,d('M0 0Q-14 -26 1 -39Q18 -24 0 0',f,umber,1)+thin('M0 -5V-24M-3 -12L-6 -20',pale),ang);
  const bloom=(x,y,s,color)=>put(x,y,s,N(16,i=>petal(0,0,1,i*22.5,color))+
    N(10,i=>petal(0,0,.66,i*36+10,red))+dot(0,0,13,ochre,umber,1.4)+
    N(11,i=>put(0,0,1,dot(0,-10,1.5,gold),i*33))+dot(0,0,5,gold));
  const leaf=(x,y,s,ang,f=teal)=>put(x,y,s,d('M0 0Q-32 -22 -4 -69Q22 -45 0 0',f,ink,1.5)+thin('M0 0L-3 -65M-2 -31L-12 -48M0 -17L-11 -32M-1 -25L6 -46M-3 -46L-10 -55',sea),ang);
  const stem=(x,y,s,color,tilt)=>put(x,y,s,path('M-4 5Q-14 91 10 175',dark,5)+
    leaf(-4,52,.89,43)+leaf(-6,84,1.04,-58)+leaf(-1,115,1.18,55,dark)+bloom(0,0,1,color),tilt);
  const wing=(x,y,s,rot)=>put(x,y,s,tint(.90,d('M0 0Q-4 -50 -56 -56C-96 -56 -83 -14 -57 -15Q-22 -7 0 0Z',cream,ink,2.3)+
    thin('M-2 -2L-28 -22 -62 -22 -74 -31M-28 -22L-45 -43 -65 -46M-44 -42l3 20M-23 -19l8 -8M-11 -8l6 -5M-55 -16l-7 -6M-61 -47l14 11 -7 14',dark)),rot);
  const honeybee=(x,y,s,ang)=>put(x,y,s,
    path('M6 -7Q39 -31 50 -20M-7 -2Q19 27 35 22M-7 5Q-14 18 -39 26M-19 4Q-43 -3 -51 22',ink,3.6)+
    d('M-75 -5Q-55 -24 -24 -18Q-5 -8 -22 11Q-55 16 -75 -5Z',gold,ink,2.5)+
    path('M-59 -11l-4 12M-43 -17l-7 23M-28 -14l-7 24',ink,6.1)+
    wing(-7,-6,.94,-9)+wing(-8,-10,.86,54)+
    dot(-4,-2,19,brown,ink,2.5)+N(27,i=>put(-4,-2,1,line(0,-10,3,-19,ochre,1.2),i*13))+
    dot(20,-7,13,ink)+dot(25,-11,5,teal)+dot(26,-13,2.3,cream)+path('M29 -8l17 13M24 -17q16 -17 26 -5M27 -15q24 -11 32 2',ink,1.9)+path('M-16 7Q0 26 13 33M6 5l-1 15 18 11',ink,3.5)+
    o(-7,20,4,6,gold,ink,1.8),ang);
  const hedge=(y,c)=>d('M-9 '+y+'q100 -24 212 4T615 '+(y+15)+'V369H-10Z',c,ink,1.5);
  scenes[69]=make(69,full(sky)+sun(139,55,39)+hills(148,.94)+clouds(93,70,1.1)+flock(491,34)+water(154)+
    house(65,172,1.5)+house(174,152,.84)+pine(132,189,1.12)+pine(503,175,1.21)+pine(542,157,.72)+hedge(186,'#a6b986')+
    N(12,i=>put(i*54,191+i,1,r(-4,-7,8,37,ochre,ink,1.1)+line(0,-2,56,18,brown,3.4)+line(0,18,56,-2,brown,3.4)))+
    farmer(188,229,.79,teal)+hedge(235,teal)+
    N(59,i=>put(rand(4,589),rand(213,280),rand(8,22)/100,d('M0 -12A13 13 0 0 1 17 0A13 13 0 0 1 11 18A13 13 0 0 1 -12 17A13 13 0 0 1 -17 -3A13 13 0 0 1 0 -12Z',[gold,pale,red][i%3],umber,2)+dot(0,0,6,gold)))+
    N(13,i=>leaf(i*57,369,rand(7,19)/10,rand(-60,60),i%2?dark:teal))+
    stem(29,228,1.3,gold,-16)+stem(106,267,1.26,red,9)+stem(219,323,1.02,pale,-8)+
    stem(386,221,1.71,gold,-13)+stem(556,158,1.25,red,27)+stem(492,278,1.24,pale,-31)+stem(305,288,.92,red,23)+
    before(act('bees',honeybee(239,107,.47,15)))+
    reveal(path('M223 111l-13 -5M263 117l-9 2M294 118l-13 -1M514 130l-11 2M481 145l-9 3',dark,1.8)+
      act('bees',honeybee(361,131,.97,21)+honeybee(511,86,.56,62)+honeybee(139,231,.38,140))));
  // The cylindrical carved object interprets the generic "ivory work" of Q.73.
  const frieze=(y)=>put(0,y,1,path('M-86 -4Q0 26 86 -4M-86 13Q0 43 86 13',umber,1.8)+
    N(12,i=>put(-78+i*14.2,16-12*((i-5.5)/5.5)**2,.85,path('M-9 2v-9H7V4H-3V0H3',umber,1.5),14-i*2.5)));
  const carving=()=>d('M-85 -91Q-79 24 -82 97Q-81 131 0 131Q82 130 82 97Q79 33 86 -91Z','#efcf88',ink,2.9)+
    d('M-82 -89Q-78 36 -81 100L-46 119Q-51 1 -46 -75ZM54 -70L49 118Q86 107 81 96L81 -80Z',hatch,'')+
    d('M-45 -66Q-18 -54 -6 -63L-14 120 -39 116Z',white,'')+
    o(0,-91,86,22,cream,ink,2.6)+o(0,-91,74,14,ochre,umber,1.8)+o(0,-91,69,11,brown,umber,1)+
    frieze(-78)+frieze(76)+
    d('M-62 31L-40 17 -27 -14 -12 -3 5 -27 21 12 41 -4 66 24 61 43 -62 45Z','#e6bb70',ochre,1.6)+
    path('M-55 40l28 -52 -2 24 12 -7 -2 19M-23 36l28 -62L1 8 10 -3 8 32M26 39L41 -3 38 13 47 9 55 26',cream,2)+
    thin('M-55 36l22 -12 -7 17M-14 15l-5 13M-13 42l20 -2M35 27l-11 16 18 -13',umber)+
    path('M-66 48H23L5 53 50 51M-35 55l16 3H4M-58 -31h25q-9 -12 6 -8q9 -9 21 2l25 3H-11',ochre,1.9)+
    d('M-65 54Q-57 19 -58 7Q-67 -23 -50 -8Q-30 -24 -44 2Q-34 14 -51 19L-59 58Z',ochre,umber,1.2)+
    path('M-62 48Q-53 12 -59 3L-49 9M-56 19L-43 -3',cream,1.7)+
    d('M-82 95Q-73 119 0 121Q77 120 82 95L83 107Q77 131 0 132Q-78 130 -84 109Z',pale,umber);
  const ivoryCrack=()=>path('M22 -75L20 -58 35 -32 25 -23 35 -9 32 5 43 21 37 44 47 63 38 78 46 102 40 123M35 -32L49 -14 49 4 62 17M41 22L26 38 23 55 2 67',umber,2.8)+
    path('M24 -74L23 -58 39 -31 29 -23 39 -10 35 4 46 21 40 44 50 63 41 80 50 101 44 118',cream,2.5);
  scenes[73]=make(73,desk(-6)+r(-9,-6,619,370,hatch,'')+fan(94,126,.98,-41)+
    put(300,227,1.18,r(-196,-99,408,193,red,ink,2,7)+r(-189,-92,395,180,pat,gold,1.2,7),-9)+
    put(119,231,.76,caseBox()+necklace(true),17)+
    put(363,159,1.17,shadow(4,119,117,18)+carving()+reveal(ivoryCrack()+path('M99 -31l18 -15M105 -11l27 -5M101 12l20 5',gold,3.2)))+
    put(510,73,.81,plum(),-91)+blossom(456,300,.65,pale)+jewel(539,318,.99)+jewel(506,306,.71));

  window.storyArt=window.storyArt||{}; Object.assign(window.storyArt,scenes);
  window.storyPoint=window.storyPoint||{}; Object.assign(window.storyPoint,{"1":[295,114],"2":[354,226],"8":[377,110],"26":[309,214],"40":[296,218],"42":[226,100],"46":[290,182],"48":[419,173],"51":[314,252],"62":[279,165],"63":[292,107],"64":[362,162],"69":[376,196],"73":[407,184]});
})();
