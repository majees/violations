/* ==================== تسجيل السلوك ==================== */
function favTypes(kind) {
  var pinned = LS.get('fav_' + kind, []), types = typesOf(kind), out = [];
  pinned.forEach(function (id) { var t = byId(types, id); if (t) out.push({ t: t, pin: true }); });
  var cnt = {};
  vIndex().all.forEach(function (v) { if (v.teacherId === myId() && kindOf(v) === kind && v.typeId) cnt[v.typeId] = (cnt[v.typeId] || 0) + 1; });
  Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).forEach(function (id) { if (out.length < 6 && !out.some(function (o) { return o.t.id === id; })) { var t = byId(types, id); if (t) out.push({ t: t }); } });
  types.forEach(function (t) { if (out.length < 4 && !out.some(function (o) { return o.t.id === t.id; })) out.push({ t: t }); });
  return out.slice(0, 6);
}
function vRecord() {
  var f = state.rec, d = D(), neg = f.kind === 'neg';
  if (!isAdmin()) f.teacherId = state.session.auth.teacherId;
  var classes = classesFor(f.teacherId);
  if (f.cls && classes.indexOf(f.cls) < 0) { f.cls = ''; f.sel = []; }
  if (!f.cls && classes.length === 1 && f.teacherId) f.cls = classes[0];
  var types = typesOf(f.kind);
  if (f.typeId && f.typeId !== '__other' && !byId(types, f.typeId)) f.typeId = '';
  var levels = d.levels || PORTAL.LEVELS;
  var typeOpts = opt('', '— اختر من القائمة الكاملة —', f.typeId) + (neg ? levels.map(function (L) {
    var ts = types.filter(function (t) { return t.level === L; }); return ts.length ? '<optgroup label="مخالفات ' + L + '">' + ts.map(function (t) { return opt(t.id, t.name + ' (−' + t.points + ')', f.typeId); }).join('') + '</optgroup>' : '';
  }).join('') + (function () { var o = types.filter(function (t) { return levels.indexOf(t.level) < 0; }); return o.length ? '<optgroup label="أخرى">' + o.map(function (t) { return opt(t.id, t.name, f.typeId); }).join('') + '</optgroup>' : ''; })()
    : types.map(function (t) { return opt(t.id, t.name + ' (+' + t.points + ')', f.typeId); }).join('')) + opt('__other', '✎ أخرى (اكتبها بنفسك)', f.typeId);
  var favs = favTypes(f.kind);
  var n = f.sel.length;
  var teacherSel = isAdmin() ? '<div class="fld"><div class="step"><i>1</i>المعلم</div><select class="inp" data-bind="rec.teacherId" data-re="view">' + opt('', '— اختر المعلم —', f.teacherId) + opt('admin', 'مدير النظام (جميع الصفوف)', f.teacherId) +
    d.teachers.slice().sort(function (a, b) { return sortAr(a.name, b.name); }).map(function (t) { return opt(t.id, t.name, f.teacherId); }).join('') + '</select></div>' : '';
  var st = isAdmin() ? 1 : 0;
  var form = '<div class="card pad" id="recCard">' +
    '<div class="mode"><button class="n ' + (neg ? 'on' : '') + '" data-act="recKind" data-v="neg"><span class="ic neg">' + ic('alert') + '</span><span>مخالفة<small>تُخصم من رصيد الطالب</small></span></button>' +
    '<button class="p ' + (!neg ? 'on' : '') + '" data-act="recKind" data-v="pos"><span class="ic pos">' + ic('star') + '</span><span>سلوك إيجابي<small>يُضاف إلى رصيد الطالب</small></span></button></div>' +
    teacherSel +
    (f.teacherId && !classes.length ? '<p class="help warn">لا توجد صفوف مرتبطة بهذا المعلم. ' + (isAdmin() ? 'اربطه بصفوفه من «الإدارة ← المعلمون».' : 'اطلب من مدير النظام ربطك بصفوفك.') + '</p>' : '') +
    '<div class="fld"><div class="step"><i>' + (st + 1) + '</i>الصف</div><select class="inp" data-bind="rec.cls" data-re="view"' + (!f.teacherId ? ' disabled' : '') + '>' + opt('', f.teacherId ? '— اختر الصف —' : 'اختر المعلم أولًا', f.cls) + classes.map(function (c) { return opt(c, 'الصف ' + c, f.cls); }).join('') + '</select></div>' +
    '<div class="fld"><div class="step"><i>' + (st + 2) + '</i>الطالب <span class="sp mut">يمكنك اختيار أكثر من طالب</span></div><div id="slist">' + sListHTML() + '</div></div>' +
    '<div class="fld"><div class="step"><i>' + (st + 3) + '</i>' + (neg ? 'المخالفة' : 'السلوك الإيجابي') + '</div>' +
    (favs.length ? '<div class="favs">' + favs.map(function (o) { return '<button class="fav ' + (neg ? 'n' : 'p') + (f.typeId === o.t.id ? ' on' : '') + '" data-act="pickType" data-id="' + esc(o.t.id) + '">' + (o.pin ? '<span class="st">★</span>' : '') + esc(o.t.name) + '</button>'; }).join('') + '</div>' : '') +
    '<div style="display:flex;gap:6px"><select class="inp" data-bind="rec.typeId" data-re="view">' + typeOpts + '</select>' +
    (f.typeId && f.typeId !== '__other' ? '<button class="ib" data-act="pinType" data-id="' + esc(f.typeId) + '" title="تثبيت في المفضلة">' + ic('star') + '</button>' : '') + '</div>' +
    (f.typeId === '__other' ? '<input class="inp" style="margin-top:8px" data-bind="rec.customType" placeholder="اكتب وصف السلوك" value="' + esc(f.customType) + '">' : '') + '</div>' +
    '<details class="more"' + (f.notes || f.action || f.period ? ' open' : '') + '><summary>تفاصيل إضافية (التاريخ، الحصة' + (neg ? '، الإجراء' : '') + '، ملاحظات)</summary>' +
    '<div class="row"><div class="fld"><label>التاريخ</label><input class="inp" type="date" data-bind="rec.date" value="' + esc(f.date) + '" max="' + today() + '"></div>' +
    '<div class="fld"><label>الحصة / الوقت</label><select class="inp" data-bind="rec.period">' + opt('', '— اختياري —', f.period) + PERIODS.map(function (p) { return opt(p, p, f.period); }).join('') + '</select></div></div>' +
    (neg ? '<div class="fld"><label>الإجراء المتخذ</label><select class="inp" data-bind="rec.action">' + opt('', '— اختياري —', f.action) + ACTIONS.map(function (a) { return opt(a, a, f.action); }).join('') + '</select></div>' : '') +
    '<div class="fld"><label>ملاحظات</label><textarea class="inp" data-bind="rec.notes" placeholder="اختياري">' + esc(f.notes) + '</textarea></div></details>' +
    '<button class="btn ' + (neg ? 'neg' : 'pos') + ' block lg" id="saveRec" data-act="saveRec"' + (!n ? ' disabled' : '') + '>' + ic(neg ? 'alert' : 'star') + (n ? (neg ? 'تسجيل مخالفة' : 'تسجيل سلوك إيجابي') + (n > 1 ? ' لـ ' + n + ' طلاب' : '') : 'اختر طالبًا أولًا') + '</button></div>';
  return '<div class="ph"><div><h1>تسجيل سلوك</h1><p>' + esc(fdate(today())) + '</p></div></div><div class="rec">' + form + '<div id="side">' + sideHTML() + '</div></div>';
}
function afterRecordRender() {}
function sListHTML() {
  var f = state.rec;
  if (!f.cls) return '<div class="slist"><div class="empty" style="padding:18px">اختر الصف لعرض الطلاب</div></div>';
  var all = studentsIn(f.cls), k = PORTAL.key(f.q);
  var list = k ? all.filter(function (s) { return PORTAL.key(s.name).indexOf(k) >= 0; }) : all;
  if (!all.length) return '<div class="slist"><div class="empty" style="padding:18px">لا يوجد طلاب في هذا الصف</div></div>';
  var allOn = list.length && list.every(function (s) { return f.sel.indexOf(s.id) >= 0; });
  return '<div class="slist"><div class="shead"><input class="inp" id="sfind" placeholder="ابحث في ' + all.length + ' طالبًا…" value="' + esc(f.q) + '" autocomplete="off"><button class="btn gh sm" data-act="selAll">' + (allOn ? 'إلغاء التحديد' : 'تحديد الكل') + '</button></div>' +
    list.map(function (s) {
      var on = f.sel.indexOf(s.id) >= 0, sc = scoreOf(s.id).score;
      return '<div class="srow' + (on ? ' on' : '') + '" data-act="toggleSt" data-id="' + esc(s.id) + '"><span class="ck">' + (on ? ic('check') : '') + '</span><span class="nm">' + esc(s.name) + '</span><span class="sc" style="color:' + scoreColor(sc) + ';background:color-mix(in srgb,' + scoreColor(sc) + ' 12%,transparent)">' + Math.round(sc) + '</span></div>';
    }).join('') + (list.length ? '' : '<div class="empty" style="padding:14px">لا نتائج</div>') + '</div>';
}
function refreshRec() {
  var sl = $('#slist'); if (sl) { var q = $('#sfind'), had = q && document.activeElement === q, pos = q ? q.selectionStart : 0; sl.innerHTML = sListHTML(); if (had) { q = $('#sfind'); q.focus(); try { q.setSelectionRange(pos, pos); } catch (e) {} } }
  var sd = $('#side'); if (sd) sd.innerHTML = sideHTML();
  var b = $('#saveRec'), f = state.rec, n = f.sel.length, neg = f.kind === 'neg';
  if (b) { b.disabled = !n; b.innerHTML = ic(neg ? 'alert' : 'star') + (n ? (neg ? 'تسجيل مخالفة' : 'تسجيل سلوك إيجابي') + (n > 1 ? ' لـ ' + n + ' طلاب' : '') : 'اختر طالبًا أولًا'); }
}
function sideHTML() {
  var f = state.rec;
  if (f.sel.length === 1) { var s = byId(D().students, f.sel[0]); if (s) return miniProfile(s); }
  if (f.sel.length > 1) {
    return '<div class="card pad"><h3>' + ic('users') + 'الطلاب المحددون (' + f.sel.length + ')</h3><ul class="plist">' + f.sel.map(function (id) {
      var s = byId(D().students, id); if (!s) return ''; var sc = scoreOf(id);
      return '<li>' + ringHTML(sc.score, 36, 4) + '<span class="nm"><b>' + esc(s.name) + '</b><small>' + sc.neg + ' مخالفة · ' + sc.pos + ' إيجابي</small></span><button class="ib" data-act="toggleSt" data-id="' + esc(id) + '">' + ic('x') + '</button></li>';
    }).join('') + '</ul></div>';
  }
  var mine = vIndex().all.filter(function (v) { return isAdmin() || v.teacherId === myId(); }).sort(vSort).slice(0, 8);
  return '<div class="card pad"><h3>' + ic('list') + (isAdmin() ? 'آخر ما سُجّل' : 'آخر ما سجّلته') + '</h3>' + (mine.length ? '<ul class="tl">' + mine.map(function (v) { return tlItem(v, true); }).join('') + '</ul>' : '<div class="empty">' + ic('edit') + '<div>اختر طالبًا لعرض رصيده هنا</div></div>') + '</div>';
}
function miniProfile(s) {
  var list = vOf(s.id).slice().sort(vSort), sc = PORTAL.studentScore(list);
  return '<div class="card pad"><div style="display:flex;gap:14px;align-items:center;margin-bottom:12px">' + ringHTML(sc.score, 74, 8) +
    '<div style="flex:1;min-width:0"><b style="font-size:17px;display:block">' + esc(s.name) + '</b><span class="mut">الصف ' + esc(s['class']) + ' · ' + esc(sc.band) + '</span>' +
    '<div class="chips" style="margin-top:6px"><span class="badge b-neg">' + sc.neg + ' مخالفة · ' + sn('−' + sc.negPts) + '</span><span class="badge b-pos">' + sc.pos + ' إيجابي · ' + sn('+' + sc.posPts) + '</span></div></div></div>' +
    '<div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap"><button class="btn gh sm" data-act="openStudent" data-id="' + esc(s.id) + '">' + ic('user') + 'الملف الكامل</button>' +
    '<button class="btn wa sm" data-act="waStudent" data-id="' + esc(s.id) + '">' + ic('wa') + 'ولي الأمر</button></div>' +
    (list.length ? '<ul class="tl">' + list.slice(0, 6).map(function (v) { return tlItem(v, false); }).join('') + '</ul>' : '<div class="empty">' + ic('check') + '<div>سجل الطالب نظيف</div></div>') + '</div>';
}
function saveRec(btn) {
  var f = state.rec, d = D(), neg = f.kind === 'neg';
  if (!f.sel.length) return toast('اختر طالبًا', 'err');
  if (!f.typeId) return toast(neg ? 'اختر المخالفة' : 'اختر السلوك الإيجابي', 'err');
  if (f.typeId === '__other' && !f.customType.trim()) return toast('اكتب وصف السلوك', 'err');
  var type = byId(d.types, f.typeId);
  var teacher = isAdmin() ? (byId(d.teachers, f.teacherId) || { id: 'admin', name: 'مدير النظام' }) : { id: myId(), name: state.session.user.name };
  var before = {}; f.sel.forEach(function (id) { before[id] = PORTAL.evalLadder(vOf(id), cfg().ladder, []); });
  var items = [], rows = [];
  f.sel.forEach(function (sid) {
    var s = byId(d.students, sid); if (!s) return;
    var it = { id: PORTAL.uid(neg ? 'M' : 'G'), studentId: sid, typeId: f.typeId === '__other' ? '' : f.typeId, typeName: f.typeId === '__other' ? f.customType.trim() : '', kind: f.kind,
      teacherId: isAdmin() ? (f.teacherId === 'admin' ? '' : f.teacherId) : '', date: f.date || today(), time: timeNow(), period: f.period, action: neg ? f.action : '', notes: f.notes.trim() };
    items.push(it);
    rows.push({ id: it.id, date: it.date, time: it.time, period: it.period, studentId: sid, studentName: s.name, 'class': s['class'], teacherId: teacher.id, teacherName: teacher.name,
      typeId: it.typeId, typeName: type ? type.name : it.typeName, level: neg ? (type ? type.level : '') : '', points: type ? type.points : '1', action: it.action, notes: it.notes, createdAt: new Date().toISOString(), kind: f.kind });
  });
  state.pending.push(items.length > 1 ? { action: 'addMany', data: { items: items }, rows: rows } : { action: 'addViolation', data: items[0], rows: rows });
  LS.set('pending', state.pending); _idxKey = null;
  var names = rows.map(function (r) { return r.studentName.split(' ')[0]; });
  var triggered = [];
  if (neg) f.sel.forEach(function (id) {
    var aft = PORTAL.evalLadder(vOf(id), cfg().ladder, []);
    aft.forEach(function (x) { var b = before[id].filter(function (y) { return y.rule.id === x.rule.id; })[0]; if (!b || x.level > b.level) triggered.push({ st: byId(d.students, id), x: x }); });
  });
  f.typeId = ''; f.customType = ''; f.notes = ''; f.action = '';
  if (f.sel.length > 1) f.sel = [];
  render();
  var c = $('#recCard'); if (c) c.classList.add('flash');
  toast((neg ? 'سُجّلت المخالفة: ' : 'سُجّل السلوك الإيجابي: ') + (names.length > 3 ? names.length + ' طلاب' : names.join('، ')));
  paintSync(); sync();
  if (triggered.length) showLadderModal(triggered);
}
function showLadderModal(list) {
  openModal('سلّم الإجراءات — إجراء مقترح', '<p class="help warn" style="margin-top:0">' + ic('ladder') + ' بلغ ' + (list.length > 1 ? 'بعض الطلاب' : 'الطالب') + ' حدًّا في سلّم الإجراءات الذي حددته الإدارة.</p>' +
    list.map(function (o) { return alertRowHTML(o.st, o.x); }).join(''), '', null, { wide: true });
}
function alertRowHTML(st, x) {
  var r = x.rule, what = r.kind === 'points' ? 'مجموع نقاط المخالفات ' + x.value + ' (الحد ' + r.count + ')' : x.value + ' مخالفة ' + r.level + ' (الحد ' + r.count + ')';
  return '<div class="alert-row">' + ringHTML(scoreOf(st.id).score, 46, 5) + '<div><b class="clickable" data-act="openStudent" data-id="' + esc(st.id) + '">' + esc(st.name) + '</b> <span class="tag">' + esc(st['class']) + '</span>' +
    '<div class="mut" style="font-size:13px">' + esc(what) + (x.level > 1 ? ' · للمرة ' + x.level : '') + '</div><div style="font-weight:600;color:var(--neg)">' + ic('ladder') + ' ' + esc(r.action) + '</div></div>' +
    '<div class="acts"><button class="btn wa sm" data-act="waLadder" data-id="' + esc(st.id) + '" data-rule="' + esc(r.id) + '">' + ic('wa') + 'واتساب</button>' +
    (isAdmin() ? '<button class="btn gh sm" data-act="openCase" data-id="' + esc(st.id) + '">' + ic('folder') + 'ملف حالة</button><button class="btn pri sm" data-act="ack" data-id="' + esc(st.id) + '" data-rule="' + esc(r.id) + '" data-level="' + x.level + '">' + ic('check') + 'تم الإجراء</button>' : '<span class="mut" style="font-size:12px">أبلغ إدارة المدرسة</span>') + '</div></div>';
}
