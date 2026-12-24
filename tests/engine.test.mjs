import test from "node:test";
import assert from "node:assert/strict";
import { deflateRawSync } from "node:zlib";
import { createHash } from "node:crypto";
import { EventEmitter } from "node:events";

import { md5Hex } from "../public/js/md5.js";
import { parseAxml } from "../public/js/axml.js";
import { analyseApk, buildAiSummary, maskSecret } from "../public/js/analyzer.js";
import { buildHtmlReport, buildTxtReport, escapeHtml } from "../public/js/reporter.js";
import {
  encryptAndSaveVault,
  unlockVault,
  wipeAllStoredKeys,
} from "../public/js/keyVault.js";
import {
  guardPostJson,
  validateApiKey,
  validateSha256,
  validateModel,
  validateLang,
} from "../api/_security.js";

// Build a minimal valid ZIP buffer containing stored or deflated entries.
function buildZip(files) {
  const localParts = [];
  const cdParts = [];
  let offset = 0;

  for (const { name, data, deflate = false } of files) {
    const nameBuf = Buffer.from(name, "utf8");
    const raw = Buffer.isBuffer(data) ? data : Buffer.from(data);
    const compressed = deflate ? deflateRawSync(raw) : raw;
    const method = deflate ? 8 : 0;

    const lfh = Buffer.alloc(30);
    lfh.writeUInt32LE(0x04034b50, 0);
    lfh.writeUInt16LE(20, 4);
    lfh.writeUInt16LE(0x0800, 6);
    lfh.writeUInt16LE(method, 8);
    lfh.writeUInt32LE(compressed.length, 18);
    lfh.writeUInt32LE(raw.length, 22);
    lfh.writeUInt16LE(nameBuf.length, 26);
    lfh.writeUInt16LE(0, 28);
    localParts.push(lfh, nameBuf, compressed);

    const cd = Buffer.alloc(46);
    cd.writeUInt32LE(0x02014b50, 0);
    cd.writeUInt16LE(20, 4);
    cd.writeUInt16LE(20, 6);
    cd.writeUInt16LE(0x0800, 8);
    cd.writeUInt16LE(method, 10);
    cd.writeUInt32LE(compressed.length, 20);
    cd.writeUInt32LE(raw.length, 24);
    cd.writeUInt16LE(nameBuf.length, 28);
    cd.writeUInt32LE(offset, 42);
    cdParts.push(cd, nameBuf);

    offset += lfh.length + nameBuf.length + compressed.length;
  }

  const cdBuf = Buffer.concat(cdParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(cdBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);

  return Buffer.concat([...localParts, cdBuf, eocd]);
}

// Build a minimal Android binary XML manifest with UTF-8 string pool.
function buildMinimalAxml() {
  const strings = [
    "manifest",
    "package",
    "versionName",
    "com.evil.demo",
    "1.2.3",
    "uses-sdk",
    "minSdkVersion",
    "targetSdkVersion",
    "uses-permission",
    "name",
    "android.permission.READ_SMS",
    "android.permission.INTERNET",
    "application",
    "debuggable",
    "usesCleartextTraffic",
    "receiver",
    "com.evil.demo.SmsReceiver",
    "__proto__",
  ];

  const encStrs = strings.map((s) => {
    const b = Buffer.from(s, "utf8");
    return Buffer.concat([Buffer.from([s.length, b.length]), b, Buffer.from([0])]);
  });
  const offsets = [];
  let cursor = 0;
  for (const buf of encStrs) {
    offsets.push(cursor);
    cursor += buf.length;
  }
  const poolHeaderSize = 28;
  const offsetsSize = strings.length * 4;
  const stringsStart = poolHeaderSize + offsetsSize;
  const poolData = Buffer.concat(encStrs);
  const poolSize = stringsStart + poolData.length;
  const pool = Buffer.alloc(poolSize);
  pool.writeUInt16LE(1, 0);
  pool.writeUInt16LE(poolHeaderSize, 2);
  pool.writeUInt32LE(poolSize, 4);
  pool.writeUInt32LE(strings.length, 8);
  pool.writeUInt32LE(0x100, 16); // UTF-8
  pool.writeUInt32LE(stringsStart, 20);
  offsets.forEach((o, i) => pool.writeUInt32LE(o, poolHeaderSize + i * 4));
  poolData.copy(pool, stringsStart);

  const idx = (s) => strings.indexOf(s);
  const startTag = (tag, attrs) => {
    const bodySize = 20 + attrs.length * 20;
    const buf = Buffer.alloc(16 + bodySize);
    buf.writeUInt16LE(0x102, 0);
    buf.writeUInt16LE(16, 2);
    buf.writeUInt32LE(buf.length, 4);
    buf.writeUInt32LE(0xffffffff, 16);
    buf.writeUInt32LE(idx(tag), 20);
    buf.writeUInt16LE(20, 24);
    buf.writeUInt16LE(20, 26);
    buf.writeUInt16LE(attrs.length, 28);
    attrs.forEach(([k, type, val], i) => {
      const a = 36 + i * 20;
      buf.writeUInt32LE(0xffffffff, a);
      buf.writeUInt32LE(idx(k), a + 4);
      buf.writeUInt32LE(type === 3 ? val : 0xffffffff, a + 8);
      buf.writeUInt8(type, a + 15);
      buf.writeUInt32LE(val, a + 16);
    });
    return buf;
  };
  const endTag = (tag) => {
    const buf = Buffer.alloc(24);
    buf.writeUInt16LE(0x103, 0);
    buf.writeUInt16LE(16, 2);
    buf.writeUInt32LE(24, 4);
    buf.writeUInt32LE(0xffffffff, 16);
    buf.writeUInt32LE(idx(tag), 20);
    return buf;
  };

  const chunks = [
    pool,
    startTag("manifest", [
      ["package", 3, idx("com.evil.demo")],
      ["versionName", 3, idx("1.2.3")],
      ["__proto__", 3, idx("com.evil.demo")],
    ]),
    startTag("uses-sdk", [
      ["minSdkVersion", 0x10, 23],
      ["targetSdkVersion", 0x10, 34],
    ]),
    endTag("uses-sdk"),
    startTag("uses-permission", [["name", 3, idx("android.permission.READ_SMS")]]),
    endTag("uses-permission"),
    startTag("uses-permission", [["name", 3, idx("android.permission.INTERNET")]]),
    endTag("uses-permission"),
    startTag("application", [
      ["debuggable", 0x12, 1],
      ["usesCleartextTraffic", 0x12, 1],
    ]),
    startTag("receiver", [["name", 3, idx("com.evil.demo.SmsReceiver")]]),
    endTag("receiver"),
    endTag("application"),
    endTag("manifest"),
  ];
  const body = Buffer.concat(chunks);
  const head = Buffer.alloc(8);
  head.writeUInt16LE(3, 0);
  head.writeUInt16LE(8, 2);
  head.writeUInt32LE(8 + body.length, 4);
  return Buffer.concat([head, body]);
}

function makeMockRes() {
  const headers = {};
  let resolveBody = "";
  return {
    statusCode: 200,
    headers,
    setHeader(k, v) {
      headers[k.toLowerCase()] = v;
    },
    end(str) {
      resolveBody = str || "";
    },
    getBody() {
      return resolveBody ? JSON.parse(resolveBody) : null;
    },
  };
}

function makeMockReq({ method = "POST", headers = {}, body = null } = {}) {
  const emitter = new EventEmitter();
  emitter.method = method;
  emitter.headers = {
    "content-type": "application/json",
    host: "apk-reaper.vercel.app",
    ...headers,
  };
  emitter.socket = { remoteAddress: "203.0.113.10" };
  if (body !== null) {
    emitter.body = body;
  }
  return emitter;
}

test("MD5 matches standard RFC 1321 test vectors", () => {
  const enc = new TextEncoder();
  assert.equal(md5Hex(enc.encode("")), "d41d8cd98f00b204e9800998ecf8427e");
  assert.equal(md5Hex(enc.encode("abc")), "900150983cd24fb0d6963f7d28e17f72");
  assert.equal(md5Hex(enc.encode("message digest")), "f96b697d7cb7938d525a2f31aaf161d0");
});

test("AXML parser blocks prototype pollution keys", () => {
  const axml = buildMinimalAxml();
  const events = parseAxml(axml);
  const manifestEv = events.find(([ev, tag]) => ev === "start" && tag === "manifest");
  assert.ok(manifestEv);
  assert.equal(manifestEv[2].package, "com.evil.demo");
  assert.equal(Object.prototype.hasOwnProperty.call(manifestEv[2], "__proto__"), false);
});

test("analyseApk detects manifest, combos, signals, secrets, payloads, and hashes", async () => {
  const fakeGoogleApiKey = `AIza${"A".repeat(35)}`;
  const zipBuf = buildZip([
    { name: "AndroidManifest.xml", data: buildMinimalAxml(), deflate: true },
    {
      name: "classes.dex",
      data:
        "DexClassLoader Runtime;->exec https://api.telegram.org/bot123 http://198.51.100.7/c2 " +
        fakeGoogleApiKey + " ops@example.com <script>alert(1)</script>",
      deflate: true,
    },
    {
      name: "assets/hidden.bin",
      data: Buffer.from([0x7f, 0x45, 0x4c, 0x46, 0x02, 0x01]),
      deflate: false,
    },
    {
      name: "META-INF/CERT.RSA",
      data: Buffer.from("CN=Android Debug, O=Android, C=US"),
      deflate: false,
    },
    {
      name: "lib/arm64-v8a/libnative.so",
      data: Buffer.from([0x7f, 0x45, 0x4c, 0x46]),
      deflate: false,
    },
  ]);

  const blob = new File([zipBuf], "evil<img src=x onerror=alert(1)>.apk");
  const report = await analyseApk(blob);

  assert.equal(report.hashes.sha256, createHash("sha256").update(zipBuf).digest("hex"));
  assert.equal(report.hashes.sha1, createHash("sha1").update(zipBuf).digest("hex"));
  assert.equal(report.hashes.md5, createHash("md5").update(zipBuf).digest("hex"));
  assert.equal(report.package, "com.evil.demo");
  assert.equal(report.version_name, "1.2.3");
  assert.equal(report.flags.debuggable, true);
  assert.ok(report.findings.some((f) => f.title.includes("OTP theft pattern")));
  assert.ok(report.findings.some((f) => f.title.includes("Hidden ELF payload")));
  assert.ok(report.findings.some((f) => f.title.includes("Android Debug certificate")));
  assert.ok(report.findings.some((f) => f.title.includes("Raw-IP URL present")));
  assert.equal(report.secrets.length, 1);
  assert.equal(report.secrets[0].value, maskSecret(fakeGoogleApiKey));
  assert.ok(report.score >= 75);
  assert.equal(report.verdict, "Likely malicious");

  // HTML export must escape untrusted payloads and embed strict CSP
  const htmlOut = buildHtmlReport(report);
  assert.ok(htmlOut.includes("Content-Security-Policy"));
  assert.ok(!htmlOut.includes("<img src=x onerror=alert(1)>"));
  assert.ok(!htmlOut.includes("<script>alert(1)</script>"));
  assert.ok(htmlOut.includes(escapeHtml("evil<img src=x onerror=alert(1)>.apk")));

  const txtOut = buildTxtReport(report);
  assert.ok(txtOut.includes("com.evil.demo"));

  const summary = buildAiSummary(report);
  assert.ok(summary.length <= 12000);
});

test("keyVault encrypts with AES-GCM-256 and rejects wrong passphrase or tampering", async () => {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  };
  globalThis.sessionStorage = {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
  };

  await assert.rejects(() => encryptAndSaveVault({ vt: "secret123456" }, "short"));
  await encryptAndSaveVault(
    { vt: "vt_super_secret_key_1234", mb: "mb_key_567890", ai: "AIza_fake_key_999" },
    "strong-passphrase-2026"
  );

  // Raw localStorage value must NOT contain plaintext API keys
  const rawStored = [...store.values()].join(" ");
  assert.ok(!rawStored.includes("vt_super_secret_key_1234"));
  assert.ok(!rawStored.includes("mb_key_567890"));

  const unlocked = await unlockVault("strong-passphrase-2026");
  assert.equal(unlocked.vt, "vt_super_secret_key_1234");
  assert.equal(unlocked.mb, "mb_key_567890");
  assert.equal(unlocked.ai, "AIza_fake_key_999");

  await assert.rejects(() => unlockVault("wrong-passphrase-2026"));

  wipeAllStoredKeys();
  assert.equal(store.size, 0);
});

