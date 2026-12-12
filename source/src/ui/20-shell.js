/* ==================== الهيكل والتنقل ==================== */
function navItems() {
  var n = [['home', 'home', 'الرئيسية'], ['record', 'plus', 'تسجيل سلوك'], ['students', 'users', 'الطلاب'], ['log', 'list', 'السجل'], ['honor', 'trophy', 'لوحة الشرف']];
  if (isAdmin()) { n.push(['cases', 'bell', 'التنبيهات والحالات']); n.push(['admin', 'gear', 'الإدارة']); }
  return n;
}
function alertCount() { return isAdmin() ? ladderAlerts().length : 0; }
function renderShell() {
  var u = state.session.user || {};
  app.innerHTML =
    '<div class="shell"><aside class="side">' +
    '<div class="brand">' + markHTML() + '<div><b>' + APP_NAME + '</b><small id="sideSchool">' + esc(schoolName()) + '</small></div></div>' +
    '<nav class="nav" id="nav"></nav>' +
    '<div class="side-foot">' +
    '<button class="btn gh sm hidden" id="installBtn" data-act="install">' + ic('download') + 'تثبيت التطبيق</button>' +
    '<div class="me"><span class="av">' + esc(initials(u.name)) + '</span><div style="flex:1;min-width:0"><b>' + esc(u.name) + '</b><small>' + (isAdmin() ? 'مدير النظام' : 'معلم') + '</small></div>' +
    '<button class="ib" data-act="theme" title="الوضع الليلي">' + ic('moon') + '</button><button class="ib" data-act="logout" title="تسجيل الخروج">' + ic('logout') + '</button></div></div></aside>' +
    '<div class="main"><header class="top" id="top">' +
    '<div class="brand mobile-brand">' + markHTML() + '<div><b>' + APP_NAME + '</b></div></div>' +
    '<div class="search" id="searchBox">' + ic('search') + '<input class="inp" id="sq" placeholder="ابحث عن طالب بالاسم…" autocomplete="off"><div class="sres hidden" id="sres"></div></div>' +
    '<button class="sync" id="sync" data-act="syncNow"></button>' +
    '<button class="ib mob-only" data-act="openSearch" title="بحث">' + ic('search') + '</button>' +
    '<button class="ib mob-only" data-act="theme" title="الوضع الليلي">' + ic('moon') + '</button>' +
    '<button class="ib mob-only" data-act="logout" title="خروج">' + ic('logout') + '</button>' +
    '</header><div class="content" id="view"></div></div></div>' +
    '<nav class="bnav" id="bnav"></nav><div id="toasts" class="toasts"></div>';
  $$('.mob-only').forEach(function (b) { b.style.display = innerWidth > 980 ? 'none' : ''; });
  if (state.installEvt) $('#installBtn').classList.remove('hidden');
  route(); paintSync();
}
window.addEventListener('resize', function () { $$('.mob-only').forEach(function (b) { b.style.display = innerWidth > 980 ? 'none' : ''; }); });
window.addEventListener('scroll', function () { var t = $('#top'); if (t) t.classList.toggle('scrolled', scrollY > 4); });

