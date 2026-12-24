/**
 * APK REAPER Web main controller.
 * - Zero innerHTML, zero inline handlers, strict CSP compliance.
 * - Runs static APK analysis 100% locally in the browser.
 * - Calls stateless /api/* proxies ONLY when user opts in with their own API keys.
 */

import { analyseApk, buildAiSummary } from "./analyzer.js";
import {
  saveSessionKeys,
  loadSessionKeys,
  hasEncryptedVault,
  encryptAndSaveVault,
  unlockVault,
  wipeAllStoredKeys,
} from "./keyVault.js";
import {
  renderReportDom,
  buildHtmlReport,
  buildTxtReport,
  downloadBlob,
} from "./reporter.js";

const $ = (id) => document.getElementById(id);

let selectedFile = null;
let lastReport = null;

function showView(viewId) {
  $("view-home").hidden = viewId !== "home";
  $("view-scan").hidden = viewId !== "scan";
  $("view-results").hidden = viewId !== "results";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setHomeError(msg) {
  const el = $("home-error");
  if (!msg) {
    el.hidden = true;
    el.textContent = "";
    return;
  }
  el.textContent = msg;
  el.hidden = false;
}

function setVaultStatus(msg, isError = false) {
  const el = $("vault-status");
  el.textContent = msg;
  el.classList.toggle("is-error", isError);
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function pickFile(file) {
  if (!file) return;
  selectedFile = file;
  $("drop-zone").classList.add("has-file");
  $("drop-title").textContent = `Selected: ${file.name}`;
  $("drop-sub").textContent = `${formatBytes(file.size)} — ready for local browser analysis`;
  setHomeError("");
}

function readKeyInputs() {
  return {
    vt: $("key-vt").value.trim(),
    mb: $("key-mb").value.trim(),
    ai: $("key-ai").value.trim(),
  };
}

function writeKeyInputs(keys) {
  $("key-vt").value = keys.vt || "";
  $("key-mb").value = keys.mb || "";
  $("key-ai").value = keys.ai || "";
}

function selectedStorageMode() {
  const checked = document.querySelector('input[name="storage-mode"]:checked');
  return checked ? checked.value : "session";
}

function updateVaultControls() {
  const mode = selectedStorageMode();
  const isVault = mode === "vault";
  document.querySelectorAll(".seg-option").forEach((label) => {
    const input = label.querySelector('input[name="storage-mode"]');
    label.classList.toggle("is-active", Boolean(input && input.checked));
  });
  $("vault-controls").hidden = !isVault;
  if (isVault) {
    setVaultStatus(
      hasEncryptedVault()
        ? "Encrypted vault detected. Enter passphrase to unlock or overwrite keys."
        : "Enter your keys and a passphrase (8+ chars), then select Encrypt & Save."
    );
  } else {
    setVaultStatus("Session mode: keys live only in this tab and clear when closed.");
  }
}

function persistSessionIfActive() {
  if (selectedStorageMode() === "session") {
    saveSessionKeys(readKeyInputs());
  }
}

function utcTimestamp() {
  return new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";
}

function maskKeyForReport(key, includeSuffix) {
  if (!key) return "-";
  if (!includeSuffix) return "****";
  return `****${key.slice(-4)}`;
}

async function callProxy(endpoint, payload) {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "omit",
    cache: "no-store",
    referrerPolicy: "no-referrer",
    body: JSON.stringify(payload),
  });
  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error(`HTTP ${res.status}`);
  }
  if (!res.ok) {
    return { status: "error", message: data?.message || `HTTP ${res.status}` };
  }
  return data;
}

async function runOnlineEnrichment(R, log) {
  const keys = readKeyInputs();
  const includeSuffix = $("opt-mask-suffix").checked;
  const model = $("opt-model").value.trim();
  const lang = $("opt-lang").value;

  const services = [
    { sid: "vt", name: "VirusTotal", purpose: "Hash reputation" },
    { sid: "mb", name: "MalwareBazaar", purpose: "Known-malware lookup" },
    { sid: "ai", name: "AI", purpose: "Explanation and suggestions" },
  ];

  for (const svc of services) {
    const enabled = $(`opt-${svc.sid}`).checked;
    const key = keys[svc.sid];
    const row = {
      service: svc.name,
      purpose: svc.purpose,
      key: maskKeyForReport(key, includeSuffix),
      time: "-",
      status: "not used",
    };
    R.apis_used.push(row);

    if (!enabled) continue;
    if (!key) {
      row.status = "skipped";
      log(`${svc.name}: skipped (no API key entered)`);
      continue;
    }

    row.time = utcTimestamp();
    log(`Querying ${svc.name} via stateless proxy...`);

    let result;
    try {
      if (svc.sid === "vt") {
        result = await callProxy("/api/vt", { sha256: R.hashes.sha256, apiKey: key });
      } else if (svc.sid === "mb") {
        result = await callProxy("/api/mb", { sha256: R.hashes.sha256, apiKey: key });
      } else {
        result = await callProxy("/api/ai", {
          apiKey: key,
          model,
          lang,
          summary: buildAiSummary(R),
        });
      }
    } catch (err) {
      result = { status: "error", message: `Request failed: ${err?.message || "network error"}` };
    }

    R.online[svc.sid] = result;
    row.status = result.status || "error";
    log(`${svc.name}: ${row.status}`);
  }
}

