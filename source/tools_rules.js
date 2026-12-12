// يولّد قواعد أمان Realtime Database
const S = "root.child('sessions').child(auth.uid)";
const ADMIN = `(auth != null && ${S}.child('role').val() === 'admin' && root.child('secrets/admin/password').exists() && ${S}.child('secret').val() === root.child('secrets/admin/password').val())`;
const TID = `(${S}.child('teacherId').val() + '')`;
const TEACHER = `(auth != null && ${S}.child('role').val() === 'teacher' && root.child('secrets/teachers').child(${TID}).child('pin').exists() && ${S}.child('secret').val() === root.child('secrets/teachers').child(${TID}).child('pin').val())`;
const NR = "newData.parent().parent()";
const NTID = "(newData.child('teacherId').val() + '')";
const rules = {
  rules: {
    ".read": false, ".write": false,
    "config": { ".read": "auth != null", ".write": ADMIN },
    "teachers": { ".read": "auth != null", ".write": ADMIN },
    "secrets": {
      ".read": ADMIN, ".write": ADMIN,
      "admin": { ".write": "auth != null && !data.exists() && newData.child('password').isString() && newData.child('password').val().length >= 6" },
      "teachers": { "$tid": { "pin": { ".validate": "newData.isString() && newData.val().matches(/^[0-9a-z]{5}$/) && newData.val().matches(/[a-z]/) && !newData.val().matches(/[a-z].*[a-z]/)" } } }
    },
    "sessions": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": `auth != null && auth.uid === $uid && (!newData.exists() || (newData.child('role').val() === 'admin' && ${NR}.child('secrets/admin/password').exists() && newData.child('secret').val() === ${NR}.child('secrets/admin/password').val()) || (newData.child('role').val() === 'teacher' && ${NR}.child('secrets/teachers').child(${NTID}).child('pin').exists() && newData.child('secret').val() === ${NR}.child('secrets/teachers').child(${NTID}).child('pin').val()))`
      }
    },
    "students": { ".read": `${ADMIN} || ${TEACHER}`, ".write": ADMIN },
    "cases": { ".read": ADMIN, ".write": ADMIN },
    "acks": { ".read": ADMIN, ".write": ADMIN },
    "types": { ".read": `${ADMIN} || ${TEACHER}`, ".write": ADMIN },
    "violations": {
      ".read": `${ADMIN} || ${TEACHER}`, ".write": ADMIN,
      "$id": {
        ".write": `${TEACHER} && ((!data.exists() && newData.exists() && newData.child('teacherId').val() === ${S}.child('teacherId').val() && newData.child('classKey').isString() && newData.child('classKey').val() === root.child('students').child(newData.child('studentId').val() + '').child('classKey').val() && root.child('teachers').child(${TID}).child('cls').child(newData.child('classKey').val()).exists()) || (data.exists() && !newData.exists() && data.child('teacherId').val() === ${S}.child('teacherId').val()))`
      }
    }
  }
};
require('fs').writeFileSync(process.argv[2], JSON.stringify(rules, null, 2));
