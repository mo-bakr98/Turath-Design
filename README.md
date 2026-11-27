# Turath Design | تراث ديزاين

موقع عربي لشركة تصميم داخلي وتشطيبات وديكور، منشور كواجهة ثابتة ويمكن تشغيل وظائف الإدارة عبر Cloudflare Pages Functions.

## ملفات المشروع
- `index.html`: الموقع العام ومعرض الأعمال.
- `login.html`: تسجيل دخول المدير.
- `admin.html`: إدارة المشاريع (إضافة وحذف).
- `settings.html`: إعدادات أولية للهوية؛ حفظ الشعار فيها محلي بالمتصفح حاليًا.
- `logo.svg`: شعار تراث ديزاين.
- `functions/`: واجهات Cloudflare الآمنة لتسجيل الدخول وإدارة المشاريع وعرض الصور.
- `migrations/0001_initial.sql`: إنشاء جدول المشاريع في D1.

## مهم قبل الإطلاق
الموقع الثابت وحده لا يوفر تسجيل دخول آمنًا أو قاعدة بيانات مشتركة. وظائف الإدارة الموجودة في `functions/` تحتاج إعداد Cloudflare التالي قبل أن تعمل. لا تضع كلمات مرور أو مفاتيح سرية داخل ملفات HTML أو GitHub.

## إعداد Cloudflare Pages
1. أنشئ مشروع Pages واربطه بمستودع `mo-bakr98/Turath-Design` وفرع `main`.
2. اجعل Build command فارغًا، وBuild output directory هو `.`.
3. من Storage & databases أنشئ قاعدة D1 باسم `turath-design`، ثم أضف Binding باسم `DB` إلى Pages Functions.
4. افتح D1 Console ونفّذ محتويات الملف `migrations/0001_initial.sql`.
5. أنشئ R2 bucket باسم `turath-design-media`، وأضف binding باسم `MEDIA` إلى Pages Functions.
6. من Settings > Variables and Secrets أضف الأسرار التالية:
   - `ADMIN_EMAIL`: بريد المدير الذي ستستخدمه في صفحة الدخول.
   - `ADMIN_PASSWORD`: كلمة مرور قوية وفريدة.
   - `SESSION_SECRET`: قيمة عشوائية طويلة (32 حرفًا أو أكثر).
7. أعد نشر المشروع بعد حفظ الإعدادات.

## ملاحظات التشغيل
- صفحة الدخول تستخدم `ADMIN_EMAIL` و`ADMIN_PASSWORD` من أسرار Cloudflare، ولا توجد كلمة مرور افتراضية داخل الكود.
- جلسة المدير موقعة ومخزنة في Cookie من نوع HttpOnly.
- الصور المرفوعة تحفظ في R2، وبيانات المشاريع في D1.
- الحد الأقصى للصورة في واجهة الإدارة 8MB.
- عند تغيير إعدادات Pages أو bindings، أعد النشر.
- اختبر تسجيل الدخول والإضافة والحذف وظهور المشاريع في نافذة خاصة قبل تسليم الموقع.

## النشر المؤقت على GitHub Pages
يمكن نشر الصفحة التعريفية فقط من Settings > Pages > Deploy from a branch > main > /(root). واجهات `functions/` لا تعمل على GitHub Pages؛ لذلك تسجيل الدخول السحابي والإدارة والرفع لا تعمل هناك. استخدم Cloudflare Pages لتشغيل الموقع كاملًا.
