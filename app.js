/* رصيد — منصة متابعة السلوك · الواجهة (ملف مُولَّد من src/ui) */
(function () {
'use strict';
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
/* ==================== شاشات الدخول والإعداد ==================== */
var app = document.getElementById('app');
var loginRole = LS.get('loginRole', 'teacher');

function heroHTML() {
  return '<section class="hero"><div class="brand">' + markHTML() + '<div><b>' + esc(schoolName()) + '</b><small>' + APP_NAME + ' · منصة متابعة السلوك</small></div></div>' +
    '<div><h1>كل طالب له رصيد،<br>وكل سلوك يُحتسب.</h1><p>سجّل المخالفات والسلوك الإيجابي في ثوانٍ، وتابع رصيد كل طالب، ودع سلّم الإجراءات ينبّهك قبل أن تتفاقم المشكلة.</p></div>' +
    '<div class="hero-art" aria-hidden="true">' +
    '<svg class="gauge-art" viewBox="0 0 170 170"><circle cx="85" cy="85" r="70" stroke="rgba(255,255,255,.18)" stroke-width="14" fill="none"/><circle cx="85" cy="85" r="70" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" stroke-dasharray="440" stroke-dashoffset="70" transform="rotate(-90 85 85)"/><text x="85" y="92" text-anchor="middle" fill="#fff" font-size="40" font-weight="700" font-family="Readex Pro">92</text><text x="85" y="116" text-anchor="middle" fill="rgba(255,255,255,.75)" font-size="13" font-family="Readex Pro">رصيد السلوك</text></svg>' +
    '<div class="float-card fc1"><span class="dot" style="background:#34c99a">' + ic('star') + '</span>مشاركة متميزة · +2</div>' +
    '<div class="float-card fc2"><span class="dot" style="background:#ff7a6b">' + ic('alert') + '</span>التأخر عن الحصة · −1</div>' +
    '<div class="float-card fc3"><span class="dot" style="background:#f0b43c">' + ic('ladder') + '</span>تنبيه: التواصل مع ولي الأمر</div>' +
    '</div></section>';
}
function renderSetup(err) {
  app.innerHTML = '<div class="auth">' + heroHTML() + '<section class="auth-side"><div class="auth-card">' +
    '<h2>إعداد المنصة</h2>' +
    (err ? '<p class="help err">' + esc(err) + '</p>' : '<p class="sub">المنصة غير مربوطة بقاعدة البيانات بعد. ضع إعدادات Firebase في ملف config.js ثم حدّث الصفحة.</p>') +
    '<button class="btn pri block lg" data-act="reload">' + ic('refresh') + 'تحديث الصفحة</button>' +
    '<p style="text-align:center;color:var(--mut);margin:16px 0">أو</p>' +
    '<button class="btn gh block" data-act="startDemo">' + ic('tv') + 'تجربة المنصة ببيانات تجريبية</button></div></section></div>';
}
function renderFirstRun(school) {
  app.innerHTML = '<div class="auth">' + heroHTML() + '<section class="auth-side"><div class="auth-card">' +
    '<h2>تهيئة المنصة لأول مرة</h2><p class="sub">قاعدة البيانات جاهزة. أنشئ كلمة مرور <b>مدير النظام</b> — تظهر هذه الشاشة مرة واحدة فقط.</p>' +
    '<form id="firstRunForm"><div class="fld"><label>اسم المدرسة</label><input class="inp" id="frSchool" value="' + esc(school || schoolName()) + '"></div>' +
    '<div class="fld"><label>كلمة مرور مدير النظام (6 خانات على الأقل)</label><input class="inp" id="frPass" type="password" autocomplete="new-password"></div>' +
    '<div class="fld"><label>تأكيد كلمة المرور</label><input class="inp" id="frPass2" type="password" autocomplete="new-password"></div>' +
    '<button class="btn pri block lg" type="submit" id="frBtn">' + ic('key') + 'إنشاء وتشغيل المنصة</button></form></div></section></div>';
}
function doFirstRun(e) {
  e.preventDefault();
  var p1 = $('#frPass').value.trim(), p2 = $('#frPass2').value.trim();
  if (p1.length < 6) return toast('كلمة المرور قصيرة (6 خانات على الأقل)', 'err');
  if (p1 !== p2) return toast('كلمتا المرور غير متطابقتين', 'err');
  var btn = $('#frBtn'); busy(btn, true);
  FBBackend.setup(p1, $('#frSchool').value).then(function (r) {
    if (!r.ok) { busy(btn, false); return toast(r.error, 'err'); }
    state.session = { auth: { role: 'admin', password: PORTAL.latinDigits(p1) } };
    return call('bootstrap').then(function (d) { afterLogin(d); state.adm.tab = 'import'; go('admin'); toast('تمت التهيئة ✓ ابدأ باستيراد المعلمين والطلاب'); });
  }).catch(function (err) { busy(btn, false); toast(err.message, 'err'); });
}
function renderLogin(msg) {
  var t = loginRole === 'teacher';
  app.innerHTML = '<div class="auth">' + heroHTML() + '<section class="auth-side"><div class="auth-card">' +
    '<h2>تسجيل الدخول</h2><p class="sub">' + esc(schoolName()) + '</p>' +
    '<div class="seg"><button data-act="role" data-v="teacher" class="' + (t ? 'on' : '') + '">' + ic('user') + 'معلم</button><button data-act="role" data-v="admin" class="' + (!t ? 'on' : '') + '">' + ic('key') + 'مدير النظام</button></div>' +
    '<form id="loginForm">' +
    (t ? '<div class="fld"><label for="lgT">اسم المعلم</label><select class="inp" id="lgT"><option value="">جارٍ تحميل الأسماء…</option></select></div>' +
      '<div class="fld"><label for="lgPin">الرقم السري</label><input class="inp code" id="lgPin" type="password" maxlength="5" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="•••••"><span class="mut" style="font-size:12px">5 خانات: 4 أرقام وحرف إنجليزي صغير</span></div>'
      : '<div class="fld"><label for="lgPass">كلمة مرور مدير النظام</label><input class="inp code" id="lgPass" type="password" autocomplete="current-password" placeholder="••••••"></div>') +
    '<button class="btn pri block lg" type="submit" id="lgBtn">' + ic('logout') + 'دخول</button></form>' +
    (msg ? '<p class="help err" style="margin-top:14px">' + esc(msg) + '</p>' : '') +
    (state.demo ? '<div class="demo-note"><b>النسخة التجريبية:</b> كلمة مرور المدير <b dir="ltr">123456</b> · أرقام المعلمين بالترتيب: <b dir="ltr">1111a</b> · <b dir="ltr">2222b</b> · <b dir="ltr">3333c</b> · <b dir="ltr">4444d</b></div>' : '') +
    '<div class="links">' + (state.demo ? '<button data-act="exitDemo">الخروج من النسخة التجريبية</button>' : '<span></span>') + '<span>' + APP_NAME + ' · الإصدار ' + PORTAL.VERSION + '</span></div>' +
    '</div></section></div>';
  api('publicInfo', {}, true).then(function (r) {
    if (!r || !r.ok) throw new Error((r && r.error) || 'تعذّر الاتصال');
    if (r.brand) { LS.set('brand', r.brand); applyTheme(); var mk = $('.hero .mark'); if (mk) mk.outerHTML = markHTML(); }
    if (r.school) { LS.set('school', r.school); var hb = $('.hero .brand b'); if (hb) hb.textContent = r.school; var sb = $('.auth-card .sub'); if (sb) sb.textContent = r.school; }
    if (r.needsSetup && isFB()) return renderFirstRun(r.school);
    var sel = $('#lgT'); if (!sel) return;
    var last = LS.get('lastTeacher', '');
    sel.innerHTML = r.teachers.length ? opt('', '— اختر اسمك —', '') + r.teachers.map(function (x) { return opt(x.id, x.name, last); }).join('') : opt('', 'لا يوجد معلمون بعد — يضيفهم مدير النظام', '');
  }).catch(function (e) { var sel = $('#lgT'); if (sel) sel.innerHTML = opt('', 'تعذّر الاتصال بقاعدة البيانات', ''); toast(e.message, 'err'); });
}
function doLogin(e) {
  e.preventDefault();
  var auth;
  if (loginRole === 'teacher') {
    var tid = $('#lgT').value, pin = PORTAL.normPin($('#lgPin').value);
    if (!tid) return toast('اختر اسمك من القائمة', 'err');
    if (!pin) return toast('أدخل الرقم السري', 'err');
    auth = { role: 'teacher', teacherId: tid, pin: pin };
  } else {
    var p = $('#lgPass').value.trim(); if (!p) return toast('أدخل كلمة المرور', 'err');
    auth = { role: 'admin', password: PORTAL.latinDigits(p) };
  }
  var btn = $('#lgBtn'); busy(btn, true);
  state.session = { auth: auth };
  call('bootstrap').then(function (d) {
    if (auth.role === 'teacher') LS.set('lastTeacher', auth.teacherId);
    afterLogin(d); go('home');
    toast('أهلًا ' + d.user.name);
  }).catch(function (err) { state.session = null; busy(btn, false); toast(err.message, 'err'); });
}
function afterLogin(d) {
  state.session.user = d.user; state.session.school = d.school;
  LS.set('session', state.session); LS.set('loginRole', state.session.auth.role);
  setData(d); state.lastSync = new Date(); state.online = true;
  state.rec = { kind: 'neg', teacherId: isAdmin() ? '' : state.session.auth.teacherId, cls: '', sel: [], q: '', typeId: '', customType: '', date: today(), period: '', action: '', notes: '' };
  if (!isAdmin() && d.classes.length === 1) state.rec.cls = d.classes[0];
  applyTheme(); renderShell();
}
function logout(msg) {
  if (isFB()) FBBackend.logout();
  state.session = null; state.data = null; LS.del('session');
  if (location.hash) history.replaceState(null, '', location.pathname);
  renderLogin(msg);
}
/* ==================== الهيكل والتنقل ==================== */
function navItems() {
  var n = [['home', 'home', 'الرئيسية'], ['record', 'plus', 'تسجيل سلوك'], ['students', 'users', 'الطلاب'], ['log', 'list', 'السجل'], ['honor', 'trophy', 'لوحة الشرف']];
  if (isAdmin()) { n.push(['cases', 'bell', 'التنبيهات والحالات']); n.push(['admin', 'gear', 'الإدارة']); }
  return n;
}
function alertCount() { return isAdmin() ? ladderAlerts().length : 0; }
function renderShell() {
  var u = state.session.user || {};
  app.innerHTML =
    '<div class="shell"><aside class="side">' +
    '<div class="brand">' + markHTML() + '<div><b>' + APP_NAME + '</b><small id="sideSchool">' + esc(schoolName()) + '</small></div></div>' +
    '<nav class="nav" id="nav"></nav>' +
    '<div class="side-foot">' +
    '<button class="btn gh sm hidden" id="installBtn" data-act="install">' + ic('download') + 'تثبيت التطبيق</button>' +
    '<div class="me"><span class="av">' + esc(initials(u.name)) + '</span><div style="flex:1;min-width:0"><b>' + esc(u.name) + '</b><small>' + (isAdmin() ? 'مدير النظام' : 'معلم') + '</small></div>' +
    '<button class="ib" data-act="theme" title="الوضع الليلي">' + ic('moon') + '</button><button class="ib" data-act="logout" title="تسجيل الخروج">' + ic('logout') + '</button></div></div></aside>' +
    '<div class="main"><header class="top" id="top">' +
    '<div class="brand mobile-brand">' + markHTML() + '<div><b>' + APP_NAME + '</b></div></div>' +
    '<div class="search" id="searchBox">' + ic('search') + '<input class="inp" id="sq" placeholder="ابحث عن طالب بالاسم…" autocomplete="off"><div class="sres hidden" id="sres"></div></div>' +
    '<button class="sync" id="sync" data-act="syncNow"></button>' +
    '<button class="ib mob-only" data-act="openSearch" title="بحث">' + ic('search') + '</button>' +
    '<button class="ib mob-only" data-act="theme" title="الوضع الليلي">' + ic('moon') + '</button>' +
    '<button class="ib mob-only" data-act="logout" title="خروج">' + ic('logout') + '</button>' +
    '</header><div class="content" id="view"></div></div></div>' +
    '<nav class="bnav" id="bnav"></nav><div id="toasts" class="toasts"></div>';
  $$('.mob-only').forEach(function (b) { b.style.display = innerWidth > 980 ? 'none' : ''; });
  if (state.installEvt) $('#installBtn').classList.remove('hidden');
  route(); paintSync();
}
window.addEventListener('resize', function () { $$('.mob-only').forEach(function (b) { b.style.display = innerWidth > 980 ? 'none' : ''; }); });
window.addEventListener('scroll', function () { var t = $('#top'); if (t) t.classList.toggle('scrolled', scrollY > 4); });

function go(r, p) {
  var h = '#' + r + (p ? '-' + p : '');
  if (location.hash !== h) location.hash = h; else route();
}
function route() {
  var h = location.hash.replace(/^#/, ''), i = h.indexOf('-');
  var r = i > 0 ? h.slice(0, i) : h, p = i > 0 ? h.slice(i + 1) : '';
  var ok = navItems().some(function (n) { return n[0] === r; }) || r === 'student';
  state.route = ok ? r : 'home'; state.param = p;
  render(); window.scrollTo(0, 0);
}
window.addEventListener('hashchange', function () { if (state.session && $('#view')) { closeModal(true); route(); } });

function renderNav() {
  var cnt = alertCount(), cur = state.route === 'student' ? 'students' : state.route;
  var side = navItems().map(function (n) {
    return '<a class="' + (cur === n[0] ? 'on' : '') + '" data-act="go" data-v="' + n[0] + '">' + ic(n[1]) + '<span>' + n[2] + '</span>' + (n[0] === 'cases' && cnt ? '<span class="cnt">' + cnt + '</span>' : '') + '</a>' + (n[0] === 'honor' && isAdmin() ? '<div class="nav-sep"></div>' : '');
  }).join('');
  if ($('#nav')) $('#nav').innerHTML = side;
  var mob = [['home', 'home', 'الرئيسية'], ['students', 'users', 'الطلاب'], ['record', 'plus', ''], ['log', 'list', 'السجل'], isAdmin() ? ['cases', 'bell', 'التنبيهات'] : ['honor', 'trophy', 'الشرف']];
  if ($('#bnav')) $('#bnav').innerHTML = mob.map(function (n) {
    if (n[0] === 'record') return '<a class="fab" data-act="go" data-v="record" aria-label="تسجيل سلوك"><span class="c">' + ic('plus') + '</span></a>';
    return '<a class="' + (cur === n[0] ? 'on' : '') + '" data-act="go" data-v="' + n[0] + '">' + ic(n[1]) + '<span>' + n[2] + '</span>' + (n[0] === 'cases' && cnt ? '<span class="cnt">' + cnt + '</span>' : '') + '</a>';
  }).join('') + (isAdmin() ? '<a class="' + (cur === 'admin' || cur === 'honor' ? 'on' : '') + '" data-act="moreMenu">' + ic('more') + '<span>المزيد</span></a>' : '');
  var ss = $('#sideSchool'); if (ss) ss.textContent = schoolName();
}
function banners() {
  var h = '';
  if (state.demo) h += '<div class="banner demo">' + ic('tv') + '<span>أنت في <b>النسخة التجريبية</b> — البيانات وهمية ومحفوظة في هذا المتصفح فقط.</span><button class="btn gh sm" data-act="exitDemo">الخروج</button></div>';
  if (isAdmin() && state.data && state.data.rulesOutdated) h += '<div class="banner rules">' + ic('shield') + '<span><b>قواعد الأمان في Firebase تحتاج تحديثًا</b> لتعمل الحالات والتنبيهات.</span><button class="btn neg sm" data-act="showRules">تحديث الآن</button></div>';
  return h;
}
function render() {
  if (!$('#view')) return;
  if ((state.route === 'admin' || state.route === 'cases') && !isAdmin()) state.route = 'home';
  renderNav();
  if (!state.data) { $('#view').innerHTML = '<div class="empty"><span class="spin"></span><p>جارٍ تحميل البيانات…</p></div>'; return; }
  var v = { home: vHome, record: vRecord, students: vStudents, student: vStudent, log: vLog, honor: vHonor, cases: vCases, admin: vAdmin }[state.route] || vHome;
  $('#view').innerHTML = banners() + v();
  if (state.route === 'record') afterRecordRender();
}

/* ---------- البحث السريع ---------- */
var sIdx = -1;
function doSearch(q) {
  var box = $('#sres'); if (!box) return;
  var k = PORTAL.key(q);
  if (!k) { box.classList.add('hidden'); return; }
  var res = D().students.filter(function (s) { return PORTAL.key(s.name).indexOf(k) >= 0; }).slice(0, 12);
  sIdx = -1;
  box.innerHTML = res.length ? res.map(function (s) {
    var sc = scoreOf(s.id);
    return '<button data-act="openStudent" data-id="' + esc(s.id) + '">' + ringHTML(sc.score, 34, 4) + '<span style="flex:1"><b style="display:block;font-weight:600">' + esc(s.name) + '</b><small class="mut">الصف ' + esc(s['class']) + '</small></span></button>';
  }).join('') : '<div class="empty" style="padding:14px">لا يوجد طالب بهذا الاسم</div>';
  box.classList.remove('hidden');
}
document.addEventListener('click', function (e) {
  if (!e.target.closest('#searchBox') && !e.target.closest('[data-act=openSearch]')) { var b = $('#sres'); if (b) b.classList.add('hidden'); var sb = $('#searchBox'); if (sb) sb.classList.remove('open'); }
  if (!e.target.closest('.menu')) $$('.menu-pop').forEach(function (m) { m.remove(); });
});

/* ---------- التثبيت كتطبيق ---------- */
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); state.installEvt = e; var b = $('#installBtn'); if (b) b.classList.remove('hidden'); });
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
}
/* ==================== الرئيسية (لوحة المتابعة) ==================== */
function normPeriod(p) { p = String(p || ''); return /^\d$/.test(p) ? 'الحصة ' + p : p; }
function countBy(list, fn) { var m = {}; list.forEach(function (v) { var k = fn(v); if (k) m[k] = (m[k] || 0) + 1; }); return Object.keys(m).map(function (k) { return [k, m[k]]; }).sort(function (a, b) { return b[1] - a[1]; }); }
function barsHTML(arr, cls, max, fmt) {
  if (!arr.length) return '<div class="empty" style="padding:14px">لا توجد بيانات بعد</div>';
  max = max || arr[0][1] || 1;
  return '<div class="bars">' + arr.map(function (a) {
    return '<div class="bar' + (a[2] ? ' clickable' : '') + '"' + (a[2] ? ' data-act="openStudent" data-id="' + esc(a[2]) + '"' : '') + '><span class="n" title="' + esc(a[0]) + '">' + esc(a[0]) + '</span><span class="t"><span class="f ' + (cls || '') + '" style="width:' + Math.max(3, a[1] / max * 100) + '%"></span></span><b>' + (fmt ? fmt(a[1]) : a[1]) + '</b></div>';
  }).join('') + '</div>';
}
function vHome() {
  var d = D(), all = vIndex().all, t = today(), ws = weekStart(), u = state.session.user || {};
  var negT = all.filter(function (v) { return v.date === t && kindOf(v) === 'neg'; }).length;
  var posT = all.filter(function (v) { return v.date === t && kindOf(v) === 'pos'; }).length;
  var wk = all.filter(function (v) { return v.date >= ws; });
  var negW = wk.filter(function (v) { return kindOf(v) === 'neg'; }).length, posW = wk.length - negW;
  var scores = d.students.map(function (s) { return scoreOf(s.id).score; });
  var avg = scores.length ? Math.round(scores.reduce(function (a, b) { return a + b; }, 0) / scores.length) : 100;
  var alerts = isAdmin() ? ladderAlerts() : [];
  var openCases = (d.cases || []).filter(function (c) { return c.status !== 'closed'; }).length;

  var kp = '<div class="kpis">' +
    '<div class="card kpi"><span class="ic neg">' + ic('alert') + '</span><b>' + negT + '</b><span>مخالفات اليوم</span><small style="color:var(--neg)">' + negW + ' هذا الأسبوع</small></div>' +
    '<div class="card kpi"><span class="ic pos">' + ic('star') + '</span><b>' + posT + '</b><span>سلوك إيجابي اليوم</span><small style="color:var(--pos)">' + posW + ' هذا الأسبوع</small></div>' +
    '<div class="card kpi"><span class="ic acc">' + ic('heart') + '</span><b>' + avg + '</b><span>متوسط رصيد السلوك</span><small class="mut">لـ ' + d.students.length + ' طالبًا</small></div>' +
    (isAdmin() ? '<div class="card kpi clickable" data-act="go" data-v="cases"><span class="ic gold">' + ic('bell') + '</span><b>' + alerts.length + '</b><span>تنبيهات بانتظار إجراء</span><small class="mut">' + openCases + ' حالة مفتوحة</small></div>'
      : '<div class="card kpi"><span class="ic gold">' + ic('edit') + '</span><b>' + all.filter(function (v) { return v.teacherId === myId() && v.date >= ws; }).length + '</b><span>ما سجّلته هذا الأسبوع</span><small class="mut">' + d.classes.length + ' صفوف</small></div>') +
    '</div>';

  // الاتجاه الأسبوعي
  var weeks = [];
  for (var i = 7; i >= 0; i--) { var s0 = addDays(ws, -7 * i); weeks.push({ s: s0, e: addDays(s0, 6), n: 0, p: 0 }); }
  all.forEach(function (v) { for (var j = 0; j < weeks.length; j++) if (v.date >= weeks[j].s && v.date <= weeks[j].e) { if (kindOf(v) === 'pos') weeks[j].p++; else weeks[j].n++; break; } });
  var mx = Math.max.apply(null, weeks.map(function (w) { return Math.max(w.n, w.p); }).concat([1]));
  var trend = '<div class="card pad"><h3>' + ic('chart') + 'اتجاه السلوك — آخر 8 أسابيع<span class="sp legend"><span><i style="background:var(--neg)"></i>مخالفات</span><span><i style="background:var(--pos)"></i>إيجابي</span></span></h3><div class="trend">' +
    weeks.map(function (w, k) { var dd = pdate(w.s); return '<div class="tw" title="أسبوع ' + fshort(w.s) + ': ' + w.n + ' مخالفة، ' + w.p + ' إيجابي"><div class="tb"><i class="n" style="height:' + (w.n / mx * 100) + '%"></i><i class="p" style="height:' + (w.p / mx * 100) + '%"></i></div><small>' + (k === 7 ? 'هذا الأسبوع' : dd.getDate() + '/' + (dd.getMonth() + 1)) + '</small></div>'; }).join('') +
    '</div></div>';

  // الخريطة الحرارية
  var from = addDays(t, -59), cells = {}, hmax = 1;
  all.forEach(function (v) { if (kindOf(v) !== 'neg' || v.date < from) return; var dw = pdate(v.date).getDay(); if (dw > 4) return; var k2 = dw + '|' + normPeriod(v.period); cells[k2] = (cells[k2] || 0) + 1; if (cells[k2] > hmax) hmax = cells[k2]; });
  var cols = PERIODS.filter(function (p) { for (var dw2 = 0; dw2 < 5; dw2++) if (cells[dw2 + '|' + p]) return true; return /^الحصة [1-7]$/.test(p); });
  var heat = '<div class="card pad"><h3>' + ic('flame') + 'متى تكثر المخالفات؟<span class="sp mut" style="font-size:12px;font-weight:400">آخر 60 يومًا</span></h3>' +
    '<div class="heat" style="grid-template-columns:62px repeat(' + cols.length + ',minmax(34px,1fr))"><span></span>' + cols.map(function (c) { return '<span class="hh">' + esc(c.replace('الحصة ', 'ح').replace('الطابور الصباحي', 'الطابور').replace('نهاية الدوام', 'النهاية')) + '</span>'; }).join('') +
    [0, 1, 2, 3, 4].map(function (dw) { return '<span class="hd">' + DAYS[dw] + '</span>' + cols.map(function (c) { var n = cells[dw + '|' + c] || 0; return '<span class="hc" title="' + DAYS[dw] + ' · ' + esc(c) + ': ' + n + '" style="background:color-mix(in srgb,var(--neg) ' + (n ? 12 + Math.round(n / hmax * 70) : 0) + '%,var(--line2))">' + (n || '') + '</span>'; }).join(''); }).join('') +
    '</div></div>';

  // الصفوف
  var clsArr = d.classes.map(function (c) { var st = studentsIn(c); if (!st.length) return null; var a = Math.round(st.reduce(function (x, s) { return x + scoreOf(s.id).score; }, 0) / st.length); return [c, a]; }).filter(Boolean).sort(function (a, b) { return b[1] - a[1]; });
  var classes = '<div class="card pad"><h3>' + ic('grid') + 'متوسط الرصيد حسب الصف</h3>' + barsHTML(clsArr, 'pos', 100) + '</div>';
  var ms = monthStart(), monthV = all.filter(function (v) { return v.date >= ms; });
  var topNeg = '<div class="card pad"><h3>' + ic('alert') + 'أكثر المخالفات هذا الشهر</h3>' + barsHTML(countBy(monthV.filter(function (v) { return kindOf(v) === 'neg'; }), function (v) { return v.typeName; }).slice(0, 5), 'neg') + '</div>';
  var topPos = '<div class="card pad"><h3>' + ic('star') + 'أكثر السلوكيات الإيجابية</h3>' + barsHTML(countBy(monthV.filter(function (v) { return kindOf(v) === 'pos'; }), function (v) { return v.typeName; }).slice(0, 5), 'pos') + '</div>';

  var low = d.students.map(function (s) { return { s: s, sc: scoreOf(s.id) }; }).filter(function (x) { return x.sc.score < 75; }).sort(function (a, b) { return a.sc.score - b.sc.score; }).slice(0, 6);
  var watch = '<div class="card pad"><h3>' + ic('user') + 'طلاب يحتاجون متابعة</h3>' + (low.length ? '<ul class="plist">' + low.map(function (x) {
    return '<li class="clickable" data-act="openStudent" data-id="' + esc(x.s.id) + '">' + ringHTML(x.sc.score, 40, 5) + '<span class="nm"><b>' + esc(x.s.name) + '</b><small>الصف ' + esc(x.s['class']) + ' · ' + x.sc.neg + ' مخالفة</small></span></li>';
  }).join('') + '</ul>' : '<div class="empty">' + ic('check') + '<div>لا يوجد طالب برصيد أقل من 75 — أحسنتم!</div></div>') + '</div>';
  var mine = all.filter(function (v) { return isAdmin() || v.teacherId === myId(); }).sort(vSort).slice(0, 6);
  var recent = '<div class="card pad"><h3>' + ic('list') + (isAdmin() ? 'آخر ما سُجّل' : 'آخر ما سجّلته') + '<a class="sp" style="font-size:13px;font-weight:500;cursor:pointer" data-act="go" data-v="log">عرض الكل</a></h3>' + (mine.length ? '<ul class="tl">' + mine.map(function (v) { return tlItem(v, true); }).join('') + '</ul>' : '<div class="empty">' + ic('edit') + '<div>لم يُسجَّل شيء بعد</div></div>') + '</div>';

  return '<div class="ph"><div><h1>' + greet() + '، ' + esc(String(u.name || '').split(' ')[0]) + '</h1><p>' + esc(fdate(t)) + ' · ' + esc(schoolName()) + '</p></div>' +
    '<div class="acts"><button class="btn neg" data-act="quickRec" data-v="neg">' + ic('alert') + 'مخالفة</button><button class="btn pos" data-act="quickRec" data-v="pos">' + ic('star') + 'سلوك إيجابي</button></div></div>' +
    kp + '<div class="grid2">' + trend + heat + '</div>' +
    '<div class="grid3">' + classes + topNeg + topPos + '</div>' +
    '<div class="grid2">' + watch + recent + '</div>';
}
function tlItem(v, showStudent) {
  var d = pdate(v.date), k = kindOf(v), pend = isPending(v.id);
  var can = !pend && (isAdmin() || v.teacherId === myId());
  return '<li><span class="k ' + (k === 'pos' ? 'p' : 'n') + '"></span><div class="dt"><b>' + d.getDate() + '</b>' + MONTHS[d.getMonth()] + '</div><div class="bd">' +
    (showStudent ? '<div class="t clickable" data-act="openStudent" data-id="' + esc(v.studentId) + '"><b>' + esc(v.studentName) + '</b> <span class="tag">' + esc(v['class']) + '</span></div><div class="m">' + esc(v.typeName) + '</div>' : '<div class="t">' + esc(v.typeName) + '</div>') +
    '<div class="m">' + lvBadge(v) + (v.period ? ' · ' + esc(normPeriod(v.period)) : '') + ' · ' + esc(v.teacherName) + (v.action ? ' · <b>' + esc(v.action) + '</b>' : '') + (pend ? ' · <span class="badge lv-بسيطة">بانتظار الإرسال</span>' : '') + '</div>' +
    (v.notes ? '<div class="m">📝 ' + esc(v.notes) + '</div>' : '') + '</div>' +
    (can ? '<button class="ib del" data-act="delV" data-id="' + esc(v.id) + '" title="حذف">' + ic('trash') + '</button>' : '') + '</li>';
}
/* ==================== تسجيل السلوك ==================== */
function favTypes(kind) {
  var pinned = LS.get('fav_' + kind, []), types = typesOf(kind), out = [];
  pinned.forEach(function (id) { var t = byId(types, id); if (t) out.push({ t: t, pin: true }); });
  var cnt = {};
  vIndex().all.forEach(function (v) { if (v.teacherId === myId() && kindOf(v) === kind && v.typeId) cnt[v.typeId] = (cnt[v.typeId] || 0) + 1; });
  Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).forEach(function (id) { if (out.length < 6 && !out.some(function (o) { return o.t.id === id; })) { var t = byId(types, id); if (t) out.push({ t: t }); } });
  types.forEach(function (t) { if (out.length < 4 && !out.some(function (o) { return o.t.id === t.id; })) out.push({ t: t }); });
  return out.slice(0, 6);
}
function vRecord() {
  var f = state.rec, d = D(), neg = f.kind === 'neg';
  if (!isAdmin()) f.teacherId = state.session.auth.teacherId;
  var classes = classesFor(f.teacherId);
  if (f.cls && classes.indexOf(f.cls) < 0) { f.cls = ''; f.sel = []; }
  if (!f.cls && classes.length === 1 && f.teacherId) f.cls = classes[0];
  var types = typesOf(f.kind);
  if (f.typeId && f.typeId !== '__other' && !byId(types, f.typeId)) f.typeId = '';
  var levels = d.levels || PORTAL.LEVELS;
  var typeOpts = opt('', '— اختر من القائمة الكاملة —', f.typeId) + (neg ? levels.map(function (L) {
    var ts = types.filter(function (t) { return t.level === L; }); return ts.length ? '<optgroup label="مخالفات ' + L + '">' + ts.map(function (t) { return opt(t.id, t.name + ' (−' + t.points + ')', f.typeId); }).join('') + '</optgroup>' : '';
  }).join('') + (function () { var o = types.filter(function (t) { return levels.indexOf(t.level) < 0; }); return o.length ? '<optgroup label="أخرى">' + o.map(function (t) { return opt(t.id, t.name, f.typeId); }).join('') + '</optgroup>' : ''; })()
    : types.map(function (t) { return opt(t.id, t.name + ' (+' + t.points + ')', f.typeId); }).join('')) + opt('__other', '✎ أخرى (اكتبها بنفسك)', f.typeId);
  var favs = favTypes(f.kind);
  var n = f.sel.length;
  var teacherSel = isAdmin() ? '<div class="fld"><div class="step"><i>1</i>المعلم</div><select class="inp" data-bind="rec.teacherId" data-re="view">' + opt('', '— اختر المعلم —', f.teacherId) + opt('admin', 'مدير النظام (جميع الصفوف)', f.teacherId) +
    d.teachers.slice().sort(function (a, b) { return sortAr(a.name, b.name); }).map(function (t) { return opt(t.id, t.name, f.teacherId); }).join('') + '</select></div>' : '';
  var st = isAdmin() ? 1 : 0;
  var form = '<div class="card pad" id="recCard">' +
    '<div class="mode"><button class="n ' + (neg ? 'on' : '') + '" data-act="recKind" data-v="neg"><span class="ic neg">' + ic('alert') + '</span><span>مخالفة<small>تُخصم من رصيد الطالب</small></span></button>' +
    '<button class="p ' + (!neg ? 'on' : '') + '" data-act="recKind" data-v="pos"><span class="ic pos">' + ic('star') + '</span><span>سلوك إيجابي<small>يُضاف إلى رصيد الطالب</small></span></button></div>' +
    teacherSel +
    (f.teacherId && !classes.length ? '<p class="help warn">لا توجد صفوف مرتبطة بهذا المعلم. ' + (isAdmin() ? 'اربطه بصفوفه من «الإدارة ← المعلمون».' : 'اطلب من مدير النظام ربطك بصفوفك.') + '</p>' : '') +
    '<div class="fld"><div class="step"><i>' + (st + 1) + '</i>الصف</div><select class="inp" data-bind="rec.cls" data-re="view"' + (!f.teacherId ? ' disabled' : '') + '>' + opt('', f.teacherId ? '— اختر الصف —' : 'اختر المعلم أولًا', f.cls) + classes.map(function (c) { return opt(c, 'الصف ' + c, f.cls); }).join('') + '</select></div>' +
    '<div class="fld"><div class="step"><i>' + (st + 2) + '</i>الطالب <span class="sp mut">يمكنك اختيار أكثر من طالب</span></div><div id="slist">' + sListHTML() + '</div></div>' +
    '<div class="fld"><div class="step"><i>' + (st + 3) + '</i>' + (neg ? 'المخالفة' : 'السلوك الإيجابي') + '</div>' +
    (favs.length ? '<div class="favs">' + favs.map(function (o) { return '<button class="fav ' + (neg ? 'n' : 'p') + (f.typeId === o.t.id ? ' on' : '') + '" data-act="pickType" data-id="' + esc(o.t.id) + '">' + (o.pin ? '<span class="st">★</span>' : '') + esc(o.t.name) + '</button>'; }).join('') + '</div>' : '') +
    '<div style="display:flex;gap:6px"><select class="inp" data-bind="rec.typeId" data-re="view">' + typeOpts + '</select>' +
    (f.typeId && f.typeId !== '__other' ? '<button class="ib" data-act="pinType" data-id="' + esc(f.typeId) + '" title="تثبيت في المفضلة">' + ic('star') + '</button>' : '') + '</div>' +
    (f.typeId === '__other' ? '<input class="inp" style="margin-top:8px" data-bind="rec.customType" placeholder="اكتب وصف السلوك" value="' + esc(f.customType) + '">' : '') + '</div>' +
    '<details class="more"' + (f.notes || f.action || f.period ? ' open' : '') + '><summary>تفاصيل إضافية (التاريخ، الحصة' + (neg ? '، الإجراء' : '') + '، ملاحظات)</summary>' +
    '<div class="row"><div class="fld"><label>التاريخ</label><input class="inp" type="date" data-bind="rec.date" value="' + esc(f.date) + '" max="' + today() + '"></div>' +
    '<div class="fld"><label>الحصة / الوقت</label><select class="inp" data-bind="rec.period">' + opt('', '— اختياري —', f.period) + PERIODS.map(function (p) { return opt(p, p, f.period); }).join('') + '</select></div></div>' +
    (neg ? '<div class="fld"><label>الإجراء المتخذ</label><select class="inp" data-bind="rec.action">' + opt('', '— اختياري —', f.action) + ACTIONS.map(function (a) { return opt(a, a, f.action); }).join('') + '</select></div>' : '') +
    '<div class="fld"><label>ملاحظات</label><textarea class="inp" data-bind="rec.notes" placeholder="اختياري">' + esc(f.notes) + '</textarea></div></details>' +
    '<button class="btn ' + (neg ? 'neg' : 'pos') + ' block lg" id="saveRec" data-act="saveRec"' + (!n ? ' disabled' : '') + '>' + ic(neg ? 'alert' : 'star') + (n ? (neg ? 'تسجيل مخالفة' : 'تسجيل سلوك إيجابي') + (n > 1 ? ' لـ ' + n + ' طلاب' : '') : 'اختر طالبًا أولًا') + '</button></div>';
  return '<div class="ph"><div><h1>تسجيل سلوك</h1><p>' + esc(fdate(today())) + '</p></div></div><div class="rec">' + form + '<div id="side">' + sideHTML() + '</div></div>';
}
function afterRecordRender() {}
function sListHTML() {
  var f = state.rec;
  if (!f.cls) return '<div class="slist"><div class="empty" style="padding:18px">اختر الصف لعرض الطلاب</div></div>';
  var all = studentsIn(f.cls), k = PORTAL.key(f.q);
  var list = k ? all.filter(function (s) { return PORTAL.key(s.name).indexOf(k) >= 0; }) : all;
  if (!all.length) return '<div class="slist"><div class="empty" style="padding:18px">لا يوجد طلاب في هذا الصف</div></div>';
  var allOn = list.length && list.every(function (s) { return f.sel.indexOf(s.id) >= 0; });
  return '<div class="slist"><div class="shead"><input class="inp" id="sfind" placeholder="ابحث في ' + all.length + ' طالبًا…" value="' + esc(f.q) + '" autocomplete="off"><button class="btn gh sm" data-act="selAll">' + (allOn ? 'إلغاء التحديد' : 'تحديد الكل') + '</button></div>' +
    list.map(function (s) {
      var on = f.sel.indexOf(s.id) >= 0, sc = scoreOf(s.id).score;
      return '<div class="srow' + (on ? ' on' : '') + '" data-act="toggleSt" data-id="' + esc(s.id) + '"><span class="ck">' + (on ? ic('check') : '') + '</span><span class="nm">' + esc(s.name) + '</span><span class="sc" style="color:' + scoreColor(sc) + ';background:color-mix(in srgb,' + scoreColor(sc) + ' 12%,transparent)">' + Math.round(sc) + '</span></div>';
    }).join('') + (list.length ? '' : '<div class="empty" style="padding:14px">لا نتائج</div>') + '</div>';
}
function refreshRec() {
  var sl = $('#slist'); if (sl) { var q = $('#sfind'), had = q && document.activeElement === q, pos = q ? q.selectionStart : 0; sl.innerHTML = sListHTML(); if (had) { q = $('#sfind'); q.focus(); try { q.setSelectionRange(pos, pos); } catch (e) {} } }
  var sd = $('#side'); if (sd) sd.innerHTML = sideHTML();
  var b = $('#saveRec'), f = state.rec, n = f.sel.length, neg = f.kind === 'neg';
  if (b) { b.disabled = !n; b.innerHTML = ic(neg ? 'alert' : 'star') + (n ? (neg ? 'تسجيل مخالفة' : 'تسجيل سلوك إيجابي') + (n > 1 ? ' لـ ' + n + ' طلاب' : '') : 'اختر طالبًا أولًا'); }
}
function sideHTML() {
  var f = state.rec;
  if (f.sel.length === 1) { var s = byId(D().students, f.sel[0]); if (s) return miniProfile(s); }
  if (f.sel.length > 1) {
    return '<div class="card pad"><h3>' + ic('users') + 'الطلاب المحددون (' + f.sel.length + ')</h3><ul class="plist">' + f.sel.map(function (id) {
      var s = byId(D().students, id); if (!s) return ''; var sc = scoreOf(id);
      return '<li>' + ringHTML(sc.score, 36, 4) + '<span class="nm"><b>' + esc(s.name) + '</b><small>' + sc.neg + ' مخالفة · ' + sc.pos + ' إيجابي</small></span><button class="ib" data-act="toggleSt" data-id="' + esc(id) + '">' + ic('x') + '</button></li>';
    }).join('') + '</ul></div>';
  }
  var mine = vIndex().all.filter(function (v) { return isAdmin() || v.teacherId === myId(); }).sort(vSort).slice(0, 8);
  return '<div class="card pad"><h3>' + ic('list') + (isAdmin() ? 'آخر ما سُجّل' : 'آخر ما سجّلته') + '</h3>' + (mine.length ? '<ul class="tl">' + mine.map(function (v) { return tlItem(v, true); }).join('') + '</ul>' : '<div class="empty">' + ic('edit') + '<div>اختر طالبًا لعرض رصيده هنا</div></div>') + '</div>';
}
function miniProfile(s) {
  var list = vOf(s.id).slice().sort(vSort), sc = PORTAL.studentScore(list);
  return '<div class="card pad"><div style="display:flex;gap:14px;align-items:center;margin-bottom:12px">' + ringHTML(sc.score, 74, 8) +
    '<div style="flex:1;min-width:0"><b style="font-size:17px;display:block">' + esc(s.name) + '</b><span class="mut">الصف ' + esc(s['class']) + ' · ' + esc(sc.band) + '</span>' +
    '<div class="chips" style="margin-top:6px"><span class="badge b-neg">' + sc.neg + ' مخالفة · ' + sn('−' + sc.negPts) + '</span><span class="badge b-pos">' + sc.pos + ' إيجابي · ' + sn('+' + sc.posPts) + '</span></div></div></div>' +
    '<div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap"><button class="btn gh sm" data-act="openStudent" data-id="' + esc(s.id) + '">' + ic('user') + 'الملف الكامل</button>' +
    '<button class="btn wa sm" data-act="waStudent" data-id="' + esc(s.id) + '">' + ic('wa') + 'ولي الأمر</button></div>' +
    (list.length ? '<ul class="tl">' + list.slice(0, 6).map(function (v) { return tlItem(v, false); }).join('') + '</ul>' : '<div class="empty">' + ic('check') + '<div>سجل الطالب نظيف</div></div>') + '</div>';
}
function saveRec(btn) {
  var f = state.rec, d = D(), neg = f.kind === 'neg';
  if (!f.sel.length) return toast('اختر طالبًا', 'err');
  if (!f.typeId) return toast(neg ? 'اختر المخالفة' : 'اختر السلوك الإيجابي', 'err');
  if (f.typeId === '__other' && !f.customType.trim()) return toast('اكتب وصف السلوك', 'err');
  var type = byId(d.types, f.typeId);
  var teacher = isAdmin() ? (byId(d.teachers, f.teacherId) || { id: 'admin', name: 'مدير النظام' }) : { id: myId(), name: state.session.user.name };
  var before = {}; f.sel.forEach(function (id) { before[id] = PORTAL.evalLadder(vOf(id), cfg().ladder, []); });
  var items = [], rows = [];
  f.sel.forEach(function (sid) {
    var s = byId(d.students, sid); if (!s) return;
    var it = { id: PORTAL.uid(neg ? 'M' : 'G'), studentId: sid, typeId: f.typeId === '__other' ? '' : f.typeId, typeName: f.typeId === '__other' ? f.customType.trim() : '', kind: f.kind,
      teacherId: isAdmin() ? (f.teacherId === 'admin' ? '' : f.teacherId) : '', date: f.date || today(), time: timeNow(), period: f.period, action: neg ? f.action : '', notes: f.notes.trim() };
    items.push(it);
    rows.push({ id: it.id, date: it.date, time: it.time, period: it.period, studentId: sid, studentName: s.name, 'class': s['class'], teacherId: teacher.id, teacherName: teacher.name,
      typeId: it.typeId, typeName: type ? type.name : it.typeName, level: neg ? (type ? type.level : '') : '', points: type ? type.points : '1', action: it.action, notes: it.notes, createdAt: new Date().toISOString(), kind: f.kind });
  });
  state.pending.push(items.length > 1 ? { action: 'addMany', data: { items: items }, rows: rows } : { action: 'addViolation', data: items[0], rows: rows });
  LS.set('pending', state.pending); _idxKey = null;
  var names = rows.map(function (r) { return r.studentName.split(' ')[0]; });
  var triggered = [];
  if (neg) f.sel.forEach(function (id) {
    var aft = PORTAL.evalLadder(vOf(id), cfg().ladder, []);
    aft.forEach(function (x) { var b = before[id].filter(function (y) { return y.rule.id === x.rule.id; })[0]; if (!b || x.level > b.level) triggered.push({ st: byId(d.students, id), x: x }); });
  });
  f.typeId = ''; f.customType = ''; f.notes = ''; f.action = '';
  if (f.sel.length > 1) f.sel = [];
  render();
  var c = $('#recCard'); if (c) c.classList.add('flash');
  toast((neg ? 'سُجّلت المخالفة: ' : 'سُجّل السلوك الإيجابي: ') + (names.length > 3 ? names.length + ' طلاب' : names.join('، ')));
  paintSync(); sync();
  if (triggered.length) showLadderModal(triggered);
}
function showLadderModal(list) {
  openModal('سلّم الإجراءات — إجراء مقترح', '<p class="help warn" style="margin-top:0">' + ic('ladder') + ' بلغ ' + (list.length > 1 ? 'بعض الطلاب' : 'الطالب') + ' حدًّا في سلّم الإجراءات الذي حددته الإدارة.</p>' +
    list.map(function (o) { return alertRowHTML(o.st, o.x); }).join(''), '', null, { wide: true });
}
function alertRowHTML(st, x) {
  var r = x.rule, what = r.kind === 'points' ? 'مجموع نقاط المخالفات ' + x.value + ' (الحد ' + r.count + ')' : x.value + ' مخالفة ' + r.level + ' (الحد ' + r.count + ')';
  return '<div class="alert-row">' + ringHTML(scoreOf(st.id).score, 46, 5) + '<div><b class="clickable" data-act="openStudent" data-id="' + esc(st.id) + '">' + esc(st.name) + '</b> <span class="tag">' + esc(st['class']) + '</span>' +
    '<div class="mut" style="font-size:13px">' + esc(what) + (x.level > 1 ? ' · للمرة ' + x.level : '') + '</div><div style="font-weight:600;color:var(--neg)">' + ic('ladder') + ' ' + esc(r.action) + '</div></div>' +
    '<div class="acts"><button class="btn wa sm" data-act="waLadder" data-id="' + esc(st.id) + '" data-rule="' + esc(r.id) + '">' + ic('wa') + 'واتساب</button>' +
    (isAdmin() ? '<button class="btn gh sm" data-act="openCase" data-id="' + esc(st.id) + '">' + ic('folder') + 'ملف حالة</button><button class="btn pri sm" data-act="ack" data-id="' + esc(st.id) + '" data-rule="' + esc(r.id) + '" data-level="' + x.level + '">' + ic('check') + 'تم الإجراء</button>' : '<span class="mut" style="font-size:12px">أبلغ إدارة المدرسة</span>') + '</div></div>';
}
/* ==================== الطلاب وملف الطالب ==================== */
function vStudents() {
  var d = D(), o = state.st;
  if (o.cls && d.classes.indexOf(o.cls) < 0) o.cls = '';
  var k = PORTAL.key(o.q);
  var list = d.students.filter(function (s) { return (!o.cls || s['class'] === o.cls) && (!k || PORTAL.key(s.name).indexOf(k) >= 0); })
    .map(function (s) { return { s: s, sc: scoreOf(s.id) }; });
  list.sort(function (a, b) {
    if (o.sort === 'low') return a.sc.score - b.sc.score || sortAr(a.s.name, b.s.name);
    if (o.sort === 'high') return b.sc.posPts - a.sc.posPts || b.sc.score - a.sc.score;
    if (o.sort === 'neg') return b.sc.neg - a.sc.neg;
    return PORTAL.classSort(a.s['class'], b.s['class']) || sortAr(a.s.name, b.s.name);
  });
  var shown = list.slice(0, 240);
  return '<div class="ph"><div><h1>الطلاب</h1><p>' + list.length + ' طالبًا' + (o.cls ? ' في الصف ' + esc(o.cls) : '') + '</p></div></div>' +
    '<div class="toolbar"><select class="inp" data-bind="st.cls" data-re="view">' + opt('', 'كل الصفوف', o.cls) + d.classes.map(function (c) { return opt(c, 'الصف ' + c, o.cls); }).join('') + '</select>' +
    '<input class="inp" data-bind="st.q" data-re="view" placeholder="بحث بالاسم…" value="' + esc(o.q) + '">' +
    '<select class="inp" data-bind="st.sort" data-re="view">' + [['name', 'ترتيب: الصف والاسم'], ['low', 'الأقل رصيدًا أولًا'], ['high', 'الأكثر تميزًا أولًا'], ['neg', 'الأكثر مخالفات']].map(function (x) { return opt(x[0], x[1], o.sort); }).join('') + '</select></div>' +
    (shown.length ? '<div class="sgrid">' + shown.map(function (x) {
      return '<div class="card scard" data-act="openStudent" data-id="' + esc(x.s.id) + '">' + ringHTML(x.sc.score, 54, 6) + '<div class="nm"><b>' + esc(x.s.name) + '</b><small><span class="tag">' + esc(x.s['class']) + '</span>' +
        (x.sc.neg ? '<span class="badge b-neg">' + ic('alert') + x.sc.neg + '</span>' : '') + (x.sc.pos ? '<span class="badge b-pos">' + ic('star') + x.sc.pos + '</span>' : '') + '</small></div></div>';
    }).join('') + '</div>' + (list.length > shown.length ? '<p class="mut" style="text-align:center">يُعرض أول 240 — اختر صفًا أو ابحث بالاسم</p>' : '')
      : '<div class="card empty">' + ic('users') + '<div>لا يوجد طلاب' + (isAdmin() ? ' — استوردهم من «الإدارة ← الاستيراد»' : '') + '</div></div>');
}
function vStudent() {
  var s = byId(D().students, state.param);
  if (!s) return '<div class="card empty">' + ic('user') + '<div>الطالب غير موجود أو ليس في صفوفك</div><button class="btn gh" data-act="go" data-v="students">العودة للطلاب</button></div>';
  var all = vOf(s.id).slice().sort(vSort), sc = PORTAL.studentScore(all), pr = state.pr;
  var tabs = [['log', 'list', 'السجل'], ['ladder', 'ladder', 'سلّم الإجراءات']];
  if (isAdmin()) tabs.push(['case', 'folder', 'ملف الحالة']);
  if (!tabs.some(function (t) { return t[0] === pr.tab; })) pr.tab = 'log';
  var body = '';
  if (pr.tab === 'log') {
    var b = rangeBounds(pr.range, pr.from, pr.to);
    var list = all.filter(function (v) { return v.date >= b[0] && v.date <= b[1] && (!pr.kind || kindOf(v) === pr.kind); });
    body = '<div class="card pad"><div class="chips" style="margin-bottom:10px">' + [['', 'الكل'], ['neg', 'المخالفات'], ['pos', 'الإيجابي']].map(function (x) { return '<button class="chip' + (pr.kind === x[0] ? ' on' : '') + '" data-act="prKind" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<div class="chips" style="margin-bottom:12px">' + RANGES.filter(function (r) { return r[0] !== 'today'; }).map(function (r) { return '<button class="chip' + (pr.range === r[0] ? ' on' : '') + '" data-act="prRange" data-v="' + r[0] + '">' + ic('cal') + r[1] + '</button>'; }).join('') +
      (pr.range === 'custom' ? '<input type="date" class="inp" style="width:auto;min-height:36px" data-bind="pr.from" data-re="view" value="' + esc(pr.from) + '"><span>إلى</span><input type="date" class="inp" style="width:auto;min-height:36px" data-bind="pr.to" data-re="view" value="' + esc(pr.to) + '">' : '') + '</div>' +
      (list.length ? '<ul class="tl">' + list.map(function (v) { return tlItem(v, false); }).join('') + '</ul>' : '<div class="empty">' + ic('check') + '<div>' + (all.length ? 'لا توجد سجلات في هذه الفترة' : 'سجل الطالب نظيف') + '</div></div>') + '</div>';
  } else if (pr.tab === 'ladder') {
    var lad = cfg().ladder || [], acks = (D().acks || []).filter(function (a) { return a.studentId === s.id; });
    var ev = PORTAL.evalLadder(all, lad, acks);
    body = '<div class="card pad"><h3>' + ic('ladder') + 'موقع الطالب في سلّم الإجراءات</h3>' + (lad.length ? '<div class="prog">' + lad.map(function (r) {
      var val = r.kind === 'points' ? sc.negPts : (sc.byLevel[r.level] || 0), lvl = Math.floor(val / r.count), rem = val % r.count;
      var e = ev.filter(function (x) { return x.rule.id === r.id; })[0];
      return '<div class="pi"><div><b>' + esc(r.action) + '</b><div class="mut" style="font-size:12.5px">' + (r.kind === 'points' ? 'كل ' + r.count + ' نقاط مخالفات' : 'كل ' + r.count + ' مخالفات ' + esc(r.level)) + '</div></div>' +
        '<span>' + (e && e.pending ? '<span class="badge b-neg">مستحق الآن</span>' : lvl ? '<span class="badge b-pos">نُفّذ ' + lvl + '×</span>' : '<span class="mut">' + rem + ' / ' + r.count + '</span>') + '</span>' +
        '<div class="pt"><div class="pf' + (e && e.pending ? ' hit' : '') + '" style="width:' + (e && e.pending ? 100 : Math.round(rem / r.count * 100)) + '%"></div></div>' +
        (e && e.pending ? '<div style="grid-column:1/-1">' + alertRowHTML(s, e).replace('class="alert-row"', 'class="alert-row" style="padding:8px 0;border:0"') + '</div>' : '') + '</div>';
    }).join('') + '</div>' : '<div class="empty">لم تحدد الإدارة سلّم إجراءات بعد</div>') + '</div>';
  } else {
    var cs = (D().cases || []).filter(function (c) { return c.studentId === s.id; }).sort(function (a, b) { return String(b.openedAt).localeCompare(a.openedAt); });
    body = '<div class="card pad"><h3>' + ic('folder') + 'ملفات الحالة<button class="btn pri sm sp" data-act="openCase" data-id="' + esc(s.id) + '">' + ic('plus') + 'فتح ملف حالة</button></h3>' +
      (cs.length ? cs.map(caseCardHTML).join('') : '<div class="empty">' + ic('folder') + '<div>لا توجد ملفات حالة لهذا الطالب</div></div>') + '</div>';
  }
  return '<div class="ph"><div><a class="mut" style="cursor:pointer;font-size:14px" data-act="back">→ رجوع</a></div></div>' +
    '<div class="card phero">' + ringHTML(sc.score, 116, 11) +
    '<div><h2>' + esc(s.name) + '</h2><div class="meta">الصف ' + esc(s['class']) + (s.guardian ? ' · ولي الأمر: ' + esc(s.guardian) : '') + (s.phone ? ' · <span dir="ltr">' + esc(s.phone) + '</span>' : '') + '</div>' +
    '<div class="stats"><span class="badge" style="background:color-mix(in srgb,' + scoreColor(sc.score) + ' 14%,transparent);color:' + scoreColor(sc.score) + '">' + esc(sc.band) + '</span><span class="badge b-neg">' + sc.neg + ' مخالفة · ' + sn('−' + sc.negPts) + '</span><span class="badge b-pos">' + sc.pos + ' إيجابي · ' + sn('+' + sc.posPts) + '</span>' +
    Object.keys(sc.byLevel).map(function (L) { return '<span class="badge lv-' + esc(L) + '">' + esc(L) + ': ' + sc.byLevel[L] + '</span>'; }).join('') + '</div></div>' +
    '<div class="acts"><button class="btn pri sm" data-act="recFor" data-id="' + esc(s.id) + '">' + ic('plus') + 'تسجيل سلوك</button>' +
    '<button class="btn wa sm" data-act="waStudent" data-id="' + esc(s.id) + '">' + ic('wa') + 'مراسلة ولي الأمر</button>' +
    '<span class="menu"><button class="btn gh sm" data-act="docMenu" data-id="' + esc(s.id) + '">' + ic('print') + 'نماذج وتقارير</button></span></div></div>' +
    '<div class="tabs">' + tabs.map(function (t) { return '<button class="' + (pr.tab === t[0] ? 'on' : '') + '" data-act="prTab" data-v="' + t[0] + '">' + ic(t[1]) + t[2] + '</button>'; }).join('') + '</div>' + body;
}
function docMenu(btn) {
  $$('.menu-pop').forEach(function (m) { m.remove(); });
  var id = btn.dataset.id, pop = document.createElement('div'); pop.className = 'menu-pop';
  pop.innerHTML = [['report', 'file', 'تقرير سلوك الطالب'], ['pledge', 'edit', 'نموذج تعهد سلوكي'], ['summon', 'bell', 'استدعاء ولي الأمر'], ['cert', 'trophy', 'شهادة تقدير']].map(function (x) {
    return '<button data-act="printDoc" data-doc="' + x[0] + '" data-id="' + esc(id) + '">' + ic(x[1]) + x[2] + '</button>';
  }).join('');
  btn.parentNode.appendChild(pop);
}
/* ---------- مراسلة ولي الأمر ---------- */
function waStudent(id) {
  var s = byId(D().students, id); if (!s) return;
  var list = vOf(id).slice().sort(vSort), lastN = list.filter(function (v) { return kindOf(v) === 'neg'; })[0], lastP = list.filter(function (v) { return kindOf(v) === 'pos'; })[0];
  var tp = cfg().templates, base = { student: s.name, cls: s['class'], teacher: (state.session.user || {}).name };
  var opts = [];
  if (lastP) opts.push(['إشادة بآخر سلوك إيجابي', fillTpl(tp.pos, Object.assign({}, base, { behavior: lastP.typeName, date: fshort(lastP.date) }))]);
  if (lastN) opts.push(['إبلاغ بآخر مخالفة', fillTpl(tp.neg, Object.assign({}, base, { behavior: lastN.typeName, date: fshort(lastN.date) }))]);
  opts.push(['رسالة فارغة', 'السلام عليكم ورحمة الله،\nولي أمر الطالب ' + s.name + ' المحترم،\n\n' + schoolName()]);
  openModal('مراسلة ولي أمر ' + s.name, (s.phone ? '<p class="mut" style="margin-top:0">الرقم: <b dir="ltr">' + esc(s.phone) + '</b></p>' : '<p class="help warn" style="margin-top:0">لا يوجد رقم لولي الأمر — سيُطلب منك اختيار جهة الاتصال في واتساب. يمكن إضافة الرقم من «الإدارة ← الطلاب».</p>') +
    '<div class="fld"><label>نوع الرسالة</label><select class="inp" id="waPick">' + opts.map(function (o, i) { return opt(i, o[0], 0); }).join('') + '</select></div>' +
    '<div class="fld"><label>نص الرسالة (يمكنك تعديله)</label><textarea class="inp" id="waText" rows="7">' + esc(opts[0][1]) + '</textarea></div>',
    'فتح واتساب', function () { window.open(waLink(s.phone, $('#waText').value), '_blank'); closeModal(); return Promise.resolve(); }, { cls: 'wa', icon: 'wa', noFocus: true });
  $('#waPick').addEventListener('change', function (e) { $('#waText').value = opts[+e.target.value][1]; });
}
function waLadder(id, ruleId) {
  var s = byId(D().students, id), r = (cfg().ladder || []).filter(function (x) { return x.id === ruleId; })[0]; if (!s || !r) return;
  var txt = fillTpl(cfg().templates.ladder, { student: s.name, cls: s['class'], action: r.action, date: fshort(today()), behavior: '' });
  openModal('رسالة لولي أمر ' + s.name, '<div class="fld"><label>نص الرسالة</label><textarea class="inp" id="waText" rows="7">' + esc(txt) + '</textarea></div>' + (s.phone ? '' : '<p class="help warn">لا يوجد رقم لولي الأمر في النظام.</p>'),
    'فتح واتساب', function () { window.open(waLink(s.phone, $('#waText').value), '_blank'); closeModal(); return Promise.resolve(); }, { cls: 'wa', icon: 'wa', noFocus: true });
}
/* ==================== السجل ==================== */
function filtered() {
  var f = state.f, b = rangeBounds(f.range, f.from, f.to), q = PORTAL.key(f.q);
  var out = vIndex().all.filter(function (v) {
    if (v.date < b[0] || v.date > b[1]) return false;
    if (f.kind && kindOf(v) !== f.kind) return false;
    if (f.cls && v['class'] !== f.cls) return false;
    if (f.studentId && v.studentId !== f.studentId) return false;
    if (f.teacherId && v.teacherId !== f.teacherId) return false;
    if (f.typeId && v.typeId !== f.typeId) return false;
    if (f.level && v.level !== f.level) return false;
    if (q && PORTAL.key(v.studentName + ' ' + v.typeName + ' ' + v.teacherName + ' ' + v.notes + ' ' + v.action + ' ' + v['class']).indexOf(q) < 0) return false;
    return true;
  });
  out.sort(function (a, b) {
    if (f.sort === 'old') return -vSort(a, b);
    if (f.sort === 'class') return PORTAL.classSort(a['class'], b['class']) || sortAr(a.studentName, b.studentName) || vSort(a, b);
    if (f.sort === 'student') return sortAr(a.studentName, b.studentName) || vSort(a, b);
    if (f.sort === 'type') return sortAr(a.typeName, b.typeName) || vSort(a, b);
    return vSort(a, b);
  });
  return out;
}
function vLog() {
  var f = state.f, d = D();
  var cs = f.cls ? studentsIn(f.cls) : [];
  if (f.studentId && f.cls && !cs.some(function (s) { return s.id === f.studentId; })) f.studentId = '';
  var types = f.kind ? typesOf(f.kind) : d.types;
  return '<div class="ph"><div><h1>سجل السلوك</h1><p>' + (isAdmin() ? 'جميع الصفوف' : 'صفوفك: ' + esc(d.classes.join('، '))) + '</p></div>' +
    '<div class="acts"><button class="btn gh" data-act="exportExcel">' + ic('download') + 'Excel</button><button class="btn gh" data-act="printLog">' + ic('print') + 'طباعة</button></div></div>' +
    '<div class="card filters"><div class="chips" style="margin-bottom:12px">' + [['', 'الكل'], ['neg', 'المخالفات'], ['pos', 'السلوك الإيجابي']].map(function (x) { return '<button class="chip' + (f.kind === x[0] ? ' on' : '') + '" data-act="logKind" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div><div class="row">' +
    '<div class="fld"><label class="lbl">بحث</label><input class="inp" data-bind="f.q" data-re="results" placeholder="اسم، سلوك، ملاحظة…" value="' + esc(f.q) + '"></div>' +
    '<div class="fld"><label class="lbl">الصف</label><select class="inp" data-bind="f.cls" data-re="view">' + opt('', 'كل الصفوف', f.cls) + d.classes.map(function (c) { return opt(c, c, f.cls); }).join('') + '</select></div>' +
    '<div class="fld"><label class="lbl">الطالب</label><select class="inp" data-bind="f.studentId" data-re="results"' + (!f.cls ? ' disabled' : '') + '>' + opt('', f.cls ? 'كل الطلاب' : 'اختر الصف أولًا', f.studentId) + cs.map(function (s) { return opt(s.id, s.name, f.studentId); }).join('') + '</select></div>' +
    (isAdmin() ? '<div class="fld"><label class="lbl">المعلم</label><select class="inp" data-bind="f.teacherId" data-re="results">' + opt('', 'كل المعلمين', f.teacherId) + opt('admin', 'مدير النظام', f.teacherId) + d.teachers.slice().sort(function (a, b) { return sortAr(a.name, b.name); }).map(function (t) { return opt(t.id, t.name, f.teacherId); }).join('') + '</select></div>' : '') +
    '<div class="fld"><label class="lbl">النوع</label><select class="inp" data-bind="f.typeId" data-re="results">' + opt('', 'الكل', f.typeId) + types.map(function (t) { return opt(t.id, t.name, f.typeId); }).join('') + '</select></div>' +
    (f.kind !== 'pos' ? '<div class="fld"><label class="lbl">الدرجة</label><select class="inp" data-bind="f.level" data-re="results">' + opt('', 'كل الدرجات', f.level) + PORTAL.LEVELS.map(function (l) { return opt(l, l, f.level); }).join('') + '</select></div>' : '') +
    '</div><div class="ffoot"><div class="chips">' + RANGES.map(function (r) { return '<button class="chip' + (f.range === r[0] ? ' on' : '') + '" data-act="logRange" data-v="' + r[0] + '">' + r[1] + '</button>'; }).join('') + '</div>' +
    '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' + (f.range === 'custom' ? '<input type="date" class="inp" style="width:auto;min-height:38px" data-bind="f.from" data-re="results" value="' + esc(f.from) + '"><span>إلى</span><input type="date" class="inp" style="width:auto;min-height:38px" data-bind="f.to" data-re="results" value="' + esc(f.to) + '">' : '') +
    '<select class="inp" style="width:auto;min-height:38px" data-bind="f.sort" data-re="results">' + [['new', 'الأحدث'], ['old', 'الأقدم'], ['class', 'حسب الصف'], ['student', 'حسب الطالب'], ['type', 'حسب النوع']].map(function (o) { return opt(o[0], 'ترتيب: ' + o[1], f.sort); }).join('') + '</select>' +
    '<button class="btn gh sm" data-act="clearFilters">' + ic('x') + 'مسح</button></div></div></div><div id="results">' + resultsHTML() + '</div>';
}
function resultsHTML() {
  var list = filtered(), f = state.f, neg = list.filter(function (v) { return kindOf(v) === 'neg'; }), pos = list.length - neg.length;
  var st = {}; list.forEach(function (v) { st[v.studentId] = 1; });
  var shown = list.slice(0, f.limit);
  return '<div class="kpis"><div class="card kpi"><span class="ic neg">' + ic('alert') + '</span><b>' + neg.length + '</b><span>مخالفة</span></div><div class="card kpi"><span class="ic pos">' + ic('star') + '</span><b>' + pos + '</b><span>سلوك إيجابي</span></div>' +
    '<div class="card kpi"><span class="ic acc">' + ic('users') + '</span><b>' + Object.keys(st).length + '</b><span>طالبًا</span></div><div class="card kpi"><span class="ic gold">' + ic('flame') + '</span><b>' + neg.filter(function (v) { return v.level === 'جسيمة'; }).length + '</b><span>مخالفة جسيمة</span></div></div>' +
    '<div class="card"><div class="tw-wrap"><table class="tbl resp"><thead><tr><th>التاريخ</th><th>الطالب</th><th>الصف</th><th>السلوك</th><th>التصنيف</th><th>المعلم</th><th>الإجراء</th><th></th></tr></thead><tbody>' +
    (shown.length ? shown.map(function (v) {
      var pend = isPending(v.id), can = !pend && (isAdmin() || v.teacherId === myId());
      return '<tr><td data-l="التاريخ">' + esc(fshort(v.date)) + (v.period ? '<span class="sub">' + esc(normPeriod(v.period)) + '</span>' : '') + '</td>' +
        '<td class="main clickable" data-act="openStudent" data-id="' + esc(v.studentId) + '"><b style="font-weight:600">' + esc(v.studentName) + '</b>' + (pend ? ' <span class="badge lv-بسيطة">بانتظار الإرسال</span>' : '') + '</td>' +
        '<td data-l="الصف"><span class="tag">' + esc(v['class']) + '</span></td><td data-l="السلوك">' + esc(v.typeName) + (v.notes ? '<span class="sub">📝 ' + esc(v.notes) + '</span>' : '') + '</td>' +
        '<td>' + lvBadge(v) + '</td><td data-l="المعلم">' + esc(v.teacherName) + '</td><td data-l="الإجراء">' + esc(v.action || '—') + '</td>' +
        '<td class="a">' + (can ? '<button class="ib del" data-act="delV" data-id="' + esc(v.id) + '" title="حذف">' + ic('trash') + '</button>' : '') + '</td></tr>';
    }).join('') : '<tr><td colspan="8"><div class="empty">' + ic('search') + '<div>لا توجد سجلات مطابقة</div></div></td></tr>') +
    '</tbody></table></div><div class="lfoot"><span>عرض ' + shown.length + ' من ' + list.length + '</span>' + (list.length > shown.length ? '<button class="btn gh sm" data-act="more">عرض المزيد</button>' : '<span></span>') + '</div></div>';
}
function renderResults() { var r = $('#results'); if (r) r.innerHTML = resultsHTML(); }
function exportExcel(list, name) {
  list = list || filtered();
  if (!list.length) return toast('لا توجد بيانات للتصدير', 'err');
  loadScript(XLSX_URL).then(function () {
    var rows = list.map(function (v, i) { return { 'م': i + 1, 'التاريخ': v.date, 'اليوم': DAYS[pdate(v.date).getDay()], 'الحصة': normPeriod(v.period), 'اسم الطالب': v.studentName, 'الصف': v['class'], 'النوع': kindOf(v) === 'pos' ? 'إيجابي' : 'مخالفة', 'السلوك': v.typeName, 'الدرجة': v.level, 'النقاط': (kindOf(v) === 'pos' ? 1 : -1) * (+v.points || 1), 'المعلم': v.teacherName, 'الإجراء المتخذ': v.action, 'ملاحظات': v.notes }; });
    var ws = XLSX.utils.json_to_sheet(rows);
    ws['!cols'] = [5, 12, 10, 14, 30, 8, 9, 32, 9, 7, 26, 22, 30].map(function (w) { return { wch: w }; });
    var wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] };
    XLSX.utils.book_append_sheet(wb, ws, 'السجل');
    XLSX.writeFile(wb, (name || 'سجل-السلوك') + '-' + today() + '.xlsx');
  }).catch(function (e) { toast(e.message, 'err'); });
}
/* ==================== لوحة الشرف ==================== */
function honorData(range) {
  var b = rangeBounds(range), d = D(), m = {};
  vIndex().all.forEach(function (v) {
    if (v.date < b[0] || v.date > b[1]) return;
    var x = m[v.studentId] || (m[v.studentId] = { id: v.studentId, pos: 0, neg: 0, n: 0 });
    if (kindOf(v) === 'pos') { x.pos += (+v.points || 1); x.n++; } else x.neg += (+v.points || 1);
  });
  var students = Object.keys(m).map(function (k) { var s = byId(d.students, k); return s && m[k].pos > 0 ? { s: s, pos: m[k].pos, neg: m[k].neg, n: m[k].n, net: m[k].pos - m[k].neg } : null; })
    .filter(Boolean).sort(function (a, b) { return b.net - a.net || b.pos - a.pos || sortAr(a.s.name, b.s.name); });
  var classes = d.classes.map(function (c) {
    var st = studentsIn(c); if (!st.length) return null;
    var pos = 0, neg = 0; st.forEach(function (s) { var x = m[s.id]; if (x) { pos += x.pos; neg += x.neg; } });
    var avg = Math.round(st.reduce(function (a, s) { return a + scoreOf(s.id).score; }, 0) / st.length);
    return { c: c, avg: avg, pos: pos, neg: neg, per: Math.round((pos - neg) / st.length * 10) / 10 };
  }).filter(Boolean).sort(function (a, b) { return b.per - a.per || b.avg - a.avg; });
  return { students: students, classes: classes };
}
var HR = [['week', 'هذا الأسبوع'], ['month', 'هذا الشهر'], ['term', 'هذا الفصل'], ['all', 'كل الأوقات']];
function vHonor() {
  var r = state.honor.range, h = honorData(r), top = h.students.slice(0, 10);
  var pod = function (x, i) {
    if (!x) return '<div></div>';
    return '<div class="card pd p' + (i + 1) + ' clickable" data-act="openStudent" data-id="' + esc(x.s.id) + '"><div class="medal">' + (i + 1) + '</div><b>' + esc(x.s.name) + '</b><span class="tag" style="margin-top:4px">' + esc(x.s['class']) + '</span><div class="pts">' + sn('+' + x.pos) + '</div><small class="mut">' + x.n + ' سلوك إيجابي</small></div>';
  };
  return '<div class="ph"><div><h1>لوحة الشرف</h1><p>نحتفي بالطلاب المتميزين — الترتيب حسب صافي النقاط (الإيجابي ناقص المخالفات)</p></div>' +
    '<div class="acts"><button class="btn gh" data-act="displayMode">' + ic('tv') + 'وضع العرض على الشاشة</button></div></div>' +
    '<div class="chips" style="margin-bottom:18px">' + HR.map(function (x) { return '<button class="chip' + (r === x[0] ? ' on' : '') + '" data-act="honorRange" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
    (top.length ? '<div class="podium">' + pod(top[1], 1) + pod(top[0], 0) + pod(top[2], 2) + '</div>' : '<div class="card empty" style="margin-bottom:18px">' + ic('trophy') + '<div>لم يُسجَّل سلوك إيجابي في هذه الفترة بعد — ابدأ بتسجيل أول إشادة!</div></div>') +
    '<div class="grid2"><div class="card pad"><h3>' + ic('star') + 'المراكز 4 – 10</h3>' + (top.length > 3 ? '<ul class="plist">' + top.slice(3).map(function (x, i) {
      return '<li class="clickable" data-act="openStudent" data-id="' + esc(x.s.id) + '"><span class="av">' + (i + 4) + '</span><span class="nm"><b>' + esc(x.s.name) + '</b><small>الصف ' + esc(x.s['class']) + ' · ' + x.n + ' سلوك إيجابي</small></span><b style="color:var(--pos)">' + sn('+' + x.net) + '</b>' +
        '<button class="ib" data-act="printDoc" data-doc="cert" data-id="' + esc(x.s.id) + '" title="شهادة تقدير">' + ic('print') + '</button></li>';
    }).join('') + '</ul>' : '<div class="empty">لا يوجد بعد</div>') +
    (top.length ? '<button class="btn gh sm" style="margin-top:12px" data-act="printCerts">' + ic('print') + 'طباعة شهادات العشرة الأوائل</button>' : '') + '</div>' +
    '<div class="card pad"><h3>' + ic('grid') + 'ترتيب الصفوف<span class="sp mut" style="font-size:12px;font-weight:400">صافي النقاط لكل طالب</span></h3>' +
    (h.classes.length ? '<ul class="plist">' + h.classes.map(function (c, i) {
      return '<li><span class="av" style="' + (i < 3 ? 'background:var(--gold-bg);color:var(--gold)' : '') + '">' + (i + 1) + '</span><span class="nm"><b>الصف ' + esc(c.c) + '</b><small>متوسط الرصيد ' + c.avg + ' · ' + sn('+' + c.pos + ' / −' + c.neg) + '</small></span><b style="color:' + (c.per >= 0 ? 'var(--pos)' : 'var(--neg)') + '">' + sn((c.per > 0 ? '+' : '') + c.per) + '</b></li>';
    }).join('') + '</ul>' : '<div class="empty">لا توجد صفوف</div>') + '</div></div>';
}
var dispTimer = null;
function displayMode() {
  var h = honorData(state.honor.range), slide = 0;
  var el = document.createElement('div'); el.className = 'display';
  var title = (HR.filter(function (x) { return x[0] === state.honor.range; })[0] || ['', ''])[1];
  var draw = function () {
    var body;
    if (slide === 0) body = '<div class="dcards">' + h.students.slice(0, 5).map(function (x, i) { return '<div class="dcard"><div class="rk">' + (i + 1) + '</div><b>' + esc(x.s.name) + '</b><div style="opacity:.75">الصف ' + esc(x.s['class']) + '</div><div class="pts">' + sn('+' + x.pos) + '</div></div>'; }).join('') + '</div>';
    else body = '<div class="dcards">' + h.classes.slice(0, 5).map(function (c, i) { return '<div class="dcard"><div class="rk">' + (i + 1) + '</div><b>الصف ' + esc(c.c) + '</b><div style="opacity:.75">متوسط الرصيد ' + c.avg + '</div><div class="pts">' + sn((c.per > 0 ? '+' : '') + c.per) + '</div></div>'; }).join('') + '</div>';
    el.innerHTML = '<button class="close" data-act="closeDisplay">إغلاق ✕</button><div class="dh">' + markHTML() + '<div><h1>' + (slide === 0 ? 'نجوم السلوك المتميز' : 'أفضل الصفوف') + ' — ' + esc(title) + '</h1><small>' + esc(schoolName()) + '</small></div></div><div class="dbody">' + (body.indexOf('dcard') > 0 ? body : '<p style="font-size:3vh;opacity:.7">لا توجد بيانات بعد</p>') + '</div>';
  };
  draw(); document.body.appendChild(el);
  try { if (el.requestFullscreen) el.requestFullscreen().catch(function () {}); } catch (e) {}
  dispTimer = setInterval(function () { slide = 1 - slide; draw(); }, 12000);
}
function closeDisplay() { clearInterval(dispTimer); var el = $('.display'); if (el) el.remove(); try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {} if (state.dirty) { state.dirty = false; safeRender(); } }
/* ==================== التنبيهات وملفات الحالة (المدير) ==================== */
function caseCardHTML(c) {
  var e = []; try { e = JSON.parse(c.entries || '[]'); } catch (x) {}
  return '<div class="card case" data-act="caseOpen" data-id="' + esc(c.id) + '" style="margin-bottom:10px"><div class="top2"><b>' + esc(c.studentName) + ' <span class="tag">' + esc(c['class']) + '</span></b>' +
    (c.status === 'closed' ? '<span class="badge b-pos">مغلقة</span>' : '<span class="badge lv-متوسطة">مفتوحة</span>') + '</div>' +
    '<div class="mut" style="font-size:13px">' + esc(c.reason || 'بدون سبب محدد') + '</div><div class="mut" style="font-size:12px">' + ic('cal') + ' فُتحت ' + esc(fshort(c.openedAt)) + (c.closedAt ? ' · أُغلقت ' + esc(fshort(c.closedAt)) : '') + ' · ' + e.length + ' متابعة</div></div>';
}
function vCases() {
  var o = state.cases, alerts = ladderAlerts(), cases = (D().cases || []).slice().sort(function (a, b) { return String(b.openedAt).localeCompare(a.openedAt); });
  var openN = cases.filter(function (c) { return c.status !== 'closed'; }).length;
  var body;
  if (o.tab === 'alerts') {
    body = '<div class="card">' + (alerts.length ? alerts.map(function (a) { return alertRowHTML(a.st, a.x); }).join('') : '<div class="empty">' + ic('check') + '<div>لا توجد تنبيهات بانتظار إجراء — كل شيء تحت السيطرة</div></div>') + '</div>' +
      '<p class="mut" style="font-size:13px">التنبيهات تُحسب تلقائيًا من «سلّم الإجراءات». الضغط على «تم الإجراء» يخفي التنبيه حتى يبلغ الطالب الحد التالي. يمكنك تعديل السلّم من <a data-act="admTab" data-v="ladder" style="cursor:pointer">الإدارة ← سلّم الإجراءات</a>.</p>';
  } else {
    var list = cases.filter(function (c) { return o.show === 'all' || (o.show === 'open' ? c.status !== 'closed' : c.status === 'closed'); });
    body = '<div class="chips" style="margin-bottom:14px">' + [['open', 'المفتوحة'], ['closed', 'المغلقة'], ['all', 'الكل']].map(function (x) { return '<button class="chip' + (o.show === x[0] ? ' on' : '') + '" data-act="caseShow" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      (list.length ? '<div class="sgrid" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">' + list.map(caseCardHTML).join('') + '</div>' : '<div class="card empty">' + ic('folder') + '<div>لا توجد ملفات حالة هنا. افتح ملفًا من صفحة الطالب أو من التنبيهات.</div></div>');
  }
  return '<div class="ph"><div><h1>التنبيهات والحالات</h1><p>' + alerts.length + ' تنبيه بانتظار إجراء · ' + openN + ' حالة مفتوحة</p></div></div>' +
    '<div class="tabs"><button class="' + (o.tab === 'alerts' ? 'on' : '') + '" data-act="casesTab" data-v="alerts">' + ic('bell') + 'تنبيهات سلّم الإجراءات (' + alerts.length + ')</button><button class="' + (o.tab === 'cases' ? 'on' : '') + '" data-act="casesTab" data-v="cases">' + ic('folder') + 'ملفات الحالة (' + openN + ')</button></div>' + body;
}
function ackAlert(sid, ruleId, level) {
  var s = byId(D().students, sid);
  openModal('تسجيل تنفيذ الإجراء', '<p style="margin-top:0">الطالب: <b>' + esc(s ? s.name : '') + '</b></p><div class="fld"><label>ملاحظة (اختياري)</label><input class="inp" id="ackNote" placeholder="مثال: تم الاتصال بولي الأمر صباحًا"></div>',
    'تم الإجراء', function () {
      return call('ackAlert', { studentId: sid, ruleId: ruleId, level: level, note: $('#ackNote').value }).then(function () { closeModal(); toast('تم تسجيل الإجراء'); return sync({ force: true }); }).catch(function (e) { toast(e.message, 'err'); });
    }, { icon: 'check' });
}
function openCase(sid) {
  var ex = (D().cases || []).filter(function (c) { return c.studentId === sid && c.status !== 'closed'; })[0];
  if (ex) return caseModal(ex.id);
  var s = byId(D().students, sid);
  openModal('فتح ملف حالة — ' + (s ? s.name : ''), '<div class="fld"><label>سبب فتح الملف</label><textarea class="inp" id="caseReason" placeholder="مثال: تكرار المخالفات المتوسطة وتراجع الانضباط"></textarea></div>',
    'فتح الملف', function () {
      var b = $('[data-act=modalSave]'); busy(b, true);
      return call('saveCase', { studentId: sid, reason: $('#caseReason').value }).then(function (r) { return sync({ force: true }).then(function () { caseModal(r['case'].id); }); }).catch(function (e) { busy(b, false); toast(e.message, 'err'); });
    }, { icon: 'folder' });
}
function caseModal(id) {
  var c = byId(D().cases, id); if (!c) return toast('الحالة غير موجودة', 'err');
  var e = []; try { e = JSON.parse(c.entries || '[]'); } catch (x) {}
  e.sort(function (a, b) { return String(b.date).localeCompare(a.date); });
  var closed = c.status === 'closed';
  openModal('ملف حالة: ' + c.studentName,
    '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px"><span class="tag">الصف ' + esc(c['class']) + '</span>' + (closed ? '<span class="badge b-pos">مغلقة ' + esc(fshort(c.closedAt)) + '</span>' : '<span class="badge lv-متوسطة">مفتوحة منذ ' + esc(fshort(c.openedAt)) + '</span>') +
    '<a class="sp" style="margin-inline-start:auto;cursor:pointer" data-act="openStudent" data-id="' + esc(c.studentId) + '">ملف الطالب ←</a></div>' +
    '<div class="fld"><label>سبب الفتح</label><textarea class="inp" id="cReason" rows="2">' + esc(c.reason) + '</textarea></div>' +
    (closed ? '<div class="help" style="margin-bottom:12px"><b>النتيجة:</b> ' + esc(c.outcome || '—') + '</div>' : '') +
    '<h4 style="margin:6px 0 8px">المتابعات (' + e.length + ')</h4>' +
    (e.length ? '<ul class="tl">' + e.map(function (x) { var d = pdate(x.date); return '<li><div class="dt"><b>' + d.getDate() + '</b>' + MONTHS[d.getMonth()] + '</div><div class="bd"><div class="t">' + esc(x.type) + '</div><div style="white-space:pre-wrap">' + esc(x.text) + '</div></div><button class="ib del" data-act="delEntry" data-case="' + esc(c.id) + '" data-id="' + esc(x.id) + '">' + ic('trash') + '</button></li>'; }).join('') + '</ul>' : '<p class="mut">لا توجد متابعات بعد</p>') +
    (!closed ? '<div class="card pad" style="margin-top:12px;background:var(--bg2);box-shadow:none"><b style="display:block;margin-bottom:8px">إضافة متابعة</b><div class="row"><div class="fld"><label>النوع</label><select class="inp" id="eType">' + ENTRY_TYPES.map(function (t) { return opt(t, t, ''); }).join('') + '</select></div><div class="fld"><label>التاريخ</label><input class="inp" type="date" id="eDate" value="' + today() + '"></div></div>' +
      '<div class="fld"><label>التفاصيل</label><textarea class="inp" id="eText" rows="3"></textarea></div><button class="btn pri sm" data-act="addEntry" data-id="' + esc(c.id) + '">' + ic('plus') + 'إضافة</button></div>' +
      '<div class="fld" style="margin-top:14px"><label>نتيجة المتابعة (عند الإغلاق)</label><input class="inp" id="cOutcome" placeholder="مثال: تحسّن واضح في الانضباط"></div>' : ''),
    'حفظ السبب', function () {
      return call('saveCase', { id: c.id, reason: $('#cReason').value }).then(function () { toast('تم الحفظ'); return sync({ force: true }); }).catch(function (er) { toast(er.message, 'err'); });
    }, { wide: true, noFocus: true, icon: 'check', extra: closed ? '<button class="btn gh" data-act="caseStatus" data-id="' + esc(c.id) + '" data-v="open">إعادة فتح</button><button class="btn dg" data-act="caseDel" data-id="' + esc(c.id) + '">' + ic('trash') + 'حذف الملف</button>' : '<button class="btn pos" data-act="caseStatus" data-id="' + esc(c.id) + '" data-v="closed">' + ic('check') + 'إغلاق الحالة</button>' });
}
/* ==================== الإدارة ==================== */
var ADM = [['teachers', 'users', 'المعلمون'], ['students', 'user', 'الطلاب'], ['classes', 'grid', 'الصفوف'], ['types', 'tag', 'أنواع السلوك'], ['ladder', 'ladder', 'سلّم الإجراءات'], ['templates', 'msg', 'رسائل واتساب'], ['brand', 'palette', 'الهوية والمظهر'], ['import', 'upload', 'الاستيراد'], ['settings', 'gear', 'الإعدادات']];
function vAdmin() {
  var t = state.adm.tab, d = D();
  var body = { teachers: aTeachers, students: aStudents, classes: aClasses, types: aTypes, ladder: aLadder, templates: aTemplates, brand: aBrand, import: aImport, settings: aSettings }[t] || aTeachers;
  return '<div class="ph"><div><h1>الإدارة</h1><p>' + d.teachers.length + ' معلمًا · ' + d.classes.length + ' صفًا · ' + d.students.length + ' طالبًا</p></div></div>' +
    '<div class="adm"><nav class="card anav">' + ADM.map(function (x) { return '<button class="' + (t === x[0] ? 'on' : '') + '" data-act="admTab" data-v="' + x[0] + '">' + ic(x[1]) + x[2] + '</button>'; }).join('') + '</nav><div>' + body() + '</div></div>';
}
/* ---------- المعلمون ---------- */
function aTeachers() {
  var q = PORTAL.key(state.adm.q), d = D();
  var list = d.teachers.filter(function (t) { return !q || PORTAL.key(t.name + ' ' + t.classes.join(' ')).indexOf(q) >= 0; }).sort(function (a, b) { return sortAr(a.name, b.name); });
  var old = d.teachers.filter(function (t) { return !PORTAL.isValidPin(t.pin); }).length;
  return (old ? '<div class="banner rules">' + ic('key') + '<span><b>' + old + ' معلمين</b> أرقامهم السرية بالصيغة القديمة. الصيغة الجديدة: 5 خانات (4 أرقام + حرف إنجليزي صغير).</span><button class="btn neg sm" data-act="regenPins" data-v="old">توليد أرقام جديدة لهم</button></div>' : '') +
    '<div class="card"><div class="toolbar" style="padding:14px 16px;margin:0;border-bottom:1px solid var(--line)"><input class="inp" data-bind="adm.q" data-re="view" placeholder="بحث عن معلم أو صف…" value="' + esc(state.adm.q) + '">' +
    '<button class="btn gh sm" data-act="togglePins">' + ic('key') + (state.adm.showPins ? 'إخفاء الأرقام' : 'إظهار الأرقام') + '</button>' +
    '<button class="btn gh sm" data-act="printPins">' + ic('print') + 'بطاقات الدخول</button>' +
    '<button class="btn gh sm" data-act="regenPins" data-v="all">' + ic('refresh') + 'تجديد كل الأرقام</button>' +
    '<button class="btn pri sm" data-act="editTeacher">' + ic('plus') + 'معلم جديد</button></div>' +
    '<div class="tw-wrap"><table class="tbl resp"><thead><tr><th>اسم المعلم</th><th>الصفوف</th><th>الرقم السري</th><th>الهاتف</th><th></th></tr></thead><tbody>' +
    (list.length ? list.map(function (t) {
      return '<tr><td class="main">' + esc(t.name) + '</td><td data-l="الصفوف">' + (t.classes.length ? t.classes.map(function (c) { return '<span class="tag" style="margin:1px">' + esc(c) + '</span>'; }).join('') : '<span class="badge lv-متوسطة">غير مرتبط</span>') + '</td>' +
        '<td data-l="الرقم السري"><span class="pin">' + (state.adm.showPins ? esc(t.pin) : '•••••') + '</span>' + (PORTAL.isValidPin(t.pin) ? '' : ' <span class="badge lv-جسيمة">قديم</span>') + '</td><td data-l="الهاتف" dir="ltr" style="text-align:right">' + esc(t.phone || '—') + '</td>' +
        '<td class="a"><button class="ib" data-act="editTeacher" data-id="' + esc(t.id) + '">' + ic('edit') + '</button><button class="ib del" data-act="delTeacher" data-id="' + esc(t.id) + '">' + ic('trash') + '</button></td></tr>';
    }).join('') : '<tr><td colspan="5"><div class="empty">' + ic('users') + '<div>لا يوجد معلمون — أضفهم أو استوردهم من ملف Excel</div></div></td></tr>') + '</tbody></table></div></div>';
}
function editTeacher(id) {
  var t = id ? byId(D().teachers, id) : { name: '', pin: PORTAL.randomPin(), classes: [], phone: '' };
  var groups = {}; D().classes.forEach(function (c) { var g = (c.match(/^\d+/) || ['أخرى'])[0]; (groups[g] = groups[g] || []).push(c); });
  openModal(id ? 'تعديل بيانات المعلم' : 'معلم جديد',
    '<div class="fld"><label>اسم المعلم</label><input class="inp" id="mTN" value="' + esc(t.name) + '"></div>' +
    '<div class="row"><div class="fld"><label>الرقم السري (4 أرقام + حرف إنجليزي صغير)</label><div style="display:flex;gap:6px"><input class="inp" id="mTP" maxlength="5" autocapitalize="none" dir="ltr" style="letter-spacing:4px;font-weight:600" value="' + esc(t.pin) + '"><button class="btn gh" type="button" data-act="genPin" title="توليد">' + ic('refresh') + '</button></div></div>' +
    '<div class="fld"><label>الهاتف (اختياري)</label><input class="inp" id="mTH" inputmode="tel" dir="ltr" value="' + esc(t.phone || '') + '"></div></div>' +
    '<div class="lbl" style="margin-bottom:6px">الصفوف التي يدرّسها</div>' + (Object.keys(groups).map(function (g) {
      return '<div class="mut" style="font-size:12px;margin:8px 0 5px">' + (g === 'أخرى' ? 'صفوف أخرى' : 'الصف ' + esc(g)) + '</div><div class="checks">' + groups[g].map(function (c) { return '<label class="check"><input type="checkbox" name="tcls" value="' + esc(c) + '"' + (t.classes.indexOf(c) >= 0 ? ' checked' : '') + '>' + esc(c) + '</label>'; }).join('') + '</div>';
    }).join('') || '<p class="help">لا توجد صفوف بعد — أضفها من تبويب «الصفوف» أو باستيراد الطلاب.</p>') +
    '<input class="inp" id="mTX" style="margin-top:10px" placeholder="صفوف إضافية غير موجودة (مثال: 7/4، 6/5)">',
    'حفظ', function () {
      var classes = $$('input[name=tcls]:checked').map(function (x) { return x.value; }).concat(PORTAL.splitList($('#mTX').value));
      return adminCall('saveTeacher', { id: id || '', name: $('#mTN').value, pin: $('#mTP').value, phone: $('#mTH').value, classes: classes }, 'تم حفظ بيانات المعلم');
    });
}
function printPins() {
  var list = D().teachers.slice().sort(function (a, b) { return sortAr(a.name, b.name); });
  if (!list.length) return toast('لا يوجد معلمون', 'err');
  var url = location.href.split('#')[0].split('?')[0];
  printDocs('<div class="pdoc">' + pHead() + '<h1>بطاقات دخول المعلمين</h1><p>رابط المنصة: <b dir="ltr">' + esc(url) + '</b></p><div class="pcards">' + list.map(function (t) {
    return '<div class="pcard"><b>' + esc(t.name) + '</b><br>الرقم السري: <b style="font-size:17px;letter-spacing:3px" dir="ltr">' + esc(t.pin) + '</b><br><small>الصفوف: ' + esc(t.classes.join('، ')) + '</small></div>';
  }).join('') + '</div><p style="margin-top:14px;font-size:11px">الحرف في الرقم السري إنجليزي صغير. يمكن إضافة المنصة إلى الشاشة الرئيسية للجوال لتعمل كتطبيق.</p></div>');
}
/* ---------- الطلاب ---------- */
function aStudents() {
  var a = state.adm, q = PORTAL.key(a.q), d = D();
  var list = d.students.filter(function (s) { return (!a.cls || s['class'] === a.cls) && (!q || PORTAL.key(s.name).indexOf(q) >= 0); }).sort(function (x, y) { return PORTAL.classSort(x['class'], y['class']) || sortAr(x.name, y.name); });
  var shown = list.slice(0, 300);
  return '<div class="card"><div class="toolbar" style="padding:14px 16px;margin:0;border-bottom:1px solid var(--line)"><select class="inp" data-bind="adm.cls" data-re="view">' + opt('', 'كل الصفوف', a.cls) + d.classes.map(function (c) { return opt(c, 'الصف ' + c, a.cls); }).join('') + '</select>' +
    '<input class="inp" data-bind="adm.q" data-re="view" placeholder="بحث بالاسم…" value="' + esc(a.q) + '">' +
    (a.cls ? '<button class="btn dg sm" data-act="delClassStudents">' + ic('trash') + 'حذف طلاب ' + esc(a.cls) + '</button>' : '') +
    '<button class="btn pri sm" data-act="editStudent">' + ic('plus') + 'طالب جديد</button></div>' +
    '<div class="tw-wrap"><table class="tbl resp"><thead><tr><th>اسم الطالب</th><th>الصف</th><th>ولي الأمر</th><th>هاتف ولي الأمر</th><th>الرصيد</th><th></th></tr></thead><tbody>' +
    (shown.length ? shown.map(function (s) {
      return '<tr><td class="main clickable" data-act="openStudent" data-id="' + esc(s.id) + '"><b style="font-weight:600">' + esc(s.name) + '</b></td><td data-l="الصف"><span class="tag">' + esc(s['class']) + '</span></td><td data-l="ولي الأمر">' + esc(s.guardian || '—') + '</td>' +
        '<td data-l="الهاتف" dir="ltr" style="text-align:right">' + esc(s.phone || '—') + '</td><td data-l="الرصيد"><b style="color:' + scoreColor(scoreOf(s.id).score) + '">' + Math.round(scoreOf(s.id).score) + '</b></td>' +
        '<td class="a"><button class="ib" data-act="editStudent" data-id="' + esc(s.id) + '">' + ic('edit') + '</button><button class="ib del" data-act="delStudent" data-id="' + esc(s.id) + '">' + ic('trash') + '</button></td></tr>';
    }).join('') : '<tr><td colspan="6"><div class="empty">' + ic('user') + '<div>لا يوجد طلاب — استوردهم من تبويب «الاستيراد»</div></div></td></tr>') +
    '</tbody></table></div><div class="lfoot"><span>' + list.length + ' طالبًا' + (list.length > shown.length ? ' (يُعرض أول 300)' : '') + '</span></div></div>';
}
function editStudent(id) {
  var s = id ? byId(D().students, id) : { name: '', 'class': state.adm.cls || '', guardian: '', phone: '' };
  openModal(id ? 'تعديل بيانات الطالب' : 'طالب جديد',
    '<div class="fld"><label>اسم الطالب</label><input class="inp" id="mSN" value="' + esc(s.name) + '"></div>' +
    '<div class="fld"><label>الصف</label><input class="inp" id="mSC" list="clsL" value="' + esc(s['class']) + '" placeholder="مثال: 7/1"><datalist id="clsL">' + D().classes.map(function (c) { return '<option value="' + esc(c) + '">'; }).join('') + '</datalist></div>' +
    '<div class="row"><div class="fld"><label>اسم ولي الأمر</label><input class="inp" id="mSG" value="' + esc(s.guardian || '') + '"></div><div class="fld"><label>هاتف ولي الأمر (للواتساب)</label><input class="inp" id="mSP" inputmode="tel" dir="ltr" placeholder="9xxxxxxx" value="' + esc(s.phone || '') + '"></div></div>',
    'حفظ', function () { return adminCall('saveStudent', { id: id || '', name: $('#mSN').value, 'class': $('#mSC').value, guardian: $('#mSG').value, phone: $('#mSP').value }, 'تم حفظ بيانات الطالب'); });
}
/* ---------- الصفوف ---------- */
function aClasses() {
  var d = D();
  return '<div class="card pad"><h3>' + ic('grid') + 'الصفوف<button class="btn pri sm sp" data-act="editClass">' + ic('plus') + 'صف جديد</button></h3>' +
    (d.classes.length ? '<div class="sgrid" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">' + d.classes.map(function (c) {
      var st = studentsIn(c), nt = d.teachers.filter(function (t) { return t.classes.indexOf(c) >= 0; }).length;
      var avg = st.length ? Math.round(st.reduce(function (a, s) { return a + scoreOf(s.id).score; }, 0) / st.length) : 100;
      return '<div class="card pad" style="box-shadow:none"><div style="display:flex;align-items:center;gap:10px">' + ringHTML(avg, 48, 5) + '<div><b style="font-size:20px">' + esc(c) + '</b><div class="mut" style="font-size:12px">' + st.length + ' طالبًا · ' + nt + ' معلمين</div></div></div>' +
        '<div style="display:flex;gap:4px;margin-top:10px"><button class="btn gh sm" data-act="viewClass" data-v="' + esc(c) + '">الطلاب</button><button class="ib" data-act="editClass" data-v="' + esc(c) + '">' + ic('edit') + '</button><button class="ib del" data-act="delClass" data-v="' + esc(c) + '">' + ic('trash') + '</button></div></div>';
    }).join('') + '</div>' : '<div class="empty">' + ic('grid') + '<div>لا توجد صفوف بعد</div></div>') + '</div>';
}
function editClass(old) {
  openModal(old ? 'إعادة تسمية الصف ' + old : 'صف جديد', '<div class="fld"><label>اسم الصف</label><input class="inp" id="mCN" value="' + esc(old || '') + '" placeholder="مثال: 7/1"></div>' + (old ? '<p class="help">يتحدّث الاسم تلقائيًا لدى الطلاب والمعلمين والسجلات.</p>' : ''),
    'حفظ', function () { return adminCall('saveClass', { oldName: old || '', name: $('#mCN').value }, 'تم حفظ الصف'); });
}
/* ---------- أنواع السلوك ---------- */
function aTypes() {
  var k = state.adm.typeKind, list = typesOf(k), cnt = {};
  vIndex().all.forEach(function (v) { cnt[v.typeId] = (cnt[v.typeId] || 0) + 1; });
  var L = PORTAL.LEVELS;
  list.sort(function (a, b) { return L.indexOf(a.level) - L.indexOf(b.level) || sortAr(a.name, b.name); });
  return '<div class="tabs"><button class="' + (k === 'neg' ? 'on' : '') + '" data-act="typeKind" data-v="neg">' + ic('alert') + 'المخالفات</button><button class="' + (k === 'pos' ? 'on' : '') + '" data-act="typeKind" data-v="pos">' + ic('star') + 'السلوك الإيجابي</button></div>' +
    '<div class="card"><div class="toolbar" style="padding:14px 16px;margin:0;border-bottom:1px solid var(--line)"><span class="mut" style="flex:1">' + (k === 'neg' ? 'تُخصم نقاط المخالفة من رصيد الطالب (100).' : 'تُضاف نقاط السلوك الإيجابي إلى رصيد الطالب وتُحتسب في لوحة الشرف.') + '</span><button class="btn pri sm" data-act="editType">' + ic('plus') + 'إضافة</button></div>' +
    '<div class="tw-wrap"><table class="tbl resp"><thead><tr><th>' + (k === 'neg' ? 'المخالفة' : 'السلوك الإيجابي') + '</th>' + (k === 'neg' ? '<th>الدرجة</th>' : '') + '<th>النقاط</th><th>مرات التسجيل</th><th></th></tr></thead><tbody>' +
    (list.length ? list.map(function (t) {
      return '<tr><td class="main">' + esc(t.name) + '</td>' + (k === 'neg' ? '<td><span class="badge lv-' + esc(t.level) + '">' + esc(t.level) + '</span></td>' : '') + '<td data-l="النقاط"><b style="color:var(--' + k + ')">' + sn((k === 'neg' ? '−' : '+') + esc(t.points)) + '</b></td><td data-l="مرات التسجيل">' + (cnt[t.id] || 0) + '</td>' +
        '<td class="a"><button class="ib" data-act="editType" data-id="' + esc(t.id) + '">' + ic('edit') + '</button><button class="ib del" data-act="delType" data-id="' + esc(t.id) + '">' + ic('trash') + '</button></td></tr>';
    }).join('') : '<tr><td colspan="5"><div class="empty">لا توجد أنواع بعد</div></td></tr>') + '</tbody></table></div></div>';
}
function editType(id) {
  var k = state.adm.typeKind, t = id ? byId(D().types, id) : { name: '', level: 'بسيطة', points: k === 'pos' ? '1' : '1' };
  openModal(id ? 'تعديل' : (k === 'neg' ? 'مخالفة جديدة' : 'سلوك إيجابي جديد'),
    '<div class="fld"><label>الوصف</label><input class="inp" id="mYN" value="' + esc(t.name) + '"></div><div class="row">' +
    (k === 'neg' ? '<div class="fld"><label>الدرجة</label><select class="inp" id="mYL">' + PORTAL.LEVELS.map(function (l) { return opt(l, l, t.level); }).join('') + '</select></div>' : '') +
    '<div class="fld"><label>النقاط</label><input class="inp" id="mYP" inputmode="numeric" value="' + esc(t.points) + '"></div></div>',
    'حفظ', function () { return adminCall('saveType', { id: id || '', kind: k, name: $('#mYN').value, level: k === 'neg' ? $('#mYL').value : '', points: $('#mYP').value }, 'تم الحفظ'); });
}
/* ---------- سلّم الإجراءات ---------- */
var ladDraft = null;
function aLadder() {
  if (!ladDraft) ladDraft = clone(cfg().ladder || []);
  return '<div class="card pad"><h3>' + ic('ladder') + 'سلّم الإجراءات المتدرج</h3><p class="mut" style="margin-top:-6px">عندما يبلغ الطالب أحد هذه الحدود يظهر تنبيه للإدارة، ويُقترح الإجراء على المعلم فور التسجيل. يتكرر التنبيه عند كل مضاعف للحد (3، 6، 9…).</p>' +
    ladDraft.map(function (r, i) {
      return '<div class="lad-row"><select class="inp" data-lad="' + i + '" data-f="kind">' + opt('count', 'عدد مخالفات', r.kind) + opt('points', 'مجموع النقاط', r.kind) + '</select>' +
        (r.kind === 'count' ? '<select class="inp" data-lad="' + i + '" data-f="level">' + PORTAL.LEVELS.map(function (l) { return opt(l, l, r.level); }).join('') + '</select>' : '<span class="mut" style="font-size:13px">من كل الدرجات</span>') +
        '<input class="inp" inputmode="numeric" data-lad="' + i + '" data-f="count" value="' + esc(r.count) + '" title="الحد">' +
        '<input class="inp wide" data-lad="' + i + '" data-f="action" value="' + esc(r.action) + '" placeholder="الإجراء المطلوب">' +
        '<button class="ib del" data-act="ladDel" data-v="' + i + '">' + ic('trash') + '</button></div>';
    }).join('') +
    '<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn gh" data-act="ladAdd">' + ic('plus') + 'إضافة قاعدة</button><button class="btn gh" data-act="ladReset">استعادة الافتراضي</button><button class="btn pri" data-act="ladSave">' + ic('check') + 'حفظ السلّم</button></div></div>';
}
/* ---------- القوالب ---------- */
function aTemplates() {
  var tp = cfg().templates, ex = { student: 'أحمد بن علي', cls: '7/1', behavior: 'مشاركة متميزة في الحصة', date: fshort(today()), action: 'التواصل مع إدارة المدرسة', teacher: 'المعلم' };
  return '<div class="card pad"><h3>' + ic('msg') + 'قوالب رسائل واتساب لأولياء الأمور</h3><p class="mut" style="margin-top:-6px">الكلمات بين الأقواس تُستبدل تلقائيًا: <span class="tag">{الطالب}</span> <span class="tag">{الصف}</span> <span class="tag">{السلوك}</span> <span class="tag">{التاريخ}</span> <span class="tag">{الإجراء}</span> <span class="tag">{المدرسة}</span></p>' +
    [['pos', 'إشادة بسلوك إيجابي', 'star'], ['neg', 'إبلاغ بمخالفة', 'alert'], ['ladder', 'تنبيه سلّم الإجراءات', 'ladder']].map(function (x) {
      return '<div class="grid2" style="margin:16px 0;align-items:start"><div class="fld" style="margin:0"><label>' + ic(x[2]) + ' ' + x[1] + '</label><textarea class="inp" rows="6" id="tp_' + x[0] + '">' + esc(tp[x[0]]) + '</textarea></div><div><div class="lbl" style="margin-bottom:6px">معاينة</div><div class="tpl-prev">' + esc(fillTpl(tp[x[0]], ex)) + '</div></div></div>';
    }).join('') + '<button class="btn pri" data-act="saveTpl">' + ic('check') + 'حفظ القوالب</button></div>';
}
/* ---------- الهوية ---------- */
function aBrand() {
  var b = brand();
  return '<div class="card pad"><h3>' + ic('palette') + 'الهوية والمظهر</h3>' +
    '<div class="fld"><label>اسم المدرسة</label><input class="inp" id="bSchool" value="' + esc(schoolName()) + '"></div>' +
    '<div class="fld"><label>شعار المدرسة</label><div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">' + markHTML().replace('class="mark"', 'class="mark" style="width:72px;height:72px;border-radius:20px"') +
    '<label class="btn gh">' + ic('upload') + 'رفع شعار<input type="file" id="logoFile" accept="image/*" hidden></label>' + (b.logo ? '<button class="btn dg sm" data-act="logoRemove">إزالة الشعار</button>' : '') + '</div><span class="mut" style="font-size:12px">يُفضّل شعار مربع بخلفية شفافة أو بيضاء. يُصغَّر تلقائيًا.</span></div>' +
    '<div class="fld"><label>لون الهوية</label><div class="swatches">' + ACCENTS.map(function (c) { return '<button class="sw' + ((b.accent || '#4338ca') === c ? ' on' : '') + '" style="background:' + c + '" data-act="accent" data-v="' + c + '" aria-label="' + c + '"></button>'; }).join('') +
    '<label class="sw" style="display:grid;place-items:center;background:conic-gradient(red,yellow,lime,cyan,blue,magenta,red)" title="لون مخصص"><input type="color" id="accCustom" value="' + esc(b.accent || '#4338ca') + '" style="opacity:0;width:1px;height:1px"></label></div></div>' +
    '<button class="btn pri" data-act="saveBrand">' + ic('check') + 'حفظ الهوية</button></div>';
}
/* ---------- الاستيراد ---------- */
var KIND = { teachers: 'المعلمون', students: 'الطلاب', classSheet: 'طلاب صف', types: 'أنواع السلوك', classes: 'الصفوف', links: 'ربط المعلمين بالصفوف', violations: 'سجلات سابقة' };
function aImport() {
  var im = state.imp, p = im.parsed;
  return '<div class="grid2" style="align-items:start"><div class="card pad"><h3>' + ic('upload') + 'استيراد من Excel</h3>' +
    '<label class="drop" id="drop"><input type="file" id="impFile" accept=".xlsx,.xls,.csv" hidden>' + ic('file') + '<b style="display:block;margin-top:6px">' + (im.fileName ? esc(im.fileName) : 'اختر ملف Excel أو اسحبه هنا') + '</b><span class="mut" style="font-size:13px">xlsx · xls · csv</span></label>' +
    '<div class="lbl" style="margin:16px 0 8px">طريقة الاستيراد</div><div class="rad">' +
    '<label><input type="radio" name="impMode" value="merge"' + (im.mode === 'merge' ? ' checked' : '') + '><div><b>دمج مع الموجود</b><span>يضيف الجديد ويحدّث الموجود</span></div></label>' +
    '<label><input type="radio" name="impMode" value="replace"' + (im.mode === 'replace' ? ' checked' : '') + '><div><b>استبدال القوائم</b><span>السجلات المسجلة لا تُحذف</span></div></label></div>' +
    (p ? '<div class="report">' + p.report.map(function (r) { return '<div><span>' + ic('file') + ' «' + esc(r.sheet) + '»</span><b>' + (r.kind ? esc(KIND[r.kind]) + ': ' + r.count + (r.examples ? ' <span class="badge lv-">تجاهل ' + r.examples + ' أمثلة</span>' : '') : '<span class="mut">تُتجاهل</span>') + '</b></div>'; }).join('') + '</div>' : '') +
    '<div style="display:flex;gap:8px;margin-top:16px"><button class="btn pri lg" data-act="runImport"' + (p ? '' : ' disabled') + '>' + ic('upload') + 'بدء الاستيراد</button>' + (p ? '<button class="btn gh lg" data-act="clearImport">إلغاء</button>' : '') + '</div></div>' +
    '<div class="card pad"><h3>' + ic('file') + 'كيف أجهّز الملف؟</h3><a class="btn gh block" href="template.xlsx" download>' + ic('download') + 'تنزيل نموذج الاستيراد</a>' +
    '<div class="help" style="margin-top:12px">أوراق الملف (تكفي الأوراق التي تحتاجها):<ul style="margin:6px 0 0;padding-inline-start:18px">' +
    '<li><b>المعلمون</b>: الاسم · الرقم السري (اختياري؛ يُولَّد تلقائيًا بالصيغة الجديدة) · الصفوف مفصولة بفاصلة</li>' +
    '<li><b>الطلاب</b>: الاسم · الصف · ولي الأمر · هاتف ولي الأمر</li><li><b>أنواع المخالفات</b> و<b>السلوك الإيجابي</b> (ورقة اسمها يحتوي «إيجابي»)</li>' +
    '<li>أو ورقة لكل صف باسم الصف (مثل 7-1)</li></ul></div>' +
    '<p class="help" style="margin-top:10px">🔁 لنقل بيانات Google Sheets القديم: ملف ← تنزيل ← Microsoft Excel، ثم استورده هنا.</p></div></div>';
}
function readImportFile(file) {
  if (!file) return;
  state.imp.fileName = file.name;
  loadScript(XLSX_URL).then(function () {
    var csv = /\.csv$/i.test(file.name);
    return (csv ? file.text() : file.arrayBuffer()).then(function (buf) {
      var wb = csv ? XLSX.read(buf, { type: 'string' }) : XLSX.read(buf, { type: 'array', cellDates: true }), sheets = {};
      wb.SheetNames.forEach(function (n) { sheets[csv ? file.name.replace(/\.csv$/i, '') : n] = XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: '' }).map(function (r) { return r.map(cellText); }); });
      state.imp.sheets = sheets; state.imp.parsed = PORTAL.parseImport(sheets); render();
    });
  }).catch(function (e) { toast('تعذّرت قراءة الملف: ' + e.message, 'err'); });
}
function cellText(c) {
  if (c instanceof Date) { c = new Date(c.getTime() + 432e5); var m = c.getMonth() + 1, d = c.getDate(); return (m >= 5 && d < 5) ? m + '/' + d : (d >= 5 && m < 5) ? d + '/' + m : m + '/' + d; }
  return c == null ? '' : String(c);
}
function runImport(btn) {
  var im = state.imp; if (!im.sheets) return;
  var goImp = function () {
    busy(btn, true);
    call('importData', { sheets: im.sheets, mode: im.mode }).then(function (r) {
      var s = r.summary; state.imp = { sheets: null, fileName: '', parsed: null, mode: 'merge' };
      return sync({ force: true }).then(function () {
        openModal('تم الاستيراد ✓', '<div class="report" style="margin:0"><div><span>المعلمون</span><b>' + s.teachers.added + ' جديد · ' + s.teachers.updated + ' محدَّث</b></div><div><span>الطلاب</span><b>' + s.students.added + ' جديد · ' + s.students.updated + ' محدَّث</b></div>' +
          '<div><span>أنواع السلوك</span><b>' + s.types.added + ' جديد · ' + s.types.updated + ' محدَّث</b></div>' + (s.violations ? '<div><span>سجلات منقولة</span><b>' + s.violations.added + '</b></div>' : '') + '<div><span>الصفوف</span><b>' + s.classes + '</b></div></div>' +
          (s.pinsGenerated ? '<p class="help warn" style="margin-top:12px">' + ic('key') + ' وُلّدت أرقام سرية جديدة لـ <b>' + s.pinsGenerated + '</b> معلمين (بالصيغة الجديدة). اطبع «بطاقات الدخول» من تبويب المعلمين ووزعها.</p>' : ''));
      });
    }).catch(function (e) { toast(e.message, 'err'); }).then(function () { busy(btn, false); });
  };
  if (im.mode === 'replace') confirmBox('تأكيد الاستبدال', 'ستُستبدل قوائم المعلمين/الطلاب/الأنواع الموجودة في الملف. السجلات المسجلة تبقى. متابعة؟', 'استبدال').then(function (ok) { if (ok) goImp(); });
  else goImp();
}
/* ---------- الإعدادات ---------- */
function aSettings() {
  var proj = FBCFG ? FBCFG.projectId : '';
  return '<div class="grid2" style="align-items:start"><div class="card pad"><h3>' + ic('key') + 'كلمة مرور مدير النظام</h3>' +
    '<div class="fld"><label>كلمة المرور الجديدة (6 خانات على الأقل)</label><input class="inp" id="setPass" type="password" autocomplete="new-password"></div>' +
    '<div class="fld"><label>تأكيدها</label><input class="inp" id="setPass2" type="password" autocomplete="new-password"></div><button class="btn pri" data-act="savePass">' + ic('check') + 'تغيير كلمة المرور</button></div>' +
    '<div class="card pad"><h3>' + ic('cloud') + 'الاتصال والنسخ الاحتياطي</h3><div class="report" style="margin:0 0 12px">' +
    '<div><span>الحالة</span><b>' + (state.demo ? 'نسخة تجريبية' : state.online ? 'متصل بـ Firebase' : 'غير متصل') + '</b></div><div><span>المشروع</span><b dir="ltr">' + esc(proj || '—') + '</b></div><div><span>الإصدار</span><b>' + PORTAL.VERSION + '</b></div>' +
    '<div><span>قواعد الأمان</span><b>' + (state.data && state.data.rulesOutdated ? '<span style="color:var(--neg)">تحتاج تحديثًا</span>' : '<span style="color:var(--pos)">محدّثة</span>') + '</b></div></div>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gh sm" data-act="backupJSON">' + ic('download') + 'نسخة احتياطية كاملة (JSON)</button><button class="btn gh sm" data-act="backupXLSX">' + ic('download') + 'كل السجلات (Excel)</button><button class="btn gh sm" data-act="showRules">' + ic('shield') + 'قواعد الأمان</button>' +
    (state.demo ? '<button class="btn dg sm" data-act="resetDemo">إعادة ضبط التجربة</button>' : '') + '</div></div></div>';
}
function showRules() {
  var proj = FBCFG ? FBCFG.projectId : '', db = FBCFG && FBCFG.databaseURL ? FBCFG.databaseURL.replace(/^https:\/\//, '').split('.')[0] : '';
  var url = proj ? 'https://console.firebase.google.com/project/' + proj + '/database/' + db + '/rules' : 'https://console.firebase.google.com/';
  openModal('تحديث قواعد الأمان في Firebase', '<ol style="margin:0;padding-inline-start:20px;line-height:2"><li>اضغط «نسخ القواعد» أدناه.</li><li>اضغط «فتح صفحة القواعد» (تُفتح صفحة Firebase مباشرة).</li><li>اضغط داخل المحرر، ثم <b>Ctrl + A</b> ثم <b>Ctrl + V</b>.</li><li>اضغط <b>Publish</b> في الشريط الذي يظهر أعلى المحرر.</li><li>عد إلى هنا وحدّث الصفحة.</li></ol>' +
    '<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn pri" data-act="copyRules">' + ic('copy') + 'نسخ القواعد</button><a class="btn gh" href="' + esc(url) + '" target="_blank" rel="noopener">' + ic('link') + 'فتح صفحة القواعد</a></div>', '', null, {});
}
function adminCall(action, data, okMsg) {
  var b = $('[data-act=modalSave]'); busy(b, true);
  return call(action, data).then(function () { closeModal(true); toast(okMsg || 'تم الحفظ'); return sync({ force: true }); }).catch(function (e) { busy(b, false); toast(e.message, 'err'); });
}
function adminDelete(action, data, title, msg) {
  return confirmBox(title, msg, 'حذف').then(function (ok) { if (!ok) return; return call(action, data).then(function () { toast('تم الحذف'); return sync({ force: true }); }).catch(function (e) { toast(e.message, 'err'); }); });
}
function resizeLogo(file) {
  return new Promise(function (res, rej) {
    var r = new FileReader();
    r.onload = function () { var img = new Image(); img.onload = function () { var s = 256, c = document.createElement('canvas'), k = Math.min(s / img.width, s / img.height, 1); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); res(c.toDataURL('image/png')); }; img.onerror = function () { rej(new Error('تعذّرت قراءة الصورة')); }; img.src = r.result; };
    r.onerror = function () { rej(new Error('تعذّرت قراءة الملف')); }; r.readAsDataURL(file);
  });
}
/* ==================== النماذج المطبوعة ==================== */
function pHead() {
  var b = brand();
  return '<div class="phead">' + (b.logo ? '<img src="' + esc(b.logo) + '" alt="">' : '') + '<div><h2>' + esc(schoolName()) + '</h2><small>سلطنة عُمان · طُبع في ' + esc(fdate(today())) + '</small></div></div>';
}
function printDocs(html) {
  var pa = $('#print-area'); if (!pa) { pa = document.createElement('div'); pa.id = 'print-area'; document.body.appendChild(pa); }
  pa.innerHTML = '<div dir="rtl">' + html + '</div>';
  document.body.classList.add('printing');
  setTimeout(function () { window.print(); setTimeout(function () { document.body.classList.remove('printing'); }, 600); }, 80);
}
function vTable(list) {
  return '<table><thead><tr><th>م</th><th>التاريخ</th><th>النوع</th><th>السلوك</th><th>الدرجة</th><th>النقاط</th><th>المعلم</th><th>الإجراء</th></tr></thead><tbody>' +
    list.map(function (v, i) { var p = kindOf(v) === 'pos'; return '<tr><td>' + (i + 1) + '</td><td>' + esc(fshort(v.date)) + '</td><td>' + (p ? 'إيجابي' : 'مخالفة') + '</td><td>' + esc(v.typeName) + '</td><td>' + esc(v.level) + '</td><td>' + (p ? '+' : '−') + esc(v.points || 1) + '</td><td>' + esc(v.teacherName) + '</td><td>' + esc(v.action) + '</td></tr>'; }).join('') + '</tbody></table>';
}
function docHTML(kind, s) {
  var list = vOf(s.id).slice().sort(vSort), sc = PORTAL.studentScore(list), negs = list.filter(function (v) { return kindOf(v) === 'neg'; });
  var dots = '...........................................';
  if (kind === 'report') {
    return '<div class="pdoc">' + pHead() + '<h1>تقرير سلوك الطالب</h1><table><tr><th>اسم الطالب</th><td>' + esc(s.name) + '</td><th>الصف</th><td>' + esc(s['class']) + '</td></tr>' +
      '<tr><th>رصيد السلوك</th><td><b>' + Math.round(sc.score) + ' / 100</b> (' + esc(sc.band) + ')</td><th>عدد المخالفات</th><td>' + sc.neg + ' (−' + sc.negPts + ')</td></tr><tr><th>السلوك الإيجابي</th><td>' + sc.pos + ' (+' + sc.posPts + ')</td><th>ولي الأمر</th><td>' + esc(s.guardian || '') + '</td></tr></table>' +
      '<h3 style="margin-top:18px">السجل التفصيلي</h3>' + (list.length ? vTable(list) : '<p>لا توجد سجلات.</p>') +
      '<div class="sig"><div>توقيع الأخصائي الاجتماعي</div><div>توقيع ولي الأمر</div><div>مربي الصف</div><div>مدير المدرسة</div></div></div>';
  }
  if (kind === 'pledge') {
    return '<div class="pdoc">' + pHead() + '<h1>تعهد سلوكي</h1><p class="body">أتعهد أنا الطالب / <b>' + esc(s.name) + '</b> بالصف <b>' + esc(s['class']) + '</b> بالالتزام بأنظمة المدرسة وقواعد السلوك، وعدم تكرار المخالفة التالية: ' +
      (negs[0] ? '<b>«' + esc(negs[0].typeName) + '»</b> المسجلة بتاريخ ' + esc(fshort(negs[0].date)) : dots) + '، وفي حال تكرارها أتحمل ما يترتب عليها من إجراءات وفق لائحة شؤون الطلبة.</p>' +
      '<p class="body">وأتعهد أنا ولي أمر الطالب / ' + esc(s.guardian || dots) + ' بمتابعة ابني والتعاون مع المدرسة في تقويم سلوكه.</p><p class="body">التاريخ: ' + esc(fshort(today())) + '</p>' +
      '<div class="sig"><div>توقيع الطالب</div><div>توقيع ولي الأمر</div><div>الأخصائي الاجتماعي</div><div>مدير المدرسة</div></div></div>';
  }
  if (kind === 'summon') {
    return '<div class="pdoc">' + pHead() + '<h1>استدعاء ولي أمر</h1><p class="body">المكرم ولي أمر الطالب / <b>' + esc(s.name) + '</b> بالصف <b>' + esc(s['class']) + '</b> المحترم،<br>السلام عليكم ورحمة الله وبركاته، وبعد:<br>' +
      'نأمل التكرم بالحضور إلى المدرسة يوم ' + dots + ' الموافق ' + dots + ' الساعة ' + '..........' + ' وذلك لمناقشة وضع ابنكم السلوكي' + (negs.length ? '، حيث سُجّلت عليه ' + negs.length + ' ملاحظات سلوكية آخرها «' + esc(negs[0].typeName) + '»' : '') + '.</p>' +
      '<p class="body">شاكرين لكم حسن تعاونكم وحرصكم على مصلحة ابنكم.</p><div class="sig"><div>الأخصائي الاجتماعي</div><div>مدير المدرسة</div></div>' +
      '<p style="margin-top:30px;border-top:1px dashed #999;padding-top:10px">إفادة ولي الأمر بالاستلام: الاسم ' + dots + ' التوقيع ' + '..............' + ' التاريخ ' + '..............' + '</p></div>';
  }
  var lastPos = list.filter(function (v) { return kindOf(v) === 'pos'; })[0];
  return '<div class="pdoc"><div class="cert">' + (brand().logo ? '<img src="' + esc(brand().logo) + '" style="width:90px;height:90px;object-fit:contain;margin:0 auto">' : '') + '<div style="font-size:18px">' + esc(schoolName()) + '</div><h1>شهادة تقدير</h1>' +
    '<p style="font-size:18px">تتشرف إدارة المدرسة بمنح الطالب</p><div class="who">' + esc(s.name) + '</div><p style="font-size:18px">بالصف ' + esc(s['class']) + '</p>' +
    '<p style="font-size:18px">هذه الشهادة تقديرًا ' + (lastPos ? 'لـ«' + esc(lastPos.typeName) + '» ولتميّزه السلوكي' : 'لتميّزه السلوكي والتزامه') + '، متمنين له دوام التفوق والنجاح.</p>' +
    '<div class="sig" style="margin-top:50px"><div>' + esc(fshort(today())) + '<br>التاريخ</div><div>مدير المدرسة</div></div></div></div>';
}
function printDoc(kind, id) {
  var s = byId(D().students, id); if (!s) return;
  printDocs(docHTML(kind, s));
}
function printCerts() {
  var top = honorData(state.honor.range).students.slice(0, 10);
  if (!top.length) return toast('لا يوجد طلاب في لوحة الشرف', 'err');
  printDocs(top.map(function (x) { return docHTML('cert', x.s); }).join(''));
}
function printLog() {
  var list = filtered(); if (!list.length) return toast('لا توجد بيانات للطباعة', 'err');
  var f = state.f, b = rangeBounds(f.range, f.from, f.to);
  printDocs('<div class="pdoc">' + pHead() + '<h1>سجل السلوك' + (f.cls ? ' — الصف ' + esc(f.cls) : '') + '</h1><p>العدد: <b>' + list.length + '</b>' + (f.range !== 'all' ? ' · الفترة: ' + esc(fshort(b[0])) + ' – ' + esc(fshort(b[1])) : '') + '</p>' +
    '<table><thead><tr><th>م</th><th>التاريخ</th><th>الطالب</th><th>الصف</th><th>النوع</th><th>السلوك</th><th>الدرجة</th><th>المعلم</th><th>الإجراء</th></tr></thead><tbody>' +
    list.map(function (v, i) { return '<tr><td>' + (i + 1) + '</td><td>' + esc(fshort(v.date)) + '</td><td>' + esc(v.studentName) + '</td><td>' + esc(v['class']) + '</td><td>' + (kindOf(v) === 'pos' ? 'إيجابي' : 'مخالفة') + '</td><td>' + esc(v.typeName) + '</td><td>' + esc(v.level) + '</td><td>' + esc(v.teacherName) + '</td><td>' + esc(v.action) + '</td></tr>'; }).join('') + '</tbody></table></div>');
}
/* ==================== الأحداث والتشغيل ==================== */
function setPath(path, val) { var p = path.split('.'), o = state; for (var i = 0; i < p.length - 1; i++) o = o[p[i]]; o[p[p.length - 1]] = val; }
function onBind(e) {
  var el = e.target, path = el.getAttribute && el.getAttribute('data-bind');
  if (!path) return;
  setPath(path, el.value);
  var re = el.getAttribute('data-re'), isText = el.tagName === 'INPUT' && el.type !== 'date';
  if (!re) return;
  if (e.type === 'input' && (el.tagName === 'SELECT' || el.type === 'date')) return;
  if (e.type === 'change' && isText) return;
  if (path === 'rec.teacherId') { state.rec.cls = ''; state.rec.sel = []; }
  if (path === 'rec.cls') { state.rec.sel = []; state.rec.q = ''; }
  if (path === 'rec.typeId' && el.value === '__other') state.rec.customType = '';
  if (path === 'f.cls') state.f.studentId = '';
  if (path.indexOf('f.') === 0) state.f.limit = 100;
  if (re === 'results') return renderResults();
  var pos = el.selectionStart;
  render();
  if (isText) { var n = $('[data-bind="' + path + '"]'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) {} } }
}
document.addEventListener('input', function (e) {
  onBind(e);
  var t = e.target;
  if (t.id === 'sfind') { state.rec.q = t.value; refreshRec(); }
  if (t.id === 'sq') doSearch(t.value);
  if (t.dataset && t.dataset.lad !== undefined && ladDraft) { var r = ladDraft[+t.dataset.lad]; if (r) r[t.dataset.f] = t.dataset.f === 'count' ? t.value : t.value; }
  if (t.id === 'accCustom') { state.brandDraft = Object.assign({}, brand(), state.brandDraft || {}, { accent: t.value }); document.documentElement.style.setProperty('--acc', t.value); }
});
document.addEventListener('change', function (e) {
  onBind(e);
  var t = e.target;
  if (t.id === 'impFile') readImportFile(t.files[0]);
  if (t.name === 'impMode') state.imp.mode = t.value;
  if (t.dataset && t.dataset.lad !== undefined && ladDraft && t.dataset.f === 'kind') { ladDraft[+t.dataset.lad].kind = t.value; if (t.value === 'count' && !ladDraft[+t.dataset.lad].level) ladDraft[+t.dataset.lad].level = 'بسيطة'; render(); }
  if (t.id === 'logoFile' && t.files[0]) resizeLogo(t.files[0]).then(function (url) {
    state.brandDraft = Object.assign({}, brand(), state.brandDraft || {}, { logo: url });
    $$('.adm .mark').forEach(function (m) { m.innerHTML = '<img src="' + url + '" alt="">'; }); toast('اضغط «حفظ الهوية» لاعتماد الشعار');
  }).catch(function (er) { toast(er.message, 'err'); });
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') { if ($('.display')) closeDisplay(); else closeModal(); }
  if (e.target.id === 'sq' && e.key === 'Enter') { var b = $('#sres button'); if (b) b.click(); }
});
document.addEventListener('submit', function (e) { if (e.target.id === 'loginForm') doLogin(e); if (e.target.id === 'firstRunForm') doFirstRun(e); });
['dragover', 'dragleave', 'drop'].forEach(function (ev) {
  document.addEventListener(ev, function (e) {
    var d = e.target.closest && e.target.closest('#drop'); if (!d) return;
    e.preventDefault(); d.classList.toggle('over', ev === 'dragover');
    if (ev === 'drop') readImportFile(e.dataTransfer.files[0]);
  });
});

var ACT = {
  closeModal: function () { closeModal(); },
  modalSave: function () { if (modalSave) modalSave(); },
  reload: function () { location.reload(); },
  startDemo: function () { state.demo = true; LS.set('demo', true); loginRole = 'admin'; renderLogin(); },
  exitDemo: function () { state.demo = false; LS.set('demo', false); state.session = null; state.data = null; LS.del('session'); LS.del('brand'); if (location.hash) history.replaceState(null, '', location.pathname); boot(); },
  role: function (el) { loginRole = el.dataset.v; LS.set('loginRole', loginRole); renderLogin(); },
  go: function (el) { go(el.dataset.v); },
  theme: function () { var cur = document.documentElement.getAttribute('data-theme'); state.theme = cur === 'dark' ? 'light' : 'dark'; LS.set('theme', state.theme); applyTheme(); },
  logout: function () { confirmBox('تسجيل الخروج', 'هل تريد تسجيل الخروج من هذا الجهاز؟', 'خروج', 'pri').then(function (ok) { if (ok) logout(); }); },
  syncNow: function () { sync({ force: true, loud: true }).then(function () { if (state.online) toast('تمت المزامنة'); }); },
  install: function () { if (state.installEvt) { state.installEvt.prompt(); state.installEvt = null; var b = $('#installBtn'); if (b) b.classList.add('hidden'); } },
  openSearch: function () { var s = $('#searchBox'); s.classList.add('open'); $('#sq').focus(); },
  moreMenu: function () {
    openModal('المزيد', '<div style="display:flex;flex-direction:column;gap:8px">' + [['honor', 'trophy', 'لوحة الشرف'], ['admin', 'gear', 'الإدارة'], ['record', 'plus', 'تسجيل سلوك']].map(function (x) { return '<button class="btn gh block" style="justify-content:flex-start" data-act="go" data-v="' + x[0] + '">' + ic(x[1]) + x[2] + '</button>'; }).join('') +
      (state.installEvt ? '<button class="btn gh block" style="justify-content:flex-start" data-act="install">' + ic('download') + 'تثبيت التطبيق</button>' : '') + '</div>', '', null, { noFoot: true });
  },
  quickRec: function (el) { state.rec.kind = el.dataset.v; go('record'); },
  recKind: function (el) { state.rec.kind = el.dataset.v; state.rec.typeId = ''; render(); },
  pickType: function (el) { state.rec.typeId = state.rec.typeId === el.dataset.id ? '' : el.dataset.id; render(); },
  pinType: function (el) {
    var k = 'fav_' + state.rec.kind, l = LS.get(k, []), id = el.dataset.id, i = l.indexOf(id);
    if (i >= 0) { l.splice(i, 1); toast('أُزيل من المفضلة'); } else { l.unshift(id); l = l.slice(0, 6); toast('أُضيف إلى المفضلة ★'); }
    LS.set(k, l); render();
  },
  toggleSt: function (el) { var s = state.rec.sel, id = el.dataset.id, i = s.indexOf(id); if (i >= 0) s.splice(i, 1); else s.push(id); refreshRec(); },
  selAll: function () {
    var f = state.rec, k = PORTAL.key(f.q), list = studentsIn(f.cls).filter(function (s) { return !k || PORTAL.key(s.name).indexOf(k) >= 0; });
    var allOn = list.every(function (s) { return f.sel.indexOf(s.id) >= 0; });
    if (allOn) f.sel = f.sel.filter(function (id) { return !list.some(function (s) { return s.id === id; }); });
    else list.forEach(function (s) { if (f.sel.indexOf(s.id) < 0) f.sel.push(s.id); });
    refreshRec();
  },
  saveRec: function (el) { saveRec(el); },
  delV: function (el) {
    var v = byId(vIndex().all, el.dataset.id); if (!v) return;
    confirmBox('حذف السجل', 'حذف «' + esc(v.typeName) + '» للطالب <b>' + esc(v.studentName) + '</b> بتاريخ ' + esc(fshort(v.date)) + '؟', 'حذف').then(function (ok) {
      if (!ok) return;
      call('deleteViolation', { id: v.id }).then(function () { state.data.violations = state.data.violations.filter(function (x) { return x.id !== v.id; }); render(); toast('تم الحذف'); sync(); }).catch(function (e) { toast(e.message, 'err'); });
    });
  },
  openStudent: function (el) { closeModal(true); var b = $('#sres'); if (b) b.classList.add('hidden'); var sq = $('#sq'); if (sq) sq.value = ''; state.pr = { tab: 'log', range: 'all', from: '', to: '', kind: '' }; go('student', el.dataset.id); },
  recFor: function (el) {
    var s = byId(D().students, el.dataset.id); if (!s) return;
    if (isAdmin() && (!state.rec.teacherId || classesFor(state.rec.teacherId).indexOf(s['class']) < 0)) state.rec.teacherId = 'admin';
    state.rec.cls = s['class']; state.rec.sel = [s.id]; state.rec.q = ''; go('record');
  },
  back: function () { if (history.length > 1) history.back(); else go('students'); },
  waStudent: function (el) { waStudent(el.dataset.id); },
  waLadder: function (el) { waLadder(el.dataset.id, el.dataset.rule); },
  docMenu: function (el) { docMenu(el); },
  printDoc: function (el) { $$('.menu-pop').forEach(function (m) { m.remove(); }); printDoc(el.dataset.doc, el.dataset.id); },
  prTab: function (el) { state.pr.tab = el.dataset.v; render(); },
  prKind: function (el) { state.pr.kind = el.dataset.v; render(); },
  prRange: function (el) { state.pr.range = el.dataset.v; if (el.dataset.v === 'custom' && !state.pr.from) { state.pr.from = monthStart(); state.pr.to = today(); } render(); },
  logKind: function (el) { state.f.kind = el.dataset.v; state.f.typeId = ''; if (el.dataset.v === 'pos') state.f.level = ''; render(); },
  logRange: function (el) { var f = state.f; f.range = el.dataset.v; f.limit = 100; if (f.range === 'custom' && !f.from) { f.from = monthStart(); f.to = today(); } render(); },
  clearFilters: function () { state.f = { q: '', kind: '', cls: '', studentId: '', teacherId: '', typeId: '', level: '', range: 'all', from: '', to: '', sort: 'new', limit: 100 }; render(); },
  more: function () { state.f.limit += 200; renderResults(); },
  exportExcel: function () { exportExcel(); },
  printLog: function () { printLog(); },
  honorRange: function (el) { state.honor.range = el.dataset.v; render(); },
  displayMode: function () { displayMode(); },
  closeDisplay: function () { closeDisplay(); },
  printCerts: function () { printCerts(); },
  casesTab: function (el) { state.cases.tab = el.dataset.v; render(); },
  caseShow: function (el) { state.cases.show = el.dataset.v; render(); },
  caseOpen: function (el) { caseModal(el.dataset.id); },
  openCase: function (el) { openCase(el.dataset.id); },
  ack: function (el) { ackAlert(el.dataset.id, el.dataset.rule, +el.dataset.level); },
  addEntry: function (el) {
    var id = el.dataset.id; busy(el, true);
    call('addCaseEntry', { caseId: id, type: $('#eType').value, date: $('#eDate').value, text: $('#eText').value }).then(function () { return sync({ force: true }); }).then(function () { caseModal(id); toast('أُضيفت المتابعة'); }).catch(function (e) { busy(el, false); toast(e.message, 'err'); });
  },
  delEntry: function (el) { var cid = el.dataset.case; call('removeCaseEntry', { caseId: cid, entryId: el.dataset.id }).then(function () { return sync({ force: true }); }).then(function () { caseModal(cid); }).catch(function (e) { toast(e.message, 'err'); }); },
  caseStatus: function (el) {
    var id = el.dataset.id, st = el.dataset.v, out = $('#cOutcome') ? $('#cOutcome').value : '';
    if (st === 'closed' && !out.trim()) { toast('اكتب نتيجة المتابعة قبل الإغلاق', 'err'); var o = $('#cOutcome'); if (o) o.focus(); return; }
    call('saveCase', { id: id, status: st, outcome: out }).then(function () { return sync({ force: true }); }).then(function () { caseModal(id); toast(st === 'closed' ? 'أُغلقت الحالة' : 'أُعيد فتح الحالة'); }).catch(function (e) { toast(e.message, 'err'); });
  },
  caseDel: function (el) { var id = el.dataset.id; closeModal(true); adminDelete('deleteCase', { id: id }, 'حذف ملف الحالة', 'حذف ملف الحالة نهائيًا مع كل متابعاته؟'); },
  admTab: function (el) { state.adm.tab = el.dataset.v; state.adm.q = ''; ladDraft = null; state.brandDraft = null; if (state.route !== 'admin') go('admin'); else render(); },
  togglePins: function () { state.adm.showPins = !state.adm.showPins; render(); },
  printPins: function () { printPins(); },
  regenPins: function (el) {
    var onlyOld = el.dataset.v === 'old';
    confirmBox('توليد أرقام سرية جديدة', (onlyOld ? 'سيُولَّد رقم جديد للمعلمين ذوي الأرقام القديمة فقط.' : 'سيُولَّد رقم جديد <b>لكل المعلمين</b> وسيُطلب منهم الدخول بالرقم الجديد.') + ' اطبع بطاقات الدخول بعدها ووزعها.', 'توليد', 'pri').then(function (ok) {
      if (!ok) return;
      call('regeneratePins', { onlyInvalid: onlyOld }).then(function (r) { toast('تم توليد ' + r.changed + ' رقمًا'); state.adm.showPins = true; return sync({ force: true }); }).catch(function (e) { toast(e.message, 'err'); });
    });
  },
  editTeacher: function (el) { editTeacher(el.dataset.id); },
  genPin: function () { $('#mTP').value = PORTAL.randomPin(); },
  delTeacher: function (el) { var t = byId(D().teachers, el.dataset.id); adminDelete('deleteTeacher', { id: t.id }, 'حذف معلم', 'حذف <b>' + esc(t.name) + '</b>؟ سجلاته السابقة تبقى محفوظة.'); },
  editStudent: function (el) { editStudent(el.dataset.id); },
  delStudent: function (el) { var s = byId(D().students, el.dataset.id); adminDelete('deleteStudent', { id: s.id }, 'حذف طالب', 'حذف <b>' + esc(s.name) + '</b> من القوائم؟ سجلاته تبقى في السجل.'); },
  delClassStudents: function () { var c = state.adm.cls; adminDelete('deleteStudentsOfClass', { name: c }, 'حذف طلاب الصف ' + c, 'حذف <b>جميع طلاب الصف ' + esc(c) + '</b> من القوائم؟ السجلات تبقى محفوظة.'); },
  editClass: function (el) { editClass(el.dataset.v); },
  viewClass: function (el) { state.adm.tab = 'students'; state.adm.cls = el.dataset.v; state.adm.q = ''; render(); },
  delClass: function (el) { var c = el.dataset.v; adminDelete('deleteClass', { name: c }, 'حذف الصف ' + c, 'حذف الصف <b>' + esc(c) + '</b> وإلغاء ربطه بالمعلمين؟'); },
  typeKind: function (el) { state.adm.typeKind = el.dataset.v; render(); },
  editType: function (el) { editType(el.dataset.id); },
  delType: function (el) { var t = byId(D().types, el.dataset.id); adminDelete('deleteType', { id: t.id }, 'حذف', 'حذف «' + esc(t.name) + '»؟ السجلات المسجلة به تبقى.'); },
  ladAdd: function () { ladDraft.push({ id: '', kind: 'count', level: 'بسيطة', count: 3, action: '' }); render(); },
  ladDel: function (el) { ladDraft.splice(+el.dataset.v, 1); render(); },
  ladReset: function () { ladDraft = clone(PORTAL.DEFAULT_LADDER); render(); },
  ladSave: function (el) { busy(el, true); call('saveSettings', { ladder: ladDraft }).then(function () { ladDraft = null; toast('تم حفظ سلّم الإجراءات'); return sync({ force: true }); }).catch(function (e) { busy(el, false); toast(e.message, 'err'); }); },
  saveTpl: function (el) { busy(el, true); call('saveSettings', { templates: { neg: $('#tp_neg').value, pos: $('#tp_pos').value, ladder: $('#tp_ladder').value } }).then(function () { toast('تم حفظ القوالب'); return sync({ force: true }); }).catch(function (e) { busy(el, false); toast(e.message, 'err'); }); },
  accent: function (el) { state.brandDraft = Object.assign({}, brand(), state.brandDraft || {}, { accent: el.dataset.v }); document.documentElement.style.setProperty('--acc', el.dataset.v); $$('.sw').forEach(function (s) { s.classList.toggle('on', s.dataset.v === el.dataset.v); }); },
  logoRemove: function () { state.brandDraft = Object.assign({}, brand(), state.brandDraft || {}, { logo: '' }); $$('.adm .mark').forEach(function (m) { m.innerHTML = EMBLEM; }); },
  saveBrand: function (el) {
    var b = Object.assign({}, brand(), state.brandDraft || {}); busy(el, true);
    call('saveSettings', { brand: b, schoolName: $('#bSchool').value }).then(function () { state.brandDraft = null; toast('تم حفظ الهوية'); return sync({ force: true }); }).then(function () { applyTheme(); renderShell(); }).catch(function (e) { busy(el, false); toast(e.message, 'err'); });
  },
  runImport: function (el) { runImport(el); },
  clearImport: function () { state.imp = { sheets: null, fileName: '', parsed: null, mode: 'merge' }; render(); },
  savePass: function (el) {
    var p = $('#setPass').value.trim(), p2 = $('#setPass2').value.trim();
    if (p.length < 6) return toast('كلمة المرور قصيرة (6 خانات على الأقل)', 'err');
    if (p !== p2) return toast('كلمتا المرور غير متطابقتين', 'err');
    busy(el, true);
    call('saveSettings', { adminPassword: p }).then(function () { state.session.auth.password = PORTAL.latinDigits(p); LS.set('session', state.session); toast('تم تغيير كلمة المرور'); $('#setPass').value = ''; $('#setPass2').value = ''; }).catch(function (e) { toast(e.message, 'err'); }).then(function () { busy(el, false); });
  },
  backupJSON: function () {
    var d = clone(D()); delete d.user;
    var blob = new Blob([JSON.stringify(d, null, 1)], { type: 'application/json' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'نسخة-احتياطية-' + today() + '.json'; document.body.appendChild(a); a.click(); a.remove();
  },
  backupXLSX: function () { exportExcel(vIndex().all.slice().sort(vSort), 'كل-السجلات'); },
  showRules: function () { showRules(); },
  copyRules: function () {
    fetch('database.rules.json', { cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (t) { return navigator.clipboard.writeText(t); })
      .then(function () { toast('تم نسخ القواعد ✓ الصقها في Firebase'); }).catch(function () { toast('تعذّر النسخ تلقائيًا — افتح ملف database.rules.json من المستودع وانسخه', 'err'); });
  },
  resetDemo: function () { confirmBox('إعادة ضبط', 'إعادة البيانات التجريبية إلى حالتها الأولى؟', 'إعادة ضبط', 'pri').then(function (ok) { if (ok) { DemoBackend.reset(); state.pending = []; LS.set('pending', []); sync({ force: true }); toast('تمت إعادة الضبط'); } }); }
};
document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-act]'); if (!el) return;
  var a = el.getAttribute('data-act'); if (!ACT[a]) return;
  if (el.tagName === 'A' || el.tagName === 'BUTTON') e.preventDefault();
  if (el.tagName === 'A' && el.getAttribute('target') === '_blank') return;
  ACT[a](el, e);
});

function boot() {
  applyTheme();
  if (window.__CONFIG_ERROR && !state.demo) return renderSetup('ملف config.js فيه خطأ في الكتابة (' + window.__CONFIG_ERROR + '). يجب أن يحتوي على كتلة واحدة فقط تبدأ بـ const firebaseConfig = {');
  if (FB_ERR && !state.demo) return renderSetup(FB_ERR);
  if (!FBCFG && !state.demo) return renderSetup();
  if (state.session) {
    var cached = LS.get('cache_' + sessKey(), null);
    if (cached) state.data = cached;
    applyTheme(); renderShell(); sync({ force: true });
  } else renderLogin();
}
boot();
})();
