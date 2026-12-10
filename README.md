# إلياس برياني — تعليق صوتي وتنشيط فعاليات

موقع بطاقة رقمية عربي بسيط: نبذة، خدمات، أرقام التواصل، ورابط فيسبوك.

**النسخة المنشورة:** https://djabercoder-creator.github.io/ilyas-berrian/

## الملفات

```
index.html              بنية الصفحة
assets/css/styles.css   التصميم
assets/js/config.js     ← كل المحتوى القابل للتعديل
assets/js/app.js        التشغيل
assets/img/favicon.svg  أيقونة الموقع
```

## التعديل

كل المحتوى في `assets/js/config.js`:

- **الاسم والوصف:** `brand`.
- **الهاتف:** `contact.phone` و`contact.phoneDisplay`.
- **فيسبوك:** `socials`.
- **الخدمات:** `services` (أيقونة + عنوان + وصف).
- **الأرقام المختصرة:** `highlights`.
- **النصوص:** `labels`.

## النشر

الموقع منشور عبر **GitHub Pages** من المستودع:
https://github.com/djabercoder-creator/ilyas-berrian

كل `git push` إلى `main` يعيد النشر تلقائيًا. الإعدادات: `Settings → Pages → Deploy from a branch → main / (root)`.

لتشغيل نسخة محلية:

```bash
npx serve .
```
