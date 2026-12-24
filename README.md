<div align="center">

# ⬢ APK REAPER Web

**Zero-storage, browser-side Android APK static analyzer with BYOK encrypted key vault and hardened stateless API proxies.**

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

### 🌐 Languages

**🇬🇧 English** · [🇧🇩 বাংলা](docs/i18n/README.bn.md) · [🇮🇳 हिन्दी](docs/i18n/README.hi.md) · [🇧🇷 Português](docs/i18n/README.pt.md) · [🇪🇸 Español](docs/i18n/README.es.md) · [🇫🇷 Français](docs/i18n/README.fr.md) · [🇩🇪 Deutsch](docs/i18n/README.de.md) · [🇸🇦 العربية](docs/i18n/README.ar.md) · [🇷🇺 Русский](docs/i18n/README.ru.md) · [🇯🇵 日本語](docs/i18n/README.ja.md) · [🇰🇷 한국어](docs/i18n/README.ko.md) · [🇨🇳 简体中文](docs/i18n/README.zh-CN.md)

</div>

---

> ⚠️ **Disclaimer: Heuristic static analysis only — not an antivirus. It can miss heavily obfuscated malware and can flag legitimate apps. Always verify APKs from trusted sources.**

## 🎬 Beginner Video Tutorial

New here? Watch this short narrated walkthrough covering how to get free API keys, lock them in your browser vault, scan an APK, and read/export the report.

<div align="center">

[![Click to watch the English video tutorial (with voiceover)](docs/videos/posters/tutorial-en.jpg)](docs/videos/tutorial-en.mp4)

