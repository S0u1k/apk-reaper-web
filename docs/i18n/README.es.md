<div align="center">

# ⬢ APK REAPER Web

**Analizador estático de APKs Android en el navegador, sin almacenamiento en servidor, con bóveda BYOK cifrada y proxies stateless.**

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

### 🌐 Idiomas

[🇬🇧 English](../../README.md) · [🇧🇩 বাংলা](README.bn.md) · [🇮🇳 हिन्दी](README.hi.md) · [🇧🇷 Português](README.pt.md) · **🇪🇸 Español** · [🇫🇷 Français](README.fr.md) · [🇩🇪 Deutsch](README.de.md) · [🇸🇦 العربية](README.ar.md) · [🇷🇺 Русский](README.ru.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇨🇳 简体中文](README.zh-CN.md)

</div>

---

> ⚠️ **Aviso: solo análisis estático heurístico — no es un antivirus. Puede omitir malware ofuscado o alertar sobre apps seguras. Verifica siempre la fuente.**

## 🎬 Video Tutorial para Principiantes

¿Primera vez? Mira este video narrado en Español sobre cómo conseguir claves API gratuitas, guardarlas en tu bóveda local, escanear un APK y exportar el informe.

<div align="center">

[![Haz clic para ver el tutorial en Español (con voz)](../../docs/videos/posters/tutorial-es.jpg)](../../docs/videos/tutorial-es.mp4)

**[▶️ Haz clic para ver el tutorial en Español (con voz)](../../docs/videos/tutorial-es.mp4)** · **[⬇️ Enlace directo MP4](https://github.com/S0u1k/apk-reaper-web/raw/main/docs/videos/tutorial-es.mp4)**

</div>

---

## Demo en Vivo

Ábrelo directamente en tu navegador de escritorio o Android (sin cuenta ni instalación):

👉 **[https://apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app)**

---

## Guía Paso a Paso para Principiantes (Uso y Claves API Gratis)

El análisis offline funciona sin ninguna clave API. Las comprobaciones online son opcionales y cada usuario introduce sus propias claves en su navegador.

**Paso 1 — Abre la app:** Visita [apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app). No requiere login.

**Paso 2 — Consigue claves gratis (Opcional):** En **API Key Vault**, haz clic en **Get key ↗**:
  - **VirusTotal** ([virustotal.com/gui/my-apikey](https://www.virustotal.com/gui/my-apikey)) — solo envía el hash SHA-256.
  - **MalwareBazaar** ([auth.abuse.ch](https://auth.abuse.ch/)) — solo envía el hash SHA-256.
  - **Gemini AI** ([aistudio.google.com/apikey](https://aistudio.google.com/apikey)) — solo envía un resumen depurado.

**Paso 3 — Elige el modo de almacenamiento:** **Session Only** (se borra al cerrar la pestaña) o **Encrypted Vault** (PBKDF2-SHA256 + AES-GCM-256 en `localStorage` con frase de 8+ caracteres).

**Paso 4 — Pega y activa:** Pega cada clave, enciende su interruptor y usa **Wipe Keys** para borrar todo en un clic.

**Paso 5 — Escanea un APK:** Arrastra un `.apk` (hasta 250 MB) y pulsa **Initiate Scan ↗** (o prueba **Sample Report**).

**Paso 6 — Lee y exporta:** Revisa el medidor `0–100`, filtra hallazgos y descarga **HTML** seguro, **JSON** o **TXT**.

---

## Capturas de Pantalla

### Hero Escritorio (1280×800)

![Hero Escritorio (1280×800)](../../docs/screenshots/desktop.png)

### Escáner y API Key Vault (1280×800)

![Escáner y API Key Vault (1280×800)](../../docs/screenshots/workbench.png)

### Cuadrícula de Capacidades (1280×800)

![Cuadrícula de Capacidades (1280×800)](../../docs/screenshots/capabilities.png)

### Vista de Informe de Ejemplo (1280×800)

![Vista de Informe de Ejemplo (1280×800)](../../docs/screenshots/report-sample.png)

### Móvil Android (412×915)

<table>
  <tr>
    <td align="center"><strong>Hero y Escudo APK</strong></td>
    <td align="center"><strong>API Key Vault Oscuro</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="../../docs/screenshots/android-top.png" alt="Hero y Escudo APK" width="320"></td>
    <td align="center"><img src="../../docs/screenshots/android-keys.png" alt="API Key Vault Oscuro" width="320"></td>
  </tr>
</table>

---

## Stack Tecnológico

| Capa | Tecnologías | Propósito |
| :--- | :--- | :--- |
| Frontend UI | HTML5, CSS3 Vanilla, JavaScript (ES Modules) | UI estilo Positivus responsiva sin frameworks |
| Motor APK | `DecompressionStream`, parser AXML, MD5, Web Crypto API | Análisis local hasta 250 MB sin subir archivos |
| Bóveda BYOK | `sessionStorage` + PBKDF2-SHA256 (310k) y AES-GCM-256 | Aislamiento total de claves por usuario |
| Proxies API | Vercel Serverless Functions (Node.js 20+, `fetch`) | Relé stateless para VirusTotal, MalwareBazaar y Gemini AI |
| Seguridad | CSP estricto, HSTS, COOP/CORP, `X-Frame-Options: DENY` | Defensa frente a XSS, CSRF, SSRF y clickjacking |
| Pruebas & Deploy | `node --test` · Vercel Edge (`vercel.json`) | Pruebas automatizadas y cero dependencias de runtime |

---

## Características

- **100% Client-Side:** hashes `SHA-256`/`SHA-1`/`MD5`, manifest binario, combos peligrosos, señales DEX, secretos enmascarados y payloads `DEX`/`ZIP`/`ELF`.
- **Sin límite de 4.5 MB:** escanea APKs de hasta **250 MB**.
- **Sin login:** privacidad total entre usuarios.
- **BYOK opcional:** VirusTotal, MalwareBazaar y Gemini AI.
- **Exportación segura:** **HTML** con CSP, **JSON** y **TXT**.

---

<a id="security--privacy"></a>
## Seguridad y Privacidad

- **Cero almacenamiento en servidor:** sin base de datos, cookies ni logs.
- **Cero `innerHTML`:** valores renderizados con `textContent` y URLs no clicables.
- **Proxies reforzados (`/api/vt`, `/api/mb`, `/api/ai`):** POST JSON, anti-CSRF, anti-SSRF, timeouts y rate limit.
- **Defensas del parser:** protección contra ZIP-bomb y `__proto__`.
- **Detalles:** lee [SECURITY.md](../../SECURITY.md).

---

<a id="key-isolation-byok"></a>
## Aislamiento de Claves (BYOK)

| Modo | Dónde viven las claves | Ideal para |
| :--- | :--- | :--- |
| **Session Only** *(por defecto)* | `sessionStorage` de la pestaña | Equipos compartidos — se borra al cerrar |
| **Encrypted Vault** *(opcional)* | AES-GCM-256 en `localStorage` | Equipos personales — contraseña de 8+ chars |

---

## Pruebas Locales y Despliegue en Vercel

Requiere **Node.js 20+**. Ejecuta `npm run check && npm test`. Importa el repositorio en [vercel.com/new](https://vercel.com/new) con la configuración por defecto — **no necesitas variables de entorno**.

---

## Etiquetas de Rollback del Frontend

Diseños anteriores guardados en GitHub: `v3-frontend-backup`, `v2-frontend-backup` y `v1-frontend-backup`.
