// The evening post. Original pen drawings for the later inquiries.
// One viewBox anchors both drawing and hotspot. Scene IDs scope the print patterns.
(() => {
'use strict';
const ink='#242d29',paper='#f5e8c7',teal='#326c69',red='#b7482d',gold='#d7a74d',ivory='#fff5d9',black='#172a29',light='#99b6a0',brown='#85513a',nil='none';
const U=name=>'url(#sb-'+name+')',hatch=U('h'),line=U('r'),silk=U('t'),wood=U('d'),brass=U('b'),shadow=U('n'),glass=U('g');
const P=(d,f=nil,s=ink,w=1.55,k='')=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" '+k+'/>',
 R=(x,y,w,h,f=nil,s=ink,z=1.4,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+z+'"/>',
 E=(x,y,a,b,f=nil,s=ink,w=1.4)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>',
 C=(x,y,a,f=nil,s=ink,w=1.4)=>E(x,y,a,a,f,s,w),
 G=(data,t='',opts='')=>'<g transform="'+t+'" '+opts+'>'+data+'</g>',
 put=(x,y,z,body,r=0)=>G(body,'translate('+x+' '+y+') rotate('+r+') scale('+z+')'),
 op=(a,body)=>G(body,'','opacity="'+a+'"'),
 seq=(n,func)=>Array.from({length:n},(_,i)=>func(i)).join(''),
 spin=(n,data,x=0,y=0)=>seq(n,i=>G(data,'rotate('+i*360/n+' '+x+' '+y+')')),
 effect=(c,s)=>G(s,'','class="'+c+'"'),
 show=s=>effect('revealed',s), hide=s=>effect('before',s),
 flip=(s,w=600)=>G(s,'translate('+w+',0) scale(-1 1)'),
 grad=(id,colors,a='x2="0" y2="1"')=>'<linearGradient id="sb-'+id+'" '+a+'>'+colors.map((v,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+v+'"/>').join('')+'</linearGradient>',
 pat=(id,w,h,data,r=0)=>'<pattern id="sb-'+id+'" width="'+w+'" height="'+h+'" patternTransform="rotate('+r+')" patternUnits="userSpaceOnUse">'+data+'</pattern>';
const defs='<defs>'+
 grad('b',['#a25b27','#f1cb74','#fef1b3','#c38c37','#83502f'],'x1="0" x2=".9" y2=".4"')+
 grad('s',['#80ada2','#c9ceb0','#edd5a2',paper])+
 grad('n',['#122e33','#245054','#426e67'])+
 grad('d',['#d59554','#ba7444','#8e472e'])+
 grad('g',['#326c69','#96ccb9','#e2eacf','#94c5b7','#307570'],'x1="0" x2=".77" y2=".32"')+
 grad('v',['#a5b9a0','#739890','#386661'])+
 grad('f',['#ebc293',paper,ivory])+
 pat('h',4,5,P('M1 0v5',nil,'#17211e71',.94),30)+
 pat('t',3,4,P('M1 0v4',nil,'#ffe8aa98',.94),-34)+
 pat('r',8,4,P('M0 1h8',nil,'#222d2548',.84))+
 pat('a',23,17,P('M0 6q6-5 12 0t11 0M3 11h5M12 13h10',nil,ivory,.7),3)+
 pat('p',40,28,P('M0 0h40v28H0zM0 0l40 28M0 28L40 0M15 14l5-5 5 5-5 5z',nil,'#ecd49e',1.2))+
 pat('grain',121,109,seq(132,i=>{let x=i*i*39%121,y=(i*95+Math.floor(i/5)*41)%109;return P('M'+x+' '+y+'l'+(.54+i%4)+' -.3',nil,i%3?ink:ivory,.6+i%4*.17)}))+
 '</defs>';
const atmosphere='<style>@keyframes sb-breeze{0%,100%{transform:translate(0,0)}50%{transform:translate(-4px,-1px)}}@media(prefers-reduced-motion:no-preference){body:not(.still) .plateau:not(.seen) .sb-idle{animation:sb-breeze 4.2s ease-in-out 1}}body.still .sb-response{--u:1}@media(prefers-reduced-motion:reduce){.sb-response{--u:1}}</style>';
const frame=P('M6 6h588v348H6zM9 9h582v342H9z',nil,ink,1.25)+P('M7.6 7.6h585v345H7.6z',nil,paper,1.5);
const scenes={},points={};
function make(n,x,y,s){
 scenes[n]=('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+defs+([76,201,239].includes(n)?atmosphere:'')+R(0,0,600,360,paper,nil)+s+op(.13,R(0,0,600,360,U('grain'),nil))+frame+'</svg>').replaceAll('sb-', 'sbl'+n+'-');
 points[n]=[x,y];
}
const flourish=(x,y,r,col=gold)=>put(x,y,r/50,spin(8,P('M0 -8Q-21 -19 0 -45Q21 -19 0 -8Z',col,ink,1.2)+P('M0 -12L0 -33',nil,ink,1))+C(0,0,12,col)+C(0,0,8,red)+C(0,0,4,paper,nil));
const sun=(x,y,r)=>C(x,y,r,red,nil)+C(x,y,r,line,nil)+C(x,y,r+3,nil,paper,.9);
const plume= P('M0 0q5 -9 20 -6q8 -17 31 -12q28 -34 54 -4q17 -3 24 10q22 -3 30 6h-76l12 4h48l20 5H23l10-3Z',ivory,'#b89862',.9)+P('M18 -5h49l-6 -4h48M152 -6h-32M71 -18q13-13 23-4M48 7h70',nil,'#a9824b',.95);
const clouds=op(.9,put(-48,73,1.25,plume)+put(159,41,.75,plume)+put(382,77,1.6,plume)+put(422,116,.6,plume));
const birds=(x,y)=>put(x,y,1,P('M0 0q8-1 13 6q5-9 14-8M18 15q6-2 11 4q3-6 10-7M-23 3q4 1 9 5q2-5 7-6',nil,ink,1.8));
const hills=(tone=light)=>P('M-5 190L12 160l17-4 32-30 27-9 15 5 14-8 37 31 33-4 45 26 34-4 23-14 37-3 42-35 16 6 24-21 19 1 29 26 15-6 2 8 25 7 19-7 52-39 7 7 30-19V240H-5Z',tone,'#30534c',1)+P('M0 185L69 127l-21 30 54-33-33 43 49-47 8 10-15 15 31-4 42 11-58 42ZM239 186l61-36 15 7 54-44-17 35 57-49-33 48 43-44-15 31 22-20 13 24 36-7 23 8 71-52-21 36 55-42v119z',hatch,nil)+P('M3 186L95 139l-27 7M77 128l-34 34 35-16M423 105l13 22 19 11m82-16l33-28-20 31',nil,'#446b61',.8);
const landscape=(x=173,y=76,r=42)=>R(0,0,600,223,U('s'),nil)+sun(x,y,r)+clouds+op(.74,hills())+P('M-3 175Q90 153 161 173T373 180T604 155V224H-3Z',teal,ink,1)+op(.42,R(0,180,600,37,line,nil));
const water=(y=200)=>R(-3,y,606,370-y,U('v'),ink,1.4)+op(.35,R(-3,y,606,370-y,U('a'),nil))+seq(56,i=>P('M'+((i*i*143+i*5)%657-32)+' '+(y+4+i*37%(350-y))+'l'+(20+i*3%72)+' -1.2',nil,i%4?paper:ink,.9));
const house=P('M4-1v-32h60V0Z',paper)+P('M-7-38Q1-28 14-58H55Q63-31 73-38L60-28H4Z',ink)+P('M4-33h60M14-54h40M9-41h49',nil,light,1.3)+R(13,-22,12,14,teal)+R(39,-24,15,24,brown)+R(4,-27,61,7,hatch,nil);
const village=(x,y,z)=>put(x,y,z,put(51,-16,.95,house)+put(96,0,.88,house)+put(0,0,1.3,house)+P('M-10 0H178',nil,ink,3));
const boat=P('M-57 -26Q-4-10 61-26L44 -8L23 -4H-30Z',brown,ink,2)+P('M-48-21q48 13 101 -2M-64 0h132M-47 4h84',nil,ivory,1.8)+P('M0 -16V-111',nil,ink,3.5)+P('M-4 -100Q-16 -70 -42-36L-6-31ZM4 -98L32 -86Q28 -53 47 -36L4 -31Z',gold,ink,1.7)+P('M-13-78l8-5M-23-61l17-6M-34-47l29-3M4-81l28 9M5-62l29 5M4-46l35 1',nil,ink,1.5)+P('M0-111l-19-4 5 6-10 4 24-2Z',red,red);
const desk=(y=237)=>R(-6,y,614,368-y,wood,ink,2.4)+seq(18,i=>P('M'+(i*49%635-80)+' '+(y+6+((i*47)%(350-y)))+'q35 -3 92 0t137 -1',nil,i%3?'#874326':'#e7ac69',1.4))+P('M0 '+(y+11)+'h600M0 327h600',nil,'#632f1f',1.4);
const studio=R(-5,-5,610,371,U('n'),nil)+op(.25,R(0,0,600,360,U('p'),nil))+R(42,-4,516,248,wood,ink,3)+R(51,-4,498,231,gold)+R(56,-4,488,227,U('f'))+R(56,-4,488,227,line,nil)+seq(5,i=>R(64+113*i,-5,17,231,brown)+R(68+113*i,-5,7,231,wood))+seq(2,i=>R(50,22+i*167,500,9,brown))+seq(4,i=>R(86+i*113,37,85,145,nil,brown,2))+R(0,214,600,29,wood)+R(0,221,600,12,hatch)+desk();
const stack=(x,y,z=1,count=3)=>put(x,y,z,seq(count,i=>{const col=[teal,ink,red,teal][i%4];return put((i%3)*5,-i*23,1,R(-2,-21,142,24,col,ink,2,4)+R(4,-17,131,16,paper,ink,1.2,4)+R(5,-16,127,14,line,nil)+P('M-2-18l23-14h136l-17 14z',col)+P('M2 -19h135m-121 -13h139',nil,gold,1)+seq(3,j=>R(13+j*44,-21,4,19,col,nil)))}));
const brush=P('M-6 0V-185q6 -6 12 0V0Z',brass)+R(-8,-35,16,37,teal)+R(-9,-7,18,6,gold)+P('M-8 2Q-15 19 0 49Q14 20 8 2Z',paper)+P('M-9 18L0 49L10 16 4 23 0 12-2 23Z',ink)+P('M-4 6L0 28 -2 4',nil,brown,1);
const seal=(x,y,z=1)=>put(x,y,z,R(-24,-23,48,46,red,red)+R(-21,-20,42,40,nil,paper,1.6)+R(-17,-17,34,34,nil,paper,1)+P('M-11 -9L-5 13 0 -5 6 12 11 -8M-9 3h17M-11-13V9M12-12V11',nil,paper,2.5),-7);
const envelope=R(0,0,193,106,U('f'),ink,2,2)+P('M0 105L84 40H108L193 105',nil,brown,1)+P('M0 0L87 64Q97 71 106 64L193 0Z',paper,ink,1.35)+P('M0 0L88 57Q97 63 106 57L193 0',nil,brown,.8)+seal(97,60,.73);
const ruler=R(-135,-9,270,18,brass)+seq(27,i=>P('M'+(i*10-132)+' -8v'+(i%5===0?13:7),nil,ink,.95));

// 76. A carriage by the railway cutting.
const wheel=(x,y,r)=>put(x,y,r/30,C(0,0,30,ink,ink,2)+C(0,0,26,brown,gold,2)+spin(12,P('M0 0v-26',nil,paper,1.35))+C(0,0,7,brass,ink,2));
const engine=R(-39,-113,86,92,teal,ink,2)+R(-47,-122,98,13,ink)+R(-48,-121,98,4,red)+R(-25,-98,47,40,brass)+R(-20,-94,36,31,ink)+P('M-14-72l23-16M-9-64l21-14',nil,light,2)+R(40,-84,137,65,teal,ink,2,20)+R(41,-59,130,34,hatch,nil,0,6)+R(40,-73,127,5,light,nil)+seq(3,j=>R(53+j*48,-83,7,59,brass))+R(127,-119,25,36,ink)+P('M127-109L113-140H164L152-109Z',ink)+R(113,-145,51,8,red)+P('M81 -84v-12a9 9 0 0 1 18 0v12',brass)+R(159,-69,19,37,ink)+C(177,-59,10,gold)+C(178,-59,6,ivory)+R(-54,-38,235,13,red,ink,2)+P('M174 -24l35 26H149Z',ink)+P('M166 -20l13 17m-5-16 13 16',nil,gold)+wheel(15,-22,25)+wheel(81,-22,25)+wheel(138,-17,20)+R(8,-20,139,5,brass)+C(139,-18,4,ink)+C(19,-18,4,ink);
const plume2=P('M137 -146q-19-25 -63-14q-19 6-24-8q-32 8-54-15q-28 4-40-10q-43 12-52-18q-53 15-87 -23q-16-16 16-23q33-15 49 2q30-27 60 1q36 -6 43 24q38-13 59 22q40-8 57 14q22-4 36 23l11 25Z',ivory,'#695734')+P('M-96 -222q20 15 43 1q8 14 31 13M34-189q31 19 52 11l18 5M-144 -246l34 5M-75-247q14-3 29 12',nil,brown,1.5);
const cart=R(0,-119,108,95,teal,ink,3,16)+R(-7,-119,123,14,red,ink,2,6)+R(0,-52,110,22,hatch)+seq(2,i=>R(9+i*49,-96,38,40,gold)+R(13+i*49,-92,30,33,ink)+P('M'+(17+i*49)+' -63l21 -24',nil,light,2))+R(-7,-37,145,12,red)+wheel(15,-29,31)+wheel(109,-24,26)+P('M109-76l44-7V-44h-44',brown)+P('M111 -99q25-5 43 14h-12l-6 21h-20Z',ink)+C(123,-111,12,paper)+E(123,-116,15,5,ink)+P('M124-109h8M104 -66h22M126-88l22 10 16 -12',nil,gold,1.7)+P('M112-117q11-20 21 0Z',ink)+P('M140-82L272 -114',nil,ink,2);
const horse=P('M180 -74q-13-24-39-7q13 1 12 14q-3 26 20 29q-8-16 7-36',ink)+P('M182-61l-22 31 -32 8 -5 10 10-2 33-8 35-29M228-55l36 31 13 18 15 5 -22-31 -18-34',ink)+P('M172-52q-3-44 29-34q30 9 42-2q10-25 21-32l7-14 5 15 10-3 18 25-6 8-21-8q-5 34-30 52l-5 44h-14l6-11 -5-37 -33-3 5 21 -13 23h-9l12-25 -6-16Z',brown,ink,2.4)+P('M233-84l27-38 11 3-23 29-15 19Z',ink)+P('M177-63l57 12 42-58m-35 29 25 16M267-115l30 25M211-81v30',nil,gold,3)+C(283,-111,2.2,ink)+P('M117 -43l124-17',nil,ink,4);
const train=put(285,207,.78,engine+effect('sb-idle',plume2))+put(153,206,.78,R(-129,-82,244,60,teal,ink,3)+R(-134,-86,253,10,ink)+seq(8,i=>R(i*30-123,-72,21,30,paper)+R(i*30-121,-69,17,25,hatch))+R(-131,-37,250,9,red)+wheel(-101,-15,15)+wheel(88,-15,15));
make(76,235,117,landscape(518,66,36)+birds(475,86)+village(36,184,.69)+R(0,207,600,164,'#daba7b')+R(0,209,600,52,hatch)+seq(8,i=>R(i*85,222,30,40,brown)+R(i*85,223,30,40,hatch))+R(0,211,600,14,wood)+R(0,207,600,5,ink)+hide(put(-145,0,1,train))+show(train+P('M42 132h98M23 139h68M12 160h42M49 190h112',nil,paper,3))+P('M0 260H600V366H0Z','#e0b772',ink)+R(0,261,600,101,line,nil)+E(333,332,188,10,hatch,nil)+put(157,337,.978,cart+horse)+P('M0 349h170M-20 340h120M461 341h120M45 307h92M62 282h74',nil,ink,1.7));

// 77. No question contents in the surviving note. Keep all three slips blank.
const rod=(x,y,z)=>put(x,y,z,R(-8,-94,16,93,wood)+R(-14,-110,28,21,red)+C(0,-113,13,brass)+R(-23,-12,46,22,red,ink,1.7,2)+P('M-16 -5h33M-17 0h34',nil,gold,1.2));
const slip=R(0,0,108,193,U('f'),ink,2,2)+R(7,8,94,177,nil,red,1)+R(10,11,88,171,nil,red,.75)+seq(5,i=>P('M'+(23+15*i)+' 12v170',nil,'#bd8e64',.65))+P('M0 38h108M0 43h108M1 48h106',nil,brown,.85)+P('M0 3h108l-7 13H4Z',paper);
const rejected=R(-31,-22,62,44,nil,red,4)+R(-26,-17,52,34,nil,red,1)+P('M-16 -7l32 14M-16 7l32-14',nil,red,4);
make(77,468,98,studio+stack(-33,201,1.1,4)+put(339,72,1.2,envelope,5)+put(90,268,1.27,brush,-18)+seq(3,i=>put(128+123*i,106-i*6,1.13,op(.4,R(-2,7,111,193,ink,nil))+slip+show(put(54,116,1,rejected,-16)),i*8-8))+hide(put(446,136,1.01,rod(0,0,1),25))+show(put(544,249,1.14,rod(0,0,1),11))+put(176,337,.97,ruler,5));

// 78. The noon signal.
const watch=R(-12,-117,24,28,brass,ink,2,5)+C(0,-125,19,nil,ink,10)+C(0,-125,19,nil,gold,6)+C(0,0,108,brass,ink,4)+C(0,0,98,teal,ink,2)+C(0,0,93,ivory,ink,3)+C(0,0,74,nil,brown,1)+spin(60,P('M0-89v7',nil,ink,1.1))+spin(12,P('M0-89v13',nil,ink,3.7)+P('M0-70l-3 6 3 5 3-5Z',ink))+C(0,0,52,nil,gold,1.5)+C(0,28,20,U('f'),brown,1)+spin(12,P('M0 10v4',nil,ink,1),0,28)+P('M0 28l10 5',nil,red,2)+P('M0 -7L-4 -57L0-78L4-57Z',ink)+hide(P('M0 6l-18 -29 2-22 14 19z',red))+show(P('M0 6l-6 -42 6-21 6 21Z',red))+C(0,0,7,brass);
const gun=R(-62,-62,125,43,wood,ink,2)+P('M-81 -12h161l-9-13H-81Z',brown)+put(0,-68,1,P('M-73 -28L81-20V20L-73 28Q-116 0-73-28Z',black,ink,2)+P('M-67 -14L70-12M-62 -10L66 -7',nil,light,2)+seq(3,i=>R(i*63-61,-26,10,53,brass,ink,2,4))+E(85,0,10,24,ink,gold,3),-18)+wheel(-34,-30,32)+wheel(52,-27,28);
const boom=P('M0 0q-10-23 18-32q-6-27 31-34q15-38 38-24q27-21 48 3q46-13 43 12q43 10 21 37q-11 17-43 11q-23 24-59 7q-17 15 -44 5q-12 27-53 15Z',ivory,ink,1.6)+P('M10-11q13 -18 31 -20q12-26 44-23M71-75q25-12 45 2M130-41q15 8 26-1',nil,brown)+P('M-11 0L16-44 13-26 60-50 37 -29 80-19 29-13 51 4 12-7 21 8Z',gold,red,2);
make(78,202,196,landscape(232,79,37)+birds(96,89)+water(191)+put(332,217,.92,boat)+put(103,202,.36,boat)+P('M-10 285L619 256V372H-7Z',wood)+P('M-10 285L619 256V372H-7Z',hatch)+P('M0 304L601 281M0 312L601 287',nil,ink,2)+put(107,297,1.17,gun)+show(put(208,182,.85,boom)+P('M136 151l-5-27M157 139l9-35M249 191l26 9',nil,red,3))+put(457,202,1.14,watch));

const coin=C(0,0,76,'#687d78',ink,2)+C(0,-6,76,'#cdccc0',ink,2)+C(0,-6,66,nil,ink,1.5)+spin(48,P('M0-76v-2',nil,ink,2),0,-6)+C(0,-6,56,hatch,ink)+C(0,-6,49,'#e2dbbf',ink)+put(0,-6,1,flourish(0,0,48,'#7e9490'))+P('M-58-43l37-32M-57-34l50-42M-68-27l17-17M45 41l20-25',nil,ivory,2);
const cash=(x,y,r)=>put(x,y,r/32,C(0,0,32,brass,ink,2)+C(0,0,27,nil,brown,2)+R(-10,-10,20,20,ink)+R(-8,-8,17,16,brown)+spin(4,P('M-6 -18h10m-5 -3v6',nil,ink,1.8)));
make(113,360,172,studio+hide(stack(-15,205,1.39,6)+stack(430,211,1.26,6))+show(op(.39,stack(-15,205,1.39,4)+stack(430,211,1.26,4)))+put(44,176,1.37,envelope,10)+hide(put(349,177,1.51,coin,17))+show(stack(256,281,1.64,4)+P('M358 117v165m16-165v165M260 208h222',nil,gold,6)+P('M366 122q-52-31-51-8q2 15 51 8q57-58 33-6l-33 6-29 23m29-23 26 25',nil,red,5))+cash(511,259,31)+cash(538,283,32)+cash(482,316,20)+cash(214,308,16));

// 155. The question stays open. No purported test result.
const jar=P('M-22 -164V-130Q-62-117 -62 -88V-17Q-62 2 0 2T62-17V-88Q62-117 22-130V-164Z',glass,ink,2.2)+P('M-56-72V-21Q-56-4 0-4T56-21V-72Z',teal)+E(0,-72,56,10,light)+R(-29,-173,58,14,glass,ink,2,6)+R(-21,-199,42,26,wood)+R(-22,-199,44,26,hatch,nil)+P('M-43-104q-7 13-6 49m4 -56 10 -8',nil,ivory,6)+R(-30,-74,63,59,paper,ink,1.6,7)+flourish(1,-44,29);
const bowl=P('M-155 -99Q-121 -16-61-7V7H61V-7Q121-16 155-99Z',paper,ink,2.4)+P('M-146 -84Q0 -9 146 -84Q104 -22 52 -16H-54Q-117-34-146-84Z',teal)+seq(7,i=>put((i-3)*30,-33-Math.pow(i-3,2)*2.5,.29,flourish(0,0,41,paper)))+E(0,-99,155,41,ivory,ink,2.5)+E(0,-99,145,35,glass,teal,2)+E(0,-93,121,21,'#76a69a',teal)+P('M-37 0h79M-58 -10H58',nil,teal,2);
const drop=P('M0 0Q-26 29 0 33Q26 29 0 0Z',glass,ink,1.8)+P('M-5 20l-1 5',nil,ivory,3);
make(155,285,138,studio+put(489,262,1.23,jar)+put(54,271,.78,jar)+put(283,308,1.2,bowl)+put(285,109,1.2,P('M-8-173V-52L0 0 8-52V-173Z',glass,ink,2)+R(-12,-122,24,54,teal)+P('M-4-71v29',nil,ivory,2),-49)+hide(put(285,126,.98,drop))+show(seq(4,i=>E(284,194,24+28*i,6+7*i,nil,ivory,2))+put(273,163,.53,drop,39)+put(299,160,.43,drop,-29)+E(284,186,8,4,ivory,nil)));

// 156. A glassblower and a furnace.
const brick=seq(6,i=>R(21+18*(i%2),18+35*i,278,32,'#734c34',ink,1.4,3)+P('M'+(104+26*(i%2))+' '+(19+35*i)+'v31m94 -31v31',nil,ink,2));
const worker=P('M30 37Q-21 51-57 73L-106 204H76L57 89 60 43Z',teal,ink,2)+P('M-25 65L-51 193H74L40 46Z',hatch,nil)+P('M-10 45L-3 15H46L56 44 32 60Z',paper)+P('M-6 -34Q38-64 59-35L61-10 74-2 64 3Q62 34 42 31L15 23 0 12Z','#e9b477',ink,2)+P('M-3 -53q40 -23 65 7L70 -27Q39-37 19-18L12 19 -10 9Q-19-22-3-53Z',ink)+P('M-12-20q37-22 78-13',nil,gold,5)+E(17,-6,6,11,'#df995b')+P('M42-12l11-2M56 11l10 1M53 -7l-6 1M37 50l10 80M-2 27l35 22 26-14',nil,ink,2.3)+P('M-2-4q-48 46-55 99',nil,ink,9)+P('M-10 13q-23 9-34 51',nil,hatch,4)+P('M-36 79Q0 31 55 88l40-17 38 37Q61 173 -8 146Z',teal,ink,2.1)+P('M-17 126l47-3 60-19 11 18-39 15-63 5Z',hatch,nil)+P('M83 67l15-17q6-22 22-11l19 7-7 15h-11l-2 15-17 13Z','#e9b477')+P('M69 83l18-19 39 33-22 20Z',brass);
const bulb=P('M-7 0L14 -9Q29-50 75-38Q116-31 103 11Q91 44 52 40Q25 37 14 8Z',brass,red,2.3)+P('M31-16Q58-41 85-18M90 -11l2 8',nil,ivory,5);
make(156,350,211,R(0,0,600,360,U('n'),nil)+R(0,0,600,360,hatch,nil)+R(306,0,300,360,brown)+put(295,-2,1.1,brick)+P('M339 298V147A137 137 0 0 1 613 147V298Z',wood,ink,3)+P('M360 298V148A116 116 0 0 1 592 148V298Z',black,ink,3)+P('M373 238Q401 213 398 129Q435 173 440 204Q462 187 451 86Q513 130 502 201Q552 178 554 105Q577 159 584 234L568 266H391Z',red,ink,1.6)+P('M397 251l41 -68 17 53 23-107 32 88 35-43 21 79Z',gold,nil)+P('M429 249l41 -34 12-43 25 68 41-18 -16 41Z',ivory,nil)+R(297,256,317,58,wood)+R(297,271,317,40,hatch)+R(284,247,331,18,brown)+put(93,126,1.24,worker)+P('M171 140L340 206',nil,ink,11)+P('M171 138L340 204',nil,light,3)+P('M221 181l8 -7q2 -7 8-3l-2 7 8-5 4 2 -4 6 6-3 4 5 -8 7 -14 1Z','#e9b477',ink,1.1)+hide(E(349,210,20,17,gold,red,3))+show(put(343,207,.9,bulb,22))+desk(325)+put(520,345,.58,jar));

// 159, 190. Equipment and generic silhouettes, not facsimiles of any named sitter.
const silhouette=P('M-47 40Q-45 22-18 15L-15 7Q-27-4-26-31A25 25 0 0 1 19-39L23-29 28-21 23-19Q26-2 15 9V16Q44 27 47 41Z',ink,ink,2)+P('M-25 -34Q-9-45 26-35L23 -45Q-1-73-25-45Z',ink)+E(-1,-37,35,5,ink)+C(0,-62,4,ink)+P('M-24 12l28 17 15-15M-21 19l27 16 15-14',nil,paper,1.6);
const portrait=R(-71,-85,142,170,paper,ink,2)+R(-64,-78,128,156,nil,brown)+R(-61,-75,122,150,nil,brown,1)+E(0,-8,56,64,U('f'))+E(0,-8,56,64,hatch,nil)+put(0,-3,.95,silhouette)+P('M-40 62h80M-27 67h54',nil,brown,1.1);
const camera=P('M40 -7L4 105H-6L25 -9M108 -5l46 112h-12L92-7M55-8V78H66V-7Z',wood,ink,3)+P('M11 70l39-57 83 52',nil,ink,4)+P('M-44 -151L69-181 189-165V-21L88 3H-44Z',wood,ink,2.3)+P('M87 -150L189-165V-21L88 3Z',ink)+seq(12,i=>P('M'+(92+i*8)+' '+(-144-i*1.3)+'v137l-4 -6v-120z',brown,brown,1))+R(170,-170,20,155,wood)+R(168,-174,25,9,brass)+R(168,-21,25,9,brass)+R(-51,-157,142,162,wood,ink,3,3)+R(-43,-148,126,143,nil,gold,2,6)+R(-35,-142,110,129,hatch)+R(8,-170,26,12,brass)+E(14,-78,68,64,brass,ink,2.4)+P('M-18-134H13V-21H-18Z',brass)+E(-20,-78,54,57,brass,ink,2.6)+C(-22,-78,46,ink)+C(-22,-78,36,U('n'),gold,2)+C(-22,-78,28,black,teal,2)+P('M-49 -84q8-24 30-23',nil,ivory,5)+C(-34,-91,5,paper,nil)+C(-12,-64,7,teal,nil)+C(65,-123,5,brass)+C(64,-30,5,brass);
const halfportrait=portrait.replace(silhouette,flip(silhouette,0)+P('M-14-3Q-10 28-18 30L-3 20 9 27 18 17 17 0Z',ink)+P('M-21-23l26-1 17 4M-13 2L-2 0 13 5M-11 8l-3 8M2 6l4 12M-12 3l-5 10M-26 22l-7 14M24 24l8 11',nil,brown,1.5));
const thirdPlate=portrait.replace(silhouette,put(0,6,1,silhouette,4)+P('M-24 -8l12-6 7 1 -9 8M6-13h8L19-6M-3-13Q-8 0-1-1M-11 10q15-4 23-2M-8 5q8 1 15-1M-24 17l16 13 27-5',nil,brown,1.8)+P('M-49 -59l-7 8m14-14l-18 17M-41-72l-17 18M46-53l8 7M34-64l20 23M36-70l22 23',nil,brown,1.1)+P('M-35 26l29 17 27-14M-31-31q31 3 56 3',nil,gold,1.2)).replace(E(0,-8,56,64,hatch,nil), E(0,-8,56,64,line,nil));
const printShop=R(0,0,600,360,U('n'))+seq(6,i=>R(0,i*74-18,600,61,wood)+seq(8,j=>put(j*79+1,i*74-17,.96,R(0,0,75,64,wood)+R(5,5,65,54,hatch,brown)+R(20,15,34,19,paper,ink,1)+E(36,44,9,5,brass))))+op(.37,R(0,0,600,360,ink,nil));
make(159,134,138,printShop+P('M0 0H362Q333 56 300 66L318 180L138 327H0Z',black)+P('M0 25Q108 37 139 86L18 21Q76 38 96 112M138 14L201 59 183 27 245 51',hatch,teal,2)+desk(254)+put(149,228,1.18,camera)+hide(put(449,175,1.45,R(-72,-90,144,181,teal,ink,2)+R(-65,-84,131,167,nil,gold,1)+flourish(0,0,54,gold)+R(-26,-30,52,60,teal,ink)+flourish(0,0,23,paper),8))+show(put(400,172,1.33,portrait,-9)+put(509,210,1.12,halfportrait,11)+spin(8,P('M122 87l-9-23M129 79l-1-20',nil,ivory,4),123,136)));

// The transfer press has a large hand wheel connected to a sliding bed.
const pressWheel=C(0,0,105,nil,ink,18)+C(0,0,105,nil,brass,10)+spin(6,P('M-12 0L-10-35Q-3-77 -9-99H9Q3-77 10-35L12 0Z',teal,ink,2)+P('M-3-18V-93',nil,light,1.5))+C(0,0,26,brass)+C(0,0,15,ink)+C(0,0,10,gold)+C(-53,-91,14,ink)+R(-57,-98,10,14,brass)+C(-64,-98,9,wood);
const platen=P('M-10 192L374 162L624 190V240L197 273L-10 246Z',teal,ink,2)+P('M199 232L624 191V226L197 265Z',hatch)+P('M0 188L328 143L622 168V188L262 232L0 207Z',wood,ink,2.2)+R(110,21,55,286,teal,ink,2)+R(163,22,52,141,teal,ink,2)+R(84,22,205,46,teal,ink,3,6)+R(91,29,192,32,hatch,brown)+R(238,46,26,94,brass)+seq(9,i=>P('M237 '+(71+i*6)+'l29-3',nil,ink,2))+R(198,118,133,47,ink,ink,2,5)+E(329,142,14,23,brass)+P('M212 125h104M212 129h104',nil,light,2)+P('M125 69L0 113M133 67L36 89',nil,ink,9);
const stone=P('M-136 -28L81-70 148 -14V69L-78 109 -136 52Z','#858d7e',ink,2.8)+P('M-136-28l211 -42 73 57-224 39Z',light,ink,2)+P('M-136-28l59 55v82l-59-57Z',hatch)+P('M-71 33l210 -40M-70 48l153-32M-78 73l219-41M-32 79l170-32',nil,ink,.8);
make(190,420,190,printShop+desk(219)+platen+put(132,169,1,pressWheel)+put(411,223,1.03,stone)+show(put(434,194,1,G(silhouette,'scale(1 .41)'),-8))+hide(P('M291 176L432 146L528 204L346 238Z',ivory,ink,2)+P('M288 178l7 -18 43 8-1 22Z',U('f')))+show(put(442,135,1.3,thirdPlate,10)+P('M330 238l51-30 153 29 -55 23Z',U('f'),ink,1.6)+P('M328 239l52-30 101 42',nil,brown)));

// 173 and 179 share the same wall. A second report adds one bright circle.
const rock=P('M-64 0L-19-95 18-132 51-113 80-21 68 3Z',light,ink,1.5)+P('M-64 0l51 -87 42 -41-39 96 40-65 41 79-11 19Z',hatch,nil)+P('M-13 -78l-20 74m57 -84-14 73m34 -47 9 28',nil,teal,1.3);
const leaves=seq(4,i=>put(0,-6,.8+i*.15,P('M0 0Q36-73 81-77Q36-49 0 0Z',teal,ink,1.2),i*31-40));
const garden=landscape(125,60,38)+birds(199,41)+put(51,285,1.53,rock)+P('M0 265Q145 229 290 256V312H-6Z',teal)+P('M265 282L311 56 606-12V338Z',U('f'),ink,2.5)+P('M285 67L301 39L604 -29V4Z',ink)+P('M310 37L601-21M308 51L600-10',nil,paper,2)+P('M306 84L598 20M298 94L598 30',nil,brown,1.5)+P('M300 264l294 29V357L300 322Z',hatch)+P('M293 262l316 27',nil,brown,6)+P('M17 284L-12 36M49 285Q6 123 12-6',nil,ink,7)+put(17,89,.83,leaves,23)+put(22,258,.68,leaves,5)+flip(put(2,35,.9,leaves,76))+desk(277);
const stand=P('M-86 37L-72-34 -55 -38 -62 15H62L51 -38 72-35 86 37Z',wood,ink,3)+R(-93,26,187,17,brown,ink,2.4,5)+R(-98,34,196,10,wood,ink,1.3,3)+P('M-70 26H70M-58 35H56',nil,gold,1.3);
const rosette=spin(8,P('M0-12Q-29-27 0-50Q29-27 0-12Z',gold,brown,2)+P('M0-53L-12-67 0-78 12-67Z',teal,ink,1.5)+P('M0-17L-7-30 0-43 7-30Z',red,brown,1.2)+C(0,-65,3,paper,brown))+C(0,0,17,brass)+C(0,0,10,teal)+C(0,0,6,gold);
const bronzeFace=C(0,0,102,brass,ink,3)+C(0,0,95,ink,ink,2)+C(0,0,89,brass,brown,2.4)+P('M-72 -19L-26 -72M-74 20L24-76M-59 42L56-56M32 68L78 21',nil,ivory,4);
const bronzeBack=C(0,0,102,brass,ink,3)+C(0,0,96,hatch,ink,2)+C(0,0,89,teal,ink,2)+C(0,0,83,brass,ink,1.2)+rosette;
const halo=E(0,0,92,92,paper,gold,2)+E(0,0,84,84,ivory,gold,7)+C(0,0,80,nil,paper,4);
const lightbeam=op(.4,P('M114 50L249 133 462 84 460 232 199 239Z','#ffdf81',ivory,2))+P('M105 78L197 160 386 146M155 68L237 151 409 124',nil,ivory,2.25);
make(173,457,164,garden+put(186,197,1.08,bronzeFace)+show(lightbeam+put(457,164,1.03,halo+op(.68,rosette)))+put(185,275,1.02,stand)+put(73,259,.71,bronzeBack));
const awl=P('M0 0L-12-97H12Z',glass,ink,2)+R(-14,-203,28,102,wood,ink,2,12)+R(-17,-116,34,24,brass,ink,2,4)+R(-19,-200,38,13,brass,ink,2,4)+P('M-5-185v62',nil,gold,2);
make(179,247,184,garden+put(191,194,1.15,bronzeBack)+put(199,277,1.18,stand)+put(456,169,.98,halo+op(.65,rosette))+P('M155 210l67-59',nil,ink,5)+P('M155 208l67-59M416 183l72-56',nil,ivory,3)+show(C(189,188,59,nil,ink,5)+C(191,187,58,nil,paper,3)+C(456,169,56,nil,gold,11)+C(456,169,56,nil,ivory,7))+put(248,182,.96,awl,32));

// 201. Observer downstream. The last rays are still underway.
const star=(x,y,r)=>put(x,y,r/50,spin(4,P('M-9 -5L0-56 9-5Z',ivory,gold,1))+spin(4,P('M-2 -8L-22-23 -10-2Z',paper,nil))+C(0,0,12,ivory,nil));
const stars=seq(107,i=>{const x=(i*i*7+i*171)%600,y=(i*i*19+i*75)%159;return i%13?C(x,y,.4+i%4*.37,i%4?ivory:gold,nil):star(x,y,7)});
const distant=P('M0 228L0 111 18 100 51 118 72 103 93 80 125 131 150 107 163 113 209 131 252 116 280 140 308 125 346 139 395 85 434 97 466 73 496 131 566 112 602 96 602 249Z','#2e5657',ink,1.4)+P('M86 116l8-33 29 58 30-29-5 44 61-22 42-12 39 33 47-14 57-52-4 32 44-21 31-23-4 74 136-49 6 84H85Z',hatch,nil);
const shore=P('M0 180l92-26 98 26 76 8-74 8 30 30-23 9-66 14 17 38L0 327ZM604 138l-129-14-23 23-106 25 103 8-55 20 118 28-22 32 116 21Z',black,ink,1.4)+P('M22 197l200-10M23 200l147 2m-18 12 47 2M417 181l-64-8M412 198l88-1M452 210l70 2',nil,light,1)+put(78,184,.48,house)+put(154,179,.52,house)+R(86,173,5,6,gold,nil)+R(162,166,5,6,gold,nil);
const scholar=P('M-65 132L-58 101Q-49 62-25 43L-15 29V9L14 -18L32 -6L29 34Q50 56 63 81L86 146H-74Z',teal,ink,3)+P('M-23-27Q19-46 35-18Q53 10 18 28L-9 26 -19 14 -32 8 -25 1Z',paper,ink,2)+P('M-36-12Q-13-66 33-36Q52-19 33-9Z',ink)+E(-1,-12,49,7,black)+C(-2,-45,5,gold)+P('M-13 -2Q-1 16-10 41Q-11 52 2 67Q21 48 18 14L19-6Z',black)+P('M16-6Q24 24 40 49Q52 64 55 100L50 133',nil,ink,8)+P('M-25 47Q-4 54 31 36M-30 51Q-4 60 34 40',nil,gold,1.6)+P('M-46 72l-21 74H12L-1 86 -21 122Z',hatch,nil)+P('M-44 77Q-20 111-29 134M17 58L36 101M24 79L34 119',nil,ink,1.4);
const telescope=R(-169,-15,106,30,brass,ink,2,2)+R(-78,-10,78,20,teal,ink,2)+R(-175,-18,17,36,teal,ink,2)+R(-109,-15,10,30,ink)+R(-18,-13,17,26,brass)+E(-177,0,5,17,glass)+P('M-150-8h38M-96-8h15',nil,paper,2);
const moveRay='<g data-light-ray="" class="sb-response" style="transform:translate(calc(var(--u,1) * 147px),calc(var(--u,1) * 68px));opacity:clamp(0,calc(var(--u,1) * 7),1)">'+op(.22,C(121,68,22,gold,nil))+C(121,68,12,nil,paper,1.2)+star(121,68,16)+'</g>';
const river=water(161)+op(.48,R(-3,161,611,214,U('n'),nil))+P('M264 166q176 9 67 44t39 70q61 24-80 58',nil,ivory,1.2)+seq(20,i=>P('M'+(260+(i*11%137))+' '+(182+i*8)+'h'+(21+i*7%62),nil,i%2?gold:ivory,1.5));
make(201,121,68,R(-2,-3,605,370,U('n'))+stars+op(.3,put(331,46,.87,plume)+put(509,65,.7,plume))+distant+river+shore+put(267,262,.72,effect('sb-idle',boat))+P('M-20 318L55 294 142 317 176 348 345 351 402 294 495 287 611 264V366H-23Z',black)+put(416,215,1,telescope,25)+P('M354 203l-47 153M359 206l13 156M368 194l63 160',nil,ink,9)+P('M352 205l-47 154M358 209l11 150',nil,gold,1.4)+put(449,226,1.1,scholar,-6)+flip(put(5,325,.83,leaves,18))+P('M214 109L275 136M208 113l65 28M230 109l48 21',nil,gold,1.7)+star(278,141,8)+star(237,120,7)+hide(star(121,68,47)+C(121,68,32,nil,gold,1.3)+P('M143 75L223 111M138 85L208 114',nil,ivory,1.5))+show(C(121,68,23,nil,'#89a7a0',1.2)+C(121,68,5,teal,nil)+star(215,109,8))+moveRay);

// 204. The historical glass toy. This is a schematic, not an instruction.
const glassPear=P('M155 12C156 -50 212 -93 287-70C350 -50 364 -104 416-113Q472-125 507-98Q469-106 436 -101C361-88 390-12 322 55Q282 93 225 82Q153 72 155 12Z',glass,black,3.1)+P('M178-1Q193-59 263-59Q324-52 349-67M360-70q58-48 105-38',nil,ivory,6.1)+P('M166 32Q202 84 262 65Q271 74 290 58Q344 23 359 -30Q336 34 305 42Q279 6 223 40Q201 53 166 32Z',teal,nil)+P('M172 9C160 48 225 68 241 58Q286 51 312 24M363-40l18-32',nil,light,3.4)+E(208,-22,17,8,ivory,nil)+C(321,-37,7,nil,ivory,2)+C(319,-40,2,ivory,nil)+C(188,24,5,nil,paper,2)+C(268,-31,4,paper,nil);
const shards=seq(108,i=>{const a=2*Math.PI*((i*89)%109)/109,r=13+(i*i*7%109);const x=255+1.79*r*Math.cos(a),y=205+r*Math.sin(a);return put(x,y,.22+(i%8)*.1,P('M-11 -9L8 -19L24 8L-6 16Z',[glass,paper,teal,light,gold][i%5],ink,1.6)+P('M-10 -9L6 1 15 -2 -6 5Z',ivory,nil),i*53%360)});
const shock=seq(39,i=>put(264,200,.7+i%6*.11,P('M0-80l-6-31 6-55 3 31Z',i%3?gold:ivory,nil),i*360/39));
make(204,487,85,R(-5,-5,610,379,U('n'))+R(-6,-6,612,375,hatch,nil)+op(.35,R(-6,-6,618,380,U('p'),nil))+C(284,173,200,nil,gold,2)+C(284,173,189,nil,gold,.6)+op(.21,spin(48,P('M281 1L284 160 287 1Z',gold,nil),284,173))+op(.44,put(-15,284,1.21,jar)+put(576,239,1.01,jar))+desk(270)+E(278,312,195,21,ink,ink,2)+E(274,309,187,17,brass,ink,2)+E(278,309,171,12,hatch)+hide(put(8,192,1,glassPear))+show(shock+shards+P('M410 72Q478 61 520 101L448 84Z',glass,ink,2.4)+P('M491 63l10-35M517 71l27-24M524 128l32 16',nil,ivory,3)));

// 208. A field report, no taxonomic identification.
const sprig=P('M-6 64Q-12 21 3-31Q15-84-2-101M-5 37Q27 6 49-23M-5 19Q-35 9-60-23M-3 -49L-29 -40M0 -27L38 -45M-7 0L34-3M-4 32L27 19M-5-65L-17-65M-7 9L-34 17',nil,brown,4)+seq(7,i=>put(i%2?15:-14,26-i*16,.78-i*.04,P('M-17-2Q-17-42 43-35Q36 12-17-2Z',i%2?light:teal,ink,1.8)+P('M-16 -3Q18-13 40-33M8-13L3-34M22-22L32-19',nil,paper,1.6),i%2?4:-109));
const grove=seq(23,i=>put(19+(i*66)%340,49+(i*i*13)%94,.7+(i%5)/10,P('M-66 6q-4-29 29-35q12-25 47-12q45-18 50 20q30 16 -4 39q-40 11-53 1q-16 21 -44 8Q-69 36-66 6Z',[teal,light,'#6f8554','#37644d'][i%4],ink,1.4)+P('M-56 10q5 11 22 3Q-7 29 9 6Q26 15 55 3Q48 22 15 21Q-27 43-56 10Z',hatch,nil)+P('M-49-12l13-7 11 6m-6 6 9 6m18-18 11-7 20 4M24 3l11-8',nil,paper,1.15)+P('M-50 -7l11 1 6 6M-15 8l11-7 8 2M12-9l4-5 7 2M35 -6l7-3 4 4M25 11l7-1',nil,ink,.88),i%11-6));
const roots=P('M-10 284Q34 256 106 253Q159 214 220 225Q253 222 332 259L305 279 108 305 -10 306Z','#908450',ink,1.8)+P('M-6 265L136 250 53 281 220 254 146 304H-6Z',hatch,nil)+P('M44 290L119 249Q155 195 138 163L30 109 10 78 96 119 126 116 107 59 145 60 157 119Q192 104 235 64L249 71 222 99 304 75 190 154Q155 233 267 269L199 257 212 287 158 252 121 292 130 258Z',wood,ink,2.5)+P('M56 284L149 227 142 162 31 105 109 124 145 152 123 73 159 142 198 104 177 158 162 178 158 233 191 254 155 248Z',hatch,nil)+P('M118 260q41 -35 31 -103M124 243q46 -50 13 -91L51 112M161 230q-3-69 46-103l50-30M174 180q-26 35 18 70M182 159q-24 62 25 87',nil,ink,1.2)+P('M174 154l19-23M154 205l11-52M164 226l20 18',nil,paper,2);
const sample=P('M-111 5L-77 -36L56-23 94 13 73 47 -67 40Z',wood,ink,2)+P('M-106 0l159 17 38-10 -17 34 -137 1Z',hatch)+P('M-94-18l106 17 5-7 47 6M-72 16L66 35M-67 25l61 6',nil,ink,1)+E(65,12,34,35,gold,ink,2.3)+seq(5,i=>E(64,12,5+i*5,3+i*6,nil,brown,1.25));
make(208,186,218,landscape(415,71,45)+water(184)+birds(515,46)+village(457,177,.63)+put(325,232,.8,boat)+roots+grove+put(53,332,1.27,leaves,-10)+put(10,345,.85,rock)+put(19,348,.6,leaves,-5)+hide(put(519,266,.8,boat))+show(put(460,191,1.1,R(-91,-121,179,241,paper,ink,2)+R(-84,-115,166,225,nil,red)+put(7,24,.96,sprig)+seal(52,83,.66),7)+put(337,292,1.09,sample,-10)+put(511,304,.99,brush,17)));

// 239. A heavy wrap and a bow wave, not a collision model.
const steamer=P('M-8 -83H205L365 -102L335 -67L316 -21L284-3H-4Z',black,ink,3)+P('M-6-41L323-44 315-15 277 4H-6Z',red,ink,2)+P('M0-65L348-77M13-57L330-65',nil,gold,3)+R(0,-148,201,62,paper,ink,2)+R(0,-144,201,14,red)+R(0,-160,217,14,wood,ink,2)+seq(7,i=>R(5+28*i,-126,19,28,teal,ink,2,3)+P('M'+(10+28*i)+'-113l8-8',nil,light,1.5))+seq(10,i=>C(15+31*i,-29-i,6,brass,ink,1.5)+C(15+31*i,-29-i,3,black,nil))+R(44,-225,45,63,brown,ink,2)+R(40,-223,54,16,ink)+R(45,-207,43,41,hatch)+R(143,-198,47,40,teal)+R(138,-207,60,9,wood)+R(147,-194,35,21,ivory)+R(232,-248,7,155,wood,ink,2)+P('M235-245L111-154M235-242L341-102M234-211L294-95M338-103V-131L198-118',nil,ink,1.55)+seq(6,i=>P('M'+(203+i*24)+' '+(-118-i*2)+'v27',nil,ink,2))+P('M233-244l-68-8 18 11-23 18 73-5Z',red,ink,1.5)+C(305,-86,9,gold)+C(305,-86,5,black,nil)+P('M68 -224Q44-209 21-221Q6-214-20-226V-256Q-1-275 19-263Q43-266 68-227Z','#847c63',ink,1.3)+P('M16-243l9 9 -34-3',nil,paper,1.1);
const rubber=P('M319 -102l48 -9 15 17-27 44 -22 56 -37-9 20-23 19-46Z',ink,black,2.8)+P('M330-99l35-6 8 9-26 40 -21 51 -18-6',nil,light,2.2)+seq(5,i=>P('M'+(340-i*8)+' '+(-79+i*15)+'l24 10',nil,teal,4))+P('M316-93l47 22m-38 13 27 11',nil,gold,3);
const swell=(anchor,size,body)=>'<g class="sb-response" style="transform-origin:'+anchor+'; transform:scale(calc('+size+' + var(--u,1) * '+(1-size)+'))">'+body+'</g>';
const spray=P('M-10 0Q43-63 85-64Q54-51 72-38Q91-30 105-53Q122-29 86-18Q130-4 174-31Q146-1 76 17L-10 18Z',ivory,ink,1.3)+P('M19 -8Q35 -37 67-51Q39-18 108-7Q74 1 21 4Z',teal,nil)+seq(8,i=>C(34+i*18,-32-(i*i*13)%59,3+i%3,paper,teal,1.2));
make(239,337,205,landscape(386,67,43)+water(204)+birds(416,94)+village(333,185,.43)+flip(put(46,256,1.57,boat))+put(465,221,.44,boat)+put(0,276,1,steamer)+show(put(0,276,1,'<g class="sb-response" style="transform:translateX(calc((var(--u,1) - 1) * 24px))">'+rubber+'</g>')+swell('336px 278px',.18,put(340,277,1.16,spray)))+P('M-6 265q64 11 167 6q108-15 196 3t241 6v86H-8Z',teal,ink,2)+P('M-5 272q94 3 172 4t175 3 265 5M-4 280q114 3 236 1t211 8 158 2',nil,paper,2)+R(0,293,600,69,U('a'),nil)+show(swell('308px 308px',.2,put(237,305,.77,spray)))+P('M26 335q38 -36 113-10t130 7 126-5 177 4',nil,ink,2.2));

window.storyArt=window.storyArt||{};Object.assign(window.storyArt,scenes);
window.storyPoint=window.storyPoint||{};Object.assign(window.storyPoint,points);

})();
