<div align="center">

# ⬢ APK REAPER Web

**محلل ثابت لملفات Android APK داخل المتصفح بدون تخزين على الخادم، مع خزنة مفاتيح BYOK مشفرة ووكلاء API آمنين.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-apk--reaper--web.vercel.app-B9FF66?style=for-the-badge&logo=vercel&logoColor=191A23)](https://apk-reaper-web.vercel.app)
[![Zero Storage](https://img.shields.io/badge/Privacy-Zero_Server_Storage-191A23?style=for-the-badge)](#security--privacy)
[![No Sign-In](https://img.shields.io/badge/Auth-No_Sign--In_Needed-191A23?style=for-the-badge)](#key-isolation-byok)

<br>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A520-339933?style=flat-square&logo=node.js&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-Serverless_Functions-000000?style=flat-square&logo=vercel&logoColor=white)
![Web Crypto API](https://img.shields.io/badge/Web_Crypto-PBKDF2_%2B_AES--GCM--256-0f766e?style=flat-square&logo=letsencrypt&logoColor=white)
![CSP Hardened](https://img.shields.io/badge/Security-Strict_CSP-dc2626?style=flat-square)
![Zero Dependencies](https://img.shields.io/badge/Runtime_Deps-0-2563eb?style=flat-square)
![VirusTotal](https://img.shields.io/badge/VirusTotal-API_v3-394EFF?style=flat-square&logo=virustotal&logoColor=white)
![MalwareBazaar](https://img.shields.io/badge/MalwareBazaar-abuse.ch-1f2937?style=flat-square)
![Gemini AI](https://img.shields.io/badge/Gemini_AI-Analysis-4285F4?style=flat-square&logo=googlegemini&logoColor=white)

<br>

### 🌐 اللغات

[🇬🇧 English](../../README.md) · [🇧🇩 বাংলা](README.bn.md) · [🇮🇳 हिन्दी](README.hi.md) · [🇧🇷 Português](README.pt.md) · [🇪🇸 Español](README.es.md) · [🇫🇷 Français](README.fr.md) · [🇩🇪 Deutsch](README.de.md) · **🇸🇦 العربية** · [🇷🇺 Русский](README.ru.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇨🇳 简体中文](README.zh-CN.md)

</div>

---

> ⚠️ **تنبيه: تحليل استدلالي ثابت فقط — ليس برنامج مكافحة فيروسات. تحقق دائماً من مصدر التطبيقات.**

## 🎬 فيديو تعليمي للمبتدئين

هل هذه زيارتك الأولى؟ شاهد هذا الفيديو باللغة العربية لشرح الحصول على مفاتيح API مجانية، حفظها في الخزنة المشفرة، فحص APK وتصدير التقرير.

<div align="center">

[![انقر لمشاهدة الشرح بالفيديو باللغة العربية (مع التعليق الصوتي)](../../docs/videos/previews/tutorial-ar.gif)](../../docs/videos/tutorial-ar.mp4)

**[🔊 انقر لمشاهدة الشرح بالفيديو باللغة العربية (مع التعليق الصوتي)](../../docs/videos/tutorial-ar.mp4)** · **[⬇️ رابط MP4 المباشر](https://github.com/S0u1k/apk-reaper-web/raw/main/docs/videos/tutorial-ar.mp4)**

</div>

---

## تجربة مباشرة

افتح الموقع مباشرة في متصفح الحاسوب أو أندرويد (بدون حساب أو تثبيت):

👉 **[https://apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app)**

---

## دليل خطوة بخطوة للمبتدئين (الاستخدام ومفاتيح API المجانية)

يعمل الفحص المحلي بالكامل بدون إنترنت أو مفاتيح API. الفحوصات عبر الإنترنت اختيارية وكل مستخدم يضع مفاتيحه داخل متصفحه فقط.

**الخطوة 1 — افتح الموقع:** ادخل إلى [apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app) بدون تسجيل دخول.

**الخطوة 2 — مفاتيح مجانية (اختياري):** داخل بطاقة **API Key Vault** اضغط **Get key ↗**:
  - **VirusTotal** ([virustotal.com/gui/my-apikey](https://www.virustotal.com/gui/my-apikey)) — يُرسل هاش SHA-256 فقط.
  - **MalwareBazaar** ([auth.abuse.ch](https://auth.abuse.ch/)) — يُرسل هاش SHA-256 فقط.
  - **Gemini AI** ([aistudio.google.com/apikey](https://aistudio.google.com/apikey)) — يُرسل ملخص منقح فقط.

**الخطوة 3 — اختر وضع التخزين:** **Session Only** (تُمسح عند إغلاق الصفحة) أو **Encrypted Vault** (تشفير PBKDF2-SHA256 + AES-GCM-256 في `localStorage`).

**الخطوة 4 — الصق وفعّل:** الصق كل مفتاح، فعّل المفتاح الجانبي، واستخدم **Wipe Keys** للمسح الفوري.

**الخطوة 5 — افحص APK:** اسحب ملف `.apk` (حتى 250 MB) واضغط **Initiate Scan ↗** (أو **Sample Report**).

**الخطوة 6 — اقرأ وصدّر:** راجع المؤشر `0–100` وحمّل التقرير بصيغة **HTML** محمية أو **JSON** أو **TXT**.

---

## لقطات الشاشة

### واجهة الحاسوب (1280×800)

![واجهة الحاسوب (1280×800)](../../docs/screenshots/desktop.png)

### أداة الفحص وخزنة API (1280×800)

![أداة الفحص وخزنة API (1280×800)](../../docs/screenshots/workbench.png)

### القدرات (1280×800)

![القدرات (1280×800)](../../docs/screenshots/capabilities.png)

### تقرير تجريبي (1280×800)

![تقرير تجريبي (1280×800)](../../docs/screenshots/report-sample.png)

### هاتف أندرويد (412×915)

<table>
  <tr>
    <td align="center"><strong>الرئيسية ودرع APK</strong></td>
    <td align="center"><strong>خزنة المفاتيح الداكنة</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="../../docs/screenshots/android-top.png" alt="الرئيسية ودرع APK" width="320"></td>
    <td align="center"><img src="../../docs/screenshots/android-keys.png" alt="خزنة المفاتيح الداكنة" width="320"></td>
  </tr>
</table>

---

## التقنيات المستخدمة

| الطبقة | التقنية | الوظيفة |
| :--- | :--- | :--- |
| الواجهة الأمامية | HTML5, Vanilla CSS3, JavaScript (ES Modules) | واجهة Positivus متجاوبة بدون أطر عمل |
| محرك التحليل | `DecompressionStream`, AXML, MD5, Web Crypto API | تحليل محلي حتى 250 MB بدون رفع |
| خزنة BYOK | `sessionStorage` + PBKDF2-SHA256 و AES-GCM-256 | عزل كامل لمفاتيح كل مستخدم |
| وكلاء API | Vercel Serverless Functions (Node.js 20+) | تمرير بدون تخزين لـ VirusTotal و MalwareBazaar و Gemini AI |
| الحماية | CSP صارم، HSTS، COOP/CORP، `X-Frame-Options: DENY` | حماية ضد XSS و CSRF و SSRF |
| الاختبار والاستضافة | `node --test` · Vercel Edge (`vercel.json`) | اختبارات آلية وصفر تبعيات تشغيل |

---

## المميزات

- **تحليل محلي 100%:** حساب `SHA-256`/`SHA-1`/`MD5`، قراءة المانيفست الثنائي، كشف الأنماط الخطيرة، إخفاء الأسرار واكتشاف الحزم المخفية.
- **بدون حد 4.5 MB:** افحص حتى **250 MB** في المتصفح.
- **بدون تسجيل دخول:** خصوصية وعزل كامل بين المستخدمين.
- **فحص BYOK اختياري:** VirusTotal و MalwareBazaar و Gemini AI.
- **تصدير آمن:** تقارير **HTML** و **JSON** و **TXT**.

---

<a id="security--privacy"></a>
## الأمان والخصوصية

- **صفر تخزين على الخادم:** بدون قاعدة بيانات أو كوكيز أو سجلات.
- **صفر `innerHTML`:** عرض آمن عبر `textContent` وروابط غير قابلة للنقر.
- **وكلاء محميون (`/api/vt`, `/api/mb`, `/api/ai`):** POST JSON فقط مع حماية CSRF و SSRF وتحديد المعدل.
- **حماية المحلل:** حدود ضد ZIP-bomb وحماية `__proto__`.
- **التفاصيل:** راجع [SECURITY.md](../../SECURITY.md).

---

<a id="key-isolation-byok"></a>
## عزل المفاتيح (BYOK)

| الوضع | مكان الحفظ | الأنسب لـ |
| :--- | :--- | :--- |
| **Session Only** *(افتراضي)* | `sessionStorage` في التبويب | الأجهزة المشتركة — تُمسح عند الإغلاق |
| **Encrypted Vault** *(اختياري)* | AES-GCM-256 في `localStorage` | الأجهزة الشخصية — بكلمة مرور 8+ أحرف |

---

## الاختبار المحلي والنشر على Vercel

يتطلب **Node.js 20+**. شغّل `npm run check && npm test`. للنشر على Vercel استورد المستودع عبر [vercel.com/new](https://vercel.com/new) — **بدون أي متغيرات بيئة**.

---

## وسوم الرجوع للتصاميم السابقة

التصاميم السابقة محفوظة في GitHub: `v3-frontend-backup` و `v2-frontend-backup` و `v1-frontend-backup`.
