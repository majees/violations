
/* =====================================================================
 *  الربط مع Firebase Realtime Database
 *  - البيانات تُحمّل مرة واحدة وتصل التحديثات لحظيًا لكل الأجهزة
 *  - كل العمليات تُحسب محليًا بنواة البوابة (PORTAL) ثم تُكتب الفروق فقط
 *  - قواعد الأمان في Firebase تتحقق من الرقم السري / كلمة مرور المدير
 * ===================================================================== */
var FBBackend = (function () {
  var app = null, db = null, auth = null;
  var cache = { teachers: null, students: null, types: null, violations: null, config: null, secrets: null, cases: null, acks: null };
  var subs = [], listening = {}, sessionKey = '', sessionAuth = null, authLost = null, onAuthLostCb = null, onDataCb = null, onConnCb = null;
  var connected = false, readyWaiters = [], debounceT = null;

  var SET_KEYS = ['ladder', 'templates', 'brand'];
  var TBL = ['students', 'types', 'violations', 'cases', 'acks'];
  function s(v) { return v === null || v === undefined ? '' : String(v); }
  function classKey(c) { return s(c).replace(/\//g, '|').replace(/[.#$\[\]]/g, '_') || '_'; }
  function toArr(v) { if (!v) return []; return Array.isArray(v) ? v.filter(function (x) { return x != null; }) : Object.keys(v).map(function (k) { return v[k]; }); }
  function errMsg(e) {
    var m = (e && (e.code || e.message)) || String(e);
    if (/PERMISSION_DENIED|permission/i.test(m) && rulesOutdated) return 'قواعد الأمان في Firebase قديمة ولا تسمح بهذه العملية. حدّثها من «الإدارة ← الإعدادات».';
    if (/PERMISSION_DENIED|permission/i.test(m)) return 'رفضت قاعدة البيانات العملية (صلاحيات). تأكد من نسخ قواعد الأمان إلى Firebase، أو أعد تسجيل الدخول.';
    if (/operation-not-allowed|admin-restricted/i.test(m)) return 'تسجيل الدخول المجهول (Anonymous) غير مفعّل في Firebase ← Authentication ← Sign-in method.';
    if (/network|unavailable|offline/i.test(m)) return 'لا يوجد اتصال بالإنترنت';
    if (/api-key|invalid-api-key/i.test(m)) return 'مفتاح Firebase غير صحيح — راجع ملف config.js';
    return 'خطأ في Firebase: ' + m;
  }

  function init(cfg) {
    if (app) return;
    if (!window.firebase) throw new Error('لم تُحمَّل مكتبات Firebase');
    app = firebase.initializeApp(cfg);
    auth = firebase.auth();
    db = firebase.database();
    db.ref('.info/connected').on('value', function (snap) { connected = !!snap.val(); if (onConnCb) onConnCb(connected); });
  }
  function signIn() {
    if (auth.currentUser) return Promise.resolve(auth.currentUser);
    return new Promise(function (res, rej) {
      var un = auth.onAuthStateChanged(function (u) {
        un();
        if (u) return res(u);
        auth.signInAnonymously().then(function (c) { res(c.user); }, rej);
      });
    });
  }
  function withTimeout(p, ms) {
    return Promise.race([p.then(function () { return { done: true }; }), new Promise(function (r) { setTimeout(function () { r({ done: false }); }, ms); })]);
  }

  /* ---------- الاستماع للبيانات ---------- */
  var rulesOutdated = false;
  function listen(path, key, soft) {
    if (listening[key]) return;
    listening[key] = db.ref(path);
    listening[key].on('value', function (snap) {
      cache[key] = snap.val() || {};
      fireReady(); schedule();
    }, function (err) {
      listening[key] = null;
      if (soft) { rulesOutdated = true; cache[key] = {}; fireReady(); schedule(); return; }
      authLost = errMsg(err);
      if (onAuthLostCb && sessionAuth) onAuthLostCb('انتهت صلاحية الدخول (ربما تغيّر الرقم السري). سجّل الدخول من جديد.');
    });
  }
  function stopAll() {
    Object.keys(listening).forEach(function (k) { if (listening[k]) listening[k].off(); listening[k] = null; });
    Object.keys(cache).forEach(function (k) { cache[k] = null; });
  }
  function needed(isAdmin) { var n = ['teachers', 'students', 'types', 'violations', 'config']; if (isAdmin) n.push('secrets', 'cases', 'acks'); return n; }
  function isReady(isAdmin) { return needed(isAdmin).every(function (k) { return cache[k] !== null; }); }
  function fireReady() { readyWaiters = readyWaiters.filter(function (w) { if (isReady(w.admin)) { w.res(); return false; } return true; }); }
  function waitReady(isAdmin) {
    if (isReady(isAdmin)) return Promise.resolve();
    return new Promise(function (res, rej) {
      readyWaiters.push({ admin: isAdmin, res: res });
      setTimeout(function () { rej(new Error(authLost || 'تأخر تحميل البيانات — تحقق من الاتصال')); }, 25000);
    });
  }
  function schedule() {
    if (!onDataCb || !sessionAuth) return;
    clearTimeout(debounceT);
    debounceT = setTimeout(function () {
      if (!isReady(sessionAuth.role === 'admin')) return;
      var r = PORTAL.handle({ action: 'bootstrap', auth: sessionAuth }, memStore(sessionAuth).store);
      if (r.ok) { r.rulesOutdated = rulesOutdated; onDataCb(r); }
    }, 60);
  }

  /* ---------- مخزن مؤقت في الذاكرة تعمل عليه نواة البوابة ---------- */
  function rowsFromCache(a) {
    var isAdmin = a.role === 'admin';
    var conf = cache.config || {}, sec = (cache.secrets && cache.secrets.teachers) || {};
    var settings = conf.settings || {};
    var t = {};
    t.settings = [
      { key: 'schoolName', value: s(settings.schoolName) || PORTAL.DEFAULT_SCHOOL, note: '' },
      { key: 'adminPassword', value: isAdmin ? s(a.password) : '\u0000', note: '' },
      { key: 'notifyEmail', value: '', note: '' }
    ];
    SET_KEYS.forEach(function (k) { if (settings[k]) t.settings.push({ key: k, value: s(settings[k]), note: '' }); });
    t.teachers = Object.keys(cache.teachers || {}).map(function (id) {
      var x = cache.teachers[id] || {};
      var pin = isAdmin ? s(sec[id] && sec[id].pin) : (id === a.teacherId ? PORTAL.normPin(a.pin) : '');
      return { id: id, name: s(x.name), pin: pin, classes: toArr(x.classes).join('، '), phone: s(x.phone) };
    });
    t.classes = toArr(conf.classes).map(function (n) { return { name: s(n) }; });
    TBL.forEach(function (k) {
      var fields = PORTAL.TABLES[k].fields;
      t[k] = Object.keys(cache[k] || {}).map(function (id) {
        var x = cache[k][id] || {}, o = {};
        fields.forEach(function (f) { o[f] = f === 'id' ? id : s(x[f]); });
        return o;
      });
    });
    return t;
  }
  function memStore(a) {
    var start = rowsFromCache(a);
    var cur = JSON.parse(JSON.stringify(start));
    var store = {
      read: function (k) { return JSON.parse(JSON.stringify(cur[k] || [])); },
      write: function (k, rows) { cur[k] = JSON.parse(JSON.stringify(rows)); },
      append: function (k, row) { cur[k].push(JSON.parse(JSON.stringify(row))); },
      remove: function (k, id) { cur[k] = cur[k].filter(function (r) { return r.id !== id; }); },
      lock: function (fn) { return fn(); }
    };
    return { store: store, start: start, cur: cur, now: function () { return cur; } };
  }
  function byId(list) { var m = {}; list.forEach(function (r) { m[r.id] = r; }); return m; }
  function clean(o) { var r = {}; Object.keys(o).forEach(function (k) { if (k !== 'id' && o[k] !== undefined && o[k] !== null && o[k] !== '') r[k] = o[k]; }); return r; }

  /** يحسب الفروق بين البيانات قبل العملية وبعدها ويحوّلها إلى مسارات كتابة */
  function diff(ms, a) {
    var before = ms.start, after = ms.now(), up = {};
    TBL.forEach(function (k) {
      var b = byId(before[k]), c = byId(after[k]);
      Object.keys(c).forEach(function (id) {
        if (!b[id] || JSON.stringify(b[id]) !== JSON.stringify(c[id])) {
          var o = clean(c[id]);
          if (k === 'students' || k === 'violations') o.classKey = classKey(c[id]['class']);
          up[k + '/' + id] = o;
        }
      });
      Object.keys(b).forEach(function (id) { if (!c[id]) up[k + '/' + id] = null; });
    });
    var bt = byId(before.teachers), ct = byId(after.teachers);
    Object.keys(ct).forEach(function (id) {
      var x = ct[id], o = bt[id];
      if (!o || o.name !== x.name || o.classes !== x.classes || o.phone !== x.phone) {
        var cls = PORTAL.splitList(x.classes), map = {};
        cls.forEach(function (c) { map[classKey(c)] = true; });
        var t = { name: x.name, classes: cls.length ? cls : null, cls: cls.length ? map : null, phone: x.phone || null };
        up['teachers/' + id] = clean(t);
      }
      if (!o || o.pin !== x.pin) up['secrets/teachers/' + id] = x.pin ? { pin: x.pin } : null;
    });
    Object.keys(bt).forEach(function (id) { if (!ct[id]) { up['teachers/' + id] = null; up['secrets/teachers/' + id] = null; } });
    var bc = JSON.stringify(before.classes.map(function (r) { return r.name; })), cc = after.classes.map(function (r) { return r.name; });
    if (bc !== JSON.stringify(cc)) up['config/classes'] = cc.length ? cc : null;
    var bs = {}, cs = {};
    before.settings.forEach(function (r) { bs[r.key] = r.value; });
    after.settings.forEach(function (r) { cs[r.key] = r.value; });
    if (bs.schoolName !== cs.schoolName) up['config/settings/schoolName'] = cs.schoolName;
    SET_KEYS.forEach(function (k) { if ((bs[k] || '') !== (cs[k] || '')) up['config/settings/' + k] = cs[k] || null; });
    if (a.role === 'admin' && bs.adminPassword !== cs.adminPassword && cs.adminPassword) {
      up['secrets/admin/password'] = cs.adminPassword;
      up['sessions/' + auth.currentUser.uid + '/secret'] = cs.adminPassword;
    }
    return up;
  }

  /* ---------- الجلسة ---------- */
  function startSession(a) {
    var key = JSON.stringify(a);
    if (key === sessionKey && !authLost) return Promise.resolve();
    authLost = null;
    stopAll();
    return signIn().then(function (u) {
      var sess = { role: a.role, secret: s(a.role === 'admin' ? a.password : a.pin), at: firebase.database.ServerValue.TIMESTAMP };
      if (a.role === 'teacher') { sess.teacherId = s(a.teacherId); sess.secret = PORTAL.normPin(sess.secret); }
      else sess.secret = PORTAL.latinDigits(sess.secret);
      return db.ref('sessions/' + u.uid).set(sess).catch(function (e) {
        var err = new Error(a.role === 'admin' ? 'كلمة مرور مدير النظام غير صحيحة' : 'الرقم السري غير صحيح');
        if (!/PERMISSION/i.test(e.code || e.message || '')) err = new Error(errMsg(e));
        err.code = 'AUTH'; throw err;
      });
    }).then(function () {
      sessionKey = key; sessionAuth = JSON.parse(key);
      var admin = a.role === 'admin';
      listen('teachers', 'teachers'); listen('config', 'config');
      listen('students', 'students'); listen('types', 'types'); listen('violations', 'violations');
      if (admin) { listen('secrets', 'secrets'); listen('cases', 'cases', true); listen('acks', 'acks', true); }
      return waitReady(admin);
    });
  }

  /* ---------- الواجهة البرمجية التي يستخدمها التطبيق ---------- */
  function publicInfo() {
    return signIn().then(function () {
      return Promise.all([db.ref('teachers').once('value'), db.ref('config').once('value')]);
    }).then(function (r) {
      var t = r[0].val() || {}, conf = r[1].val() || {};
      var teachers = Object.keys(t).map(function (id) { return { id: id, name: s(t[id].name) }; }).sort(function (x, y) { return x.name.localeCompare(y.name, 'ar'); });
      var st = conf.settings || {};
      return { ok: true, school: s(st.schoolName) || PORTAL.DEFAULT_SCHOOL, teachers: teachers, needsSetup: !st.setupDone, version: PORTAL.VERSION, brand: PORTAL.publicConfig(st).brand };
    });
  }

  /** الإعداد لأول مرة: إنشاء كلمة مرور المدير وأنواع المخالفات الافتراضية */
  function setup(password, schoolName) {
    password = PORTAL.latinDigits(s(password).trim());
    if (password.length < 6) return Promise.resolve({ ok: false, error: 'كلمة المرور قصيرة (6 خانات على الأقل)' });
    return signIn().then(function () {
      return db.ref('secrets/admin').set({ password: password });
    }).catch(function (e) {
      throw new Error(/PERMISSION/i.test(e.code || e.message || '') ? 'تمت تهيئة البوابة مسبقًا. ادخل بكلمة مرور المدير.' : errMsg(e));
    }).then(function () {
      return startSession({ role: 'admin', password: password });
    }).then(function () {
      var a = { role: 'admin', password: password };
      var ms = memStore(a);
      PORTAL.handle({ action: 'ping' }, ms.store); // ينشئ أنواع المخالفات الافتراضية إن لم توجد
      var up = diff(ms, a);
      up['config/settings'] = { schoolName: PORTAL.normName(schoolName) || PORTAL.DEFAULT_SCHOOL, setupDone: true };
      return db.ref().update(up);
    }).then(function () { return { ok: true }; }, function (e) { return { ok: false, error: e.message || errMsg(e) }; });
  }

  function offlineGuard(p) {
    return Promise.race([p, new Promise(function (res, rej) {
      setTimeout(function () { if (!connected) { var e = new Error('لا يوجد اتصال بالإنترنت'); e.net = true; rej(e); } }, 9000);
    })]);
  }
  function request(action, data, a) {
    if (action === 'ping' || action === 'publicInfo') return offlineGuard(publicInfo()).catch(function (e) { if (e.net) throw e; return { ok: false, error: errMsg(e) }; });
    if (!a) return Promise.resolve({ ok: false, error: 'يلزم تسجيل الدخول أولًا', code: 'AUTH' });
    return offlineGuard(startSession(a)).then(function () {
      var ms = memStore(a);
      var res = PORTAL.handle({ action: action, auth: a, data: data || {} }, ms.store);
      if (res.ok && action === 'bootstrap') res.rulesOutdated = rulesOutdated;
      if (!res.ok || action === 'login' || (action === 'bootstrap' && a.role !== 'admin')) return res;
      var up = diff(ms, a);
      if (!Object.keys(up).length) return res;
      return withTimeout(db.ref().update(up), 4000).then(function (w) {
        if (!w.done) res.queued = true;
        return res;
      }, function (e) { return { ok: false, error: errMsg(e) }; });
    }, function (e) { if (e.net) throw e; return { ok: false, error: e.message || errMsg(e), code: e.code === 'AUTH' ? 'AUTH' : 'ERR' }; });
  }

  function logout() {
    var u = auth && auth.currentUser;
    var p = u ? db.ref('sessions/' + u.uid).remove().catch(function () {}) : Promise.resolve();
    sessionKey = ''; sessionAuth = null; stopAll();
    return p;
  }

  return {
    init: init, request: request, setup: setup, logout: logout,
    onData: function (cb) { onDataCb = cb; }, onAuthLost: function (cb) { onAuthLostCb = cb; },
    onConnection: function (cb) { onConnCb = cb; }, isConnected: function () { return connected; },
    _classKey: classKey
  };
})();
