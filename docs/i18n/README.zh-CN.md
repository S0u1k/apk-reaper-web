<div align="center">

# ⬢ APK REAPER Web

**零服务端存储、纯浏览器运行的 Android APK 静态分析工具，内置 AES-GCM-256 BYOK 加密密钥库与加固无状态 API 代理。**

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

### 🌐 选择语言

[🇬🇧 English](../../README.md) · [🇧🇩 বাংলা](README.bn.md) · [🇮🇳 हिन्दी](README.hi.md) · [🇧🇷 Português](README.pt.md) · [🇪🇸 Español](README.es.md) · [🇫🇷 Français](README.fr.md) · [🇩🇪 Deutsch](README.de.md) · [🇸🇦 العربية](README.ar.md) · [🇷🇺 Русский](README.ru.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · **🇨🇳 简体中文**

</div>

---

> ⚠️ **免责声明：仅提供启发式静态分析，并非杀毒软件。请始终从可信来源获取 APK。**

## 🎬 新手视频教程

第一次使用？观看本中文配音教程，快速掌握如何获取免费 API 密钥、加密保存、扫描 APK 以及安全导出报告。

<div align="center">

[![点击观看简体中文配音视频教程](../../docs/videos/posters/tutorial-zh-CN.jpg)](../../docs/videos/tutorial-zh-CN.mp4)

**[▶️ 点击观看简体中文配音视频教程](../../docs/videos/tutorial-zh-CN.mp4)** · **[⬇️ MP4 直链播放](https://github.com/S0u1k/apk-reaper-web/raw/main/docs/videos/tutorial-zh-CN.mp4)**

</div>

---

## 在线演示

直接在电脑或安卓浏览器中打开（无需注册或安装）：

👉 **[https://apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app)**

---

## 新手分步指南（使用方法与免费 API 密钥）

离线静态扫描无需任何 API 密钥。联网查询为可选项，每位用户的密钥仅保存在各自浏览器中。

**第 1 步 — 打开网站：** 访问 [apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app)，无需登录。

**第 2 步 — 获取免费密钥（可选）：** 点击 **API Key Vault** 中的 **Get key ↗**：
  - **VirusTotal** ([virustotal.com/gui/my-apikey](https://www.virustotal.com/gui/my-apikey)) — 仅发送 SHA-256 哈希。
  - **MalwareBazaar** ([auth.abuse.ch](https://auth.abuse.ch/)) — 仅发送 SHA-256 哈希。
  - **Gemini AI** ([aistudio.google.com/apikey](https://aistudio.google.com/apikey)) — 仅发送脱敏摘要。

**第 3 步 — 选择存储模式：** **Session Only**（关闭标签即清除）或 **Encrypted Vault**（PBKDF2-SHA256 + AES-GCM-256 加密存入 `localStorage`）。

**第 4 步 — 填入并启用：** 粘贴密钥后打开对应开关；点击 **Wipe Keys** 可一键清除。

**第 5 步 — 扫描 APK：** 拖入 `.apk`（最高 250 MB）并点击 **Initiate Scan ↗**（也可先看 **Sample Report**）。

**第 6 步 — 查看与导出：** 查看 `0–100` 环形风险评分，导出 CSP 加固 **HTML**、**JSON** 或 **TXT**。

---

## 界面截图

### 桌面端首页 (1280×800)

![桌面端首页 (1280×800)](../../docs/screenshots/desktop.png)

### 扫描工作台与密钥库 (1280×800)

![扫描工作台与密钥库 (1280×800)](../../docs/screenshots/workbench.png)

### 核心能力网格 (1280×800)

![核心能力网格 (1280×800)](../../docs/screenshots/capabilities.png)

### 示例报告视图 (1280×800)

![示例报告视图 (1280×800)](../../docs/screenshots/report-sample.png)

### 安卓手机端 (412×915)

<table>
  <tr>
    <td align="center"><strong>首页与 APK 护盾</strong></td>
    <td align="center"><strong>深色 API Key Vault</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="../../docs/screenshots/android-top.png" alt="首页与 APK 护盾" width="320"></td>
    <td align="center"><img src="../../docs/screenshots/android-keys.png" alt="深色 API Key Vault" width="320"></td>
  </tr>
</table>

---

## 技术栈

| 层级 | 技术 | 作用 |
| :--- | :--- | :--- |
| 前端界面 | HTML5、Vanilla CSS3、JavaScript (ES Modules) | 零框架 Positivus 风格响应式 UI |
| APK 引擎 | `DecompressionStream`、AXML 解析器、MD5、Web Crypto API | 零上传本地解析，支持最高 250 MB |
| BYOK 密钥库 | `sessionStorage` + PBKDF2-SHA256 (310k) 与 AES-GCM-256 | 浏览器端用户密钥彻底隔离 |
| API 代理 | Vercel Serverless Functions (Node.js 20+, `fetch`) | 无状态转发 VirusTotal / MalwareBazaar / Gemini AI |
| 安全策略 | 严格 CSP、HSTS、COOP/CORP、`X-Frame-Options: DENY` | 防御 XSS、CSRF、SSRF 与点击劫持 |
| 测试与部署 | `node --test` · Vercel Edge (`vercel.json`) | 自动化测试、零运行时依赖 |

---

## 核心功能

- **100% 本地分析：** `SHA-256`/`SHA-1`/`MD5`、二进制清单、高危权限组合、DEX 特征、密钥脱敏与隐藏 `DEX`/`ZIP`/`ELF` 检测。
- **突破 4.5 MB 限制：** 浏览器直接扫描最高 **250 MB**。
- **无需登录：** 不同用户之间完全隔离。
- **可选 BYOK：** VirusTotal、MalwareBazaar 与 Gemini AI。
- **安全导出：** 带 CSP 的 **HTML**、**JSON** 和 **TXT**。

---

<a id="security--privacy"></a>
## 安全与隐私

- **零服务端存储：** 无数据库、无 Cookie、无日志。
- **零 `innerHTML`：** 全部经 `textContent` 安全渲染，URL 默认不可点击。
- **加固代理 (`/api/vt`, `/api/mb`, `/api/ai`)：** 仅 POST JSON、防 CSRF/SSRF 与频率限制。
- **解析器防护：** ZIP 炸弹字节限制与 `__proto__` 防护。
- **详情：** 请阅读 [SECURITY.md](../../SECURITY.md)。

---

<a id="key-isolation-byok"></a>
## 密钥隔离 (BYOK)

| 模式 | 存储位置 | 适用场景 |
| :--- | :--- | :--- |
| **Session Only** *(默认)* | 标签页 `sessionStorage` | 公用电脑 — 关闭即销毁 |
| **Encrypted Vault** *(可选)* | `localStorage` 内 AES-GCM-256 密文 | 个人设备 — 需 8 位以上密码解锁 |

---

## 本地测试与 Vercel 部署

需要 **Node.js 20+**。运行 `npm run check && npm test`。在 [vercel.com/new](https://vercel.com/new) 导入仓库即可部署 — **无需任何环境变量**。

---

## 前端回滚标签

历史设计已保存为 GitHub 标签：`v3-frontend-backup`、`v2-frontend-backup` 和 `v1-frontend-backup`。