function handleExport(format) {
  if (!lastReport) return;
  if (format === "json") {
    downloadBlob(
      JSON.stringify(lastReport, null, 2),
      "apk-report.json",
      "application/json;charset=utf-8"
    );
  } else if (format === "html") {
    downloadBlob(
      buildHtmlReport(lastReport),
      "apk-report.html",
      "text/html;charset=utf-8"
    );
  } else if (format === "txt") {
    downloadBlob(
      buildTxtReport(lastReport),
      "apk-report.txt",
      "text/plain;charset=utf-8"
    );
  }
}

function resetScanner() {
  lastReport = null;
  selectedFile = null;
  $("apk-file").value = "";
  $("drop-zone").classList.remove("has-file");
  $("drop-title").textContent = "Drop an APK file here or browse";
  $("drop-sub").textContent = "Analyzed locally on your CPU. Nothing leaves this device.";
  $("scan-error-actions").hidden = true;
  setHomeError("");
  showView("home");
}

function bindEvents() {
  const dropZone = $("drop-zone");
  const fileInput = $("apk-file");

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) pickFile(file);
  });

  dropZone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput.click();
    }
  });

  dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("drag-over");
  });

  dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("drag-over");
  });

  dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("drag-over");
    const file = e.dataTransfer?.files?.[0];
    if (file) pickFile(file);
  });

  // Show/hide API key toggles
  document.querySelectorAll(".toggle-vis").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const input = $(targetId);
      if (!input) return;
      const reveal = input.type === "password";
      input.type = reveal ? "text" : "password";
      btn.textContent = reveal ? "Hide" : "Show";
    });
  });

  // Auto-save keys to sessionStorage when in session mode
  for (const id of ["key-vt", "key-mb", "key-ai"]) {
    $(id).addEventListener("input", persistSessionIfActive);
  }

  // Storage mode radios
  document.querySelectorAll('input[name="storage-mode"]').forEach((radio) => {
    radio.addEventListener("change", updateVaultControls);
  });

  $("btn-lock-vault").addEventListener("click", async () => {
    const pass = $("vault-pass").value;
    try {
      await encryptAndSaveVault(readKeyInputs(), pass);
      $("vault-pass").value = "";
      setVaultStatus("Keys encrypted with AES-GCM-256 and saved locally in this browser.");
    } catch (err) {
      setVaultStatus(err?.message || "Failed to encrypt vault", true);
    }
  });

  $("btn-unlock-vault").addEventListener("click", async () => {
    const pass = $("vault-pass").value;
    try {
      const keys = await unlockVault(pass);
      writeKeyInputs(keys);
      $("vault-pass").value = "";
      setVaultStatus("Encrypted vault unlocked into memory.");
    } catch (err) {
      setVaultStatus(err?.message || "Failed to unlock vault", true);
    }
  });

  $("btn-wipe-keys").addEventListener("click", () => {
    wipeAllStoredKeys();
    writeKeyInputs({ vt: "", mb: "", ai: "" });
    $("vault-pass").value = "";
    for (const id of ["opt-vt", "opt-mb", "opt-ai"]) $(id).checked = false;
    setVaultStatus("All stored keys wiped from sessionStorage, localStorage, and memory.");
  });

  $("btn-back-home").addEventListener("click", () => {
    $("scan-error-actions").hidden = true;
    showView("home");
  });

  $("btn-scan").addEventListener("click", async () => {
    if (!selectedFile) {
      setHomeError("Please select an APK file first.");
      return;
    }

    setHomeError("");
    persistSessionIfActive();
    showView("scan");
    $("scan-error-actions").hidden = true;

    const logEl = $("scan-log");
    logEl.textContent = "";
    const log = (msg) => {
      logEl.textContent += `> ${msg}\n`;
      logEl.scrollTop = logEl.scrollHeight;
    };

    try {
      const report = await analyseApk(selectedFile, log);
      await runOnlineEnrichment(report, log);
      lastReport = report;
      renderReportDom($("view-results"), report, {
        onExport: handleExport,
        onReset: resetScanner,
      });
      showView("results");
    } catch (err) {
      log(`ERROR: ${err?.message || "Scan failed. Is this a valid APK?"}`);
      $("scan-error-actions").hidden = false;
    }
  });
}

function init() {
  // Restore session-only keys if present in this tab
  const sessionKeys = loadSessionKeys();
  writeKeyInputs(sessionKeys);
  if (hasEncryptedVault()) {
    setVaultStatus(
      "Session mode active. An encrypted vault also exists in this browser — switch to Encrypted Vault to unlock it."
    );
  } else {
    updateVaultControls();
  }
  bindEvents();
}

init();
