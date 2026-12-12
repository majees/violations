/* ==================== شاشات الدخول والإعداد ==================== */
var app = document.getElementById('app');
var loginRole = LS.get('loginRole', 'teacher');

function heroHTML() {
  return '<section class="hero"><div class="brand">' + markHTML() + '<div><b>' + esc(schoolName()) + '</b><small>' + APP_NAME + ' · منصة متابعة السلوك</small></div></div>' +
    '<div><h1>كل طالب له رصيد،<br>وكل سلوك يُحتسب.</h1><p>سجّل المخالفات والسلوك الإيجابي في ثوانٍ، وتابع رصيد كل طالب، ودع سلّم الإجراءات ينبّهك قبل أن تتفاقم المشكلة.</p></div>' +
    '<div class="hero-art" aria-hidden="true">' +
    '<svg class="gauge-art" viewBox="0 0 170 170"><circle cx="85" cy="85" r="70" stroke="rgba(255,255,255,.18)" stroke-width="14" fill="none"/><circle cx="85" cy="85" r="70" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" stroke-dasharray="440" stroke-dashoffset="70" transform="rotate(-90 85 85)"/><text x="85" y="92" text-anchor="middle" fill="#fff" font-size="40" font-weight="700" font-family="Readex Pro">92</text><text x="85" y="116" text-anchor="middle" fill="rgba(255,255,255,.75)" font-size="13" font-family="Readex Pro">رصيد السلوك</text></svg>' +
    '<div class="float-card fc1"><span class="dot" style="background:#34c99a">' + ic('star') + '</span>مشاركة متميزة · +2</div>' +
    '<div class="float-card fc2"><span class="dot" style="background:#ff7a6b">' + ic('alert') + '</span>التأخر عن الحصة · −1</div>' +
    '<div class="float-card fc3"><span class="dot" style="background:#f0b43c">' + ic('ladder') + '</span>تنبيه: التواصل مع ولي الأمر</div>' +
    '</div></section>';
}
function renderSetup(err) {
  app.innerHTML = '<div class="auth">' + heroHTML() + '<section class="auth-side"><div class="auth-card">' +
    '<h2>إعداد المنصة</h2>' +
    (err ? '<p class="help err">' + esc(err) + '</p>' : '<p class="sub">المنصة غير مربوطة بقاعدة البيانات بعد. ضع إعدادات Firebase في ملف config.js ثم حدّث الصفحة.</p>') +
    '<button class="btn pri block lg" data-act="reload">' + ic('refresh') + 'تحديث الصفحة</button>' +
    '<p style="text-align:center;color:var(--mut);margin:16px 0">أو</p>' +
    '<button class="btn gh block" data-act="startDemo">' + ic('tv') + 'تجربة المنصة ببيانات تجريبية</button></div></section></div>';
}
function renderFirstRun(school) {
  app.innerHTML = '<div class="auth">' + heroHTML() + '<section class="auth-side"><div class="auth-card">' +
    '<h2>تهيئة المنصة لأول مرة</h2><p class="sub">قاعدة البيانات جاهزة. أنشئ كلمة مرور <b>مدير النظام</b> — تظهر هذه الشاشة مرة واحدة فقط.</p>' +
    '<form id="firstRunForm"><div class="fld"><label>اسم المدرسة</label><input class="inp" id="frSchool" value="' + esc(school || schoolName()) + '"></div>' +
    '<div class="fld"><label>كلمة مرور مدير النظام (6 خانات على الأقل)</label><input class="inp" id="frPass" type="password" autocomplete="new-password"></div>' +
    '<div class="fld"><label>تأكيد كلمة المرور</label><input class="inp" id="frPass2" type="password" autocomplete="new-password"></div>' +
    '<button class="btn pri block lg" type="submit" id="frBtn">' + ic('key') + 'إنشاء وتشغيل المنصة</button></form></div></section></div>';
}
function doFirstRun(e) {
  e.preventDefault();
  var p1 = $('#frPass').value.trim(), p2 = $('#frPass2').value.trim();
  if (p1.length < 6) return toast('كلمة المرور قصيرة (6 خانات على الأقل)', 'err');
  if (p1 !== p2) return toast('كلمتا المرور غير متطابقتين', 'err');
  var btn = $('#frBtn'); busy(btn, true);
  FBBackend.setup(p1, $('#frSchool').value).then(function (r) {
    if (!r.ok) { busy(btn, false); return toast(r.error, 'err'); }
    state.session = { auth: { role: 'admin', password: PORTAL.latinDigits(p1) } };
    return call('bootstrap').then(function (d) { afterLogin(d); state.adm.tab = 'import'; go('admin'); toast('تمت التهيئة ✓ ابدأ باستيراد المعلمين والطلاب'); });
  }).catch(function (err) { busy(btn, false); toast(err.message, 'err'); });
}
function renderLogin(msg) {
  var t = loginRole === 'teacher';
  app.innerHTML = '<div class="auth">' + heroHTML() + '<section class="auth-side"><div class="auth-card">' +
    '<h2>تسجيل الدخول</h2><p class="sub">' + esc(schoolName()) + '</p>' +
    '<div class="seg"><button data-act="role" data-v="teacher" class="' + (t ? 'on' : '') + '">' + ic('user') + 'معلم</button><button data-act="role" data-v="admin" class="' + (!t ? 'on' : '') + '">' + ic('key') + 'مدير النظام</button></div>' +
    '<form id="loginForm">' +
    (t ? '<div class="fld"><label for="lgT">اسم المعلم</label><select class="inp" id="lgT"><option value="">جارٍ تحميل الأسماء…</option></select></div>' +
      '<div class="fld"><label for="lgPin">الرقم السري</label><input class="inp code" id="lgPin" type="password" maxlength="5" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="•••••"><span class="mut" style="font-size:12px">5 خانات: 4 أرقام وحرف إنجليزي صغير</span></div>'
      : '<div class="fld"><label for="lgPass">كلمة مرور مدير النظام</label><input class="inp code" id="lgPass" type="password" autocomplete="current-password" placeholder="••••••"></div>') +
    '<button class="btn pri block lg" type="submit" id="lgBtn">' + ic('logout') + 'دخول</button></form>' +
    (msg ? '<p class="help err" style="margin-top:14px">' + esc(msg) + '</p>' : '') +
    (state.demo ? '<div class="demo-note"><b>النسخة التجريبية:</b> كلمة مرور المدير <b dir="ltr">123456</b> · أرقام المعلمين بالترتيب: <b dir="ltr">1111a</b> · <b dir="ltr">2222b</b> · <b dir="ltr">3333c</b> · <b dir="ltr">4444d</b></div>' : '') +
    '<div class="links">' + (state.demo ? '<button data-act="exitDemo">الخروج من النسخة التجريبية</button>' : '<span></span>') + '<span>' + APP_NAME + ' · الإصدار ' + PORTAL.VERSION + '</span></div>' +
    '</div></section></div>';
  api('publicInfo', {}, true).then(function (r) {
    if (!r || !r.ok) throw new Error((r && r.error) || 'تعذّر الاتصال');
    if (r.brand) { LS.set('brand', r.brand); applyTheme(); var mk = $('.hero .mark'); if (mk) mk.outerHTML = markHTML(); }
    if (r.school) { LS.set('school', r.school); var hb = $('.hero .brand b'); if (hb) hb.textContent = r.school; var sb = $('.auth-card .sub'); if (sb) sb.textContent = r.school; }
    if (r.needsSetup && isFB()) return renderFirstRun(r.school);
    var sel = $('#lgT'); if (!sel) return;
    var last = LS.get('lastTeacher', '');
    sel.innerHTML = r.teachers.length ? opt('', '— اختر اسمك —', '') + r.teachers.map(function (x) { return opt(x.id, x.name, last); }).join('') : opt('', 'لا يوجد معلمون بعد — يضيفهم مدير النظام', '');
  }).catch(function (e) { var sel = $('#lgT'); if (sel) sel.innerHTML = opt('', 'تعذّر الاتصال بقاعدة البيانات', ''); toast(e.message, 'err'); });
}
function doLogin(e) {
  e.preventDefault();
  var auth;
  if (loginRole === 'teacher') {
    var tid = $('#lgT').value, pin = PORTAL.normPin($('#lgPin').value);
    if (!tid) return toast('اختر اسمك من القائمة', 'err');
    if (!pin) return toast('أدخل الرقم السري', 'err');
    auth = { role: 'teacher', teacherId: tid, pin: pin };
  } else {
    var p = $('#lgPass').value.trim(); if (!p) return toast('أدخل كلمة المرور', 'err');
    auth = { role: 'admin', password: PORTAL.latinDigits(p) };
  }
  var btn = $('#lgBtn'); busy(btn, true);
  state.session = { auth: auth };
  call('bootstrap').then(function (d) {
    if (auth.role === 'teacher') LS.set('lastTeacher', auth.teacherId);
    afterLogin(d); go('home');
    toast('أهلًا ' + d.user.name);
  }).catch(function (err) { state.session = null; busy(btn, false); toast(err.message, 'err'); });
}
function afterLogin(d) {
  state.session.user = d.user; state.session.school = d.school;
  LS.set('session', state.session); LS.set('loginRole', state.session.auth.role);
  setData(d); state.lastSync = new Date(); state.online = true;
  state.rec = { kind: 'neg', teacherId: isAdmin() ? '' : state.session.auth.teacherId, cls: '', sel: [], q: '', typeId: '', customType: '', date: today(), period: '', action: '', notes: '' };
  if (!isAdmin() && d.classes.length === 1) state.rec.cls = d.classes[0];
  applyTheme(); renderShell();
}
function logout(msg) {
  if (isFB()) FBBackend.logout();
  state.session = null; state.data = null; LS.del('session');
  if (location.hash) history.replaceState(null, '', location.pathname);
  renderLogin(msg);
}
