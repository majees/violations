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
