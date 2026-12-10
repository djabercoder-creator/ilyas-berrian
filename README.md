# إلياس بريان — تعليق صوتي وتنشيط فعاليات

موقع بطاقة رقمية عربي بسيط: نبذة، خدمات، أعمال (فيديو)، أرقام التواصل، ورابط فيسبوك.

**النسخة المنشورة:** https://djabercoder-creator.github.io/ilyas-berrian/

## الملفات

```
index.html              بنية الصفحة
assets/css/styles.css   التصميم
assets/js/config.js     ← كل المحتوى القابل للتعديل
assets/js/app.js        التشغيل
assets/img/favicon.svg  أيقونة الموقع
assets/img/profile.jpg  الصورة الشخصية
assets/img/video-1.mp4          مقطع فيديو
assets/img/video-1-poster.jpg   صورة غلاف الفيديو
assets/img/video-2.mp4          مقطع فيديو عمودي
assets/img/video-2-poster.jpg   صورة غلاف الفيديو العمودي
```

## التعديل

كل المحتوى في `assets/js/config.js`:

- **الاسم والوصف:** `brand`.
- **الهاتف:** `contact.phone` و`contact.phoneDisplay`.
- **فيسبوك:** `socials`.
- **الخدمات:** `services` (أيقونة + عنوان + وصف).
- **الأعمال/الفيديوهات:** `works` (ملف الفيديو + صورة الغلاف + العنوان والوصف). أضف عنصرًا جديدًا لكل مقطع، واستخدم `portrait: true` للمقاطع العمودية.
- **الأرقام المختصرة:** `highlights`.
- **النصوص:** `labels`.

> عند تعديل `styles.css` أو `app.js`، غيّر رقم النسخة في نهاية الروابط داخل `index.html` (`?v=...`) لضمان تحديث المتصفحات فورًا.

## النشر

الموقع منشور عبر **GitHub Pages** من المستودع:
https://github.com/djabercoder-creator/ilyas-berrian

كل `git push` إلى `main` يعيد النشر تلقائيًا. الإعدادات: `Settings → Pages → Deploy from a branch → main / (root)`.

لتشغيل نسخة محلية:

```bash
npx serve .
```
