/* ==================== الأساسيات: أيقونات، أدوات، حالة، اتصال ==================== */
var CFG = window.PORTAL_CONFIG || {};
var XLSX_URL = 'vendor/xlsx.full.min.js';
var APP_NAME = 'رصيد';

var IC = {
  home: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
  star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  x: '<path d="M18 6L6 18M6 6l12 12"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>',
  trash: '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  wa: '<path d="M20.5 3.5A11 11 0 0 0 3.2 17.2L2 22l4.9-1.3A11 11 0 0 0 20.5 3.5z"/><path d="M8.5 8.8c.2 2.6 3.3 5.9 6.3 6.6l1.4-1.4-2-1.2-1 .8a5 5 0 0 1-2.6-2.6l.8-1-1.2-2-1.7.8z"/>',
  folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 16v-5M12 16V8M17 16v-9"/>',
  flame: '<path d="M12 22c4 0 7-2.7 7-7 0-4-3-6-4-9-1 2-2 3-4 3 0-2-1-4-2-5-1 4-4 6-4 11 0 4.3 3 7 7 7z"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="M11.5 11.5L22 1M18 5l3 3M15 8l2 2"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  refresh: '<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>',
  ladder: '<path d="M7 2v20M17 2v20M7 6h10M7 11h10M7 16h10"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 0 0 0 20c1 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7H17a5 5 0 0 0 5-5C22 6 17.5 2 12 2z"/>',
  msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  tag: '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><path d="M7 7h.01"/>',
  tv: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.2 8.3-8 9-4.8-.7-8-4.5-8-9V6z"/>',
  more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
  cloud: '<path d="M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
  phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>'
};
function ic(n, c) { return '<svg class="i ' + (c || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || '') + '</svg>'; }
var EMBLEM = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4a12 12 0 1 0 12 12" opacity=".55"/><path d="M16 4a12 12 0 0 1 12 12"/><path d="M11 17l3.5 3.5L21.5 13"/></svg>';

