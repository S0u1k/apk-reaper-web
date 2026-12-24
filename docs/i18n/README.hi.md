<div align="center">

# ⬢ APK REAPER Web

**ज़िरो-स्टोरेज, ब्राउज़र-आधारित Android APK स्टैटिक एनालाइज़र — BYOK एन्क्रिप्टेड की वॉल्ट और सुरक्षित स्टेटलेस API प्रॉक्सी के साथ।**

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

### 🌐 भाषा चुनें

[🇬🇧 English](../../README.md) · [🇧🇩 বাংলা](README.bn.md) · **🇮🇳 हिन्दी** · [🇧🇷 Português](README.pt.md) · [🇪🇸 Español](README.es.md) · [🇫🇷 Français](README.fr.md) · [🇩🇪 Deutsch](README.de.md) · [🇸🇦 العربية](README.ar.md) · [🇷🇺 Русский](README.ru.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇨🇳 简体中文](README.zh-CN.md)

</div>

---

> ⚠️ **अस्वीकरण: यह केवल ह्यूरिस्टिक स्टैटिक विश्लेषण है — एंटीवायरस नहीं। यह छिपे हुए मैलवेयर को छोड़ सकता है या सुरक्षित ऐप को फ़्लैग कर सकता है। हमेशा भरोसेमंद स्रोत से ही APK लें।**

## 🎬 शुरुआती लोगों के लिए हिन्दी वीडियो ट्यूटोरियल

पहली बार उपयोग कर रहे हैं? मुफ़्त API की कैसे लें, ब्राउज़र वॉल्ट में सुरक्षित कैसे रखें, APK स्कैन कैसे करें और रिपोर्ट कैसे पढ़ें — यह पूरा वीडियो हिन्दी आवाज़ में देखें।

<div align="center">

[![हिन्दी वीडियो ट्यूटोरियल देखने के लिए क्लिक करें (आवाज़ सहित)](../../docs/videos/previews/tutorial-hi.gif)](../../docs/videos/tutorial-hi.mp4)

