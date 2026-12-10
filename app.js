/* =====================================================================
 *  بوابة المخالفات — واجهة المستخدم
 * ===================================================================== */
(function () {
  'use strict';
  var CFG = window.PORTAL_CONFIG || {};
  var XLSX_URL = 'vendor/xlsx.full.min.js';
  var POLL_MS = 45000;

  /* ------------------------------ أيقونات ------------------------------ */
  var IC = {
    shield: '<path d="M12 3l8 3v6c0 4.5-3.2 8.3-8 9-4.8-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>',
    trash: '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    refresh: '<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    tag: '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><path d="M7 7h.01"/>',
    cloud: '<path d="M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="M11.5 11.5L22 1M18 5l3 3M15 8l2 2"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 16v-5M12 16V8M17 16v-9"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
    mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M22 6l-10 7L2 6"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5V22h16"/>',
    phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>'
  };
  function ic(n, cls) { return '<svg class="i ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || '') + '</svg>'; }

  /* ------------------------------ أدوات ------------------------------ */
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dstr(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function today() { return dstr(new Date()); }
  function pdate(s) { var p = String(s || '').split('-'); return new Date(+p[0], (+p[1] || 1) - 1, +p[2] || 1); }
  function addDays(s, n) { var d = pdate(s); d.setDate(d.getDate() + n); return dstr(d); }
  function weekStart() { var d = new Date(); d.setDate(d.getDate() - d.getDay()); return dstr(d); } // الأحد
  function monthStart() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-01'; }
  var DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function fdate(s) { if (!s) return ''; var d = pdate(s); return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
  function fshort(s) { var d = pdate(s); return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(); }
  function initials(n) { var p = String(n || '').trim().split(/\s+/); return (p[0] || '').charAt(0) + (p.length > 2 ? p[p.length - 1].replace(/^ال/, '').charAt(0) : ''); }
  function timeNow() { var d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem('vp_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('vp_' + k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem('vp_' + k); } catch (e) {} }
  };
  function loadScript(src) {
    return new Promise(function (res, rej) {
      if (window.XLSX) return res();
      var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = function () { rej(new Error('تعذّر تحميل مكتبة Excel، تأكد من اتصال الإنترنت')); };
      document.head.appendChild(s);
    });
  }
  var ACTIONS = ['تنبيه شفهي', 'إنذار كتابي', 'كتابة تعهد', 'التواصل مع ولي الأمر', 'استدعاء ولي الأمر', 'تحويل للأخصائي الاجتماعي', 'تحويل لإدارة المدرسة', 'حرمان من نشاط'];
  var PERIODS = ['الطابور الصباحي', 'الحصة 1', 'الحصة 2', 'الحصة 3', 'الحصة 4', 'الحصة 5', 'الحصة 6', 'الحصة 7', 'الحصة 8', 'الفسحة', 'نهاية الدوام'];

  /* ------------------------------ الحالة ------------------------------ */
  var state = {
    apiUrl: (CFG.API_URL || '').trim() || LS.get('apiUrl', ''),
    demo: LS.get('demo', false),
    session: LS.get('session', null),
    data: null, view: LS.get('view', 'record'), adminTab: 'teachers',
    syncing: false, online: true, lastSync: null,
    pending: LS.get('pending', []),
    form: { teacherId: '', cls: '', studentId: '', typeId: '', customType: '', date: today(), period: '', action: '', notes: '' },
    pr: { range: 'all', from: '', to: '' },
    f: { q: '', cls: '', studentId: '', teacherId: '', typeId: '', level: '', range: 'month', from: monthStart(), to: today(), sort: 'new', limit: 100 },
    adm: { q: '', cls: '', showPins: false },
    imp: { sheets: null, fileName: '', parsed: null, mode: 'merge', url: '' },
    dirty: false
  };
  var FBCFG = (CFG.FIREBASE && CFG.FIREBASE.apiKey) ? CFG.FIREBASE : null;
  var FB_ERR = '';
  if (FBCFG) {
    if (!FBCFG.databaseURL) FB_ERR = 'إعدادات Firebase في config.js ينقصها السطر databaseURL. أنشئ Realtime Database أولًا، ثم انسخ رابطها من أعلى صفحة Realtime Database وأضفه هكذا:  databaseURL: "https://….firebasedatabase.app",';
    else {
      try { FBBackend.init(FBCFG); } catch (e) { FB_ERR = 'تعذّر تشغيل Firebase: ' + e.message; }
    }
  }
  if (CFG.API_URL || FBCFG) state.demo = false;
  function isFB() { return !!FBCFG && !state.demo; }

  /* ------------------------------ الاتصال بالخادم ------------------------------ */
  function api(action, data, noAuth) {
    var req = { action: action, data: data || {} };
    if (!noAuth && state.session) req.auth = state.session.auth;
    if (state.demo) {
      return sleep(120).then(function () { return DemoBackend.handle(clone(req)); });
    }
    if (isFB()) {
      if (FB_ERR) return Promise.reject(netErr(FB_ERR));
      return FBBackend.request(action, data || {}, noAuth ? null : (state.session && state.session.auth));
    }
    if (!state.apiUrl) return Promise.reject(new Error('لم يتم ربط البوابة بالخادم بعد'));
    return fetch(state.apiUrl, { method: 'POST', body: JSON.stringify(req), redirect: 'follow' })
      .then(function (r) {
        if (!r.ok) throw netErr('الخادم لم يستجب (' + r.status + ')');
        return r.text();
      })
      .then(function (t) {
        try { return JSON.parse(t); } catch (e) {
          throw netErr('ردّ الخادم غير مفهوم. تأكد أن رابط الخادم صحيح وأن النشر مضبوط على «أي شخص» (Anyone)');
        }
      }, function (e) { if (e.net) throw e; throw netErr('لا يوجد اتصال بالخادم — تحقق من الإنترنت'); });
  }
  function netErr(m) { var e = new Error(m); e.net = true; return e; }
  function call(action, data) {
    return api(action, data).then(function (r) {
      if (!r || !r.ok) {
        var e = new Error((r && r.error) || 'حدث خطأ غير متوقع');
        e.code = r && r.code;
        if (e.code === 'AUTH' && state.session) { logout(e.message); }
        throw e;
      }
      return r;
    });
  }

  /* ------------------------------ المزامنة ------------------------------ */
  function setData(d) {
    state.data = d;
    if (state.session) {
      state.session.school = d.school;
      LS.set('cache_' + state.session.auth.role + '_' + (state.session.auth.teacherId || ''), d);
    }
  }
  function flushPending() {
    if (!state.pending.length) return Promise.resolve();
    var item = state.pending[0];
    return api('addViolation', item).then(function (r) {
      state.pending.shift(); LS.set('pending', state.pending);
      if (!r.ok) toast('لم تُحفظ مخالفة ' + (item._label || '') + ': ' + r.error, 'err');
      return flushPending();
    });
  }
  function sync(opts) {
    opts = opts || {};
    if (!state.session || state.syncing) return Promise.resolve();
    state.syncing = true; paintSync();
    return flushPending()
      .then(function () { return call('bootstrap'); })
      .then(function (d) {
        state.online = true;
        var before = state.data ? sig(state.data) : '';
        setData(d);
        state.lastSync = new Date();
        if (before !== sig(d) || opts.force) safeRender();
      })
      .catch(function (e) {
        if (e.net) { state.online = false; if (opts.loud) toast(e.message, 'err'); }
        else if (e.code !== 'AUTH') toast(e.message, 'err');
      })
      .then(function () { state.syncing = false; paintSync(); });
  }
  function sig(d) { var x = clone(d); delete x.serverTime; return JSON.stringify(x); }
  function safeRender() {
    var a = document.activeElement;
    if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && $('#main') && $('#main').contains(a)) { state.dirty = true; return; }
    if ($('.modal-bg')) { state.dirty = true; return; }
    renderView();
  }
  document.addEventListener('focusout', function () { setTimeout(function () { if (state.dirty) { state.dirty = false; safeRender(); } }, 300); });
  setInterval(function () { if (document.visibilityState === 'visible' && !isFB()) sync(); }, POLL_MS);
  if (FBCFG && !FB_ERR) {
    FBBackend.onData(function (d) {
      if (!state.session || state.demo) return;
      var before = state.data ? sig(state.data) : '';
      setData(d); state.lastSync = new Date(); state.online = true;
      if (before !== sig(d)) safeRender();
      paintSync();
    });
    FBBackend.onAuthLost(function (m) { if (state.session && !state.demo) logout(m); });
    FBBackend.onConnection(function (c) { state.online = c; paintSync(); });
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') sync(); });
  window.addEventListener('online', function () { sync(); });
  window.addEventListener('offline', function () { state.online = false; paintSync(); });

  function paintSync() {
    var el = $('#sync'); if (!el) return;
    var dot = state.syncing ? 'busy' : (state.online ? '' : 'off');
    var txt = state.syncing ? 'جارٍ المزامنة…' : !state.online ? 'غير متصل' : isFB() ? 'متصل · مزامنة لحظية' : state.lastSync ? 'متزامن · ' + pad(state.lastSync.getHours()) + ':' + pad(state.lastSync.getMinutes()) : 'متصل';
    if (state.pending.length) txt += ' · ' + state.pending.length + ' بانتظار الإرسال';
    el.innerHTML = '<span class="dot ' + dot + '"></span><span class="txt">' + txt + '</span>';
    el.title = state.demo ? 'النسخة التجريبية: البيانات محفوظة في هذا المتصفح فقط' : 'البيانات محفوظة سحابيًا في Google Sheets — اضغط للمزامنة الآن';
  }

  /* ------------------------------ رسائل ونوافذ ------------------------------ */
  function toast(msg, type) {
    var box = $('#toasts'); if (!box) { box = document.createElement('div'); box.id = 'toasts'; box.className = 'toasts'; document.body.appendChild(box); }
    var t = document.createElement('div');
    t.className = 'toast ' + (type || 'ok');
    t.innerHTML = ic(type === 'err' ? 'alert' : 'check') + '<span>' + esc(msg) + '</span>';
    box.appendChild(t);
    setTimeout(function () { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; setTimeout(function () { t.remove(); }, 300); }, type === 'err' ? 5200 : 2800);
  }
  var modalSave = null;
  function openModal(title, body, saveLabel, onSave, opts) {
    closeModal();
    opts = opts || {};
    var bg = document.createElement('div');
    bg.className = 'modal-bg';
    bg.innerHTML = '<div class="modal" role="dialog" aria-modal="true"><div class="modal-head"><h3>' + esc(title) + '</h3><button class="icon-btn" data-act="closeModal" aria-label="إغلاق">' + ic('x') + '</button></div>' +
      '<div class="modal-body">' + body + '</div>' +
      '<div class="modal-foot">' + (onSave ? '<button class="btn ' + (opts.danger ? 'danger' : 'primary') + '" data-act="modalSave">' + (opts.icon ? ic(opts.icon) : '') + esc(saveLabel || 'حفظ') + '</button>' : '') +
      '<button class="btn ghost" data-act="closeModal">' + (onSave ? 'إلغاء' : 'إغلاق') + '</button></div></div>';
    bg.addEventListener('mousedown', function (e) { if (e.target === bg) closeModal(); });
    document.body.appendChild(bg);
    modalSave = onSave;
    var f = bg.querySelector('input:not([type=checkbox]):not([type=radio]),select,textarea'); if (f && !opts.noFocus && window.innerWidth > 860) f.focus();
    return bg;
  }
  function closeModal() { var m = $('.modal-bg'); if (m) m.remove(); modalSave = null; if (state.dirty) { state.dirty = false; safeRender(); } }
  function confirmBox(title, msg, label) {
    return new Promise(function (res) {
      openModal(title, '<p style="margin:0">' + msg + '</p>', label || 'تأكيد', function () { closeModal(); res(true); return Promise.resolve(); }, { danger: true, icon: 'trash' });
      var bg = $('.modal-bg'); bg.addEventListener('click', function (e) { if (e.target.closest('[data-act=closeModal]')) res(false); });
    });
  }
  function busy(btn, on) {
    if (!btn) return;
    if (on) { btn.dataset.html = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="spinner' + (btn.classList.contains('ghost') || btn.classList.contains('danger') ? ' dark' : '') + '"></span>' + btn.textContent; }
    else { btn.disabled = false; if (btn.dataset.html) btn.innerHTML = btn.dataset.html; }
  }
  function printHTML(title, html) {
    var pa = $('#print-area'); if (!pa) { pa = document.createElement('div'); pa.id = 'print-area'; document.body.appendChild(pa); }
    pa.innerHTML = '<div dir="rtl"><h2>' + esc(title) + '</h2><div style="color:#555">' + esc(schoolName()) + ' — طُبع في ' + esc(fdate(today())) + '</div>' + html + '</div>';
    document.body.classList.add('printing');
    setTimeout(function () { window.print(); setTimeout(function () { document.body.classList.remove('printing'); }, 500); }, 50);
  }

  /* ------------------------------ مساعدات البيانات ------------------------------ */
  function D() { return state.data || { teachers: [], classes: [], students: [], types: [], violations: [] }; }
  function isAdmin() { return state.session && state.session.auth.role === 'admin'; }
  function schoolName() { return (state.data && state.data.school) || (state.session && state.session.school) || CFG.SCHOOL_NAME || 'مدرسة ضرار بن الخطاب للبنين (5-7)'; }
  function byId(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function sortAr(a, b) { return String(a).localeCompare(String(b), 'ar'); }
  function classesFor(tid) {
    if (!isAdmin()) return D().classes;
    if (tid === 'admin') return D().classes;
    var t = byId(D().teachers, tid); return t ? t.classes.slice().sort(PORTAL.classSort) : [];
  }
  function studentsIn(c) { return D().students.filter(function (s) { return s['class'] === c; }).sort(function (a, b) { return sortAr(a.name, b.name); }); }
  function allViolations() {
    var v = D().violations.slice();
    state.pending.forEach(function (p) { if (p._row && !v.some(function (x) { return x.id === p.id; })) v.push(p._row); });
    return v;
  }
  function vSort(a, b) { return a.date === b.date ? (b.createdAt || '').localeCompare(a.createdAt || '') : b.date.localeCompare(a.date); }
  function opt(v, label, sel) { return '<option value="' + esc(v) + '"' + (String(v) === String(sel) ? ' selected' : '') + '>' + esc(label) + '</option>'; }
  function lvBadge(l) { return '<span class="badge lv-' + esc(l || '') + '">' + esc(l || 'غير مصنفة') + '</span>'; }

  /* ===================================================================
   *  الشاشات
   * =================================================================== */
  var app = document.getElementById('app');

  function boot() {
    if (window.__CONFIG_ERROR && !state.demo) return renderSetup('ملف config.js فيه خطأ في الكتابة (' + window.__CONFIG_ERROR + '). غالبًا نُسخ معه سطر import أو بقيت الكتلة القديمة. يجب أن يحتوي على كتلة واحدة فقط تبدأ بـ const firebaseConfig = {  وتنتهي بـ };');
    if (FB_ERR && !state.demo) return renderSetup(FB_ERR);
    if (!FBCFG && !state.apiUrl && !state.demo) return renderSetup();
    if (state.session) {
      var cached = LS.get('cache_' + state.session.auth.role + '_' + (state.session.auth.teacherId || ''), null);
      if (cached) state.data = cached;
      renderShell();
      sync({ force: true });
    } else renderLogin();
  }

  /* ---------- شاشة الإعداد الأولى ---------- */
  function heroHTML() {
    return '<section class="auth-hero"><div class="brandmark"><div class="crest">' + ic('shield') + '</div><div><b>' + esc(schoolName()) + '</b><span>سلطنة عُمان</span></div></div>' +
      '<div class="hero-copy"><h1>بوابة <em>المخالفات</em><br>السلوكية للطلاب</h1><p>سجّل المخالفات من أي جهاز في ثوانٍ، وتابع سجل كل طالب، مع مزامنة سحابية فورية بين جميع الأجهزة.</p></div>' +
      '<div class="hero-feats"><span>' + ic('cloud') + 'مزامنة سحابية</span><span>' + ic('phone') + 'تعمل على الجوال والحاسوب</span><span>' + ic('upload') + 'استيراد من Excel</span><span>' + ic('chart') + 'تقارير وفرز</span></div></section>';
  }
  function renderSetup(err) {
    app.innerHTML = '<div class="auth">' + heroHTML() + '<section class="auth-panel"><div class="auth-card">' +
      '<h2>إعداد البوابة</h2>' +
      (err ? '<p class="help" style="color:var(--l3);border-color:#f3c6cc;background:var(--l3-bg)">' + ic('alert') + ' ' + esc(err) + '</p>'
        : '<p class="sub">البوابة غير مربوطة بقاعدة البيانات بعد. افتح ملف <b>config.js</b> على GitHub والصق فيه إعدادات Firebase كما في الدليل، ثم حدّث الصفحة.</p>') +
      '<button class="btn primary block lg" data-act="reload">' + ic('refresh') + 'تحديث الصفحة</button>' +
      '<div class="or">أو</div>' +
      '<button class="btn ghost block" data-act="startDemo">' + ic('eye') + 'تجربة البوابة ببيانات تجريبية</button>' +
      '</div></section></div>';
  }

  /* ---------- الإعداد لأول مرة (Firebase) ---------- */
  function renderFirstRun(school) {
    app.innerHTML = '<div class="auth">' + heroHTML() + '<section class="auth-panel"><div class="auth-card">' +
      '<h2>تهيئة البوابة لأول مرة</h2><p class="sub">قاعدة البيانات جاهزة وفارغة. أنشئ الآن كلمة مرور <b>مدير النظام</b> — تُطلب هذه الشاشة مرة واحدة فقط.</p>' +
      '<form id="firstRunForm"><div class="field"><label>اسم المدرسة</label><input class="inp" id="frSchool" value="' + esc(school || schoolName()) + '"></div>' +
      '<div class="field"><label>كلمة مرور مدير النظام (6 خانات أو أكثر يُنصح بها)</label><input class="inp" id="frPass" type="password" autocomplete="new-password"></div>' +
      '<div class="field"><label>تأكيد كلمة المرور</label><input class="inp" id="frPass2" type="password" autocomplete="new-password"></div>' +
      '<button class="btn primary block lg" type="submit" id="frBtn">' + ic('key') + 'إنشاء وتشغيل البوابة</button></form>' +
      '<p class="help" style="margin-top:14px">احفظ كلمة المرور في مكان آمن. يمكن تغييرها لاحقًا من «الإدارة ← الإعدادات».</p>' +
      '</div></section></div>';
  }
  function doFirstRun(e) {
    e.preventDefault();
    var p1 = $('#frPass').value.trim(), p2 = $('#frPass2').value.trim();
    if (p1.length < 4) return toast('كلمة المرور قصيرة جدًا (4 خانات على الأقل)', 'err');
    if (p1 !== p2) return toast('كلمتا المرور غير متطابقتين', 'err');
    var btn = $('#frBtn'); busy(btn, true);
    FBBackend.setup(p1, $('#frSchool').value).then(function (r) {
      if (!r.ok) { busy(btn, false); return toast(r.error, 'err'); }
      loginRole = 'admin';
      state.session = { auth: { role: 'admin', password: PORTAL.latinDigits(p1) } };
      return call('bootstrap').then(function (d) {
        state.session.user = d.user; state.session.school = d.school; LS.set('session', state.session);
        setData(d); state.lastSync = new Date(); state.view = 'admin'; state.adminTab = 'import'; LS.set('view', 'admin');
        renderShell(); toast('تمت تهيئة البوابة ✓ ابدأ باستيراد المعلمين والطلاب');
      });
    }).catch(function (err) { busy(btn, false); toast(err.message, 'err'); });
  }

  /* ---------- شاشة الدخول ---------- */
  var loginRole = 'teacher';
  function renderLogin(msg) {
    app.innerHTML = '<div class="auth">' + heroHTML() + '<section class="auth-panel"><div class="auth-card">' +
      '<h2>تسجيل الدخول</h2><p class="sub">اختر نوع الحساب ثم أدخل بياناتك</p>' +
      '<div class="seg"><button data-act="role" data-v="teacher" class="' + (loginRole === 'teacher' ? 'on' : '') + '">' + ic('user') + 'معلم</button><button data-act="role" data-v="admin" class="' + (loginRole === 'admin' ? 'on' : '') + '">' + ic('key') + 'مدير النظام</button></div>' +
      '<form id="loginForm" autocomplete="on">' +
      (loginRole === 'teacher'
        ? '<div class="field"><label for="lgTeacher">اسم المعلم</label><select class="inp" id="lgTeacher"><option value="">جارٍ تحميل أسماء المعلمين…</option></select></div>' +
          '<div class="field"><label for="lgPin">الرقم السري</label><input class="inp big" id="lgPin" type="password" inputmode="numeric" autocomplete="current-password" placeholder="••••"></div>'
        : '<div class="field"><label for="lgPass">كلمة مرور مدير النظام</label><input class="inp big" id="lgPass" type="password" autocomplete="current-password" placeholder="••••••"></div>') +
      '<button class="btn primary block lg" type="submit" id="lgBtn">' + ic('logout') + 'دخول</button></form>' +
      (msg ? '<p class="help" style="margin-top:14px;color:var(--l3)">' + esc(msg) + '</p>' : '') +
      (state.demo ? '<div class="demo-note"><b>النسخة التجريبية:</b> كلمة مرور المدير <b>1234</b> — والأرقام السرية للمعلمين: <b>1111</b> و<b>2222</b> و<b>3333</b> و<b>4444</b> (بترتيب ظهورهم في ملف الاستيراد).</div>' : '') +
      '<div class="tiny-links">' + (state.demo ? '<button data-act="exitDemo">الخروج من النسخة التجريبية</button>' : (!CFG.API_URL ? '<button data-act="resetApi">تغيير رابط الخادم</button>' : '<span></span>')) + '<span style="color:var(--muted)">الإصدار ' + PORTAL.VERSION + '</span></div>' +
      '</div></section></div>';
    if (loginRole !== 'teacher' && isFB()) {
      api('publicInfo', {}, true).then(function (r) { if (r && r.ok && r.needsSetup) renderFirstRun(r.school); }).catch(function () {});
    }
    if (loginRole === 'teacher') {
      api('publicInfo', {}, true).then(function (r) {
        if (r && r.ok && r.needsSetup && isFB()) return renderFirstRun(r.school);
        var sel = $('#lgTeacher'); if (!sel) return;
        if (!r.ok) throw new Error(r.error);
        if (r.school && $('.auth-hero .brandmark b')) $('.auth-hero .brandmark b').textContent = r.school;
        var last = LS.get('lastTeacher', '');
        sel.innerHTML = r.teachers.length ? opt('', '— اختر اسمك —', '') + r.teachers.map(function (t) { return opt(t.id, t.name, last); }).join('')
          : opt('', 'لا يوجد معلمون بعد — يضيفهم مدير النظام', '');
      }).catch(function (e) { var sel = $('#lgTeacher'); if (sel) sel.innerHTML = opt('', 'تعذّر الاتصال بالخادم', ''); toast(e.message, 'err'); });
    }
  }
  function doLogin(e) {
    e.preventDefault();
    var auth;
    if (loginRole === 'teacher') {
      var tid = $('#lgTeacher').value, pin = $('#lgPin').value.trim();
      if (!tid) return toast('اختر اسمك من القائمة', 'err');
      if (!pin) return toast('أدخل الرقم السري', 'err');
      auth = { role: 'teacher', teacherId: tid, pin: pin };
    } else {
      var p = $('#lgPass').value.trim(); if (!p) return toast('أدخل كلمة المرور', 'err');
      auth = { role: 'admin', password: p };
    }
    var btn = $('#lgBtn'); busy(btn, true);
    state.session = { auth: auth };
    call('bootstrap').then(function (d) {
      state.session.user = d.user; state.session.school = d.school;
      LS.set('session', state.session);
      if (auth.role === 'teacher') LS.set('lastTeacher', auth.teacherId);
      setData(d); state.lastSync = new Date(); state.online = true;
      state.view = 'record'; LS.set('view', 'record');
      state.form = { teacherId: auth.role === 'teacher' ? auth.teacherId : '', cls: '', studentId: '', typeId: '', customType: '', date: today(), period: '', action: '', notes: '' };
      if (auth.role === 'teacher' && d.classes.length === 1) state.form.cls = d.classes[0];
      renderShell();
      toast('أهلًا ' + d.user.name);
    }).catch(function (err) { state.session = null; busy(btn, false); toast(err.message, 'err'); });
  }
  function logout(msg) {
    if (isFB()) FBBackend.logout();
    state.session = null; state.data = null; LS.del('session');
    renderLogin(msg);
  }

  /* ---------- الهيكل ---------- */
  function navItems() {
    var items = [['record', 'plus', 'تسجيل مخالفة'], ['log', 'list', 'سجل المخالفات']];
    if (isAdmin()) items.push(['admin', 'gear', 'الإدارة']);
    return items;
  }
  function renderShell() {
    var u = state.session.user || {};
    app.innerHTML =
      '<header class="topbar"><div class="topbar-in">' +
      '<div class="brandmark"><div class="crest">' + ic('shield') + '</div><div><b id="schoolTitle">' + esc(schoolName()) + '</b><span>بوابة المخالفات السلوكية</span></div></div>' +
      '<nav class="nav" id="nav"></nav>' +
      '<button class="sync" id="sync" data-act="syncNow"></button>' +
      '<div class="user"><div class="avatar">' + esc(initials(u.name)) + '</div><div class="who"><b>' + esc(u.name) + '</b><span>' + (isAdmin() ? 'مدير النظام' : 'معلم') + '</span></div>' +
      '<button class="icon-btn" data-act="logout" title="تسجيل الخروج">' + ic('logout') + '</button></div>' +
      '</div></header>' +
      (state.demo ? '<div class="demo-ribbon">أنت في <b>النسخة التجريبية</b> — البيانات وهمية ومحفوظة في هذا المتصفح فقط. <button data-act="exitDemo">ربط البوابة بقاعدة البيانات الحقيقية</button></div>' : '') +
      '<main id="main"></main>' +
      '<nav class="bottom-nav" id="bnav"></nav>' +
      '<div id="toasts" class="toasts"></div>';
    renderView();
    paintSync();
  }
  function renderNav() {
    var h = navItems().map(function (n) { return '<button data-act="go" data-v="' + n[0] + '" class="' + (state.view === n[0] ? 'on' : '') + '">' + ic(n[1]) + '<span>' + n[2] + '</span></button>'; }).join('');
    if ($('#nav')) $('#nav').innerHTML = h;
    if ($('#bnav')) $('#bnav').innerHTML = h;
    if ($('#schoolTitle')) $('#schoolTitle').textContent = schoolName();
  }
  function renderView() {
    if (!$('#main')) return;
    if (state.view === 'admin' && !isAdmin()) state.view = 'record';
    renderNav();
    if (!state.data) { $('#main').innerHTML = '<div class="empty"><div class="spinner dark" style="margin:0 auto 10px"></div>جارٍ تحميل البيانات…</div>'; return; }
    if (state.view === 'log') renderLog();
    else if (state.view === 'admin') renderAdmin();
    else renderRecord();
  }

  /* ===================================================================
   *  تسجيل مخالفة
   * =================================================================== */
  function renderRecord() {
    var f = state.form, d = D();
    if (!isAdmin()) f.teacherId = state.session.auth.teacherId;
    var classes = classesFor(f.teacherId);
    if (f.cls && classes.indexOf(f.cls) < 0) { f.cls = ''; f.studentId = ''; }
    if (!f.cls && classes.length === 1) f.cls = classes[0];
    var students = f.cls ? studentsIn(f.cls) : [];
    if (f.studentId && !students.some(function (s) { return s.id === f.studentId; })) f.studentId = '';
    var levels = (d.levels || PORTAL.LEVELS);
    var typeOpts = opt('', '— اختر المخالفة —', f.typeId) + levels.map(function (L) {
      var ts = d.types.filter(function (t) { return t.level === L; });
      return ts.length ? '<optgroup label="مخالفات ' + esc(L) + '">' + ts.map(function (t) { return opt(t.id, t.name, f.typeId); }).join('') + '</optgroup>' : '';
    }).join('') + (function () { var o = d.types.filter(function (t) { return levels.indexOf(t.level) < 0; }); return o.length ? '<optgroup label="أخرى">' + o.map(function (t) { return opt(t.id, t.name, f.typeId); }).join('') + '</optgroup>' : ''; })() +
      opt('__other', '✎ مخالفة أخرى (اكتبها بنفسك)', f.typeId);

    var teacherSel = isAdmin()
      ? '<select class="inp" data-bind="form.teacherId" data-re="1">' + opt('', '— اختر المعلم —', f.teacherId) + opt('admin', 'مدير النظام (جميع الصفوف)', f.teacherId) +
        d.teachers.slice().sort(function (a, b) { return sortAr(a.name, b.name); }).map(function (t) { return opt(t.id, t.name, f.teacherId); }).join('') + '</select>'
      : '<select class="inp" disabled>' + opt('', state.session.user.name, '') + '</select>';
    var noClasses = (f.teacherId && !classes.length);

    var form =
      '<div class="card card-pad" id="recCard"><h3>' + ic('flag') + 'بيانات المخالفة</h3>' +
      '<div class="field"><div class="step"><i>1</i>المعلم</div>' + teacherSel + '</div>' +
      (noClasses ? '<p class="help" style="color:var(--l2)">' + ic('alert') + ' لا توجد صفوف مرتبطة بهذا المعلم. ' + (isAdmin() ? 'اربطه بصفوفه من «الإدارة ← المعلمون».' : 'اطلب من مدير النظام ربطك بصفوفك.') + '</p>' : '') +
      '<div class="row c2">' +
      '<div class="field"><div class="step"><i>2</i>الصف</div><select class="inp" data-bind="form.cls" data-re="1"' + (!f.teacherId ? ' disabled' : '') + '>' +
        opt('', f.teacherId ? '— اختر الصف —' : 'اختر المعلم أولًا', f.cls) + classes.map(function (c) { return opt(c, c, f.cls); }).join('') + '</select></div>' +
      '<div class="field"><div class="step"><i>3</i>الطالب</div><select class="inp" data-bind="form.studentId" data-re="1"' + (!f.cls ? ' disabled' : '') + '>' +
        opt('', f.cls ? (students.length ? '— اختر الطالب (' + students.length + ') —' : 'لا يوجد طلاب في هذا الصف') : 'اختر الصف أولًا', f.studentId) + students.map(function (s) { return opt(s.id, s.name, f.studentId); }).join('') + '</select></div>' +
      '</div>' + (f.studentId ? (function () { var n = allViolations().filter(function (v) { return v.studentId === f.studentId; }).length;
        return '<div class="help" style="margin:-4px 0 14px;display:flex;justify-content:space-between;align-items:center;gap:8px"><span>' + (n ? '📋 لهذا الطالب <b>' + n + '</b> مخالفة سابقة' : '✅ لا توجد مخالفات سابقة لهذا الطالب') + '</span>' + (n ? '<button class="btn ghost sm" data-act="toSide">عرض السجل</button>' : '') + '</div>'; })() : '') +
      '<div class="field"><div class="step"><i>4</i>المخالفة</div><select class="inp" data-bind="form.typeId" data-re="1"' + (!f.studentId ? ' disabled' : '') + '>' + typeOpts + '</select></div>' +
      (f.typeId === '__other' ? '<div class="field"><input class="inp" data-bind="form.customType" placeholder="اكتب وصف المخالفة" value="' + esc(f.customType) + '"></div>' : '') +
      '<div class="row c2">' +
      '<div class="field"><label>التاريخ</label><input class="inp" type="date" data-bind="form.date" value="' + esc(f.date) + '" max="' + today() + '"></div>' +
      '<div class="field"><label>الحصة / الوقت</label><select class="inp" data-bind="form.period">' + opt('', '— اختياري —', f.period) + PERIODS.map(function (p) { return opt(p, p, f.period); }).join('') + '</select></div>' +
      '</div>' +
      '<div class="field"><label>الإجراء المتخذ</label><select class="inp" data-bind="form.action">' + opt('', '— اختياري —', f.action) + ACTIONS.map(function (a) { return opt(a, a, f.action); }).join('') + '</select></div>' +
      '<div class="field"><label>ملاحظات</label><textarea class="inp" data-bind="form.notes" placeholder="تفاصيل إضافية (اختياري)">' + esc(f.notes) + '</textarea></div>' +
      '<button class="btn primary block lg" data-act="saveViolation"' + (!f.studentId ? ' disabled' : '') + '>' + ic('check') + 'تسجيل المخالفة</button>' +
      '</div>';

    $('#main').innerHTML =
      '<div class="page-head"><div><h1>تسجيل مخالفة</h1><p>' + esc(fdate(today())) + '</p></div></div>' +
      '<div class="grid-record">' + form + '<div id="side">' + sideHTML() + '</div></div>';
  }

  function sideHTML() {
    var f = state.form;
    var st = f.studentId ? byId(D().students, f.studentId) : null;
    if (st) return profileHTML(st);
    // آخر المخالفات المسجلة
    var mine = allViolations().filter(function (v) { return isAdmin() ? true : v.teacherId === state.session.auth.teacherId; }).sort(vSort).slice(0, 8);
    return '<div class="card"><div class="card-pad" style="padding-bottom:6px"><h3>' + ic('clock') + (isAdmin() ? 'آخر المخالفات المسجلة' : 'آخر ما سجّلته') + '</h3></div>' +
      (mine.length ? '<ul class="timeline">' + mine.map(tlItem).join('') + '</ul>'
        : '<div class="empty">' + ic('book') + '<div>لا توجد مخالفات مسجلة بعد</div></div>') +
      '<div class="list-foot">اختر طالبًا لعرض سجله الكامل هنا<span></span></div></div>';
  }
  function tlItem(v, showStudent) {
    var d = pdate(v.date);
    var pend = String(v.id).indexOf('P-') === 0 || state.pending.some(function (p) { return p.id === v.id; });
    return '<li><div class="tl-date"><b>' + d.getDate() + '</b>' + MONTHS[d.getMonth()] + '</div><div class="tl-body">' +
      '<div class="t">' + (showStudent === false ? esc(v.typeName) : esc(v.studentName) + ' <span class="tag">' + esc(v['class']) + '</span>') + '</div>' +
      '<div class="m">' + (showStudent === false ? '' : esc(v.typeName) + ' · ') + lvBadge(v.level) + (v.period ? ' · ' + esc(v.period) : '') + ' · ' + esc(v.teacherName) +
      (v.action ? ' · <b>' + esc(v.action) + '</b>' : '') + (pend ? ' · <span class="badge pending">بانتظار الإرسال</span>' : '') + '</div>' +
      (v.notes ? '<div class="m">📝 ' + esc(v.notes) + '</div>' : '') +
      '</div>' + (canDelete(v) && !pend ? '<button class="icon-btn del" data-act="delViolation" data-id="' + esc(v.id) + '" title="حذف">' + ic('trash') + '</button>' : '') + '</li>';
  }
  function canDelete(v) { return isAdmin() || v.teacherId === state.session.auth.teacherId; }
  function rangeBounds(r, from, to) {
    if (r === 'week') return [weekStart(), today()];
    if (r === 'month') return [monthStart(), today()];
    if (r === '30') return [addDays(today(), -29), today()];
    if (r === 'custom') return [from || '0000-01-01', to || '9999-12-31'];
    return ['0000-01-01', '9999-12-31'];
  }
  function profileHTML(st) {
    var pr = state.pr;
    var b = rangeBounds(pr.range, pr.from, pr.to);
    var all = allViolations().filter(function (v) { return v.studentId === st.id; }).sort(vSort);
    var list = all.filter(function (v) { return v.date >= b[0] && v.date <= b[1]; });
    var pts = list.reduce(function (s, v) { return s + (parseFloat(v.points) || 0); }, 0);
    var chips = [['all', 'الكل'], ['week', 'هذا الأسبوع'], ['month', 'هذا الشهر'], ['custom', 'فترة محددة']].map(function (c) {
      return '<button class="chip ' + (pr.range === c[0] ? 'on' : '') + '" data-act="prRange" data-v="' + c[0] + '">' + c[1] + '</button>';
    }).join('');
    return '<div class="card profile"><div class="profile-head"><div class="avatar">' + esc(initials(st.name)) + '</div><div style="flex:1;min-width:0"><h4>' + esc(st.name) + '</h4><p>الصف ' + esc(st['class']) + (st.guardian ? ' · ولي الأمر: ' + esc(st.guardian) : '') + (st.phone ? ' · ' + esc(st.phone) : '') + '</p></div>' +
      '<button class="icon-btn" data-act="printStudent" data-id="' + esc(st.id) + '" title="طباعة السجل">' + ic('print') + '</button></div>' +
      '<div class="kpis"><div class="kpi"><b>' + list.length + '</b><span>مخالفة' + (pr.range !== 'all' ? ' في الفترة' : '') + '</span></div><div class="kpi"><b>' + pts + '</b><span>مجموع النقاط</span></div><div class="kpi"><b style="font-size:15px;padding-top:5px">' + (all[0] ? esc(fshort(all[0].date)) : '—') + '</b><span>آخر مخالفة</span></div></div>' +
      '<div class="ranges">' + chips + (pr.range === 'custom' ? '<input type="date" class="inp" data-bind="pr.from" data-re="side" value="' + esc(pr.from) + '"><span>إلى</span><input type="date" class="inp" data-bind="pr.to" data-re="side" value="' + esc(pr.to) + '">' : '') + '</div>' +
      (list.length ? '<ul class="timeline">' + list.map(function (v) { return tlItem(v, false); }).join('') + '</ul>'
        : '<div class="empty">' + ic('check') + '<div>' + (all.length ? 'لا توجد مخالفات في هذه الفترة' : 'سجل الطالب نظيف — لا توجد مخالفات') + '</div></div>') +
      '</div>';
  }
  function renderSide() { var s = $('#side'); if (s) s.innerHTML = sideHTML(); }

  function saveViolation(btn) {
    var f = state.form;
    var st = byId(D().students, f.studentId);
    if (!st) return toast('اختر الطالب', 'err');
    if (!f.typeId) return toast('اختر نوع المخالفة', 'err');
    if (f.typeId === '__other' && !f.customType.trim()) return toast('اكتب وصف المخالفة', 'err');
    var type = byId(D().types, f.typeId);
    var teacher = isAdmin() ? byId(D().teachers, f.teacherId) : { id: state.session.auth.teacherId, name: state.session.user.name };
    var payload = {
      id: PORTAL.uid('M'), studentId: st.id, typeId: f.typeId === '__other' ? '' : f.typeId, typeName: f.typeId === '__other' ? f.customType.trim() : '',
      teacherId: isAdmin() ? (f.teacherId === 'admin' ? '' : f.teacherId) : '', date: f.date || today(), time: timeNow(), period: f.period, action: f.action, notes: f.notes.trim()
    };
    payload._label = st.name;
    payload._row = {
      id: payload.id, date: payload.date, time: payload.time, period: payload.period, studentId: st.id, studentName: st.name, 'class': st['class'],
      teacherId: teacher ? teacher.id : 'admin', teacherName: teacher ? teacher.name : 'مدير النظام',
      typeId: payload.typeId, typeName: type ? type.name : payload.typeName, level: type ? type.level : '', points: type ? type.points : '',
      action: payload.action, notes: payload.notes, createdAt: new Date().toISOString()
    };
    state.pending.push(payload); LS.set('pending', state.pending);
    f.typeId = ''; f.customType = ''; f.notes = ''; f.action = ''; f.period = f.period;
    renderRecord();
    var c = $('#recCard'); if (c) c.classList.add('success-flash');
    toast('تم تسجيل المخالفة للطالب ' + st.name);
    paintSync();
    sync();
  }

  /* ===================================================================
   *  سجل المخالفات
   * =================================================================== */
  function filtered() {
    var f = state.f, b = rangeBounds(f.range, f.from, f.to), q = PORTAL.key(f.q);
    var out = allViolations().filter(function (v) {
      if (v.date < b[0] || v.date > b[1]) return false;
      if (f.cls && v['class'] !== f.cls) return false;
      if (f.studentId && v.studentId !== f.studentId) return false;
      if (f.teacherId && v.teacherId !== f.teacherId) return false;
      if (f.typeId && v.typeId !== f.typeId && v.typeName !== f.typeId) return false;
      if (f.level && v.level !== f.level) return false;
      if (q && PORTAL.key(v.studentName + ' ' + v.typeName + ' ' + v.teacherName + ' ' + v.notes + ' ' + v.action + ' ' + v['class']).indexOf(q) < 0) return false;
      return true;
    });
    var s = f.sort;
    out.sort(function (a, b) {
      if (s === 'old') return -vSort(a, b);
      if (s === 'class') return PORTAL.classSort(a['class'], b['class']) || sortAr(a.studentName, b.studentName) || vSort(a, b);
      if (s === 'student') return sortAr(a.studentName, b.studentName) || vSort(a, b);
      if (s === 'type') return sortAr(a.typeName, b.typeName) || vSort(a, b);
      return vSort(a, b);
    });
    return out;
  }
  function renderLog() {
    var f = state.f, d = D();
    var classStudents = f.cls ? studentsIn(f.cls) : [];
    if (f.studentId && f.cls && !classStudents.some(function (s) { return s.id === f.studentId; })) f.studentId = '';
    var ranges = [['today', 'اليوم'], ['week', 'هذا الأسبوع'], ['month', 'هذا الشهر'], ['30', 'آخر 30 يومًا'], ['all', 'كل الفترات'], ['custom', 'فترة محددة']];
    $('#main').innerHTML =
      '<div class="page-head"><div><h1>سجل المخالفات</h1><p>' + (isAdmin() ? 'جميع الصفوف' : 'الصفوف التي تدرّسها: ' + esc(d.classes.join('، '))) + '</p></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost" data-act="exportExcel">' + ic('download') + 'تصدير Excel</button><button class="btn ghost" data-act="printLog">' + ic('print') + 'طباعة</button></div></div>' +
      '<div class="card filters"><div class="row">' +
      '<div class="field"><label class="lbl">بحث</label><input class="inp" data-bind="f.q" data-re="results" placeholder="اسم طالب، مخالفة، ملاحظة…" value="' + esc(f.q) + '"></div>' +
      '<div class="field"><label class="lbl">الصف</label><select class="inp" data-bind="f.cls" data-re="log">' + opt('', 'كل الصفوف', f.cls) + d.classes.map(function (c) { return opt(c, c, f.cls); }).join('') + '</select></div>' +
      '<div class="field"><label class="lbl">الطالب</label><select class="inp" data-bind="f.studentId" data-re="results"' + (!f.cls ? ' disabled' : '') + '>' + opt('', f.cls ? 'كل الطلاب' : 'اختر الصف أولًا', f.studentId) + classStudents.map(function (s) { return opt(s.id, s.name, f.studentId); }).join('') + '</select></div>' +
      (isAdmin() ? '<div class="field"><label class="lbl">المعلم</label><select class="inp" data-bind="f.teacherId" data-re="results">' + opt('', 'كل المعلمين', f.teacherId) + opt('admin', 'مدير النظام', f.teacherId) + d.teachers.slice().sort(function (a, b) { return sortAr(a.name, b.name); }).map(function (t) { return opt(t.id, t.name, f.teacherId); }).join('') + '</select></div>' : '') +
      '<div class="field"><label class="lbl">المخالفة</label><select class="inp" data-bind="f.typeId" data-re="results">' + opt('', 'كل المخالفات', f.typeId) + d.types.map(function (t) { return opt(t.id, t.name, f.typeId); }).join('') + '</select></div>' +
      '<div class="field"><label class="lbl">الدرجة</label><select class="inp" data-bind="f.level" data-re="results">' + opt('', 'كل الدرجات', f.level) + (d.levels || PORTAL.LEVELS).map(function (l) { return opt(l, l, f.level); }).join('') + '</select></div>' +
      (!isAdmin() ? '<div class="field"><label class="lbl">الترتيب</label><select class="inp" data-bind="f.sort" data-re="results">' + sortOpts() + '</select></div>' : '') +
      '</div><div class="filters-foot"><div class="chips">' + ranges.map(function (r) { return '<button class="chip ' + (f.range === r[0] ? 'on' : '') + '" data-act="logRange" data-v="' + r[0] + '">' + ic('cal') + r[1] + '</button>'; }).join('') + '</div>' +
      '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' + (f.range === 'custom' ? '<input type="date" class="inp" style="width:auto;min-height:38px" data-bind="f.from" data-re="results" value="' + esc(f.from) + '"><span>إلى</span><input type="date" class="inp" style="width:auto;min-height:38px" data-bind="f.to" data-re="results" value="' + esc(f.to) + '">' : '') +
      (isAdmin() ? '<select class="inp" style="width:auto;min-height:38px" data-bind="f.sort" data-re="results">' + sortOpts() + '</select>' : '') +
      '<button class="btn ghost sm" data-act="clearFilters">' + ic('x') + 'مسح الفلاتر</button></div></div></div>' +
      '<div id="results"></div>';
    renderResults();
  }
  function sortOpts() { var s = state.f.sort; return [['new', 'الأحدث أولًا'], ['old', 'الأقدم أولًا'], ['class', 'حسب الصف'], ['student', 'حسب اسم الطالب'], ['type', 'حسب نوع المخالفة']].map(function (o) { return opt(o[0], 'ترتيب: ' + o[1], s); }).join(''); }
  function countBy(list, fn) { var m = {}; list.forEach(function (v) { var k = fn(v); if (k) m[k] = (m[k] || 0) + 1; }); return Object.keys(m).map(function (k) { return [k, m[k]]; }).sort(function (a, b) { return b[1] - a[1]; }); }
  function barsHTML(arr, n) {
    arr = arr.slice(0, n || 6); var max = arr.length ? arr[0][1] : 1;
    return arr.length ? '<div class="bars">' + arr.map(function (a) { return '<div class="bar"><span class="n" title="' + esc(a[0]) + '">' + esc(a[0]) + '</span><div class="track"><div class="fill" style="width:' + Math.max(4, a[1] / max * 100) + '%"></div></div><b>' + a[1] + '</b></div>'; }).join('') + '</div>' : '<div class="empty" style="padding:14px">لا توجد بيانات</div>';
  }
  function renderResults() {
    var el = $('#results'); if (!el) return;
    var list = filtered(), f = state.f;
    var students = {}; list.forEach(function (v) { students[v.studentId] = 1; });
    var pts = list.reduce(function (s, v) { return s + (parseFloat(v.points) || 0); }, 0);
    var byType = countBy(list, function (v) { return v.typeName; });
    var severe = list.filter(function (v) { return v.level === 'جسيمة'; }).length;
    var shown = list.slice(0, f.limit);
    el.innerHTML =
      '<div class="stats">' +
      '<div class="card stat"><div class="ic">' + ic('list') + '</div><div><b>' + list.length + '</b><span>مخالفة مسجلة</span></div></div>' +
      '<div class="card stat"><div class="ic b">' + ic('users') + '</div><div><b>' + Object.keys(students).length + '</b><span>طالبًا مخالفًا</span></div></div>' +
      '<div class="card stat"><div class="ic r">' + ic('alert') + '</div><div><b>' + severe + '</b><span>مخالفة جسيمة · ' + pts + ' نقطة</span></div></div>' +
      '<div class="card stat"><div class="ic g">' + ic('tag') + '</div><div style="min-width:0"><span>الأكثر تكرارًا</span><small title="' + esc(byType[0] ? byType[0][0] : '') + '">' + esc(byType[0] ? byType[0][0] : '—') + '</small></div></div>' +
      '</div>' +
      (list.length ? '<div class="charts">' +
        '<div class="card card-pad"><h3>' + ic('grid') + 'حسب الصف</h3>' + barsHTML(countBy(list, function (v) { return v['class']; }).sort(function (a, b) { return b[1] - a[1] || PORTAL.classSort(a[0], b[0]); }), 7) + '</div>' +
        '<div class="card card-pad"><h3>' + ic('tag') + 'أكثر المخالفات</h3>' + barsHTML(byType, 6) + '</div>' +
        '<div class="card card-pad"><h3>' + ic('user') + 'أكثر الطلاب مخالفات</h3>' + barsHTML(countBy(list, function (v) { return v.studentName + ' (' + v['class'] + ')'; }), 6) + '</div>' +
        '</div>' : '') +
      '<div class="card"><div class="table-wrap"><table class="tbl resp"><thead><tr><th>التاريخ</th><th>الطالب</th><th>الصف</th><th>المخالفة</th><th>الدرجة</th><th>المعلم</th><th>الإجراء</th><th></th></tr></thead><tbody>' +
      (shown.length ? shown.map(function (v) {
        var pend = state.pending.some(function (p) { return p.id === v.id; });
        return '<tr><td data-l="التاريخ">' + esc(fshort(v.date)) + (v.period ? '<span class="sub">' + esc(v.period) + '</span>' : '') + '</td>' +
          '<td class="main"><a href="#" data-act="openStudent" data-id="' + esc(v.studentId) + '" style="color:inherit;text-decoration:none">' + esc(v.studentName) + '</a>' + (pend ? ' <span class="badge pending">بانتظار الإرسال</span>' : '') + '</td>' +
          '<td data-l="الصف"><span class="tag">' + esc(v['class']) + '</span></td>' +
          '<td data-l="المخالفة">' + esc(v.typeName) + (v.notes ? '<span class="sub">📝 ' + esc(v.notes) + '</span>' : '') + '</td>' +
          '<td>' + lvBadge(v.level) + '</td>' +
          '<td data-l="المعلم">' + esc(v.teacherName) + '</td>' +
          '<td data-l="الإجراء">' + esc(v.action || '—') + '</td>' +
          '<td class="act">' + (canDelete(v) && !pend ? '<button class="icon-btn del" data-act="delViolation" data-id="' + esc(v.id) + '" title="حذف">' + ic('trash') + '</button>' : '') + '</td></tr>';
      }).join('') : '<tr><td colspan="8"><div class="empty">' + ic('search') + '<div>لا توجد مخالفات مطابقة للفلاتر المختارة</div></div></td></tr>') +
      '</tbody></table></div>' +
      '<div class="list-foot"><span>عرض ' + shown.length + ' من ' + list.length + '</span>' + (list.length > shown.length ? '<button class="btn ghost sm" data-act="more">عرض المزيد</button>' : '<span></span>') + '</div></div>';
  }

  function exportExcel() {
    var list = filtered();
    if (!list.length) return toast('لا توجد بيانات للتصدير', 'err');
    loadScript(XLSX_URL).then(function () {
      var rows = list.map(function (v, i) {
        return { 'م': i + 1, 'التاريخ': v.date, 'اليوم': DAYS[pdate(v.date).getDay()], 'الحصة': v.period, 'اسم الطالب': v.studentName, 'الصف': v['class'], 'المخالفة': v.typeName, 'الدرجة': v.level, 'النقاط': +v.points || '', 'المعلم': v.teacherName, 'الإجراء المتخذ': v.action, 'ملاحظات': v.notes };
      });
      var ws = XLSX.utils.json_to_sheet(rows);
      ws['!cols'] = [{ wch: 5 }, { wch: 12 }, { wch: 10 }, { wch: 14 }, { wch: 30 }, { wch: 8 }, { wch: 32 }, { wch: 9 }, { wch: 7 }, { wch: 26 }, { wch: 22 }, { wch: 30 }];
      var wb = XLSX.utils.book_new();
      wb.Workbook = { Views: [{ RTL: true }] };
      XLSX.utils.book_append_sheet(wb, ws, 'المخالفات');
      XLSX.writeFile(wb, 'المخالفات-' + today() + '.xlsx');
    }).catch(function (e) { toast(e.message, 'err'); });
  }
  function violationsTable(list, withStudent) {
    return '<table><thead><tr><th>م</th><th>التاريخ</th>' + (withStudent ? '<th>الطالب</th><th>الصف</th>' : '') + '<th>المخالفة</th><th>الدرجة</th><th>الحصة</th><th>المعلم</th><th>الإجراء</th><th>ملاحظات</th></tr></thead><tbody>' +
      list.map(function (v, i) { return '<tr><td>' + (i + 1) + '</td><td>' + esc(fshort(v.date)) + '</td>' + (withStudent ? '<td>' + esc(v.studentName) + '</td><td>' + esc(v['class']) + '</td>' : '') + '<td>' + esc(v.typeName) + '</td><td>' + esc(v.level) + '</td><td>' + esc(v.period) + '</td><td>' + esc(v.teacherName) + '</td><td>' + esc(v.action) + '</td><td>' + esc(v.notes) + '</td></tr>'; }).join('') +
      '</tbody></table>';
  }

  /* ===================================================================
   *  الإدارة
   * =================================================================== */
  var ADMIN_TABS = [['teachers', 'users', 'المعلمون'], ['students', 'user', 'الطلاب'], ['classes', 'grid', 'الصفوف'], ['types', 'tag', 'أنواع المخالفات'], ['import', 'upload', 'استيراد البيانات'], ['settings', 'gear', 'الإعدادات']];
  function renderAdmin() {
    var d = D(), t = state.adminTab;
    var head = '<div class="page-head"><div><h1>لوحة الإدارة</h1><p>' + d.teachers.length + ' معلمًا · ' + d.classes.length + ' صفًا · ' + d.students.length + ' طالبًا · ' + d.types.length + ' نوع مخالفة</p></div></div>' +
      '<div class="tabs">' + ADMIN_TABS.map(function (x) { return '<button data-act="adminTab" data-v="' + x[0] + '" class="' + (t === x[0] ? 'on' : '') + '">' + ic(x[1]) + x[2] + '</button>'; }).join('') + '</div>';
    var body = t === 'students' ? admStudents() : t === 'classes' ? admClasses() : t === 'types' ? admTypes() : t === 'import' ? admImport() : t === 'settings' ? admSettings() : admTeachers();
    $('#main').innerHTML = head + body;
  }

  /* ---------- المعلمون ---------- */
  function admTeachers() {
    var q = PORTAL.key(state.adm.q);
    var list = D().teachers.filter(function (t) { return !q || PORTAL.key(t.name + ' ' + t.classes.join(' ')).indexOf(q) >= 0; }).sort(function (a, b) { return sortAr(a.name, b.name); });
    return '<div class="card"><div class="toolbar"><input class="inp" data-bind="adm.q" data-re="view" placeholder="بحث عن معلم أو صف…" value="' + esc(state.adm.q) + '">' +
      '<button class="btn ghost" data-act="togglePins">' + ic('eye') + (state.adm.showPins ? 'إخفاء الأرقام السرية' : 'إظهار الأرقام السرية') + '</button>' +
      '<button class="btn ghost" data-act="printPins">' + ic('print') + 'طباعة بطاقات الدخول</button>' +
      '<button class="btn primary" data-act="editTeacher">' + ic('plus') + 'إضافة معلم</button></div>' +
      '<div class="table-wrap"><table class="tbl resp"><thead><tr><th>اسم المعلم</th><th>الصفوف التي يدرّسها</th><th>الرقم السري</th><th>عدد الطلاب</th><th></th></tr></thead><tbody>' +
      (list.length ? list.map(function (t) {
        var n = D().students.filter(function (s) { return t.classes.indexOf(s['class']) >= 0; }).length;
        return '<tr><td class="main">' + esc(t.name) + '</td><td data-l="الصفوف">' + (t.classes.length ? '<div class="chips" style="gap:5px;display:inline-flex">' + t.classes.map(function (c) { return '<span class="tag">' + esc(c) + '</span>'; }).join('') + '</div>' : '<span class="badge lv-متوسطة">غير مرتبط بصفوف</span>') + '</td>' +
          '<td data-l="الرقم السري"><span class="pin">' + (state.adm.showPins ? esc(t.pin) : '••••') + '</span></td><td data-l="الطلاب">' + n + '</td>' +
          '<td class="act"><button class="icon-btn" data-act="editTeacher" data-id="' + esc(t.id) + '" title="تعديل">' + ic('edit') + '</button><button class="icon-btn del" data-act="delTeacher" data-id="' + esc(t.id) + '" title="حذف">' + ic('trash') + '</button></td></tr>';
      }).join('') : '<tr><td colspan="5"><div class="empty">' + ic('users') + '<div>لا يوجد معلمون بعد. أضفهم يدويًا أو من تبويب «استيراد البيانات».</div></div></td></tr>') +
      '</tbody></table></div></div>';
  }
  function editTeacher(id) {
    var t = id ? byId(D().teachers, id) : { name: '', pin: PORTAL.randomDigits(4), classes: [], phone: '' };
    var groups = {};
    D().classes.forEach(function (c) { var g = (c.match(/^\d+/) || ['أخرى'])[0]; (groups[g] = groups[g] || []).push(c); });
    var checks = Object.keys(groups).map(function (g) {
      return '<div class="lbl" style="margin:8px 0 6px">' + (g === 'أخرى' ? 'صفوف أخرى' : 'الصف ' + esc(g)) + '</div><div class="checks">' + groups[g].map(function (c) {
        var on = t.classes.indexOf(c) >= 0;
        return '<label class="check ' + (on ? 'on' : '') + '"><input type="checkbox" name="tcls" value="' + esc(c) + '"' + (on ? ' checked' : '') + '>' + esc(c) + '</label>';
      }).join('') + '</div>';
    }).join('');
    openModal(id ? 'تعديل بيانات المعلم' : 'إضافة معلم جديد',
      '<div class="field"><label>اسم المعلم</label><input class="inp" id="mTName" value="' + esc(t.name) + '"></div>' +
      '<div class="row c2"><div class="field"><label>الرقم السري للدخول</label><div style="display:flex;gap:6px"><input class="inp" id="mTPin" inputmode="numeric" value="' + esc(t.pin) + '" dir="ltr" style="letter-spacing:3px"><button class="btn ghost" type="button" data-act="genPin" title="توليد رقم">' + ic('refresh') + '</button></div></div>' +
      '<div class="field"><label>الهاتف (اختياري)</label><input class="inp" id="mTPhone" inputmode="tel" value="' + esc(t.phone || '') + '" dir="ltr"></div></div>' +
      '<div class="field" style="margin:0"><label>الصفوف التي يدرّسها</label>' + (checks || '<p class="help">لا توجد صفوف بعد. أضف الصفوف أولًا من تبويب «الصفوف» أو باستيراد الطلاب.</p>') +
      '<div style="margin-top:10px"><input class="inp" id="mTExtra" placeholder="صفوف إضافية غير موجودة (مثال: 7/4، 6/5)"></div></div>',
      'حفظ', function () {
        var classes = $$('input[name=tcls]:checked').map(function (x) { return x.value; }).concat(PORTAL.splitList($('#mTExtra').value));
        return adminCall('saveTeacher', { id: id || '', name: $('#mTName').value, pin: $('#mTPin').value, phone: $('#mTPhone').value, classes: classes }, 'تم حفظ بيانات المعلم');
      });
  }
  function printPins() {
    var list = D().teachers.slice().sort(function (a, b) { return sortAr(a.name, b.name); });
    if (!list.length) return toast('لا يوجد معلمون', 'err');
    var url = location.href.split('#')[0].split('?')[0];
    printHTML('بطاقات دخول المعلمين', '<p>رابط البوابة: <b dir="ltr">' + esc(url) + '</b></p><div class="pcards">' + list.map(function (t) {
      return '<div class="pcard"><b>' + esc(t.name) + '</b><br>الرقم السري: <b style="font-size:16px;letter-spacing:3px">' + esc(t.pin) + '</b><br><small>الصفوف: ' + esc(t.classes.join('، ')) + '</small></div>';
    }).join('') + '</div>');
  }

  /* ---------- الطلاب ---------- */
  function admStudents() {
    var a = state.adm, q = PORTAL.key(a.q);
    var vc = {}; D().violations.forEach(function (v) { vc[v.studentId] = (vc[v.studentId] || 0) + 1; });
    var list = D().students.filter(function (s) { return (!a.cls || s['class'] === a.cls) && (!q || PORTAL.key(s.name).indexOf(q) >= 0); })
      .sort(function (x, y) { return PORTAL.classSort(x['class'], y['class']) || sortAr(x.name, y.name); });
    var shown = list.slice(0, 300);
    return '<div class="card"><div class="toolbar"><select class="inp" data-bind="adm.cls" data-re="view">' + opt('', 'كل الصفوف', a.cls) + D().classes.map(function (c) { return opt(c, 'الصف ' + c, a.cls); }).join('') + '</select>' +
      '<input class="inp" data-bind="adm.q" data-re="view" placeholder="بحث باسم الطالب…" value="' + esc(a.q) + '">' +
      (a.cls ? '<button class="btn danger" data-act="delClassStudents">' + ic('trash') + 'حذف طلاب ' + esc(a.cls) + '</button>' : '') +
      '<button class="btn primary" data-act="editStudent">' + ic('plus') + 'إضافة طالب</button></div>' +
      '<div class="table-wrap"><table class="tbl resp"><thead><tr><th>اسم الطالب</th><th>الصف</th><th>ولي الأمر</th><th>الهاتف</th><th>المخالفات</th><th></th></tr></thead><tbody>' +
      (shown.length ? shown.map(function (s) {
        return '<tr><td class="main"><a href="#" data-act="openStudent" data-id="' + esc(s.id) + '" style="color:inherit;text-decoration:none">' + esc(s.name) + '</a></td><td data-l="الصف"><span class="tag">' + esc(s['class']) + '</span></td><td data-l="ولي الأمر">' + esc(s.guardian || '—') + '</td><td data-l="الهاتف" dir="ltr" style="text-align:right">' + esc(s.phone || '—') + '</td>' +
          '<td data-l="المخالفات">' + (vc[s.id] ? '<span class="badge lv-متوسطة">' + vc[s.id] + '</span>' : '0') + '</td>' +
          '<td class="act"><button class="icon-btn" data-act="editStudent" data-id="' + esc(s.id) + '">' + ic('edit') + '</button><button class="icon-btn del" data-act="delStudent" data-id="' + esc(s.id) + '">' + ic('trash') + '</button></td></tr>';
      }).join('') : '<tr><td colspan="6"><div class="empty">' + ic('user') + '<div>لا يوجد طلاب. استوردهم من ملف Excel في تبويب «استيراد البيانات».</div></div></td></tr>') +
      '</tbody></table></div><div class="list-foot"><span>' + list.length + ' طالبًا' + (list.length > shown.length ? ' (يُعرض أول 300 — استخدم البحث أو اختر صفًا)' : '') + '</span><span></span></div></div>';
  }
  function editStudent(id) {
    var s = id ? byId(D().students, id) : { name: '', 'class': state.adm.cls || '', guardian: '', phone: '' };
    openModal(id ? 'تعديل بيانات الطالب' : 'إضافة طالب',
      '<div class="field"><label>اسم الطالب</label><input class="inp" id="mSName" value="' + esc(s.name) + '"></div>' +
      '<div class="field"><label>الصف</label><input class="inp" id="mSClass" list="clsList" value="' + esc(s['class']) + '" placeholder="مثال: 7/1"><datalist id="clsList">' + D().classes.map(function (c) { return '<option value="' + esc(c) + '">'; }).join('') + '</datalist></div>' +
      '<div class="row c2"><div class="field"><label>اسم ولي الأمر (اختياري)</label><input class="inp" id="mSG" value="' + esc(s.guardian || '') + '"></div>' +
      '<div class="field"><label>هاتف ولي الأمر (اختياري)</label><input class="inp" id="mSP" inputmode="tel" dir="ltr" value="' + esc(s.phone || '') + '"></div></div>',
      'حفظ', function () { return adminCall('saveStudent', { id: id || '', name: $('#mSName').value, 'class': $('#mSClass').value, guardian: $('#mSG').value, phone: $('#mSP').value }, 'تم حفظ بيانات الطالب'); });
  }

  /* ---------- الصفوف ---------- */
  function admClasses() {
    var d = D();
    return '<div class="card"><div class="toolbar"><span style="flex:1;color:var(--muted)">تُنشأ الصفوف تلقائيًا عند استيراد الطلاب، ويمكنك إضافتها أو إعادة تسميتها هنا.</span><button class="btn primary" data-act="editClass">' + ic('plus') + 'إضافة صف</button></div>' +
      (d.classes.length ? '<div class="class-grid">' + d.classes.map(function (c) {
        var ns = d.students.filter(function (s) { return s['class'] === c; }).length;
        var nt = d.teachers.filter(function (t) { return t.classes.indexOf(c) >= 0; }).length;
        var nv = d.violations.filter(function (v) { return v['class'] === c; }).length;
        return '<div class="class-card"><h4>' + esc(c) + '</h4><p>' + ns + ' طالبًا · ' + nt + ' معلمين · ' + nv + ' مخالفة</p><div class="acts">' +
          '<button class="btn ghost sm" data-act="viewClass" data-v="' + esc(c) + '">' + ic('users') + 'الطلاب</button>' +
          '<button class="icon-btn" data-act="editClass" data-v="' + esc(c) + '" title="إعادة تسمية">' + ic('edit') + '</button>' +
          '<button class="icon-btn del" data-act="delClass" data-v="' + esc(c) + '" title="حذف">' + ic('trash') + '</button></div></div>';
      }).join('') + '</div>' : '<div class="empty">' + ic('grid') + '<div>لا توجد صفوف بعد</div></div>') + '</div>';
  }
  function editClass(old) {
    openModal(old ? 'إعادة تسمية الصف ' + old : 'إضافة صف',
      '<div class="field"><label>اسم الصف</label><input class="inp" id="mCName" value="' + esc(old || '') + '" placeholder="مثال: 7/1"></div>' +
      (old ? '<p class="help">سيتم تحديث الاسم تلقائيًا لدى الطلاب والمعلمين والمخالفات المسجلة.</p>' : ''),
      'حفظ', function () { return adminCall('saveClass', { oldName: old || '', name: $('#mCName').value }, 'تم حفظ الصف'); });
  }

  /* ---------- أنواع المخالفات ---------- */
  function admTypes() {
    var d = D(), levels = d.levels || PORTAL.LEVELS;
    var vc = {}; d.violations.forEach(function (v) { vc[v.typeId] = (vc[v.typeId] || 0) + 1; });
    var list = d.types.slice().sort(function (a, b) { return levels.indexOf(a.level) - levels.indexOf(b.level) || sortAr(a.name, b.name); });
    return '<div class="card"><div class="toolbar"><span style="flex:1;color:var(--muted)">هذه القائمة تظهر للمعلم عند تسجيل المخالفة، مرتبة حسب الدرجة.</span><button class="btn primary" data-act="editType">' + ic('plus') + 'إضافة مخالفة</button></div>' +
      '<div class="table-wrap"><table class="tbl resp"><thead><tr><th>المخالفة</th><th>الدرجة</th><th>النقاط</th><th>مرات التسجيل</th><th></th></tr></thead><tbody>' +
      list.map(function (t) {
        return '<tr><td class="main">' + esc(t.name) + '</td><td>' + lvBadge(t.level) + '</td><td data-l="النقاط">' + esc(t.points) + '</td><td data-l="مرات التسجيل">' + (vc[t.id] || 0) + '</td>' +
          '<td class="act"><button class="icon-btn" data-act="editType" data-id="' + esc(t.id) + '">' + ic('edit') + '</button><button class="icon-btn del" data-act="delType" data-id="' + esc(t.id) + '">' + ic('trash') + '</button></td></tr>';
      }).join('') + '</tbody></table></div></div>';
  }
  function editType(id) {
    var t = id ? byId(D().types, id) : { name: '', level: 'بسيطة', points: '1' };
    openModal(id ? 'تعديل المخالفة' : 'إضافة نوع مخالفة',
      '<div class="field"><label>وصف المخالفة</label><input class="inp" id="mYName" value="' + esc(t.name) + '"></div>' +
      '<div class="row c2"><div class="field"><label>الدرجة</label><select class="inp" id="mYLevel">' + (D().levels || PORTAL.LEVELS).map(function (l) { return opt(l, l, t.level); }).join('') + '</select></div>' +
      '<div class="field"><label>النقاط</label><input class="inp" id="mYPts" inputmode="numeric" value="' + esc(t.points) + '"></div></div>',
      'حفظ', function () { return adminCall('saveType', { id: id || '', name: $('#mYName').value, level: $('#mYLevel').value, points: $('#mYPts').value }, 'تم حفظ نوع المخالفة'); });
  }

  /* ---------- الاستيراد ---------- */
  var KIND = { teachers: 'المعلمون', students: 'الطلاب', classSheet: 'طلاب صف', types: 'أنواع المخالفات', classes: 'الصفوف', links: 'ربط المعلمين بالصفوف' };
  function admImport() {
    var im = state.imp, p = im.parsed;
    var report = p ? '<div class="report">' + p.report.map(function (r) {
      return '<div><span>' + ic('file') + ' ورقة «' + esc(r.sheet) + '»</span><b>' + (r.kind ? esc(KIND[r.kind]) + ': ' + r.count + (r.missingClass ? ' <span class="badge lv-جسيمة">' + r.missingClass + ' بدون صف</span>' : '') + (r.examples ? ' <span class="badge lv-">تجاهل ' + r.examples + ' صفوف أمثلة</span>' : '') : '<span style="color:var(--muted)">لم يُتعرّف عليها — ستُتجاهل</span>') + '</b></div>';
    }).join('') +
      '<div style="background:#f6f9f8"><b>الإجمالي</b><b>' + p.teachers.length + ' معلم · ' + p.students.length + ' طالب · ' + p.types.length + ' مخالفة</b></div></div>' : '';
    return '<div class="split"><div class="card card-pad">' +
      '<h3>' + ic('upload') + 'استيراد المعلمين والطلاب والمخالفات</h3>' +
      '<label class="drop" id="drop"><input type="file" id="impFile" accept=".xlsx,.xls,.csv" hidden>' + ic('file') + '<b>' + (im.fileName ? esc(im.fileName) : 'اختر ملف Excel أو اسحبه إلى هنا') + '</b><span>xlsx · xls · csv</span></label>' +
      (isFB() || state.demo ? '<p class="help" style="margin-top:14px">🔁 <b>لنقل بياناتك من Google Sheets القديم:</b> افتح الجدول القديم ثم <b>ملف ← تنزيل ← Microsoft Excel</b>، واختر الملف الناتج هنا. يُنقل المعلمون (بأرقامهم السرية) والطلاب وأنواع المخالفات <b>والمخالفات المسجلة</b>.</p>'
        : '<div class="or">أو من Google Sheets</div>' +
      '<div class="field"><input class="inp" data-bind="imp.url" dir="ltr" placeholder="https://docs.google.com/spreadsheets/d/…" value="' + esc(im.url) + '"></div>') +
      '<div class="lbl" style="margin:16px 0 8px">طريقة الاستيراد</div>' +
      '<div class="radio-cards">' +
      '<label class="radio-card ' + (im.mode === 'merge' ? 'on' : '') + '"><input type="radio" name="impMode" value="merge"' + (im.mode === 'merge' ? ' checked' : '') + '><div><b>دمج مع الموجود</b><span>يضيف الجديد ويحدّث الموجود دون حذف شيء</span></div></label>' +
      '<label class="radio-card ' + (im.mode === 'replace' ? 'on' : '') + '"><input type="radio" name="impMode" value="replace"' + (im.mode === 'replace' ? ' checked' : '') + '><div><b>استبدال الكل</b><span>يحذف القوائم الحالية ويضع بيانات الملف (المخالفات المسجلة لا تُحذف)</span></div></label>' +
      '</div>' + report +
      '<div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap"><button class="btn primary lg" data-act="runImport">' + ic('upload') + 'بدء الاستيراد</button>' +
      (p || im.url ? '<button class="btn ghost lg" data-act="clearImport">إلغاء</button>' : '') + '</div>' +
      '</div>' +
      '<div class="card card-pad"><h3>' + ic('book') + 'كيف أجهّز الملف؟</h3>' +
      '<a class="btn gold block" href="template.xlsx" download>' + ic('download') + 'تنزيل نموذج الاستيراد الجاهز</a>' +
      '<div class="help" style="margin-top:14px">الملف يحتوي أوراقًا (تبويبات) بالأسماء التالية، ويكفي وجود ما تحتاجه منها فقط:<ul>' +
      '<li><b>المعلمون</b>: اسم المعلم · الرقم السري (اختياري، يُولَّد تلقائيًا) · الصفوف التي يدرسها مفصولة بفاصلة مثل <b>7/1، 7/2</b></li>' +
      '<li><b>الطلاب</b>: اسم الطالب · الصف · (ولي الأمر والهاتف اختياريان)</li>' +
      '<li><b>أنواع المخالفات</b>: المخالفة · الدرجة (بسيطة/متوسطة/جسيمة) · النقاط</li>' +
      '<li>يمكن أيضًا وضع طلاب كل صف في ورقة مستقلة اسمها اسم الصف (مثل 7-1)</li>' +
      '<li>ورقة <b>ربط</b> اختيارية: عمود للمعلم وعمود للصف، صف واحد لكل ربط</li></ul></div>' +
      '<p class="help" style="margin-top:10px">⚠️ في Excel اكتب الصف كنص (مثل 7/1) — النموذج مضبوط على ذلك مسبقًا حتى لا يتحول الصف إلى تاريخ.</p>' +
      '<p class="help">🔗 للاستيراد من Google Sheets: يجب أن يكون الملف مملوكًا لحساب Google الذي أنشأ البوابة أو مشاركًا معه.</p>' +
      '</div></div>';
  }
  function readImportFile(file) {
    if (!file) return;
    state.imp.fileName = file.name;
    loadScript(XLSX_URL).then(function () {
      var isCsv = /\.csv$/i.test(file.name);
      return (isCsv ? file.text() : file.arrayBuffer()).then(function (buf) {
        var wb = isCsv ? XLSX.read(buf, { type: 'string' }) : XLSX.read(buf, { type: 'array', cellDates: true });
        var sheets = {};
        wb.SheetNames.forEach(function (n) {
          var rows = XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: '' });
          sheets[isCsv ? file.name.replace(/\.csv$/i, '') : n] = rows.map(function (r) { return r.map(cellText); });
        });
        state.imp.sheets = sheets;
        state.imp.parsed = PORTAL.parseImport(sheets);
        state.imp.url = '';
        renderAdmin();
        if (!state.imp.parsed.teachers.length && !state.imp.parsed.students.length && !state.imp.parsed.types.length && !state.imp.parsed.links.length) toast('لم أتعرف على بيانات في الملف — راجع أسماء الأوراق والأعمدة أو استخدم النموذج', 'err');
      });
    }).catch(function (e) { toast('تعذّرت قراءة الملف: ' + e.message, 'err'); });
  }
  /** خلايا التاريخ: Excel قد يحوّل «7/1» إلى تاريخ، فنعيدها صفًا */
  function cellText(c) {
    if (c instanceof Date) {
      c = new Date(c.getTime() + 12 * 3600 * 1000); // تصحيح فرق التوقيت
      var m = c.getMonth() + 1, d = c.getDate();
      if (m >= 5 && d < 5) return m + '/' + d;
      if (d >= 5 && m < 5) return d + '/' + m;
      return m + '/' + d;
    }
    return c == null ? '' : String(c);
  }
  function runImport(btn) {
    var im = state.imp;
    var urlIn = $('[data-bind="imp.url"]'); if (urlIn) im.url = urlIn.value.trim();
    if (!im.sheets && !im.url) return toast('اختر ملف Excel أو الصق رابط Google Sheets أولًا', 'err');
    var go = function () {
      busy(btn, true);
      var p = !im.sheets ? call('importFromUrl', { url: im.url, mode: im.mode }) : call('importData', { sheets: im.sheets, mode: im.mode });
      return p.then(function (r) {
        var s = r.summary;
        state.imp = { sheets: null, fileName: '', parsed: null, mode: 'merge', url: '' };
        return sync({ force: true }).then(function () {
          openModal('تم الاستيراد بنجاح ✓', '<div class="report" style="margin:0">' +
            '<div><span>المعلمون</span><b>' + s.teachers.added + ' جديد · ' + s.teachers.updated + ' محدَّث</b></div>' +
            '<div><span>الطلاب</span><b>' + s.students.added + ' جديد · ' + s.students.updated + ' محدَّث</b></div>' +
            '<div><span>أنواع المخالفات</span><b>' + s.types.added + ' جديد · ' + s.types.updated + ' محدَّث</b></div>' +
            (s.violations ? '<div><span>المخالفات المنقولة</span><b>' + s.violations.added + '</b></div>' : '') +
            '<div><span>عدد الصفوف الآن</span><b>' + s.classes + '</b></div></div>' +
            (s.teachers.added ? '<p class="help" style="margin-top:12px">💡 المعلمون الذين لم يُكتب لهم رقم سري حصلوا على رقم تلقائي. اطبع «بطاقات الدخول» من تبويب المعلمين لتوزيعها.</p>' : ''));
        });
      }).catch(function (e) { toast(e.message, 'err'); }).then(function () { busy(btn, false); });
    };
    if (im.mode === 'replace') {
      confirmBox('تأكيد الاستبدال', 'سيتم <b>حذف</b> قوائم المعلمين/الطلاب/أنواع المخالفات الحالية الموجودة في الملف واستبدالها. المخالفات المسجلة سابقًا تبقى محفوظة. هل تريد المتابعة؟', 'نعم، استبدل').then(function (ok) { if (ok) go(); });
    } else go();
  }

  /* ---------- الإعدادات ---------- */
  function admSettings() {
    var s = D().settings || {};
    return '<div class="split"><div class="card card-pad"><h3>' + ic('gear') + 'إعدادات البوابة</h3>' +
      '<div class="field"><label>اسم المدرسة</label><input class="inp" id="setSchool" value="' + esc(s.schoolName || schoolName()) + '"></div>' +
      (isFB() ? '' : '<div class="field"><label>بريد إشعارات المخالفات (اختياري)</label><input class="inp" id="setEmail" type="email" dir="ltr" value="' + esc(s.notifyEmail || '') + '" placeholder="name@example.com"><span class="help" style="padding:6px 10px">يصل بريد عند تسجيل كل مخالفة جديدة. اتركه فارغًا لإيقاف الإشعارات.</span></div>') +
      '<div class="field"><label>كلمة مرور جديدة لمدير النظام</label><input class="inp" id="setPass" type="password" placeholder="اتركه فارغًا لعدم التغيير"></div>' +
      '<button class="btn primary" data-act="saveSettings">' + ic('check') + 'حفظ الإعدادات</button></div>' +
      '<div class="card card-pad"><h3>' + ic('cloud') + 'الاتصال والمزامنة</h3>' +
      '<div class="report" style="margin:0"><div><span>الحالة</span><b>' + (state.demo ? 'نسخة تجريبية (بيانات محلية)' : !state.online ? 'غير متصل' : isFB() ? 'متصل بـ Firebase' : 'متصل بـ Google Sheets') + '</b></div>' +
      '<div><span>آخر مزامنة</span><b>' + (state.lastSync ? pad(state.lastSync.getHours()) + ':' + pad(state.lastSync.getMinutes()) : '—') + '</b></div>' +
      '<div><span>المزامنة التلقائية</span><b>' + (isFB() ? 'لحظية' : 'كل ' + Math.round(POLL_MS / 1000) + ' ثانية') + '</b></div>' +
      '<div><span>الإصدار</span><b>' + PORTAL.VERSION + '</b></div></div>' +
      (!state.demo ? '<p class="help" style="margin-top:12px;word-break:break-all">' + (isFB() ? 'قاعدة البيانات: <span dir="ltr">' + esc(FBCFG.databaseURL) + '</span>' : 'رابط الخادم: <span dir="ltr">' + esc(state.apiUrl) + '</span>') + '</p>' : '') +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn ghost" data-act="syncNow">' + ic('refresh') + 'مزامنة الآن</button>' +
      (state.demo ? '<button class="btn danger" data-act="resetDemo">' + ic('refresh') + 'إعادة ضبط البيانات التجريبية</button>' : '') + '</div>' +
      (isFB() ? '<p class="help" style="margin-top:14px">📁 البيانات محفوظة في Firebase. لعمل نسخة احتياطية: «سجل المخالفات ← كل الفترات ← تصدير Excel»، أو من Firebase: Realtime Database ← ⋮ ← Export JSON.</p>'
        : '<p class="help" style="margin-top:14px">📁 جميع البيانات محفوظة في جدول Google Sheets الخاص بك ويمكنك فتحه في أي وقت لعمل نسخة احتياطية (ملف ← إنشاء نسخة).</p>') +
      '</div></div>';
  }

  /* ---------- طلبات الإدارة ---------- */
  function adminCall(action, data, okMsg) {
    var btn = $('[data-act=modalSave]'); busy(btn, true);
    return call(action, data).then(function () {
      closeModal(); toast(okMsg || 'تم الحفظ');
      return sync({ force: true });
    }).catch(function (e) { busy(btn, false); toast(e.message, 'err'); });
  }
  function adminDelete(action, data, title, msg) {
    return confirmBox(title, msg, 'حذف').then(function (ok) {
      if (!ok) return;
      return call(action, data).then(function () { toast('تم الحذف'); return sync({ force: true }); }).catch(function (e) { toast(e.message, 'err'); });
    });
  }

  /* ===================================================================
   *  الأحداث
   * =================================================================== */
  function setPath(path, val) { var p = path.split('.'), o = state; for (var i = 0; i < p.length - 1; i++) o = o[p[i]]; o[p[p.length - 1]] = val; }
  function onBind(e) {
    var el = e.target; var path = el.getAttribute && el.getAttribute('data-bind'); if (!path) return;
    setPath(path, el.value);
    var re = el.getAttribute('data-re');
    if (e.type === 'input' && el.tagName === 'SELECT') return;
    if (e.type === 'input' && re !== 'results' && re !== 'view') return;
    if (e.type === 'change' && el.tagName !== 'SELECT' && el.type !== 'date') return;
    if (!re) return;
    if (path === 'form.teacherId') { state.form.cls = ''; state.form.studentId = ''; }
    if (path === 'form.cls') state.form.studentId = '';
    if (path === 'form.studentId') state.pr = { range: 'all', from: '', to: '' };
    if (path.indexOf('f.') === 0) state.f.limit = 100;
    if (re === 'results') return renderResults();
    if (re === 'side') return renderSide();
    if (re === 'view') {
      var pos = el.selectionStart; var bindPath = path; renderView();
      var n = $('[data-bind="' + bindPath + '"]'); if (n && n.tagName === 'INPUT' && el.type !== 'date') { n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) {} }
      return;
    }
    renderView();
  }
  document.addEventListener('input', onBind);
  document.addEventListener('change', function (e) {
    onBind(e);
    var t = e.target;
    if (t.id === 'impFile') readImportFile(t.files[0]);
    if (t.name === 'impMode') { state.imp.mode = t.value; renderAdmin(); }
    if (t.name === 'tcls') t.closest('.check').classList.toggle('on', t.checked);
  });
  document.addEventListener('submit', function (e) { if (e.target.id === 'loginForm') doLogin(e); if (e.target.id === 'firstRunForm') doFirstRun(e); });
  document.addEventListener('dragover', function (e) { var d = e.target.closest && e.target.closest('#drop'); if (d) { e.preventDefault(); d.classList.add('over'); } });
  document.addEventListener('dragleave', function (e) { var d = e.target.closest && e.target.closest('#drop'); if (d) d.classList.remove('over'); });
  document.addEventListener('drop', function (e) { var d = e.target.closest && e.target.closest('#drop'); if (d) { e.preventDefault(); d.classList.remove('over'); readImportFile(e.dataTransfer.files[0]); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  var ACT = {
    closeModal: closeModal,
    modalSave: function () { if (modalSave) modalSave(); },
    saveApi: function () {
      var u = $('#apiUrl').value.trim();
      if (!/^https:\/\/script\.google(usercontent)?\.com\//.test(u)) return toast('الرابط غير صحيح. يجب أن يبدأ بـ https://script.google.com/macros/s/ وينتهي بـ /exec', 'err');
      state.apiUrl = u; state.demo = false; LS.set('apiUrl', u); LS.set('demo', false);
      api('ping', {}, true).then(function (r) { if (!r.ok) throw new Error(r.error); toast('تم الربط بنجاح ✓'); renderLogin(); }).catch(function (e) { toast(e.message, 'err'); });
    },
    startDemo: function () { state.demo = true; LS.set('demo', true); loginRole = 'admin'; renderLogin(); },
    exitDemo: function () { state.demo = false; LS.set('demo', false); state.session = null; LS.del('session'); state.data = null; boot(); },
    reload: function () { location.reload(); },
    resetApi: function () { state.apiUrl = ''; LS.del('apiUrl'); renderSetup(); },
    role: function (el) { loginRole = el.dataset.v; renderLogin(); },
    logout: function () { confirmBox('تسجيل الخروج', 'هل تريد تسجيل الخروج من البوابة على هذا الجهاز؟', 'خروج').then(function (ok) { if (ok) logout(); }); },
    go: function (el) { state.view = el.dataset.v; LS.set('view', state.view); renderView(); window.scrollTo(0, 0); },
    syncNow: function () { sync({ force: true, loud: true }).then(function () { if (state.online) toast('تمت المزامنة'); }); },
    saveViolation: function (el) { saveViolation(el); },
    delViolation: function (el) {
      var v = byId(allViolations(), el.dataset.id); if (!v) return;
      confirmBox('حذف المخالفة', 'حذف مخالفة «' + esc(v.typeName) + '» للطالب <b>' + esc(v.studentName) + '</b> بتاريخ ' + esc(fshort(v.date)) + '؟', 'حذف').then(function (ok) {
        if (!ok) return;
        call('deleteViolation', { id: v.id }).then(function () {
          state.data.violations = state.data.violations.filter(function (x) { return x.id !== v.id; }); renderView(); toast('تم حذف المخالفة'); sync();
        }).catch(function (e) { toast(e.message, 'err'); });
      });
    },
    toSide: function () { var el = $('#side'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    prRange: function (el) { state.pr.range = el.dataset.v; if (el.dataset.v === 'custom' && !state.pr.from) { state.pr.from = monthStart(); state.pr.to = today(); } renderSide(); },
    printStudent: function (el) {
      var st = byId(D().students, el.dataset.id); var b = rangeBounds(state.pr.range, state.pr.from, state.pr.to);
      var list = allViolations().filter(function (v) { return v.studentId === st.id && v.date >= b[0] && v.date <= b[1]; }).sort(vSort);
      printHTML('سجل مخالفات الطالب: ' + st.name, '<p>الصف: <b>' + esc(st['class']) + '</b> — عدد المخالفات: <b>' + list.length + '</b>' + (state.pr.range !== 'all' ? ' — الفترة: ' + esc(fshort(b[0])) + ' إلى ' + esc(fshort(b[1])) : '') + '</p>' + violationsTable(list, false) +
        '<p style="margin-top:30px">توقيع ولي الأمر: ..................................  &nbsp;&nbsp;&nbsp; توقيع الأخصائي الاجتماعي: ..................................</p>');
    },
    openStudent: function (el) {
      var st = byId(D().students, el.dataset.id); if (!st) return toast('الطالب لم يعد موجودًا في القوائم', 'err');
      var tid = isAdmin() ? (state.form.teacherId || 'admin') : state.session.auth.teacherId;
      if (isAdmin() && tid !== 'admin' && classesFor(tid).indexOf(st['class']) < 0) tid = 'admin';
      state.form.teacherId = tid; state.form.cls = st['class']; state.form.studentId = st.id; state.pr = { range: 'all', from: '', to: '' };
      state.view = 'record'; renderView(); window.scrollTo(0, 0);
    },
    logRange: function (el) {
      var r = el.dataset.v, f = state.f; f.range = r; f.limit = 100;
      if (r === 'today') { f.range = 'custom'; f.from = today(); f.to = today(); }
      else if (r === 'custom') { if (!f.from) f.from = monthStart(); if (!f.to) f.to = today(); }
      renderLog();
      if (r === 'today') $$('[data-act=logRange]').forEach(function (b) { b.classList.toggle('on', b.dataset.v === 'today'); });
    },
    clearFilters: function () { state.f = { q: '', cls: '', studentId: '', teacherId: '', typeId: '', level: '', range: 'all', from: '', to: '', sort: 'new', limit: 100 }; renderLog(); },
    more: function () { state.f.limit += 200; renderResults(); },
    exportExcel: exportExcel,
    printLog: function () {
      var list = filtered(); if (!list.length) return toast('لا توجد بيانات للطباعة', 'err');
      var f = state.f, b = rangeBounds(f.range, f.from, f.to);
      printHTML('سجل المخالفات' + (f.cls ? ' — الصف ' + f.cls : ''), '<p>عدد المخالفات: <b>' + list.length + '</b>' + (f.range !== 'all' ? ' — الفترة: ' + esc(fshort(b[0])) + ' إلى ' + esc(fshort(b[1])) : '') + '</p>' + violationsTable(list, true));
    },
    adminTab: function (el) { state.adminTab = el.dataset.v; state.adm.q = ''; renderAdmin(); },
    togglePins: function () { state.adm.showPins = !state.adm.showPins; renderAdmin(); },
    printPins: printPins,
    editTeacher: function (el) { editTeacher(el.dataset.id); },
    genPin: function () { $('#mTPin').value = PORTAL.randomDigits(4); },
    delTeacher: function (el) { var t = byId(D().teachers, el.dataset.id); adminDelete('deleteTeacher', { id: t.id }, 'حذف معلم', 'حذف المعلم <b>' + esc(t.name) + '</b>؟ المخالفات التي سجلها تبقى محفوظة.'); },
    editStudent: function (el) { editStudent(el.dataset.id); },
    delStudent: function (el) { var s = byId(D().students, el.dataset.id); adminDelete('deleteStudent', { id: s.id }, 'حذف طالب', 'حذف الطالب <b>' + esc(s.name) + '</b> من القوائم؟ مخالفاته السابقة تبقى في السجل.'); },
    delClassStudents: function () { var c = state.adm.cls; adminDelete('deleteStudentsOfClass', { name: c }, 'حذف طلاب الصف ' + c, 'حذف <b>جميع طلاب الصف ' + esc(c) + '</b> من القوائم؟ (مفيد قبل إعادة الاستيراد). المخالفات تبقى محفوظة.'); },
    editClass: function (el) { editClass(el.dataset.v); },
    viewClass: function (el) { state.adminTab = 'students'; state.adm.cls = el.dataset.v; state.adm.q = ''; renderAdmin(); },
    delClass: function (el) { var c = el.dataset.v; adminDelete('deleteClass', { name: c }, 'حذف الصف ' + c, 'حذف الصف <b>' + esc(c) + '</b> وإلغاء ربطه بالمعلمين؟'); },
    editType: function (el) { editType(el.dataset.id); },
    delType: function (el) { var t = byId(D().types, el.dataset.id); adminDelete('deleteType', { id: t.id }, 'حذف نوع مخالفة', 'حذف «' + esc(t.name) + '» من القائمة؟ المخالفات المسجلة بها تبقى محفوظة.'); },
    runImport: function (el) { runImport(el); },
    clearImport: function () { state.imp = { sheets: null, fileName: '', parsed: null, mode: 'merge', url: '' }; renderAdmin(); },
    saveSettings: function (el) {
      busy(el, true);
      var pass = $('#setPass').value.trim();
      call('saveSettings', { schoolName: $('#setSchool').value, notifyEmail: $('#setEmail').value, adminPassword: pass }).then(function () {
        if (pass && state.session.auth.role === 'admin') { state.session.auth.password = pass; LS.set('session', state.session); }
        toast('تم حفظ الإعدادات'); return sync({ force: true });
      }).catch(function (e) { toast(e.message, 'err'); }).then(function () { busy(el, false); });
    },
    resetDemo: function () { confirmBox('إعادة ضبط', 'إعادة البيانات التجريبية إلى حالتها الأولى؟', 'إعادة ضبط').then(function (ok) { if (ok) { DemoBackend.reset(); state.pending = []; LS.set('pending', []); sync({ force: true }); toast('تمت إعادة الضبط'); } }); }
  };
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el) return;
    var a = el.getAttribute('data-act'); if (!ACT[a]) return;
    if (el.tagName === 'A' || el.tagName === 'BUTTON') e.preventDefault();
    ACT[a](el, e);
  });

  boot();
})();
