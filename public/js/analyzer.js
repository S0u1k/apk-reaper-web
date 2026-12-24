/**
 * APK REAPER browser-side static analysis engine.
 * 100% client-side execution: APK bytes never leave the user's device.
 * Defensive heuristic analysis only — not an antivirus.
 */

import { StreamingMD5 } from "./md5.js";
import { openZip } from "./zipReader.js";
import { extractManifestInfo } from "./axml.js";

const MAX_FILE_BYTES = 250 * 1024 * 1024; // 250 MB browser RAM safety cap
const MAX_DEX_BYTES = 60_000_000;
const MAX_OTHER_BYTES = 2_000_000;
const MAX_TOTAL_SCANNED = 300_000_000;
const LATIN1 = new TextDecoder("iso-8859-1");

const PERM_LINES = [
  "READ_SMS 3 read your SMS, including OTPs",
  "RECEIVE_SMS 3 intercept incoming SMS",
  "SEND_SMS 3 send SMS that may cost money",
  "RECEIVE_MMS 2 receive MMS",
  "READ_CALL_LOG 3 read call history",
  "WRITE_CALL_LOG 2 change call history",
  "PROCESS_OUTGOING_CALLS 3 watch outgoing calls",
  "CALL_PHONE 2 place calls without asking",
  "ANSWER_PHONE_CALLS 2 answer calls",
  "READ_PHONE_STATE 2 read phone and SIM state",
  "READ_PHONE_NUMBERS 2 read your number",
  "READ_CONTACTS 2 read contacts",
  "WRITE_CONTACTS 2 change contacts",
  "GET_ACCOUNTS 1 list accounts",
  "READ_CALENDAR 1 read calendar",
  "WRITE_CALENDAR 1 change calendar",
  "CAMERA 2 use camera",
  "RECORD_AUDIO 2 use microphone",
  "ACCESS_FINE_LOCATION 2 precise location",
  "ACCESS_COARSE_LOCATION 1 rough location",
  "ACCESS_BACKGROUND_LOCATION 3 track location in background",
  "READ_EXTERNAL_STORAGE 1 read shared files",
  "WRITE_EXTERNAL_STORAGE 1 change shared files",
  "MANAGE_EXTERNAL_STORAGE 3 access all files",
  "READ_MEDIA_IMAGES 1 read photos",
  "INTERNET 0 use the network",
  "ACCESS_NETWORK_STATE 0 see network status",
  "ACCESS_WIFI_STATE 0 see Wi-Fi details",
  "CHANGE_WIFI_STATE 1 change Wi-Fi",
  "BLUETOOTH_CONNECT 1 connect Bluetooth devices",
  "NFC 1 use NFC",
  "VIBRATE 0 vibrate",
  "WAKE_LOCK 0 keep phone awake",
  "FOREGROUND_SERVICE 0 run a visible service",
  "RECEIVE_BOOT_COMPLETED 1 start after reboot",
  "SYSTEM_ALERT_WINDOW 3 draw over other apps",
  "BIND_ACCESSIBILITY_SERVICE 3 read and control the screen",
  "BIND_DEVICE_ADMIN 3 lock or wipe the device",
  "REQUEST_INSTALL_PACKAGES 3 install other apps",
  "REQUEST_DELETE_PACKAGES 2 ask to remove apps",
  "QUERY_ALL_PACKAGES 2 list every installed app",
  "PACKAGE_USAGE_STATS 2 see app usage",
  "BIND_NOTIFICATION_LISTENER_SERVICE 3 read all notifications",
  "WRITE_SETTINGS 2 change system settings",
  "DISABLE_KEYGUARD 2 disable screen lock",
  "POST_NOTIFICATIONS 0 show notifications",
  "USE_BIOMETRIC 0 use fingerprint or face",
];

export const PERMS = new Map();
for (const line of PERM_LINES) {
  const first = line.indexOf(" ");
  const second = line.indexOf(" ", first + 1);
  const name = line.slice(0, first);
  const weight = Number(line.slice(first + 1, second));
  const meaning = line.slice(second + 1);
  PERMS.set(name, [weight, meaning]);
}

