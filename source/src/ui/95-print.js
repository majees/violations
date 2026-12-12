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
