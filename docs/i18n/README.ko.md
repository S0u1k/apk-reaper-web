<div align="center">

# ⬢ APK REAPER Web

**서버 저장 제로, 브라우저 기반 Android APK 정적 분석기 (AES-GCM-256 BYOK 금고 및 무상태 API 프록시).**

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

### 🌐 언어 선택

[🇬🇧 English](../../README.md) · [🇧🇩 বাংলা](README.bn.md) · [🇮🇳 हिन्दी](README.hi.md) · [🇧🇷 Português](README.pt.md) · [🇪🇸 Español](README.es.md) · [🇫🇷 Français](README.fr.md) · [🇩🇪 Deutsch](README.de.md) · [🇸🇦 العربية](README.ar.md) · [🇷🇺 Русский](README.ru.md) · [🇯🇵 日本語](README.ja.md) · **🇰🇷 한국어** · [🇨🇳 简体中文](README.zh-CN.md)

</div>

---

> ⚠️ **안내: 휴리스틱 정적 분석 전용이며 안티바이러스가 아닙니다. 항상 신뢰할 수 있는 출처에서 APK를 받으세요.**

## 🎬 초보자용 비디오 튜토리얼

처음 방문하셨나요? 무료 API 키 발급, 브라우저 금고 암호화, APK 스캔, 보고서 내보내기를 한국어 음성 영상으로 확인하세요.

<div align="center">

[![클릭하여 한국어 비디오 튜토리얼 보기 (음성 포함)](../../docs/videos/posters/tutorial-ko.jpg)](../../docs/videos/tutorial-ko.mp4)

