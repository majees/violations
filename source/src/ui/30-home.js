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

  var low = d.students.map(function (s) { return { s: s, sc: scoreOf(s.id) }; }).filter(function (x) { return x.sc.score < 75; }).sort(function (a, b) { return a.sc.score - b.sc.score; }).slice(0, 6);
  var watch = '<div class="card pad"><h3>' + ic('user') + 'طلاب يحتاجون متابعة</h3>' + (low.length ? '<ul class="plist">' + low.map(function (x) {
    return '<li class="clickable" data-act="openStudent" data-id="' + esc(x.s.id) + '">' + ringHTML(x.sc.score, 40, 5) + '<span class="nm"><b>' + esc(x.s.name) + '</b><small>الصف ' + esc(x.s['class']) + ' · ' + x.sc.neg + ' مخالفة</small></span></li>';
  }).join('') + '</ul>' : '<div class="empty">' + ic('check') + '<div>لا يوجد طالب برصيد أقل من 75 — أحسنتم!</div></div>') + '</div>';
  var mine = all.filter(function (v) { return isAdmin() || v.teacherId === myId(); }).sort(vSort).slice(0, 6);
  var recent = '<div class="card pad"><h3>' + ic('list') + (isAdmin() ? 'آخر ما سُجّل' : 'آخر ما سجّلته') + '<a class="sp" style="font-size:13px;font-weight:500;cursor:pointer" data-act="go" data-v="log">عرض الكل</a></h3>' + (mine.length ? '<ul class="tl">' + mine.map(function (v) { return tlItem(v, true); }).join('') + '</ul>' : '<div class="empty">' + ic('edit') + '<div>لم يُسجَّل شيء بعد</div></div>') + '</div>';

  return '<div class="ph"><div><h1>' + greet() + '، ' + esc(String(u.name || '').split(' ')[0]) + '</h1><p>' + esc(fdate(t)) + ' · ' + esc(schoolName()) + '</p></div>' +
    '<div class="acts"><button class="btn neg" data-act="quickRec" data-v="neg">' + ic('alert') + 'مخالفة</button><button class="btn pos" data-act="quickRec" data-v="pos">' + ic('star') + 'سلوك إيجابي</button></div></div>' +
    kp + '<div class="grid2">' + recent + watch + '</div>';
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
