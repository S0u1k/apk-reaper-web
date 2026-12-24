# Security Model — APK REAPER Web

This project is designed so **one user can never access another user's APK files or API keys**, with zero user accounts or server database required.

## Core Privacy Guarantees

1. **100% Browser-Side APK Analysis**
   - APK hashing (`SHA-256`, `SHA-1`, `MD5`), ZIP extraction, binary `AndroidManifest.xml` parsing, signal scanning, secret masking, and scoring run entirely in the visitor's browser.
   - APK files are never uploaded to Vercel or any third-party server (also eliminating the 4.5 MB serverless body cap).

2. **Strict Per-User API Key Isolation (BYOK)**
   - **No shared database, no cookies, no server sessions, no URL query tokens.**
   - **Session Only (default):** keys live strictly in the visitor's browser tab `sessionStorage` and vanish automatically when the tab closes.
   - **Encrypted Local Vault (optional):** keys are encrypted client-side using **PBKDF2-SHA256 (310,000 iterations)** + random 16-byte salt + random 12-byte IV + **AES-GCM-256** before storing ciphertext in `localStorage`. Only the holder of the passphrase can decrypt them.
   - One-click **Wipe All Keys** clears memory, `sessionStorage`, and `localStorage`.

3. **Hardened Stateless API Proxies (`/api/vt`, `/api/mb`, `/api/ai`)**
   - Only invoked when a user explicitly enables VirusTotal, MalwareBazaar, or AI Analysis with their own key.
   - Strictly `POST` + `application/json`, maximum body cap, and `Cache-Control: no-store`.
   - Zero logging or persistence of keys, hashes, or payloads.
   - Fixed HTTPS upstream hosts only (`www.virustotal.com`, `mb-api.abuse.ch`, `generativelanguage.googleapis.com`) with `redirect: "error"` and strict timeouts to prevent SSRF.
   - Strict regex/allowlist validation for SHA-256 hashes, API key characters (CR/LF blocked against header injection), model names, and languages.
   - Same-origin & `Sec-Fetch-Site` checks prevent cross-site abuse (CSRF).
   - Best-effort in-memory per-IP rate limiting per warm serverless instance. *(Note: serverless instances scale independently; for heavy public traffic, add Vercel Firewall or Upstash Redis rate limiting.)*

4. **Frontend Hardening**
   - Strict HTTP **Content-Security-Policy** (`default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; frame-ancestors 'none'; object-src 'none'`).
   - Zero third-party scripts, CDNs, fonts, or analytics trackers.
   - Zero `innerHTML` with dynamic data — all findings, URLs, filenames, and AI output are rendered via `textContent`.
   - Extracted APK URLs are intentionally non-clickable to prevent accidental phishing clicks.
   - Exported HTML reports escape all HTML characters and embed their own strict CSP `<meta>` tag so opening a report for a malicious APK cannot execute JavaScript.
   - Prompt-injection boundaries wrap untrusted APK summary JSON sent to AI analysis.
   - ZIP-bomb, entry-count, memory, and prototype-pollution (`__proto__`) guards inside the archive and AXML parsers.
