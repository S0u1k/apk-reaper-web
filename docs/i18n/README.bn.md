<div align="center">

# ⬢ APK REAPER Web

**জিরো-স্টোরেজ, ব্রাউজার-ভিত্তিক Android APK স্ট্যাটিক অ্যানালাইজার — BYOK এনক্রিপ্টেড কি ভল্ট ও হার্ডেনড স্ট্যাটলেস API প্রক্সিসহ।**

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

### 🌐 ভাষা নির্বাচন করুন

[🇬🇧 English](../../README.md) · **🇧🇩 বাংলা** · [🇮🇳 हिन्दी](README.hi.md) · [🇧🇷 Português](README.pt.md) · [🇪🇸 Español](README.es.md) · [🇫🇷 Français](README.fr.md) · [🇩🇪 Deutsch](README.de.md) · [🇸🇦 العربية](README.ar.md) · [🇷🇺 Русский](README.ru.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇨🇳 简体中文](README.zh-CN.md)

</div>

---

> ⚠️ **সতর্কীকরণ: এটি শুধুমাত্র হিউরিস্টিক স্ট্যাটিক অ্যানালাইসিস — কোনো অ্যান্টিভাইরাস নয়। ভারীভাবে লুকানো ম্যালওয়্যার এটি মিস করতে পারে অথবা নিরাপদ অ্যাপকেও ফ্ল্যাগ করতে পারে। সবসময় বিশ্বস্ত সোর্স থেকে APK নিন।**

## 🎬 নতুনদের জন্য বাংলা ভিডিও টিউটোরিয়াল

প্রথমবার ব্যবহার করছেন? কীভাবে ফ্রি API কি নেবেন, ব্রাউজার ভল্টে নিরাপদে রাখবেন, APK স্ক্যান করবেন এবং রিপোর্ট পড়বেন ও এক্সপোর্ট করবেন তা এই বাংলা ভয়েসওভার ভিডিওতে দেখে নিন।

<div align="center">

[![বাংলা ভিডিও টিউটোরিয়াল দেখতে ক্লিক করুন (ভয়েসওভারসহ)](../../docs/videos/posters/tutorial-bn.jpg)](../../docs/videos/tutorial-bn.mp4)

