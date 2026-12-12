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
