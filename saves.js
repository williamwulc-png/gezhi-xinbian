'use strict';
// Local portable saves contain player input and IDs only. Answers, scans, branches
// and printed matter are reconstructed from this edition, never from file markup.
(() => {
  const stamp = '格致新编';
  const wireVersion = 1;
  const check = ok => { if (!ok) throw Error('invalid progress'); };
  const int = (v, max, min = 0) => { check(Number.isSafeInteger(v) && v >= min && v <= max); return v; };
  const string = (v, n) => { check(typeof v === 'string' && v.length <= n); return v; };
  const bool = v => { check(typeof v === 'boolean'); return v; };
  const dict = v => { check(v && typeof v === 'object' && !Array.isArray(v)); return v; };
  const oneOf = (v, values) => { check(values.includes(v)); return v; };
  const routeKeys = route.map(String);
  const stepKeys = [...routeKeys,...books.map((_,i) => String(2000+i))];
  const numbered = (v, fn, keys = routeKeys) => Object.fromEntries(Object.entries(dict(v)).map(([k, x]) => {
    oneOf(k, keys);
    return [k, fn(x, +k)];
  }));
  const errata = [
    '', '第46则保命会分摊数有出入，见第一年第六卷原件。',
    '原刊第46则所列 1,521 × 1,000 ÷ 100,000，每人合十五两二钱一分。与刊本分摊数不符，成因未详。'
  ];
  const waterNote = '第155则验水，第二年第七卷暂未核见专答。';
  const addition = r => r.slice(1).join('　');
  function pack(s) {
    const {v, time, editor, guide, view, part, pos, lead, proof, note, cover, tie, endnote, receipt} = s;
    return {game:stamp, format:wireVersion, state:{
      v, time, editor, guide, view, part, pos, lead, proof, note, cover, tie, endnote, receipt,
      correction:errata.indexOf(s.errata || ''), supplement:possibleAdd.find(r => addition(r) === s.add)?.[0] || formerAdd.find(r => addition(r) === s.add)?.[0] || 0,
      newLetters:!formerAdd.some(r => addition(r) === s.add),
      answers: numbered(s.answers, o => o.id),
      issues:s.issues.map(b => ({pages:b.pages.map(p => p.k), note:b.note})),
      ink:numbered(s.ink, x => x.ink),
      steps:Object.fromEntries(stepKeys.filter(k => s.steps[k]).map(k => [k,s.steps[k]])),
      finds:s.finds || {}, evidence:s.evidence || {}
    }};
  }
  function readStep(x, k) {
    const obj = {};
    for (const [field, v] of Object.entries(dict(x))) {
      switch(field) {
        case 'calc': obj.calc = int(v,2); break;
        case 'guess': obj.guess = int(v,3,1); break;
        case 'scope': case 'long': case 'touched': case 'revealed': case 'inked': case 'pressed': case 'solved': obj[field] = bool(v); break;
        case 'tries': obj.tries = int(v,99999); break;
        case 'picked': obj.picked = int(v,9999); break;
        case 'excerpt': {
          const sources = {64:['48-a','64-q'],73:['51-a','73-a'],156:['155-a','156-a'],179:['173-a','179-a'],208:['42-a','208-q']};
          obj.excerpt = oneOf(v, ['',...(sources[k] || [])]); break;
        }
        default: throw Error('unknown step');
      }
    }
    return obj;
  }

  function unpack(file) {
    // Local v2 saves produced before JSON export are also accepted.
    if (dict(file).v === 2 && !file.game) file = pack(file);
    check(file.game === stamp && file.format === wireVersion);
    const p = dict(file.state);
    check(p.v === 2);
    const s = initial(string(p.editor,14), bool(p.guide));
    s.time = int(p.time, 8640000000000000);
    s.part = int(p.part, books.length - 1);
    const jobs = deskOrder(s.part,dict(p.answers));
    s.pos = int(p.pos, jobs.length);
    const current = jobs[p.pos], allDone = !current;
    const closing = ['errata','supplement','closing','sew','end'];
    s.view = oneOf(p.view, !allDone ? ['letter','activity','ink','answer'] :
      ['layout','proof','press','printed',...(p.part === books.length-1 ? closing : [])]);
    if (s.view === 'activity') check(specials.includes(current));
    s.lead = int(p.lead, Math.max(...route));
    s.note = string(p.note,80);
    s.endnote = string(p.endnote,100);
    s.cover = oneOf(p.cover, Object.keys(colors));
    s.receipt = string(p.receipt || '',200).replace(/[<>]/g,c=>c==='<'?'＜':'＞');
    s.tie = int(p.tie,4);
    if (s.view === 'end') check(s.tie === 4);
    else if (s.view !== 'sew') check(s.tie === 0);
    const correction = int(p.correction,2);
    if (correction) { s.errata = errata[correction]; s.water = waterNote; }
    if (closing.indexOf(s.view) > 0) check(correction);
    if (p.supplement !== 0) s.add = addition((p.newLetters===true ? possibleAdd : formerAdd).find(a => a[0] === p.supplement));
    if (closing.indexOf(s.view) > 1) check(s.add);

    s.steps = numbered(p.steps, readStep, stepKeys);
    s.ink = numbered(p.ink, (x,k) => ({ink:int(x, readings[k].a.length)}));
    s.evidence = numbered(p.evidence || {}, x => int(x,2));
    s.finds = numbered(p.finds || {}, x => int(x,2));
    const issued = s.part + Number(['printed', ...closing].includes(s.view));
    check(Array.isArray(p.issues) && p.issues.length === issued);
    const answerIDs = numbered(p.answers, id => string(id,36));
    const prefix = route.slice(0, route.indexOf(jobs[0])).concat(jobs.slice(0,s.pos));
    check(prefix.length === Object.keys(answerIDs).length);
    // choices() and draftIssue() read the current state. Rebuild synchronously
    // without triggering draw/save. Even on failure, leave the open game intact.
    const before = state;
    try {
      state = s;
      for (const k of prefix) {
        const answer = choices(k).find(o => o.id === answerIDs[k]);
        check(answer);
        s.answers[k] = {...answer};
      }
      for (const [a,b] of sides) {
        if (done(a)) s.started[a] = true;
        if (done(b) || current === b) s.flags[b] = true;
      }
      const lead = s.lead, note = s.note;
      for (const [i,b] of p.issues.entries()) {
        check(Array.isArray(b.pages) && b.pages.length > 0);
        s.part = i;
        s.note = string(b.note,80);
        s.lead = b.pages[0];
        const generated = draftIssue();
        check(generated.pages.length === b.pages.length && generated.pages.every((p,j) => p.k === b.pages[j]));
        s.issues.push(generated);
      }
      s.part = p.part; s.lead = lead; s.note = note;
      if (s.lead) check(allDone && columns(s.part).includes(s.lead));
      s.proof = allDone ? int(p.proof, sheets(draftIssue()).length - 1) : 0;
      return s;
    } finally { state = before; }
  }

  const style = document.createElement('style');
  style.textContent = [
    '#inside .saveLine{display:flex;align-items:center;gap:.7em;border-top:1px solid var(--line)}',
    '#inside .saveLine .row{border:none;min-width:0;overflow-wrap:anywhere}',
    '#inside .saveLine .row span,#inside [data-save=choose] span{min-width:0;overflow-wrap:anywhere}',
    '#inside [data-save=choose] b{overflow-wrap:anywhere}',
    '#inside [data-save]{min-height:44px;flex-shrink:0;padding-inline:.58em;line-height:1.3}',
    '#inside .saveOps{display:flex;align-items:center;justify-content:space-between;gap:.5em;flex-wrap:wrap;margin-top:.83em}',
    '#inside .saveOps button{flex:1 0 auto;color:var(--pine);font-size:max(.9em,16px)}',
    '#inside .saveNotice{font-size:max(14px,.84em);line-height:1.5;color:var(--brown);overflow-wrap:anywhere;margin-top:.7em}',
    '#inside .saveNotice.error{color:var(--rust)}',
    '#inside .savePreview{background:#99582810;border-left:3px solid var(--pine);padding:.65em .8em;margin:.45em 0 .8em;overflow-wrap:anywhere}',
    '#inside .savePreview small{display:block;color:var(--brown)}',
    '#inside .savePreview b{color:var(--pine);font-weight:500}'
  ].join('\n');
  document.head.appendChild(style);

  const date = s => new Date(s.time).toLocaleString('zh-CN',{hour12:false});
  const slotTime = s => new Date(s.time).toLocaleString('zh-CN',{hour12:false,month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
  const label = s => esc(s.editor || '未署名') + ' · ' + esc(progressOf(s));
  const local = temporary => temporary ? '这里仅能临时保存。请在离开前导出 JSON。' : '进度自动保存在本机。换浏览器或换设备前，请先导出 JSON。';
  const control = (cmd, name, index='', cls='flat', aria='') =>
    '<button type="button" class="'+ cls +'" data-save="'+cmd+'" data-index="'+index+'"'+
    (aria ? ' aria-label="'+aria+'"' : '')+'>'+name+'</button>';
  const browse = '<input id="gzSaveFile" type="file" accept=".json,application/json" hidden>'+control('open','导入 JSON');
  const notice = text => '<div role="status" class="saveNotice" id="gzSaveNotice">'+text+'</div>';
  const backup = (i, name='导出 JSON') => control('download',name,i,'flat','导出存档'+SEQ[i]+'为 JSON');
  const preview = s => '<div class="savePreview"><b>'+label(s)+'</b><small>已办 '+nums.filter(k=>s.answers[k]).length+
    ' / 28　·　已印 '+s.issues.length+' 期</small><small>'+date(s)+'</small></div>';

  panels.slots = l => [l.fresh?'选择新存档':'本机存档',
    slots.map((s,i) => '<div class="saveLine">'+row(l.fresh || !s ? 'prepare':'load',i,
      '其'+SEQ[i]+'　'+(s?slotTime(s):'空白'),s?(s.editor || '未署名')+' · '+progressOf(s):'接印上任')+
      (s?backup(i):'')+'</div>').join('')+
      '<div class="saveOps">'+browse+'</div>'+
      notice(l.fresh?'使用已有位置时需确认覆盖。':local(temporary))];
  const oldMenu = panels.menu;
  panels.menu = panels.pause = l => {
    const [title, content] = oldMenu(l);
    return [title, content.includes('data-do="slots"') ? content.replace('>存档</button>','>存档 · JSON</button>') : content + link('slots','本机存档 · JSON')];
  };
  const oldSettings = panels.settings;
  panels.settings = l => {
    const [title, content] = oldSettings(l);
    return [title, content.replace('<footer>', '<div class="saveOps">'+ui('slots','本机存档','flat')+browse+'</div>'+notice('')+'<footer>')];
  };
  panels.saveChoose = l => ['导入进度',preview(l.book)+small('选择本机存放位置')+
    slots.map((s,i) => control('choose','<span><small>其'+SEQ[i]+'　'+(s?'已使用':'空白')+'</small><b>'+
      (s?label(s):'存入此处')+'</b></span>'+icon('right'),i,'row')).join('')+
    foot(link('closelayer','取消导入'),'')];
  panels.saveConfirm = l => ['写入存档'+SEQ[l.index],preview(l.book)+
    (slots[l.index]?'<p>将覆盖「'+label(slots[l.index])+'」。</p>'+backup(l.index,'先备份原进度'):small('此位置为空。'))+
    notice(temporary?'浏览器未开放本机存储。本次导入只在此页有效。':'')+
    foot(link('closelayer','另选位置'),control('commit',slots[l.index]?'覆盖并继续':'导入并继续',l.index,'primary'))];

  function report(msg, bad=false) {
    const node = $('gzSaveNotice');
    if (!node) return;
    node.textContent = msg;
    node.classList.toggle('error', bad);
    node.scrollIntoView({block:'nearest'});
  }
  function download(i) {
    const s = slots[i];
    if (!s) return;
    try {
      const payload = pack(s);
      unpack(payload);
      const data = new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'});
      const a = document.createElement('a');
      a.href = URL.createObjectURL(data);
      a.download = '格致新编·存档'+SEQ[i]+'·'+new Date().toISOString().replace(/\D/g,'').slice(0,14)+'.json';
      inside.appendChild(a);
      a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),60000);
      report('已请求下载存档'+SEQ[i]+'。请保留 JSON 文件。');
    } catch { report('无法导出这份进度。原存档未改动。',true); }
  }
  inside.addEventListener('change', async e => {
    const input = e.target;
    if (input.id !== 'gzSaveFile') return;
    const file = input.files[0];
    if (!file) return;
    input.value = '';
    const current = layers.at(-1);
    const activeDialog = () => folio.open && input.isConnected && current === layers.at(-1);
    if (file.size > 524288) return report('文件过大。请选择从游戏导出的 JSON 存档。',true);
    try {
      const contents = await file.text();
      if (!activeDialog()) return;
      const parsed = JSON.parse(contents.replace(/^\uFEFF/,''));
      panel('saveChoose',{book:unpack(parsed)});
    } catch {
      if (activeDialog()) report('无法读取此文件。请选择本版《格致新编》的 JSON 存档。原进度未改动。',true);
    }
  });
  inside.addEventListener('click', e => {
    const button = e.target.closest('[data-save]');
    if (!button || !folio.open) return;
    const index = Number(button.dataset.index), l = layers.at(-1);
    switch (button.dataset.save) {
      case 'open': $('gzSaveFile').click(); break;
      case 'download': download(index); break;
      case 'choose': if(l.type === 'saveChoose') panel('saveConfirm',{book:l.book,index}); break;
      case 'commit': {
        if (l.type !== 'saveConfirm' || l.index !== index) return;
        slots[index] = l.book;
        launch(index);
        flash(temporary?'进度已导入，本次仅在此页有效。':'已导入存档'+SEQ[index]);
        break;
      }
    }
  });
})();
