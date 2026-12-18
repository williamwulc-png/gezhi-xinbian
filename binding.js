function saveBound(data) {
  'use strict';
  // The app calls this directly from the player's save button. No downloads on load.
  if (navigator.userActivation && !navigator.userActivation.isActive) return false;
  if (!data || !Array.isArray(data.issues) || !data.issues.length || typeof editionAssets==='undefined') return false;
  const assets=editionAssets;
  const text=x=>String(x??'').trim();
  const safe=x=>text(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const line=x=>safe(text(x).replace(/\s+/g,' '));
  const drawnHive='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(hiveDrawing());
  const asset=(dict,k)=>dict===assets.plates&&k===206?drawnHive:Object.prototype.hasOwnProperty.call(dict,k)?dict[k]:'';
  const positive=x=>Number.isSafeInteger(Number(x))&&Number(x)>0?Number(x):0;
  const source=(s,label)=>{
    try {
      const u=new URL(text(s));
      if (u.protocol==='https:'&&!u.username&&!u.password)
        return `<a href="${safe(u.href)}" rel="noopener noreferrer" target="_blank">${label} ↗</a>`;
    } catch {}
    return '';
  };
  const digits='〇一二三四五六七八九';
  const cn=i=>i<10?digits[i]:i<100?(i>=20?digits[Math.floor(i/10)]:'')+'十'+(i%10?digits[i%10]:''):String(i);
  const num=i=>String(i).padStart(2,'0');
  const volumes=data.issues.filter(v=>v && Array.isArray(v.pages));
  if (!volumes.length) return false;
  const editor=line(data.editor)||'未署名';
  const theme=data.cover==='绛红'?'red':data.cover==='松绿'?'green':'blue';
  const complete=volumes.length>1;
  const binding=data.ship?'震泽寄本·四册':complete?cn(volumes.length)+'期合订本':'第'+cn(positive(volumes[0].index)||1)+'期';
  const title='格致新编 · 晚清来信 · '+binding;
  const scripts="document.getElementById('press').onclick=function(){window.print()}";
  const pages=[],contents=[];
  const reserve=()=>pages.push('');
  const href=(n,label)=>`<a href="#leaf-${n}">${label}</a>`;
  const tocRow=(page,prefix,label)=>`<a href="#leaf-${page}"><span class="red">${prefix}</span><strong>${label}</strong><i></i><span>${num(page)}</span></a>`;
  const illustration=(art,cls='illustration')=>{
    const src=asset(assets.pictures,text(art));
    return src?`<img class="${cls}" src="${src}" alt="">`:'';
  };
  function sheet(n,head,body,style='',back=1){
    pages[n-1]=`<article class="leaf ${style}" id="leaf-${n}">
      <div class="head"><a href="#cover">格致新編</a><span>${head}</span></div>
      ${body}
      <footer><div>${href(1,complete?'总目':'本期目录')}${back>1?'　·　'+href(back,'本期目录'):''}</div><span>第${cn(n)}页</span></footer>
    </article>`;
  }
  function passage(label,original,plain,revised=false){
    if(!text(original)&&!text(plain)) return '';
    return `<section class="passage"><h3><b>${label}</b>${revised?'试编改答':'原刊节录'}</h3>
      ${text(original)?`<blockquote lang="${revised?'zh-CN':'zh-Hant'}">${line(original)}</blockquote>`:''}
      ${text(plain)?`<p class="translation"><span>白话</span>${line(plain)}</p>`:''}</section>`;
  }
  function intro(f,heading,tag){
    return `<div class="ornament">${illustration(f.art)}
      <div><div class="heading">${tag}</div><h2>${heading}</h2></div></div>`;
  }
  // Prefer sentence breaks and keep each source passage on one page.
  function paginate(value,limit=330){
    let rest=Array.from(text(value).replace(/\s+/g,' '));
    const parts=[];
    while(rest.length>limit){
      let stop=limit;
      while(stop>limit*.65&&!/[。！？；，、,.!?]/.test(rest[stop-1])) stop--;
      if(stop<=limit*.65) stop=limit;
      parts.push(safe(rest.splice(0,stop).join('')));
    }
    if(rest.length) parts.push(safe(rest.join('')));
    return parts;
  }
  // Derive the two modern diagrams only when their exact terms occur in the supplied explanation.
  function working(n,part,arc){
    if(n===40&&typeof fieldArc==='function')return '<figure class="work"><figcaption>若以百丈之邊為弧線　·　今绘</figcaption>'+fieldArc((arc??91)/100,true)+'</figure>';
    const eq=n===76&&part.match(/既为 (5) 比 (\(14 \+ x\))，又为 (4x) 比 (\(35 \+ 4x\))。交叉相乘，(4x² \+ 36x = 175)，配方得 (\(2x \+ 9\)² = 256)。取正值，(x = 3\.5)/);
    if(eq){
      return `<figure class="work"><figcaption>按步骤列式　·　今排</figcaption>
        <div class="calc"><div><span>两比相等</span><div class="math">
        <i>${eq[1]}<b>${eq[2]}</b></i> = <i>${eq[3]}<b>${eq[4]}</b></i></div></div>
        <div><span>交叉相乘</span><div class="math">${eq[5]}</div></div>
        <div><span>配方</span><div class="math">${eq[6]}</div></div>
        <div><span>取正值</span><div class="math">${eq[7]}</div></div></div></figure>`;
    }
    return '';
  }
  const colophon=`<p class="colophon">本册由玩家试编，刊期与篇序依游戏编排。各页卷次、则号据《格致彙編》，原刊节录标点今加，异体字酌用通行字。题名、白话、试编文字与插画均为今作，附图书影取自原刊。旧说仅供历史阅读。</p>`;
  const total=complete?reserve():0;
  let entries=0,plates=0;
  for(const [v,volume] of volumes.entries()){
    const issue='第'+cn(positive(volume.index)||v+1)+'期';
    const name=line(volume.name)||'互相问答';
    const list=volume.pages.filter(f=>f&&typeof f==='object');
    const first=reserve(), rows=[];
    const lead=positive(list[0]?.n);
    if(lead && window.storyArt?.[lead]){
      const front=reserve();
      const picture=(lead===204?glassPicture(list[0].frame==='whole'):lead===179&&typeof inkMirror==='function'?inkMirror(list[0].drawing):window.storyArt[lead]).replace('<svg ', '<svg style="--u:1;" ').replace(/<svg([^>]*)>/, (tag,part)=>tag.includes('xmlns=')?tag:'<svg xmlns="http://www.w3.org/2000/svg"'+part+'>');
      const artUrl='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(picture.replace(/<svg[^>]*>/,x=>x+'<style>.before{display:none}.revealed{opacity:1}</style>'));
      const plate=positive(list[0].plate),framing=typeof woodFraming==='undefined'?null:woodFraming[plate];
      let pictureTag='<img class="showcase" alt="卷首绣像" src="'+artUrl+'"><p>第'+lead+'则 · 今绘</p>';
      if(plate===206){
        pictureTag='<img class="showcase" alt="蜂房今绘" src="'+drawnHive+'"><p>第十一卷 · 依文今绘　'+source(list[0].plateUrl,'看原文')+'</p>';
      }else if(framing&&asset(assets.plates,plate)){
        const [x,y,w,h]=framing;
        const ratio=.644*w/h;
        pictureTag='<div class="focusWood" style="width:min(100%,'+Math.min(116,ratio*123)+'mm);aspect-ratio:'+ratio+'"><img class="showcase" alt="'+line(woodNames[plate])+'" src="'+asset(assets.plates,plate)+'" style="width:'+(100/w)+'%;left:'+(50-x*100/w)+'%;transform:translateY('+(-100*y)+'%)"></div><p>原刊图版局部 · '+line(woodNames[plate])+'　'+source(list[0].plateUrl,'查全页')+'</p>';
      }
      sheet(front,issue+'　·　卷首绣像','<div class="woodcut"><h2>'+line(list[0].title)+'</h2>'+pictureTag+'</div>','woodcutPage',first);
      rows.unshift(tocRow(front,'图','卷首绣像'));
    }
    const head=`${issue}　·　${name}`;
    contents.push(tocRow(first,issue,name));
    for(const [i,f] of list.entries()){
      const n=positive(f.n), tag=n?`第${n}则`:'问答';
      const heading=line(f.title)||tag;
      const page=reserve();
      rows.push(tocRow(page,cn(i+1),heading));
      entries++;
      const prior=positive(f.paired);
      const plate=asset(assets.plates,positive(f.plate));
      const annex=[];
      const hasText=[f.q,f.qt,f.a,f.at].some(x=>text(x));
      const revised=f.decision==='试编改答'||f.rewrite===true;
      const inset=plate&&!hasText;
      let insetImage='';
      const annexHead=(label)=>`<div class="heading"><span>${label}</span>${href(page,'返回'+tag)}</div>`;
      if(prior&&[f.prior,f.priorT,f.oldA,f.oldAT].some(x=>text(x))){
        const p=reserve();
        annex.push(href(p,`对读第${prior}则 · ${num(p)}`));
        sheet(p,head,`${annexHead('前文对读')}
          ${intro(f,`原刊第${prior}则`,`与${tag}并读`)}
          ${passage('問',f.prior,f.priorT)}${passage('答',f.oldA,f.oldAT)}
          <div class="refs">${href(page,'回看本篇 · '+heading)}</div>`,'letter paired',first);
      }
      if(f.long&&text(f.longText)){
        const sections=paginate(f.longText);
        for(const [part,s] of sections.entries()){
          const p=reserve();
          if(!part) annex.push(href(p,'详解 · '+num(p)));
          sheet(p,head,`${annexHead('详解 · 今述')}
            ${intro(f,heading,tag+(part?'　·　续'+cn(part):''))}
            <p class="essay">${s}</p>${sections.length===1&&s.length<=170?working(n,s,f.arc):''}<div class="refs">${source(f.aurl,'核对原答')}</div>`,'essayPage',first);
        }
      }
      if(inset){
        plates++;
        insetImage=`<figure><img class="plate" src="${plate}" alt="${f.plate===206?'蜂房 · 依文今绘':'原刊书影第 '+positive(f.plate)+' 页'}"></figure>`;
        annex.push(source(f.plateUrl,f.plate===206?'蜂房原文':'图版原件'));
      }else if(plate){
        const p=reserve(),id=positive(f.plate);
        plates++;
        annex.push(href(p,'附图 · '+num(p)));
        sheet(p,head,`${annexHead('原刊书影')}
          <figure><img class="plate" src="${plate}" alt="随${tag}所附原刊书影"></figure>
          <div class="refs"><span>合订书影第 ${id} 页</span>${source(f.plateUrl,'查阅图版')}</div>`,'withPlate',first);
      }
      if(f.plate2&&asset(assets.plates,f.plate2)){
        const extra=reserve();
        plates++;
        annex.push(href(extra,'附图二 · '+num(extra)));
        sheet(extra,head,annexHead('原刊书影 · 二')+'<figure><img class="plate" alt="随文第二幅原刊书影" src="'+asset(assets.plates,f.plate2)+'"></figure><div class="refs">原刊库第 '+positive(f.plate2)+' 页　'+source(f.plate2Url,'查阅图版')+'</div>','withPlate',first);
      }
      if(i>0&&(n===204&&f.frame||n===179&&validStroke(f.drawing))){
        const art=(n===204?glassPicture(f.frame==='whole'):inkMirror(f.drawing)).replace(/<svg([^>]*)>/,(tag,a)=>tag.includes('xmlns=')?tag:'<svg xmlns="http://www.w3.org/2000/svg"'+a+'>').replace(/<svg[^>]*>/,x=>x+'<style>.before{display:none}.revealed{opacity:1}</style>');
        const slot=reserve();
        annex.push(href(slot,'插图 · '+num(slot)));
        sheet(slot,head,annexHead('试编配图 · 今绘')+'<figure class="selectedMoment"><img alt="'+(n===204?'玻璃茄随文插图':'镜背留痕 · 依试编所画示意')+'" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(art)+'"><figcaption>'+line(f.retitle||f.title)+'</figcaption></figure>','woodcutPage',first);
      }
      const imprint=[line(f.issue),tag,line(f.who)].filter(Boolean).join('　·　');
      const sources=text(f.qurl)&&text(f.qurl)===text(f.aurl)
        ?source(f.qurl,'查阅原刊'):source(f.qurl,'原问出处')+source(f.aurl,'原答出处');
      const readingLinks=onward(f.k).filter(([page])=>![f.plate,f.plate2].includes(page)).map(([page,label])=>source(src(page).url,line(label))).join('');
      const marks=[line(f.decision),line(f.summary)];
      const note=revised&&!marks[1]?'':marks.some(Boolean)?`<aside><h3>试编${marks[0]?'　·　'+marks[0]:''}</h3>${marks[1]?`<p>${marks[1]}</p>`:''}${f.cite?source(f.refUrl,'核对夹注原页'):''}</aside>`:'';
      const len=[f.q,f.qt,f.a,f.at,f.summary].reduce((s,x)=>s+text(x).length,0);
      const before=revised||text(f.decision).includes('题前');
      const compact=inset?' inset':!hasText?' notice':len>395?' dense':len>275?' compact':'';
      sheet(page,head,`${intro(f,heading,imprint)}
        ${before?note:''}${passage('問',f.q,f.qt)}${passage('答',f.a,f.at,revised)}${before?'':note}${insetImage}
        <div class="refs">${sources}${readingLinks}${annex.join('')}</div>`,'letter'+compact,first);
    }
    const note=text(volume.note)?`<aside class="foreword"><h3>编者按</h3><p>${line(volume.note)}</p><small>${editor}</small></aside>`:'';
    sheet(first,complete?'分期目录':'本期目录',`${intro(list[0]||{},name,issue+'　·　'+cn(list.length)+'篇')}
      ${note}<nav>${rows.join('')}</nav>${complete?'':colophon}`,'contents');
  }
  if(complete){
    if(data.ship&&data.slips?.length){
      for(const slip of data.slips){
        const p=reserve(), image=asset(assets.plates,slip.plate);
        contents.push(tocRow(p,'夹笺',line(slip.label)));
        if(image)plates++;
        const pair=slip.pairData;
        const body=pair?passage(pair.who==='来函节录'?'問':'原',pair.q,pair.qt)+passage('答',pair.a,pair.at):image?'<figure><img class="plate" alt="养蜂图" src="'+image+'"></figure><p>'+line(slip.plate===199?beeLegend:slip.plain)+'</p>':passage(slip.key==='q'?'問':'答',slip.original,slip.plain);
        sheet(p,'震泽寄本　·　夹笺',intro({art:'book'},line(slip.label),line(slip.from))+body+(slip.comment?'<aside><h3>试编按语</h3><p>'+line(slip.comment)+'</p></aside>':'')+'<div class="refs">'+(pair&&pair.qurl!==pair.aurl?source(pair.qurl,'原问出处')+source(pair.aurl,'原答出处'):source(slip.link,'查阅原刊'))+'</div>',image?'withPlate':pair?'letter compact':'letter');
      }
    }
    if(data.extra){
      const leaf=reserve(),more=data.extra;
      const heading=String(data.add).split('　')[0];
      contents.push(tocRow(leaf,'补遗',heading));
      let body=more.text?'<p class="lateProof">'+line(more.text)+'</p><div class="refs">今式据原刊第76则转述。'+source(src(more.src).url,'核对原解')+'</div>':'';
      if(more.plates){
        body='<div class="sideBySide">'+more.plates.map(p=>{
          const [x,y,w,h]=woodFraming[p];plates++;
          return '<figure><div class="focusWood" style="aspect-ratio:'+(.644*w/h)+'"><img alt="'+line(woodNames[p])+'" src="'+asset(assets.plates,p)+'" style="width:'+(100/w)+'%;left:'+(50-x*100/w)+'%;transform:translateY('+(-100*y)+'%)"></div><figcaption>'+line(woodNames[p])+' · '+source(src(p).url,'原刊图版')+'</figcaption></figure>'
        }).join('')+'</div>';
      }
      sheet(leaf,'补遗　·　试编',intro({art:'book'},line(heading),'补第'+positive(more.num)+'则')+'<p>'+line(String(data.add).split('　').slice(1).join(' '))+'</p>'+body,'letter appendix');
    }
    const closing=[['寄单',data.charge],['补遗',data.extra?'':data.add],['校记',data.errata],['卷末题记',data.endnote]].filter(([,s])=>text(s));
    if(closing.length){
      const parts=[];
      let count=0,pieces=[];
      for(const [label,value] of closing){
        for(const [i,part] of paginate(value,320).entries()){
          if(pieces.length&&count+part.length>380){
            parts.push(pieces.join(''));pieces=[];count=0;
          }
          pieces.push(`<section class="extra"><h3>${label}${i?' · 续':''}</h3><p>${part}</p></section>`);
          count+=part.length+45;
        }
      }
      if(pieces.length) parts.push(pieces.join(''));
      for(const [i,part] of parts.entries()){
        const p=reserve();
        if(!i) contents.push(tocRow(p,'卷末',closing.map(c=>c[0]).join(' · ')));
        sheet(p,'卷末',`<h2>合订附记${i?' · 续':''}</h2>${part}${i===parts.length-1?`<p class="byline">${editor}　编</p>`:''}`,'closing');
      }
    }
    sheet(total,data.ship?'寄震泽杨君':'合订本',`${intro({art:'book'},data.ship?'震泽杨君亲启':'总目',`晚清来信　·　${cn(entries)}篇`)}
      <nav>${contents.join('')}</nav>${colophon}`,'contents general');
  }
  // Engraved celestial lines on the cover are a modern decoration.
  const dial=`<svg class="dial" viewBox="-164 -164 328 328" fill="none" stroke="currentColor" aria-hidden="true">
    <circle r="156"/><circle r="151"/><circle r="134" stroke-width=".55"/><circle r="129"/>
    ${Array.from({length:120},(_,i)=>`<path transform="rotate(${i*3})" d="M0 -151V-${i%10===0?135:i%5===0?140:145}" stroke-width="${i%5===0?1.2:.58}"/>`).join('')}
    <g transform="rotate(-26)"><circle r="108" stroke-dasharray="2,5" opacity=".8"/>
    <ellipse rx="50" ry="129"/><ellipse rx="96" ry="129"/><ellipse rx="129" ry="42"/>
    <path d="M-129 0H129 M0 -129V129 M-99 -83Q0 -50 99 -83M-99 83Q0 50 99 83" stroke-width=".85"/>
    <g transform="rotate(48)"><ellipse rx="157" ry="39" stroke-width="1.8"/><ellipse rx="160" ry="44" stroke-width=".85"/>
      <circle cx="-127" cy="-25" r="7" fill="currentColor"/><circle cx="79" cy="36" r="4" fill="currentColor"/>
    </g><circle r="8" fill="currentColor"/></g>
    </svg>`;
  const cover=`<article class="leaf cover ${theme}" id="cover">
    <div class="stitches"><i></i><i></i><i></i><i></i></div>
    ${dial}
    <a class="cartouche" href="#leaf-1"><h1>格致新編</h1><span>${data.ship?'震澤楊君親啟':'晚清來信'}</span></a>
    <div class="signature"><b>試編</b><div><p>${binding}　${cn(entries)}篇${plates?'　圖版'+cn(plates)+'葉':''}</p><strong>${editor}　編</strong></div></div>
    </article>`;
  const css=`@font-face{font-family:Kai;src:url(${assets.faces.kai}) format("woff2");font-display:swap}
@font-face{font-family:Ma;src:url(${assets.faces.ma}) format("woff2");font-display:swap}
:root{--indigo:#203b46;--ink:#282a28;--rust:#a63724;--soft:#76634d;--paper:#fbf2d9;--line:#a8834d77;--stroke:Ma,KaiTi,serif;--text:Kai,KaiTi,STKaiti,serif}
*{box-sizing:border-box}body{margin:0;background:#d4ccbc;color:var(--ink);font:20px/1.74 var(--text);padding:0 14px 34px}
a{color:inherit;text-decoration:none}button{font:inherit;color:inherit}button,a,summary{cursor:pointer}a:hover,summary:hover{text-decoration:underline;text-underline-offset:.22em}
.focusWood{position:relative;overflow:hidden;margin:1.6em auto}.work .arcChart{width:100%;max-height:56mm;display:block}.appendix .sideBySide{display:flex;gap:5%;margin:1em 0;align-items:center}.sideBySide figure{flex:1;min-width:0}.sideBySide figcaption{text-align:center;font-size:.76em}.appendix .lateProof{margin-top:1.3em;border-top:1px solid #957856;padding-top:.75em}.sideBySide .focusWood img,.woodcut .focusWood img.showcase{max-height:none;max-width:none;position:absolute;top:50%;height:auto;margin:0}.selectedMoment{margin:auto}.selectedMoment img{width:100%;display:block}.selectedMoment figcaption{margin:1.4em auto;text-align:center}.woodcut{text-align:center;margin:auto 0}.woodcut img.showcase{display:block;width:100%;height:auto;max-height:145mm;object-fit:contain;margin:1.8em auto}.woodcut p{color:#704a30}p,h1,h2,h3,figure,blockquote{margin:0}h1,h2,h3,strong,b{font-weight:400}p,blockquote,h2,li,strong{overflow-wrap:anywhere}
main,.toolbar,.legal{width:min(100%,762px);margin:auto}.toolbar{display:flex;align-items:center;justify-content:space-between;font-size:17px;padding:16px 6px}
.toolbar button{border:0;border-radius:2px;background:var(--indigo);color:#fff1d6;padding:.25em 1.2em}.toolbar button:hover{background:#364e51}
.leaf{display:flex;flex-direction:column;position:relative;min-height:min(1068px,136vw);padding:6.3% 8%;margin:0 auto 24px;
 background:linear-gradient(90deg,#8d64211c,transparent 3%,#fff9e958 80%,transparent),var(--paper);box-shadow:1px 2px 1px #aa9268,2px 4px #efe0bd,2px 8px 18px #45332033;scroll-margin:12px}
.leaf:not(.cover):after{content:"";position:absolute;inset:2.6%;border:1px solid var(--line);outline:1px solid #bc9f6d55;outline-offset:3px;pointer-events:none}
.head,footer,.heading,.refs{display:flex;justify-content:space-between;gap:1em;align-items:center;flex-wrap:wrap}
.head,footer{font-size:.8em;letter-spacing:.13em;color:var(--soft);line-height:1.25}
.head{padding-bottom:.86em;border-bottom:1px solid var(--line)}.head a{font:1.4em var(--stroke);color:var(--indigo);letter-spacing:.15em}
footer{margin-top:auto;padding-top:.92em;border-top:1px solid var(--line)}footer span{letter-spacing:.06em}
.cover{height:auto;aspect-ratio:210/296;min-height:0;padding:0;isolation:isolate;color:#ece0b4;
 background:linear-gradient(90deg,#0005 0%,#fff1 7%,#0006 8.4%,#fff2 8.9%,transparent 10%),repeating-linear-gradient(27deg,#ffffff05 0 1px,transparent 1px 3px),radial-gradient(circle at 64% 48%,var(--lit),var(--shade) 86%);
 box-shadow:1px 2px #e2cd94,2px 4px #756345,2px 6px #ddcc9e,2px 9px #1e3039,3px 13px 15px #2e241939}
.stitches{position:absolute;inset:6% auto 6% 4.8%;border-left:3px double #e1d099}.stitches i{position:absolute;left:-3.45vw;left:calc(-1 * min(4.7vw,37px));width:min(4.7vw,37px);border-top:3px double #e1d099}
.stitches i:after{content:"";position:absolute;right:-4px;top:-4px;width:6px;height:6px;border-radius:50%;background:#78603d;box-shadow:0 0 1px 1px #0e1d20}
.stitches i:nth-child(2){top:33.333%}.stitches i:nth-child(3){top:66.667%}.stitches i:nth-child(4){top:100%}
.cartouche{background:linear-gradient(120deg,#fff6d9,#f2e2b4);color:#1f3136;position:absolute;right:12%;top:9%;height:64%;width:23%;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;
 outline:1px solid #84683c;outline-offset:-8px;box-shadow:2px 3px 4px #15150f75,inset 0 0 0 4px #f6e6bb,inset 0 0 0 5px #ba9c62}
.cartouche h1,.cartouche span{writing-mode:vertical-rl;white-space:nowrap}.cartouche h1{font:clamp(30px,11vw,90px)/1 var(--stroke);letter-spacing:.18em}
.cartouche span{font-size:clamp(13px,3.4vw,28px);color:#77452d;letter-spacing:.28em}
.dial{position:absolute;left:13%;width:46%;top:24.5%;color:#d9c078;opacity:.88}
.signature{position:absolute;left:17%;bottom:9%;display:flex;align-items:center;gap:.95em;font-size:clamp(13px,3.1vw,23px);max-width:78%}
.signature strong{letter-spacing:.15em}.signature p{font-size:.81em;letter-spacing:.08em;color:#d2c398}
.signature b,.passage b{display:inline-block;color:#fff5d2;background:var(--rust);font:1.25em/1.1 var(--stroke);padding:.12em .17em;flex-shrink:0;
 outline:1px solid var(--rust);outline-offset:2px;transform:rotate(-3deg);border-radius:.1em}
.signature b{outline-color:#c85d40;writing-mode:vertical-rl;letter-spacing:.12em;padding:.16em .12em;font-size:1.38em}
h2{font:1.96em/1.35 var(--stroke);color:var(--indigo);letter-spacing:.03em;text-wrap:balance;margin:.74em 0 .45em}
.blue{--lit:#334f54;--shade:#1a343e}.green{--lit:#3b5941;--shade:#15332a}.red{--lit:#783f39;--shade:#451f28}
.cover.red .signature b{outline-color:#e2b579}.cartouche:hover{text-decoration:none}.signature strong{display:block}
.heading{display:flex;flex-wrap:wrap;align-items:center;color:var(--rust);font-size:.85em;letter-spacing:.05em;line-height:1.52;gap:.3em 1em;margin-top:1.35em}
.heading a{color:var(--soft);margin-left:auto}
.ornament{display:flex;flex-direction:row-reverse;justify-content:space-between;align-items:center;gap:1em;margin:1.45em 0 1.18em}
.ornament>div{flex:1}.ornament .heading{margin:0}.ornament h2{font-size:1.72em;line-height:1.22;margin:.32em 0 0}
.illustration{object-fit:contain;width:20%;height:5em;mix-blend-mode:multiply}
.passage{margin:.35em 0 .95em}
h3{font-size:.85em;letter-spacing:.07em;color:var(--rust);overflow-wrap:anywhere}
.passage h3{display:flex;gap:.8em;align-items:center;padding-left:.16em;font-size:.8em}
.passage h3:after,.extra h3:after{content:'';height:1px;background:var(--line);flex:1}
.passage b{font-size:1.25em}
blockquote{font-size:1.12em;color:#292622;line-height:1.73;margin:.44em 0 .28em;letter-spacing:.02em}
.translation{font-size:.89em;color:#5f5646;line-height:1.7}
.translation span{color:var(--rust);font-size:.91em;letter-spacing:.06em;padding-right:.65em}
aside{padding:.7em .9em;color:#66372b;background:#cc934215;border-left:2px solid #ba563d;margin:.34em 0 1em;font-size:.92em}
aside h3{font-size:.93em}aside p{line-height:1.66;margin-top:.18em}
.essay,.extra p{margin:.6em 0 1em;line-height:1.94}
.essayPage footer{margin-top:0}
.work{margin:1.1em 0 .7em;padding:1.2em 1.6em 1.6em;border-block:1px solid var(--line);background:repeating-linear-gradient(0deg,#9f793611 0 1px,transparent 1px 1.35em),repeating-linear-gradient(90deg,#9f793611 0 1px,transparent 1px 1.35em)}
.work figcaption{font-size:.86em;letter-spacing:.12em;color:var(--rust);margin-bottom:.5em}
.measure{border-inline:1px dashed var(--soft);margin:1.15em 0 .7em;color:var(--indigo)}
.measure p{padding-left:.6em}.measure i{display:block;height:1.12em;border:1px solid var(--indigo);background:repeating-linear-gradient(90deg,var(--indigo) 0 calc(5% - 1px),#0000 calc(5% - 1px) 5%)}
.measure i:first-of-type{margin-bottom:1.36em}.measure i:last-child{width:95%;border-color:var(--rust);background:repeating-linear-gradient(90deg,var(--rust) 0 calc(100% / 19 - 1px),#0000 calc(100% / 19 - 1px) calc(100% / 19))}
.calc>div{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;padding:.55em 0;color:var(--soft);border-bottom:1px solid var(--line);font-size:.91em;gap:.4em}
.calc>div:last-child{border-bottom:0;padding-bottom:0}.math{font:1.3em/1.4 Cambria,'Times New Roman',serif;color:var(--indigo);letter-spacing:.035em;white-space:nowrap}
.math i{display:inline-block;vertical-align:middle;text-align:center;font-style:normal}.math b{display:block;border-top:1px solid}
.extra h3{font-size:1.1em;display:flex;align-items:center;gap:.8em}
.byline{text-align:right;margin-bottom:1.5em}
.refs{margin-top:auto;padding:1em 0 1.2em;font-size:.8em;color:var(--soft);gap:.33em 1em}
.refs a{color:#874033;text-decoration:underline;text-underline-offset:.22em}.letter footer,.withPlate footer{margin-top:0}
.foreword{display:block;font-size:.93em;margin:.35em 0 .75em;padding:.55em .95em}
.foreword p{margin:.3em 0;line-height:1.63}.foreword small{display:block;text-align:right}
nav{margin:1em 0 1.3em}nav a{display:flex;gap:.68em;align-items:baseline;line-height:1.35;padding:.49em 0;color:var(--indigo)}nav i{border-bottom:1px dotted var(--line);flex:1}
nav a span{color:var(--soft);font-size:.84em;white-space:nowrap}nav a .red{color:var(--rust);min-width:2em}
.colophon,.sub{font-size:.84em;line-height:1.72;color:var(--soft)}.colophon{margin:auto 0 1.1em}.colophon+footer{margin-top:0}
.notice .ornament{display:block}.notice .illustration{width:100%;height:14em;margin:2em auto 1em}.inset figure,.withPlate figure{flex:1;display:flex;align-items:center;justify-content:center;margin-top:1em}.plate{display:block;object-fit:contain;width:100%;max-height:min(108vw,770px)}
.general .red{min-width:3.25em}
.contents .ornament{margin:2em 0 1.3em}
.contents h2{font-size:2em}
.contents .illustration{width:22%;height:6.4em}
.legal{font-size:16px;color:#564633;text-align:center}.legal details{margin:1em auto}.legal pre{white-space:pre-wrap;overflow-wrap:anywhere;text-align:left;font-size:13px}
@media screen and (max-width:640px){
body{padding:0 8px 18px;font-size:clamp(16px,4.15vw,20px)}.toolbar{padding:11px 6px;font-size:16px}
.leaf{margin-bottom:18px}.leaf:not(.cover){padding:7.3% 6.6%}.leaf:not(.cover):after{inset:2.1% 3%;outline-offset:2px}
.cartouche{outline-offset:-5px;box-shadow:inset 0 0 0 2px #f7edc6,inset 0 0 0 3px #ba9c62}
.cartouche h1{font-size:10.9vw}.cartouche span{font-size:3.35vw}.head,footer{font-size:14px;letter-spacing:.07em}.heading{letter-spacing:0}
h2{font-size:1.55em}.ornament h2{font-size:1.53em}.ornament{gap:.55em}.illustration{width:22%}
blockquote{font-size:1.13em}.translation{font-size:.96em}aside{display:block;margin:.4em 0 .75em}nav a{gap:.48em;font-size:.96em}.colophon,.sub{font-size:14px}
.refs{font-size:14px}.work{padding:.9em}.math{font-size:1.14em}.signature{font-size:3.18vw}
}
.inset .plate{height:min(90vw,605px)}@page{size:A4 portrait;margin:9mm 10mm}
@media print{
html,body{margin:0;padding:0;background:white;font-size:13pt;-webkit-print-color-adjust:exact;print-color-adjust:exact}main{width:auto;max-width:none}
.toolbar,.legal{display:none}.leaf,.cover{margin:0;box-shadow:none;break-after:page;break-inside:avoid;min-height:277mm;aspect-ratio:auto;width:190mm}
.leaf:last-child{break-after:auto}
.letter{font-size:12.75pt}.letter.compact{font-size:12pt}.letter.dense{font-size:11.3pt}
.letter .ornament{margin:1.25em 0 1em}.letter.compact .ornament,.letter.dense .ornament{margin:1em 0 .7em}
.letter .passage{margin:.3em 0 .78em}.letter blockquote{line-height:1.62}.letter .translation{line-height:1.58}
.letter aside p{line-height:1.52}.contents .ornament{margin:1.25em 0 .9em}.contents nav{margin:.65em 0 .9em}
.leaf:not(.cover){padding:14mm 15mm 13mm}.cartouche h1{font-size:64pt}.cartouche span{font-size:19pt}
.stitches i{left:-9.2mm;width:9.2mm}.signature{font-size:16pt}.plate{height:192mm;max-height:192mm}.inset .plate{height:142mm;max-height:142mm}.refs a{text-decoration:none}a:hover{text-decoration:none}
}`;
  const policy="default-src 'none'; img-src data:; font-src data:; style-src 'unsafe-inline'; script-src 'sha256-8KU0hSQdAKZAAgsLnaDu0sP8kYuA/JMCiF+DEE+tyEI='; base-uri 'none'; form-action 'none'";
  const html=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="${policy}">
    <meta name="referrer" content="no-referrer"><meta http-equiv="x-dns-prefetch-control" content="off">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title}</title><style>${css}</style></head>
    <body><div class="toolbar"><a href="#leaf-1">目录</a><button id="press">打印 / 另存 PDF</button></div>
    <main>${cover}${pages.join('')}</main>
    <section class="legal"><a href="#cover">回卷首 ↑</a>
    <details><summary>离线阅读与字体许可</summary>
    <p>本册可离线阅读，原件链接需联网。打印时可选择 A4 纸，关闭浏览器页眉页脚。</p>
    ${assets.licenses.map(lic=>`<pre>${safe(lic)}</pre>`).join('')}</details></section>
    <script>${scripts}</script></body></html>`;
  const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));
  const link=document.createElement('a');
  link.href=url;
  link.download=`格致新编·晚清来信·${binding}.html`;
  document.body.append(link);
  try{link.click()} finally{link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
  return true;
}
