/**
 * Stateless VirusTotal v3 hash lookup proxy.
 * Only forwards the caller's own API key directly to VirusTotal over HTTPS.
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
    return sendJson(res, 400, { status: "error", message: "Missing or invalid VirusTotal API key format" });
  }

  try {
    const upstream = await fetch(`https://www.virustotal.com/api/v3/files/${sha256}`, {
      method: "GET",
      headers: {
        "x-apikey": apiKey,
        Accept: "application/json",
      },
      redirect: "error",
      signal: AbortSignal.timeout(25_000),
    });

    if (upstream.status === 404) {
      return sendJson(res, 200, {
        status: "not_found",
        message: "VirusTotal has never seen this file",
      });
    }

    if (!upstream.ok) {
      const messages = {
        401: "Bad or unauthorized VirusTotal API key",
        403: "Bad or unauthorized VirusTotal API key",
        429: "VirusTotal rate limit reached",
      };
      return sendJson(res, 200, {
        status: "error",
        message: messages[upstream.status] || `VirusTotal returned HTTP ${upstream.status}`,
      });
    }

    const json = await upstream.json();
    const attrs = json?.data?.attributes || {};
    const rawStats = attrs.last_analysis_stats || {};
    const stats = {};
    for (const [k, v] of Object.entries(rawStats)) {
      if (typeof v === "number" || typeof v === "string") {
        stats[stripControlChars(k, 40)] = v;
      }
    }

    const engines = [];
    const results = attrs.last_analysis_results || {};
    for (const [engine, info] of Object.entries(results)) {
      if (info && (info.category === "malicious" || info.category === "suspicious")) {
        engines.push(stripControlChars(engine, 60));
      }
      if (engines.length >= 120) break;
    }

    const label = stripControlChars(
      attrs.popular_threat_classification?.suggested_threat_label || "",
      120
    );

    return sendJson(res, 200, {
      status: "found",
      stats,
      label,
      engines,
      link: `https://www.virustotal.com/gui/file/${sha256}`,
    });
  } catch (err) {
    const isTimeout = err?.name === "TimeoutError" || err?.name === "AbortError";
    return sendJson(res, 200, {
      status: "error",
      message: isTimeout ? "VirusTotal request timed out" : "VirusTotal lookup failed",
    });
  }
}
