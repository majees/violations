/* رصيد — النواة المشتركة (ملف مُولَّد، لا تعدّله) */
/* =====================================================================
 *  بوابة المخالفات — المنطق المشترك (يعمل في Google Apps Script وفي المتصفح)
 *  لا تعدّل هذا الجزء إلا إذا كنت تعرف ما تفعل.
 * ===================================================================== */
var PORTAL = (function () {
  var VERSION = '3.0.0';
  var DEFAULT_SCHOOL = 'مدرسة ضرار بن الخطاب للبنين (5-7)';

  var TABLES = {
    settings: { sheet: 'الإعدادات', fields: ['key', 'value', 'note'],
      headers: ['المفتاح', 'القيمة', 'شرح'] },
    teachers: { sheet: 'المعلمون', fields: ['id', 'name', 'pin', 'classes', 'phone'],
      headers: ['المعرف', 'اسم المعلم', 'الرقم السري', 'الصفوف التي يدرسها', 'الهاتف'] },
    classes: { sheet: 'الصفوف', fields: ['name'], headers: ['الصف'] },
    students: { sheet: 'الطلاب', fields: ['id', 'name', 'class', 'guardian', 'phone'],
      headers: ['المعرف', 'اسم الطالب', 'الصف', 'ولي الأمر', 'هاتف ولي الأمر'] },
    types: { sheet: 'أنواع المخالفات', fields: ['id', 'name', 'level', 'points', 'kind'],
      headers: ['المعرف', 'المخالفة', 'الدرجة', 'النقاط', 'النوع'] },
    cases: { sheet: 'الحالات', fields: ['id', 'studentId', 'studentName', 'class', 'status', 'reason', 'openedAt', 'closedAt', 'outcome', 'entries'],
      headers: ['المعرف', 'معرف الطالب', 'اسم الطالب', 'الصف', 'الحالة', 'السبب', 'تاريخ الفتح', 'تاريخ الإغلاق', 'النتيجة', 'المتابعات'] },
    acks: { sheet: 'الإجراءات المنفذة', fields: ['id', 'studentId', 'ruleId', 'level', 'at', 'note'],
      headers: ['المعرف', 'معرف الطالب', 'القاعدة', 'المستوى', 'التاريخ', 'ملاحظة'] },
    violations: { sheet: 'المخالفات',
      fields: ['id', 'date', 'time', 'period', 'studentId', 'studentName', 'class', 'teacherId', 'teacherName',
        'typeId', 'typeName', 'level', 'points', 'action', 'notes', 'createdAt', 'kind'],
      headers: ['المعرف', 'التاريخ', 'الوقت', 'الحصة', 'معرف الطالب', 'اسم الطالب', 'الصف', 'معرف المعلم', 'اسم المعلم',
        'معرف المخالفة', 'المخالفة', 'الدرجة', 'النقاط', 'الإجراء المتخذ', 'ملاحظات', 'وقت التسجيل', 'النوع'] }
  };

  var LEVELS = ['بسيطة', 'متوسطة', 'جسيمة'];

  var DEFAULT_TYPES = [
    ['التأخر عن الحصة', 'بسيطة', 1],
    ['عدم إحضار الكتب أو الأدوات', 'بسيطة', 1],
    ['عدم أداء الواجب المنزلي', 'بسيطة', 1],
    ['عدم الالتزام بالزي المدرسي', 'بسيطة', 1],
    ['النوم أو عدم الانتباه أثناء الحصة', 'بسيطة', 1],
    ['إثارة الفوضى داخل الفصل', 'متوسطة', 2],
    ['الخروج من الفصل دون إذن', 'متوسطة', 2],
    ['استخدام الهاتف أثناء الحصة', 'متوسطة', 2],
    ['عدم احترام المعلم أو الزملاء', 'متوسطة', 2],
    ['التلفظ بألفاظ غير لائقة', 'جسيمة', 3],
    ['الاعتداء على زميل', 'جسيمة', 3],
    ['إتلاف ممتلكات المدرسة', 'جسيمة', 3],
    ['الهروب من المدرسة', 'جسيمة', 3]
  ];

  var DEFAULT_POS_TYPES = [
    ['مشاركة متميزة في الحصة', 2], ['مساعدة زميل', 1], ['الالتزام والانضباط', 1], ['تحسّن ملحوظ في السلوك', 2],
    ['مبادرة أو عمل تطوعي', 3], ['تفوّق في نشاط أو اختبار', 2], ['النظافة والترتيب', 1], ['احترام وأدب في التعامل', 1]
  ];
  var DEFAULT_LADDER = [
    { id: 'L1', kind: 'count', level: 'بسيطة', count: 3, action: 'التواصل مع ولي الأمر' },
    { id: 'L2', kind: 'count', level: 'متوسطة', count: 2, action: 'تحويل الطالب للأخصائي الاجتماعي' },
    { id: 'L3', kind: 'count', level: 'جسيمة', count: 1, action: 'إبلاغ إدارة المدرسة وفتح ملف حالة' },
    { id: 'L4', kind: 'points', level: '', count: 10, action: 'استدعاء ولي الأمر إلى المدرسة' }
  ];
  var DEFAULT_TEMPLATES = {
    neg: 'السلام عليكم ورحمة الله،\nولي أمر الطالب {الطالب} المحترم،\nنحيطكم علمًا بأنه تم رصد ملاحظة سلوكية على ابنكم: «{السلوك}» بتاريخ {التاريخ}.\nنأمل تعاونكم في توجيهه، شاكرين لكم حسن متابعتكم.\n{المدرسة}',
    pos: 'السلام عليكم ورحمة الله،\nولي أمر الطالب {الطالب} المحترم،\nيسعدنا إبلاغكم بتميّز ابنكم: «{السلوك}» بتاريخ {التاريخ}. نفخر به ونتمنى له دوام التفوق.\n{المدرسة}',
    ladder: 'السلام عليكم ورحمة الله،\nولي أمر الطالب {الطالب} المحترم،\nنظرًا لتكرار الملاحظات السلوكية على ابنكم، نرجو {الإجراء}.\nشاكرين تعاونكم.\n{المدرسة}'
  };

  /* ------------------------------ أدوات مساعدة ------------------------------ */
  function s(v) { return v === null || v === undefined ? '' : String(v).trim(); }
  function latinDigits(str) {
    return String(str)
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
  }
  function normName(v) { return latinDigits(s(v)).replace(/\s+/g, ' '); }
  function normClass(v) {
    var x = normName(v);
    x = x.replace(/(\d)\s*[\\\-_–—.]\s*(\d)/g, '$1/$2').replace(/\s*\/\s*/g, '/');
    return x;
  }
  /** مفتاح للمقارنة: يوحّد الهمزات والتاء المربوطة ويحذف التشكيل */
  function key(v) {
    return normName(v).toLowerCase()
      .replace(/[ً-ٰٟـ]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
  }
  function uid(prefix) {
    return prefix + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase();
  }
  function safeId(v) { v = s(v); return /^[A-Za-z0-9_-]{2,40}$/.test(v) ? v : ''; }
  var PIN_LETTERS = 'abcdefghjkmnpqrstuvwxyz';
  function normPin(v) { return latinDigits(s(v)).toLowerCase().replace(/\s+/g, ''); }
  function isValidPin(p) { p = s(p); return /^[0-9a-z]{5}$/.test(p) && (p.match(/[a-z]/g) || []).length === 1; }
  function randomPin() {
    var d = randomDigits(4).split(''), pos = Math.floor(Math.random() * 5);
    d.splice(pos, 0, PIN_LETTERS.charAt(Math.floor(Math.random() * PIN_LETTERS.length)));
    return d.join('');
  }
  function randomDigits(n) {
    var out = '';
    for (var i = 0; i < n; i++) out += String(Math.floor(Math.random() * 10));
    if (out.charAt(0) === '0') out = String(1 + Math.floor(Math.random() * 9)) + out.slice(1);
    return out;
  }
  function splitList(v) {
    return s(v).split(/[,،;؛\n|]+/).map(normClass).filter(function (x) { return x; });
  }
  function uniq(arr) {
    var seen = {}, out = [];
    arr.forEach(function (x) { var k = key(x); if (x && !seen[k]) { seen[k] = 1; out.push(x); } });
    return out;
  }
  function classSort(a, b) {
    var na = a.match(/\d+/g) || [], nb = b.match(/\d+/g) || [];
    for (var i = 0; i < Math.max(na.length, nb.length); i++) {
      var x = parseInt(na[i] || '0', 10), y = parseInt(nb[i] || '0', 10);
      if (x !== y) return x - y;
    }
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function todayStr() {
    var d = new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function fail(msg, code) { var e = new Error(msg); e.code = code || 'ERR'; return e; }
  function findBy(list, field, val) {
    for (var i = 0; i < list.length; i++) if (s(list[i][field]) === s(val)) return list[i];
    return null;
  }
  function settingsMap(store) {
    var m = {};
    store.read('settings').forEach(function (r) { m[s(r.key)] = s(r.value); });
    return m;
  }
  function setSetting(store, k, value) {
    var rows = store.read('settings');
    var r = findBy(rows, 'key', k);
    if (r) r.value = value; else rows.push({ key: k, value: value, note: '' });
    store.write('settings', rows);
  }

  /* ------------------------------ التهيئة ------------------------------ */
  function ensureSetup(store) {
    var st = store.read('settings');
    if (!st.length) {
      store.write('settings', [
        { key: 'schoolName', value: DEFAULT_SCHOOL, note: 'اسم المدرسة الظاهر في البوابة' },
        { key: 'adminPassword', value: randomDigits(6), note: 'كلمة مرور مدير النظام — يمكنك تغييرها من هنا أو من البوابة' },
        { key: 'notifyEmail', value: '', note: 'بريد إلكتروني يصله إشعار عند كل مخالفة جديدة (اتركه فارغًا لإيقاف الإشعارات)' }
      ]);
    }
    ['teachers', 'classes', 'students', 'violations', 'cases', 'acks'].forEach(function (t) { store.read(t); });
    if (!store.read('types').length) {
      store.write('types', DEFAULT_TYPES.map(function (t, i) {
        return { id: 'V' + (101 + i), name: t[0], level: t[1], points: String(t[2]), kind: 'neg' };
      }));
    }
    return settingsMap(store);
  }

  /* ------------------------------ الصلاحيات ------------------------------ */
  function authenticate(req, store, settings) {
    var a = req.auth || {};
    if (a.role === 'admin') {
      if (s(a.password) && latinDigits(s(a.password)) === latinDigits(s(settings.adminPassword))) {
        return { role: 'admin', id: 'admin', name: 'مدير النظام' };
      }
      throw fail('كلمة مرور مدير النظام غير صحيحة', 'AUTH');
    }
    if (a.role === 'teacher') {
      var t = findBy(store.read('teachers'), 'id', a.teacherId);
      if (!t) throw fail('لم يتم العثور على المعلم، ربما حُذف من النظام', 'AUTH');
      if (!s(t.pin) || normPin(t.pin) !== normPin(a.pin)) throw fail('الرقم السري غير صحيح', 'AUTH');
      return { role: 'teacher', id: t.id, name: t.name, classes: splitList(t.classes) };
    }
    throw fail('يلزم تسجيل الدخول أولًا', 'AUTH');
  }

  function publicTeachers(list) {
    return list.map(function (t) { return { id: t.id, name: t.name }; })
      .sort(function (a, b) { return a.name.localeCompare(b.name, 'ar'); });
  }

  function allClasses(store) {
    var names = store.read('classes').map(function (c) { return normClass(c.name); });
    store.read('students').forEach(function (st) { names.push(normClass(st['class'])); });
    store.read('teachers').forEach(function (t) { names = names.concat(splitList(t.classes)); });
    return uniq(names.filter(function (x) { return x; })).sort(classSort);
  }

  /* ------------------------------ تحميل البيانات ------------------------------ */
  function bootstrap(user, store, settings) {
    var types = store.read('types');
    var violations = store.read('violations');
    var out = {
      user: user, school: settings.schoolName || DEFAULT_SCHOOL, version: VERSION,
      types: types, levels: LEVELS, serverTime: new Date().toISOString(),
      config: publicConfig(settings)
    };
    if (user.role === 'admin') {
      out.teachers = store.read('teachers').map(function (t) {
        return { id: t.id, name: t.name, pin: t.pin, classes: splitList(t.classes), phone: t.phone };
      });
      out.classes = allClasses(store);
      out.students = store.read('students');
      out.violations = violations;
      out.settings = { schoolName: settings.schoolName, notifyEmail: settings.notifyEmail };
      out.cases = store.read('cases');
      out.acks = store.read('acks');
    } else {
      var mine = {};
      user.classes.forEach(function (c) { mine[key(c)] = 1; });
      out.teachers = [{ id: user.id, name: user.name, classes: user.classes }];
      out.classes = user.classes.slice().sort(classSort);
      out.students = store.read('students').filter(function (st) { return mine[key(normClass(st['class']))]; });
      out.violations = violations.filter(function (v) { return mine[key(normClass(v['class']))] || v.teacherId === user.id; });
    }
    return out;
  }

  /* ------------------------------ المخالفات ------------------------------ */
  function addViolation(user, d, store, settings) {
    d = d || {};
    var vs = store.read('violations');
    if (d.id && findBy(vs, 'id', d.id)) return { violation: findBy(vs, 'id', d.id), duplicate: true };
    var student = findBy(store.read('students'), 'id', d.studentId);
    if (!student) throw fail('الطالب غير موجود في النظام');
    var cls = normClass(student['class']);
    var teacher;
    if (user.role === 'teacher') {
      var ok = user.classes.some(function (c) { return key(c) === key(cls); });
      if (!ok) throw fail('هذا الطالب ليس في أحد الصفوف التي تدرّسها');
      teacher = { id: user.id, name: user.name };
    } else {
      var t = d.teacherId ? findBy(store.read('teachers'), 'id', d.teacherId) : null;
      teacher = t ? { id: t.id, name: t.name } : { id: 'admin', name: 'مدير النظام' };
    }
    var type = findBy(store.read('types'), 'id', d.typeId);
    var typeName = type ? type.name : normName(d.typeName);
    if (!typeName) throw fail('اختر نوع السلوك');
    var kind = type ? (type.kind === 'pos' ? 'pos' : 'neg') : (d.kind === 'pos' ? 'pos' : 'neg');
    var date = /^\d{4}-\d{2}-\d{2}$/.test(s(d.date)) ? s(d.date) : todayStr();
    var row = {
      id: s(d.id) || uid('M'), date: date, time: s(d.time), period: s(d.period),
      studentId: student.id, studentName: student.name, 'class': cls,
      teacherId: teacher.id, teacherName: teacher.name,
      typeId: type ? type.id : '', typeName: typeName,
      level: kind === 'pos' ? '' : (type ? type.level : (LEVELS.indexOf(s(d.level)) >= 0 ? s(d.level) : '')),
      points: type ? s(type.points) : (latinDigits(s(d.points)) || '1'),
      action: normName(d.action), notes: s(d.notes).slice(0, 1000),
      createdAt: new Date().toISOString(), kind: kind
    };
    store.append('violations', row);
    if (settings.notifyEmail && store.mail && kind === 'neg') {
      try {
        store.mail(settings.notifyEmail,
          'مخالفة جديدة: ' + row.studentName + ' (' + row['class'] + ')',
          '<div dir="rtl" style="font-family:Tahoma,Arial">' +
          '<h3>تم تسجيل مخالفة جديدة — ' + (settings.schoolName || '') + '</h3>' +
          '<p><b>الطالب:</b> ' + row.studentName + ' — <b>الصف:</b> ' + row['class'] + '</p>' +
          '<p><b>المخالفة:</b> ' + row.typeName + (row.level ? ' (' + row.level + ')' : '') + '</p>' +
          '<p><b>المعلم:</b> ' + row.teacherName + ' — <b>التاريخ:</b> ' + row.date + (row.period ? ' — <b>الحصة:</b> ' + row.period : '') + '</p>' +
          (row.action ? '<p><b>الإجراء:</b> ' + row.action + '</p>' : '') +
          (row.notes ? '<p><b>ملاحظات:</b> ' + row.notes + '</p>' : '') + '</div>');
      } catch (e) { /* تجاهل أخطاء البريد */ }
    }
    return { violation: row };
  }

  function deleteViolation(user, d, store) {
    var v = findBy(store.read('violations'), 'id', d.id);
    if (!v) return { deleted: false };
    if (user.role !== 'admin' && v.teacherId !== user.id) throw fail('يمكنك حذف المخالفات التي سجّلتها أنت فقط');
    store.remove('violations', v.id);
    return { deleted: true };
  }

  /* ------------------------------ الإدارة ------------------------------ */
  function saveTeacher(d, store) {
    var list = store.read('teachers');
    var name = normName(d.name);
    if (!name) throw fail('اكتب اسم المعلم');
    var dup = list.filter(function (t) { return key(t.name) === key(name) && t.id !== d.id; })[0];
    if (dup) throw fail('يوجد معلم بنفس الاسم');
    var classes = uniq((Array.isArray(d.classes) ? d.classes : splitList(d.classes)).map(normClass)).sort(classSort);
    var t = d.id ? findBy(list, 'id', d.id) : null;
    if (!t) { t = { id: uid('T') }; list.push(t); }
    t.name = name;
    var np = normPin(d.pin);
    if (np && np !== normPin(t.pin) && !isValidPin(np)) throw fail('الرقم السري يجب أن يكون 5 خانات: 4 أرقام وحرف إنجليزي صغير واحد (مثال: 48k27)');
    t.pin = np || t.pin || randomPin();
    t.classes = classes.join('، ');
    t.phone = latinDigits(s(d.phone));
    store.write('teachers', list);
    syncClasses(store, classes);
    return { teacher: { id: t.id, name: t.name, pin: t.pin, classes: classes, phone: t.phone } };
  }

  function syncClasses(store, extra) {
    var rows = store.read('classes');
    var have = {};
    rows.forEach(function (r) { have[key(r.name)] = 1; });
    var added = false;
    (extra || []).forEach(function (c) { c = normClass(c); if (c && !have[key(c)]) { rows.push({ name: c }); have[key(c)] = 1; added = true; } });
    if (added) store.write('classes', rows.sort(function (a, b) { return classSort(a.name, b.name); }));
  }

  function saveStudent(d, store) {
    var list = store.read('students');
    var name = normName(d.name), cls = normClass(d['class']);
    if (!name) throw fail('اكتب اسم الطالب');
    if (!cls) throw fail('اختر صف الطالب');
    var dup = list.filter(function (x) { return key(x.name) === key(name) && key(x['class']) === key(cls) && x.id !== d.id; })[0];
    if (dup) throw fail('هذا الطالب موجود في الصف نفسه');
    var st = d.id ? findBy(list, 'id', d.id) : null;
    if (!st) { st = { id: uid('S') }; list.push(st); }
    st.name = name; st['class'] = cls; st.guardian = normName(d.guardian); st.phone = latinDigits(s(d.phone));
    store.write('students', list);
    syncClasses(store, [cls]);
    return { student: st };
  }

  function saveClass(d, store) {
    var name = normClass(d.name), old = normClass(d.oldName);
    if (!name) throw fail('اكتب اسم الصف');
    var rows = store.read('classes');
    if (old && key(old) !== key(name)) {
      if (findBy(rows.map(function (r) { return { k: key(r.name) }; }), 'k', key(name))) throw fail('يوجد صف بهذا الاسم');
      rows = rows.filter(function (r) { return key(r.name) !== key(old); });
      rows.push({ name: name });
      store.write('classes', rows.sort(function (a, b) { return classSort(a.name, b.name); }));
      var sts = store.read('students'); var ch = false;
      sts.forEach(function (x) { if (key(x['class']) === key(old)) { x['class'] = name; ch = true; } });
      if (ch) store.write('students', sts);
      var ts = store.read('teachers'); ch = false;
      ts.forEach(function (t) {
        var cl = splitList(t.classes); var n = cl.map(function (c) { return key(c) === key(old) ? name : c; });
        if (n.join() !== cl.join()) { t.classes = n.join('، '); ch = true; }
      });
      if (ch) store.write('teachers', ts);
      var vs = store.read('violations'); ch = false;
      vs.forEach(function (v) { if (key(v['class']) === key(old)) { v['class'] = name; ch = true; } });
      if (ch) store.write('violations', vs);
    } else {
      syncClasses(store, [name]);
    }
    return { 'class': name };
  }

  function deleteClass(d, store) {
    var name = normClass(d.name);
    var n = store.read('students').filter(function (x) { return key(x['class']) === key(name); }).length;
    if (n) throw fail('في هذا الصف ' + n + ' طالبًا. احذفهم أو انقلهم إلى صف آخر أولًا');
    store.write('classes', store.read('classes').filter(function (r) { return key(r.name) !== key(name); }));
    var ts = store.read('teachers'); var ch = false;
    ts.forEach(function (t) {
      var cl = splitList(t.classes); var n2 = cl.filter(function (c) { return key(c) !== key(name); });
      if (n2.length !== cl.length) { t.classes = n2.join('، '); ch = true; }
    });
    if (ch) store.write('teachers', ts);
    return { deleted: true };
  }

  function saveType(d, store) {
    var list = store.read('types');
    var name = normName(d.name);
    if (!name) throw fail('اكتب وصف السلوك');
    var dup = list.filter(function (x) { return key(x.name) === key(name) && x.id !== d.id; })[0];
    if (dup) throw fail('هذا النوع موجود مسبقًا');
    var t = d.id ? findBy(list, 'id', d.id) : null;
    if (!t) { t = { id: uid(d.kind === 'pos' ? 'P' : 'V') }; list.push(t); }
    t.name = name;
    t.kind = d.kind === 'pos' ? 'pos' : (t.kind === 'pos' && d.kind === undefined ? 'pos' : 'neg');
    t.level = t.kind === 'pos' ? '' : (LEVELS.indexOf(s(d.level)) >= 0 ? s(d.level) : 'بسيطة');
    var pts = parseInt(latinDigits(s(d.points)), 10);
    t.points = String(pts > 0 && pts < 100 ? pts : (t.kind === 'pos' ? 1 : LEVELS.indexOf(t.level) + 1));
    store.write('types', list);
    return { type: t };
  }

  function deleteRow(table, d, store) {
    var list = store.read(table);
    var n = list.filter(function (x) { return x.id !== d.id; });
    store.write(table, n);
    return { deleted: list.length !== n.length };
  }

  function deleteStudentsOfClass(d, store) {
    var name = normClass(d.name);
    var list = store.read('students');
    var n = list.filter(function (x) { return key(x['class']) !== key(name); });
    store.write('students', n);
    return { deleted: list.length - n.length };
  }

  function parseJSON(v, def) { try { var x = JSON.parse(v); return x && typeof x === 'object' ? x : def; } catch (e) { return def; } }
  function cleanLadder(list) {
    if (!Array.isArray(list)) throw fail('سلّم الإجراءات غير صالح');
    return list.slice(0, 20).map(function (r, i) {
      var kind = r.kind === 'points' ? 'points' : 'count';
      var c = parseInt(latinDigits(s(r.count)), 10);
      if (!(c >= 1 && c <= 200)) throw fail('عدد غير صالح في القاعدة ' + (i + 1));
      if (!normName(r.action)) throw fail('اكتب الإجراء في القاعدة ' + (i + 1));
      return { id: /^[A-Za-z0-9]{1,12}$/.test(s(r.id)) ? s(r.id) : 'L' + Date.now().toString(36).slice(-5) + i, kind: kind,
        level: kind === 'count' && LEVELS.indexOf(s(r.level)) >= 0 ? s(r.level) : (kind === 'count' ? 'بسيطة' : ''), count: c, action: normName(r.action).slice(0, 200) };
    });
  }
  function publicConfig(settings) {
    var t = parseJSON(settings.templates, {}), tp = {};
    ['neg', 'pos', 'ladder'].forEach(function (k) { tp[k] = s(t[k]) || DEFAULT_TEMPLATES[k]; });
    var lad = parseJSON(settings.ladder, null);
    return { ladder: Array.isArray(lad) ? lad : DEFAULT_LADDER.slice(), templates: tp, brand: parseJSON(settings.brand, { logo: '', accent: '' }) };
  }
  function ensurePositive(store) {
    var list = store.read('types');
    if (list.some(function (t) { return t.kind === 'pos'; })) return;
    DEFAULT_POS_TYPES.forEach(function (p, i) { list.push({ id: 'P' + (101 + i), name: p[0], level: '', points: String(p[1]), kind: 'pos' }); });
    store.write('types', list);
  }
  function regeneratePins(d, store) {
    var list = store.read('teachers'), ids = Array.isArray(d.ids) ? d.ids : null, n = 0;
    list.forEach(function (t) { if (!ids || ids.indexOf(t.id) >= 0) { if (d.onlyInvalid && isValidPin(t.pin)) return; t.pin = randomPin(); n++; } });
    store.write('teachers', list);
    return { changed: n };
  }

  /* ------------------------------ الحالات ------------------------------ */
  function saveCase(d, store) {
    var list = store.read('cases');
    var c = d.id ? findBy(list, 'id', d.id) : null;
    if (!c) {
      var st = findBy(store.read('students'), 'id', d.studentId);
      if (!st) throw fail('الطالب غير موجود');
      var open = list.filter(function (x) { return x.studentId === st.id && x.status !== 'closed'; })[0];
      if (open) return { 'case': open, existing: true };
      c = { id: uid('C'), studentId: st.id, studentName: st.name, 'class': normClass(st['class']), status: 'open', openedAt: todayStr(), closedAt: '', outcome: '', entries: '[]' };
      list.push(c);
    }
    if (d.reason !== undefined) c.reason = s(d.reason).slice(0, 1000);
    if (d.status === 'closed') { c.status = 'closed'; c.closedAt = todayStr(); c.outcome = s(d.outcome).slice(0, 1000); }
    if (d.status === 'open') { c.status = 'open'; c.closedAt = ''; }
    store.write('cases', list);
    return { 'case': c };
  }
  function addCaseEntry(d, store) {
    var list = store.read('cases'), c = findBy(list, 'id', d.caseId);
    if (!c) throw fail('الحالة غير موجودة');
    var text = s(d.text).slice(0, 2000);
    if (!text) throw fail('اكتب تفاصيل المتابعة');
    var entries = parseJSON(c.entries, []);
    if (!Array.isArray(entries)) entries = [];
    if (d.removeId) entries = entries.filter(function (e) { return e.id !== d.removeId; });
    else entries.push({ id: uid('E'), date: /^\d{4}-\d{2}-\d{2}$/.test(s(d.date)) ? s(d.date) : todayStr(), type: normName(d.type) || 'متابعة', text: text });
    c.entries = JSON.stringify(entries);
    store.write('cases', list);
    return { 'case': c };
  }
  function removeCaseEntry(d, store) {
    var list = store.read('cases'), c = findBy(list, 'id', d.caseId);
    if (!c) throw fail('الحالة غير موجودة');
    var entries = parseJSON(c.entries, []).filter(function (e) { return e.id !== d.entryId; });
    c.entries = JSON.stringify(entries); store.write('cases', list);
    return { 'case': c };
  }
  function ackAlert(d, store) {
    var list = store.read('acks');
    var sid = s(d.studentId), rid = s(d.ruleId);
    if (!/^[A-Za-z0-9_-]+$/.test(sid) || !/^[A-Za-z0-9]+$/.test(rid)) throw fail('بيانات غير صالحة');
    var id = sid + '_' + rid, a = findBy(list, 'id', id);
    if (!a) { a = { id: id, studentId: sid, ruleId: rid }; list.push(a); }
    a.level = String(parseInt(d.level, 10) || 1); a.at = todayStr(); a.note = s(d.note).slice(0, 300);
    store.write('acks', list);
    return { ack: a };
  }

  /* ------------------------------ تحليلات مشتركة ------------------------------ */
  function studentScore(list) {
    var r = { neg: 0, pos: 0, negPts: 0, posPts: 0, byLevel: {} };
    list.forEach(function (v) {
      var p = parseFloat(v.points) || (v.kind === 'pos' ? 1 : 1);
      if (v.kind === 'pos') { r.pos++; r.posPts += p; }
      else { r.neg++; r.negPts += p; var L = v.level || 'غير مصنفة'; r.byLevel[L] = (r.byLevel[L] || 0) + 1; }
    });
    r.score = Math.max(0, Math.min(100, 100 - r.negPts + r.posPts));
    r.band = r.score >= 90 ? 'ممتاز' : r.score >= 75 ? 'جيد' : r.score >= 55 ? 'يحتاج متابعة' : 'حرج';
    return r;
  }
  /** يقيّم سلّم الإجراءات لطالب: يعيد القواعد التي بلغها ولم يُنفَّذ إجراؤها */
  function evalLadder(list, ladder, acks) {
    var sc = studentScore(list), out = [];
    (ladder || []).forEach(function (r) {
      var val = r.kind === 'points' ? sc.negPts : (sc.byLevel[r.level] || 0);
      var lvl = Math.floor(val / (r.count || 1));
      if (lvl < 1) return;
      var done = 0;
      (acks || []).forEach(function (a) { if (a.ruleId === r.id) done = Math.max(done, parseInt(a.level, 10) || 0); });
      out.push({ rule: r, value: val, level: lvl, done: done, pending: lvl > done });
    });
    return out;
  }

  function saveSettings(d, store) {
    if (d.schoolName !== undefined) {
      if (!normName(d.schoolName)) throw fail('اسم المدرسة مطلوب');
      setSetting(store, 'schoolName', normName(d.schoolName));
    }
    if (d.notifyEmail !== undefined) {
      var em = s(d.notifyEmail);
      if (em && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) throw fail('البريد الإلكتروني غير صحيح');
      setSetting(store, 'notifyEmail', em);
    }
    if (d.ladder !== undefined) setSetting(store, 'ladder', JSON.stringify(cleanLadder(d.ladder)));
    if (d.templates !== undefined) {
      var tp = {}; ['neg', 'pos', 'ladder'].forEach(function (k) { tp[k] = s(d.templates[k]).slice(0, 1500) || DEFAULT_TEMPLATES[k]; });
      setSetting(store, 'templates', JSON.stringify(tp));
    }
    if (d.brand !== undefined) {
      var b = d.brand || {}, logo = s(b.logo);
      if (logo && !/^data:image\/(png|jpeg|webp|svg\+xml);base64,/.test(logo)) throw fail('صيغة الشعار غير مدعومة');
      if (logo.length > 200000) throw fail('الشعار كبير جدًا');
      setSetting(store, 'brand', JSON.stringify({ logo: logo, accent: /^#[0-9a-fA-F]{6}$/.test(s(b.accent)) ? s(b.accent) : '' }));
    }
    if (d.adminPassword !== undefined && s(d.adminPassword)) {
      if (s(d.adminPassword).length < 6) throw fail('كلمة مرور المدير قصيرة (6 خانات على الأقل)');
      setSetting(store, 'adminPassword', latinDigits(s(d.adminPassword)));
    }
    return { saved: true };
  }

  /* ------------------------------ الاستيراد ------------------------------ */
  function cellKeys(row) { return (row || []).map(function (c) { return key(c); }); }
  function hasAny(str, kws) { for (var i = 0; i < kws.length; i++) if (str.indexOf(kws[i]) >= 0) return true; return false; }
  function findCol(hdr, kws, used, excl) {
    for (var i = 0; i < hdr.length; i++) {
      if (used[i]) continue;
      if (excl && hasAny(hdr[i], excl)) continue;
      if (hasAny(hdr[i], kws)) { used[i] = 1; return i; }
    }
    return -1;
  }
  function guessTextCol(rows, start, used) {
    var best = -1, bestN = 0, width = 0;
    rows.forEach(function (r) { width = Math.max(width, r.length); });
    for (var c = 0; c < width; c++) {
      if (used[c]) continue;
      var n = 0;
      for (var r = start; r < rows.length; r++) {
        var v = s(rows[r][c]);
        if (/[ء-ي].*[ء-ي].*\s.*[ء-ي]/.test(v)) n++;
      }
      if (n > bestN) { bestN = n; best = c; }
    }
    return best;
  }

  var K = {
    name: ['اسم', 'الاسم', 'name'],
    teacher: ['معلم', 'مدرس', 'المعلم', 'teacher'],
    student: ['طالب', 'طلاب', 'تلميذ', 'student'],
    pin: ['سري', 'رمز', 'مرور', 'pin', 'password', 'كود'],
    cls: ['صف', 'فصل', 'شعبه', 'class', 'grade'],
    phone: ['هاتف', 'جوال', 'موبايل', 'نقال', 'phone', 'mobile'],
    guardian: ['ولي', 'guardian', 'parent'],
    level: ['درجه', 'فئه', 'تصنيف', 'مستوي', 'خطوره', 'level'],
    points: ['نقاط', 'نقطه', 'points'],
    vname: ['مخالف', 'الوصف', 'البند', 'violation', 'اسم', 'نوع']
  };

  function detectKind(sheetName, hdr) {
    var n = key(sheetName), h = hdr.join(' | ');
    if (/تعليمات|ارشادات|ملاحظات|طريقه|instruction|readme|help/.test(n)) return null;
    if (hasAny(h, ['معرف الطالب']) && hasAny(h, ['معرف المعلم'])) return 'violations';
    if (/ربط|توزيع|تكليف|انصبه|نصاب/.test(n)) return 'links';
    if (/معلم|مدرس|teacher/.test(n)) return 'teachers';
    if (/مخالف|سلوك|violation|type|ايجاب|تعزيز/.test(n)) return 'types';
    if (/طالب|طلاب|طلبه|تلاميذ|student/.test(n)) return 'students';
    if (/^(ال)?(صفوف|فصول)$|^classes?$/.test(n)) return 'classes';
    if (hasAny(h, K.teacher) && hasAny(h, K.pin)) return 'teachers';
    if (hasAny(h, K.teacher) && hasAny(h, K.cls)) return 'links';
    if (hasAny(h, K.teacher)) return 'teachers';
    if (hasAny(h, ['مخالف'])) return 'types';
    if (hasAny(h, K.student) || (hasAny(h, K.name) && hasAny(h, K.cls))) return 'students';
    if (/\d/.test(n)) return 'classSheet';
    if (hasAny(h, K.cls) && hdr.filter(function (x) { return x; }).length === 1) return 'classes';
    return null;
  }

  /**
   * يحلل أوراق ملف الاستيراد. sheets = { "اسم الورقة": [[خلايا الصف الأول], [..]] }
   * ويعيد قوائم منظمة + ملخصًا لكل ورقة.
   */
  function parseImport(sheets) {
    var res = { teachers: [], students: [], types: [], classes: [], links: [], violations: [], report: [] };
    Object.keys(sheets || {}).forEach(function (sheetName) {
      var rows = (sheets[sheetName] || []).map(function (r) { return (r || []).map(s); })
        .filter(function (r) { return r.some(function (c) { return c; }); });
      if (!rows.length) return;
      var hdr = cellKeys(rows[0]);
      var kind = detectKind(sheetName, hdr);
      var info = { sheet: sheetName, kind: kind, count: 0 };
      res.report.push(info);
      if (!kind) return;
      var used = {}, col = {}, start = 1;
      if (kind === 'violations') {
        var vf = TABLES.violations.fields, vh = TABLES.violations.headers.map(key);
        var idx = vf.map(function (f, i) { return hdr.indexOf(vh[i]); });
        for (var vr = 1; vr < rows.length; vr++) {
          var o = {};
          vf.forEach(function (f, i) { o[f] = idx[i] >= 0 ? s(rows[vr][idx[i]]) : ''; });
          if (!o.id || !o.studentId || !o.typeName) continue;
          o['class'] = normClass(o['class']); o.date = latinDigits(o.date);
          res.violations.push(o); info.count++;
        }
        return;
      }
      if (kind !== 'links' && kind !== 'classes') col.id = findCol(hdr, ['المعرف', 'معرف'], used);
      if (kind === 'teachers') {
        col.phone = findCol(hdr, K.phone, used);
        col.pin = findCol(hdr, K.pin, used);
        col.cls = findCol(hdr, K.cls, used);
        col.name = findCol(hdr, K.name.concat(K.teacher), used);
      } else if (kind === 'students' || kind === 'classSheet') {
        col.phone = findCol(hdr, K.phone, used);
        col.guardian = findCol(hdr, K.guardian, used);
        col.cls = findCol(hdr, K.cls, used);
        col.name = findCol(hdr, K.name.concat(K.student), used);
      } else if (kind === 'types') {
        col.kind = findCol(hdr, ['النوع', 'نوع السلوك', 'kind'], used);
        col.level = findCol(hdr, K.level, used);
        col.points = findCol(hdr, K.points, used);
        col.name = findCol(hdr, K.vname, used);
      } else if (kind === 'classes') {
        col.name = findCol(hdr, K.cls, used);
      } else if (kind === 'links') {
        col.teacher = findCol(hdr, K.teacher.concat(K.name), used, K.cls);
        col.cls = findCol(hdr, K.cls, used);
      }
      var anyHeader = Object.keys(used).length > 0;
      if (!anyHeader) start = 0;
      if (col.name === -1 || col.name === undefined) {
        if (kind !== 'links') col.name = kind === 'classes' ? 0 : guessTextCol(rows, start, used);
        if (col.name === -1) col.name = 0;
      }
      for (var r = start; r < rows.length; r++) {
        var row = rows[r];
        var get = function (c) { return c >= 0 && c !== undefined ? s(row[c]) : ''; };
        if (kind === 'links') {
          var tn = normName(get(col.teacher)), cl = splitList(get(col.cls));
          if (tn && cl.length) { res.links.push({ teacher: tn, classes: cl }); info.count++; }
          continue;
        }
        var name = normName(get(col.name));
        if (!name || /^\d+$/.test(name)) continue;
        if (/^[(\[]?\s*مثال/.test(name)) { info.examples = (info.examples || 0) + 1; continue; }
        if (kind !== 'types' && name.length > 70) continue;
        if (kind === 'teachers') {
          res.teachers.push({ id: get(col.id), name: name, pin: latinDigits(get(col.pin)), classes: splitList(get(col.cls)), phone: latinDigits(get(col.phone)) });
        } else if (kind === 'students' || kind === 'classSheet') {
          var c = normClass(get(col.cls)) || (kind === 'classSheet' ? normClass(sheetName) : '');
          if (!c) { info.missingClass = (info.missingClass || 0) + 1; continue; }
          res.students.push({ id: get(col.id), name: name, 'class': c, guardian: normName(get(col.guardian)), phone: latinDigits(get(col.phone)) });
        } else if (kind === 'types') {
          var lv = normName(get(col.level));
          var lvl = LEVELS.filter(function (L) { return key(lv).indexOf(key(L).slice(0, 4)) >= 0; })[0] || '';
          if (!lvl) { var num = parseInt(latinDigits(lv), 10); if (num >= 1 && num <= 3) lvl = LEVELS[num - 1]; }
          var isPos = /ايجاب|تعزيز|تميز|positive/.test(key(sheetName)) || /ايجاب|pos/.test(key(get(col.kind)));
          res.types.push({ id: get(col.id), name: name, kind: isPos ? 'pos' : 'neg', level: isPos ? '' : (lvl || 'بسيطة'), points: latinDigits(get(col.points)) });
        } else if (kind === 'classes') {
          res.classes.push(normClass(name));
        }
        info.count++;
      }
    });
    return res;
  }

  function importData(d, store) {
    var p = parseImport(d.sheets);
    var mode = d.mode === 'replace' ? 'replace' : 'merge';
    var sum = { pinsGenerated: 0, teachers: { added: 0, updated: 0 }, students: { added: 0, updated: 0 }, types: { added: 0, updated: 0 }, classes: 0, report: p.report };
    var T = store.read('teachers'), S = store.read('students'), Y = store.read('types'), C = store.read('classes');

    // ربط المعلمين بالصفوف من ورقة «الربط»
    var linkMap = {};
    p.links.forEach(function (l) { var k = key(l.teacher); linkMap[k] = (linkMap[k] || []).concat(l.classes); });
    Object.keys(linkMap).forEach(function (k) {
      var t = p.teachers.filter(function (x) { return key(x.name) === k; })[0];
      if (!t) {
        var orig = p.links.filter(function (l) { return key(l.teacher) === k; })[0].teacher;
        t = { name: orig, pin: '', classes: [], phone: '', fromLinks: true };
        p.teachers.push(t);
      }
      t.classes = uniq(t.classes.concat(linkMap[k]));
    });

    if (mode === 'replace') {
      if (p.teachers.filter(function (t) { return !t.fromLinks; }).length) T = [];
      if (p.students.length) S = [];
      if (p.types.length) Y = [];
      if (p.students.length || p.classes.length) C = [];
    }

    p.teachers.forEach(function (it) {
      var t = T.filter(function (x) { return key(x.name) === key(it.name); })[0];
      if (t) {
        if (it.pin) { if (isValidPin(normPin(it.pin))) t.pin = normPin(it.pin); else { t.pin = randomPin(); sum.pinsGenerated++; } }
        else if (!isValidPin(t.pin)) { t.pin = randomPin(); sum.pinsGenerated++; }
        if (it.classes.length) t.classes = it.fromLinks ? uniq(splitList(t.classes).concat(it.classes)).sort(classSort).join('، ') : uniq(it.classes).sort(classSort).join('، ');
        if (it.phone) t.phone = it.phone;
        sum.teachers.updated++;
      } else {
        var ipin = isValidPin(normPin(it.pin)) ? normPin(it.pin) : (sum.pinsGenerated++, randomPin());
        T.push({ id: safeId(it.id) || uid('T'), name: it.name, pin: ipin, classes: uniq(it.classes).sort(classSort).join('، '), phone: it.phone || '' });
        sum.teachers.added++;
      }
    });
    p.students.forEach(function (it) {
      var st = S.filter(function (x) { return key(x.name) === key(it.name) && key(x['class']) === key(it['class']); })[0];
      if (st) {
        if (it.guardian) st.guardian = it.guardian;
        if (it.phone) st.phone = it.phone;
        sum.students.updated++;
      } else {
        S.push({ id: safeId(it.id) || uid('S'), name: it.name, 'class': it['class'], guardian: it.guardian, phone: it.phone });
        sum.students.added++;
      }
    });
    p.types.forEach(function (it) {
      var y = Y.filter(function (x) { return key(x.name) === key(it.name); })[0];
      if (y) { y.level = it.level; y.kind = it.kind; if (it.points) y.points = it.points; sum.types.updated++; }
      else { Y.push({ id: safeId(it.id) || uid(it.kind === 'pos' ? 'P' : 'V'), name: it.name, level: it.level, kind: it.kind, points: it.points || (it.kind === 'pos' ? '1' : String(LEVELS.indexOf(it.level) + 1)) }); sum.types.added++; }
    });

    if (p.violations.length) {
      var V = store.read('violations'), have = {}, added = 0;
      V.forEach(function (v) { have[v.id] = 1; });
      p.violations.forEach(function (v) { var id = safeId(v.id); if (id && !have[id]) { v.id = id; V.push(v); have[id] = 1; added++; } });
      if (added) store.write('violations', V);
      sum.violations = { added: added, updated: 0 };
    }
    var cls = C.map(function (c) { return normClass(c.name); }).concat(p.classes);
    S.forEach(function (x) { cls.push(normClass(x['class'])); });
    T.forEach(function (t) { cls = cls.concat(splitList(t.classes)); });
    cls = uniq(cls.filter(function (x) { return x; })).sort(classSort);
    sum.classes = cls.length;

    store.write('teachers', T);
    store.write('students', S);
    store.write('types', Y);
    store.write('classes', cls.map(function (n) { return { name: n }; }));
    return { summary: sum };
  }

  /* ------------------------------ الموزّع الرئيسي ------------------------------ */
  function handle(req, store) {
    try {
      req = req || {};
      var action = s(req.action);
      var settings = ensureSetup(store);
      if (action === 'ping' || action === 'publicInfo') {
        return { ok: true, school: settings.schoolName || DEFAULT_SCHOOL, version: VERSION, teachers: publicTeachers(store.read('teachers')), brand: publicConfig(settings).brand };
      }
      var user = authenticate(req, store, settings);
      var d = req.data || {};
      if (action === 'login') return { ok: true, user: user, school: settings.schoolName || DEFAULT_SCHOOL };
      if (action === 'bootstrap') { var b = bootstrap(user, store, settings); b.ok = true; return b; }

      var write = function (fn) { var r = store.lock(fn); r.ok = true; return r; };
      if (user.role === 'admin' && action !== 'login') ensurePositive(store);
      if (action === 'addViolation') return write(function () { return addViolation(user, d, store, settings); });
      if (action === 'addMany') return write(function () {
        var items = Array.isArray(d.items) ? d.items.slice(0, 80) : [], res = [];
        if (!items.length) throw fail('اختر طالبًا واحدًا على الأقل');
        items.forEach(function (it) { res.push(addViolation(user, it, store, settings).violation); });
        return { violations: res };
      });
      if (action === 'deleteViolation') return write(function () { return deleteViolation(user, d, store); });

      if (user.role !== 'admin') throw fail('هذه العملية متاحة لمدير النظام فقط', 'FORBIDDEN');
      switch (action) {
        case 'saveTeacher': return write(function () { return saveTeacher(d, store); });
        case 'deleteTeacher': return write(function () { return deleteRow('teachers', d, store); });
        case 'saveStudent': return write(function () { return saveStudent(d, store); });
        case 'deleteStudent': return write(function () { return deleteRow('students', d, store); });
        case 'deleteStudentsOfClass': return write(function () { return deleteStudentsOfClass(d, store); });
        case 'saveClass': return write(function () { return saveClass(d, store); });
        case 'deleteClass': return write(function () { return deleteClass(d, store); });
        case 'saveType': return write(function () { return saveType(d, store); });
        case 'deleteType': return write(function () { return deleteRow('types', d, store); });
        case 'saveSettings': return write(function () { return saveSettings(d, store); });
        case 'regeneratePins': return write(function () { return regeneratePins(d, store); });
        case 'saveCase': return write(function () { return saveCase(d, store); });
        case 'addCaseEntry': return write(function () { return addCaseEntry(d, store); });
        case 'removeCaseEntry': return write(function () { return removeCaseEntry(d, store); });
        case 'deleteCase': return write(function () { return deleteRow('cases', d, store); });
        case 'ackAlert': return write(function () { return ackAlert(d, store); });
        case 'importData': return write(function () { return importData(d, store); });
        case 'importFromUrl':
          if (!store.readExternal) throw fail('الاستيراد من رابط غير متاح هنا. افتح الملف في Google Sheets ثم: ملف ← تنزيل ← Microsoft Excel، واستورد الملف الناتج');
          if (!/docs\.google\.com\/spreadsheets/.test(s(d.url))) throw fail('الصق رابط ملف Google Sheets صحيحًا');
          var sheets;
          try { sheets = store.readExternal(s(d.url)); }
          catch (e) { throw fail('تعذّر فتح الملف. تأكد أن صاحب حساب Google المرتبط بالبوابة يملك صلاحية عرض الملف. (' + e.message + ')'); }
          return write(function () { return importData({ sheets: sheets, mode: d.mode }, store); });
        default: throw fail('عملية غير معروفة: ' + action);
      }
    } catch (e) {
      return { ok: false, error: e && e.message ? e.message : String(e), code: (e && e.code) || 'ERR' };
    }
  }

  return {
    VERSION: VERSION, TABLES: TABLES, LEVELS: LEVELS, DEFAULT_SCHOOL: DEFAULT_SCHOOL,
    handle: handle, parseImport: parseImport, normClass: normClass, normName: normName,
    key: key, classSort: classSort, splitList: splitList, uid: uid, latinDigits: latinDigits, randomDigits: randomDigits,
    randomPin: randomPin, isValidPin: isValidPin, normPin: normPin, studentScore: studentScore, evalLadder: evalLadder,
    DEFAULT_LADDER: DEFAULT_LADDER, DEFAULT_TEMPLATES: DEFAULT_TEMPLATES, publicConfig: publicConfig
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = PORTAL;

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
