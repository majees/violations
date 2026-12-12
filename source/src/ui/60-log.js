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
