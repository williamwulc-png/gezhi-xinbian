'use strict';
/* One archived phrase per reply. The two ink layers are a tracing mask for
   that particular character and a freely moving, pressure-sensitive trail.
   No point on the handle is used for hit testing, only its actual nib. */
const pens = (() => {
  const words = {1:'電氣',2:'凍冰',8:'機器',26:'格物致知',40:'篇幅',42:'山林',46:'十萬人',48:'水銀',51:'向未試過',62:'專圖',63:'佳章',64:'凍冰而縮',69:'養蜂',73:'裂紋',76:'直行',77:'算理',78:'第一下',113:'四角半',155:'下次再論',156:'圖兩張',159:'照相',173:'合成一鏡',179:'尚未看見',190:'石板',201:'長江之水',204:'冷水',208:'未經目睹',239:'象皮'};
  const quote = n => words[n];
  let pace=1;
  try{ const k=localStorage.getItem('gezhi-nib-v2');if(['0','1','2'].includes(k))pace=Number(k) }catch{}
  function sync(){
    for(const el of document.querySelectorAll('.paceField select')){
      el.value=String(pace);
      el.onchange=()=>{pace=Number(el.value);try{localStorage.setItem('gezhi-nib-v2',String(pace))}catch{}sync()}
    }
  }
  function page(){
    const n=N(), text=readings[n].a, w=quote(n);
    // Never cut through a word on a narrow screen.
    const clause=n===1?text.split('。')[1]:text.split(/[，。！？；、]/u).find(s=>s.includes(w));
    const [lhs,rhs]=clause.split(w);
    const cells=Array.from(w,char=>'<button class="qCell" type="button" aria-label="落笔 '+char+'"><canvas class="qShadow" width="280" height="280"></canvas><canvas class="qPaint" width="280" height="280"></canvas></button>').join('');
    return '<div class="quill">'+
      '<div class="qHead"><b>'+icon('brush')+' 誊写原答</b>'+link('locateText',icon('scan')+' 第'+n+'则',n+'-a')+'</div>'+
      '<p class="qLine">'+lhs+'<strong>'+w+'</strong>'+rhs+'</p>'+
      '<div class="qArea" style="--letters:'+w.length+'"><div id="quillSheet">'+cells+
      '<canvas id="quillWet"></canvas><i class="qTouch"></i>'+
      '<div id="quillNib"><img src="art/brush.svg" alt="" draggable="false"></div></div></div>'+
      '<p id="quillHint" role="status"></p>'+
      '<div class="qFoot"><button id="quillRedo" class="link">重写</button>'+
      '<button id="quillFill" class="link">一笔誊完</button>'+
      '<button id="quillReturn" class="primary" data-do="returnQuill">收笔 '+icon('right')+'</button></div></div>'
  }
  const SZ=280, grid=35, dots=grid*grid;
  function makeCell(el,char,filled){
    const board=el.querySelector('.qPaint'),target=el.querySelector('.qShadow');
    const shape=target.getContext('2d',{willReadFrequently:true});
    const paint=board.getContext('2d');
    const weights=new Uint8Array(dots), touched=new Uint8Array(dots);
    const stencil=document.createElement('canvas');stencil.width=stencil.height=SZ;
    const mask=stencil.getContext('2d');
    const c={el,char,target,board,paint,shape,mask,stencil,weights,touched,amount:0,total:0,filled};
    shape.font='224px Brush, Wen, KaiTi, serif';
    shape.textAlign='left';shape.textBaseline='alphabetic';
    const m=shape.measureText(char);
    const [l,r,a,b]=[m.actualBoundingBoxLeft,m.actualBoundingBoxRight,m.actualBoundingBoxAscent,m.actualBoundingBoxDescent];
    shape.fillStyle='#172723';
    shape.fillText(char,(SZ+l-r)/2,(SZ+a-b)/2);
    const alpha=shape.getImageData(0,0,SZ,SZ).data;
    for(let y=0;y<SZ;y+=2)for(let x=0;x<SZ;x+=2){
      if(alpha[(y*SZ+x)*4+3]<48)continue;
      weights[(y>>3)*grid+(x>>3)]++; c.total++;
    }
    c.redraw=()=>{
      paint.clearRect(0,0,SZ,SZ);
      if(c.filled){paint.drawImage(target,0,0);return}
      paint.drawImage(stencil,0,0);
      paint.globalCompositeOperation='source-in';paint.drawImage(target,0,0);
      paint.globalCompositeOperation='source-over'
    };
    c.redraw();return c;
  }
  function bind(){
    const sheet=$('quillSheet'), wet=$('quillWet'), pen=$('quillNib');
    const auto=$('quillFill'),redo=$('quillRedo'),finish=$('quillReturn'),status=$('quillHint');
    const n=N(), w=quote(n), data=state.ink[n]??={ink:0};
    const trail=wet.getContext('2d'), els=[...sheet.querySelectorAll('.qCell')];
    let drag=null, disposed=false, cells=[], brushAngle=-57, previousRect;
    let hint='', offTimer;
    const ctrl=new AbortController();
    const watch=(el,evt,fn)=>el.addEventListener(evt,fn,{signal:ctrl.signal,passive:false});
    const reduced=()=>!prefs.motion||matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count=()=>cells.reduce((v,c)=>v+Number(c.filled),0);
    function tell(msg){if(msg!==hint){status.textContent=hint=msg}}
    function prompt(){
      const size=count(), next=cells.find(c=>!c.filled), complete=!next;
      for(const c of cells){
        c.el.classList.toggle('qNext',c===next);c.el.classList.toggle('qFull',c.filled);
        c.el.setAttribute('aria-pressed',String(c.filled))
      }
      sheet.classList.toggle('qComplete',complete);
      redo.disabled=!size&&!cells.some(c=>c.amount);
      auto.hidden=complete;
      finish.disabled=!complete;
      if(complete)tell('「'+w+'」已落墨');
      else if(size)tell('再写「'+next.char+'」');
      else tell('每字描一小段，或逐字点印')
    }
    function apply(c){
      if(c.filled)return;
      c.filled=true;c.redraw();
      if(!reduced())c.board.animate([{opacity:.55,transform:'scale(.982)'},{opacity:1,transform:'scale(1.012)'},{transform:'scale(1)'}],{duration:230});
      play('write')
    }
    function commit(){
      data.ink=count();data.mask=cells.reduce((m,c,i)=>c.filled?m|(1<<i):m,0);prompt();save()
    }
    function prepare(){
      const oldMask=cells.length?cells.map(c=>c.filled):els.map((_,i)=>Number.isInteger(data.mask)?!!(data.mask&(1<<i)):i<data.ink);
      cells=els.map((el,i)=>makeCell(el,w[i],oldMask[i]));prompt()
    }
    function extent(){
      const rc=sheet.getBoundingClientRect();
      const px=Math.min(2.5,devicePixelRatio||1);
      wet.width=Math.round(rc.width*px);wet.height=Math.round(rc.height*px);
      previousRect=rc;
      trail.setTransform(wet.width/rc.width,0,0,wet.height/rc.height,0,0)
    }
    function fade(){
      wet.style.opacity='0';clearTimeout(offTimer);
      offTimer=setTimeout(()=>{if(!drag)trail.clearRect(0,0,wet.width,wet.height)},245)
    }
    function finishStroke(){
      const prev=drag;drag=null;
      if(prev&&sheet.hasPointerCapture(prev.id))sheet.releasePointerCapture(prev.id);
      sheet.classList.remove('qPressed');fade()
    }
    function out(){
      sheet.classList.remove('qHover','qFinger')
    }
    function reset(){
      disposed=true;finishStroke();clearTimeout(offTimer);out();
      ctrl.abort();observer.disconnect()
    }
    function point(e){
      const rc=sheet.getBoundingClientRect(), x=e.clientX-rc.x,y=e.clientY-rc.y;
      const inside=x>=0&&x<=rc.width&&y>=0&&y<=rc.height;
      return {x,y,inside,t:e.timeStamp,p:e.pressure,kind:e.pointerType,wx:rc.width,hy:rc.height}
    }
    function show(p){
      if(!p.inside){out();return}
      if(!drag){
        const room=innerWidth-previousRect.x-previousRect.width;
        brushAngle=room<100?-77:-57
      }
      // The tip of the paths in art/brush.svg is (1,38) in a 540 × 68 viewBox.
      sheet.classList.add('qHover');
      sheet.classList.toggle('qFinger',p.kind==='touch');
      sheet.style.setProperty('--px',p.x/p.wx*100+'%');sheet.style.setProperty('--py',p.y/p.hy*100+'%');
      pen.style.setProperty('--angle',brushAngle+'deg')
    }
    function cellHit(x,y,pad=0,ref){
      // Equal-width cells. Normalized coordinates are invariant under the
      // responsive and entrance scaling transforms used by the paper.
      const p=ref||drag.last;
      const col=x*cells.length/p.wx, i=Math.floor(col);
      const u=col-i,v=y/p.hy;
      if(cells[i]&&Math.min(u,1-u,v,1-v)>=pad)return {c:cells[i],u,v}
    }
    function mark(hit,radius){
      const {c,u,v}=hit;
      if(c.filled)return;
      const x0=Math.max(0,Math.floor((u-radius)*grid)),y0=Math.max(0,Math.floor((v-radius)*grid));
      const x1=Math.min(grid,Math.ceil((u+radius)*grid)),y1=Math.min(grid,Math.ceil((v+radius)*grid));
      let charged=false;
      for(let r=y0;r<y1;r++)for(let j=x0;j<x1;j++){
        const z=r*grid+j;
        if(c.touched[z]||!c.weights[z])continue;
        if(((j+.5)/grid-u)**2+((r+.5)/grid-v)**2>radius*radius)continue;
        c.amount+=c.weights[z];c.touched[z]=1;charged=true;
      }
      if(charged){
        c.mask.beginPath();c.mask.arc(u*SZ,v*SZ,radius*SZ,0,Math.PI*2);c.mask.fill();
        drag.dirty.add(c)
      }
    }
    function stroke(p){
      const prev=drag.last,d=Math.hypot(p.x-prev.x,p.y-prev.y);
      if(p.inside&&prev.inside){
        const scale=p.hy, pressure=p.kind==='pen'&&p.p?p.p:.5;
        const speed=d/Math.max(1,p.t-prev.t);
        const target=Math.min(14,Math.max(2.4,scale*.073*(.6+pressure)/(1+speed*.3)));
        const width=drag.width=drag.width*.6+target*.4;
        trail.lineCap='round';trail.lineJoin='round';trail.lineWidth=width;
        trail.strokeStyle='rgba(12,30,29,.78)';trail.fillStyle='rgba(12,30,29,.78)';
        if(!d&&drag.travel===0){
          trail.beginPath();trail.arc(p.x,p.y,width*.65,0,2*Math.PI);trail.fill()
        } else if(d) {
          trail.beginPath();trail.moveTo(prev.x,prev.y);trail.lineTo(p.x,p.y);trail.stroke()
        }
        drag.travel+=d;
        drag.excursion=Math.max(drag.excursion,Math.hypot(p.x-drag.origin.x,p.y-drag.origin.y));
        // Subsample line segments in *cell* space, so slow tracing and quick,
        // coalesced gestures expose the same painted path. Jumps across the
        // edge of the paper never create false diagonal strokes.
        const steps=Math.max(1,Math.ceil(d/Math.max(2,scale/25)));
        for(let i=1;i<=steps;i++){
          const hit=cellHit(prev.x+(p.x-prev.x)*i/steps,prev.y+(p.y-prev.y)*i/steps);
          if(!hit)continue;
          mark(hit,[.13,.165,.2][pace]);
        }
        for(const c of drag.dirty){
          if(c.filled)continue;
          c.redraw();
          if(drag.excursion>scale*.11 && c.total && c.amount/c.total>=[.39,.31,.24][pace]){
            // A single accidental flick across the whole sheet may finish
            // its starting character, never an entire multi-character line.
            if(p.t-drag.origin.t<70&&drag.completed>0)continue;
            apply(c);drag.completed++;commit()
          }
        }
        drag.dirty.clear();
        if(d>1)play('write')
      }else drag.left=true;
      drag.last=p
    }
    function begin(e){
      if(drag||e.button!==0||!e.isPrimary)return;
      const p=point(e);if(!p.inside)return;
      const first=cellHit(p.x,p.y,.055,p);
      if(count()===cells.length)return;
      e.preventDefault();
      show(p);sheet.setPointerCapture(e.pointerId);
      sheet.style.setProperty('--downX',100*p.x/p.wx+'%');
      sheet.style.setProperty('--downY',100*p.y/p.hy+'%');
      drag={id:e.pointerId,origin:p,last:p,first:first?.c,width:p.hy*.045,travel:0,excursion:0,dirty:new Set(),completed:0,left:false};
      clearTimeout(offTimer);trail.clearRect(0,0,wet.width,wet.height);
      wet.style.opacity='1';sheet.classList.add('qPressed');stroke(p);play('write')
    }
    function move(e){
      if(!e.isPrimary||(drag&&e.pointerId!==drag.id))return;
      const p=point(e);
      if(!drag){if(e.pointerType!=='touch')show(p);return}
      if(e.pointerType==='mouse'&&!(e.buttons&1)){stop(e);return}
      e.preventDefault();
      const events=e.getCoalescedEvents?.()||[];
      for(const event of events)stroke(point(event));
      if(!events.length||p.t!==drag.last.t||p.x!==drag.last.x||p.y!==drag.last.y)stroke(p);
      show(p)
    }
    function stop(e){
      if(!drag||drag.id!==e.pointerId)return;
      const p=point(e);
      if(e.type==='pointerup'){
        stroke(p);
        const tapped=drag.excursion<=Math.max(5,p.hy*.045);
        if(drag.first&&tapped&&!drag.left&&cellHit(p.x,p.y,.072)?.c===drag.first&&!drag.first?.filled){
          apply(drag.first);commit()
        }
      }
      const little=!drag.completed&&drag.first&&!drag.first.filled;
      finishStroke();prompt();
      if(little&&e.type==='pointerup')tell('再描一笔，或轻点淡字落印');
      if(e.type==='pointerup'&&e.pointerType==='mouse')show(p);else out()
    }
    function quick(){
      finishStroke();for(const c of cells)apply(c);
      commit();out();play('stamp')
    }
    function clear(){
      finishStroke();
      for(const c of cells){
        c.filled=false;c.amount=0;c.touched.fill(0);c.mask.clearRect(0,0,SZ,SZ);c.redraw()
      }
      commit();out();play('turn')
    }
    prepare();extent();
    // If the player reaches the press before the bundled fonts have loaded,
    // repaint only while the sheet is still pristine.
    document.fonts?.ready.then(()=>{if(!disposed&&!drag&&!cells.some(c=>c.amount))prepare()});
    const observer=new ResizeObserver(()=>{
      if(disposed||Math.abs(sheet.getBoundingClientRect().width-previousRect.width)<.25)return;
      finishStroke();extent();out()
    });
    observer.observe(sheet);
    watch(sheet,'pointerdown',begin);
    watch(sheet,'pointermove',move);
    for(const name of ['pointerup','pointercancel','lostpointercapture'])watch(sheet,name,stop);
    watch(sheet,'pointerleave',()=>{if(!drag)out()});
    watch(window,'blur',()=>{finishStroke();out()});
    watch(sheet,'contextmenu',e=>e.preventDefault());
    watch(sheet,'dragstart',e=>e.preventDefault());
    watch(sheet,'click',e=>{
      if(e.detail!==0||e.pointerType)return;
      const i=els.indexOf(e.target.closest('.qCell'));
      if(i!==-1&&!cells[i].filled){apply(cells[i]);commit()}
    });
    watch(auto,'click',quick);watch(redo,'click',clear);
    return {reset,end:finishStroke}
  }
  return {sync,quote,page,bind}
})();
function quillPage(){return pens.page()}
function quillBind(){activePen=pens.bind();return activePen}
