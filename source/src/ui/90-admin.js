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
