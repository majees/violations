# بوابة المخالفات — مدرسة ضرار بن الخطاب للبنين (5-7)

بوابة لتسجيل المخالفات السلوكية للطلاب ومتابعتها، تعمل على الحاسوب والجوال، وتحفظ بياناتها سحابيًا في Firebase Realtime Database (مزامنة لحظية).

## الملفات
| الملف | الوظيفة |
|---|---|
| `index.html` | الصفحة الرئيسية للبوابة |
| `config.js` | **الملف الوحيد الذي تعدّله**: الصق فيه كتلة firebaseConfig |
| `app.js` و `portal-core.js` و `styles.css` | برمجة البوابة وتصميمها |
| `template.xlsx` | نموذج Excel لاستيراد المعلمين والطلاب والمخالفات |
| `vendor/` | مكتبات Firebase وقراءة ملفات Excel |

## التشغيل
1. أنشئ مشروع Firebase وفعّل Anonymous في Authentication.
2. أنشئ Realtime Database والصق قواعد الأمان من `database.rules.json`.
3. سجّل تطبيق ويب وانسخ firebaseConfig إلى `config.js`.
4. ارفع الملفات إلى GitHub Pages.

التفاصيل الكاملة في دليل النقل إلى Firebase.