function go(r, p) {
  var h = '#' + r + (p ? '-' + p : '');
  if (location.hash !== h) location.hash = h; else route();
}
function route() {
  var h = location.hash.replace(/^#/, ''), i = h.indexOf('-');
  var r = i > 0 ? h.slice(0, i) : h, p = i > 0 ? h.slice(i + 1) : '';
  var ok = navItems().some(function (n) { return n[0] === r; }) || r === 'student';
  state.route = ok ? r : 'home'; state.param = p;
  render(); window.scrollTo(0, 0);
}
window.addEventListener('hashchange', function () { if (state.session && $('#view')) { closeModal(true); route(); } });

function renderNav() {
  var cnt = alertCount(), cur = state.route === 'student' ? 'students' : state.route;
  var side = navItems().map(function (n) {
    return '<a class="' + (cur === n[0] ? 'on' : '') + '" data-act="go" data-v="' + n[0] + '">' + ic(n[1]) + '<span>' + n[2] + '</span>' + (n[0] === 'cases' && cnt ? '<span class="cnt">' + cnt + '</span>' : '') + '</a>' + (n[0] === 'honor' && isAdmin() ? '<div class="nav-sep"></div>' : '');
  }).join('');
  if ($('#nav')) $('#nav').innerHTML = side;
  var mob = [['home', 'home', 'الرئيسية'], ['students', 'users', 'الطلاب'], ['record', 'plus', ''], ['log', 'list', 'السجل'], isAdmin() ? ['cases', 'bell', 'التنبيهات'] : ['honor', 'trophy', 'الشرف']];
  if ($('#bnav')) $('#bnav').innerHTML = mob.map(function (n) {
    if (n[0] === 'record') return '<a class="fab" data-act="go" data-v="record" aria-label="تسجيل سلوك"><span class="c">' + ic('plus') + '</span></a>';
    return '<a class="' + (cur === n[0] ? 'on' : '') + '" data-act="go" data-v="' + n[0] + '">' + ic(n[1]) + '<span>' + n[2] + '</span>' + (n[0] === 'cases' && cnt ? '<span class="cnt">' + cnt + '</span>' : '') + '</a>';
  }).join('') + (isAdmin() ? '<a class="' + (cur === 'admin' || cur === 'honor' ? 'on' : '') + '" data-act="moreMenu">' + ic('more') + '<span>المزيد</span></a>' : '');
  var ss = $('#sideSchool'); if (ss) ss.textContent = schoolName();
}
function banners() {
  var h = '';
  if (state.demo) h += '<div class="banner demo">' + ic('tv') + '<span>أنت في <b>النسخة التجريبية</b> — البيانات وهمية ومحفوظة في هذا المتصفح فقط.</span><button class="btn gh sm" data-act="exitDemo">الخروج</button></div>';
  if (isAdmin() && state.data && state.data.rulesOutdated) h += '<div class="banner rules">' + ic('shield') + '<span><b>قواعد الأمان في Firebase تحتاج تحديثًا</b> لتعمل الحالات والتنبيهات.</span><button class="btn neg sm" data-act="showRules">تحديث الآن</button></div>';
  return h;
}
function render() {
  if (!$('#view')) return;
  if ((state.route === 'admin' || state.route === 'cases') && !isAdmin()) state.route = 'home';
  renderNav();
  if (!state.data) { $('#view').innerHTML = '<div class="empty"><span class="spin"></span><p>جارٍ تحميل البيانات…</p></div>'; return; }
  var v = { home: vHome, record: vRecord, students: vStudents, student: vStudent, log: vLog, honor: vHonor, cases: vCases, admin: vAdmin }[state.route] || vHome;
  $('#view').innerHTML = banners() + v();
  if (state.route === 'record') afterRecordRender();
}

/* ---------- البحث السريع ---------- */
var sIdx = -1;
function doSearch(q) {
  var box = $('#sres'); if (!box) return;
  var k = PORTAL.key(q);
  if (!k) { box.classList.add('hidden'); return; }
  var res = D().students.filter(function (s) { return PORTAL.key(s.name).indexOf(k) >= 0; }).slice(0, 12);
  sIdx = -1;
  box.innerHTML = res.length ? res.map(function (s) {
    var sc = scoreOf(s.id);
    return '<button data-act="openStudent" data-id="' + esc(s.id) + '">' + ringHTML(sc.score, 34, 4) + '<span style="flex:1"><b style="display:block;font-weight:600">' + esc(s.name) + '</b><small class="mut">الصف ' + esc(s['class']) + '</small></span></button>';
  }).join('') : '<div class="empty" style="padding:14px">لا يوجد طالب بهذا الاسم</div>';
  box.classList.remove('hidden');
}
document.addEventListener('click', function (e) {
  if (!e.target.closest('#searchBox') && !e.target.closest('[data-act=openSearch]')) { var b = $('#sres'); if (b) b.classList.add('hidden'); var sb = $('#searchBox'); if (sb) sb.classList.remove('open'); }
  if (!e.target.closest('.menu')) $$('.menu-pop').forEach(function (m) { m.remove(); });
});

/* ---------- التثبيت كتطبيق ---------- */
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); state.installEvt = e; var b = $('#installBtn'); if (b) b.classList.remove('hidden'); });
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
}
