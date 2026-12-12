
/* =====================================================================
 *  ربط البوابة بجدول Google Sheets (لا تعدّل شيئًا هنا)
 * ===================================================================== */
var __cache = {};

var STORE = {
  ss: function () { return SpreadsheetApp.getActiveSpreadsheet(); },
  sheet: function (name) {
    var t = PORTAL.TABLES[name];
    var ss = this.ss();
    var sh = ss.getSheetByName(t.sheet);
    if (!sh) {
      sh = ss.insertSheet(t.sheet);
      try { sh.setRightToLeft(true); } catch (e) {}
      sh.getRange(1, 1, sh.getMaxRows(), t.headers.length).setNumberFormat('@');
      sh.getRange(1, 1, 1, t.headers.length).setValues([t.headers])
        .setFontWeight('bold').setBackground('#0f5f5c').setFontColor('#ffffff');
      sh.setFrozenRows(1);
      try { sh.setColumnWidths(1, t.headers.length, 150); } catch (e) {}
    }
    return sh;
  },
  read: function (name) {
    if (__cache[name]) return __cache[name].map(function (o) { return JSON.parse(JSON.stringify(o)); });
    var t = PORTAL.TABLES[name];
    var sh = this.sheet(name);
    var n = sh.getLastRow();
    var out = [];
    if (n >= 2) {
      var vals = sh.getRange(2, 1, n - 1, t.fields.length).getDisplayValues();
      vals.forEach(function (r) {
        if (!r.some(function (c) { return c !== ''; })) return;
        var o = {};
        t.fields.forEach(function (f, i) { o[f] = String(r[i]).trim(); });
        out.push(o);
      });
    }
    __cache[name] = out;
    return out.map(function (o) { return JSON.parse(JSON.stringify(o)); });
  },
  write: function (name, rows) {
    var t = PORTAL.TABLES[name];
    var sh = this.sheet(name);
    var n = sh.getLastRow();
    if (n > 1) sh.getRange(2, 1, n - 1, t.fields.length).clearContent();
    if (rows.length) {
      var need = rows.length + 1 - sh.getMaxRows();
      if (need > 0) sh.insertRowsAfter(sh.getMaxRows(), need);
      var rng = sh.getRange(2, 1, rows.length, t.fields.length);
      rng.setNumberFormat('@');
      rng.setValues(rows.map(function (o) { return t.fields.map(function (f) { return o[f] == null ? '' : String(o[f]); }); }));
    }
    __cache[name] = JSON.parse(JSON.stringify(rows));
  },
  append: function (name, row) {
    var t = PORTAL.TABLES[name];
    var sh = this.sheet(name);
    var r = sh.getLastRow() + 1;
    if (r > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 50);
    var rng = sh.getRange(r, 1, 1, t.fields.length);
    rng.setNumberFormat('@');
    rng.setValues([t.fields.map(function (f) { return row[f] == null ? '' : String(row[f]); })]);
    if (__cache[name]) __cache[name].push(JSON.parse(JSON.stringify(row)));
  },
  remove: function (name, id) {
    var sh = this.sheet(name);
    var n = sh.getLastRow();
    if (n < 2) return;
    var ids = sh.getRange(2, 1, n - 1, 1).getDisplayValues();
    for (var i = ids.length - 1; i >= 0; i--) {
      if (String(ids[i][0]).trim() === String(id)) sh.deleteRow(i + 2);
    }
    delete __cache[name];
  },
  lock: function (fn) {
    var l = LockService.getScriptLock();
    l.waitLock(30000);
    try { return fn(); } finally { SpreadsheetApp.flush(); l.releaseLock(); }
  },
  mail: function (to, subject, html) {
    MailApp.sendEmail({ to: to, subject: subject, htmlBody: html, name: 'بوابة المخالفات' });
  },
  readExternal: function (url) {
    var ss = SpreadsheetApp.openByUrl(url);
    var out = {};
    ss.getSheets().forEach(function (sh) { out[sh.getName()] = sh.getDataRange().getDisplayValues(); });
    return out;
  }
};

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** تستقبل كل طلبات البوابة */
function doPost(e) {
  __cache = {};
  var req = {};
  try { req = JSON.parse(e && e.postData ? e.postData.contents : '{}'); }
  catch (err) { return json_({ ok: false, error: 'طلب غير صالح' }); }
  return json_(PORTAL.handle(req, STORE));
}

/** عند فتح رابط الخادم في المتصفح يظهر هذا للتأكد من أنه يعمل */
function doGet() {
  __cache = {};
  var r = PORTAL.handle({ action: 'ping' }, STORE);
  return json_({ ok: r.ok, message: 'خادم بوابة المخالفات يعمل بنجاح ✓', school: r.school, version: r.version });
}

/** تشغَّل مرة واحدة: تنشئ أوراق الجدول وتعرض كلمة مرور المدير */
function setupPortal() {
  __cache = {};
  PORTAL.handle({ action: 'ping' }, STORE);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ['Sheet1', 'ورقة1', 'الورقة1', 'Feuille 1'].forEach(function (n) {
    var sh = ss.getSheetByName(n);
    if (sh && sh.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(sh);
  });
  var pass = '';
  STORE.read('settings').forEach(function (r) { if (r.key === 'adminPassword') pass = r.value; });
  var msg = 'تمت تهيئة بوابة المخالفات بنجاح ✓\n\nكلمة مرور مدير النظام: ' + pass +
    '\n\n(تجدها أيضًا في ورقة «الإعدادات» ويمكنك تغييرها هناك)';
  Logger.log(msg);
  try { SpreadsheetApp.getUi().alert(msg); } catch (e) {}
  return msg;
}

function onOpen() {
  try {
    SpreadsheetApp.getUi().createMenu('🛡️ بوابة المخالفات')
      .addItem('تهيئة الجداول وعرض كلمة مرور المدير', 'setupPortal')
      .addToUi();
  } catch (e) {}
}
