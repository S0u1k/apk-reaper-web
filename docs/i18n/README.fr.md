<div align="center">

# ⬢ APK REAPER Web

**Analyseur statique d'APK Android 100 % navigateur, sans stockage serveur, avec coffre BYOK chiffré et proxies sans état.**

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

### 🌐 Langues

[🇬🇧 English](../../README.md) · [🇧🇩 বাংলা](README.bn.md) · [🇮🇳 हिन्दी](README.hi.md) · [🇧🇷 Português](README.pt.md) · [🇪🇸 Español](README.es.md) · **🇫🇷 Français** · [🇩🇪 Deutsch](README.de.md) · [🇸🇦 العربية](README.ar.md) · [🇷🇺 Русский](README.ru.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇨🇳 简体中文](README.zh-CN.md)

</div>

---

> ⚠️ **Avertissement : analyse statique heuristique uniquement — ce n'est pas un antivirus. Vérifiez toujours la provenance des APK.**

## 🎬 Tutoriel Vidéo Débutant

Première visite ? Regardez ce guide vidéo narré en Français : clés API gratuites, coffre chiffré, scan APK et export du rapport.

<div align="center">

[![Cliquez pour regarder le tutoriel vidéo en Français (avec voix)](../../docs/videos/previews/tutorial-fr.gif)](../../docs/videos/tutorial-fr.mp4)

**[🔊 Cliquez pour regarder le tutoriel vidéo en Français (avec voix)](../../docs/videos/tutorial-fr.mp4)** · **[⬇️ Lien direct MP4](https://github.com/S0u1k/apk-reaper-web/raw/main/docs/videos/tutorial-fr.mp4)**

</div>

---

## Démo en Direct

Ouvrez directement dans un navigateur bureau ou Android (sans compte ni installation) :

👉 **[https://apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app)**

---

## Guide Étape par Étape pour Débutants (Utilisation & Clés API)

Le scan hors ligne fonctionne sans clé API. Les contrôles en ligne sont optionnels — chaque utilisateur saisit ses propres clés dans son navigateur.

**Étape 1 — Ouvrez l'app :** Rendez-vous sur [apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app).

**Étape 2 — Clés gratuites (Optionnel) :** Dans **API Key Vault**, cliquez sur **Get key ↗** :
  - **VirusTotal** ([virustotal.com/gui/my-apikey](https://www.virustotal.com/gui/my-apikey)) — envoie uniquement le hash SHA-256.
  - **MalwareBazaar** ([auth.abuse.ch](https://auth.abuse.ch/)) — envoie uniquement le hash SHA-256.
  - **Gemini AI** ([aistudio.google.com/apikey](https://aistudio.google.com/apikey)) — envoie un résumé expurgé.

**Étape 3 — Mode du coffre :** **Session Only** (effacé à la fermeture) ou **Encrypted Vault** (PBKDF2-SHA256 + AES-GCM-256 dans `localStorage`).

**Étape 4 — Collez et activez :** Saisissez vos clés, activez l'interrupteur, ou cliquez sur **Wipe Keys** pour tout effacer.

**Étape 5 — Scannez un APK :** Déposez un `.apk` (jusqu'à 250 Mo) et cliquez sur **Initiate Scan ↗** (ou **Sample Report**).

**Étape 6 — Exportez :** Consultez la jauge `0–100` et exportez en **HTML** (CSP), **JSON** ou **TXT**.

---

## Captures d'Écran

### Hero Bureau (1280×800)

![Hero Bureau (1280×800)](../../docs/screenshots/desktop.png)

### Scanner & API Key Vault (1280×800)

![Scanner & API Key Vault (1280×800)](../../docs/screenshots/workbench.png)

### Grille de Capacités (1280×800)

![Grille de Capacités (1280×800)](../../docs/screenshots/capabilities.png)

### Exemple de Rapport (1280×800)

![Exemple de Rapport (1280×800)](../../docs/screenshots/report-sample.png)

### Mobile Android (412×915)

<table>
  <tr>
    <td align="center"><strong>Hero & Bouclier APK</strong></td>
    <td align="center"><strong>API Key Vault Sombre</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="../../docs/screenshots/android-top.png" alt="Hero & Bouclier APK" width="320"></td>
    <td align="center"><img src="../../docs/screenshots/android-keys.png" alt="API Key Vault Sombre" width="320"></td>
  </tr>
</table>

---

## Stack Technique

| Couche | Technologies | Rôle |
| :--- | :--- | :--- |
| Interface UI | HTML5, CSS3 Vanilla, JavaScript (ES Modules) | Design Positivus responsive sans framework |
| Moteur APK | `DecompressionStream`, parseur AXML, MD5, Web Crypto API | Scan local jusqu'à 250 Mo sans upload |
| Coffre BYOK | `sessionStorage` + PBKDF2-SHA256 (310k) & AES-GCM-256 | Isolation totale des clés dans le navigateur |
| Proxies API | Vercel Serverless Functions (Node.js 20+, `fetch`) | Relais sans état pour VirusTotal, MalwareBazaar & Gemini AI |
| Sécurité | CSP strict, HSTS, COOP/CORP, `X-Frame-Options: DENY` | Protection XSS, CSRF, SSRF et clickjacking |
| Tests & Hébergement | `node --test` · Vercel Edge (`vercel.json`) | Tests auto et zéro dépendance runtime |

---

## Fonctionnalités

- **100 % côté client :** `SHA-256`/`SHA-1`/`MD5`, manifeste binaire, combinaisons risquées, signaux DEX, secrets masqués et payloads `DEX`/`ZIP`/`ELF`.
- **Sans limite de 4,5 Mo :** jusqu'à **250 Mo** dans le navigateur.
- **Sans inscription :** confidentialité totale entre visiteurs.
- **BYOK optionnel :** VirusTotal, MalwareBazaar et Gemini AI.
- **Exports sûrs :** **HTML** CSP, **JSON** et **TXT**.

---

<a id="security--privacy"></a>
## Sécurité & Confidentialité

- **Zéro stockage serveur :** aucune base de données, cookie ou journal.
- **Zéro `innerHTML` :** rendu via `textContent`, URLs non cliquables.
- **Proxies durcis (`/api/vt`, `/api/mb`, `/api/ai`) :** POST JSON uniquement, anti-CSRF, anti-SSRF, timeouts et rate limit.
- **Défenses parseur :** protection ZIP-bomb et `__proto__`.
- **Détails :** voir [SECURITY.md](../../SECURITY.md).

---

<a id="key-isolation-byok"></a>
## Isolation des Clés (BYOK)

| Mode | Emplacement | Recommandé pour |
| :--- | :--- | :--- |
| **Session Only** *(défaut)* | `sessionStorage` de l'onglet | Appareils partagés — effacé à la fermeture |
| **Encrypted Vault** *(optionnel)* | AES-GCM-256 dans `localStorage` | Appareils personnels — mot de passe 8+ car. |

---

## Tests Locaux & Déploiement Vercel

Requiert **Node.js 20+**. Lancez `npm run check && npm test`. Sur Vercel, importez depuis [vercel.com/new](https://vercel.com/new) — **aucune variable d'environnement requise**.

---

## Tags de Rollback Frontend

Versions précédentes conservées : `v3-frontend-backup`, `v2-frontend-backup` et `v1-frontend-backup`.
