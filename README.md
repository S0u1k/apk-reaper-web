<div align="center">

# ⬢ APK REAPER Web

**Zero-storage, browser-side Android APK static analyzer with BYOK encrypted key vault and hardened stateless API proxies.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-apk--reaper--web.vercel.app-ff3b5c?style=for-the-badge&logo=vercel&logoColor=white)](https://apk-reaper-web.vercel.app)
[![Zero Storage](https://img.shields.io/badge/Privacy-Zero_Server_Storage-22e58b?style=for-the-badge)](#security--privacy)
[![No Sign-In](https://img.shields.io/badge/Auth-No_Sign--In_Needed-22e58b?style=for-the-badge)](#key-isolation-byok)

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

</div>

---

> ⚠️ **Disclaimer:** Heuristic static analysis only — **not an antivirus**. It can miss heavily obfuscated malware and can flag legitimate apps. Always verify APKs from trusted sources.

## Live Demo

Open directly in any desktop or Android browser (no account or installation required):

👉 **[https://apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app)**

---

## Screenshots

### Desktop (`1280×800`)

![APK REAPER Web v3 — Desktop smoked-obsidian workstation showing radar drop zone, vermilion CTA, sample report preview, and API Key Vault](docs/screenshots/desktop.png)

### Sample Report View (`1280×800`)

![APK REAPER Web v3 — Report screen with radial SVG risk gauge, KPI summary strip, export actions, and metadata copy pills](docs/screenshots/report-sample.png)

### Android Mobile (`412×915`)

<table>
  <tr>
    <td align="center"><strong>Home (Hero, Drop Zone &amp; Actions)</strong></td>
    <td align="center"><strong>API Key Vault &amp; Pipeline</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/android-top.png" alt="APK REAPER Web v3 Android mobile top view" width="320"></td>
    <td align="center"><img src="docs/screenshots/android-keys.png" alt="APK REAPER Web v3 Android mobile API Key Vault view" width="320"></td>
  </tr>
</table>

---

## Tech Stack

| Layer | Technologies Used | Purpose |
| :--- | :--- | :--- |
| **Frontend UI** | Semantic **HTML5**, Vanilla **CSS3**, **JavaScript (ES Modules)** | Fast, responsive desktop & Android UI with zero frameworks or external CDNs |
| **APK Engine** | Native **`DecompressionStream('deflate-raw')`**, custom **AXML** binary XML parser, streaming **RFC 1321 MD5**, **Web Crypto API** (`SHA-256` / `SHA-1`) | 100% browser-side scanning (up to 250 MB) without uploading APKs |
| **Key Vault (BYOK)** | `sessionStorage` (default) + **PBKDF2-SHA256 (310,000 iterations) & AES-GCM-256** (`localStorage`) | Strict per-user key isolation inside each visitor's own browser |
| **Online API Proxies** | **Vercel Serverless Functions** (**Node.js 20+**, native `fetch` + `AbortSignal.timeout`) | Stateless CORS-free relay for VirusTotal v3, MalwareBazaar, and Gemini AI |
| **Security Headers** | Strict **CSP** (`script-src 'self'`), **HSTS**, **COOP/CORP**, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer` | Hardened against XSS, clickjacking, CSRF, SSRF, and supply-chain threats |
| **Testing** | Built-in **`node --test`** runner (`assert/strict`) | Automated tests for engine, hashes, vault encryption, XSS escaping, and API guards |
| **Hosting** | **Vercel** (`vercel.json`) | Global HTTPS edge delivery with zero runtime npm dependencies |

---

## Features

- **100% Client-Side APK Scanning:** Computes `SHA-256`, `SHA-1`, and `MD5`, extracts ZIP entries, parses binary `AndroidManifest.xml`, scores dangerous permissions & malware combos (OTP theft, banking trojan, dropper, spyware, device control), detects DEX/asset code signals, masks hard-coded secrets, inspects certificates, and flags embedded `DEX`/`ZIP`/`ELF` payloads — **all locally in your browser**.
- **No Serverless Upload Limit:** Scan APKs up to **250 MB** without hitting Vercel's 4.5 MB request body cap.
- **No Sign-In Needed:** Opens straight to the scanner; one user can never view another user's files or API keys.
- **Optional Online Checks (BYOK):**
  - **VirusTotal v3** — sends SHA-256 hash only.
  - **MalwareBazaar** — sends SHA-256 hash only.
  - **Gemini AI Analysis** — sends a sanitized findings summary (supports **Hinglish**, **English**, **Hindi**, and **Bengali**).
- **Safe Report Exports:** Download reports as **CSP-hardened HTML**, **JSON**, or **TXT**, with optional hiding of masked key suffixes (`****abcd`).

---

## Security & Privacy

See **[SECURITY.md](SECURITY.md)** for the full threat model. Key highlights:

- **Zero Server Storage:** No database, cookies, analytics, logs, or server-side sessions.
- **Zero `innerHTML` / Inline Scripts:** All dynamic report data renders safely via `textContent`; extracted APK URLs are non-clickable to prevent phishing.
- **Hardened Stateless Proxies (`/api/vt`, `/api/mb`, `/api/ai`):** `POST`-only JSON endpoints, strict `Origin` & `Sec-Fetch-Site` CSRF checks, fixed HTTPS upstream hosts (SSRF-proof), CR/LF header-injection filtering, strict SHA-256 / model-name validation, timeouts, and best-effort per-IP rate limiting.
- **Parser Defenses:** Streaming decompression byte caps (ZIP-bomb defense), entry-count limits, and `__proto__` / prototype-pollution guards in the AXML parser and host tally.
- **Exported Report Hardening:** Downloaded HTML reports escape all HTML characters and embed their own strict `Content-Security-Policy` meta header.

---

## Key Isolation (BYOK)

| Storage Mode | Where Keys Live | Best For |
| :--- | :--- | :--- |
| **Session Only** *(default)* | Current browser tab `sessionStorage` | Shared or public devices — wiped automatically when the tab closes |
| **Encrypted Vault** *(optional)* | Encrypted ciphertext in `localStorage` (**PBKDF2-SHA256 + AES-GCM-256**) | Personal devices — unlocked only with your 8+ char passphrase |

Click **Wipe All Keys** anytime to clear memory, `sessionStorage`, and `localStorage` instantly.

---

## Project Structure

```text
apk-reaper-web/
├── api/
│   ├── _security.js         # Shared CSRF/origin, rate limit, header & input validators
│   ├── vt.js                # Stateless VirusTotal v3 lookup proxy
│   ├── mb.js                # Stateless MalwareBazaar lookup proxy
│   └── ai.js                # Stateless Gemini AI analysis proxy
├── docs/
│   └── screenshots/
│       ├── desktop.png       # Positivus v4 desktop hero (1280×800)
│       ├── workbench.png     # Scanner workbench & API Key Vault (1280×800)
│       ├── capabilities.png  # Alternating 2×3 capabilities grid (1280×800)
│       ├── report-sample.png # Sample report radial gauge view (1280×800)
│       ├── android-top.png   # Android mobile hero view (412×915)
│       └── android-keys.png  # Android mobile dark API Key Vault (412×915)
├── public/
│   ├── index.html           # Strict-CSP semantic HTML UI
│   ├── favicon.svg          # App icon
│   ├── css/styles.css       # Responsive dark forensic stylesheet
│   └── js/
│       ├── md5.js           # Zero-dependency streaming RFC 1321 MD5
│       ├── zipReader.js     # Hardened ZIP reader (DecompressionStream + bomb guard)
│       ├── axml.js          # Hardened binary AndroidManifest.xml parser
│       ├── analyzer.js      # Heuristic APK static analysis engine
│       ├── keyVault.js      # Session + PBKDF2/AES-GCM-256 encrypted local vault
│       ├── reporter.js      # XSS-proof DOM renderer + safe HTML/JSON/TXT exporter
│       └── app.js           # UI controller
├── tests/
│   └── engine.test.mjs      # Unit + security test suite
├── vercel.json              # Strict CSP and HTTP security headers
├── SECURITY.md              # Detailed security architecture
└── package.json             # Zero runtime dependencies
```

---

## Local Verification

Requires **Node.js 20+**:

```bash
npm run check
npm test
```

## Deploy to Vercel

1. Fork or push this repository to GitHub.
2. Open **[vercel.com/new](https://vercel.com/new)** and import the repository.
3. Keep all default settings (`vercel.json` automatically configures `public/`, `api/*.js`, and strict security headers).
4. Click **Deploy** — **no environment variables are required** because every visitor supplies their own API keys in their browser.
