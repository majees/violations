/* ==================== الأحداث والتشغيل ==================== */
function setPath(path, val) { var p = path.split('.'), o = state; for (var i = 0; i < p.length - 1; i++) o = o[p[i]]; o[p[p.length - 1]] = val; }
function onBind(e) {
  var el = e.target, path = el.getAttribute && el.getAttribute('data-bind');
  if (!path) return;
  setPath(path, el.value);
  var re = el.getAttribute('data-re'), isText = el.tagName === 'INPUT' && el.type !== 'date';
  if (!re) return;
  if (e.type === 'input' && (el.tagName === 'SELECT' || el.type === 'date')) return;
  if (e.type === 'change' && isText) return;
  if (path === 'rec.teacherId') { state.rec.cls = ''; state.rec.sel = []; }
  if (path === 'rec.cls') { state.rec.sel = []; state.rec.q = ''; }
  if (path === 'rec.typeId' && el.value === '__other') state.rec.customType = '';
  if (path === 'f.cls') state.f.studentId = '';
  if (path.indexOf('f.') === 0) state.f.limit = 100;
  if (re === 'results') return renderResults();
  var pos = el.selectionStart;
  render();
  if (isText) { var n = $('[data-bind="' + path + '"]'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) {} } }
}
document.addEventListener('input', function (e) {
  onBind(e);
  var t = e.target;
  if (t.id === 'sfind') { state.rec.q = t.value; refreshRec(); }
  if (t.id === 'sq') doSearch(t.value);
  if (t.dataset && t.dataset.lad !== undefined && ladDraft) { var r = ladDraft[+t.dataset.lad]; if (r) r[t.dataset.f] = t.dataset.f === 'count' ? t.value : t.value; }
  if (t.id === 'accCustom') { state.brandDraft = Object.assign({}, brand(), state.brandDraft || {}, { accent: t.value }); document.documentElement.style.setProperty('--acc', t.value); }
});
document.addEventListener('change', function (e) {
  onBind(e);
  var t = e.target;
  if (t.id === 'impFile') readImportFile(t.files[0]);
  if (t.name === 'impMode') state.imp.mode = t.value;
  if (t.dataset && t.dataset.lad !== undefined && ladDraft && t.dataset.f === 'kind') { ladDraft[+t.dataset.lad].kind = t.value; if (t.value === 'count' && !ladDraft[+t.dataset.lad].level) ladDraft[+t.dataset.lad].level = 'بسيطة'; render(); }
  if (t.id === 'logoFile' && t.files[0]) resizeLogo(t.files[0]).then(function (url) {
    state.brandDraft = Object.assign({}, brand(), state.brandDraft || {}, { logo: url });
    $$('.adm .mark').forEach(function (m) { m.innerHTML = '<img src="' + url + '" alt="">'; }); toast('اضغط «حفظ الهوية» لاعتماد الشعار');
  }).catch(function (er) { toast(er.message, 'err'); });
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') { if ($('.display')) closeDisplay(); else closeModal(); }
  if (e.target.id === 'sq' && e.key === 'Enter') { var b = $('#sres button'); if (b) b.click(); }
});
document.addEventListener('submit', function (e) { if (e.target.id === 'loginForm') doLogin(e); if (e.target.id === 'firstRunForm') doFirstRun(e); });
['dragover', 'dragleave', 'drop'].forEach(function (ev) {
  document.addEventListener(ev, function (e) {
    var d = e.target.closest && e.target.closest('#drop'); if (!d) return;
    e.preventDefault(); d.classList.toggle('over', ev === 'dragover');
    if (ev === 'drop') readImportFile(e.dataTransfer.files[0]);
  });
});