**[▶️ 클릭하여 한국어 비디오 튜토리얼 보기 (음성 포함)](../../docs/videos/tutorial-ko.mp4)** · **[⬇️ MP4 직접 링크](https://github.com/S0u1k/apk-reaper-web/raw/main/docs/videos/tutorial-ko.mp4)**

</div>

---

## 라이브 데모

설치·로그인 없이 PC나 Android 브라우저에서 바로 여세요:

👉 **[https://apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app)**

---

## 초보자 단계별 가이드 (사용법 및 무료 API 키)

오프라인 스캔은 API 키 없이 동작합니다. 온라인 검사는 선택사항이며 모든 키는 사용자 브라우저에만 격리 보관됩니다.

**1단계 — 사이트 열기:** [apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app) 접속 (로그인 불필요).

**2단계 — 무료 API 키 발급 (선택):** **API Key Vault**에서 **Get key ↗** 클릭:
  - **VirusTotal** ([virustotal.com/gui/my-apikey](https://www.virustotal.com/gui/my-apikey)) — SHA-256 해시만 전송.
  - **MalwareBazaar** ([auth.abuse.ch](https://auth.abuse.ch/)) — SHA-256 해시만 전송.
  - **Gemini AI** ([aistudio.google.com/apikey](https://aistudio.google.com/apikey)) — 정제된 요약만 전송.

**3단계 — 저장 모드 선택:** **Session Only** (탭 종료 시 삭제) 또는 **Encrypted Vault** (PBKDF2-SHA256 + AES-GCM-256 `localStorage`).

**4단계 — 키 입력 및 켜기:** 키를 붙여넣고 스위치를 켜세요. **Wipe Keys**로 즉시 삭제 가능합니다.

**5단계 — APK 스캔:** `.apk`(최대 250 MB)를 올리고 **Initiate Scan ↗** 클릭 (체험은 **Sample Report**).

**6단계 — 확인 및 저장:** `0–100` 게이지를 확인하고 **HTML** (CSP), **JSON**, **TXT**로 내보내세요.

---

## 스크린샷

### 데스크톱 히어로 (1280×800)

![데스크톱 히어로 (1280×800)](../../docs/screenshots/desktop.png)

### 스캐너 & API Key Vault (1280×800)

![스캐너 & API Key Vault (1280×800)](../../docs/screenshots/workbench.png)

### 기능 그리드 (1280×800)

![기능 그리드 (1280×800)](../../docs/screenshots/capabilities.png)

### 샘플 보고서 (1280×800)

![샘플 보고서 (1280×800)](../../docs/screenshots/report-sample.png)

### Android 모바일 (412×915)

<table>
  <tr>
    <td align="center"><strong>히어로 & APK 실드</strong></td>
    <td align="center"><strong>다크 API Key Vault</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="../../docs/screenshots/android-top.png" alt="히어로 & APK 실드" width="320"></td>
    <td align="center"><img src="../../docs/screenshots/android-keys.png" alt="다크 API Key Vault" width="320"></td>
  </tr>
</table>

---

## 기술 스택

| 계층 | 기술 | 역할 |
| :--- | :--- | :--- |
| 프론트엔드 | HTML5, Vanilla CSS3, JavaScript (ES Modules) | 프레임워크 없는 Positivus 스타일 UI |
| APK 엔진 | `DecompressionStream`, AXML 파서, MD5, Web Crypto API | 업로드 없이 250 MB 로컬 분석 |
| BYOK 금고 | `sessionStorage` + PBKDF2-SHA256 (310k) & AES-GCM-256 | 사용자별 키 완벽 격리 |
| API 프록시 | Vercel Serverless Functions (Node.js 20+, `fetch`) | 무상태 VirusTotal / MalwareBazaar / Gemini 중계 |
| 보안 | 엄격한 CSP, HSTS, COOP/CORP, `X-Frame-Options: DENY` | XSS·CSRF·SSRF·클릭재킹 방어 |
| 테스트 & 배포 | `node --test` · Vercel Edge (`vercel.json`) | 자동화 테스트 및 런타임 의존성 0개 |

---

## 주요 기능

- **100% 클라이언트 실행:** `SHA-256`/`SHA-1`/`MD5`, 바이너리 매니페스트, 위험 권한 조합, DEX 시그널, 비밀키 마스킹, 숨겨진 `DEX`/`ZIP`/`ELF` 탐지.
- **4.5 MB 제한 없음:** **250 MB**까지 브라우저에서 직접 스캔.
- **로그인 불필요:** 사용자 간 데이터 완전 분리.
- **선택형 BYOK:** VirusTotal, MalwareBazaar, Gemini AI.
- **안전한 내보내기:** CSP 적용 **HTML**, **JSON**, **TXT**.

---

<a id="security--privacy"></a>
## 보안 및 개인정보 보호

- **서버 저장 제로:** DB, 쿠키, 로그 없음.
- **`innerHTML` 제로:** `textContent` 렌더링 및 URL 클릭 방지.
- **강화된 프록시 (`/api/vt`, `/api/mb`, `/api/ai`):** POST JSON 전용, CSRF/SSRF 방어, 속도 제한.
- **파서 보호:** ZIP 폭탄 제한 및 `__proto__` 방어.
- **자세히 보기:** [SECURITY.md](../../SECURITY.md).

---

<a id="key-isolation-byok"></a>
## 키 격리 (BYOK)

| 모드 | 저장 위치 | 추천 환경 |
| :--- | :--- | :--- |
| **Session Only** *(기본)* | 탭 `sessionStorage` | 공용 기기 — 닫으면 삭제 |
| **Encrypted Vault** *(선택)* | `localStorage` 내 AES-GCM-256 | 개인 기기 — 8자 이상 암호 |

---

## 로컬 테스트 및 Vercel 배포

**Node.js 20+** 필요. `npm run check && npm test` 실행. Vercel은 [vercel.com/new](https://vercel.com/new)에서 기본 설정으로 가져오면 끝 — **환경변수가 필요 없습니다**.

---

## 프론트엔드 롤백 태그

이전 버전이 GitHub 태그에 보관되어 있습니다: `v3-frontend-backup`, `v2-frontend-backup`, `v1-frontend-backup`.
