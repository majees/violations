const P = require('../src/core.js');
const assert = require('assert');
function mk(){ const db={}; return { db,
 read:t=>JSON.parse(JSON.stringify(db[t]||[])), write:(t,r)=>{db[t]=JSON.parse(JSON.stringify(r))},
 append:(t,r)=>{(db[t]=db[t]||[]).push(r)}, remove:(t,id)=>{db[t]=db[t].filter(x=>x.id!==id)}, lock:f=>f() }; }
const st=mk();
let r=P.handle({action:'ping'},st); assert(r.ok, JSON.stringify(r));
const pass=st.db.settings.find(x=>x.key==='adminPassword').value; assert(/^\d{6}$/.test(pass));
assert.equal(st.db.types.length,13);
const A={role:'admin',password:pass};
assert(!P.handle({action:'bootstrap',auth:{role:'admin',password:'x'}},st).ok);
// arabic digits password
const arPass=pass.replace(/\d/g,d=>String.fromCharCode(0x660+ +d));
assert(P.handle({action:'login',auth:{role:'admin',password:arPass}},st).ok);
// import messy
const sheets={
 'المعلمين':[['م','اسم المعلم','الرقم السري','الصفوف'],['1','محمد بن سالم','0123a','7-1 ، 7/2'],['2','خالد','','٥/١']],
 'الطلاب':[['م','اسم الطالب','الصف','هاتف ولي الأمر','اسم ولي الأمر'],['1','أحمد بن علي','7\\1','99887766','علي'],['2','سالم بن خالد','5/1','',''],['3','','5/1','','']],
 '6-1':[['م','الاسم'],['1','يوسف بن ناصر'],['2','فهد بن محمد']],
 'ربط المعلمين':[['المعلم','الصف'],['خالد','6/1']],
 'أنواع المخالفات':[['المخالفة','الدرجة','النقاط'],['الغش في الاختبار','جسيمة','5'],['التأخر عن الحصة','متوسطه','']]
};
r=P.handle({action:'importData',auth:A,data:{sheets,mode:'merge'}},st); assert(r.ok,JSON.stringify(r));
console.log(JSON.stringify(r.summary));
const T=st.db.teachers; console.log(T);
assert.equal(T.find(t=>t.name==='محمد بن سالم').pin,'0123a'); assert(P.isValidPin(T.find(t=>t.name==='خالد').pin));
assert.equal(T.find(t=>t.name==='محمد بن سالم').classes,'7/1، 7/2');
assert.equal(T.find(t=>t.name==='خالد').classes,'5/1، 6/1');
console.log(st.db.students); assert.equal(st.db.students.length,4);
assert.equal(st.db.students.find(s=>s.name==='أحمد بن علي').phone,'99887766');
assert.equal(st.db.students.find(s=>s.name==='أحمد بن علي').guardian,'علي');
console.log(st.db.classes.map(c=>c.name));
assert.equal(st.db.types.filter(t=>t.kind!=='pos').length,14); assert.equal(st.db.types.filter(t=>t.kind==='pos').length,8);
assert.equal(st.db.types.find(t=>t.name==='التأخر عن الحصة').level,'متوسطة');
// re-import idempotent
r=P.handle({action:'importData',auth:A,data:{sheets,mode:'merge'}},st); assert.equal(st.db.students.length,4); assert.equal(st.db.teachers.length,2);
// teacher login & scope
const tm=T.find(t=>t.name==='محمد بن سالم');
const TA={role:'teacher',teacherId:tm.id,pin:'٠١٢٣A'};
let b=P.handle({action:'bootstrap',auth:TA},st); assert(b.ok,JSON.stringify(b));
assert.deepEqual(b.classes,['7/1','7/2']); assert.equal(b.students.length,1); assert(!b.teachers[0].pin);
const ahmad=b.students[0]; const sal=st.db.students.find(s=>s.name==='سالم بن خالد');
r=P.handle({action:'addViolation',auth:TA,data:{id:'X1',studentId:ahmad.id,typeId:st.db.types[0].id,date:'2026-12-08',period:'3'}},st); assert(r.ok,JSON.stringify(r));
r=P.handle({action:'addViolation',auth:TA,data:{id:'X1',studentId:ahmad.id,typeId:st.db.types[0].id}},st); assert(r.duplicate);
r=P.handle({action:'addViolation',auth:TA,data:{studentId:sal.id,typeId:st.db.types[0].id}},st); assert(!r.ok); console.log(r.error);
r=P.handle({action:'saveTeacher',auth:TA,data:{name:'x'}},st); assert(!r.ok);
// admin add with custom type
r=P.handle({action:'addViolation',auth:A,data:{studentId:sal.id,typeName:'مخالفة أخرى',teacherId:T[1].id}},st); assert(r.ok); assert.equal(r.violation.teacherName,'خالد');
// teacher sees only own
b=P.handle({action:'bootstrap',auth:TA},st); assert.equal(b.violations.length,1);
// rename class cascade
r=P.handle({action:'saveClass',auth:A,data:{oldName:'7/1',name:'7/أ'}},st); assert(r.ok,JSON.stringify(r));
assert.equal(st.db.students.find(s=>s.name==='أحمد بن علي').class,'7/أ'); assert(st.db.teachers[0].classes.includes('7/أ')); assert.equal(st.db.violations[0].class,'7/أ');
r=P.handle({action:'deleteClass',auth:A,data:{name:'7/أ'}},st); assert(!r.ok);
r=P.handle({action:'deleteClass',auth:A,data:{name:'7/2'}},st); assert(r.ok); assert(!st.db.teachers[0].classes.includes('7/2'));
// teacher cannot delete others
const other=st.db.violations.find(v=>v.teacherName==='خالد');
r=P.handle({action:'deleteViolation',auth:TA,data:{id:other.id}},st); assert(!r.ok);
r=P.handle({action:'deleteViolation',auth:TA,data:{id:'X1'}},st); assert(r.ok&&r.deleted);
r=P.handle({action:'saveSettings',auth:A,data:{adminPassword:'5678',notifyEmail:'a@b.co'}},st); assert(!r.ok); r=P.handle({action:'saveSettings',auth:A,data:{adminPassword:'567890',notifyEmail:'a@b.co'}},st); assert(r.ok);
assert(!P.handle({action:'bootstrap',auth:A},st).ok);
const A2={role:'admin',password:'567890'};
r=P.handle({action:'saveTeacher',auth:A2,data:{name:'جديد',classes:['5/1']}},st); assert(r.ok&&P.isValidPin(r.teacher.pin),JSON.stringify(r));
r=P.handle({action:'saveTeacher',auth:A2,data:{name:'جديد2',pin:'1234'}},st); assert(!r.ok); console.log(r.error);
r=P.handle({action:'saveTeacher',auth:A2,data:{name:'جديد3',pin:'12b4c'}},st); assert(!r.ok);
r=P.handle({action:'saveTeacher',auth:A2,data:{name:'جديد4',pin:'12B45'}},st); assert(r.ok&&r.teacher.pin==='12b45');
// positives + addMany + ladder + cases + acks
const b2=P.handle({action:'bootstrap',auth:A2},st); const pos=b2.types.find(t=>t.kind==='pos'); const neg=b2.types.find(t=>t.level==='بسيطة'&&t.kind!=='pos');
const sid=st.db.students[0].id;
r=P.handle({action:'addMany',auth:A2,data:{items:[{id:'B1',studentId:sid,typeId:pos.id},{id:'B2',studentId:sid,typeId:neg.id},{id:'B3',studentId:sid,typeId:neg.id},{id:'B4',studentId:sid,typeId:neg.id}]}},st); assert(r.ok&&r.violations.length===4,JSON.stringify(r));
assert.equal(st.db.violations.find(v=>v.id==='B1').kind,'pos'); assert.equal(st.db.violations.find(v=>v.id==='B1').level,'');
const sv=st.db.violations.filter(v=>v.studentId===sid); const sc=P.studentScore(sv); console.log('score',sc.score,sc.band,sc.negPts,sc.posPts);
let lad=P.evalLadder(sv,b2.config.ladder,[]); assert(lad.find(x=>x.rule.id==='L1'&&x.pending),JSON.stringify(lad));
r=P.handle({action:'ackAlert',auth:A2,data:{studentId:sid,ruleId:'L1',level:1,note:'تم الاتصال'}},st); assert(r.ok);
lad=P.evalLadder(sv,b2.config.ladder,st.db.acks); assert(!lad.find(x=>x.rule.id==='L1').pending);
r=P.handle({action:'saveCase',auth:A2,data:{studentId:sid,reason:'تكرار'}},st); assert(r.ok); const cid=r.case.id;
r=P.handle({action:'saveCase',auth:A2,data:{studentId:sid}},st); assert(r.existing);
r=P.handle({action:'addCaseEntry',auth:A2,data:{caseId:cid,type:'جلسة إرشادية',text:'جلسة أولى'}},st); assert(r.ok&&JSON.parse(r.case.entries).length===1);
r=P.handle({action:'saveCase',auth:A2,data:{id:cid,status:'closed',outcome:'تحسن'}},st); assert(r.case.status==='closed');
r=P.handle({action:'saveSettings',auth:A2,data:{ladder:[{kind:'count',level:'بسيطة',count:2,action:'تنبيه'}],templates:{neg:'x {الطالب}'},brand:{accent:'#123456',logo:''}}},st); assert(r.ok,JSON.stringify(r));
const b3=P.handle({action:'bootstrap',auth:A2},st); assert.equal(b3.config.ladder.length,1); assert.equal(b3.config.templates.neg,'x {الطالب}'); assert.equal(b3.config.brand.accent,'#123456'); assert(b3.cases.length===1);
r=P.handle({action:'regeneratePins',auth:A2,data:{}},st); assert(r.ok&&r.changed===st.db.teachers.length); assert(st.db.teachers.every(t=>P.isValidPin(t.pin)));
r=P.handle({action:'saveCase',auth:TA,data:{studentId:sid}},st); assert(!r.ok);
// replace mode
r=P.handle({action:'importData',auth:{role:'admin',password:'567890'},data:{sheets:{'الطلاب':[['الاسم','الصف'],['طالب واحد فقط','5/1']]},mode:'replace'}},st);
assert.equal(st.db.students.length,1); console.log(st.db.classes.map(c=>c.name));
console.log('ALL TESTS PASSED');