**[▶️ বাংলা ভিডিও টিউটোরিয়াল দেখতে ক্লিক করুন (ভয়েসওভারসহ)](../../docs/videos/tutorial-bn.mp4)** · **[⬇️ সরাসরি MP4 ভিডিও লিংক](https://github.com/S0u1k/apk-reaper-web/raw/main/docs/videos/tutorial-bn.mp4)**

</div>

---

## লাইভ ডেমো

কোনো অ্যাকাউন্ট বা ইনস্টল ছাড়াই সরাসরি ডেস্কটপ বা অ্যান্ড্রয়েড ব্রাউজারে খুলুন:

👉 **[https://apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app)**

---

## নতুনদের জন্য ধাপে ধাপে গাইড (ব্যবহার ও ফ্রি API কি)

কোনো API কি ছাড়াই সম্পূর্ণ অফলাইনে APK স্ক্যান করা যায়। অনলাইন চেক (VirusTotal, MalwareBazaar, Gemini AI) সম্পূর্ণ ঐচ্ছিক — প্রত্যেক ইউজার শুধু নিজের ব্রাউজারে নিজের ফ্রি কি ব্যবহার করবেন।

**ধাপ ১ — ওয়েবসাইট খুলুন:** [apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app) ভিজিট করুন। কোনো লগইন লাগবে না।

**ধাপ ২ — ফ্রি API কি নিন (ঐচ্ছিক):** ডানদিকের কালো **API Key Vault** কার্ডে প্রতিটি সার্ভিসের পাশে **Get key ↗** ক্লিক করুন:
  - **VirusTotal** ([virustotal.com/gui/my-apikey](https://www.virustotal.com/gui/my-apikey)) — ফ্রি সাইন-ইন করে API key কপি করুন (শুধু SHA-256 হ্যাশ পাঠানো হয়)।
  - **MalwareBazaar** ([auth.abuse.ch](https://auth.abuse.ch/)) — ফ্রি অ্যাকাউন্ট খুলে Auth-Key তৈরি করুন (শুধু SHA-256 হ্যাশ পাঠানো হয়)।
  - **Gemini AI** ([aistudio.google.com/apikey](https://aistudio.google.com/apikey)) — **Create API key** ক্লিক করে কি নিন (শুধু সংক্ষিপ্ত ফলাফল পাঠানো হয়)।

**ধাপ ৩ — স্টোরেজ মোড বেছে নিন:**
  - **Session Only (ডিফল্ট):** শেয়ার করা কম্পিউটারের জন্য সেরা — ট্যাব বন্ধ করলেই কি মুছে যাবে।
  - **Encrypted Vault:** কমপক্ষে ৮ অক্ষরের পাসফ্রেজ দিয়ে **Encrypt & Save** চাপলে PBKDF2-SHA256 + AES-GCM-256 দিয়ে আপনার ব্রাউজারের `localStorage`-এ এনক্রিপ্ট হয়ে সেভ থাকবে।

**ধাপ ৪ — কি পেস্ট ও অন করুন:** ইনপুট বক্সে কি পেস্ট করে পাশে থাকা সুইচটি **ON** করুন। **Show / Hide** দিয়ে দেখে নিতে পারেন, আর **Wipe Keys** ক্লিক করলে সব কি এক ক্লিকেই মুছে যাবে।

**ধাপ ৫ — APK স্ক্যান করুন:** বামদিকের কার্ডে `.apk` ফাইল ড্রপ বা সিলেক্ট করুন (২৫০ MB পর্যন্ত), **Advanced Options** থেকে AI ভাষা (`Bengali`, `Hinglish`, `Hindi`, বা `English`) বাছাই করুন এবং **Initiate Scan ↗** ক্লিক করুন। আগে ডেমো দেখতে চাইলে **Sample Report** চাপুন!

**ধাপ ৬ — রিপোর্ট দেখুন ও এক্সপোর্ট করুন:** `0–100` রেডিয়াল স্কোর গেজ, ফিল্টার (`High` / `Med` / `Low`), হ্যাশ কপি বাটন ব্যবহার করুন এবং নিরাপদ **HTML**, **JSON**, বা **TXT** রিপোর্ট ডাউনলোড করুন।

---

## স্ক্রিনশট

### ডেস্কটপ হিরো (1280×800)

![ডেস্কটপ হিরো (1280×800)](../../docs/screenshots/desktop.png)

### স্ক্যানার ওয়ার্কবেঞ্চ ও API Key Vault (1280×800)

![স্ক্যানার ওয়ার্কবেঞ্চ ও API Key Vault (1280×800)](../../docs/screenshots/workbench.png)

### ফিচার গ্রিড (1280×800)

![ফিচার গ্রিড (1280×800)](../../docs/screenshots/capabilities.png)

### স্যাম্পল রিপোর্ট ভিউ (1280×800)

![স্যাম্পল রিপোর্ট ভিউ (1280×800)](../../docs/screenshots/report-sample.png)

### অ্যান্ড্রয়েড মোবাইল (412×915)

<table>
  <tr>
    <td align="center"><strong>হিরো ও APK শিল্ড</strong></td>
    <td align="center"><strong>ডার্ক API Key Vault</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="../../docs/screenshots/android-top.png" alt="হিরো ও APK শিল্ড" width="320"></td>
    <td align="center"><img src="../../docs/screenshots/android-keys.png" alt="ডার্ক API Key Vault" width="320"></td>
  </tr>
</table>

---

## টেকনোলজি স্ট্যাক

| স্তর | ব্যবহৃত টেকনোলজি | কাজ |
| :--- | :--- | :--- |
| ফ্রন্টএন্ড UI | Semantic HTML5, Vanilla CSS3, JavaScript (ES Modules) | ফ্রেমওয়ার্ক ছাড়াই Positivus-স্টাইল দ্রুত ডেস্কটপ ও অ্যান্ড্রয়েড UI |
| APK ইঞ্জিন | Native `DecompressionStream`, কাস্টম AXML পার্সার, স্ট্রিমিং MD5, Web Crypto API | ফাইল আপলোড ছাড়াই ব্রাউজারে ২৫০ MB পর্যন্ত স্ক্যান |
| কি ভল্ট (BYOK) | `sessionStorage` + PBKDF2-SHA256 (310k iter) ও AES-GCM-256 | প্রতিটি ইউজারের API কি সম্পূর্ণ আলাদা ও নিরাপদ রাখা |
| API প্রক্সি | Vercel Serverless Functions (Node.js 20+, native `fetch`) | VirusTotal, MalwareBazaar ও Gemini AI-এর জন্য স্ট্যাটলেস রিলে |
| সিকিউরিটি হেডার | Strict CSP (`script-src 'self'`), HSTS, COOP/CORP, `X-Frame-Options: DENY` | XSS, CSRF, SSRF ও ক্লিকজ্যাকিং থেকে সুরক্ষা |
| টেস্টিং ও হোস্টিং | `node --test` (`assert/strict`) · Vercel Edge (`vercel.json`) | অটোমেটেড সিকিউরিটি টেস্ট ও জিরো রানটাইম ডিপেন্ডেন্সি |

---

## মূল বৈশিষ্ট্যসমূহ

- **১০০% ক্লায়েন্ট-সাইড স্ক্যান:** `SHA-256`, `SHA-1`, `MD5` হ্যাশ, ZIP এক্সট্র্যাক্ট, `AndroidManifest.xml` পার্স, বিপজ্জনক পারমিশন কম্বো, DEX সিগন্যাল, সিক্রেট মাস্কিং ও লুকানো `DEX`/`ZIP`/`ELF` শনাক্তকরণ।
- **৪.৫ MB আপলোড সীমা নেই:** সরাসরি ব্রাউজারে **২৫০ MB** পর্যন্ত APK স্ক্যান করুন।
- **সাইন-ইন লাগে না:** একজন ইউজার কখনোই অন্য ইউজারের ফাইল বা API কি দেখতে পাবে না।
- **ঐচ্ছিক BYOK চেক:** VirusTotal, MalwareBazaar (শুধু হ্যাশ) ও Gemini AI (বাংলা/হিন্দি/Hinglish/English ব্যাখ্যা)।
- **নিরাপদ রিপোর্ট এক্সপোর্ট:** CSP-হার্ডেনড **HTML**, **JSON**, ও **TXT** ফরম্যাট।

---

<a id="security--privacy"></a>
## নিরাপত্তা ও গোপনীয়তা

- **জিরো সার্ভার স্টোরেজ:** কোনো ডাটাবেস, কুকি, অ্যানালিটিক্স বা লগ নেই।
- **জিরো `innerHTML` / ইনলাইন স্ক্রিপ্ট:** সব আউটপুট `textContent` দিয়ে রেন্ডার হয় ও APK URL ক্লিকযোগ্য নয়।
- **হার্ডেনড প্রক্সি (`/api/vt`, `/api/mb`, `/api/ai`):** শুধু POST JSON, CSRF/Origin ব্লক, ফিক্সড HTTPS হোস্ট (SSRF-প্রুফ), CR/LF ফিল্টার, রেট লিমিট ও টাইমআউট।
- **ZIP-Bomb ও `__proto__` সুরক্ষা:** স্ট্রিমিং বাইট ক্যাপ ও প্রোটোটাইপ পলিউশন গার্ড।
- **বিস্তারিত:** [SECURITY.md](../../SECURITY.md) দেখুন।

---

<a id="key-isolation-byok"></a>
## কি আইসোলেশন (BYOK)

| স্টোরেজ মোড | কি কোথায় থাকে | কার জন্য সেরা |
| :--- | :--- | :--- |
| **Session Only** *(ডিফল্ট)* | ব্রাউজার ট্যাবের `sessionStorage` | শেয়ার্ড কম্পিউটার — ট্যাব বন্ধ করলেই মুছে যায় |
| **Encrypted Vault** *(ঐচ্ছিক)* | `localStorage`-এ AES-GCM-256 এনক্রিপ্টেড | নিজের ডিভাইস — ৮+ অক্ষরের পাসফ্রেজ ছাড়া খোলা যায় না |

---

## লোকাল টেস্টিং ও Vercel ডেপ্লয়মেন্ট

**Node.js 20+** প্রয়োজন। লোকালে `npm run check && npm test` চালান। Vercel-এ ডেপ্লয় করতে [vercel.com/new](https://vercel.com/new)-এ রিপোটি ইমপোর্ট করুন — **কোনো Environment Variable লাগবে না**।

---

## ফ্রন্টএন্ড রোলব্যাক ট্যাগ

আগের ডিজাইনগুলো GitHub ট্যাগে সংরক্ষিত আছে: `v3-frontend-backup` (Smoked-Obsidian Glass), `v2-frontend-backup` (Minimal Obsidian), ও `v1-frontend-backup` (Original Cyber Dashboard)।
