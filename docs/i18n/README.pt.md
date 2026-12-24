<div align="center">

# ⬢ APK REAPER Web

**Analisador estático de APKs Android 100% no navegador, sem armazenamento no servidor, com cofre BYOK criptografado e proxies stateless.**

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

[🇬🇧 English](../../README.md) · [🇧🇩 বাংলা](README.bn.md) · [🇮🇳 हिन्दी](README.hi.md) · **🇧🇷 Português** · [🇪🇸 Español](README.es.md) · [🇫🇷 Français](README.fr.md) · [🇩🇪 Deutsch](README.de.md) · [🇸🇦 العربية](README.ar.md) · [🇷🇺 Русский](README.ru.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇨🇳 简体中文](README.zh-CN.md)

</div>

---

> ⚠️ **Aviso: apenas análise estática heurística — não é um antivírus. Pode não detectar malware ofuscado e pode alertar sobre apps legítimos. Sempre verifique a origem dos APKs.**

## 🎬 Tutorial em Vídeo para Iniciantes

Primeira vez aqui? Assista a este vídeo narrado em Português explicando como obter chaves API gratuitas, protegê-las no cofre, escanear um APK e exportar o relatório.

<div align="center">

[![Clique para assistir ao tutorial em vídeo em Português (com narração)](../../docs/videos/previews/tutorial-pt.gif)](../../docs/videos/tutorial-pt.mp4)

