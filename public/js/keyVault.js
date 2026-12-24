/**
 * Browser-only BYOK (Bring Your Own Key) storage vault.
 * - Mode 1 ("session"): stores keys only in sessionStorage (cleared automatically on tab close).
 * - Mode 2 ("vault"): encrypts keys with PBKDF2-SHA256 (310,000 iterations) + AES-GCM-256
 *   using a user-chosen passphrase and stores only ciphertext + salt + iv in localStorage.
 * Keys never touch any server database, cookie, URL, or cross-user storage.
 */

const SESSION_KEY = "apk_reaper_session_keys_v1";
const VAULT_KEY = "apk_reaper_encrypted_vault_v1";
const PBKDF2_ITERATIONS = 310_000;
const EMPTY_KEYS = Object.freeze({ vt: "", mb: "", ai: "" });

const ENC = new TextEncoder();
const DEC = new TextDecoder();

function bytesToBase64(bytes) {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

function sanitizeKeys(obj) {
  return {
    vt: typeof obj?.vt === "string" ? obj.vt.trim().slice(0, 256) : "",
    mb: typeof obj?.mb === "string" ? obj.mb.trim().slice(0, 256) : "",
    ai: typeof obj?.ai === "string" ? obj.ai.trim().slice(0, 256) : "",
  };
}

async function deriveAesKey(passphrase, saltBytes) {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) {
    throw new Error("Web Crypto API unavailable (HTTPS required for encrypted vault)");
  }
  const baseKey = await subtle.importKey(
    "raw",
    ENC.encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  return await subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: saltBytes,
      iterations: PBKDF2_ITERATIONS,
      hash: "SHA-256",
    },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

export function saveSessionKeys(keys) {
  const clean = sanitizeKeys(keys);
  try {
    globalThis.sessionStorage?.setItem(SESSION_KEY, JSON.stringify(clean));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
  return clean;
}

export function loadSessionKeys() {
  try {
    const raw = globalThis.sessionStorage?.getItem(SESSION_KEY);
    if (!raw) return { ...EMPTY_KEYS };
    return sanitizeKeys(JSON.parse(raw));
  } catch {
    return { ...EMPTY_KEYS };
  }
}

export function hasEncryptedVault() {
  try {
    return Boolean(globalThis.localStorage?.getItem(VAULT_KEY));
  } catch {
    return false;
  }
}

export async function encryptAndSaveVault(keys, passphrase) {
  if (typeof passphrase !== "string" || passphrase.length < 8) {
    throw new Error("Vault passphrase must be at least 8 characters long");
  }
  const clean = sanitizeKeys(keys);
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const aesKey = await deriveAesKey(passphrase, salt);
  const plaintext = ENC.encode(JSON.stringify(clean));
  const cipherBuf = await globalThis.crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    aesKey,
    plaintext
  );
  const envelope = {
    v: 1,
    alg: "PBKDF2-SHA256+AES-GCM-256",
    iter: PBKDF2_ITERATIONS,
    salt: bytesToBase64(salt),
    iv: bytesToBase64(iv),
    ct: bytesToBase64(new Uint8Array(cipherBuf)),
  };
  globalThis.localStorage.setItem(VAULT_KEY, JSON.stringify(envelope));
  return clean;
}

export async function unlockVault(passphrase) {
  if (typeof passphrase !== "string" || !passphrase) {
    throw new Error("Enter your vault passphrase to unlock");
  }
  const raw = globalThis.localStorage?.getItem(VAULT_KEY);
  if (!raw) {
    throw new Error("No encrypted vault found in this browser");
  }
  let envelope;
  try {
    envelope = JSON.parse(raw);
  } catch {
    throw new Error("Encrypted vault data is corrupted");
  }
  if (
    envelope?.v !== 1 ||
    typeof envelope.salt !== "string" ||
    typeof envelope.iv !== "string" ||
    typeof envelope.ct !== "string"
  ) {
    throw new Error("Unsupported vault format");
  }

  const salt = base64ToBytes(envelope.salt);
  const iv = base64ToBytes(envelope.iv);
  const ct = base64ToBytes(envelope.ct);
  const iter = Number(envelope.iter);
  if (!Number.isInteger(iter) || iter < 100_000 || iter > 2_000_000) {
    throw new Error("Invalid vault key-derivation parameters");
  }

  const subtle = globalThis.crypto.subtle;
  const baseKey = await subtle.importKey(
    "raw",
    ENC.encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  const aesKey = await subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: iter, hash: "SHA-256" },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );

  try {
    const plainBuf = await subtle.decrypt({ name: "AES-GCM", iv }, aesKey, ct);
    const parsed = JSON.parse(DEC.decode(plainBuf));
    return sanitizeKeys(parsed);
  } catch {
    throw new Error("Incorrect passphrase or tampered vault data");
  }
}

export function wipeAllStoredKeys() {
  try {
    globalThis.sessionStorage?.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
  try {
    globalThis.localStorage?.removeItem(VAULT_KEY);
  } catch {
    // ignore
  }
}