**[🔊 हिन्दी वीडियो ट्यूटोरियल देखने के लिए क्लिक करें (आवाज़ सहित)](../../docs/videos/tutorial-hi.mp4)** · **[⬇️ सीधा MP4 वीडियो लिंक](https://github.com/S0u1k/apk-reaper-web/raw/main/docs/videos/tutorial-hi.mp4)**

</div>

---

## लाइव डेमो

बिना अकाउंट या इंस्टॉलेशन के सीधे डेस्कटॉप या Android ब्राउज़र में खोलें:

👉 **[https://apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app)**

---

## आसान चरण-दर-चरण गाइड (उपयोग और मुफ़्त API की)

आप बिना किसी API की के पूरी तरह ऑफ़लाइन APK स्कैन कर सकते हैं। ऑनलाइन जांच (VirusTotal, MalwareBazaar, Gemini AI) वैकल्पिक है — हर उपयोगकर्ता अपनी की केवल अपने ब्राउज़र में रखता है।

**चरण 1 — साइट खोलें:** [apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app) पर जाएँ। कोई साइन-इन आवश्यक नहीं है।

**चरण 2 — मुफ़्त API की लें (वैकल्पिक):** **API Key Vault** कार्ड में **Get key ↗** पर क्लिक करें:
  - **VirusTotal** ([virustotal.com/gui/my-apikey](https://www.virustotal.com/gui/my-apikey)) — मुफ़्त लॉगिन कर API key कॉपी करें (सिर्फ़ SHA-256 हैश भेजा जाता है)।
  - **MalwareBazaar** ([auth.abuse.ch](https://auth.abuse.ch/)) — Auth-Key बनाएँ (सिर्फ़ SHA-256 हैश भेजा जाता है)।
  - **Gemini AI** ([aistudio.google.com/apikey](https://aistudio.google.com/apikey)) — **Create API key** पर क्लिक करें (सिर्फ़ संक्षिप्त सारांश भेजा जाता है)।

**चरण 3 — स्टोरेज मोड चुनें:**
  - **Session Only (डिफ़ॉल्ट):** साझा कंप्यूटर के लिए सबसे सुरक्षित — टैब बंद करते ही की हट जाती है।
  - **Encrypted Vault:** 8+ अक्षरों का पासफ़्रेज़ देकर **Encrypt & Save** करें; की PBKDF2-SHA256 + AES-GCM-256 से आपके ब्राउज़र में सुरक्षित रहेगी।

**चरण 4 — की पेस्ट करें और चालू करें:** की डालकर उसका स्विच **ON** करें। **Show / Hide** से जाँचें और **Wipe Keys** से एक क्लिक में सब साफ़ करें।

**चरण 5 — APK स्कैन करें:** बाएँ कार्ड में `.apk` फ़ाइल (250 MB तक) डालें, **Advanced Options** में भाषा (`Hindi`, `Hinglish`, `Bengali`, `English`) चुनें और **Initiate Scan ↗** दबाएँ। डेमो के लिए **Sample Report** देखें!

**चरण 6 — रिपोर्ट देखें और एक्सपोर्ट करें:** `0–100` गेज देखें, फ़िल्टर (`High`/`Med`/`Low`) उपयोग करें और CSP सुरक्षित **HTML**, **JSON**, या **TXT** रिपोर्ट डाउनलोड करें।

---

## स्क्रीनशॉट

### डेस्कटॉप हीरो (1280×800)

![डेस्कटॉप हीरो (1280×800)](../../docs/screenshots/desktop.png)

### स्कैनर वर्कबेंच और API Key Vault (1280×800)

![स्कैनर वर्कबेंच और API Key Vault (1280×800)](../../docs/screenshots/workbench.png)

### क्षमता ग्रिड (1280×800)

![क्षमता ग्रिड (1280×800)](../../docs/screenshots/capabilities.png)

### सैंपल रिपोर्ट व्यू (1280×800)

![सैंपल रिपोर्ट व्यू (1280×800)](../../docs/screenshots/report-sample.png)

### Android मोबाइल (412×915)

<table>
  <tr>
    <td align="center"><strong>हीरो और APK शील्ड</strong></td>
    <td align="center"><strong>डार्क API Key Vault</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="../../docs/screenshots/android-top.png" alt="हीरो और APK शील्ड" width="320"></td>
    <td align="center"><img src="../../docs/screenshots/android-keys.png" alt="डार्क API Key Vault" width="320"></td>
  </tr>
</table>

---

## टेक स्टैक

| लेयर | उपयोग की गई तकनीक | उद्देश्य |
| :--- | :--- | :--- |
| फ़्रंटएंड UI | Semantic HTML5, Vanilla CSS3, JavaScript (ES Modules) | बिना फ़्रेमवर्क के Positivus-स्टाइल डेस्कटॉप व मोबाइल UI |
| APK इंजन | Native `DecompressionStream`, AXML पार्सर, MD5, Web Crypto API | बिना अपलोड के ब्राउज़र में 250 MB तक स्कैन |
| की वॉल्ट (BYOK) | `sessionStorage` + PBKDF2-SHA256 (310k iter) व AES-GCM-256 | हर यूज़र की की का पूर्ण अलगाव |
| API प्रॉक्सी | Vercel Serverless Functions (Node.js 20+, native `fetch`) | VirusTotal, MalwareBazaar और Gemini AI के लिए स्टेटलेस रिले |
| सिक्योरिटी हेडर | Strict CSP (`script-src 'self'`), HSTS, COOP/CORP, `X-Frame-Options: DENY` | XSS, CSRF, SSRF से सुरक्षा |
| टेस्टिंग और होस्टिंग | `node --test` · Vercel Edge (`vercel.json`) | ऑटोमेटेड सुरक्षा टेस्ट और ज़ीरो रनटाइम डिपेंडेंसी |

---

## मुख्य विशेषताएँ

- **100% क्लाइंट-साइड स्कैन:** `SHA-256`, `SHA-1`, `MD5`, ZIP एक्सट्रैक्शन, `AndroidManifest.xml`, खतरनाक परमिशन कॉम्बो, DEX सिग्नल, सीक्रेट मास्किंग और छुपे `DEX`/`ZIP`/`ELF` पेलोड की जाँच।
- **4.5 MB सीमा नहीं:** सीधे ब्राउज़र में **250 MB** तक APK स्कैन करें।
- **बिना साइन-इन:** एक यूज़र दूसरे की फ़ाइल या API की कभी नहीं देख सकता।
- **वैकल्पिक BYOK जांच:** VirusTotal, MalwareBazaar (केवल हैश) और Gemini AI (हिन्दी/Hinglish/English/বাংলা)।
- **सुरक्षित एक्सपोर्ट:** CSP-हार्डनड **HTML**, **JSON**, और **TXT** रिपोर्ट।

---

<a id="security--privacy"></a>
## सुरक्षा और गोपनीयता

- **ज़िरो सर्वर स्टोरेज:** कोई डेटाबेस, कुकी, एनालिटिक्स या लॉग नहीं।
- **ज़िरो `innerHTML` / इनलाइन स्क्रिप्ट:** सभी वैल्यू `textContent` से रेंडर होती हैं और APK URL क्लिकेबल नहीं हैं।
- **हार्डनड प्रॉक्सी (`/api/vt`, `/api/mb`, `/api/ai`):** POST JSON, CSRF/Origin चेक, SSRF-प्रूफ़ HTTPS अपस्ट्रीम, CR/LF फ़िल्टर और रेट लिमिट।
- **ZIP-बम और `__proto__` सुरक्षा:** स्ट्रीमिंग बाइट कैप और प्रोटोटाइप पॉल्यूशन गार्ड।
- **विस्तृत जानकारी:** [SECURITY.md](../../SECURITY.md) पढ़ें।

---

<a id="key-isolation-byok"></a>
## की अलगाव (BYOK)

| स्टोरेज मोड | की कहाँ रहती है | कब उपयोग करें |
| :--- | :--- | :--- |
| **Session Only** *(डिफ़ॉल्ट)* | ब्राउज़र टैब `sessionStorage` | साझा कंप्यूटर — टैब बंद होते ही हट जाती है |
| **Encrypted Vault** *(वैकल्पिक)* | `localStorage` में AES-GCM-256 एन्क्रिप्टेड | निजी डिवाइस — केवल आपके पासफ़्रेज़ से खुलती है |

---

## लोकल टेस्टिंग और Vercel डिप्लॉय

**Node.js 20+** चाहिए। लोकल पर `npm run check && npm test` चलाएँ। Vercel पर [vercel.com/new](https://vercel.com/new) से इस GitHub रिपो को डिफ़ॉल्ट सेटिंग के साथ इम्पोर्ट करें — **कोई Environment Variable नहीं चाहिए**।

---

## फ़्रंटएंड रोलबैक टैग

पिछले डिज़ाइन GitHub टैग पर सुरक्षित हैं: `v3-frontend-backup`, `v2-frontend-backup`, और `v1-frontend-backup`।
