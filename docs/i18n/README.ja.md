<div align="center">

# ⬢ APK REAPER Web

**サーバー保存ゼロのブラウザ完結型Android APK静的解析ツール（AES-GCM-256 BYOKボールト＋ステートレスAPIプロキシ）。**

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

### 🌐 言語を選択

[🇬🇧 English](../../README.md) · [🇧🇩 বাংলা](README.bn.md) · [🇮🇳 हिन्दी](README.hi.md) · [🇧🇷 Português](README.pt.md) · [🇪🇸 Español](README.es.md) · [🇫🇷 Français](README.fr.md) · [🇩🇪 Deutsch](README.de.md) · [🇸🇦 العربية](README.ar.md) · [🇷🇺 Русский](README.ru.md) · **🇯🇵 日本語** · [🇰🇷 한국어](README.ko.md) · [🇨🇳 简体中文](README.zh-CN.md)

</div>

---

> ⚠️ **注意：ヒューリスティック静的解析のみであり、アンチウイルスソフトではありません。常に信頼できる提供元からAPKを入手してください。**

## 🎬 初心者向けビデオチュートリアル

初めての方へ：無料APIキーの取得、ブラウザ内暗号化、APKスキャン、レポート出力までを日本語音声付きで解説します。

<div align="center">

[![クリックして日本語ビデオチュートリアルを再生（音声付き）](../../docs/videos/previews/tutorial-ja.gif)](../../docs/videos/tutorial-ja.mp4)

**[🔊 クリックして日本語ビデオチュートリアルを再生（音声付き）](../../docs/videos/tutorial-ja.mp4)** · **[⬇️ MP4直接リンク](https://github.com/S0u1k/apk-reaper-web/raw/main/docs/videos/tutorial-ja.mp4)**

</div>

---

## ライブデモ

PCやAndroidのブラウザからそのまま利用できます（ログイン・インストール不要）：

👉 **[https://apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app)**

---

## 初心者向けステップバイステップガイド（使い方・APIキー）

オフライン解析はAPIキー不要です。オンライン照会は任意で、各ユーザーのキーは自身のブラウザ内にのみ保管されます。

**ステップ1 — サイトを開く:** [apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app) にアクセス。

**ステップ2 — 無料APIキー取得（任意）:** **API Key Vault** の **Get key ↗** をクリック：
  - **VirusTotal** ([virustotal.com/gui/my-apikey](https://www.virustotal.com/gui/my-apikey)) — SHA-256ハッシュのみ送信。
  - **MalwareBazaar** ([auth.abuse.ch](https://auth.abuse.ch/)) — SHA-256ハッシュのみ送信。
  - **Gemini AI** ([aistudio.google.com/apikey](https://aistudio.google.com/apikey)) — サニタイズ済み要約のみ送信。

**ステップ3 — 保存モード選択:** **Session Only**（タブ終了で消去）または **Encrypted Vault**（PBKDF2-SHA256 + AES-GCM-256で`localStorage`保存）。

**ステップ4 — キーを入力して有効化:** スイッチをオンにし、不要になったら **Wipe Keys** で一括消去。

**ステップ5 — APKをスキャン:** `.apk`（最大250 MB）をドロップして **Initiate Scan ↗**（体験は **Sample Report**）。

**ステップ6 — 確認・エクスポート:** `0–100` ゲージを確認し、**HTML** (CSP)・**JSON**・**TXT** で保存。

---

## スクリーンショット

### デスクトップ（1280×800）

![デスクトップ（1280×800）](../../docs/screenshots/desktop.png)

### スキャナー＆API Key Vault（1280×800）

![スキャナー＆API Key Vault（1280×800）](../../docs/screenshots/workbench.png)

### 機能一覧（1280×800）

![機能一覧（1280×800）](../../docs/screenshots/capabilities.png)

### サンプルレポート（1280×800）

![サンプルレポート（1280×800）](../../docs/screenshots/report-sample.png)

### Androidモバイル（412×915）

<table>
  <tr>
    <td align="center"><strong>ヒーロー＆APKシールド</strong></td>
    <td align="center"><strong>ダークAPI Key Vault</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="../../docs/screenshots/android-top.png" alt="ヒーロー＆APKシールド" width="320"></td>
    <td align="center"><img src="../../docs/screenshots/android-keys.png" alt="ダークAPI Key Vault" width="320"></td>
  </tr>
</table>

---

## 技術スタック

| レイヤー | 使用技術 | 役割 |
| :--- | :--- | :--- |
| フロントエンド | HTML5, Vanilla CSS3, JavaScript (ES Modules) | フレームワーク不使用のPositivus風UI |
| APKエンジン | `DecompressionStream`, AXMLパーサー, MD5, Web Crypto API | 送信ゼロで最大250 MBをローカル解析 |
| BYOKボールト | `sessionStorage` + PBKDF2-SHA256 (310k) & AES-GCM-256 | ユーザーごとのキー完全隔離 |
| APIプロキシ | Vercel Serverless Functions (Node.js 20+, `fetch`) | ステートレスなVirusTotal / MalwareBazaar / Gemini中継 |
| セキュリティ | 厳格CSP, HSTS, COOP/CORP, `X-Frame-Options: DENY` | XSS・CSRF・SSRF・クリックジャッキング対策 |
| テスト・ホスティング | `node --test` · Vercel Edge (`vercel.json`) | 自動テスト・ランタイム依存ゼロ |

---

## 主な機能

- **100%クライアント側:** `SHA-256`/`SHA-1`/`MD5`、マニフェスト解析、危険な権限コンボ、DEXシグナル、シークレットマスク、埋め込み`DEX`/`ZIP`/`ELF`検出。
- **4.5 MB制限なし:** ブラウザで **250 MB** まで解析可能。
- **ログイン不要:** ユーザー間で完全に独立。
- **任意のBYOK:** VirusTotal、MalwareBazaar、Gemini AI。
- **安全な出力:** CSP付き **HTML**、**JSON**、**TXT**。

---

<a id="security--privacy"></a>
## セキュリティとプライバシー

- **サーバー保存ゼロ:** DB・Cookie・アクセスログなし。
- **`innerHTML`ゼロ:** `textContent`描画・抽出URLは非リンク化。
- **堅牢プロキシ (`/api/vt`, `/api/mb`, `/api/ai`):** POST JSON限定、CSRF/SSRF対策・レート制限。
- **パーサー防御:** ZIP爆弾制限および`__proto__`対策。
- **詳細:** [SECURITY.md](../../SECURITY.md) を参照。

---

<a id="key-isolation-byok"></a>
## キー隔離 (BYOK)

| モード | 保存場所 | 推奨用途 |
| :--- | :--- | :--- |
| **Session Only** *(初期値)* | タブ内 `sessionStorage` | 共有PC（閉じると自動消去） |
| **Encrypted Vault** *(任意)* | `localStorage` 内 AES-GCM-256 | 個人端末（8文字以上パスフレーズ） |

---

## ローカル検証＆Vercelデプロイ

**Node.js 20+** 必須。`npm run check && npm test` を実行。Vercelは [vercel.com/new](https://vercel.com/new) からインポートするだけで完了 — **環境変数は不要**です。

---

## フロントエンド復元タグ

過去のデザインはGitHubタグに保存されています：`v3-frontend-backup`、`v2-frontend-backup`、`v1-frontend-backup`。
