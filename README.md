# APK REAPER Web

Zero-storage, browser-side Android APK static analyzer designed for **Vercel**. No sign-in required, no database, and strict per-user API key isolation (**BYOK — Bring Your Own Key**).

> Defensive heuristic static analysis only — not an antivirus.

## Features

- **100% Client-Side Scanning:** Hashing (`SHA-256`, `SHA-1`, `MD5`), ZIP extraction (`DecompressionStream`), binary `AndroidManifest.xml` parsing, permission/combo scoring, DEX/asset code-signal detection, masked secret detection, certificate checks, and embedded payload detection run locally inside your browser.
- **No Upload Size Wall:** Scan APKs up to 250 MB directly in the browser without hitting Vercel's 4.5 MB serverless limit.
- **Isolated Browser-Only API Keys:**
  - **Session Only (default):** stays in the current browser tab (`sessionStorage`) and clears automatically on close.
  - **Encrypted Vault (optional):** encrypts keys in `localStorage` with **PBKDF2-SHA256 (310,000 iterations) + AES-GCM-256**.
  - **Wipe All Keys:** clears all stored keys in one click.
- **Optional Online Checks (via stateless `/api/*` proxies):**
  - VirusTotal v3 (sends SHA-256 hash only)
  - MalwareBazaar (sends SHA-256 hash only)
  - Gemini AI analysis in `Hinglish`, `English`, `Hindi`, or `Bengali` (sends sanitized findings summary only)
- **Safe Exports:** Export reports as CSP-hardened `HTML`, `JSON`, or `TXT`.

## Project Structure

```text
apk-reaper-web/
├── api/
│   ├── _security.js     # Shared CSRF/origin, rate limit, header, & input validation
│   ├── vt.js            # Stateless VirusTotal proxy
│   ├── mb.js            # Stateless MalwareBazaar proxy
│   └── ai.js            # Stateless Gemini AI proxy
├── public/
│   ├── index.html       # Zero-inline-script, strict-CSP UI
│   ├── css/styles.css   # Dark forensic theme
│   └── js/
│       ├── md5.js       # Streaming RFC 1321 MD5
│       ├── zipReader.js # Hardened ZIP reader (ZIP-bomb protected)
│       ├── axml.js      # Hardened binary AndroidManifest parser
│       ├── analyzer.js  # APK static analysis engine
│       ├── keyVault.js  # Session + AES-GCM-256 encrypted local vault
│       ├── reporter.js  # XSS-proof DOM renderer + safe exporter
│       └── app.js       # UI controller
├── tests/
│   └── engine.test.mjs  # Unit + security tests
├── vercel.json          # Strict CSP and security headers
├── SECURITY.md          # Security model details
└── package.json         # Zero runtime dependencies
```

## Run Tests Locally

Requires Node.js 20+:

```bash
npm run check
npm test
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [Vercel](https://vercel.com/new) and import the GitHub repository.
3. Keep default settings (Vercel auto-detects `vercel.json`, serves `public/`, and deploys `api/*.js` as stateless serverless functions).
4. Click **Deploy** — no environment variables are required because each visitor supplies their own API keys in their browser.
