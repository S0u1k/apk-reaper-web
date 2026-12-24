/**
 * Stateless MalwareBazaar hash lookup proxy.
 * Only forwards the caller's own Auth-Key directly to abuse.ch over HTTPS.
 * Never logs, stores, caches, or echoes API keys.
 */

import {
  guardPostJson,
  sendJson,
  validateApiKey,
  validateSha256,
  stripControlChars,
} from "./_security.js";

export default async function handler(req, res) {
  const body = await guardPostJson(req, res, {
    maxBytes: 4096,
    rateLimit: 20,
    windowMs: 60_000,
  });
  if (!body) return;

  const sha256 = validateSha256(body.sha256);
  const apiKey = validateApiKey(body.apiKey);

  if (!sha256) {
    return sendJson(res, 400, { status: "error", message: "Invalid SHA-256 hash" });
  }
  if (!apiKey) {
    return sendJson(res, 400, { status: "error", message: "Missing or invalid MalwareBazaar Auth-Key format" });
  }

  try {
    const form = new URLSearchParams({
      query: "get_info",
      hash: sha256,
    });

    const upstream = await fetch("https://mb-api.abuse.ch/api/v1/", {
      method: "POST",
      headers: {
        "Auth-Key": apiKey,
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body: form.toString(),
      redirect: "error",
      signal: AbortSignal.timeout(25_000),
    });

    if (!upstream.ok) {
      return sendJson(res, 200, {
        status: "error",
        message: `MalwareBazaar returned HTTP ${upstream.status} (check Auth-Key)`,
      });
    }

    const json = await upstream.json();
    const q = stripControlChars(json?.query_status || "unknown", 60);

    if (q === "ok" && Array.isArray(json?.data) && json.data.length > 0) {
      const d = json.data[0] || {};
      const tags = Array.isArray(d.tags)
        ? d.tags.slice(0, 30).map((t) => stripControlChars(t, 40))
        : [];
      return sendJson(res, 200, {
        status: "found",
        signature: stripControlChars(d.signature || "", 100),
        first_seen: stripControlChars(d.first_seen || "", 60),
        tags,
      });
    }

    return sendJson(res, 200, {
      status: q === "hash_not_found" ? "not_found" : "error",
      message: q === "hash_not_found" ? "Hash not found in MalwareBazaar" : q,
    });
  } catch (err) {
    const isTimeout = err?.name === "TimeoutError" || err?.name === "AbortError";
    return sendJson(res, 200, {
      status: "error",
      message: isTimeout ? "MalwareBazaar request timed out" : "MalwareBazaar lookup failed",
    });
  }
}
