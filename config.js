/* =====================================================================
 *  إعدادات البوابة — هذا هو الملف الوحيد الذي تعدّله
 *
 *  احذف الكتلة التي تبدأ بـ  const firebaseConfig = {  وتنتهي بـ  };
 *  والصق مكانها الكتلة نفسها كما نسختها من Firebase.
 *  تأكد أن فيها سطر databaseURL.
 * ===================================================================== */

// ⬇⬇⬇ الصق كود firebaseConfig هنا ⬇⬇⬇
const firebaseConfig = {
  apiKey: "AIzaSyAczpzLaEWsLdj__oAIayOuDt4gEDPcqZk",
  authDomain: "dirar-violations.firebaseapp.com",
  databaseURL: "https://dirar-violations-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "dirar-violations",
  storageBucket: "dirar-violations.firebasestorage.app",
  messagingSenderId: "573481381786",
  appId: "1:573481381786:web:e9b4a746052c0c92f19423"
};
// ⬆⬆⬆ نهاية اللصق ⬆⬆⬆

window.PORTAL_CONFIG = {
  SCHOOL_NAME: "مدرسة ضرار بن الخطاب للبنين (5-7)",
  FIREBASE: firebaseConfig,
  API_URL: "" // (للنسخة القديمة فقط: رابط Google Apps Script) — اتركه فارغًا
};