const COMBOS = [
  [["READ_SMS", "INTERNET"], 15, "OTP theft pattern"],
  [["SYSTEM_ALERT_WINDOW", "BIND_ACCESSIBILITY_SERVICE"], 25, "Banking-trojan pattern"],
  [["REQUEST_INSTALL_PACKAGES", "RECEIVE_BOOT_COMPLETED"], 15, "Dropper pattern"],
  [["BIND_DEVICE_ADMIN", "INTERNET"], 15, "Remote device control pattern"],
  [["RECORD_AUDIO", "ACCESS_BACKGROUND_LOCATION"], 15, "Spyware pattern"],
];

const SIGNALS = [
  ["Dynamic code loading", 8, /DexClassLoader|InMemoryDexClassLoader/],
  ["Shell execution", 6, /Runtime;->exec|\/system\/bin\/sh/],
  ["Root tools", 6, /\/system\/xbin\/su|Superuser\.apk|magisk/],
  ["SMS sending", 8, /sendTextMessage|sendMultipartTextMessage/],
  ["Device identifiers", 3, /getDeviceId|getSubscriberId|getSimSerialNumber/],
  ["Accessibility abuse", 8, /performGlobalAction|dispatchGesture/],
  ["Device admin lock/wipe", 10, /wipeData|lockNow|resetPassword/],
  ["Ransom wording", 10, /your files (?:are|have been) encrypted|pay (?:the )?ransom/i],
  ["Telegram bot exfiltration", 15, /api\.telegram\.org\/bot/],
  ["Tunnel / dynamic DNS", 8, /ngrok\.io|ngrok-free|duckdns\.org|no-ip\.|trycloudflare\.com/],
  ["Anti-analysis", 5, /isDebuggerConnected|ro\.kernel\.qemu|frida/],
  ["Insecure TLS", 5, /ALLOW_ALL_HOSTNAME_VERIFIER|TrustAllCerts/],
  ["WebView JS bridge", 3, /addJavascriptInterface/],
  ["World-readable files", 3, /MODE_WORLD_(?:READ|WRITE)ABLE/],
  ["Keylogging hint", 8, /keylog/i],
  ["Screen capture", 5, /createScreenCaptureIntent|MediaProjection/],
  ["Miner strings", 10, /stratum\+tcp|coinhive|xmrig/],
];

const SECRETS = [
  ["Google API key", /AIza[0-9A-Za-z_\-]{35}/g],
  ["AWS access key", /AKIA[0-9A-Z]{16}/g],
  ["Stripe live key", /sk_live_[0-9a-zA-Z]{16,}/g],
  ["Slack token", /xox[baprs]-[0-9A-Za-z\-]{10,}/g],
  ["GitHub token", /gh[pousr]_[0-9A-Za-z]{36}/g],
  ["Private key", /-----BEGIN (?:RSA |EC )?PRIVATE KEY-----/g],
  ["Database URI", /(?:mongodb(?:\+srv)?|postgres(?:ql)?|mysql|redis):\/\/[^\s\x00"']+:[^\s\x00"']+@[^\s\x00"']+/g],
  ["JWT", /eyJ[\w\-]{10,}\.eyJ[\w\-]{10,}\.[\w\-]{10,}/g],
];

const URL_RE = /https?:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]{4,300}/g;
const EMAIL_RE = /(?<![\w.])[\w.+\-]{2,40}@[A-Za-z0-9\-]{2,40}\.(?:com|net|org|in|io|ru|cn)\b/g;
const NOISE_HOSTS = [
  "schemas.android.com",
  "www.w3.org",
  "ns.adobe.com",
  "xmlpull.org",
  "xml.org",
  "apache.org",
];
const RAW_IP_RE = /^(\d{1,3}\.){3}\d{1,3}$/;
const LEVEL_ORDER = { high: 0, med: 1, low: 2 };

export function maskSecret(v) {
  const s = String(v ?? "");
  if (s.length <= 8) return "****";
  return `${s.slice(0, 4)}****${s.slice(-4)}`;
}

export function sanitizeFilename(name) {
  const base = String(name ?? "app.apk").split(/[\\/]/).pop() || "app.apk";
  return base.replace(/[\u0000-\u001f\u007f]/g, "").slice(0, 180) || "app.apk";
}

