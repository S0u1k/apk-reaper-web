/**
 * Hardened Android Binary XML (AXML) parser.
 * Port of apk_scanner.py parse_axml & manifest_info with strict bounds and DoS guards.
 */

const RES = new Map([
  [0x01010003, "name"],
  [0x01010010, "exported"],
  [0x01010006, "permission"],
  [0x0101000f, "debuggable"],
  [0x01010280, "allowBackup"],
  [0x010104ec, "usesCleartextTraffic"],
  [0x0101020c, "minSdkVersion"],
  [0x01010270, "targetSdkVersion"],
  [0x0101021b, "versionCode"],
  [0x0101021c, "versionName"],
]);

const MAX_STRINGS = 100_000;
const MAX_EVENTS = 50_000;
const MAX_ATTRS = 500;
const UTF8_DECODER = new TextDecoder("utf-8", { fatal: false });
const UTF16_DECODER = new TextDecoder("utf-16le", { fatal: false });

export function parseAxml(bytes) {
  if (!(bytes instanceof Uint8Array) || bytes.length < 8) {
    throw new Error("not a binary manifest");
  }
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const len = bytes.length;

  const u16 = (o) => {
    if (o < 0 || o + 2 > len) return 0;
    return dv.getUint16(o, true);
  };
  const u32 = (o) => {
    if (o < 0 || o + 4 > len) return 0;
    return dv.getUint32(o, true);
  };

  if (u16(0) !== 3) {
    throw new Error("not a binary manifest");
  }

  const strings = [];
  let resmap = [];
  const out = [];
  const getStr = (i) => (i >= 0 && i < strings.length ? strings[i] : "");

  let pos = 8;
  while (pos + 8 <= len && out.length < MAX_EVENTS) {
    const kind = u16(pos);
    const head = u16(pos + 2);
    const size = u32(pos + 4);
    if (size < 8 || pos + size > len) break;

    if (kind === 1) {
      // String pool chunk
      if (head < 28 || pos + 24 > len) {
        pos += size;
        continue;
      }
      const strCount = Math.min(u32(pos + 8), MAX_STRINGS);
      const flags = u32(pos + 16);
      const isUtf8 = (flags & 0x100) !== 0;
      const stringsStart = pos + u32(pos + 20);

      for (let i = 0; i < strCount; i++) {
        const offsetPos = pos + head + 4 * i;
        if (offsetPos + 4 > pos + size) break;
        let o = stringsStart + u32(offsetPos);
        if (o < 0 || o >= len) {
          strings.push("");
          continue;
        }
        if (isUtf8) {
          o += (bytes[o] & 0x80) ? 2 : 1;
          if (o >= len) {
            strings.push("");
            continue;
          }
          let n = bytes[o++];
          if (n & 0x80) {
            if (o >= len) {
              strings.push("");
              continue;
            }
            n = ((n & 0x7f) << 8) | bytes[o++];
          }
          const end = Math.min(o + n, len);
          strings.push(UTF8_DECODER.decode(bytes.subarray(o, end)));
        } else {
          if (o + 2 > len) {
            strings.push("");
            continue;
          }
          let n = u16(o);
          o += 2;
          if (n & 0x8000) {
            if (o + 2 > len) {
              strings.push("");
              continue;
            }
            n = ((n & 0x7fff) << 16) | u16(o);
            o += 2;
          }
          const byteLen = Math.min(2 * n, len - o);
          strings.push(UTF16_DECODER.decode(bytes.subarray(o, o + Math.max(0, byteLen))));
        }
      }
    } else if (kind === 0x180) {
      // Resource map chunk
      resmap = [];
      for (let off = 8; off + 4 <= size; off += 4) {
        resmap.push(u32(pos + off));
      }
    } else if (kind === 0x102) {
      // Start element
      const base = pos + head;
      if (base + 20 > pos + size) {
        pos += size;
        continue;
      }
      const attrStart = u16(base + 8);
      const attrSize = u16(base + 10) || 20;
      const attrCount = Math.min(u16(base + 12), MAX_ATTRS);
      const attrs = Object.create(null);

      for (let i = 0; i < attrCount; i++) {
        const a = base + attrStart + i * attrSize;
        if (a + 20 > pos + size) break;
        const ni = u32(a + 4);
        const raw = u32(a + 8);
        const typ = bytes[a + 15];
        const val = u32(a + 16);
        const resId = ni < resmap.length ? resmap[ni] : 0;
        const key = RES.get(resId) || getStr(ni);
        if (!key || key === "__proto__" || key === "constructor" || key === "prototype") {
          continue;
        }
        if (typ === 3) {
          attrs[key] = getStr(raw !== 0xffffffff ? raw : val);
        } else if (typ === 0x12) {
          attrs[key] = val !== 0;
        } else if (typ === 1) {
          attrs[key] = `@0x${val.toString(16).padStart(8, "0")}`;
        } else {
          attrs[key] = val;
        }
      }

      out.push(["start", getStr(u32(base + 4)), attrs]);
    } else if (kind === 0x103) {
      // End element
      const base = pos + head;
      if (base + 8 <= pos + size) {
        out.push(["end", getStr(u32(base + 4)), null]);
      }
    }

    pos += size;
  }

  return out;
}

export function extractManifestInfo(data, R) {
  let comp = null;
  for (const [ev, tag, a] of parseAxml(data)) {
    if (ev === "end") {
      if (comp && tag === comp.type) comp = null;
      continue;
    }
    if (tag === "manifest") {
      R.package = String(a.package ?? "");
      R.version_name = String(a.versionName ?? "");
      R.version_code = a.versionCode ?? "";
    } else if (tag === "uses-sdk") {
      R.min_sdk = a.minSdkVersion ?? "";
      R.target_sdk = a.targetSdkVersion ?? "";
    } else if (tag.startsWith("uses-permission")) {
      R.permissions.push({ name: String(a.name ?? "") });
    } else if (tag === "application") {
      R.flags = {
        debuggable: a.debuggable ?? null,
        allowBackup: a.allowBackup ?? null,
        usesCleartextTraffic: a.usesCleartextTraffic ?? null,
      };
    } else if (
      tag === "activity" ||
      tag === "service" ||
      tag === "receiver" ||
      tag === "provider"
    ) {
      comp = {
        type: tag,
        name: String(a.name ?? ""),
        exported: a.exported ?? null,
        permission: String(a.permission ?? ""),
        actions: [],
      };
      R.components.push(comp);
    } else if (tag === "action" && comp) {
      comp.actions.push(String(a.name ?? ""));
    }
  }

  for (const c of R.components) {
    if (c.exported === null || c.exported === undefined) {
      c.exported = c.actions.length > 0;
    }
  }
  R.exported_components = R.components.filter(
    (c) => c.exported && !c.actions.includes("android.intent.action.MAIN")
  );
}