**[▶️ Click to watch the English video tutorial (with voiceover)](docs/videos/tutorial-en.mp4)** · **[⬇️ Direct MP4 link](https://github.com/S0u1k/apk-reaper-web/raw/main/docs/videos/tutorial-en.mp4)**

</div>

---

## Live Demo

Open directly in any desktop or Android browser (no account or installation required):

👉 **[https://apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app)**

---

## Beginner Step-by-Step Guide (How to Use & Get Free API Keys)

You can scan any APK completely offline with zero API keys. Online checks (VirusTotal, MalwareBazaar, Gemini AI) are optional — each visitor enters their own free keys directly in their browser.

**Step 1 — Open the App:** Visit [apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app). No sign-in required.

**Step 2 — Get Free API Keys (Optional):** Inside the dark **API Key Vault** card, click **Get key ↗** next to any service:
  - **VirusTotal** ([virustotal.com/gui/my-apikey](https://www.virustotal.com/gui/my-apikey)) — sign in free, copy your API key (only the SHA-256 hash is sent).
  - **MalwareBazaar** ([auth.abuse.ch](https://auth.abuse.ch/)) — create a free account and generate an Auth-Key (only the SHA-256 hash is sent).
  - **Gemini AI** ([aistudio.google.com/apikey](https://aistudio.google.com/apikey)) — click **Create API key** for plain-language explanations (only a sanitized findings summary is sent).

**Step 3 — Choose Key Storage Mode:**
  - **Session Only (default):** Best for shared computers — keys vanish automatically when the tab closes.
  - **Encrypted Vault:** Enter an 8+ character passphrase and click **Encrypt & Save** to encrypt keys with PBKDF2-SHA256 + AES-GCM-256 inside your browser's `localStorage`.

**Step 4 — Enable & Paste Keys:** Paste each key into its input field and toggle its switch **ON**. Use **Show / Hide** to double-check, or **Wipe Keys** to clear everything instantly.

**Step 5 — Scan an APK:** Drop or browse a `.apk` file (up to 250 MB) inside the left card, choose your AI language under **Advanced Options** (`Hinglish`, `English`, `Hindi`, or `Bengali`), and click **Initiate Scan ↗**. Want to preview first? Click **Sample Report**!

**Step 6 — Read & Export:** Review the `0–100` radial risk gauge, filter findings (`High` / `Med` / `Low`), copy hashes, and export as CSP-hardened **HTML**, **JSON**, or **TXT**.

---

## Screenshots

### Desktop Hero (1280×800)

![Desktop Hero (1280×800)](docs/screenshots/desktop.png)

### Scanner Workbench & API Key Vault (1280×800)

![Scanner Workbench & API Key Vault (1280×800)](docs/screenshots/workbench.png)

### Capabilities Grid (1280×800)

![Capabilities Grid (1280×800)](docs/screenshots/capabilities.png)

### Sample Report View (1280×800)

![Sample Report View (1280×800)](docs/screenshots/report-sample.png)

### Android Mobile (412×915)

<table>
  <tr>
    <td align="center"><strong>Hero & APK Shield</strong></td>
    <td align="center"><strong>Dark API Key Vault</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/android-top.png" alt="Hero & APK Shield" width="320"></td>
    <td align="center"><img src="docs/screenshots/android-keys.png" alt="Dark API Key Vault" width="320"></td>
  </tr>
</table>

---

## Tech Stack

| Layer | Technologies Used | Purpose |
| :--- | :--- | :--- |
| Frontend UI | Semantic HTML5, Vanilla CSS3, JavaScript (ES Modules) | Positivus-inspired responsive desktop & Android UI with zero frameworks |
| APK Engine | Native `DecompressionStream`, custom AXML parser, streaming MD5, Web Crypto API | 100% browser-side analysis up to 250 MB without uploading APKs |
| Key Vault (BYOK) | `sessionStorage` + PBKDF2-SHA256 (310k iter) & AES-GCM-256 | Strict per-user API key isolation inside each visitor's browser |
| API Proxies | Vercel Serverless Functions (Node.js 20+, native `fetch`) | Stateless CORS-free relay for VirusTotal, MalwareBazaar & Gemini AI |
| Security Headers | Strict CSP (`script-src 'self'`), HSTS, COOP/CORP, `X-Frame-Options: DENY` | Hardened against XSS, CSRF, SSRF, clickjacking & supply-chain risks |
| Testing & Hosting | `node --test` (`assert/strict`) · Vercel Edge (`vercel.json`) | Automated unit/security suite & zero runtime dependencies |

---

## Features

- **100% Client-Side APK Scanning:** Computes `SHA-256`, `SHA-1`, `MD5`, extracts ZIP slices, parses binary `AndroidManifest.xml`, scores dangerous permissions & malware combos, scans DEX/assets, masks secrets, checks debug certs, and detects embedded `DEX`/`ZIP`/`ELF` payloads.
- **No 4.5 MB Upload Limit:** Scans APKs up to **250 MB** directly in your browser.
- **No Sign-In Needed:** Opens directly to the scanner — one user can never view another user's files or API keys.
- **Optional BYOK Checks:** VirusTotal v3 (hash only), MalwareBazaar (hash only), and Gemini AI (sanitized summary in Hinglish, English, Hindi, or Bengali).
- **Safe Exports:** Download CSP-hardened **HTML**, **JSON**, or **TXT** reports with optional key-suffix hiding.

---

<a id="security--privacy"></a>
## Security & Privacy

- **Zero Server Storage:** No database, cookies, analytics, logs, or server-side sessions.
- **Zero `innerHTML` / Inline Scripts:** Dynamic report values render safely via `textContent`; extracted URLs are non-clickable.
- **Hardened Proxies (`/api/vt`, `/api/mb`, `/api/ai`):** POST-only JSON, CSRF/Origin checks, fixed HTTPS upstreams (SSRF-proof), CR/LF filtering, strict input validation, timeouts, and rate limiting.
- **Parser Defenses:** Streaming byte caps (ZIP-bomb protection) and `__proto__` prototype-pollution guards.
- **Full Details:** Read [SECURITY.md](SECURITY.md).

---

<a id="key-isolation-byok"></a>
## Key Isolation (BYOK)

| Storage Mode | Where Keys Live | Best For |
| :--- | :--- | :--- |
| **Session Only** *(default)* | Browser tab `sessionStorage` | Shared/public devices — wiped automatically when tab closes |
| **Encrypted Vault** *(optional)* | AES-GCM-256 ciphertext in `localStorage` | Personal devices — unlocked only with your 8+ char passphrase |

---

## Local Testing & Vercel Deployment

Requires **Node.js 20+**. Run `npm run check && npm test` locally. To deploy on Vercel, import this GitHub repository at [vercel.com/new](https://vercel.com/new) with default settings — **no environment variables are required** because every visitor supplies their own keys.

---

## Frontend Rollback Tags

Previous frontend designs are preserved on GitHub tags: `v3-frontend-backup` (Smoked-Obsidian Glass), `v2-frontend-backup` (Minimal Obsidian), and `v1-frontend-backup` (Original Cyber Dashboard).