function bytesToHex(buf) {
  const arr = new Uint8Array(buf);
  let hex = "";
  for (let i = 0; i < arr.length; i++) {
    hex += arr[i].toString(16).padStart(2, "0");
  }
  return hex;
}

function startsWithBytes(data, sig) {
  if (data.length < sig.length) return false;
  for (let i = 0; i < sig.length; i++) {
    if (data[i] !== sig[i]) return false;
  }
  return true;
}

function extractAsciiStrings(data, maxCount = 20) {
  const out = [];
  let cur = "";
  for (let i = 0; i < data.length; i++) {
    const b = data[i];
    if (b >= 0x20 && b <= 0x7e) {
      cur += String.fromCharCode(b);
    } else {
      if (cur.length >= 3) {
        out.push(cur);
        if (out.length >= maxCount * 4) break;
      }
      cur = "";
    }
  }
  if (cur.length >= 3) out.push(cur);
  return out;
}

function tick() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

async function computeHashes(blob) {
  // Stream MD5 in 1 MB chunks to minimize peak memory
  const md5 = new StreamingMD5();
  const chunkSize = 1 << 20;
  for (let offset = 0; offset < blob.size; offset += chunkSize) {
    const ab = await blob.slice(offset, offset + chunkSize).arrayBuffer();
    md5.update(new Uint8Array(ab));
  }
  const md5Hex = md5.digestHex();

  // Compute SHA-256 and SHA-1 using native Web Crypto API
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) {
    throw new Error("Web Crypto API is unavailable in this browser context (HTTPS required)");
  }
  const fullAb = await blob.arrayBuffer();
  const [sha256Buf, sha1Buf] = await Promise.all([
    subtle.digest("SHA-256", fullAb),
    subtle.digest("SHA-1", fullAb),
  ]);

  return {
    sha256: bytesToHex(sha256Buf),
    sha1: bytesToHex(sha1Buf),
    md5: md5Hex,
  };
}

/**
 * Analyzes an APK File/Blob entirely in-memory in the browser.
 * @param {Blob|File} file
 * @param {(msg: string) => void} log
 * @returns {Promise<object>} Report object compatible with original APK REAPER schema
 */