/* ---------- أدوات ---------- */
function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function $(q, r) { return (r || document).querySelector(q); }
function $$(q, r) { return Array.prototype.slice.call((r || document).querySelectorAll(q)); }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function dstr(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function today() { return dstr(new Date()); }
function pdate(s) { var p = String(s || '').split('-'); return new Date(+p[0], (+p[1] || 1) - 1, +p[2] || 1); }
function addDays(s, n) { var d = pdate(s); d.setDate(d.getDate() + n); return dstr(d); }
function weekStart(s) { var d = s ? pdate(s) : new Date(); d.setDate(d.getDate() - d.getDay()); return dstr(d); }
function monthStart() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-01'; }
function termStart() { var d = new Date(), y = d.getFullYear(), m = d.getMonth() + 1; return m >= 8 ? y + '-08-15' : m <= 1 ? (y - 1) + '-08-15' : y + '-02-01'; }
var DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
function fdate(s) { if (!s) return ''; var d = pdate(s); return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
function fshort(s) { if (!s) return ''; var d = pdate(s); return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(); }
function initials(n) { var p = String(n || '').trim().split(/\s+/); return (p[0] || '').charAt(0) + (p.length > 2 ? p[p.length - 1].replace(/^ال/, '').charAt(0) : ''); }
function timeNow() { var d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
function clone(o) { return JSON.parse(JSON.stringify(o)); }
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
function sortAr(a, b) { return String(a).localeCompare(String(b), 'ar'); }
function greet() { var h = new Date().getHours(); return h < 12 ? 'صباح الخير' : 'مساء الخير'; }
var LS = {
  get: function (k, d) { try { var v = localStorage.getItem('rs_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set: function (k, v) { try { localStorage.setItem('rs_' + k, JSON.stringify(v)); } catch (e) {} },
  del: function (k) { try { localStorage.removeItem('rs_' + k); } catch (e) {} }
};
function loadScript(src) {
  return new Promise(function (res, rej) {
    if (window.XLSX) return res();
    var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = function () { rej(new Error('تعذّر تحميل مكتبة Excel')); };
    document.head.appendChild(s);
  });
}
var ACTIONS = ['تنبيه شفهي', 'إنذار كتابي', 'كتابة تعهد', 'التواصل مع ولي الأمر', 'استدعاء ولي الأمر', 'تحويل للأخصائي الاجتماعي', 'تحويل لإدارة المدرسة', 'حرمان من نشاط'];
var PERIODS = ['الطابور الصباحي', 'الحصة 1', 'الحصة 2', 'الحصة 3', 'الحصة 4', 'الحصة 5', 'الحصة 6', 'الحصة 7', 'الحصة 8', 'الفسحة', 'نهاية الدوام'];
var ENTRY_TYPES = ['جلسة إرشادية', 'اتصال بولي الأمر', 'حضور ولي الأمر', 'كتابة تعهد', 'خطة علاجية', 'ملاحظة متابعة'];
var ACCENTS = ['#4338ca', '#0f766e', '#b45309', '#be123c', '#7c3aed', '#0369a1', '#15803d', '#334155'];

/* ---------- الحالة ---------- */
var FBCFG = (CFG.FIREBASE && CFG.FIREBASE.apiKey) ? CFG.FIREBASE : null;
var FB_ERR = '';
var state = {
  demo: LS.get('demo', false),
  session: LS.get('session', null),
  data: null, route: 'home', param: '',
  syncing: false, online: true, lastSync: null,
  pending: LS.get('pending', []),
  theme: LS.get('theme', ''),
  rec: { kind: 'neg', teacherId: '', cls: '', sel: [], q: '', typeId: '', customType: '', date: today(), period: '', action: '', notes: '' },
  pr: { tab: 'log', range: 'all', from: '', to: '', kind: '' },
  f: { q: '', kind: '', cls: '', studentId: '', teacherId: '', typeId: '', level: '', range: 'month', from: '', to: '', sort: 'new', limit: 100 },
  st: { cls: '', q: '', sort: 'name' },
  honor: { range: 'month' },
  cases: { tab: 'alerts', show: 'open' },
  adm: { tab: 'teachers', q: '', cls: '', showPins: false, typeKind: 'neg' },
  imp: { sheets: null, fileName: '', parsed: null, mode: 'merge' },
  dirty: false, installEvt: null
};
if (FBCFG) {
  state.demo = false;
  if (!FBCFG.databaseURL) FB_ERR = 'إعدادات Firebase في config.js ينقصها السطر databaseURL. انسخه من أعلى صفحة Realtime Database وأضفه هكذا:  databaseURL: "https://….firebasedatabase.app",';
  else { try { FBBackend.init(FBCFG); } catch (e) { FB_ERR = 'تعذّر تشغيل Firebase: ' + e.message; } }
}
function isFB() { return !!FBCFG && !state.demo; }

/* ---------- المظهر ---------- */
function applyTheme() {
  var t = state.theme || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', t);
  var b = brand();
  document.documentElement.style.setProperty('--acc', b.accent || '#4338ca');
  var m = $('meta[name=theme-color]'); if (m) m.setAttribute('content', t === 'dark' ? '#101118' : (b.accent || '#4338ca'));
}
function brand() {
  var c = (state.data && state.data.config && state.data.config.brand) || LS.get('brand', null) || {};
  return { logo: c.logo || '', accent: c.accent || '' };
}
function markHTML() { var b = brand(); return '<span class="mark">' + (b.logo ? '<img src="' + esc(b.logo) + '" alt="">' : EMBLEM) + '</span>'; }

/* ---------- الاتصال ---------- */
function netErr(m) { var e = new Error(m); e.net = true; return e; }
function api(action, data, noAuth) {
  var req = { action: action, data: data || {} };
  if (!noAuth && state.session) req.auth = state.session.auth;
  if (state.demo) return sleep(90).then(function () { return DemoBackend.handle(clone(req)); });
  if (isFB()) {
    if (FB_ERR) return Promise.reject(netErr(FB_ERR));
    return FBBackend.request(action, data || {}, noAuth ? null : (state.session && state.session.auth)).catch(function (e) { throw netErr(e.message || 'لا يوجد اتصال'); });
  }
  return Promise.reject(netErr('البوابة غير مربوطة بقاعدة البيانات'));
}
function call(action, data) {
  return api(action, data).then(function (r) {
    if (!r || !r.ok) {
      var e = new Error((r && r.error) || 'حدث خطأ غير متوقع'); e.code = r && r.code;
      if (e.code === 'AUTH' && state.session) logout(e.message);
      throw e;
    }
    return r;
  });
}
function setData(d) {
  state.data = d;
  if (d.config && d.config.brand) LS.set('brand', d.config.brand);
  if (state.session) { state.session.school = d.school; LS.set('cache_' + sessKey(), d); }
}
function sessKey() { var a = state.session.auth; return a.role + '_' + (a.teacherId || '') + (state.demo ? '_demo' : ''); }
function sig(d) { var x = clone(d); delete x.serverTime; return JSON.stringify(x); }

/* طابور الإرسال: يحفظ ما سُجّل دون اتصال ويرسله لاحقًا */
function flushPending() {
  if (!state.pending.length) return Promise.resolve();
  var item = state.pending[0];
  return api(item.action, item.data).then(function (r) {
    state.pending.shift(); LS.set('pending', state.pending);
    if (!r.ok) toast('لم يُحفظ: ' + r.error, 'err');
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
      setData(d); state.lastSync = new Date();
      if (before !== sig(d) || opts.force) { applyTheme(); safeRender(); }
    })
    .catch(function (e) {
      if (e.net) { state.online = false; if (opts.loud) toast(e.message, 'err'); }
      else if (e.code !== 'AUTH') toast(e.message, 'err');
    })
    .then(function () { state.syncing = false; paintSync(); });
}
function safeRender() {
  var a = document.activeElement;
  if ((a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && a.closest('#view')) || $('.mbg') || $('.display')) { state.dirty = true; return; }
  render();
}
document.addEventListener('focusout', function () { setTimeout(function () { if (state.dirty && !$('.mbg')) { state.dirty = false; safeRender(); } }, 350); });
setInterval(function () { if (document.visibilityState === 'visible' && state.session && (state.demo || state.pending.length)) sync(); }, 45000);
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && state.pending.length) sync(); });
window.addEventListener('online', function () { sync(); });
window.addEventListener('offline', function () { state.online = false; paintSync(); });
if (FBCFG && !FB_ERR) {
  FBBackend.onData(function (d) {
    if (!state.session || state.demo) return;
    var before = state.data ? sig(state.data) : '';
    setData(d); state.lastSync = new Date(); state.online = true;
    if (before !== sig(d)) { applyTheme(); safeRender(); }
    paintSync();
  });
  FBBackend.onAuthLost(function (m) { if (state.session && !state.demo) logout(m); });
  FBBackend.onConnection(function (c) { var was = state.online; state.online = c; paintSync(); if (c && !was && state.pending.length) sync(); });
}
function paintSync() {
  var el = $('#sync'); if (!el) return;
  var dot = state.syncing ? 'busy' : (state.online ? '' : 'off');
  var txt = state.syncing ? 'جارٍ المزامنة…' : !state.online ? 'غير متصل' : state.demo ? 'نسخة تجريبية' : 'متصل · لحظي';
  if (state.pending.length) txt += ' · ' + state.pending.length + ' بانتظار الإرسال';
  el.innerHTML = '<span class="dot ' + dot + '"></span><span class="txt">' + txt + '</span>';
}

/* ---------- رسائل ونوافذ ---------- */
function toast(msg, type) {
  var box = $('#toasts'); if (!box) { box = document.createElement('div'); box.id = 'toasts'; box.className = 'toasts'; document.body.appendChild(box); }
  var t = document.createElement('div'); t.className = 'toast ' + (type || 'ok');
  t.innerHTML = ic(type === 'err' ? 'alert' : 'check') + '<span>' + esc(msg) + '</span>';
  box.appendChild(t);
  setTimeout(function () { t.style.transition = 'opacity .3s'; t.style.opacity = '0'; setTimeout(function () { t.remove(); }, 300); }, type === 'err' ? 5500 : 2800);
}
var modalSave = null;
function openModal(title, body, saveLabel, onSave, o) {
  closeModal(true); o = o || {};
  var bg = document.createElement('div'); bg.className = 'mbg';
  bg.innerHTML = '<div class="modal' + (o.wide ? ' wide' : '') + '" role="dialog" aria-modal="true"><div class="mh"><h3>' + esc(title) + '</h3><button class="ib" data-act="closeModal" aria-label="إغلاق">' + ic('x') + '</button></div>' +
    '<div class="mb">' + body + '</div>' +
    (o.noFoot ? '' : '<div class="mf">' + (onSave ? '<button class="btn ' + (o.cls || 'pri') + '" data-act="modalSave">' + (o.icon ? ic(o.icon) : '') + esc(saveLabel || 'حفظ') + '</button>' : '') + (o.extra || '') +
    '<button class="btn gh" data-act="closeModal">' + (onSave ? 'إلغاء' : 'إغلاق') + '</button></div>') + '</div>';
  bg.addEventListener('mousedown', function (e) { if (e.target === bg) closeModal(); });
  document.body.appendChild(bg); modalSave = onSave;
  var f = bg.querySelector('.mb input:not([type=checkbox]):not([type=radio]):not([type=file]),.mb textarea'); if (f && innerWidth > 980 && !o.noFocus) f.focus();
  return bg;
}
function closeModal(silent) { var m = $('.mbg'); if (m) m.remove(); modalSave = null; if (!silent && state.dirty) { state.dirty = false; safeRender(); } }
function confirmBox(title, msg, label, cls) {
  return new Promise(function (res) {
    openModal(title, '<p style="margin:0">' + msg + '</p>', label || 'تأكيد', function () { closeModal(); res(true); return Promise.resolve(); }, { cls: cls || 'neg', icon: cls ? '' : 'trash' });
    $('.mbg').addEventListener('click', function (e) { if (e.target.closest('[data-act=closeModal]')) res(false); });
  });
}
function busy(btn, on) {
  if (!btn) return;
  if (on) { btn.dataset.h = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="spin"></span>' + esc(btn.textContent); }
  else { btn.disabled = false; if (btn.dataset.h) btn.innerHTML = btn.dataset.h; }
}

/* ---------- مساعدات البيانات ---------- */
function D() { return state.data || { teachers: [], classes: [], students: [], types: [], violations: [], config: PORTAL.publicConfig({}), cases: [], acks: [] }; }
function isAdmin() { return !!(state.session && state.session.auth.role === 'admin'); }
function myId() { return state.session ? (state.session.auth.teacherId || 'admin') : ''; }
function schoolName() { return (state.data && state.data.school) || (state.session && state.session.school) || LS.get('school', '') || CFG.SCHOOL_NAME || PORTAL.DEFAULT_SCHOOL; }
function byId(list, id) { for (var i = 0; i < (list || []).length; i++) if (list[i].id === id) return list[i]; return null; }
function cfg() { return D().config || PORTAL.publicConfig({}); }
function kindOf(v) { return v.kind === 'pos' ? 'pos' : 'neg'; }
function typesOf(k) { return D().types.filter(function (t) { return (t.kind === 'pos' ? 'pos' : 'neg') === k; }); }
function classesFor(tid) {
  if (!isAdmin() || tid === 'admin' || !tid) return D().classes;
  var t = byId(D().teachers, tid); return t ? t.classes.slice().sort(PORTAL.classSort) : [];
}
function studentsIn(c) { return D().students.filter(function (s) { return s['class'] === c; }).sort(function (a, b) { return sortAr(a.name, b.name); }); }
function allV() {
  var v = D().violations.slice(), have = {};
  v.forEach(function (x) { have[x.id] = 1; });
  state.pending.forEach(function (p) { (p.rows || []).forEach(function (r) { if (!have[r.id]) { v.push(r); have[r.id] = 1; } }); });
  return v;
}
var _idx = null, _idxKey = null;
function vIndex() {
  var all = allV(), k = all.length + ':' + (all[all.length - 1] || {}).id + ':' + state.pending.length + ':' + (state.data ? state.data.serverTime : '');
  if (_idxKey === k && _idx) return _idx;
  var m = {}; all.forEach(function (v) { (m[v.studentId] = m[v.studentId] || []).push(v); });
  _idx = { all: all, by: m }; _idxKey = k; return _idx;
}
function vOf(sid) { return vIndex().by[sid] || []; }
function scoreOf(sid) { return PORTAL.studentScore(vOf(sid)); }
function vSort(a, b) { return a.date === b.date ? String(b.createdAt || '').localeCompare(String(a.createdAt || '')) : b.date.localeCompare(a.date); }
function isPending(id) { return state.pending.some(function (p) { return (p.rows || []).some(function (r) { return r.id === id; }); }); }
function opt(v, l, sel) { return '<option value="' + esc(v) + '"' + (String(v) === String(sel) ? ' selected' : '') + '>' + esc(l) + '</option>'; }
function sn(x) { return '<bdi class="n">' + x + '</bdi>'; }
function lvBadge(v) { return kindOf(v) === 'pos' ? '<span class="badge b-pos">' + ic('star') + 'إيجابي ' + sn('+' + esc(v.points || 1)) + '</span>' : '<span class="badge lv-' + esc(v.level || '') + '">' + esc(v.level || 'غير مصنفة') + '</span>'; }
function scoreColor(s) { return s >= 90 ? 'var(--pos)' : s >= 75 ? 'var(--acc)' : s >= 55 ? 'var(--gold)' : 'var(--neg)'; }
function ringHTML(score, size, stroke) {
  size = size || 64; stroke = stroke || 7;
  var r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - score / 100);
  return '<span class="ring" style="width:' + size + 'px;height:' + size + 'px"><svg width="' + size + '" height="' + size + '"><circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke="var(--line2)" stroke-width="' + stroke + '" fill="none"/>' +
    '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke="' + scoreColor(score) + '" stroke-width="' + stroke + '" fill="none" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>' +
    '<span class="v" style="font-size:' + Math.round(size * 0.27) + 'px">' + Math.round(score) + (size >= 90 ? '<small>من 100</small>' : '') + '</span></span>';
}
function rangeBounds(r, from, to) {
  if (r === 'today') return [today(), today()];
  if (r === 'week') return [weekStart(), today()];
  if (r === 'month') return [monthStart(), today()];
  if (r === '30') return [addDays(today(), -29), today()];
  if (r === 'term') return [termStart(), today()];
  if (r === 'custom') return [from || '0000-01-01', to || '9999-12-31'];
  return ['0000-01-01', '9999-12-31'];
}
var RANGES = [['today', 'اليوم'], ['week', 'هذا الأسبوع'], ['month', 'هذا الشهر'], ['term', 'هذا الفصل'], ['all', 'الكل'], ['custom', 'فترة محددة']];

/* ---------- سلّم الإجراءات لجميع الطلاب ---------- */
function ladderAlerts() {
  var lad = cfg().ladder || [], acks = D().acks || [], out = [];
  if (!lad.length) return out;
  var ackBy = {}; acks.forEach(function (a) { (ackBy[a.studentId] = ackBy[a.studentId] || []).push(a); });
  D().students.forEach(function (st) {
    var list = vOf(st.id); if (!list.length) return;
    PORTAL.evalLadder(list, lad, ackBy[st.id] || []).forEach(function (x) { if (x.pending) out.push({ st: st, x: x }); });
  });
  return out.sort(function (a, b) { return b.x.level - a.x.level || PORTAL.classSort(a.st['class'], b.st['class']); });
}

/* ---------- واتساب ---------- */
function waNumber(p) {
  var d = PORTAL.latinDigits(String(p || '')).replace(/\D/g, '');
  if (d.indexOf('00') === 0) d = d.slice(2);
  if (d.length === 8 && /^[79]/.test(d)) d = '968' + d;
  return d;
}
function fillTpl(tpl, o) {
  return String(tpl || '').replace(/\{(الطالب|الصف|السلوك|التاريخ|المدرسة|الإجراء|المعلم)\}/g, function (m, k) {
    return { 'الطالب': o.student, 'الصف': o.cls, 'السلوك': o.behavior, 'التاريخ': o.date, 'المدرسة': schoolName(), 'الإجراء': o.action, 'المعلم': o.teacher }[k] || '';
  });
}
function waLink(phone, text) { var n = waNumber(phone); return 'https://wa.me/' + (n || '') + '?text=' + encodeURIComponent(text); }
