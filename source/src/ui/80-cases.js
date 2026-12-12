/* ==================== التنبيهات وملفات الحالة (المدير) ==================== */
function caseCardHTML(c) {
  var e = []; try { e = JSON.parse(c.entries || '[]'); } catch (x) {}
  return '<div class="card case" data-act="caseOpen" data-id="' + esc(c.id) + '" style="margin-bottom:10px"><div class="top2"><b>' + esc(c.studentName) + ' <span class="tag">' + esc(c['class']) + '</span></b>' +
    (c.status === 'closed' ? '<span class="badge b-pos">مغلقة</span>' : '<span class="badge lv-متوسطة">مفتوحة</span>') + '</div>' +
    '<div class="mut" style="font-size:13px">' + esc(c.reason || 'بدون سبب محدد') + '</div><div class="mut" style="font-size:12px">' + ic('cal') + ' فُتحت ' + esc(fshort(c.openedAt)) + (c.closedAt ? ' · أُغلقت ' + esc(fshort(c.closedAt)) : '') + ' · ' + e.length + ' متابعة</div></div>';
}
function vCases() {
  var o = state.cases, alerts = ladderAlerts(), cases = (D().cases || []).slice().sort(function (a, b) { return String(b.openedAt).localeCompare(a.openedAt); });
  var openN = cases.filter(function (c) { return c.status !== 'closed'; }).length;
  var body;
  if (o.tab === 'alerts') {
    body = '<div class="card">' + (alerts.length ? alerts.map(function (a) { return alertRowHTML(a.st, a.x); }).join('') : '<div class="empty">' + ic('check') + '<div>لا توجد تنبيهات بانتظار إجراء — كل شيء تحت السيطرة</div></div>') + '</div>' +
      '<p class="mut" style="font-size:13px">التنبيهات تُحسب تلقائيًا من «سلّم الإجراءات». الضغط على «تم الإجراء» يخفي التنبيه حتى يبلغ الطالب الحد التالي. يمكنك تعديل السلّم من <a data-act="admTab" data-v="ladder" style="cursor:pointer">الإدارة ← سلّم الإجراءات</a>.</p>';
  } else {
    var list = cases.filter(function (c) { return o.show === 'all' || (o.show === 'open' ? c.status !== 'closed' : c.status === 'closed'); });
    body = '<div class="chips" style="margin-bottom:14px">' + [['open', 'المفتوحة'], ['closed', 'المغلقة'], ['all', 'الكل']].map(function (x) { return '<button class="chip' + (o.show === x[0] ? ' on' : '') + '" data-act="caseShow" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      (list.length ? '<div class="sgrid" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">' + list.map(caseCardHTML).join('') + '</div>' : '<div class="card empty">' + ic('folder') + '<div>لا توجد ملفات حالة هنا. افتح ملفًا من صفحة الطالب أو من التنبيهات.</div></div>');
  }
  return '<div class="ph"><div><h1>التنبيهات والحالات</h1><p>' + alerts.length + ' تنبيه بانتظار إجراء · ' + openN + ' حالة مفتوحة</p></div></div>' +
    '<div class="tabs"><button class="' + (o.tab === 'alerts' ? 'on' : '') + '" data-act="casesTab" data-v="alerts">' + ic('bell') + 'تنبيهات سلّم الإجراءات (' + alerts.length + ')</button><button class="' + (o.tab === 'cases' ? 'on' : '') + '" data-act="casesTab" data-v="cases">' + ic('folder') + 'ملفات الحالة (' + openN + ')</button></div>' + body;
}
function ackAlert(sid, ruleId, level) {
  var s = byId(D().students, sid);
  openModal('تسجيل تنفيذ الإجراء', '<p style="margin-top:0">الطالب: <b>' + esc(s ? s.name : '') + '</b></p><div class="fld"><label>ملاحظة (اختياري)</label><input class="inp" id="ackNote" placeholder="مثال: تم الاتصال بولي الأمر صباحًا"></div>',
    'تم الإجراء', function () {
      return call('ackAlert', { studentId: sid, ruleId: ruleId, level: level, note: $('#ackNote').value }).then(function () { closeModal(); toast('تم تسجيل الإجراء'); return sync({ force: true }); }).catch(function (e) { toast(e.message, 'err'); });
    }, { icon: 'check' });
}
function openCase(sid) {
  var ex = (D().cases || []).filter(function (c) { return c.studentId === sid && c.status !== 'closed'; })[0];
  if (ex) return caseModal(ex.id);
  var s = byId(D().students, sid);
  openModal('فتح ملف حالة — ' + (s ? s.name : ''), '<div class="fld"><label>سبب فتح الملف</label><textarea class="inp" id="caseReason" placeholder="مثال: تكرار المخالفات المتوسطة وتراجع الانضباط"></textarea></div>',
    'فتح الملف', function () {
      var b = $('[data-act=modalSave]'); busy(b, true);
      return call('saveCase', { studentId: sid, reason: $('#caseReason').value }).then(function (r) { return sync({ force: true }).then(function () { caseModal(r['case'].id); }); }).catch(function (e) { busy(b, false); toast(e.message, 'err'); });
    }, { icon: 'folder' });
}
function caseModal(id) {
  var c = byId(D().cases, id); if (!c) return toast('الحالة غير موجودة', 'err');
  var e = []; try { e = JSON.parse(c.entries || '[]'); } catch (x) {}
  e.sort(function (a, b) { return String(b.date).localeCompare(a.date); });
  var closed = c.status === 'closed';
  openModal('ملف حالة: ' + c.studentName,
    '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px"><span class="tag">الصف ' + esc(c['class']) + '</span>' + (closed ? '<span class="badge b-pos">مغلقة ' + esc(fshort(c.closedAt)) + '</span>' : '<span class="badge lv-متوسطة">مفتوحة منذ ' + esc(fshort(c.openedAt)) + '</span>') +
    '<a class="sp" style="margin-inline-start:auto;cursor:pointer" data-act="openStudent" data-id="' + esc(c.studentId) + '">ملف الطالب ←</a></div>' +
    '<div class="fld"><label>سبب الفتح</label><textarea class="inp" id="cReason" rows="2">' + esc(c.reason) + '</textarea></div>' +
    (closed ? '<div class="help" style="margin-bottom:12px"><b>النتيجة:</b> ' + esc(c.outcome || '—') + '</div>' : '') +
    '<h4 style="margin:6px 0 8px">المتابعات (' + e.length + ')</h4>' +
    (e.length ? '<ul class="tl">' + e.map(function (x) { var d = pdate(x.date); return '<li><div class="dt"><b>' + d.getDate() + '</b>' + MONTHS[d.getMonth()] + '</div><div class="bd"><div class="t">' + esc(x.type) + '</div><div style="white-space:pre-wrap">' + esc(x.text) + '</div></div><button class="ib del" data-act="delEntry" data-case="' + esc(c.id) + '" data-id="' + esc(x.id) + '">' + ic('trash') + '</button></li>'; }).join('') + '</ul>' : '<p class="mut">لا توجد متابعات بعد</p>') +
    (!closed ? '<div class="card pad" style="margin-top:12px;background:var(--bg2);box-shadow:none"><b style="display:block;margin-bottom:8px">إضافة متابعة</b><div class="row"><div class="fld"><label>النوع</label><select class="inp" id="eType">' + ENTRY_TYPES.map(function (t) { return opt(t, t, ''); }).join('') + '</select></div><div class="fld"><label>التاريخ</label><input class="inp" type="date" id="eDate" value="' + today() + '"></div></div>' +
      '<div class="fld"><label>التفاصيل</label><textarea class="inp" id="eText" rows="3"></textarea></div><button class="btn pri sm" data-act="addEntry" data-id="' + esc(c.id) + '">' + ic('plus') + 'إضافة</button></div>' +
      '<div class="fld" style="margin-top:14px"><label>نتيجة المتابعة (عند الإغلاق)</label><input class="inp" id="cOutcome" placeholder="مثال: تحسّن واضح في الانضباط"></div>' : ''),
    'حفظ السبب', function () {
      return call('saveCase', { id: c.id, reason: $('#cReason').value }).then(function () { toast('تم الحفظ'); return sync({ force: true }); }).catch(function (er) { toast(er.message, 'err'); });
    }, { wide: true, noFocus: true, icon: 'check', extra: closed ? '<button class="btn gh" data-act="caseStatus" data-id="' + esc(c.id) + '" data-v="open">إعادة فتح</button><button class="btn dg" data-act="caseDel" data-id="' + esc(c.id) + '">' + ic('trash') + 'حذف الملف</button>' : '<button class="btn pos" data-act="caseStatus" data-id="' + esc(c.id) + '" data-v="closed">' + ic('check') + 'إغلاق الحالة</button>' });
}