export async function analyseApk(file, log = () => {}) {
  if (!file || typeof file.size !== "number" || file.size === 0) {
    throw new Error("Please select a non-empty APK file");
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new Error(`APK exceeds the ${Math.round(MAX_FILE_BYTES / (1024 * 1024))} MB browser safety limit`);
  }

  const R = {
    file: sanitizeFilename(file.name),
    size: file.size,
    hashes: {},
    package: "",
    version_name: "",
    version_code: "",
    min_sdk: "",
    target_sdk: "",
    permissions: [],
    components: [],
    exported_components: [],
    flags: {},
    code_signals: [],
    secrets: [],
    urls: [],
    hosts: {},
    emails: [],
    embedded: [],
    certs: [],
    native_libs: [],
    findings: [],
    score: 0,
    verdict: "",
    online: {},
    apis_used: [],
  };

  let points = 0;
  const find = (level, title, pts = 0) => {
    points += pts;
    R.findings.push({ level, title });
  };

  log("Computing SHA-256, SHA-1, and MD5 hashes locally...");
  R.hashes = await computeHashes(file);
  await tick();

  log("Reading APK archive structure (client-side)...");
  const { entries, readEntry } = await openZip(file);

  const manifestEntry = entries.find((e) => e.filename === "AndroidManifest.xml");
  log("Parsing binary AndroidManifest.xml...");
  try {
    if (!manifestEntry) {
      throw new Error("Missing AndroidManifest.xml");
    }
    const manifestData = await readEntry(manifestEntry, 10_000_000);
    extractManifestInfo(manifestData, R);
  } catch (err) {
    find(
      "med",
      `Manifest could not be parsed (${err?.name || "Error"}); results are incomplete`,
      10
    );
  }
  await tick();

  log(`Scanning ${entries.length} archive entries for signals, secrets, and payloads...`);
  const signals = new Map();
  const urls = new Set();
  const emails = new Set();
  const secretKeys = new Set();
  let totalScanned = 0;
  let scannedCount = 0;

  for (const entry of entries) {
    const n = entry.filename;
    const low = n.toLowerCase();
    if (entry.isDir) continue;

    const isDex = /^classes\d*\.dex$/.test(n);
    if (n.startsWith("lib/") && low.endsWith(".so")) {
      R.native_libs.push(n);
    }

    const isHidden =
      !isDex &&
      (n.startsWith("assets/") ||
        n.startsWith("res/raw/") ||
        /\.(apk|dex|jar|sh|bin)$/.test(low));
    const isText =
      (n.startsWith("assets/") || n.startsWith("res/raw/") || n.startsWith("res/xml/")) &&
      /\.(txt|json|xml|js|html|properties|conf|cfg)$/.test(low);
    const isCert =
      n.startsWith("META-INF/") && /\.(rsa|dsa|ec)$/.test(low);

    if (!isDex && !isHidden && !isText && !isCert) continue;

    const limit = isDex ? MAX_DEX_BYTES : MAX_OTHER_BYTES;
    if (totalScanned > MAX_TOTAL_SCANNED || (entry.uncompressedSize > limit && !isHidden)) {
      find("med", `Not scanned (size limit): ${n}`);
      continue;
    }

    let data;
    try {
      data = await readEntry(entry, limit);
    } catch {
      find("med", `Unreadable or encrypted entry: ${n}`, 3);
      continue;
    }

    totalScanned += data.length;
    scannedCount += 1;
    if (scannedCount % 12 === 0) await tick();

    if (isHidden) {
      let kind = null;
      if (startsWithBytes(data, [0x64, 0x65, 0x78, 0x0a])) kind = "DEX";
      else if (startsWithBytes(data, [0x50, 0x4b, 0x03, 0x04])) kind = "ZIP/APK/JAR";
      else if (startsWithBytes(data, [0x7f, 0x45, 0x4c, 0x46])) kind = "ELF";
      if (kind) R.embedded.push({ file: n, type: kind });
    }

    if (isCert) {
      const allStrings = extractAsciiStrings(data, 20);
      const joined = allStrings.join(" ");
      R.certs.push({
        file: n,
        debug: joined.includes("Android Debug"),
        strings: allStrings.slice(0, 20),
      });
    }

    if (isDex || isText) {
      const t = LATIN1.decode(data);
      for (const [name, weight, rx] of SIGNALS) {
        if (!signals.has(name) && rx.test(t)) {
          signals.set(name, weight);
        }
      }
      for (const [name, rx] of SECRETS) {
        rx.lastIndex = 0;
        let match;
        let hitCount = 0;
        while ((match = rx.exec(t)) !== null && hitCount < 100) {
          secretKeys.add(`${name}\0${maskSecret(match[0])}\0${n}`);
          hitCount += 1;
        }
      }
      URL_RE.lastIndex = 0;
      let uMatch;
      let uCount = 0;
      while ((uMatch = URL_RE.exec(t)) !== null && uCount < 2000) {
        urls.add(uMatch[0]);
        uCount += 1;
      }
      EMAIL_RE.lastIndex = 0;
      let eMatch;
      let eCount = 0;
      while ((eMatch = EMAIL_RE.exec(t)) !== null && eCount < 500) {
        emails.add(eMatch[0]);
        eCount += 1;
      }
    }
  }

  log("Scoring heuristics and compiling findings...");
  const hostCounts = Object.create(null);
  const urlList = [];

  for (const u of Array.from(urls).sort()) {
    let h = "";
    try {
      h = new URL(u).hostname.toLowerCase();
    } catch {
      continue;
    }
    if (!h) continue;
    if (h === "__proto__" || h === "constructor" || h === "prototype") continue;
    if (NOISE_HOSTS.some((x) => h === x || h.endsWith(`.${x}`))) continue;

    urlList.push({
      url: u,
      host: h,
      http: u.startsWith("http://"),
      raw_ip: RAW_IP_RE.test(h),
    });
    hostCounts[h] = (hostCounts[h] || 0) + 1;
  }

  urlList.sort((a, b) => {
    if (a.raw_ip !== b.raw_ip) return a.raw_ip ? -1 : 1;
    if (a.http !== b.http) return a.http ? -1 : 1;
    return 0;
  });

  R.urls = urlList.slice(0, 500);
  R.hosts = { ...hostCounts };
  R.emails = Array.from(emails).sort().slice(0, 100);
  R.secrets = Array.from(secretKeys)
    .sort()
    .map((entry) => {
      const [type, value, filePath] = entry.split("\0");
      return { type, value, file: filePath };
    });
  R.code_signals = Array.from(signals.entries()).map(([name, weight]) => ({
    name,
    weight,
  }));

  const shortPerms = new Set();
  for (const p of R.permissions) {
    const idx = p.name.lastIndexOf(".");
    const shortName = idx >= 0 ? p.name.slice(idx + 1) : p.name;
    const isStd =
      p.name.startsWith("android.permission.") ||
      p.name.startsWith("com.android.");
    if (isStd && PERMS.has(shortName)) {
      const [w, m] = PERMS.get(shortName);
      p.weight = w;
      p.meaning = m;
    } else if (isStd) {
      p.weight = 0;
      p.meaning = "custom or less common permission";
    } else {
      p.weight = 0;
      p.meaning = "custom permission";
    }
    if (isStd) shortPerms.add(shortName);
  }

  for (const c of R.components) {
    const perm = String(c.permission || "");
    if (perm.startsWith("android.permission.BIND_")) {
      shortPerms.add(perm.slice(perm.lastIndexOf(".") + 1));
    }
  }

  const permWeightSum = R.permissions.reduce((acc, p) => acc + p.weight, 0);
  const sigWeightSum = R.code_signals.reduce((acc, s) => acc + s.weight, 0);
  points += Math.min(30, permWeightSum) + Math.min(40, sigWeightSum);

  for (const p of R.permissions) {
    if (p.weight === 3) {
      find("med", `High-impact permission: ${p.name}`);
    }
  }
  for (const [need, pts, label] of COMBOS) {
    if (need.every((k) => shortPerms.has(k))) {
      find("high", `${label} (${[...need].sort().join(" + ")})`, pts);
    }
  }
  for (const [k, v] of signals.entries()) {
    find(v >= 8 ? "high" : v >= 5 ? "med" : "low", `Code signal: ${k}`);
  }
  for (const e of R.embedded) {
    find("high", `Hidden ${e.type} payload: ${e.file}`, 10);
  }
  if (R.secrets.length > 0) {
    find(
      "med",
      `${R.secrets.length} hard-coded secret(s)`,
      Math.min(10, 4 * R.secrets.length)
    );
  }
  if (R.urls.some((u) => u.raw_ip)) {
    find("med", "Raw-IP URL present", 8);
  }
  if (R.flags.debuggable) {
    find("high", "Application is debuggable", 8);
  }
  if (R.flags.usesCleartextTraffic) {
    find("low", "Cleartext traffic allowed", 3);
  }
  if (R.flags.allowBackup) {
    find("low", "Backup allowed", 1);
  }
  if (R.exported_components.length > 0) {
    find("low", `${R.exported_components.length} exported component(s)`, 3);
  }
  if (R.certs.some((c) => c.debug)) {
    find("high", "Signed with an Android Debug certificate", 10);
  }

  R.score = Math.min(100, points);
  R.verdict = ["Low risk", "Moderate risk", "Suspicious", "Likely malicious"][
    Math.min(3, Math.floor(R.score / 25))
  ];
  R.findings.sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]);

  log(`Static analysis complete — Score ${R.score}/100 (${R.verdict})`);
  return R;
}

/**
 * Builds the sanitized summary payload sent to the AI explanation endpoint.
 * Strips raw URLs/emails/full secrets so sensitive data stays minimized.
 */
export function buildAiSummary(R) {
  const summary = {
    package: String(R.package || "").slice(0, 200),
    score: R.score,
    verdict: R.verdict,
    flags: R.flags,
    code_signals: R.code_signals,
    secrets: R.secrets,
    embedded: R.embedded,
    permissions: R.permissions.slice(0, 120).map((p) => p.name),
    findings: R.findings.slice(0, 120).map((f) => f.title),
    hosts: Object.keys(R.hosts).slice(0, 30),
  };
  return JSON.stringify(summary).slice(0, 12000);
}
