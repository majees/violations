/* ==================== الطلاب وملف الطالب ==================== */
function vStudents() {
  var d = D(), o = state.st;
  if (o.cls && d.classes.indexOf(o.cls) < 0) o.cls = '';
  var k = PORTAL.key(o.q);
  var list = d.students.filter(function (s) { return (!o.cls || s['class'] === o.cls) && (!k || PORTAL.key(s.name).indexOf(k) >= 0); })
    .map(function (s) { return { s: s, sc: scoreOf(s.id) }; });
  list.sort(function (a, b) {
    if (o.sort === 'low') return a.sc.score - b.sc.score || sortAr(a.s.name, b.s.name);
    if (o.sort === 'high') return b.sc.posPts - a.sc.posPts || b.sc.score - a.sc.score;
    if (o.sort === 'neg') return b.sc.neg - a.sc.neg;
    return PORTAL.classSort(a.s['class'], b.s['class']) || sortAr(a.s.name, b.s.name);
  });
  var shown = list.slice(0, 240);
  return '<div class="ph"><div><h1>الطلاب</h1><p>' + list.length + ' طالبًا' + (o.cls ? ' في الصف ' + esc(o.cls) : '') + '</p></div></div>' +
    '<div class="toolbar"><select class="inp" data-bind="st.cls" data-re="view">' + opt('', 'كل الصفوف', o.cls) + d.classes.map(function (c) { return opt(c, 'الصف ' + c, o.cls); }).join('') + '</select>' +
    '<input class="inp" data-bind="st.q" data-re="view" placeholder="بحث بالاسم…" value="' + esc(o.q) + '">' +
    '<select class="inp" data-bind="st.sort" data-re="view">' + [['name', 'ترتيب: الصف والاسم'], ['low', 'الأقل رصيدًا أولًا'], ['high', 'الأكثر تميزًا أولًا'], ['neg', 'الأكثر مخالفات']].map(function (x) { return opt(x[0], x[1], o.sort); }).join('') + '</select></div>' +
    (shown.length ? '<div class="sgrid">' + shown.map(function (x) {
      return '<div class="card scard" data-act="openStudent" data-id="' + esc(x.s.id) + '">' + ringHTML(x.sc.score, 54, 6) + '<div class="nm"><b>' + esc(x.s.name) + '</b><small><span class="tag">' + esc(x.s['class']) + '</span>' +
        (x.sc.neg ? '<span class="badge b-neg">' + ic('alert') + x.sc.neg + '</span>' : '') + (x.sc.pos ? '<span class="badge b-pos">' + ic('star') + x.sc.pos + '</span>' : '') + '</small></div></div>';
    }).join('') + '</div>' + (list.length > shown.length ? '<p class="mut" style="text-align:center">يُعرض أول 240 — اختر صفًا أو ابحث بالاسم</p>' : '')
      : '<div class="card empty">' + ic('users') + '<div>لا يوجد طلاب' + (isAdmin() ? ' — استوردهم من «الإدارة ← الاستيراد»' : '') + '</div></div>');
}
function vStudent() {
  var s = byId(D().students, state.param);
  if (!s) return '<div class="card empty">' + ic('user') + '<div>الطالب غير موجود أو ليس في صفوفك</div><button class="btn gh" data-act="go" data-v="students">العودة للطلاب</button></div>';
  var all = vOf(s.id).slice().sort(vSort), sc = PORTAL.studentScore(all), pr = state.pr;
  var tabs = [['log', 'list', 'السجل'], ['ladder', 'ladder', 'سلّم الإجراءات']];
  if (isAdmin()) tabs.push(['case', 'folder', 'ملف الحالة']);
  if (!tabs.some(function (t) { return t[0] === pr.tab; })) pr.tab = 'log';
  var body = '';
  if (pr.tab === 'log') {
    var b = rangeBounds(pr.range, pr.from, pr.to);
    var list = all.filter(function (v) { return v.date >= b[0] && v.date <= b[1] && (!pr.kind || kindOf(v) === pr.kind); });
    body = '<div class="card pad"><div class="chips" style="margin-bottom:10px">' + [['', 'الكل'], ['neg', 'المخالفات'], ['pos', 'الإيجابي']].map(function (x) { return '<button class="chip' + (pr.kind === x[0] ? ' on' : '') + '" data-act="prKind" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<div class="chips" style="margin-bottom:12px">' + RANGES.filter(function (r) { return r[0] !== 'today'; }).map(function (r) { return '<button class="chip' + (pr.range === r[0] ? ' on' : '') + '" data-act="prRange" data-v="' + r[0] + '">' + ic('cal') + r[1] + '</button>'; }).join('') +
      (pr.range === 'custom' ? '<input type="date" class="inp" style="width:auto;min-height:36px" data-bind="pr.from" data-re="view" value="' + esc(pr.from) + '"><span>إلى</span><input type="date" class="inp" style="width:auto;min-height:36px" data-bind="pr.to" data-re="view" value="' + esc(pr.to) + '">' : '') + '</div>' +
      (list.length ? '<ul class="tl">' + list.map(function (v) { return tlItem(v, false); }).join('') + '</ul>' : '<div class="empty">' + ic('check') + '<div>' + (all.length ? 'لا توجد سجلات في هذه الفترة' : 'سجل الطالب نظيف') + '</div></div>') + '</div>';
  } else if (pr.tab === 'ladder') {
    var lad = cfg().ladder || [], acks = (D().acks || []).filter(function (a) { return a.studentId === s.id; });
    var ev = PORTAL.evalLadder(all, lad, acks);
    body = '<div class="card pad"><h3>' + ic('ladder') + 'موقع الطالب في سلّم الإجراءات</h3>' + (lad.length ? '<div class="prog">' + lad.map(function (r) {
      var val = r.kind === 'points' ? sc.negPts : (sc.byLevel[r.level] || 0), lvl = Math.floor(val / r.count), rem = val % r.count;
      var e = ev.filter(function (x) { return x.rule.id === r.id; })[0];
      return '<div class="pi"><div><b>' + esc(r.action) + '</b><div class="mut" style="font-size:12.5px">' + (r.kind === 'points' ? 'كل ' + r.count + ' نقاط مخالفات' : 'كل ' + r.count + ' مخالفات ' + esc(r.level)) + '</div></div>' +
        '<span>' + (e && e.pending ? '<span class="badge b-neg">مستحق الآن</span>' : lvl ? '<span class="badge b-pos">نُفّذ ' + lvl + '×</span>' : '<span class="mut">' + rem + ' / ' + r.count + '</span>') + '</span>' +
        '<div class="pt"><div class="pf' + (e && e.pending ? ' hit' : '') + '" style="width:' + (e && e.pending ? 100 : Math.round(rem / r.count * 100)) + '%"></div></div>' +
        (e && e.pending ? '<div style="grid-column:1/-1">' + alertRowHTML(s, e).replace('class="alert-row"', 'class="alert-row" style="padding:8px 0;border:0"') + '</div>' : '') + '</div>';
    }).join('') + '</div>' : '<div class="empty">لم تحدد الإدارة سلّم إجراءات بعد</div>') + '</div>';
  } else {
    var cs = (D().cases || []).filter(function (c) { return c.studentId === s.id; }).sort(function (a, b) { return String(b.openedAt).localeCompare(a.openedAt); });
    body = '<div class="card pad"><h3>' + ic('folder') + 'ملفات الحالة<button class="btn pri sm sp" data-act="openCase" data-id="' + esc(s.id) + '">' + ic('plus') + 'فتح ملف حالة</button></h3>' +
      (cs.length ? cs.map(caseCardHTML).join('') : '<div class="empty">' + ic('folder') + '<div>لا توجد ملفات حالة لهذا الطالب</div></div>') + '</div>';
  }
  return '<div class="ph"><div><a class="mut" style="cursor:pointer;font-size:14px" data-act="back">→ رجوع</a></div></div>' +
    '<div class="card phero">' + ringHTML(sc.score, 116, 11) +
    '<div><h2>' + esc(s.name) + '</h2><div class="meta">الصف ' + esc(s['class']) + (s.guardian ? ' · ولي الأمر: ' + esc(s.guardian) : '') + (s.phone ? ' · <span dir="ltr">' + esc(s.phone) + '</span>' : '') + '</div>' +
    '<div class="stats"><span class="badge" style="background:color-mix(in srgb,' + scoreColor(sc.score) + ' 14%,transparent);color:' + scoreColor(sc.score) + '">' + esc(sc.band) + '</span><span class="badge b-neg">' + sc.neg + ' مخالفة · ' + sn('−' + sc.negPts) + '</span><span class="badge b-pos">' + sc.pos + ' إيجابي · ' + sn('+' + sc.posPts) + '</span>' +
    Object.keys(sc.byLevel).map(function (L) { return '<span class="badge lv-' + esc(L) + '">' + esc(L) + ': ' + sc.byLevel[L] + '</span>'; }).join('') + '</div></div>' +
    '<div class="acts"><button class="btn pri sm" data-act="recFor" data-id="' + esc(s.id) + '">' + ic('plus') + 'تسجيل سلوك</button>' +
    '<button class="btn wa sm" data-act="waStudent" data-id="' + esc(s.id) + '">' + ic('wa') + 'مراسلة ولي الأمر</button>' +
    '<span class="menu"><button class="btn gh sm" data-act="docMenu" data-id="' + esc(s.id) + '">' + ic('print') + 'نماذج وتقارير</button></span></div></div>' +
    '<div class="tabs">' + tabs.map(function (t) { return '<button class="' + (pr.tab === t[0] ? 'on' : '') + '" data-act="prTab" data-v="' + t[0] + '">' + ic(t[1]) + t[2] + '</button>'; }).join('') + '</div>' + body;
}
function docMenu(btn) {
  $$('.menu-pop').forEach(function (m) { m.remove(); });
  var id = btn.dataset.id, pop = document.createElement('div'); pop.className = 'menu-pop';
  pop.innerHTML = [['report', 'file', 'تقرير سلوك الطالب'], ['pledge', 'edit', 'نموذج تعهد سلوكي'], ['summon', 'bell', 'استدعاء ولي الأمر'], ['cert', 'trophy', 'شهادة تقدير']].map(function (x) {
    return '<button data-act="printDoc" data-doc="' + x[0] + '" data-id="' + esc(id) + '">' + ic(x[1]) + x[2] + '</button>';
  }).join('');
  btn.parentNode.appendChild(pop);
}
/* ---------- مراسلة ولي الأمر ---------- */
function waStudent(id) {
  var s = byId(D().students, id); if (!s) return;
  var list = vOf(id).slice().sort(vSort), lastN = list.filter(function (v) { return kindOf(v) === 'neg'; })[0], lastP = list.filter(function (v) { return kindOf(v) === 'pos'; })[0];
  var tp = cfg().templates, base = { student: s.name, cls: s['class'], teacher: (state.session.user || {}).name };
  var opts = [];
  if (lastP) opts.push(['إشادة بآخر سلوك إيجابي', fillTpl(tp.pos, Object.assign({}, base, { behavior: lastP.typeName, date: fshort(lastP.date) }))]);
  if (lastN) opts.push(['إبلاغ بآخر مخالفة', fillTpl(tp.neg, Object.assign({}, base, { behavior: lastN.typeName, date: fshort(lastN.date) }))]);
  opts.push(['رسالة فارغة', 'السلام عليكم ورحمة الله،\nولي أمر الطالب ' + s.name + ' المحترم،\n\n' + schoolName()]);
  openModal('مراسلة ولي أمر ' + s.name, (s.phone ? '<p class="mut" style="margin-top:0">الرقم: <b dir="ltr">' + esc(s.phone) + '</b></p>' : '<p class="help warn" style="margin-top:0">لا يوجد رقم لولي الأمر — سيُطلب منك اختيار جهة الاتصال في واتساب. يمكن إضافة الرقم من «الإدارة ← الطلاب».</p>') +
    '<div class="fld"><label>نوع الرسالة</label><select class="inp" id="waPick">' + opts.map(function (o, i) { return opt(i, o[0], 0); }).join('') + '</select></div>' +
    '<div class="fld"><label>نص الرسالة (يمكنك تعديله)</label><textarea class="inp" id="waText" rows="7">' + esc(opts[0][1]) + '</textarea></div>',
    'فتح واتساب', function () { window.open(waLink(s.phone, $('#waText').value), '_blank'); closeModal(); return Promise.resolve(); }, { cls: 'wa', icon: 'wa', noFocus: true });
  $('#waPick').addEventListener('change', function (e) { $('#waText').value = opts[+e.target.value][1]; });
}
function waLadder(id, ruleId) {
  var s = byId(D().students, id), r = (cfg().ladder || []).filter(function (x) { return x.id === ruleId; })[0]; if (!s || !r) return;
  var txt = fillTpl(cfg().templates.ladder, { student: s.name, cls: s['class'], action: r.action, date: fshort(today()), behavior: '' });
  openModal('رسالة لولي أمر ' + s.name, '<div class="fld"><label>نص الرسالة</label><textarea class="inp" id="waText" rows="7">' + esc(txt) + '</textarea></div>' + (s.phone ? '' : '<p class="help warn">لا يوجد رقم لولي الأمر في النظام.</p>'),
    'فتح واتساب', function () { window.open(waLink(s.phone, $('#waText').value), '_blank'); closeModal(); return Promise.resolve(); }, { cls: 'wa', icon: 'wa', noFocus: true });
}
