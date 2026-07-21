# معهد الفنون - موقع متوافق مع معايير الوصول
# Art Institute - Accessible Website

موقع تعليمي للفنون مبني بمعايير WCAG 2.2 Level AA كاملة، يدعم اللغتين العربية والإنجليزية.

---

## 📂 هيكل الملفات

```
art-institute-website/
├── index.html         الصفحة الرئيسية
├── courses.html       صفحة الدورات
├── gallery.html       صفحة المعرض
├── register.html      صفحة التسجيل
├── about.html         صفحة عن المعهد
├── sitemap.html       خريطة الموقع
├── css/
│   └── styles.css     جميع التنسيقات
├── js/
│   └── main.js        منطق الوصول والتفاعل
└── assets/            مجلد للوسائط (فيديو، صوت)
```

---

### دعم العمى (Blindness):
- ✓ HTML5 semantic elements (header, nav, main, section, article, footer)
- ✓ ARIA live regions على رسائل النموذج
- ✓ heading hierarchy منتظم (H1 → H2 → H3)
- ✓ `lang="ar/en"` على عنصر `<html>` ويتغير ديناميكياً
- ✓ Form labels مربوطة بـ `for/id`
- ✓ alt text وصفي على الصور المعلوماتية
- ✓ `alt=""` و `aria-hidden="true"` للصور الزخرفية
- ✓ Skip to Main Content link
- ✓ ترتيب focus منطقي

### دعم ضعف البصر وعمى الألوان:
- ✓ خط 16px أساسي مع line-height 1.6 و letter-spacing 0.02em
- ✓ ثلاثة themes: Light / Dark / High Contrast
- ✓ نسبة تباين ≥ 4.5:1 للنص العادي و 3:1 للنص الكبير
- ✓ Scalable text (يدعم zoom حتى 400%)
- ✓ ثلاثة أحجام خط (A / A+ / A++)
- ✓ لا اعتماد على اللون وحده (الحقول المطلوبة بنجمة + بوردر + نص)

### دعم الإعاقات الحركية:
- ✓ Focus indicator واضح (3px outline بلون برتقالي عالي التباين)
- ✓ كل العناصر تفاعلية ≥ 44×44 px
- ✓ Tab order منطقي حسب DOM
- ✓ لا keyboard trap (Escape يغلق الـ modals)
- ✓ Focus trap داخل modals يعمل بشكل صحيح
- ✓ Skip to Main Content link
- ✓ Undo step قبل إرسال الفورم (modal تأكيد)
- ✓ Timeout warning مع زر تمديد
- ✓ `autocomplete` على كل الحقول الشخصية

### دعم الصم وضعاف السمع:
- ✓ `<track kind="captions">` على الفيديو (عربي + إنجليزي)
- ✓ Transcript كامل في `<details>` تحت كل وسيط
- ✓ Speaker spans في الـ transcripts ([Narrator]:، [Host]:، ...)
- ✓ Visual alternatives للتنبيهات الصوتية

### دعم الإعاقات الإدراكية:
- ✓ لغة بسيطة وواضحة
- ✓ `<abbr>` للمصطلحات التقنية مع توضيح
- ✓ Reading time عند بداية الصفحات
- ✓ Navigation ثابت في كل الصفحات
- ✓ Breadcrumbs في كل صفحة داخلية
- ✓ TL;DR في الصفحات الرئيسية
- ✓ Sitemap page
- ✓ Inline validation مع رسائل واضحة
- ✓ Fieldsets مع legends لتجميع الحقول

### دعم الصحة النفسية:
- ✓ لا dark patterns
- ✓ `prefers-reduced-motion` يحترم تفضيلات النظام
- ✓ زر "Reduce Motion" يدوي
- ✓ ألوان هادئة، لا فلاش، لا حركة سريعة
- ✓ تنبيهات timeout مهذبة وتحت تحكم المستخدم

---


## 📜 معايير WCAG 2.2 المُغطاة

| Criterion | Name | Level | Status |
|-----------|------|-------|--------|
| 1.1.1 | Non-text Content | A | ✓ |
| 1.2.2 | Captions (Prerecorded) | A | ✓ |
| 1.2.3 | Audio Description / Media Alternative | A | ✓ |
| 1.3.1 | Info and Relationships | A | ✓ |
| 1.3.4 | Orientation | AA | ✓ |
| 1.3.5 | Identify Input Purpose | AA | ✓ |
| 1.4.1 | Use of Color | A | ✓ |
| 1.4.3 | Contrast (Minimum) | AA | ✓ |
| 1.4.4 | Resize Text | AA | ✓ |
| 1.4.10 | Reflow | AA | ✓ |
| 1.4.11 | Non-text Contrast | AA | ✓ |
| 1.4.12 | Text Spacing | AA | ✓ |
| 2.1.1 | Keyboard | A | ✓ |
| 2.1.2 | No Keyboard Trap | A | ✓ |
| 2.4.1 | Bypass Blocks | A | ✓ |
| 2.4.3 | Focus Order | A | ✓ |
| 2.4.7 | Focus Visible | AA | ✓ |
| 2.4.11 | Focus Not Obscured (Min) | AA | ✓ |
| 2.5.3 | Label in Name | A | ✓ |
| 2.5.8 | Target Size (Min) | AA | ✓ |
| 3.1.1 | Language of Page | A | ✓ |
| 3.2.3 | Consistent Navigation | AA | ✓ |
| 3.3.1 | Error Identification | A | ✓ |
| 3.3.2 | Labels or Instructions | A | ✓ |
