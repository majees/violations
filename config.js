/* =====================================================================
 *  إعدادات البوابة — هذا هو الملف الوحيد الذي تعدّله
 *
 *  احذف الكتلة التي تبدأ بـ  const firebaseConfig = {  وتنتهي بـ  };
 *  والصق مكانها الكتلة نفسها كما نسختها من Firebase.
 *  تأكد أن فيها سطر databaseURL.
 * ===================================================================== */

// ⬇⬇⬇ الصق كود firebaseConfig هنا ⬇⬇⬇
const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  databaseURL: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
// ⬆⬆⬆ نهاية اللصق ⬆⬆⬆

window.PORTAL_CONFIG = {
  SCHOOL_NAME: "مدرسة ضرار بن الخطاب للبنين (5-7)",
  FIREBASE: firebaseConfig,
  API_URL: "" // (للنسخة القديمة فقط: رابط Google Apps Script) — اتركه فارغًا
};