**[🔊 Clique para assistir ao tutorial em vídeo em Português (com narração)](../../docs/videos/tutorial-pt.mp4)** · **[⬇️ Link direto do MP4](https://github.com/S0u1k/apk-reaper-web/raw/main/docs/videos/tutorial-pt.mp4)**

</div>

---

## Demo ao Vivo

Abra direto no navegador do computador ou Android (sem cadastro ou instalação):

👉 **[https://apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app)**

---

## Guia Passo a Passo para Iniciantes (Uso e Chaves API Grátis)

A análise funciona 100% offline sem chaves. As verificações online (VirusTotal, MalwareBazaar, Gemini AI) são opcionais — cada visitante usa suas próprias chaves dentro do próprio navegador.

**Passo 1 — Abra o app:** Acesse [apk-reaper-web.vercel.app](https://apk-reaper-web.vercel.app). Não exige login.

**Passo 2 — Obtenha chaves grátis (Opcional):** No cartão escuro **API Key Vault**, clique em **Get key ↗**:
  - **VirusTotal** ([virustotal.com/gui/my-apikey](https://www.virustotal.com/gui/my-apikey)) — envia apenas o hash SHA-256.
  - **MalwareBazaar** ([auth.abuse.ch](https://auth.abuse.ch/)) — envia apenas o hash SHA-256.
  - **Gemini AI** ([aistudio.google.com/apikey](https://aistudio.google.com/apikey)) — envia apenas um resumo higienizado.

**Passo 3 — Escolha o modo do cofre:**
  - **Session Only (padrão):** ideal para PCs compartilhados — apaga automaticamente ao fechar a aba.
  - **Encrypted Vault:** crie uma senha de 8+ caracteres e clique em **Encrypt & Save** (PBKDF2-SHA256 + AES-GCM-256 no `localStorage`).

**Passo 4 — Cole e ative:** Cole cada chave, ligue o botão correspondente e use **Wipe Keys** quando quiser apagar tudo.

**Passo 5 — Analise um APK:** Arraste um arquivo `.apk` (até 250 MB) e clique em **Initiate Scan ↗** (ou clique em **Sample Report** para testar).

**Passo 6 — Leia e exporte:** Veja o medidor `0–100`, filtre por severidade, copie hashes e baixe **HTML** seguro, **JSON** ou **TXT**.

---

## Capturas de Tela

### Hero Desktop (1280×800)

![Hero Desktop (1280×800)](../../docs/screenshots/desktop.png)

### Workbench e API Key Vault (1280×800)

![Workbench e API Key Vault (1280×800)](../../docs/screenshots/workbench.png)

### Grade de Recursos (1280×800)

![Grade de Recursos (1280×800)](../../docs/screenshots/capabilities.png)

### Relatório de Exemplo (1280×800)

![Relatório de Exemplo (1280×800)](../../docs/screenshots/report-sample.png)

### Celular Android (412×915)

<table>
  <tr>
    <td align="center"><strong>Hero e Escudo APK</strong></td>
    <td align="center"><strong>API Key Vault Escuro</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="../../docs/screenshots/android-top.png" alt="Hero e Escudo APK" width="320"></td>
    <td align="center"><img src="../../docs/screenshots/android-keys.png" alt="API Key Vault Escuro" width="320"></td>
  </tr>
</table>

---

## Stack Tecnológica

| Camada | Tecnologias | Função |
| :--- | :--- | :--- |
| Frontend UI | HTML5, CSS3 Vanilla, JavaScript (ES Modules) | Interface responsiva estilo Positivus sem frameworks |
| Motor APK | `DecompressionStream`, parser AXML, MD5, Web Crypto API | Análise local até 250 MB sem upload |
| Cofre BYOK | `sessionStorage` + PBKDF2-SHA256 (310k) e AES-GCM-256 | Isolamento total das chaves no navegador |
| Proxies API | Vercel Serverless Functions (Node.js 20+, `fetch`) | Relay stateless para VirusTotal, MalwareBazaar e Gemini AI |
| Segurança | CSP estrito, HSTS, COOP/CORP, `X-Frame-Options: DENY` | Proteção contra XSS, CSRF, SSRF e clickjacking |
| Testes & Deploy | `node --test` · Vercel Edge (`vercel.json`) | Suite automatizada e zero dependências de runtime |

---

## Recursos

- **100% Client-Side:** hashes `SHA-256`, `SHA-1`, `MD5`, manifest binário, permissões combinadas, sinais DEX, segredos mascarados e payloads `DEX`/`ZIP`/`ELF`.
- **Sem limite de 4.5 MB:** analise APKs de até **250 MB** no navegador.
- **Sem login:** nenhum usuário vê arquivos ou chaves de outro.
- **Verificações BYOK opcionais:** VirusTotal, MalwareBazaar e Gemini AI.
- **Exportação segura:** relatórios **HTML** com CSP, **JSON** e **TXT**.

---

<a id="security--privacy"></a>
## Segurança e Privacidade

- **Zero armazenamento no servidor:** sem banco de dados, cookies ou logs.
- **Zero `innerHTML`:** todos os dados são renderizados via `textContent` e URLs não são clicáveis.
- **Proxies reforçados (`/api/vt`, `/api/mb`, `/api/ai`):** apenas POST JSON, anti-CSRF, anti-SSRF, timeouts e rate limit.
- **Proteções de parser:** limites contra ZIP-bomb e `__proto__`.
- **Detalhes:** consulte [SECURITY.md](../../SECURITY.md).

---

<a id="key-isolation-byok"></a>
## Isolamento de Chaves (BYOK)

| Modo | Onde ficam as chaves | Recomendado para |
| :--- | :--- | :--- |
| **Session Only** *(padrão)* | `sessionStorage` da aba | Dispositivos compartilhados — apaga ao fechar |
| **Encrypted Vault** *(opcional)* | AES-GCM-256 no `localStorage` | Uso pessoal — protegido por senha de 8+ chars |

---

## Testes Locais e Deploy na Vercel

Requer **Node.js 20+**. Execute `npm run check && npm test`. Na Vercel, importe em [vercel.com/new](https://vercel.com/new) com configurações padrão — **nenhuma variável de ambiente é necessária**.

---

## Tags de Rollback do Frontend

Versões anteriores salvas no GitHub: `v3-frontend-backup`, `v2-frontend-backup` e `v1-frontend-backup`.
