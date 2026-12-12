
/* =====================================================================
 *  النسخة التجريبية: خادم وهمي يعمل داخل المتصفح (لا يُستخدم بعد ربط Google Sheets)
 * ===================================================================== */
var DemoBackend = (function () {
  var KEY = 'vp_demo_db_v1';
  var mem = null;
  function load() {
    if (mem) return mem;
    try { mem = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { mem = null; }
    if (!mem) { mem = {}; seed(); }
    return mem;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} }
  var store = {
    read: function (t) { var db = load(); return JSON.parse(JSON.stringify(db[t] || [])); },
    write: function (t, rows) { var db = load(); db[t] = JSON.parse(JSON.stringify(rows)); save(); },
    append: function (t, row) { var db = load(); (db[t] = db[t] || []).push(JSON.parse(JSON.stringify(row))); save(); },
    remove: function (t, id) { var db = load(); db[t] = (db[t] || []).filter(function (r) { return r.id !== id; }); save(); },
    lock: function (fn) { return fn(); }
  };

  function seed() {
    PORTAL.handle({ action: 'ping' }, store);
    var st = mem.settings; st.forEach(function (r) { if (r.key === 'adminPassword') r.value = '123456'; });
    var first = ['أحمد', 'محمد', 'سالم', 'خالد', 'سعيد', 'عبدالله', 'يوسف', 'حمد', 'ناصر', 'فهد', 'علي', 'مازن', 'هيثم', 'عمر', 'بدر', 'سيف', 'راشد', 'مالك', 'زياد', 'إبراهيم'];
    var last = ['البلوشي', 'الحارثي', 'السعدي', 'الهنائي', 'الكندي', 'الريامي', 'العامري', 'الشكيلي', 'المعمري', 'الغافري', 'البوسعيدي', 'الراشدي'];
    var mid = ['سالم', 'محمد', 'خلفان', 'سعيد', 'علي', 'حمد', 'ناصر', 'سليمان'];
    var classes = ['5/1', '5/2', '6/1', '6/2', '7/1', '7/2'];
    var sheets = {
      'المعلمون': [['اسم المعلم', 'الرقم السري', 'الصفوف التي يدرسها'],
        ['محمد بن سالم الحارثي', '1111a', '7/1، 7/2'],
        ['خالد بن سعيد الكندي', '2222b', '5/1، 5/2، 6/1'],
        ['سعيد بن علي العامري', '3333c', '6/1، 6/2، 7/1'],
        ['ناصر بن حمد الريامي', '4444d', '5/2، 6/2، 7/2']],
      'الطلاب': [['اسم الطالب', 'الصف']]
    };
    var n = 0;
    classes.forEach(function (c) {
      for (var i = 0; i < 12; i++) {
        sheets['الطلاب'].push([first[(n * 7 + i) % first.length] + ' بن ' + mid[(n + i) % mid.length] + ' ' + last[(n * 5 + i * 3) % last.length], c]);
        n++;
      }
    });
    PORTAL.handle({ action: 'importData', auth: { role: 'admin', password: '123456' }, data: { sheets: sheets, mode: 'replace' } }, store);
    // مخالفات عشوائية خلال آخر 30 يومًا
    var students = mem.students, teachers = mem.teachers;
    var types = mem.types.filter(function (t) { return t.kind !== 'pos'; }), ptypes = mem.types.filter(function (t) { return t.kind === 'pos'; });
    var actions = ['تنبيه شفهي', 'إنذار كتابي', 'التواصل مع ولي الأمر', 'تحويل للأخصائي الاجتماعي', ''];
    var vs = [];
    var periods = ['الطابور الصباحي', 'الحصة 1', 'الحصة 2', 'الحصة 3', 'الحصة 4', 'الحصة 5', 'الحصة 6', 'الحصة 7', 'الفسحة'];
    for (var k = 0; k < 140; k++) {
      var s = students[(k * 13 + 5) % students.length];
      var tt = teachers.filter(function (t) { return t.classes.indexOf(s['class']) >= 0; });
      var t = tt[k % tt.length];
      var isPos = k % 3 === 1;
      var ty = isPos ? ptypes[(k * 3) % ptypes.length] : (k % 6 === 0 ? types[(k * 5) % types.length] : types[(k * 7) % 9]);
      var d = new Date(); d.setDate(d.getDate() - ((k * 7) % 60));
      if (d.getDay() === 5 || d.getDay() === 6) d.setDate(d.getDate() - 2);
      var ds = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
      vs.push({ id: 'M' + (1000 + k), date: ds, time: '', period: periods[(k * 5 + (k % 4)) % periods.length], studentId: s.id, studentName: s.name, 'class': s['class'],
        teacherId: t.id, teacherName: t.name, typeId: ty.id, typeName: ty.name, level: isPos ? '' : ty.level, points: ty.points, kind: isPos ? 'pos' : 'neg',
        action: isPos ? '' : actions[k % actions.length], notes: '', createdAt: d.toISOString() });
    }
    mem.violations = vs;
    save();
  }

  return {
    handle: function (req) { load(); return PORTAL.handle(req, store); },
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} mem = null; load(); }
  };
})();
