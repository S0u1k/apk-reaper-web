<div align="center">

# ⬢ APK REAPER Web

**Браузерный статический анализатор Android APK без хранения на сервере, с зашифрованным BYOK-хранилищем и stateless-прокси.**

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

### 🌐 Языки

[🇬🇧 English](../../README.md) · [🇧🇩 বাংলা](README.bn.md) · [🇮🇳 हिन्दी](README.hi.md) · [🇧🇷 Português](README.pt.md) · [🇪🇸 Español](README.es.md) · [🇫🇷 Français](README.fr.md) · [🇩🇪 Deutsch](README.de.md) · [🇸🇦 العربية](README.ar.md) · **🇷🇺 Русский** · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇨🇳 简体中文](README.zh-CN.md)

</div>

---

> ⚠️ **Внимание: это только эвристический статический анализ — не антивирус. Всегда проверяйте источник APK.**

## 🎬 Видеоурок для новичков

Впервые здесь? Посмотрите короткий озвученный ролик на русском: бесплатные API-ключи, шифрование в браузере, сканирование APK и экспорт.

<div align="center">

[![Нажмите, чтобы посмотреть видеоурок на русском (с озвучкой)](../../docs/videos/previews/tutorial-ru.gif)](../../docs/videos/tutorial-ru.mp4)

**[🔊 Нажмите, чтобы посмотреть видеоурок на русском (с озвучкой)](../../docs/videos/tutorial-ru.mp4)** · **[⬇️ Прямая ссылка на MP4](https://github.com/S0u1k/apk-reaper-web/raw/main/docs/videos/tutorial-ru.mp4)**

</div>

---

## Живое демо

Открывайте прямо в браузере на ПК или Android (без регистрации):

👉 **[https://apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app)**

---

## Пошаговое руководство для новичков (использование и API-ключи)

Офлайн-анализ работает без ключей. Онлайн-проверки опциональны — каждый пользователь хранит свои ключи только в своём браузере.

**Шаг 1 — Откройте сайт:** [apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app).

**Шаг 2 — Бесплатные ключи (опционально):** В **API Key Vault** нажмите **Get key ↗**:
  - **VirusTotal** ([virustotal.com/gui/my-apikey](https://www.virustotal.com/gui/my-apikey)) — отправляется только SHA-256.
  - **MalwareBazaar** ([auth.abuse.ch](https://auth.abuse.ch/)) — отправляется только SHA-256.
  - **Gemini AI** ([aistudio.google.com/apikey](https://aistudio.google.com/apikey)) — отправляется только очищенная сводка.

**Шаг 3 — Выберите режим:** **Session Only** (очистка при закрытии вкладки) или **Encrypted Vault** (PBKDF2-SHA256 + AES-GCM-256 в `localStorage`).

**Шаг 4 — Вставьте и включите:** Включите переключатель нужного сервиса или очистите всё кнопкой **Wipe Keys**.

**Шаг 5 — Сканируйте APK:** Перетащите `.apk` (до 250 МБ) и нажмите **Initiate Scan ↗** (или **Sample Report**).

**Шаг 6 — Экспорт:** Изучите шкалу `0–100` и скачайте **HTML** (CSP), **JSON** или **TXT**.

---

## Скриншоты

### Главная (1280×800)

![Главная (1280×800)](../../docs/screenshots/desktop.png)

### Сканер и API Key Vault (1280×800)

![Сканер и API Key Vault (1280×800)](../../docs/screenshots/workbench.png)

### Возможности (1280×800)

![Возможности (1280×800)](../../docs/screenshots/capabilities.png)

### Пример отчёта (1280×800)

![Пример отчёта (1280×800)](../../docs/screenshots/report-sample.png)

### Android (412×915)

<table>
  <tr>
    <td align="center"><strong>Главная и щит APK</strong></td>
    <td align="center"><strong>Тёмный API Key Vault</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="../../docs/screenshots/android-top.png" alt="Главная и щит APK" width="320"></td>
    <td align="center"><img src="../../docs/screenshots/android-keys.png" alt="Тёмный API Key Vault" width="320"></td>
  </tr>
</table>

---

## Стек технологий

| Слой | Технологии | Назначение |
| :--- | :--- | :--- |
| Интерфейс | HTML5, Vanilla CSS3, JavaScript (ES Modules) | Адаптивный UI в стиле Positivus без фреймворков |
| Движок APK | `DecompressionStream`, AXML, MD5, Web Crypto API | Локальный анализ до 250 МБ без загрузки |
| BYOK-хранилище | `sessionStorage` + PBKDF2-SHA256 (310k) и AES-GCM-256 | Полная изоляция ключей пользователей |
| API-прокси | Vercel Serverless Functions (Node.js 20+, `fetch`) | Stateless-ретранслятор для VirusTotal, MalwareBazaar и Gemini AI |
| Защита | Строгий CSP, HSTS, COOP/CORP, `X-Frame-Options: DENY` | Защита от XSS, CSRF, SSRF и кликджекинга |
| Тесты и хостинг | `node --test` · Vercel Edge (`vercel.json`) | Автотесты и ноль runtime-зависимостей |

---

## Возможности

- **100% на клиенте:** `SHA-256`/`SHA-1`/`MD5`, бинарный манифест, опасные комбинации, DEX-сигналы, маскировка секретов и скрытые `DEX`/`ZIP`/`ELF`.
- **Без лимита 4.5 МБ:** до **250 МБ** прямо в браузере.
- **Без входа:** полная изоляция между пользователями.
- **Опциональный BYOK:** VirusTotal, MalwareBazaar и Gemini AI.
- **Безопасный экспорт:** **HTML** (CSP), **JSON** и **TXT**.

---

<a id="security--privacy"></a>
## Безопасность и приватность

- **Ноль хранения на сервере:** нет БД, куки и логов.
- **Ноль `innerHTML`:** вывод через `textContent`, ссылки не кликабельны.
- **Защищённые прокси (`/api/vt`, `/api/mb`, `/api/ai`):** только POST JSON, анти-CSRF, анти-SSRF и rate limit.
- **Защита парсера:** лимиты ZIP-bomb и защита от `__proto__`.
- **Подробнее:** [SECURITY.md](../../SECURITY.md).

---

<a id="key-isolation-byok"></a>
## Изоляция ключей (BYOK)

| Режим | Где хранятся ключи | Подходит для |
| :--- | :--- | :--- |
| **Session Only** *(по умолчанию)* | `sessionStorage` вкладки | Общие ПК — удаляется при закрытии |
| **Encrypted Vault** *(опционально)* | AES-GCM-256 в `localStorage` | Личные устройства — пароль 8+ символов |

---

## Локальные тесты и деплой на Vercel

Нужен **Node.js 20+**. Запустите `npm run check && npm test`. Для Vercel импортируйте репозиторий на [vercel.com/new](https://vercel.com/new) — **переменные окружения не требуются**.

---

## Теги отката фронтенда

Предыдущие версии сохранены в GitHub: `v3-frontend-backup`, `v2-frontend-backup` и `v1-frontend-backup`.
