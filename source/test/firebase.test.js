const fs = require('fs'), vm = require('vm'), assert = require('assert');
const { makeShared, makeFirebase } = require('./fakefirebase');
const rules = JSON.parse(fs.readFileSync(__dirname + '/../firebase/database.rules.json', 'utf8'));
const shared = makeShared(rules);
const code = fs.readFileSync(__dirname + '/../src/core.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/../src/firebase.js', 'utf8') + '\n;this.FB=FBBackend;this.P=PORTAL;';
function client() {
  const fb = makeFirebase(shared);
  const ctx = { console, setTimeout, clearTimeout, Promise, JSON, Date, Math };
  ctx.window = ctx; ctx.firebase = fb; vm.createContext(ctx); vm.runInContext(code, ctx);
  ctx.FB.init({}); return { FB: ctx.FB, fb };
}
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const A = client();
  let r = await A.FB.request('publicInfo'); assert(r.ok && r.needsSetup, JSON.stringify(r));
  // جلسة مدير قبل التهيئة يجب أن تُرفض
  r = await A.FB.request('bootstrap', {}, { role: 'admin', password: '' }); assert(!r.ok && r.code === 'AUTH', JSON.stringify(r));
  r = await A.FB.setup('٥٦٧٨٩٠', 'مدرسة الاختبار'); assert(r.ok, JSON.stringify(r));
  assert.equal(shared.data.secrets.admin.password, '567890');
  assert.equal(Object.keys(shared.data.types).length, 13);
  assert.equal(shared.data.config.settings.setupDone, true);
  const X = client();
  r = await X.FB.setup('999999', 'x'); assert(!r.ok); console.log('second setup:', r.error);
  r = await X.FB.request('bootstrap', {}, { role: 'admin', password: '1111' }); assert(!r.ok && r.code === 'AUTH');
  const ADM = { role: 'admin', password: '567890' };
  let pushes = 0; A.FB.onData(() => pushes++);
  r = await A.FB.request('importData', { mode: 'merge', sheets: {
    'المعلمون': [['المعرف', 'اسم المعلم', 'الرقم السري', 'الصفوف التي يدرسها'], ['T1', 'محمد', '1111a', '7/1، 7/2'], ['', 'خالد', '2222', '5/1']],
    'الطلاب': [['المعرف', 'اسم الطالب', 'الصف'], ['S1', 'أحمد بن علي', '7/1'], ['S2', 'سالم بن حمد', '5/1'], ['', 'يوسف بن ناصر', '7/2']],
    'المخالفات': [['المعرف','التاريخ','الوقت','الحصة','معرف الطالب','اسم الطالب','الصف','معرف المعلم','اسم المعلم','معرف المخالفة','المخالفة','الدرجة','النقاط','الإجراء المتخذ','ملاحظات','وقت التسجيل'], ['OLD1','2026-12-01','','','S1','أحمد بن علي','7/1','T1','محمد','V101','التأخر عن الحصة','بسيطة','1','','','x']]
  } }, ADM); assert(r.ok, JSON.stringify(r)); console.log('import', JSON.stringify(r.summary.violations));
  assert.equal(shared.data.teachers.T1.cls['7|1'], true); assert.equal(shared.data.secrets.teachers.T1.pin, '1111a'); assert(Object.values(shared.data.secrets.teachers).every(x => /^[0-9a-z]{5}$/.test(x.pin)));
  assert.equal(shared.data.students.S1.classKey, '7|1'); assert(shared.data.violations.OLD1);
  await wait(150); assert(pushes > 0, 'realtime push to admin');
  // المعلم
  const B = client();
  r = await B.FB.request('publicInfo'); assert.equal(r.teachers.length, 2); assert(!r.needsSetup);
  r = await B.FB.request('bootstrap', {}, { role: 'teacher', teacherId: 'T1', pin: '0000a' }); assert(!r.ok && r.code === 'AUTH', JSON.stringify(r));
  const TA = { role: 'teacher', teacherId: 'T1', pin: '1111A' };
  r = await B.FB.request('bootstrap', {}, TA); assert(r.ok, JSON.stringify(r));
  assert.equal(r.students.length, 2); assert.deepEqual(r.classes, ['7/1', '7/2']); assert(!r.teachers[0].pin || r.teachers[0].pin === undefined);
  r = await B.FB.request('addViolation', { id: 'M1', studentId: 'S1', typeId: 'V101', date: '2026-12-10' }, TA); assert(r.ok && !r.queued, JSON.stringify(r));
  assert(Object.values(shared.data.types).some(t => t.kind === 'pos'), 'positives seeded');
  r = await B.FB.request('addMany', { items: [{ id: 'P1', studentId: 'S1', typeId: 'P101' }, { id: 'P2', studentId: 'S3x', typeId: 'P101' }] }, TA); assert(!r.ok);
  const s3 = Object.keys(shared.data.students).find(k => shared.data.students[k].name === 'يوسف بن ناصر');
  r = await B.FB.request('addMany', { items: [{ id: 'P1', studentId: 'S1', typeId: 'P101' }, { id: 'P2', studentId: s3, typeId: 'P101' }] }, TA); assert(r.ok, JSON.stringify(r));
  assert.equal(shared.data.violations.P1.kind, 'pos'); assert(shared.data.violations.P2);
  assert(shared.data.violations.M1 && shared.data.violations.M1.classKey === '7|1');
  r = await B.FB.request('addViolation', { studentId: 'S2', typeId: 'V101' }, TA); assert(!r.ok);
  // محاولات تجاوز مباشرة لقاعدة البيانات
  let denied = 0;
  await B.fb._ref('violations/HACK').set({ studentId: 'S2', classKey: '5|1', teacherId: 'T1', typeName: 'x' }).catch(() => denied++);
  await B.fb._ref('violations/HACK2').set({ studentId: 'S2', classKey: '7|1', teacherId: 'T1', typeName: 'x' }).catch(() => denied++);
  await B.fb._ref('violations/HACK3').set({ studentId: 'S1', classKey: '7|1', teacherId: 'T2', typeName: 'x' }).catch(() => denied++);
  await B.fb._ref('secrets').once('value').catch(() => denied++);
  await B.fb._ref('teachers/T1/cls/5|1').set(true).catch(() => denied++);
  await B.fb._ref('students/S9').set({ name: 'x' }).catch(() => denied++);
  await B.fb._ref('violations/OLD1').remove().then(() => {}, () => {}); // OLD1 teacherId T1 → allowed (own)
  await B.fb._ref('sessions/' + B.fb._auth.currentUser.uid).set({ role: 'admin', secret: '1111a' }).catch(() => denied++);
  await B.fb._ref('cases').once('value').catch(() => denied++);
  await B.fb._ref('acks/x').set({ a: 1 }).catch(() => denied++);
  assert.equal(denied, 9, 'denied=' + denied);
  // مخالفة معلم آخر
  r = await A.FB.request('addViolation', { id: 'M2', studentId: 'S2', typeId: 'V102', teacherId: Object.keys(shared.data.teachers).find(k => shared.data.teachers[k].name === 'خالد') }, ADM); assert(r.ok);
  r = await B.FB.request('deleteViolation', { id: 'M2' }, TA); assert(!r.ok);
  await B.fb._ref('violations/M2').remove().catch(() => denied++); assert.equal(denied, 10);
  r = await B.FB.request('deleteViolation', { id: 'M1' }, TA); assert(r.ok && r.deleted); assert(!shared.data.violations.M1);
  // المعلم لا يستطيع عمليات الإدارة
  r = await B.FB.request('saveType', { name: 'x' }, TA); assert(!r.ok);
  // تغيير الرقم السري يُنهي جلسة المعلم
  let lost = null; B.FB.onAuthLost(m => lost = m);
  r = await A.FB.request('saveTeacher', { id: 'T1', name: 'محمد', pin: '43z21', classes: ['7/1', '7/2'] }, ADM); assert(r.ok, JSON.stringify(r));
  await wait(100); assert(lost, 'teacher session should be revoked'); console.log('lost:', lost);
  // تغيير كلمة مرور المدير
  r = await A.FB.request('saveSettings', { adminPassword: '246800', schoolName: 'اسم جديد' }, ADM); assert(r.ok, JSON.stringify(r));
  assert.equal(shared.data.secrets.admin.password, '246800'); assert.equal(shared.data.config.settings.schoolName, 'اسم جديد');
  const ADM2 = { role: 'admin', password: '246800' };
  r = await A.FB.request('saveType', { name: 'مخالفة تجريبية', level: 'جسيمة' }, ADM2); assert(r.ok, JSON.stringify(r));
  const C = client();
  r = await C.FB.request('bootstrap', {}, ADM); assert(!r.ok);
  r = await C.FB.request('bootstrap', {}, ADM2); assert(r.ok); assert.equal(r.school, 'اسم جديد'); assert(r.teachers.find(t => t.id === 'T1').pin === '43z21');
  // إعادة تسمية صف (تحديث متسلسل)
  r = await C.FB.request('saveClass', { oldName: '7/1', name: '7/أ' }, ADM2); assert(r.ok, JSON.stringify(r));
  assert.equal(shared.data.students.S1.classKey, '7|أ'); assert(shared.data.teachers.T1.cls['7|أ']);
  // الحالات والإعدادات والرقم السري غير الصالح
  r = await C.FB.request('saveCase', { studentId: 'S1', reason: 'متابعة' }, ADM2); assert(r.ok, JSON.stringify(r)); assert(Object.keys(shared.data.cases).length === 1);
  r = await C.FB.request('addCaseEntry', { caseId: r.case.id, text: 'جلسة' }, ADM2); assert(r.ok);
  r = await C.FB.request('ackAlert', { studentId: 'S1', ruleId: 'L1', level: 1 }, ADM2); assert(r.ok && shared.data.acks.S1_L1);
  r = await C.FB.request('saveSettings', { ladder: [{ kind: 'points', count: 5, action: 'استدعاء' }], brand: { accent: '#aa3300' } }, ADM2); assert(r.ok);
  assert(shared.data.config.settings.ladder.indexOf('استدعاء') > 0);
  let bad = 0; await C.fb._ref('secrets/teachers/T1/pin').set('1234').catch(() => bad++); await C.fb._ref('secrets/teachers/T1/pin').set('ab123').catch(() => bad++);
  assert.equal(bad, 2, 'invalid pin formats rejected by rules');
  r = await C.FB.request('regeneratePins', {}, ADM2); assert(r.ok);
  // حذف معلم
  r = await C.FB.request('deleteTeacher', { id: 'T1' }, ADM2); assert(r.ok); assert(!shared.data.teachers.T1 && !shared.data.secrets.teachers.T1);
  console.log('FIREBASE TESTS PASSED');
  process.exit(0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