var ACT = {
  closeModal: function () { closeModal(); },
  modalSave: function () { if (modalSave) modalSave(); },
  reload: function () { location.reload(); },
  startDemo: function () { state.demo = true; LS.set('demo', true); loginRole = 'admin'; renderLogin(); },
  exitDemo: function () { state.demo = false; LS.set('demo', false); state.session = null; state.data = null; LS.del('session'); LS.del('brand'); if (location.hash) history.replaceState(null, '', location.pathname); boot(); },
  role: function (el) { loginRole = el.dataset.v; LS.set('loginRole', loginRole); renderLogin(); },
  go: function (el) { go(el.dataset.v); },
  theme: function () { var cur = document.documentElement.getAttribute('data-theme'); state.theme = cur === 'dark' ? 'light' : 'dark'; LS.set('theme', state.theme); applyTheme(); },
  logout: function () { confirmBox('تسجيل الخروج', 'هل تريد تسجيل الخروج من هذا الجهاز؟', 'خروج', 'pri').then(function (ok) { if (ok) logout(); }); },
  syncNow: function () { sync({ force: true, loud: true }).then(function () { if (state.online) toast('تمت المزامنة'); }); },
  install: function () { if (state.installEvt) { state.installEvt.prompt(); state.installEvt = null; var b = $('#installBtn'); if (b) b.classList.add('hidden'); } },
  openSearch: function () { var s = $('#searchBox'); s.classList.add('open'); $('#sq').focus(); },
  moreMenu: function () {
    openModal('المزيد', '<div style="display:flex;flex-direction:column;gap:8px">' + [['honor', 'trophy', 'لوحة الشرف'], ['admin', 'gear', 'الإدارة'], ['record', 'plus', 'تسجيل سلوك']].map(function (x) { return '<button class="btn gh block" style="justify-content:flex-start" data-act="go" data-v="' + x[0] + '">' + ic(x[1]) + x[2] + '</button>'; }).join('') +
      (state.installEvt ? '<button class="btn gh block" style="justify-content:flex-start" data-act="install">' + ic('download') + 'تثبيت التطبيق</button>' : '') + '</div>', '', null, { noFoot: true });
  },
  quickRec: function (el) { state.rec.kind = el.dataset.v; go('record'); },
  recKind: function (el) { state.rec.kind = el.dataset.v; state.rec.typeId = ''; render(); },
  pickType: function (el) { state.rec.typeId = state.rec.typeId === el.dataset.id ? '' : el.dataset.id; render(); },
  pinType: function (el) {
    var k = 'fav_' + state.rec.kind, l = LS.get(k, []), id = el.dataset.id, i = l.indexOf(id);
    if (i >= 0) { l.splice(i, 1); toast('أُزيل من المفضلة'); } else { l.unshift(id); l = l.slice(0, 6); toast('أُضيف إلى المفضلة ★'); }
    LS.set(k, l); render();
  },
  toggleSt: function (el) { var s = state.rec.sel, id = el.dataset.id, i = s.indexOf(id); if (i >= 0) s.splice(i, 1); else s.push(id); refreshRec(); },
  selAll: function () {
    var f = state.rec, k = PORTAL.key(f.q), list = studentsIn(f.cls).filter(function (s) { return !k || PORTAL.key(s.name).indexOf(k) >= 0; });
    var allOn = list.every(function (s) { return f.sel.indexOf(s.id) >= 0; });
    if (allOn) f.sel = f.sel.filter(function (id) { return !list.some(function (s) { return s.id === id; }); });
    else list.forEach(function (s) { if (f.sel.indexOf(s.id) < 0) f.sel.push(s.id); });
    refreshRec();
  },
  saveRec: function (el) { saveRec(el); },
  delV: function (el) {
    var v = byId(vIndex().all, el.dataset.id); if (!v) return;
    confirmBox('حذف السجل', 'حذف «' + esc(v.typeName) + '» للطالب <b>' + esc(v.studentName) + '</b> بتاريخ ' + esc(fshort(v.date)) + '؟', 'حذف').then(function (ok) {
      if (!ok) return;
      call('deleteViolation', { id: v.id }).then(function () { state.data.violations = state.data.violations.filter(function (x) { return x.id !== v.id; }); render(); toast('تم الحذف'); sync(); }).catch(function (e) { toast(e.message, 'err'); });
    });
  },
  openStudent: function (el) { closeModal(true); var b = $('#sres'); if (b) b.classList.add('hidden'); var sq = $('#sq'); if (sq) sq.value = ''; state.pr = { tab: 'log', range: 'all', from: '', to: '', kind: '' }; go('student', el.dataset.id); },
  recFor: function (el) {
    var s = byId(D().students, el.dataset.id); if (!s) return;
    if (isAdmin() && (!state.rec.teacherId || classesFor(state.rec.teacherId).indexOf(s['class']) < 0)) state.rec.teacherId = 'admin';
    state.rec.cls = s['class']; state.rec.sel = [s.id]; state.rec.q = ''; go('record');
  },
  back: function () { if (history.length > 1) history.back(); else go('students'); },
  waStudent: function (el) { waStudent(el.dataset.id); },
  waLadder: function (el) { waLadder(el.dataset.id, el.dataset.rule); },
  docMenu: function (el) { docMenu(el); },
  printDoc: function (el) { $$('.menu-pop').forEach(function (m) { m.remove(); }); printDoc(el.dataset.doc, el.dataset.id); },
  prTab: function (el) { state.pr.tab = el.dataset.v; render(); },
  prKind: function (el) { state.pr.kind = el.dataset.v; render(); },
  prRange: function (el) { state.pr.range = el.dataset.v; if (el.dataset.v === 'custom' && !state.pr.from) { state.pr.from = monthStart(); state.pr.to = today(); } render(); },
  logKind: function (el) { state.f.kind = el.dataset.v; state.f.typeId = ''; if (el.dataset.v === 'pos') state.f.level = ''; render(); },
  logRange: function (el) { var f = state.f; f.range = el.dataset.v; f.limit = 100; if (f.range === 'custom' && !f.from) { f.from = monthStart(); f.to = today(); } render(); },
  clearFilters: function () { state.f = { q: '', kind: '', cls: '', studentId: '', teacherId: '', typeId: '', level: '', range: 'all', from: '', to: '', sort: 'new', limit: 100 }; render(); },
  more: function () { state.f.limit += 200; renderResults(); },
  exportExcel: function () { exportExcel(); },
  printLog: function () { printLog(); },
  honorRange: function (el) { state.honor.range = el.dataset.v; render(); },
  displayMode: function () { displayMode(); },
  closeDisplay: function () { closeDisplay(); },
  printCerts: function () { printCerts(); },
  casesTab: function (el) { state.cases.tab = el.dataset.v; render(); },
  caseShow: function (el) { state.cases.show = el.dataset.v; render(); },
  caseOpen: function (el) { caseModal(el.dataset.id); },
  openCase: function (el) { openCase(el.dataset.id); },
  ack: function (el) { ackAlert(el.dataset.id, el.dataset.rule, +el.dataset.level); },
  addEntry: function (el) {
    var id = el.dataset.id; busy(el, true);
    call('addCaseEntry', { caseId: id, type: $('#eType').value, date: $('#eDate').value, text: $('#eText').value }).then(function () { return sync({ force: true }); }).then(function () { caseModal(id); toast('أُضيفت المتابعة'); }).catch(function (e) { busy(el, false); toast(e.message, 'err'); });
  },
  delEntry: function (el) { var cid = el.dataset.case; call('removeCaseEntry', { caseId: cid, entryId: el.dataset.id }).then(function () { return sync({ force: true }); }).then(function () { caseModal(cid); }).catch(function (e) { toast(e.message, 'err'); }); },
  caseStatus: function (el) {
    var id = el.dataset.id, st = el.dataset.v, out = $('#cOutcome') ? $('#cOutcome').value : '';
    if (st === 'closed' && !out.trim()) { toast('اكتب نتيجة المتابعة قبل الإغلاق', 'err'); var o = $('#cOutcome'); if (o) o.focus(); return; }
    call('saveCase', { id: id, status: st, outcome: out }).then(function () { return sync({ force: true }); }).then(function () { caseModal(id); toast(st === 'closed' ? 'أُغلقت الحالة' : 'أُعيد فتح الحالة'); }).catch(function (e) { toast(e.message, 'err'); });
  },
  caseDel: function (el) { var id = el.dataset.id; closeModal(true); adminDelete('deleteCase', { id: id }, 'حذف ملف الحالة', 'حذف ملف الحالة نهائيًا مع كل متابعاته؟'); },
  admTab: function (el) { state.adm.tab = el.dataset.v; state.adm.q = ''; ladDraft = null; state.brandDraft = null; if (state.route !== 'admin') go('admin'); else render(); },
  togglePins: function () { state.adm.showPins = !state.adm.showPins; render(); },
  printPins: function () { printPins(); },
  regenPins: function (el) {
    var onlyOld = el.dataset.v === 'old';
    confirmBox('توليد أرقام سرية جديدة', (onlyOld ? 'سيُولَّد رقم جديد للمعلمين ذوي الأرقام القديمة فقط.' : 'سيُولَّد رقم جديد <b>لكل المعلمين</b> وسيُطلب منهم الدخول بالرقم الجديد.') + ' اطبع بطاقات الدخول بعدها ووزعها.', 'توليد', 'pri').then(function (ok) {
      if (!ok) return;
      call('regeneratePins', { onlyInvalid: onlyOld }).then(function (r) { toast('تم توليد ' + r.changed + ' رقمًا'); state.adm.showPins = true; return sync({ force: true }); }).catch(function (e) { toast(e.message, 'err'); });
    });
  },
  editTeacher: function (el) { editTeacher(el.dataset.id); },
  genPin: function () { $('#mTP').value = PORTAL.randomPin(); },
  delTeacher: function (el) { var t = byId(D().teachers, el.dataset.id); adminDelete('deleteTeacher', { id: t.id }, 'حذف معلم', 'حذف <b>' + esc(t.name) + '</b>؟ سجلاته السابقة تبقى محفوظة.'); },
  editStudent: function (el) { editStudent(el.dataset.id); },
  delStudent: function (el) { var s = byId(D().students, el.dataset.id); adminDelete('deleteStudent', { id: s.id }, 'حذف طالب', 'حذف <b>' + esc(s.name) + '</b> من القوائم؟ سجلاته تبقى في السجل.'); },
  delClassStudents: function () { var c = state.adm.cls; adminDelete('deleteStudentsOfClass', { name: c }, 'حذف طلاب الصف ' + c, 'حذف <b>جميع طلاب الصف ' + esc(c) + '</b> من القوائم؟ السجلات تبقى محفوظة.'); },
  editClass: function (el) { editClass(el.dataset.v); },
  viewClass: function (el) { state.adm.tab = 'students'; state.adm.cls = el.dataset.v; state.adm.q = ''; render(); },
  delClass: function (el) { var c = el.dataset.v; adminDelete('deleteClass', { name: c }, 'حذف الصف ' + c, 'حذف الصف <b>' + esc(c) + '</b> وإلغاء ربطه بالمعلمين؟'); },
  typeKind: function (el) { state.adm.typeKind = el.dataset.v; render(); },
  editType: function (el) { editType(el.dataset.id); },
  delType: function (el) { var t = byId(D().types, el.dataset.id); adminDelete('deleteType', { id: t.id }, 'حذف', 'حذف «' + esc(t.name) + '»؟ السجلات المسجلة به تبقى.'); },
  ladAdd: function () { ladDraft.push({ id: '', kind: 'count', level: 'بسيطة', count: 3, action: '' }); render(); },
  ladDel: function (el) { ladDraft.splice(+el.dataset.v, 1); render(); },
  ladReset: function () { ladDraft = clone(PORTAL.DEFAULT_LADDER); render(); },
  ladSave: function (el) { busy(el, true); call('saveSettings', { ladder: ladDraft }).then(function () { ladDraft = null; toast('تم حفظ سلّم الإجراءات'); return sync({ force: true }); }).catch(function (e) { busy(el, false); toast(e.message, 'err'); }); },
  saveTpl: function (el) { busy(el, true); call('saveSettings', { templates: { neg: $('#tp_neg').value, pos: $('#tp_pos').value, ladder: $('#tp_ladder').value } }).then(function () { toast('تم حفظ القوالب'); return sync({ force: true }); }).catch(function (e) { busy(el, false); toast(e.message, 'err'); }); },
  accent: function (el) { state.brandDraft = Object.assign({}, brand(), state.brandDraft || {}, { accent: el.dataset.v }); document.documentElement.style.setProperty('--acc', el.dataset.v); $$('.sw').forEach(function (s) { s.classList.toggle('on', s.dataset.v === el.dataset.v); }); },
  logoRemove: function () { state.brandDraft = Object.assign({}, brand(), state.brandDraft || {}, { logo: '' }); $$('.adm .mark').forEach(function (m) { m.innerHTML = EMBLEM; }); },
  saveBrand: function (el) {
    var b = Object.assign({}, brand(), state.brandDraft || {}); busy(el, true);
    call('saveSettings', { brand: b, schoolName: $('#bSchool').value }).then(function () { state.brandDraft = null; toast('تم حفظ الهوية'); return sync({ force: true }); }).then(function () { applyTheme(); renderShell(); }).catch(function (e) { busy(el, false); toast(e.message, 'err'); });
  },
  runImport: function (el) { runImport(el); },
  clearImport: function () { state.imp = { sheets: null, fileName: '', parsed: null, mode: 'merge' }; render(); },
  savePass: function (el) {
    var p = $('#setPass').value.trim(), p2 = $('#setPass2').value.trim();
    if (p.length < 6) return toast('كلمة المرور قصيرة (6 خانات على الأقل)', 'err');
    if (p !== p2) return toast('كلمتا المرور غير متطابقتين', 'err');
    busy(el, true);
    call('saveSettings', { adminPassword: p }).then(function () { state.session.auth.password = PORTAL.latinDigits(p); LS.set('session', state.session); toast('تم تغيير كلمة المرور'); $('#setPass').value = ''; $('#setPass2').value = ''; }).catch(function (e) { toast(e.message, 'err'); }).then(function () { busy(el, false); });
  },
  backupJSON: function () {
    var d = clone(D()); delete d.user;
    var blob = new Blob([JSON.stringify(d, null, 1)], { type: 'application/json' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'نسخة-احتياطية-' + today() + '.json'; document.body.appendChild(a); a.click(); a.remove();
  },
  backupXLSX: function () { exportExcel(vIndex().all.slice().sort(vSort), 'كل-السجلات'); },
  showRules: function () { showRules(); },
  copyRules: function () {
    fetch('database.rules.json', { cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (t) { return navigator.clipboard.writeText(t); })
      .then(function () { toast('تم نسخ القواعد ✓ الصقها في Firebase'); }).catch(function () { toast('تعذّر النسخ تلقائيًا — افتح ملف database.rules.json من المستودع وانسخه', 'err'); });
  },
  resetDemo: function () { confirmBox('إعادة ضبط', 'إعادة البيانات التجريبية إلى حالتها الأولى؟', 'إعادة ضبط', 'pri').then(function (ok) { if (ok) { DemoBackend.reset(); state.pending = []; LS.set('pending', []); sync({ force: true }); toast('تمت إعادة الضبط'); } }); }
};
document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-act]'); if (!el) return;
  var a = el.getAttribute('data-act'); if (!ACT[a]) return;
  if (el.tagName === 'A' || el.tagName === 'BUTTON') e.preventDefault();
  if (el.tagName === 'A' && el.getAttribute('target') === '_blank') return;
  ACT[a](el, e);
});

function boot() {
  applyTheme();
  if (window.__CONFIG_ERROR && !state.demo) return renderSetup('ملف config.js فيه خطأ في الكتابة (' + window.__CONFIG_ERROR + '). يجب أن يحتوي على كتلة واحدة فقط تبدأ بـ const firebaseConfig = {');
  if (FB_ERR && !state.demo) return renderSetup(FB_ERR);
  if (!FBCFG && !state.demo) return renderSetup();
  if (state.session) {
    var cached = LS.get('cache_' + sessKey(), null);
    if (cached) state.data = cached;
    applyTheme(); renderShell(); sync({ force: true });
  } else renderLogin();
}
boot();
