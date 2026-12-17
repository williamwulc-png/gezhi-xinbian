'use strict';
(() => {
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const ink='#443421', teal='#315954', amber='#99522d';
  const options={
    173:['点镜转面，看墙上光斑。','光中也有花纹。再点看镜背。'],
    201:['点图，让星光熄灭、江水断源。','余光余流仍在。再点看后来。','此时光与水才断。点图重看。'],
    204:['点断玻璃茄的细尾，看另一端。','细尾一断，通体粉碎。点图复原。'],
    239:['点按或横拖，改变船首胶层。','已包一层。再点加厚，看水纹。','原答称过厚碍船。点图复原。']
  };
  let serial=0;
  const clamp=x=>Math.max(0,Math.min(1,x));
  const grad=(name,colors,angle='x1="0" x2=".35" y2="1"')=>`<linearGradient id="${name}" ${angle}>${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const defs=()=>`<defs>
    ${grad('gzc-bronze',['#403d28','#ac8750','#ead193','#897b48','#48442d'])}
    ${grad('gzc-sheen',['#507768','#e9ebc9','#fff4cf','#a8bfab','#edd590','#846834'])}
    ${grad('gzc-glass',['#183c37','#9eb69a','#ebefd2','#799f91','#3a645d','#c8ddbc','#50746a'])}
    ${grad('gzc-water',['#6a9b8b','#d9dcc0','#9bb9a7','#668782'])}
    ${grad('gzc-sunbeam',['#fff7b7','#ffefac','#fff9cf'],'x2="1" y2="0"')}
    <pattern id="gzc-scratches" width="3" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
      <path stroke="${ink}" opacity=".55" stroke-width=".65" d="M1 0v7"/>
    </pattern>
  </defs>`;
  const flash=(x,y,r,c)=>`<path fill="${c}" stroke="none" transform="translate(${x} ${y}) scale(${r/10})" d="M0-11Q1 0 9 0Q1 1 0 11Q-1 1-9 0Q-1-1 0-11Z"/>`;
  const sun=(x,y)=>`<g transform="translate(${x} ${y})" stroke="#9b592d" stroke-width=".8">
    ${repeat(22,i=>`<path transform="rotate(${i*360/22})" d="M0-13v-${i%2?3:6}"/>`)}
    <circle r="10.5" fill="#bd5633"/><circle r="8.2" stroke="#e5ab60" fill="none"/></g>`;
  const cloud=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" opacity=".6" stroke-width=".9" d="M-4 2h58M5-2h11c4-8 10-3 11-7s11-7 15 2q6-3 8 2h14M27 6h9m4 0h19"/>`;
  const vanes=()=>`<g>${repeat(8,i=>`<g transform="rotate(${i*45})">
    <path d="M0-6C1-13 10-11 8-20Q7-25 0-29Q-8-25-7-18C-5-11-2-15 0-6Z" fill="currentColor" stroke-width=".7"/>
    <path d="M0-8V-23M0-15l4-6M0-18l-3-4" stroke="#fff1bd" stroke-width=".65"/>
    <circle cx="12" cy="-28" r="1.6" fill="currentColor" stroke-width=".5"/>
  </g>`)}<circle r="6" fill="currentColor"/><circle r="4" stroke="#f5dc9b" stroke-width="1.1"/></g>`;

  function mirror(){
    return `
      ${cloud(10,24,.8)}${cloud(216,98,.6)}${sun(187,22)}
      <ellipse cx="87" cy="114" rx="67" ry="4" fill="${ink}" opacity=".12" stroke="none"/>
      <path d="M50 109q16-3 20-27h34q4 24 20 27H50Zm-6 0h85v5H44Z" fill="#8c542d" stroke-width="1.4"/>
      <path d="M51 111h70m-60-5q11-7 14-18m38 18q-10-6-13-18" stroke="#efcf90"/>
      <path d="M266 13l42-10 48 10m-48-10v4" stroke-width="1.2"/>
      <rect fill="#ead1a1" x="254" y="13" width="112" height="97"/>
      <rect fill="#f6e5bc" x="258" y="16" width="104" height="90" stroke="#947249" stroke-width=".8"/>
      <path d="M262 20v81m96-81v81" stroke="#b69c6d" opacity=".6"/>
      ${[11,110].map(y=>`<g transform="translate(0 ${y})"><rect x="248" width="124" height="5" fill="url(#gzc-bronze)" rx="1"/><path d="M252 0v5m116 0v5"/></g>`).join('')}
      <g class="gzc-reflex" opacity="0">
        <path fill="url(#gzc-sunbeam)" opacity=".6" stroke="#c39840" d="M180 27 91 74l217 29V23L94 42l98-11Z"/>
        <path stroke="#a17134" stroke-dasharray="6 3" d="m174 31-78 23 171 7"/>
        <ellipse cx="309" cy="61" rx="47" ry="41" fill="#fff8cc" stroke="#edbf59"/>
        <g transform="translate(309 61) scale(1.15 1.03)" color="#b57c36" stroke="#945a27" opacity=".77">${vanes()}</g>
      </g>
      <g transform="translate(87 56) rotate(-9)">
        <g class="gzc-coin" transform="scale(.94 1)">
          <circle cx="-3" r="45" fill="#433924" stroke-width="1.6"/>
          <circle r="45" fill="url(#gzc-bronze)" stroke-width="1.7"/>
          <circle r="42" stroke="#f6d99b"/>
          <g class="gzc-relief" color="#c4a667">
            <circle r="40" stroke="#554424" stroke-width="3.8" stroke-dasharray="1 2.8"/>
            <circle r="36.5" fill="#43605a" stroke="#e1c281" stroke-width="1.8"/>
            <circle r="34" stroke="#bdad7e" stroke-width="1"/>${vanes()}
          </g>
          <g class="gzc-polish" opacity="0"><circle r="40" fill="url(#gzc-sheen)"/><path d="M-31 14 2-30M-29 21l12-15M17-26l-22 28" stroke="#fffbde" stroke-width="2.5"/>${flash(12,-11,10,'white')}</g>
        </g>
      </g>
      <path d="M41 42Q19 48 27 64Q32 74 53 77m-9-6 9 6-11 3" stroke="#a0341c" stroke-width="1.7"/>
    `
  }

  function distance(){
    const wave='M20 80Q54 67 96 78T179 80T262 74T343 80L390 110Q337 116 299 109T221 111T147 109T64 111L17 107Z';
    return `
      <defs><clipPath id="gzc-wave"><path d="${wave}"/></clipPath><clipPath id="gzc-supply"><rect class="gzc-cut" x="0" y="2" width="405" height="118"/></clipPath></defs>
      ${cloud(92,19,.64)}${cloud(238,36,.82)}
      <g opacity=".5" fill="${ink}" stroke="none">${repeat(15,i=>`<circle cx="${62+i*19}" cy="${6+((i*17)%37)}" r="${i%3?.85:1.22}"/>`)}</g>
      <g transform="translate(28 28)" class="gzc-star">
        <circle r="19" stroke="#cb924e" opacity=".5" stroke-dasharray="1 4" stroke-width="2"/>
        ${flash(0,0,21,'#9b4526')}${flash(0,0,10,'#fdf4b3')}
        <path d="M-11-11 11 11M11-11-11 11" stroke="#bd853b" stroke-width="1.5"/>
      </g>
      <path stroke="#8c6d44" stroke-dasharray="3 4" d="M47 28H353"/>
      <g transform="translate(364 28)">
        <path d="M-18 0Q-1-23 18 0Q0 18-18 0Z" fill="#f6e9c3" stroke-width="1.5"/>
        <path d="M-17-7q14-17 30-4m-22 23q9 5 20-2"/>
        <circle r="7.5" fill="#3e5348"/><circle r="4" fill="#292217"/><g class="gzc-glint">${flash(-2,-2,3.5,'#fff')}</g>
      </g>
      <path d="M8 102 9 72 19 60 24 63 35 49 44 58 49 55 70 78 119 87 146 78 156 68 170 71 186 61 206 75 222 70 246 90 272 81 282 71 294 75 311 62 322 67 338 53 345 60 356 58 390 86 390 102Z" fill="#b2b394" stroke="${teal}"/>
      <path d="M8 73 28 65 35 49 40 64 70 80 136 88 186 61 186 71 212 86 275 86 338 53 333 64 379 88V105H8Z" fill="url(#gzc-scratches)" stroke-width=".6"/>
      <path d="M12 87Q45 80 87 90T182 85T275 96L387 95" stroke="#a08454" stroke-width="4"/>
      <g clip-path="url(#gzc-supply)">
        ${repeat(13,i=>`<g class="gzc-ray" transform="translate(${53+i*23} 28)">${flash(0,0,5.8,'#af5927')}<path stroke="#b87931" d="M-12 0h7"/></g>`)}
        <path d="${wave}" fill="url(#gzc-water)" stroke="${teal}"/>
        <g clip-path="url(#gzc-wave)">${repeat(41,i=>`<path class="gzc-eddy" transform="translate(${(i*39)%361} ${76+(i*19)%35})" stroke="${i%2?'#fef2cb':teal}" stroke-width="${i%2?1.5:.9}" d="M0 0q5-3 12 0t12 0m4 0h4"/>`)}</g>
      </g>
      <path d="M6 111q16-13 38-9l7 6 24 4 37-1m124 3q20-6 40-1h58m-300-9 5-11 6 7 10 1 9 7" fill="#8c9877" stroke="#43584b"/>
      <path d="m365 56 13 8-13 8m13-8h-21m-176-8 9-5-9-5m9 5h-15" stroke="${amber}" stroke-width="1.4"/>
    `
  }
  const glassShape='M111 25C68 23 47 58 72 85C94 110 140 98 170 81C202 62 219 48 254 46Q276 45 304 52Q269 40 239 40C187 40 154 26 111 25Z';
  const shards=Array.from({length:135},(_,i)=>{
    const a=2.4*i, r=Math.sqrt(i/135);
    const x=123+57*r*Math.cos(a),y=61+32*r*Math.sin(a);
    return [x,y,101+((i*47)%162),108-((i*7)%13),2+((i*29)%9)/2.5]
  });
  function drop(){
    return `
      <defs><clipPath id="gzc-bulb"><path d="${glassShape}"/></clipPath></defs>
      <path d="M20 109H382m-338 4h89m17 0h77m6-1 106 2" stroke="#987750" opacity=".8"/>
      <ellipse cx="137" cy="103" rx="79" ry="5" fill="${ink}" opacity=".15" stroke="none"/>
      <g class="gzc-head">
        <path d="${glassShape}" stroke="#263f39" fill="url(#gzc-glass)" stroke-width="1.7"/>
        <g clip-path="url(#gzc-bulb)">
          <path d="M54 63Q81 88 122 87Q179 86 202 50L262 42L199 90L110 112L42 82Z" fill="url(#gzc-scratches)"/>
          <path d="M66 63Q66 22 137 31L240 44M94 94Q126 103 177 71M247 44Q197 44 154 62" stroke-width="1.15" stroke="#31584d"/>
          <path d="M78 49q9-22 62-15Q108 33 78 49Z" fill="#fff8dc" stroke="#fff6d6" stroke-width="2"/>
          <path d="M80 80Q109 103 155 78M150 36 194 42M84 39l7-3M185 58Q218 41 267 45" stroke="#e3edcc" stroke-width="1.7"/>
          ${flash(128,36,10,'#fffbdf')}
          <g class="gzc-cracks" opacity="0" stroke="white">${repeat(13,i=>`<path d="M228 44 175 ${26+i*5} 131 ${32+i*5} 98 ${i*10+6} 61 ${i*9+7}"/>`)}</g>
        </g>
      </g>
      <path class="gzc-tail" d="M303 51Q333 62 351 51Q338 62 303 52Z" stroke="#345745" fill="#81a595" stroke-width="1.4"/>
      <g class="gzc-target" stroke="#9d361f" stroke-width="1.4">
        <circle r="15" cx="304" cy="52" stroke-dasharray="2.5 3"/>
        <path d="M315 23q-8 4-10 12m-4-8 4 8 7-4M302 44l5 14"/>
      </g>
      <g class="gzc-powder" opacity="0" stroke-width=".6">
        ${shards.map(([x,y,,,s],i)=>`<path fill="${['#385750','#6f9785','#aec1a5','#f7e9b8'][i%4]}" stroke="#395047" d="M0 0L${s} ${-s*.66}l-${s*.12} ${s}Z" transform="translate(${x} ${y})"/>`).join('')}
      </g>
    `
  }
  function boat(){
    return `
      ${cloud(17,25,.72)}${cloud(244,31,.92)}${sun(327,26)}
      <path d="M6 84 24 76 27 69 35 65 47 73 52 70 68 79H231L255 63 267 70 284 54 314 79 333 61 343 59 353 45 361 50 368 47 394 76V89H6Z" fill="#a89c76" opacity=".5"/>
      <path d="M256 77l28-23-8 13 2 4 10 4m40 3 25-33-7 13 17-6 17 11 8 13M16 83l19-18-2 10 8 5" fill="url(#gzc-scratches)" opacity=".8"/>
      <path fill="url(#gzc-water)" stroke="${teal}" d="M8 85q31-5 79 0t91 1q60-4 110 0t105 1v17q-40 14-96 8t-100 1-124-2Q45 108 8 112Z"/>
      <g class="gzc-hull">
        <path d="m68 15 2 59m76-69v77m47-57-2 55" stroke-width="2.3"/>
        <path d="M68 19 40 70m106-60 90 66m-90-66L89 72m105-47 40 45" stroke-width=".8"/>
        <path d="M146 4q-9 4-29 3l29 7ZM68 15l-18 4 18 3Z" fill="#a53c27"/>
        <g fill="#b96438">
          <path d="M146 13Q120 15 113 21L105 59Q138 67 159 59L166 30Z"/>
          <path d="M68 24 51 30l-4 20 29 5 4-23Z"/>
        </g>
        <path d="m194 26-18 4-7 29 34-1 5-18Z" fill="#dfbb77"/>
        ${repeat(6,i=>`<path d="M${113-1.3*i} ${21+7.4*i}q17 4 ${38+i*2.3} ${-4+i*.85}M${51-.6*i} ${30+4*i}l27 4M${176-i*1.2} ${32+i*5}l${23+i*1.5} 2" stroke-width="1.1"/>`)}
        <path d="M114 23l-6 34 14 5 2-35m56 9-4 20 11 2-5-22" fill="url(#gzc-scratches)" stroke-width=".7"/>
        <path d="M47 71V55h39l10 17Zm75 4V65h38v10Zm46 0V64l40 3 2 5Z" fill="#dbaa64"/>
        <path d="M41 54h46l6 5-49-2Zm10 6h6v7h-6Zm12 0h6v7h-6Zm12 0h6v7h-6Zm62 8h17v5h-17Zm38-1h28v5h-28Z" fill="#433b2c"/>
        <path stroke-width="1.6" d="M27 60Q126 91 243 63L219 99H64Q44 94 27 60Z" fill="#905334"/>
        <path d="M27 60Q126 91 243 63L238 70Q135 95 31 67Z" fill="#e5af5a"/>
        <path d="M39 77q57 23 191 5M54 87q70 17 172 2" stroke="#402b21"/>
        ${repeat(11,i=>`<circle cx="${54+i*16}" cy="${76+9*Math.sin(i*.29)}" r="2.3" stroke="#deb25c" fill="#3c3730"/>`)}
        <circle cx="218" cy="74" r="4.5" fill="#efdcad"/><circle cx="220" cy="74" r="2.4" fill="#352d22"/>
        <g class="gzc-pad" opacity="0"><path class="gzc-fender" d="M241 65Q238 81 220 97" stroke="#272c26" stroke-width="9"/><path d="M242 65Q239 81 221 97" stroke="#918372" stroke-dasharray="3 3" stroke-width="2"/></g>
      </g>
      ${repeat(26,i=>`<path class="gzc-current" transform="translate(${(i*67)%353+12} ${91+(i*3)%22})" stroke-width="1.2" stroke="${i%2?'#f6ebbf':teal}" d="M0 0q3-3 9 0t10 0m4-1h7"/>`)}
      <g class="gzc-spray" stroke="#35574b">
        <path d="M221 101q33-6 30-22q9 4 4 12q13-8 18-3q-10 2-14 8l21-1q-18 4-32 7Z" fill="#ecedcd"/>
        <path d="M249 91q3-3 1-9m14 1 5-4m-8-1 2-4m-8-2-3-7m9 32 9-1"/>
      </g>
    `
  }

  const draw={173:mirror,201:distance,204:drop,239:boat};
  window.curio=function(n){
    n=+n;
    if(!draw[n])return '';
    const art=(defs()+draw[n]()).replace(/((?:id="|#)gzc-)/g,'$1'+(++serial)+'-');
    return `<button type="button" class="gzc" data-curio="${n}">
      <svg aria-hidden="true" viewBox="0 0 400 122" fill="none" stroke="${ink}" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">${art}</svg>
      <span class="gzc-note"><span class="gzc-caption" aria-live="polite">${options[n][0]}</span><span class="gzc-mark">${n===201?'譬喻':'示意'}</span></span>
    </button>`
  };
  window.wakeCurio=function(n,done){
    n=+n;
    const target=document.querySelector('.gzc[data-curio="'+n+'"]');
    if(!target||!draw[n]||target.dataset.ready)return;
    target.dataset.ready='1';
    const part=s=>target.querySelector('.gzc-'+s);
    const set=(s,props)=>{const node=part(s);for(const k in props)node.setAttribute(k,props[k])};
    const drops=n===204?[...part('powder').children]:[];
    const nodes=q=>Array.from(target.querySelectorAll(q),e=>[e,e.getAttribute('transform')]);
    const transient=n===201?nodes('.gzc-ray,.gzc-eddy'):n===239?nodes('.gzc-current'):[];
    let value=0,position=0,raf=0,credited=false,firstX=null,pressLevel=0,moved=false;
    const frame=t=>{
      position=t;
      if(n===173){
        const k=Math.cos(t*Math.PI);
        set('coin',{transform:'scale('+(k*.94||.035)+' 1)'});
        set('relief',{opacity:k>0?1:0});
        set('polish',{opacity:k<=0?1:0});
        set('reflex',{opacity:clamp((t-.46)*2)});
      }else if(n===201){
        set('star',{opacity:1-clamp(t*3)});
        set('glint',{opacity:1-clamp((t-1.72)*7)});
        set('cut',{x:t*197});
        for(const [e,pos] of transient)e.setAttribute('transform','translate('+(t*16)+' 0) '+pos);
      }else if(n===204){
        const p=clamp((t-.12)/.88);
        set('cracks',{opacity:clamp(t*9)});
        set('head',{opacity:1-clamp((t-.12)*12)});
        set('target',{opacity:1-clamp(t*8)});
        set('tail',{transform:'translate('+(6*t)+' '+(48*t*t)+') rotate('+(t*19)+' 303 51)'});
        set('powder',{opacity:clamp(p*20)});
        drops.forEach((el,i)=>{
          const [x,y,X,Y]=shards[i],z=clamp(p*(1+i%7*.037));
          const xx=x+(X-x)*(1-(1-z)**2);
          const yy=y+(Y-y)*z*z-(i%4)*20*z*(1-z);
          el.setAttribute('transform','translate('+xx+' '+yy+') rotate('+Math.round((i%13-5)*48*z)+')');
        });
      }else if(n===239){
        set('pad',{opacity:clamp(t*3)});
        set('fender',{'stroke-width':1+8*t});
        set('spray',{transform:'translate('+(221+1.8*t)+' 101) scale('+(.35+t*.45)+') translate(-221 -101)'});
        for(const [e,pos] of transient)e.setAttribute('transform','translate('+(-3*t)+' 0) '+pos);
      }
    };
    const select=next=>{
      const count=options[n].length;
      next=(next+count)%count;
      if(next===value)return;
      value=next;
      cancelAnimationFrame(raf);
      const start=position,at=performance.now();
      const instant=matchMedia('(prefers-reduced-motion: reduce)').matches||(typeof prefs!=='undefined'&&prefs.motion===false);
      part('caption').textContent=options[n][value];
      const ms=next===0?0:({173:650,201:1170,204:620,239:420})[n];
      function advance(time){
        if(!target.isConnected)return;
        const progress=clamp((time-at)/ms);
        frame(start+(next-start)*(progress*progress*(3-2*progress)));
        if(progress<1)raf=requestAnimationFrame(advance);
      }
      if(instant||!ms)frame(next);
      else raf=requestAnimationFrame(advance);
      if(!credited){credited=true;if(typeof done==='function')done()}
    };
    frame(0);
    target.addEventListener('click',e=>{
      if(moved&&e.detail){moved=false;return}
      select(value+1);
    });
    target.addEventListener('keydown',e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(value+(e.key==='ArrowRight'?1:-1))}
    });
    if(n===239){
      target.addEventListener('pointerdown',e=>{
        if(!e.isPrimary||e.button!==0)return;
        moved=false;firstX=e.clientX;pressLevel=value;
        target.setPointerCapture(e.pointerId)
      });
      target.addEventListener('pointermove',e=>{
        if(!e.isPrimary||firstX===null)return;
        const steps=Math.round((e.clientX-firstX)/Math.max(40,target.clientWidth*.13));
        if(steps)moved=true;
        if(moved)select(Math.max(0,Math.min(2,pressLevel+steps)))
      });
      target.addEventListener('lostpointercapture',()=>{firstX=null});
    }
  };
})();

