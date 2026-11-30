/* =====================================================================
   sat-store.js — вход (имя + класс) + сохранение прогресса + отправка результатов учителю
   ---------------------------------------------------------------------
   Подключается на любой странице сайта:   <script src="sat-store.js"></script>

     SatStore.requireLogin().then(user => { ... });   // окно входа, если имя/класс ещё не введены
     SatStore.getProgress(id) / setProgress(id, obj) / clearProgress(id)
     SatStore.getAttempts(id) / addAttempt(id, obj)
     SatStore.report(payload)        // отправить результат учителю (Google Sheets), с очередью при отсутствии сети
     SatStore.sendBox(el, buildFn)   // плашка «Отправлено учителю ✓ / Отправить учителю»

   ★ НАСТРОЙКА: вставь сюда URL веб-приложения Google Apps Script (заканчивается на /exec).
   ===================================================================== */
var SHEETS_URL = 'https://script.google.com/macros/s/AKfycbxci3sDUo-2wUk47fKODn-KKc8CYDVup5GZ2O-AUblx9zfgU1K7FOnD5cbelgCzW3GkfQ/exec';
/* ===================================================================== */

(function () {
  'use strict';
  var NS = 'satprep:v1:';
  var TEACHER_PAGE = 'teacher.html';

  /* ---------- backend (по умолчанию localStorage, с запасным вариантом в памяти) ---------- */
  var mem = {};
  function lsOk() { try { var k = NS + '__t'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return true; } catch (e) { return false; } }
  var HAS_LS = lsOk();
  var localBackend = {
    get: function (k) { try { return Promise.resolve(HAS_LS ? localStorage.getItem(k) : (k in mem ? mem[k] : null)); } catch (e) { return Promise.resolve(null); } },
    set: function (k, v) { try { if (HAS_LS) localStorage.setItem(k, v); else mem[k] = v; return Promise.resolve(); } catch (e) { return Promise.reject(e); } },
    del: function (k) { try { if (HAS_LS) localStorage.removeItem(k); else delete mem[k]; } catch (e) {} return Promise.resolve(); },
    keys: function () {
      var out = [];
      try { if (HAS_LS) { for (var i = 0; i < localStorage.length; i++) out.push(localStorage.key(i)); } else out = Object.keys(mem); } catch (e) {}
      return Promise.resolve(out);
    }
  };
  var backend = localBackend;
  // небольшое синхронное хранилище для очереди отправки (не зависит от того, кто вошёл)
  function lsGet(k, def) { try { var v = HAS_LS ? localStorage.getItem(NS + k) : mem[NS + k]; return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function lsSet(k, v) { try { var s = JSON.stringify(v); if (HAS_LS) localStorage.setItem(NS + k, s); else mem[NS + k] = s; } catch (e) {} }

  /* ---------- состояние ---------- */
  var user = null;      // { key, name, cls }
  var doc = null;       // { name, cls, created, tests: { [testId]: { progress, attempts: [] } } }
  var saveTimer = 0, dirty = false, warnedFail = false;

  function normKey(name) { return name.trim().replace(/\s+/g, ' ').toLowerCase(); }
  function cleanName(name) { return String(name || '').trim().replace(/\s+/g, ' ').slice(0, 40); }
  function cleanCls(c) { return String(c || '').trim().replace(/\s+/g, ' ').toUpperCase().slice(0, 20); }
  function userKey(k) { return NS + 'user:' + encodeURIComponent(k); }
  function T(id) {
    if (!doc) throw new Error('SatStore: сначала requireLogin()');
    if (!doc.tests[id]) doc.tests[id] = { progress: null, attempts: [] };
    return doc.tests[id];
  }

  function flush() {
    clearTimeout(saveTimer); saveTimer = 0;
    if (!dirty || !user) return Promise.resolve();
    dirty = false;
    return backend.set(userKey(user.key), JSON.stringify(doc)).then(function () { warnedFail = false; }, function () {
      dirty = true;
      if (!warnedFail) { warnedFail = true; alert('Не удалось сохранить прогресс в браузере (память заполнена или запрещена). Результаты могут не сохраниться.'); }
    });
  }
  function persist(now) {
    dirty = true;
    if (now) return flush();
    if (!saveTimer) saveTimer = setTimeout(flush, 250);
    return Promise.resolve();
  }
  window.addEventListener('pagehide', function () { flush(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(); });

  /* ---------- стили окна входа, плашки отправки и ссылки для учителя ---------- */
  function injectCss() {
    if (document.getElementById('satstore-css')) return;
    var s = document.createElement('style'); s.id = 'satstore-css';
    s.textContent =
      '.ss-ov{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;background:var(--bg,#F4F6FB);font-family:var(--sans,"Helvetica Neue",Arial,sans-serif);color:var(--ink,#1E1E1E)}' +
      '.ss-box{width:100%;max-width:440px;background:var(--card-bg,#fff);border:1px solid var(--line,#DFE3EC);border-radius:18px;padding:30px 28px;box-shadow:0 18px 50px rgba(15,23,42,.12);position:relative;overflow:hidden}' +
      '.ss-box::before{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:var(--dash,#324DC7)}' +
      '.ss-box h2{font-family:inherit;font-weight:800;font-size:25px;letter-spacing:-.02em;margin:0 0 6px;color:var(--head,#0F172A)}' +
      '.ss-box p{margin:0 0 16px;font-size:14px;line-height:1.55;color:var(--muted,#5D6678)}' +
      '.ss-box label{display:block;font-size:12.5px;font-weight:700;color:var(--head,#0F172A);margin:12px 0 6px}' +
      '.ss-box input[type=text]{width:100%;padding:13px 14px;font-size:16px;border-radius:10px;border:1.5px solid var(--line,#DFE3EC);background:var(--bg,#F4F6FB);color:var(--ink,#1E1E1E);font-family:inherit}' +
      '.ss-box input[type=text]:focus{outline:none;border-color:var(--accent,#324DC7);box-shadow:0 0 0 3px var(--sel-bg,rgba(50,77,199,.12))}' +
      '.ss-btn{display:inline-block;border:0;border-radius:999px;padding:12px 26px;font-size:15px;font-weight:700;background:var(--accent,#324DC7);color:#fff;font-family:inherit;cursor:pointer}' +
      '.ss-btn:disabled{opacity:.4;cursor:default}' +
      '.ss-row{display:flex;gap:10px;margin-top:18px;flex-wrap:wrap}' +
      '.ss-known{margin-top:18px;font-size:12.5px;color:var(--muted,#5D6678)}' +
      '.ss-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}' +
      '.ss-chip{border:1px solid var(--line,#DFE3EC);background:var(--sel-bg,rgba(50,77,199,.1));color:var(--accent,#324DC7);font-weight:700;font-size:13px;padding:6px 14px;border-radius:20px;cursor:pointer;font-family:inherit}' +
      '.ss-chip small{font-weight:600;opacity:.7;margin-left:4px}' +
      '.ss-err{color:var(--bad,#C0392B);font-size:13px;margin-top:8px;min-height:1em}' +
      '.ss-bar{display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--muted,#5D6678);flex-wrap:wrap}' +
      '.ss-bar b{color:var(--head,#0F172A)}' +
      '.ss-bar .ss-cls{font-size:11px;font-weight:800;letter-spacing:.4px;color:var(--accent,#324DC7);background:var(--sel-bg,rgba(50,77,199,.1));border-radius:6px;padding:2px 7px}' +
      '.ss-link{background:none;border:0;padding:0;font:inherit;font-size:13px;color:var(--accent2,#324DC7);cursor:pointer;text-decoration:underline}' +
      '.ss-send{display:flex;align-items:center;gap:12px;flex-wrap:wrap;border:1px solid var(--line,#DFE3EC);background:var(--card-bg,#fff);border-radius:14px;padding:12px 16px;margin:0 0 14px;font-size:14px}' +
      '.ss-send .ic{flex:none;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;color:#fff;background:var(--muted,#5D6678)}' +
      '.ss-send.ok .ic{background:var(--good,#0E9F6E)} .ss-send.wait .ic{background:var(--gold,#E1A200)}' +
      '.ss-send .tx{flex:1;min-width:180px;line-height:1.4} .ss-send .tx small{display:block;color:var(--muted,#5D6678);font-size:12.5px}' +
      '.ss-send button{border:1.5px solid var(--accent,#324DC7);color:var(--accent,#324DC7);background:transparent;border-radius:999px;padding:8px 18px;font-weight:700;font-size:13.5px;font-family:inherit;cursor:pointer}' +
      '.ss-send button.pri{background:var(--accent,#324DC7);color:#fff}' +
      '.ss-send button:disabled{opacity:.5;cursor:default}' +
      '.ss-foot{text-align:center;padding:26px 16px calc(26px + env(safe-area-inset-bottom,0px));font-size:12.5px;color:var(--muted,#5D6678)}' +
      '.ss-foot a{color:var(--muted,#5D6678);text-decoration:none;border:1px solid var(--line,#DFE3EC);border-radius:999px;padding:7px 16px;display:inline-flex;align-items:center;gap:6px;background:var(--card-bg,#fff)}' +
      '.ss-foot a:hover{color:var(--accent,#324DC7);border-color:var(--accent,#324DC7)}';
    document.head.appendChild(s);
  }

  /* ---------- вход ---------- */
  function listUsers() {
    return backend.keys().then(function (keys) {
      var pref = NS + 'user:';
      return Promise.all(keys.filter(function (k) { return k.indexOf(pref) === 0; }).map(function (k) {
        return backend.get(k).then(function (v) { try { var d = JSON.parse(v); return { name: d.name, cls: d.cls || '', last: d.lastSeen || d.created || 0 }; } catch (e) { return null; } });
      }));
    }).then(function (a) { return a.filter(Boolean).sort(function (x, y) { return y.last - x.last; }); });
  }
  function loadUser(name, cls) {
    var key = normKey(name);
    return backend.get(userKey(key)).then(function (raw) {
      var d = null;
      try { d = raw ? JSON.parse(raw) : null; } catch (e) { d = null; }
      if (!d || typeof d !== 'object' || !d.tests) d = { name: cleanName(name), created: Date.now(), tests: {} };
      d.name = d.name || cleanName(name);
      if (cls) d.cls = cleanCls(cls);
      d.lastSeen = Date.now();
      user = { key: key, name: d.name, cls: d.cls || '' }; doc = d; dirty = true;
      return backend.set(NS + 'current', key).catch(function () {}).then(function () { return flush(); }).then(function () { return user; });
    });
  }
  function showLogin(pre) {
    injectCss();
    pre = pre || {};
    return listUsers().then(function (users) {
      return new Promise(function (resolve) {
        var ov = document.createElement('div'); ov.className = 'ss-ov';
        ov.innerHTML =
          '<div class="ss-box"><h2>' + (pre.name ? 'Укажи свой класс' : 'Привет! Давай познакомимся') + '</h2>' +
          '<p>' + (pre.name ? 'Чтобы учитель видел твои результаты, добавь класс или группу.' :
            'Введи имя и класс — пароль не нужен. Под ними сохранится твой прогресс, а результаты тестов уйдут учителю.') + '</p>' +
          '<label for="ss-name">Имя и фамилия</label>' +
          '<input type="text" id="ss-name" maxlength="40" placeholder="Например: Айгерим Касымова" autocomplete="name" autocapitalize="words">' +
          '<label for="ss-cls">Класс / группа</label>' +
          '<input type="text" id="ss-cls" maxlength="20" placeholder="Например: 11A или SAT-1" autocomplete="off" autocapitalize="characters">' +
          '<div class="ss-err" id="ss-err"></div>' +
          '<div class="ss-row"><button class="ss-btn" id="ss-go" disabled>Войти</button></div>' +
          (users.length && !pre.name ? '<div class="ss-known">Уже заходили с этого устройства:<div class="ss-chips" id="ss-chips"></div></div>' : '') +
          '<div class="ss-known">Пиши имя всегда одинаково — тогда найдётся твой прогресс.</div></div>';
        document.body.appendChild(ov);
        var inp = ov.querySelector('#ss-name'), cin = ov.querySelector('#ss-cls'), go = ov.querySelector('#ss-go'), err = ov.querySelector('#ss-err');
        if (pre.name) { inp.value = pre.name; inp.readOnly = true; }
        function ready() { return cleanName(inp.value).length >= 2 && cleanCls(cin.value).length >= 1; }
        function submit() {
          var name = cleanName(inp.value), cls = cleanCls(cin.value);
          if (name.length < 2) { err.textContent = 'Введи имя (хотя бы 2 символа).'; inp.focus(); return; }
          if (!cls) { err.textContent = 'Введи класс или группу.'; cin.focus(); return; }
          go.disabled = true;
          loadUser(name, cls).then(function (u) { ov.remove(); resolve(u); }, function () { go.disabled = false; err.textContent = 'Не получилось войти, попробуй ещё раз.'; });
        }
        [inp, cin].forEach(function (x) {
          x.addEventListener('input', function () { go.disabled = !ready(); err.textContent = ''; });
          x.addEventListener('keydown', function (e) { if (e.key === 'Enter') { if (x === inp && !cin.value) cin.focus(); else submit(); } });
        });
        go.addEventListener('click', submit);
        var chips = ov.querySelector('#ss-chips');
        if (chips) users.forEach(function (u) {
          var b = document.createElement('button'); b.className = 'ss-chip'; b.textContent = u.name;
          if (u.cls) { var sm = document.createElement('small'); sm.textContent = u.cls; b.appendChild(sm); }
          b.addEventListener('click', function () {
            inp.value = u.name; cin.value = u.cls || '';
            go.disabled = !ready();
            if (u.cls) submit(); else cin.focus();
          });
          chips.appendChild(b);
        });
        setTimeout(function () { (pre.name ? cin : inp).focus(); }, 30);
      });
    });
  }

  var loginPromise = null;
  function requireLogin() {
    if (loginPromise) return loginPromise;
    loginPromise = new Promise(function (resolve) {
      function go() {
        backend.get(NS + 'current').then(function (key) {
          if (!key) return null;
          return backend.get(userKey(key)).then(function (raw) {
            if (!raw) return null;
            try { var d = JSON.parse(raw); return d && d.name ? d : null; } catch (e) { return null; }
          });
        }).then(function (d) {
          if (!d) return showLogin();
          if (!d.cls) return showLogin({ name: d.name });   // старый аккаунт без класса — спросим класс один раз
          return loadUser(d.name);
        }).then(function (u) { mountUserBar(); resolve(u); setTimeout(trySend, 800); });
      }
      if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
    });
    return loginPromise;
  }
  function logout() {
    return flush().then(function () { return backend.del(NS + 'current'); }).then(function () { location.reload(); });
  }

  /* ---------- «👤 Имя · 11A · Сменить» ---------- */
  function mountUserBar() {
    injectCss();
    document.querySelectorAll('[data-userbar]').forEach(function (el) {
      el.innerHTML = '';
      if (!user) return;
      var w = document.createElement('span'); w.className = 'ss-bar';
      w.innerHTML = '<span>👤 <b></b></span>';
      w.querySelector('b').textContent = user.name;
      if (user.cls) { var c = document.createElement('span'); c.className = 'ss-cls'; c.textContent = user.cls; w.appendChild(c); }
      var sw = document.createElement('button'); sw.className = 'ss-link'; sw.textContent = 'Сменить'; sw.title = 'Войти под другим именем';
      sw.addEventListener('click', function () {
        if (typeof SatStore.onBeforeLogout === 'function' && SatStore.onBeforeLogout() === false) return;
        logout();
      });
      var ex = document.createElement('button'); ex.className = 'ss-link'; ex.textContent = 'Резервная копия'; ex.title = 'Скачать файл со всеми твоими результатами (чтобы перенести на другое устройство)';
      ex.addEventListener('click', exportData);
      var im = document.createElement('button'); im.className = 'ss-link'; im.textContent = 'Загрузить копию';
      im.addEventListener('click', importData);
      w.appendChild(sw); w.appendChild(ex); w.appendChild(im);
      el.appendChild(w);
    });
  }

  /* ---------- перенос между устройствами: файл-копия ---------- */
  function exportData() {
    flush().then(function () {
      var blob = new Blob([JSON.stringify({ satprep: 1, user: doc }, null, 1)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'sat-progress-' + user.key.replace(/[^a-z0-9а-яё]+/gi, '_') + '.json';
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    });
  }
  function importData() {
    var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'application/json,.json';
    inp.addEventListener('change', function () {
      var f = inp.files && inp.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var d = JSON.parse(r.result).user;
          if (!d || !d.tests) throw new Error('bad');
          Object.keys(d.tests).forEach(function (id) {
            var src = d.tests[id], dst = T(id), have = {};
            dst.attempts.forEach(function (a) { have[a.id] = 1; });
            (src.attempts || []).forEach(function (a) { if (!have[a.id]) dst.attempts.push(a); });
            dst.attempts.sort(function (a, b) { return a.finishedAt - b.finishedAt; });
            if (src.progress && (!dst.progress || (src.progress.savedAt || 0) > (dst.progress.savedAt || 0))) dst.progress = src.progress;
          });
          persist(true).then(function () { alert('Готово: результаты загружены.'); location.reload(); });
        } catch (e) { alert('Этот файл не похож на резервную копию прогресса.'); }
      };
      r.readAsText(f);
    });
    inp.click();
  }

  /* =====================================================================
     ОТПРАВКА РЕЗУЛЬТАТОВ УЧИТЕЛЮ (Google Sheets через Apps Script)
     Каждый результат попадает в очередь (localStorage) и отправляется; если сети нет —
     повторная попытка при следующем открытии сайта или при появлении сети.
     На сервере результат с тем же ID перезаписывается, поэтому дублей не бывает.
     ===================================================================== */
  var sending = false, listeners = [];
  function outbox() { return lsGet('outbox', []); }
  function sentMap() { return lsGet('sent', {}); }
  function status(id) {
    if (sentMap()[id]) return 'sent';
    if (outbox().some(function (p) { return p.id === id; })) return 'pending';
    return 'none';
  }
  function notify() { listeners = listeners.filter(function (f) { try { return f() !== false; } catch (e) { return false; } }); }
  function report(p) {
    if (!p || !p.id) return Promise.resolve('none');
    if (user) { p.student = p.student || user.name; p.cls = p.cls || user.cls || ''; }
    p.v = 1; p.sentAt = new Date().toISOString();
    var ob = outbox().filter(function (x) { return x.id !== p.id; });
    ob.push(p); lsSet('outbox', ob);
    var sm = sentMap(); delete sm[p.id]; lsSet('sent', sm);
    notify();
    return trySend().then(function () { return status(p.id); });
  }
  function postOne(p) {
    return fetch(SHEETS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(p), redirect: 'follow' })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j || !j.ok) throw new Error((j && j.error) || 'bad response'); });
  }
  function trySend() {
    if (sending || !SHEETS_URL || !outbox().length) return Promise.resolve();
    sending = true;
    function next() {
      var ob = outbox(); if (!ob.length) return Promise.resolve();
      var p = ob[0];
      return postOne(p).then(function () {
        lsSet('outbox', outbox().filter(function (x) { return x.id !== p.id; }));
        var sm = sentMap(); sm[p.id] = Date.now(); lsSet('sent', sm);
        notify();
        return next();
      });
    }
    return next().catch(function (e) { console.warn('SatStore: отправка не удалась, повторим позже', e); })
      .then(function () { sending = false; notify(); });
  }
  window.addEventListener('online', function () { trySend(); });

  function fmtTime(ts) { try { return new Date(ts).toLocaleString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } }
  // плашка на экране результата. buildFn() должна вернуть payload (с полем id).
  function sendBox(el, buildFn) {
    if (!el) return;
    injectCss();
    var p0 = buildFn(); if (!p0) { el.innerHTML = ''; return; }
    var id = p0.id;
    var box = document.createElement('div'); box.className = 'ss-send';
    el.innerHTML = ''; el.appendChild(box);
    function render() {
      if (!box.isConnected) return false;
      var st = status(id);
      var info = st === 'sent' ? ['ok', '✓', 'Результат отправлен учителю', 'Отправлено ' + fmtTime(sentMap()[id]), 'Отправить ещё раз', '']
        : st === 'pending' ? ['wait', '…', SHEETS_URL ? 'Отправляем учителю…' : 'Результат ждёт отправки', SHEETS_URL ? 'Если нет интернета — отправим автоматически, когда он появится.' : 'Учитель ещё не подключил Google Таблицу — результат уйдёт, как только это будет сделано.', 'Повторить', '']
        : ['', '↗', 'Результат ещё не отправлен учителю', 'Нажми кнопку, чтобы учитель увидел эту попытку.', 'Отправить учителю', 'pri'];
      box.className = 'ss-send ' + info[0];
      box.innerHTML = '<span class="ic">' + info[1] + '</span><span class="tx"><b></b><small></small></span><button class="' + info[5] + '"></button>';
      box.querySelector('b').textContent = info[2];
      box.querySelector('small').textContent = info[3];
      var b = box.querySelector('button'); b.textContent = info[4];
      b.addEventListener('click', function () { b.disabled = true; report(buildFn()); });
      return true;
    }
    render();
    listeners.push(render);
  }

  /* ---------- общие помощники для формирования отчёта ---------- */
  function plain(html, max) {
    var s = String(html || '').replace(/<svg[\s\S]*?<\/svg>/gi, ' [рисунок] ').replace(/<table[\s\S]*?<\/table>/gi, ' [таблица] ')
      .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
    if (max && s.length > max) s = s.slice(0, max - 1) + '…';
    return s;
  }
  // items: [{sec, n, d, s, y, k, ok, t?, f?, x?}] → «Ошибки: M1 3, 7 · M2 5 | Слабее всего: …»
  function summarize(items) {
    var bySec = {}, dom = {};
    items.forEach(function (it) {
      if (!it.ok) (bySec[it.sec || ''] = bySec[it.sec || ''] || []).push(it.n);
      var d = it.d || '—'; dom[d] = dom[d] || { c: 0, n: 0 }; dom[d].n++; if (it.ok) dom[d].c++;
    });
    var miss = Object.keys(bySec).map(function (k) { return (k ? k + ': ' : '') + bySec[k].join(', '); }).join(' · ');
    var weak = Object.keys(dom).filter(function (k) { return dom[k].n >= 2; }).sort(function (a, b) { return dom[a].c / dom[a].n - dom[b].c / dom[b].n; })[0];
    return (miss ? 'Ошибки/пропуски — ' + miss : 'Без ошибок') + (weak && dom[weak].c < dom[weak].n ? ' | Слабее всего: ' + weak + ' ' + dom[weak].c + '/' + dom[weak].n : '');
  }
  function domains(items) {
    var dom = {}, order = [];
    items.forEach(function (it) { var d = it.d || '—'; if (!dom[d]) { dom[d] = { name: d, c: 0, n: 0 }; order.push(d); } dom[d].n++; if (it.ok) dom[d].c++; });
    return order.map(function (k) { return dom[k]; });
  }

  /* ---------- ссылка «Teacher view» внизу каждой страницы ---------- */
  function mountFooter() {
    if (document.body.hasAttribute('data-no-footer') || document.querySelector('.ss-foot')) return;
    injectCss();
    var f = document.createElement('footer'); f.className = 'ss-foot';
    f.innerHTML = '<a href="' + TEACHER_PAGE + '" title="Только для учителя (нужен PIN)">🔒 Teacher view</a>';
    var host = document.querySelector('[data-footer-host]') || document.body;
    host.appendChild(f);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountFooter); else mountFooter();

  /* ---------- API ---------- */
  var SatStore = {
    requireLogin: requireLogin,
    mountUserBar: mountUserBar,
    setBackend: function (b) { backend = b || localBackend; loginPromise = null; },
    user: function () { return user; },
    getProgress: function (id) { return T(id).progress; },
    setProgress: function (id, snap) { T(id).progress = snap; return persist(false); },
    clearProgress: function (id) { T(id).progress = null; return persist(true); },
    getAttempts: function (id) { return T(id).attempts.slice(); },
    addAttempt: function (id, att) { var t = T(id); t.attempts.push(att); t.progress = null; return persist(true); },
    flush: flush,
    exportData: exportData,
    importData: importData,
    report: report,
    sendStatus: status,
    sendBox: sendBox,
    retrySend: trySend,
    attemptId: function (testId, attId) { return testId + ':' + (user ? user.key : 'anon') + ':' + attId; },
    plain: plain,
    summarize: summarize,
    domains: domains,
    sheetsUrl: function () { return SHEETS_URL; },
    onBeforeLogout: null
  };
  window.SatStore = SatStore;
})();
