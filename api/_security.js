/**
 * Shared security helpers for stateless Vercel serverless API proxies.
 * Zero logging, zero storage, zero caching of user API keys or scan data.
 */

const SHA256_RE = /^[a-fA-F0-9]{64}$/;
const API_KEY_RE = /^[\x21-\x7e]{10,256}$/; // Printable ASCII, no whitespace/CR/LF
const MODEL_RE = /^gemini-[a-zA-Z0-9._-]{1,50}$/;
const ALLOWED_LANGS = new Set(["Hinglish", "English", "Hindi", "Bengali"]);

// Best-effort in-memory sliding-window rate limiter per warm serverless instance.
const RATE_BUCKETS = new Map();
const MAX_BUCKETS = 5000;

export function setSecurityHeaders(res) {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, private");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
}

export function sendJson(res, status, payload) {
  setSecurityHeaders(res);
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.statusCode = status;
  res.end(JSON.stringify(payload));
}

function getClientIp(req) {
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff.trim()) {
    return xff.split(",")[0].trim().slice(0, 64);
  }
  return String(req.socket?.remoteAddress || "unknown").slice(0, 64);
}

function checkRateLimit(ip, limit, windowMs) {
  const now = Date.now();
  if (RATE_BUCKETS.size > MAX_BUCKETS) {
    for (const [k, list] of RATE_BUCKETS.entries()) {
      const fresh = list.filter((t) => now - t < windowMs);
      if (fresh.length === 0) RATE_BUCKETS.delete(k);
      else RATE_BUCKETS.set(k, fresh);
    }
  }

  const hits = (RATE_BUCKETS.get(ip) || []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    RATE_BUCKETS.set(ip, hits);
    return false;
  }
  hits.push(now);
  RATE_BUCKETS.set(ip, hits);
  return true;
}

function isSameOrigin(req) {
  const secFetchSite = String(req.headers["sec-fetch-site"] || "").toLowerCase();
  if (secFetchSite && secFetchSite !== "same-origin" && secFetchSite !== "none") {
    return false;
  }

  const origin = req.headers.origin;
  if (!origin) return true; // Non-browser clients without Origin header

  let originHost;
  try {
    originHost = new URL(String(origin)).host.toLowerCase();
  } catch {
    return false;
  }

  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "")
    .split(",")[0]
    .trim()
    .toLowerCase();

  return Boolean(host) && originHost === host;
}

async function readJsonBody(req, maxBytes) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
      const serialized = JSON.stringify(req.body);
      if (Buffer.byteLength(serialized, "utf8") > maxBytes) {
        throw new Error("BODY_TOO_LARGE");
      }
      return req.body;
    }
    const rawStr = Buffer.isBuffer(req.body)
      ? req.body.toString("utf8")
      : String(req.body);
    if (Buffer.byteLength(rawStr, "utf8") > maxBytes) {
      throw new Error("BODY_TOO_LARGE");
    }
    return JSON.parse(rawStr);
  }

  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > maxBytes) {
      throw new Error("BODY_TOO_LARGE");
    }
    chunks.push(buf);
  }
  if (total === 0) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

/**
 * Validates method, origin/CSRF headers, content-type, rate limit, and JSON body.
 * Returns parsed body object or null if an error response was already sent.
 */
export async function guardPostJson(
  req,
  res,
  { maxBytes = 65536, rateLimit = 30, windowMs = 60_000 } = {}
) {
  setSecurityHeaders(res);

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    sendJson(res, 405, { status: "error", message: "Method not allowed" });
    return null;
  }

  if (!isSameOrigin(req)) {
    sendJson(res, 403, { status: "error", message: "Cross-origin request blocked" });
    return null;
  }

  const contentType = String(req.headers["content-type"] || "").toLowerCase();
  if (!contentType.startsWith("application/json")) {
    sendJson(res, 415, { status: "error", message: "Expected application/json" });
    return null;
  }

  const ip = getClientIp(req);
  if (!checkRateLimit(ip, rateLimit, windowMs)) {
    sendJson(res, 429, { status: "error", message: "Rate limit exceeded. Please wait a minute." });
    return null;
  }

  try {
    const body = await readJsonBody(req, maxBytes);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      sendJson(res, 400, { status: "error", message: "Invalid JSON payload" });
      return null;
    }
    return body;
  } catch (err) {
    if (err?.message === "BODY_TOO_LARGE") {
      sendJson(res, 413, { status: "error", message: "Request body too large" });
      return null;
    }
    sendJson(res, 400, { status: "error", message: "Malformed JSON payload" });
    return null;
  }
}

export function validateApiKey(rawKey) {
  if (typeof rawKey !== "string") return null;
  const key = rawKey.trim();
  if (!API_KEY_RE.test(key)) return null;
  return key;
}

export function validateSha256(rawHash) {
  if (typeof rawHash !== "string") return null;
  const hash = rawHash.trim().toLowerCase();
  if (!SHA256_RE.test(hash)) return null;
  return hash;
}

export function validateModel(rawModel) {
  if (typeof rawModel !== "string" || !rawModel.trim()) {
    return "gemini-flash-latest";
  }
  const cleaned = rawModel.trim().replace(/^models\//, "");
  if (!MODEL_RE.test(cleaned)) {
    return null;
  }
  return cleaned;
}

export function validateLang(rawLang) {
  const lang = String(rawLang || "Hinglish").trim();
  return ALLOWED_LANGS.has(lang) ? lang : "Hinglish";
}

export function stripControlChars(value, maxLen = 500) {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .slice(0, maxLen);
}
