<div align="center">

# ⬢ APK REAPER Web

**Zero-Storage Android-APK-Analyzer im Browser mit verschlüsseltem BYOK-Tresor und gehärteten Stateless-Proxys.**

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

### 🌐 Sprachen

[🇬🇧 English](../../README.md) · [🇧🇩 বাংলা](README.bn.md) · [🇮🇳 हिन्दी](README.hi.md) · [🇧🇷 Português](README.pt.md) · [🇪🇸 Español](README.es.md) · [🇫🇷 Français](README.fr.md) · **🇩🇪 Deutsch** · [🇸🇦 العربية](README.ar.md) · [🇷🇺 Русский](README.ru.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇨🇳 简体中文](README.zh-CN.md)

</div>

---

> ⚠️ **Hinweis: Nur heuristische statische Analyse — kein Antivirus. Immer aus vertrauenswürdigen Quellen installieren.**

## 🎬 Video-Tutorial für Einsteiger

Neu hier? Dieses deutschsprachige Video zeigt kostenlose API-Keys, den Browser-Tresor, den APK-Scan und den sicheren Export.

<div align="center">

[![Klicken, um das deutsche Video-Tutorial anzusehen (mit Stimme)](../../docs/videos/previews/tutorial-de.gif)](../../docs/videos/tutorial-de.mp4)

**[🔊 Klicken, um das deutsche Video-Tutorial anzusehen (mit Stimme)](../../docs/videos/tutorial-de.mp4)** · **[⬇️ Direkter MP4-Link](https://github.com/S0u1k/apk-reaper-web/raw/main/docs/videos/tutorial-de.mp4)**

</div>

---

## Live-Demo

Direkt im Desktop- oder Android-Browser öffnen (ohne Account):

👉 **[https://apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app)**

---

## Schritt-für-Schritt-Anleitung für Einsteiger

Die Offline-Analyse läuft ohne API-Keys. Online-Checks sind optional — jeder Nutzer gibt eigene Keys lokal im Browser ein.

**Schritt 1 — App öffnen:** [apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app) besuchen (kein Login).

**Schritt 2 — Kostenlose Keys holen (Optional):** Im **API Key Vault** auf **Get key ↗** klicken:
  - **VirusTotal** ([virustotal.com/gui/my-apikey](https://www.virustotal.com/gui/my-apikey)) — sendet nur SHA-256.
  - **MalwareBazaar** ([auth.abuse.ch](https://auth.abuse.ch/)) — sendet nur SHA-256.
  - **Gemini AI** ([aistudio.google.com/apikey](https://aistudio.google.com/apikey)) — sendet nur eine bereinigte Zusammenfassung.

**Schritt 3 — Speichermodus wählen:** **Session Only** (löscht beim Schließen) oder **Encrypted Vault** (PBKDF2-SHA256 + AES-GCM-256 im `localStorage`).

**Schritt 4 — Einfügen & aktivieren:** Keys einfügen, Schalter aktivieren, mit **Wipe Keys** jederzeit löschen.

**Schritt 5 — APK scannen:** `.apk` (bis 250 MB) ablegen und **Initiate Scan ↗** klicken (oder **Sample Report**).

**Schritt 6 — Auswerten & exportieren:** `0–100` Gauge prüfen und als **HTML** (CSP), **JSON** oder **TXT** speichern.

---

## Screenshots

### Desktop Hero (1280×800)

![Desktop Hero (1280×800)](../../docs/screenshots/desktop.png)

### Scanner & API Key Vault (1280×800)

![Scanner & API Key Vault (1280×800)](../../docs/screenshots/workbench.png)

### Funktionsübersicht (1280×800)

![Funktionsübersicht (1280×800)](../../docs/screenshots/capabilities.png)

### Beispielbericht (1280×800)

![Beispielbericht (1280×800)](../../docs/screenshots/report-sample.png)

### Android Mobil (412×915)

<table>
  <tr>
    <td align="center"><strong>Hero & APK-Schild</strong></td>
    <td align="center"><strong>Dunkler API Key Vault</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="../../docs/screenshots/android-top.png" alt="Hero & APK-Schild" width="320"></td>
    <td align="center"><img src="../../docs/screenshots/android-keys.png" alt="Dunkler API Key Vault" width="320"></td>
  </tr>
</table>

---

## Tech-Stack

| Schicht | Technologien | Zweck |
| :--- | :--- | :--- |
| Frontend UI | HTML5, Vanilla CSS3, JavaScript (ES Modules) | Positivus-inspiriertes UI ohne Frameworks |
| APK-Engine | `DecompressionStream`, AXML-Parser, MD5, Web Crypto API | Lokaler Scan bis 250 MB ohne Upload |
| BYOK-Tresor | `sessionStorage` + PBKDF2-SHA256 (310k) & AES-GCM-256 | Strikte Key-Isolation pro Browser |
| API-Proxys | Vercel Serverless Functions (Node.js 20+, `fetch`) | Stateless-Relay für VirusTotal, MalwareBazaar & Gemini AI |
| Sicherheit | Striktes CSP, HSTS, COOP/CORP, `X-Frame-Options: DENY` | Schutz gegen XSS, CSRF, SSRF & Clickjacking |
| Tests & Hosting | `node --test` · Vercel Edge (`vercel.json`) | Automatisierte Tests & 0 Runtime-Abhängigkeiten |

---

## Funktionen

- **100 % Client-Side:** `SHA-256`/`SHA-1`/`MD5`, binäres Manifest, Malware-Kombos, DEX-Signale, maskierte Secrets & `DEX`/`ZIP`/`ELF`-Payloads.
- **Kein 4,5-MB-Limit:** APKs bis **250 MB** direkt im Browser prüfen.
- **Kein Login:** volle Isolation zwischen allen Besuchern.
- **Optionales BYOK:** VirusTotal, MalwareBazaar & Gemini AI.
- **Sichere Exporte:** CSP-geschütztes **HTML**, **JSON** & **TXT**.

---

<a id="security--privacy"></a>
## Sicherheit & Datenschutz

- **Zero Server Storage:** keine Datenbank, keine Cookies, keine Logs.
- **Kein `innerHTML`:** Ausgabe via `textContent`, URLs nicht klickbar.
- **Gehärtete Proxys (`/api/vt`, `/api/mb`, `/api/ai`):** nur POST JSON, CSRF-, SSRF-, Timeout- & Rate-Limit-Schutz.
- **Parser-Schutz:** ZIP-Bomb-Limits & `__proto__`-Abwehr.
- **Details:** siehe [SECURITY.md](../../SECURITY.md).

---

<a id="key-isolation-byok"></a>
## Key-Isolation (BYOK)

| Modus | Speicherort | Empfohlen für |
| :--- | :--- | :--- |
| **Session Only** *(Standard)* | Tab-`sessionStorage` | Geteilte Geräte — beim Schließen weg |
| **Encrypted Vault** *(optional)* | AES-GCM-256 im `localStorage` | Eigene Geräte — 8+ Zeichen Passphrase |

---

## Lokal testen & Vercel Deploy

Benötigt **Node.js 20+**. Führe `npm run check && npm test` aus. Auf Vercel unter [vercel.com/new](https://vercel.com/new) importieren — **keine Umgebungsvariablen nötig**.

---

## Frontend-Rollback-Tags

Gesicherte Versionen: `v3-frontend-backup`, `v2-frontend-backup` und `v1-frontend-backup`.
