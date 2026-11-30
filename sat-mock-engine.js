/* =====================================================================
   sat-mock-engine.js — общий движок тестов Reading & Writing (Verbal mocks + Grammar)
   Подключается после: sat-common.js, sat-store.js, <test>-data.js
   Запуск:
     startMockApp({
       testId: 'mock1', title: 'Verbal Mock 1', kind: 'verbal', type: 'Mock',
       modules: [MODULE1, MODULE2], expl: EXPL,          // expl — объяснения отдельно (как в mock-файлах) или q.e внутри вопроса
       minutes: [39, 32], scoring: 'sat' | 'percent', words: true, dataSrc: 'mock1-data.js'
     });
   Интерфейс теста повторяет Bluebook: Directions, таймер (Hide), Highlights & Notes, Line Reader,
   Mark for Review, вычёркивание вариантов (ABC), навигатор вопросов и экран Check Your Work.
   Сохраняется всё: ответы, отметки, вычеркнутые варианты, выделения и заметки, время на каждый вопрос.
   ===================================================================== */
function startMockApp(cfg) {
  'use strict';
  const $ = id => document.getElementById(id);
  const LETTERS = ['A', 'B', 'C', 'D'];
  const TEST_ID = cfg.testId;
  const MODS = cfg.modules;
  const NQ = MODS[0].length;
  const MINS = cfg.minutes || [39, 32];
  const DOMS = cfg.domains || DOM;
  const ORD = cfg.order || ORDER;
  const SCORING = cfg.scoring || 'sat';
  const N_SITE = SITE_WORDS.length;
  const SEC_NAME = cfg.sectionName || 'Reading and Writing';
  console.assert(MODS[1].length === NQ, 'each module must have ' + NQ + ' questions');

  /* ---------- post-processing: letter -> index, explanations, vocabulary tags ---------- */
  function plainText(h) { return String(h).replace(/<[^>]+>/g, ' ').toLowerCase(); }
  function tagWords(q) {
    const text = plainText([q.p, q.q, (q.notes || []).join(' '), q.o.join(' ')].join(' '));
    return SITE_WORDS.filter(w => new RegExp('\\b' + w + '(?:s|es|ed|d|ing|ly)?\\b').test(text));
  }
  MODS.forEach((M, mi) => M.forEach((q, i) => {
    if (typeof q.a === 'string') q.a = 'ABCD'.indexOf(q.a);
    if (cfg.expl) q.e = cfg.expl[mi + 1][i + 1];
    q.w = cfg.words === false ? [] : tagWords(q);
  }));

  /* ---------- state ---------- */
  const S = {
    phase: 'intro', minutes: MINS[0], mod: 0, idx: 0, remaining: 0, lastTick: 0, lastSave: 0, timerHidden: false, warned: false, timerId: null,
    ans: [], flag: [], elim: [], hl: [], time: [], used: [0, 0], auto: [false, false], abc: false, viewing: null
  };
  const fill = v => Array.from({ length: NQ }, () => (typeof v === 'function' ? v() : v));
  function resetAttempt() {
    S.mod = 0; S.idx = 0; S.warned = false;
    S.ans = [fill(null), fill(null)];
    S.flag = [fill(false), fill(false)];
    S.elim = [fill(() => []), fill(() => [])];
    S.hl = [fill(() => []), fill(() => [])];
    S.time = [fill(0), fill(0)];
    S.used = [0, 0]; S.auto = [false, false];
  }
  resetAttempt();

  /* ---------- «честный» таймер + учёт времени на каждый вопрос ---------- */
  const MAX_STEP = 5000;
  function clockRuns() { return S.phase === 'test' || S.phase === 'review'; }
  function account(force) {
    const now = Date.now();
    if (S.lastTick && clockRuns() && (force || document.visibilityState === 'visible')) {
      const d = Math.min(MAX_STEP, Math.max(0, now - S.lastTick));
      S.remaining = Math.max(0, S.remaining - d);
      if (S.phase === 'test' && S.time[S.mod]) S.time[S.mod][S.idx] += d;
    }
    S.lastTick = now;
  }
  function fmtClock(ms) {
    const mm = Math.floor(ms / 60000), ss = Math.floor((ms % 60000) / 1000);
    return String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
  }
  function fmtSec(s) { s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

  /* ---------- persistence ---------- */
  function snapshot() {
    account();
    return { v: 2, phase: S.phase, mod: S.mod, idx: S.idx, minutes: S.minutes, remaining: Math.round(S.remaining),
      ans: S.ans, flag: S.flag, elim: S.elim, hl: S.hl, time: S.time.map(a => a.map(Math.round)), used: S.used, auto: S.auto, abc: S.abc, savedAt: Date.now() };
  }
  function save() {
    if (S.phase === 'test' || S.phase === 'review' || S.phase === 'break') SatStore.setProgress(TEST_ID, snapshot());
  }
  function validSnapshot(p) {
    const arr = (a, f) => Array.isArray(a) && a.length === 2 && a.every(x => Array.isArray(x) && x.length === NQ && x.every(f));
    return p && (p.v === 1 || p.v === 2) && ['test', 'review', 'break'].includes(p.phase) && (p.mod === 0 || p.mod === 1) &&
      Number.isInteger(p.idx) && p.idx >= 0 && p.idx < NQ && MINS.includes(p.minutes) &&
      arr(p.ans, x => x === null || (Number.isInteger(x) && x >= 0 && x < 4)) &&
      arr(p.flag, x => typeof x === 'boolean') && arr(p.elim, Array.isArray) &&
      Array.isArray(p.used) && Array.isArray(p.auto) && (p.remaining === undefined || typeof p.remaining === 'number');
  }
  function restore(p) {
    S.phase = p.phase; S.mod = p.mod; S.idx = p.idx; S.minutes = p.minutes;
    S.remaining = typeof p.remaining === 'number' ? p.remaining : Math.max(0, (p.deadline || 0) - (p.savedAt || Date.now()));
    S.remaining = Math.min(S.minutes * 60000, Math.max(0, S.remaining));
    S.warned = S.remaining <= 300000;
    S.ans = p.ans; S.flag = p.flag; S.elim = p.elim; S.used = p.used.slice(0, 2); S.auto = p.auto.slice(0, 2).map(Boolean);
    const ok2 = a => Array.isArray(a) && a.length === 2 && a.every(x => Array.isArray(x) && x.length === NQ);
    S.hl = ok2(p.hl) ? p.hl : [fill(() => []), fill(() => [])];
    S.time = ok2(p.time) ? p.time : [fill(0), fill(0)];
    S.abc = !!p.abc;
  }

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function show(name) {
    if (name === 'results' || name === 'intro') S.phase = name;
    ['intro', 'test', 'break', 'results'].forEach(n => { $('screen-' + n).hidden = (n !== name); });
    if (name !== 'test') { hideHlBar(); setLineReader(false); }
    window.scrollTo(0, 0);
  }
  function toast(msg) {
    const t = $('toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, 4500);
  }
  function fmtDate(ts) {
    try { return new Date(ts).toLocaleString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
    catch (e) { return new Date(ts).toISOString().slice(0, 16).replace('T', ' '); }
  }
  function explHTML(e) {
    if (cfg.explHtml) return '<div class="expl"><b>Разбор</b>' + (e || '') + '</div>';
    const parts = String(e || '').split(/ (?=Choice [A-D] is incorrect)/);
    return '<div class="expl"><b>Разбор</b>' + parts.map(p => '<p>' + esc(p) + '</p>').join('') + '</div>';
  }
  function scoreText(a) { return SCORING === 'sat' ? String(a.score) : (a.m1 + a.m2) + '/' + NQ * 2; }

  /* ---------- graphs (inline SVG) ---------- */
  function figMarker(shape, x, y) {
    if (shape === 'tri') return '<path d="M' + x + ' ' + (y - 6) + ' L' + (x + 6) + ' ' + (y + 5) + ' L' + (x - 6) + ' ' + (y + 5) + ' Z" class="fm solid"/>';
    if (shape === 'sq') return '<rect x="' + (x - 5) + '" y="' + (y - 5) + '" width="10" height="10" class="fm"/>';
    if (shape === 'circ') return '<circle cx="' + x + '" cy="' + y + '" r="4.5" class="fm"/>';
    return '<path d="M' + x + ' ' + (y - 7) + ' L' + (x + 7) + ' ' + y + ' L' + x + ' ' + (y + 7) + ' L' + (x - 7) + ' ' + y + ' Z" class="fm"/>';
  }
  function figHTML(f) {
    const lines = f.title.split('\n');
    const grouped = f.type === 'gbar';
    const ylines = grouped ? String(f.yLabel).split('\n') : [f.yLabel];
    const W = 460, L = 60 + (ylines.length - 1) * 14, R = 18, T = 20 + lines.length * 17 + 12;
    const B = grouped ? (f.rot ? 118 : 46) : (f.type === 'line' ? 58 : 40);
    const H = grouped ? T + 190 + B : 300 + (lines.length - 2) * 17;
    const iw = W - L - R, ih = H - T - B, n = f.cats.length, step = iw / n;
    const Y = v => T + ih - (v / f.yMax) * ih;
    const X = i => L + step * (i + 0.5);
    const fmt = v => v >= 1000 ? v.toLocaleString('en-US') : v;
    let s = '<svg class="fig" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(lines.join(' ')) + '" xmlns="http://www.w3.org/2000/svg">';
    lines.forEach((ln, i) => { s += '<text x="' + (L + iw / 2) + '" y="' + (18 + i * 17) + '" text-anchor="middle" class="ft">' + esc(ln) + '</text>'; });
    for (let v = 0; v <= f.yMax; v += f.yStep) {
      s += '<line x1="' + L + '" x2="' + (L + iw) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" class="fg"/><text x="' + (L - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end" class="fl">' + fmt(v) + '</text>';
    }
    if (f.type === 'line') f.cats.forEach((c, i) => { s += '<line x1="' + X(i) + '" x2="' + X(i) + '" y1="' + T + '" y2="' + (T + ih) + '" class="fg"/>'; });
    s += '<line x1="' + L + '" x2="' + L + '" y1="' + T + '" y2="' + (T + ih) + '" class="fa"/><line x1="' + L + '" x2="' + (L + iw) + '" y1="' + (T + ih) + '" y2="' + (T + ih) + '" class="fa"/>';
    ylines.forEach((ln, i) => {
      s += '<text transform="translate(' + (14 + i * 14) + ' ' + (T + ih / 2) + ') rotate(-90)" text-anchor="middle" class="fl">' + esc(ln) + '</text>';
    });
    f.cats.forEach((c, i) => {
      if (grouped && f.rot) s += '<text transform="translate(' + (X(i) + 4) + ' ' + (T + ih + 14) + ') rotate(-38)" text-anchor="end" class="fl">' + esc(c) + '</text>';
      else s += '<text x="' + X(i) + '" y="' + (T + ih + 18) + '" text-anchor="middle" class="fl">' + esc(c) + '</text>';
    });
    if (f.xLabel) s += '<text x="' + (L + iw / 2) + '" y="' + (grouped ? H - 8 : T + ih + 40) + '" text-anchor="middle" class="fl">' + esc(f.xLabel) + '</text>';
    if (f.type === 'bar') {
      f.vals.forEach((v, i) => { const bw = step * 0.42; s += '<rect x="' + (X(i) - bw / 2) + '" y="' + Y(v) + '" width="' + bw + '" height="' + (T + ih - Y(v)) + '" class="fb"/>'; });
    } else if (grouped) {
      const ns = f.series.length, gw = step * 0.78, bw = gw / ns;
      f.cats.forEach((c, ci) => f.series.forEach((se, si) => {
        const v = se.vals[ci], x = L + step * ci + (step - gw) / 2 + bw * si;
        s += '<rect x="' + x + '" y="' + Y(v) + '" width="' + bw + '" height="' + (T + ih - Y(v)) + '" class="fb ' + se.shade + '"><title>' + esc(se.name + ': ' + v) + '</title></rect>';
      }));
    } else {
      f.series.forEach(se => {
        const pts = se.vals.map((v, i) => X(i) + ',' + Y(v)).join(' ');
        s += '<polyline points="' + pts + '" class="fs' + (se.thick ? ' thick' : '') + '"' + (se.dash ? ' stroke-dasharray="' + se.dash + '"' : '') + '/>';
      });
      f.series.forEach(se => { se.vals.forEach((v, i) => { s += figMarker(se.marker, X(i), Y(v)); }); });
    }
    s += '</svg>';
    let legend = '';
    if (f.type === 'line') {
      legend = '<div class="figlegend">' + f.series.map(se =>
        '<span><svg width="34" height="14" viewBox="0 0 34 14" aria-hidden="true"><line x1="0" x2="34" y1="7" y2="7" class="fs' + (se.thick ? ' thick' : '') + '"' + (se.dash ? ' stroke-dasharray="' + se.dash + '"' : '') + '/>' + figMarker(se.marker, 17, 7) + '</svg>' + esc(se.name) + '</span>').join('') + '</div>';
    } else if (grouped) {
      legend = '<div class="figlegend">' + f.series.map(se => '<span><i class="sw ' + se.shade + '"></i>' + esc(se.name) + '</span>').join('') + '</div>';
    }
    return '<div class="figwrap">' + s + legend + '</div>';
  }

  /* ---------- intro + history ---------- */
  function fillIntro() {
    const el = $('intro-order'); if (!el || cfg.type !== 'Mock') return;
    const cnt = M => { const c = {}; M.forEach(q => { c[q.d] = (c[q.d] || 0) + 1; }); return c; };
    const c1 = cnt(MODS[0]), c2 = cnt(MODS[1]);
    const two = d => c1[d] === c2[d] ? String(c1[d]) : c1[d] + ' в Модуле 1, ' + c2[d] + ' в Модуле 2';
    el.innerHTML = 'В каждом модуле вопросы идут в том же порядке, что и на реальном экзамене: <b>Craft &amp; Structure</b> (' + two('cs') +
      ') → <b>Information &amp; Ideas</b> (' + two('ii') + ') → <b>Standard English Conventions</b> (' + two('sec') +
      ') → <b>Expression of Ideas</b> (' + two('eoi') + '). Каждый вопрос — короткий текст и 4 варианта ответа; в некоторых есть график, таблица или заметки.';
  }
  function renderHistory() {
    const card = $('history-card'), at = SatStore.getAttempts(TEST_ID).slice().reverse();
    card.hidden = !at.length;
    if (!at.length) return;
    const val = a => SCORING === 'sat' ? a.score : a.m1 + a.m2;
    const best = Math.max.apply(null, at.map(val));
    $('history-body').innerHTML = '<table class="hist"><tr><th>Дата</th><th>' + (SCORING === 'sat' ? 'Балл' : 'Результат') + '</th><th>Верно</th><th>Учителю</th><th></th></tr>' +
      at.map(a => {
        const st = SatStore.sendStatus(SatStore.attemptId(TEST_ID, a.id));
        return '<tr><td>' + esc(fmtDate(a.finishedAt)) + '</td><td class="sc">' + esc(scoreText(a)) +
          (val(a) === best && at.length > 1 ? '<span class="best">лучший</span>' : '') + '</td><td>' + (a.m1 + a.m2) + '/' + NQ * 2 +
          '</td><td>' + (st === 'sent' ? '<span style="color:var(--good)">✓</span>' : st === 'pending' ? '…' : '—') +
          '</td><td class="go"><button class="btn ghost small" data-open="' + esc(a.id) + '">Смотреть</button></td></tr>';
      }).join('') + '</table>';
    $('history-body').querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => {
      const a = SatStore.getAttempts(TEST_ID).find(x => x.id === b.dataset.open);
      if (a) showResults(a, true);
    }));
  }
  function toIntro() {
    clearInterval(S.timerId);
    S.viewing = null;
    renderHistory();
    show('intro');
  }
  function updMins() {
    const m = document.querySelector('input[name=mins]:checked').value;
    document.querySelectorAll('.tmod').forEach(td => { td.textContent = m + ' мин'; });
  }
  document.querySelectorAll('input[name=mins]').forEach(r => r.addEventListener('change', updMins));
  $('btn-start').addEventListener('click', () => {
    resetAttempt();
    S.minutes = +document.querySelector('input[name=mins]:checked').value;
    startModule(0);
  });

  /* ---------- module flow ---------- */
  function startModule(m) {
    S.mod = m; S.idx = 0; S.warned = false;
    S.remaining = S.minutes * 60000;
    S.phase = 'test';
    enterTest();
    save();
    openDirections();
  }
  function enterTest() {
    clearInterval(S.timerId);
    S.lastTick = Date.now(); S.lastSave = Date.now();
    S.timerId = setInterval(tick, 250);
    const t = 'Section 1, Module ' + (S.mod + 1) + ': ' + SEC_NAME;
    $('sec-title').textContent = t;
    $('pop-title').textContent = $('rv-title').textContent = t + ' Questions';
    $('foot-name').textContent = (SatStore.user() || {}).name || 'Student';
    $('nav-pop').hidden = true;
    show('test');
    if (S.phase === 'review') openReview(); else { S.phase = 'test'; renderQuestion(); }
    tick();
  }
  function tick() {
    if (S.phase !== 'test' && S.phase !== 'review') return;
    account();
    const rem = S.remaining;
    const el = $('timer');
    el.textContent = S.timerHidden ? '' : fmtClock(rem);
    $('timer-toggle').textContent = S.timerHidden ? 'Show' : 'Hide';
    el.classList.toggle('low', rem <= 300000);
    if (rem <= 300000 && rem > 0 && !S.warned) { S.warned = true; S.timerHidden = false; toast('Осталось 5 минут'); }
    if (rem === 0) { submitModule(true); return; }
    if (Date.now() - S.lastSave >= 5000) { S.lastSave = Date.now(); save(); }
  }
  function persistNow(force) {
    if (!clockRuns()) return;
    account(force);
    save();
    try { SatStore.flush(); } catch (e) {}
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') persistNow(true);
    else S.lastTick = Date.now();
  });
  window.addEventListener('pagehide', () => persistNow(false));
  $('timer-toggle').addEventListener('click', () => { S.timerHidden = !S.timerHidden; tick(); });

  /* ---------- directions ---------- */
  function openDirections() { $('dir-pop').hidden = false; $('dir-scrim').hidden = false; }
  function closeDirections() { $('dir-pop').hidden = true; $('dir-scrim').hidden = true; }
  $('btn-dir').addEventListener('click', () => $('dir-pop').hidden ? openDirections() : closeDirections());
  $('dir-close').addEventListener('click', closeDirections);
  $('dir-scrim').addEventListener('click', closeDirections);

  /* ---------- rendering a question ---------- */
  const ICON_MARK = '<svg viewBox="0 0 16 20"><path d="M1.5 1.5h13v17L8 14l-6.5 4.5z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  function passageHTML(q) {
    let h = (q.fig ? figHTML(q.fig) : '');
    if (q.table) {
      h += '<table class="data"><caption>' + esc(q.table.cap) + '</caption><tr>' + q.table.head.map(x => '<th>' + esc(x) + '</th>').join('') + '</tr>' +
        q.table.rows.map(r => '<tr>' + r.map(x => '<td>' + esc(x) + '</td>').join('') + '</tr>').join('') + '</table>';
    }
    h += '<div class="ptext">' + q.p + '</div>';
    if (q.notes) h += '<ul class="notes">' + q.notes.map(n => '<li>' + n + '</li>').join('') + '</ul>';
    return h;
  }
  function renderQuestion() {
    const m = S.mod, i = S.idx, q = MODS[m][i];
    hideHlBar();
    $('review-view').hidden = true; $('split').hidden = false;
    $('pane-left').innerHTML = '<div class="inner"><div id="pt-root">' + passageHTML(q) + '</div><div id="hl-notes"></div></div>';
    $('pane-right').innerHTML = '<div class="inner"><div class="qbar"><span class="qno">' + (i + 1) + '</span>' +
      '<button class="mark" id="mark">' + ICON_MARK + '<span>Mark for Review</span></button>' +
      '<button class="abc' + (S.abc ? ' on' : '') + '" id="abc" title="Answer eliminator: вычёркивать варианты">ABC</button></div>' +
      '<p class="qtext">' + esc(q.q) + '</p><div id="opts"></div></div>';
    $('mark').addEventListener('click', () => { S.flag[m][i] = !S.flag[m][i]; renderMark(); save(); });
    $('abc').addEventListener('click', () => { S.abc = !S.abc; $('abc').classList.toggle('on', S.abc); renderOptions(); save(); });
    renderMark(); renderOptions(); paintHighlights();
    $('btn-nav').firstChild.textContent = 'Question ' + (i + 1) + ' of ' + NQ + ' ';
    $('btn-nav').hidden = false;
    $('btn-back').disabled = (i === 0);
    $('btn-next').textContent = 'Next';
    $('pane-left').scrollTop = 0; $('pane-right').scrollTop = 0;
  }
  function renderMark() { $('mark').classList.toggle('on', S.flag[S.mod][S.idx]); }
  function renderOptions() {
    const m = S.mod, i = S.idx, q = MODS[m][i];
    const wrap = $('opts'); wrap.innerHTML = '';
    q.o.forEach((txt, k) => {
      const el = S.elim[m][i].includes(k);
      const row = document.createElement('div');
      row.className = 'ch' + (S.ans[m][i] === k ? ' sel' : '') + (el ? ' elim' : '');
      row.innerHTML = '<button class="ch-main"><span class="ch-l">' + LETTERS[k] + '</span><span class="ch-t">' + txt + '</span></button>' +
        (S.abc ? '<button class="ch-x" title="Вычеркнуть вариант">' + (el ? '<span class="undo">Undo</span>' : '<span class="xl">' + LETTERS[k] + '</span>') + '</button>' : '');
      row.querySelector('.ch-main').addEventListener('click', () => {
        S.ans[m][i] = (S.ans[m][i] === k) ? null : k;
        S.elim[m][i] = S.elim[m][i].filter(x => x !== k);
        renderOptions(); save();
      });
      const x = row.querySelector('.ch-x');
      if (x) x.addEventListener('click', () => {
        if (el) S.elim[m][i] = S.elim[m][i].filter(z => z !== k);
        else { S.elim[m][i].push(k); if (S.ans[m][i] === k) S.ans[m][i] = null; }
        renderOptions(); save();
      });
      wrap.appendChild(row);
    });
  }

  /* =====================================================================
     HIGHLIGHTS & NOTES — выделение текста в отрывке цветом, подчёркивание и заметки.
     Хранится как диапазоны символов {s, e, c, n?} для каждого вопроса.
     ===================================================================== */
  const hlRoot = () => $('pt-root');
  function textOffset(root, node, off) { const r = document.createRange(); r.setStart(root, 0); r.setEnd(node, off); return r.toString().length; }
  function wrapRange(root, s, e, cls, idx) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let pos = 0; const parts = [];
    while (w.nextNode()) {
      const t = w.currentNode, L = t.nodeValue.length;
      if (pos + L > s && pos < e && !(t.parentNode.closest && t.parentNode.closest('svg'))) parts.push([t, Math.max(0, s - pos), Math.min(L, e - pos)]);
      pos += L;
    }
    parts.forEach(([t, a, b]) => {
      if (b <= a) return;
      let mid = t;
      if (a > 0) mid = t.splitText(a);
      if (b - a < mid.nodeValue.length) mid.splitText(b - a);
      if (!mid.nodeValue.trim() && mid.parentNode.tagName === 'TR') return;
      const mk = document.createElement('mark');
      mk.className = 'hl ' + cls; mk.dataset.h = idx;
      mid.parentNode.insertBefore(mk, mid); mk.appendChild(mid);
    });
  }
  function paintHighlights() {
    const root = hlRoot(); if (!root) return;
    const list = S.hl[S.mod][S.idx];
    list.forEach((h, k) => { wrapRange(root, h.s, h.e, h.c + (typeof h.n === 'string' ? ' has-note' : ''), k); });
    renderNotes();
  }
  function repaintPassage() {
    const lp = $('pane-left'), y = lp.scrollTop;
    $('pt-root').innerHTML = passageHTML(MODS[S.mod][S.idx]);
    paintHighlights();
    lp.scrollTop = y;
  }
  function renderNotes() {
    const box = $('hl-notes'); if (!box) return;
    const list = S.hl[S.mod][S.idx];
    const withNotes = list.map((h, k) => [h, k]).filter(x => typeof x[0].n === 'string');
    if (!withNotes.length) { box.innerHTML = ''; return; }
    const txt = $('pt-root').textContent;
    box.innerHTML = '<div class="hl-note"><h4>Заметки</h4>' + withNotes.map(([h, k]) =>
      '<div class="nt" data-k="' + k + '"><q>«' + esc(txt.slice(h.s, h.e).trim().slice(0, 120)) + '»</q><textarea placeholder="Твоя заметка…">' + esc(h.n) + '</textarea>' +
      '<div class="row"><button data-del="' + k + '">Удалить заметку</button></div></div>').join('') + '</div>';
    box.querySelectorAll('.nt').forEach(nt => {
      const k = +nt.dataset.k, ta = nt.querySelector('textarea');
      ta.addEventListener('input', () => { S.hl[S.mod][S.idx][k].n = ta.value; clearTimeout(ta._t); ta._t = setTimeout(save, 400); });
    });
    box.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => { delete S.hl[S.mod][S.idx][+b.dataset.del].n; save(); repaintPassage(); }));
  }
  function selectionInPassage() {
    const sel = window.getSelection(), root = hlRoot();
    if (!sel || sel.isCollapsed || !sel.rangeCount || !root) return null;
    const r = sel.getRangeAt(0);
    if (!root.contains(r.startContainer) || !root.contains(r.endContainer)) return null;
    const s = textOffset(root, r.startContainer, r.startOffset), e = textOffset(root, r.endContainer, r.endOffset);
    if (e - s < 1 || !r.toString().trim()) return null;
    return { s: s, e: e, rect: r.getBoundingClientRect() };
  }
  let hlBar = null;
  function hideHlBar() { if (hlBar) { hlBar.remove(); hlBar = null; } }
  function placeBar(bar, rect) {
    document.body.appendChild(bar);
    const bw = bar.offsetWidth, bh = bar.offsetHeight;
    let x = rect.left + rect.width / 2 - bw / 2, y = rect.top - bh - 8;
    if (y < 70) y = rect.bottom + 8;
    bar.style.left = Math.max(8, Math.min(window.innerWidth - bw - 8, x)) + 'px';
    bar.style.top = y + 'px';
  }
  function barHTML(existing) {
    return '<button class="sw y" data-c="y" title="Жёлтый"></button><button class="sw b" data-c="b" title="Синий"></button><button class="sw p" data-c="p" title="Розовый"></button>' +
      '<button class="sw u" data-c="u" title="Подчеркнуть">U</button><button data-act="note">✎ Note</button>' + (existing ? '<button data-act="del">Удалить</button>' : '');
  }
  function addHighlight(sel, c, withNote) {
    const list = S.hl[S.mod][S.idx];
    const h = { s: sel.s, e: sel.e, c: c };
    if (withNote) h.n = '';
    list.push(h);
    window.getSelection().removeAllRanges();
    save(); repaintPassage(); hideHlBar();
    if (withNote) { const tas = $('hl-notes').querySelectorAll('textarea'); if (tas.length) tas[tas.length - 1].focus(); }
  }
  function showSelBar(sel) {
    hideHlBar();
    hlBar = document.createElement('div'); hlBar.className = 'hl-bar'; hlBar.innerHTML = barHTML(false);
    hlBar.addEventListener('mousedown', e => e.preventDefault());
    hlBar.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const cur = selectionInPassage() || sel;
      if (b.dataset.c) addHighlight(cur, b.dataset.c, false);
      else if (b.dataset.act === 'note') addHighlight(cur, 'y', true);
    });
    placeBar(hlBar, sel.rect);
  }
  function showMarkBar(mk) {
    hideHlBar();
    const k = +mk.dataset.h, list = S.hl[S.mod][S.idx];
    hlBar = document.createElement('div'); hlBar.className = 'hl-bar'; hlBar.innerHTML = barHTML(true);
    hlBar.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || !list[k]) return;
      if (b.dataset.c) list[k].c = b.dataset.c;
      else if (b.dataset.act === 'note') { if (typeof list[k].n !== 'string') list[k].n = ''; }
      else if (b.dataset.act === 'del') list.splice(k, 1);
      save(); repaintPassage(); hideHlBar();
      if (b.dataset.act === 'note') { const ta = $('hl-notes').querySelector('.nt[data-k="' + k + '"] textarea'); if (ta) ta.focus(); }
    });
    placeBar(hlBar, mk.getBoundingClientRect());
  }
  let selT = 0;
  document.addEventListener('selectionchange', () => {
    if (S.phase !== 'test') return;
    clearTimeout(selT);
    selT = setTimeout(() => { const sel = selectionInPassage(); if (sel) showSelBar(sel); }, 220);
  });
  document.addEventListener('mousedown', e => { if (hlBar && !hlBar.contains(e.target)) { setTimeout(() => { if (!selectionInPassage()) hideHlBar(); }, 10); } });
  $('pane-left').addEventListener('click', e => {
    const mk = e.target.closest('mark.hl');
    if (mk && !selectionInPassage()) showMarkBar(mk);
  });
  $('pane-left').addEventListener('scroll', hideHlBar);
  $('btn-annot').addEventListener('click', () => {
    const sel = selectionInPassage();
    if (sel) addHighlight(sel, 'y', false);
    else toast('Выдели слова в тексте слева — появится панель: цвет, подчёркивание или заметка.');
  });

  /* ---------- LINE READER — затемняет всё, кроме полосы чтения ---------- */
  let lr = null, lrY = 260;
  function setLineReader(on) {
    if (!on) { if (lr) { lr.remove(); lr = null; } $('btn-lr').classList.remove('on'); return; }
    if (lr) return;
    lr = document.createElement('div'); lr.id = 'line-reader';
    lr.innerHTML = '<button class="grip" title="Перетащи полосу">⇕ Line Reader</button>';
    document.body.appendChild(lr);
    moveLR(lrY);
    $('btn-lr').classList.add('on');
    const grip = lr.querySelector('.grip');
    grip.addEventListener('pointerdown', e => {
      grip.setPointerCapture(e.pointerId); e.preventDefault();
      const mv = ev => moveLR(ev.clientY - 20);
      const up = () => { grip.removeEventListener('pointermove', mv); grip.removeEventListener('pointerup', up); };
      grip.addEventListener('pointermove', mv); grip.addEventListener('pointerup', up);
    });
  }
  function moveLR(y) { lrY = Math.max(70, Math.min(window.innerHeight - 130, y)); if (lr) lr.style.top = lrY + 'px'; }
  $('screen-test').addEventListener('pointermove', e => { if (lr && e.pointerType === 'mouse') moveLR(e.clientY - 32); });
  $('btn-lr').addEventListener('click', () => setLineReader(!lr));
  document.addEventListener('keydown', e => {
    if (!lr) return;
    if (e.key === 'ArrowDown' && e.altKey) { e.preventDefault(); moveLR(lrY + 28); }
    if (e.key === 'ArrowUp' && e.altKey) { e.preventDefault(); moveLR(lrY - 28); }
  });

  /* ---------- navigation ---------- */
  function goTo(i) { account(); S.idx = i; S.phase = 'test'; renderQuestion(); save(); }
  $('btn-back').addEventListener('click', () => {
    if (S.phase === 'review') { goTo(NQ - 1); return; }
    if (S.idx > 0) goTo(S.idx - 1);
  });
  $('btn-next').addEventListener('click', () => {
    if (S.phase === 'review') {
      const m = S.mod, un = S.ans[m].filter(x => x === null).length;
      const msg = (un ? 'У тебя ' + un + ' вопрос(ов) без ответа — они будут засчитаны как неверные.\n\n' : '') + 'Отправить Модуль ' + (m + 1) + '? Вернуться к нему будет нельзя.';
      if (confirm(msg)) submitModule(false);
      return;
    }
    if (S.idx < NQ - 1) goTo(S.idx + 1); else openReview();
  });
  function buildGrid(el, onClick, withCur) {
    const m = S.mod; el.innerHTML = '';
    for (let i = 0; i < NQ; i++) {
      const b = document.createElement('button');
      b.className = 'gq' + (S.ans[m][i] !== null ? ' ans' : '') + (S.flag[m][i] ? ' flag' : '') + (withCur && i === S.idx ? ' cur' : '');
      b.textContent = i + 1;
      b.addEventListener('click', () => onClick(i));
      el.appendChild(b);
    }
  }
  $('btn-nav').addEventListener('click', () => {
    const pop = $('nav-pop');
    if (!pop.hidden) { pop.hidden = true; return; }
    buildGrid($('pop-grid'), i => { pop.hidden = true; goTo(i); }, true);
    pop.hidden = false;
  });
  document.addEventListener('click', e => { const p = $('nav-pop'); if (!p.hidden && !p.contains(e.target) && !$('btn-nav').contains(e.target)) p.hidden = true; });
  $('pop-review').addEventListener('click', openReview);

  /* ---------- Check Your Work ---------- */
  function openReview() {
    account();
    $('nav-pop').hidden = true; hideHlBar();
    S.phase = 'review'; save();
    $('split').hidden = true; $('review-view').hidden = false;
    const m = S.mod, a = S.ans[m].filter(x => x !== null).length, f = S.flag[m].filter(Boolean).length;
    $('rv-counts').textContent = 'С ответом: ' + a + ' из ' + NQ + ' · Без ответа: ' + (NQ - a) + ' · Отмечено: ' + f;
    buildGrid($('rv-grid'), i => goTo(i), false);
    $('btn-nav').hidden = true;
    $('btn-back').disabled = false;
    $('btn-next').textContent = 'Next';
  }
  $('rv-abort').addEventListener('click', () => {
    if (!confirm('Прервать тест? Все ответы этой попытки будут удалены, результат не сохранится.')) return;
    clearInterval(S.timerId);
    SatStore.clearProgress(TEST_ID).then(() => { resetAttempt(); toIntro(); });
  });

  function countCorrect(m, ans) { let c = 0; MODS[m].forEach((q, i) => { if (ans[m][i] === q.a) c++; }); return c; }
  function submitModule(auto) {
    if (S.phase !== 'test' && S.phase !== 'review') return;
    clearInterval(S.timerId);
    account();
    const m = S.mod;
    S.used[m] = auto ? S.minutes * 60 : Math.min(S.minutes * 60, Math.round((S.minutes * 60000 - S.remaining) / 1000));
    S.auto[m] = !!auto;
    $('nav-pop').hidden = true; closeDirections();
    if (m === 0) enterBreak(auto); else finishTest();
  }
  function enterBreak(auto) {
    const ans = S.ans[0].filter(x => x !== null).length;
    $('break-info').textContent = (auto || S.auto[0] ? 'Время вышло, модуль отправлен автоматически. ' : '') + 'Ответов в Модуле 1: ' + ans + ' из ' + NQ + '.';
    S.phase = 'break'; S.mod = 0;
    show('break'); save();
  }
  $('btn-start2').addEventListener('click', () => startModule(1));

  /* ---------- scoring ---------- */
  function estScore(m1, m2) {
    const p = (m1 + m2) / (NQ * 2);
    let s = 200 + 600 * Math.pow(p, 0.75);
    s = Math.round(s / 10) * 10;
    return Math.max(200, Math.min(800, s));
  }
  function finishTest() {
    const m1 = countCorrect(0, S.ans), m2 = countCorrect(1, S.ans);
    const attempt = {
      id: String(Date.now()), finishedAt: Date.now(), minutes: S.minutes,
      ans: S.ans, flag: S.flag, used: S.used, auto: S.auto, time: S.time.map(a => a.map(Math.round)), m1, m2, score: estScore(m1, m2)
    };
    SatStore.addAttempt(TEST_ID, attempt);   // заодно очищает сохранённый прогресс
    SatStore.report(buildPayload(attempt));
    resetAttempt();
    showResults(attempt, false);
  }

  /* ---------- отчёт учителю ---------- */
  function snippet(q) {
    const t = SatStore.plain(q.p), k = t.indexOf('______');
    if (k < 0) return t.slice(0, 170) + (t.length > 170 ? '…' : '');
    const a = Math.max(0, k - 110), b = Math.min(t.length, k + 70);
    return (a > 0 ? '…' : '') + t.slice(a, b) + (b < t.length ? '…' : '');
  }
  function buildPayload(a) {
    const items = [];
    [0, 1].forEach(m => MODS[m].forEach((q, i) => {
      const y = a.ans[m][i];
      items.push({ sec: 'M' + (m + 1), m: m, n: i + 1, d: DOMS[q.d], s: q.t, y: y === null ? '' : LETTERS[y], k: LETTERS[q.a], ok: y === q.a ? 1 : 0,
        t: a.time ? Math.round(a.time[m][i] / 1000) : null, f: a.flag[m][i] ? 1 : 0, x: snippet(q) });
    }));
    const missed = new Set();
    [0, 1].forEach(m => MODS[m].forEach((q, i) => { if (a.ans[m][i] !== q.a) (q.w || []).forEach(w => missed.add(w)); }));
    const correct = a.m1 + a.m2, total = NQ * 2;
    return {
      id: SatStore.attemptId(TEST_ID, a.id), kind: cfg.kind || 'verbal', test: cfg.title, testId: TEST_ID, type: cfg.type || 'Mock',
      score: SCORING === 'sat' ? a.score : correct + '/' + total, correct: correct, total: total,
      minutes: ((a.used[0] || 0) + (a.used[1] || 0)) / 60,
      summary: SatStore.summarize(items) + (missed.size ? ' | Слова: ' + [...missed].join(', ') : ''),
      finishedAt: new Date(a.finishedAt).toISOString(),
      details: { v: 1, items: items, domains: SatStore.domains(items), words: [...missed], src: cfg.dataSrc || '', limit: a.minutes, auto: a.auto, m1: a.m1, m2: a.m2, nq: NQ }
    };
  }

  /* ---------- results ---------- */
  function bars(stat, order, names) {
    return order.filter(d => stat[d] && stat[d].n).map(d => {
      const p = Math.round(stat[d].c / stat[d].n * 100);
      return '<div class="drow"><div class="dl"><span>' + esc(names ? names[d] : d) + '</span><b>' + stat[d].c + ' / ' + stat[d].n + '</b></div><div class="bar"><i style="width:' + p + '%"></i></div></div>';
    }).join('');
  }
  function showResults(a, fromHistory) {
    S.viewing = a; S.phase = 'results';
    const m1 = a.m1, m2 = a.m2, tot = m1 + m2, pct = Math.round(tot / (NQ * 2) * 100);
    $('viewing-note').textContent = 'Попытка от ' + fmtDate(a.finishedAt) + ' · ' + a.minutes + ' мин на модуль' + (a.auto && (a.auto[0] || a.auto[1]) ? ' · время вышло в ' + (a.auto[0] && a.auto[1] ? 'обоих модулях' : 'Модуле ' + (a.auto[0] ? 1 : 2)) : '');
    if (SCORING === 'sat') {
      $('res-score').textContent = a.score;
      $('res-range').textContent = 'Ориентировочный диапазон: ' + Math.max(200, a.score - 30) + '–' + Math.min(800, a.score + 30) + ' (' + SEC_NAME + ', шкала 200–800)';
    } else {
      $('res-score').textContent = pct + '%';
      $('res-range').textContent = tot + ' из ' + NQ * 2 + ' верно · ' + (pct >= 85 ? 'уровень 700+ на SAT в этом разделе' : pct >= 70 ? 'хорошо — разбери ошибки по темам ниже' : pct >= 50 ? 'база есть, но темы ниже стоит повторить' : 'начни с тем, где больше всего ошибок');
    }
    $('res-m1').textContent = m1 + '/' + NQ;
    $('res-m2').textContent = m2 + '/' + NQ;
    $('res-total').textContent = tot + '/' + (NQ * 2);
    SatStore.sendBox($('res-send'), () => buildPayload(a));

    const stat = {}, sk = {}, skOrder = [];
    [0, 1].forEach(m => MODS[m].forEach((q, i) => {
      stat[q.d] = stat[q.d] || { c: 0, n: 0 }; stat[q.d].n++;
      if (!sk[q.t]) { sk[q.t] = { c: 0, n: 0 }; skOrder.push(q.t); }
      sk[q.t].n++;
      if (a.ans[m][i] === q.a) { stat[q.d].c++; sk[q.t].c++; }
    }));
    $('res-domains').innerHTML = bars(stat, ORD, DOMS);
    skOrder.sort((x, y) => sk[x].c / sk[x].n - sk[y].c / sk[y].n);
    $('res-skills').innerHTML = '<div class="skills">' + bars(sk, skOrder, null) + '</div>';

    // время
    const tc = $('res-time-card');
    if (a.time) {
      const all = []; [0, 1].forEach(m => a.time[m].forEach((t, i) => all.push({ m, i, t: t / 1000 })));
      const avg = all.reduce((s, x) => s + x.t, 0) / all.length;
      const slow = all.slice().sort((x, y) => y.t - x.t).slice(0, 3);
      tc.hidden = false;
      $('res-time').innerHTML = '<div class="timing"><span>В среднем на вопрос: <b>' + fmtSec(avg) + '</b></span><span>Темп SAT: <b>1:11</b></span>' +
        '<span>Дольше всего: ' + slow.map(x => '<b>M' + (x.m + 1) + '·Q' + (x.i + 1) + '</b> (' + fmtSec(x.t) + ')').join(', ') + '</span></div>';
    } else tc.hidden = true;

    // слова с сайта
    const wc = $('res-words-card');
    if (cfg.words === false) wc.hidden = true;
    else {
      wc.hidden = false;
      const missedWords = new Set(), seenWords = new Set();
      [0, 1].forEach(m => MODS[m].forEach((q, i) => {
        (q.w || []).forEach(w => seenWords.add(w));
        if (a.ans[m][i] !== q.a) (q.w || []).forEach(w => missedWords.add(w));
      }));
      $('res-words-note').textContent = 'В тесте встретилось слов из тренажёра: ' + seenWords.size + ' из ' + N_SITE + '. ' +
        (missedWords.size ? 'В вопросах, где ты ошибся или не ответил, были такие слова — пройди по ним карточки ещё раз:' : 'В вопросах со словами с сайта ошибок нет — отлично!');
      $('res-words').innerHTML = [...missedWords].map(w => '<span class="chip">' + esc(w) + '</span>').join('');
    }

    const anyWrong = tot < NQ * 2;
    [...$('filters').children].forEach(x => x.classList.toggle('on', x.dataset.f === (anyWrong ? 'wrong' : 'all')));
    renderReviewList(anyWrong ? 'wrong' : 'all');
    $('btn-again').textContent = fromHistory ? 'Пройти тест ещё раз' : 'Пройти заново';
    show('results');
  }
  function renderReviewList(filter) {
    const a = S.viewing; if (!a) return;
    const list = $('review-list'); list.innerHTML = '';
    [0, 1].forEach(m => {
      MODS[m].forEach((q, i) => {
        const ans = a.ans[m][i], fl = a.flag[m][i];
        const ok = ans === q.a, skip = ans === null;
        if (filter === 'wrong' && ok) return;
        if (filter === 'flag' && !fl) return;
        const d = document.createElement('details'); d.className = 'rv';
        const t = a.time ? '<span class="tm">⏱ ' + fmtSec(a.time[m][i] / 1000) + '</span>' : '';
        d.innerHTML =
          '<summary><span class="mk ' + (ok ? 'ok' : skip ? 'skip' : 'no') + '">' + (ok ? '✓' : skip ? '–' : '✕') + '</span>' +
          '<span>M' + (m + 1) + ' · Q' + (i + 1) + ' · ' + esc(q.t) + (fl ? ' · ⚑' : '') + '</span>' + t + '</summary>' +
          '<div class="rvbody"><div class="tagline">' + esc(DOMS[q.d]) + (q.w && q.w.length ? ' · слова с сайта: ' + esc(q.w.join(', ')) : '') + '</div>' +
          passageHTML(q) +
          '<p class="qtext" style="margin-top:14px;">' + esc(q.q) + '</p>' +
          q.o.map((tx, k) => '<div class="ro' + (k === q.a ? ' correct' : (k === ans ? ' wrong' : '')) + '"><b>' + LETTERS[k] + '</b><span>' + tx +
            (k === ans ? ' <em class="muted">(твой ответ)</em>' : '') + '</span></div>').join('') +
          explHTML(q.e) + '</div>';
        list.appendChild(d);
      });
    });
    if (!list.children.length) list.innerHTML = '<p class="muted">Здесь ничего нет' + (filter === 'wrong' ? ' — все ответы верные!' : '.') + '</p>';
  }
  $('filters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    [...$('filters').children].forEach(x => x.classList.toggle('on', x === b));
    renderReviewList(b.dataset.f);
  });
  $('btn-again').addEventListener('click', () => { resetAttempt(); toIntro(); });
  $('btn-history').addEventListener('click', toIntro);

  /* ---------- вход и восстановление ---------- */
  SatStore.onBeforeLogout = () => {
    if (S.phase === 'test' || S.phase === 'review') return confirm('Идёт тест. Прогресс сохранён — войти под другим именем?');
    return true;
  };
  fillIntro();
  SatStore.requireLogin().then(() => {
    const p = SatStore.getProgress(TEST_ID);
    if (p && validSnapshot(p)) {
      restore(p);
      document.querySelectorAll('input[name=mins]').forEach(r => { r.checked = (+r.value === S.minutes); });
      updMins();
      if (p.phase === 'break') { enterBreak(false); toast('Прогресс восстановлен'); return; }
      if (S.remaining <= 0) {
        S.phase = 'test';
        toast('Время модуля вышло — он отправлен автоматически');
        submitModule(true);
        return;
      }
      enterTest();
      toast('Прогресс восстановлен: Модуль ' + (S.mod + 1) + ', вопрос ' + (S.idx + 1) + ' · осталось ' + fmtClock(S.remaining));
      return;
    }
    if (p) SatStore.clearProgress(TEST_ID);
    toIntro();
  });
}