test("API security validators block SSRF, CRLF header injection, and cross-origin CSRF", async () => {
  assert.equal(validateSha256("a".repeat(64)), "a".repeat(64));
  assert.equal(validateSha256("../../../etc/passwd"), null);
  assert.equal(validateApiKey("validKey_12345"), "validKey_12345");
  assert.equal(validateApiKey("bad\r\nX-Evil: 1"), null);
  assert.equal(validateApiKey("short"), null);
  assert.equal(validateModel(""), "gemini-flash-latest");
  assert.equal(validateModel("gemini-2.5-flash"), "gemini-2.5-flash");
  assert.equal(validateModel("https://evil.com/steal"), null);
  assert.equal(validateLang("Bengali"), "Bengali");
  assert.equal(validateLang("UnknownLang"), "Hinglish");

  // Reject GET
  const resGet = makeMockRes();
  const outGet = await guardPostJson(makeMockReq({ method: "GET" }), resGet);
  assert.equal(outGet, null);
  assert.equal(resGet.statusCode, 405);

  // Reject cross-origin Origin
  const resCors = makeMockRes();
  const outCors = await guardPostJson(
    makeMockReq({
      headers: { origin: "https://attacker.example", "sec-fetch-site": "cross-site" },
      body: { test: 1 },
    }),
    resCors
  );
  assert.equal(outCors, null);
  assert.equal(resCors.statusCode, 403);

  // Accept same-origin POST JSON
  const resOk = makeMockRes();
  const outOk = await guardPostJson(
    makeMockReq({
      headers: { origin: "https://apk-reaper.vercel.app", "sec-fetch-site": "same-origin" },
      body: { ok: true },
    }),
    resOk
  );
  assert.deepEqual(outOk, { ok: true });
  assert.equal(resOk.headers["cache-control"], "no-store, no-cache, must-revalidate, private");
});
