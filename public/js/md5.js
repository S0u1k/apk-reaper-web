/**
 * Zero-dependency streaming RFC 1321 MD5 implementation.
 * Used exclusively for non-cryptographic malware lookup hash parity (VirusTotal / MalwareBazaar).
 * SHA-256 and SHA-1 are computed using native Web Crypto API.
 */

const K = new Uint32Array(64);
const S = [
  7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
  5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
  4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
  6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
];

for (let i = 0; i < 64; i++) {
  K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0;
}

function toHexLE(word) {
  let out = "";
  for (let i = 0; i < 4; i++) {
    out += ((word >>> (i * 8)) & 0xff).toString(16).padStart(2, "0");
  }
  return out;
}

export class StreamingMD5 {
  constructor() {
    this.h0 = 0x67452301;
    this.h1 = 0xefcdab89;
    this.h2 = 0x98badcfe;
    this.h3 = 0x10325476;
    this.buffer = new Uint8Array(64);
    this.bufferLen = 0;
    this.totalBytes = 0n;
    this.m = new Uint32Array(16);
    this.finalized = false;
  }

  _processBlock(block, offset) {
    const m = this.m;
    for (let i = 0; i < 16; i++) {
      const idx = offset + i * 4;
      m[i] =
        (block[idx] |
          (block[idx + 1] << 8) |
          (block[idx + 2] << 16) |
          (block[idx + 3] << 24)) >>>
        0;
    }

    let a = this.h0;
    let b = this.h1;
    let c = this.h2;
    let d = this.h3;

    for (let i = 0; i < 64; i++) {
      let f, g;
      if (i < 16) {
        f = (b & c) | (~b & d);
        g = i;
      } else if (i < 32) {
        f = (d & b) | (~d & c);
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        f = b ^ c ^ d;
        g = (3 * i + 5) % 16;
      } else {
        f = c ^ (b | ~d);
        g = (7 * i) % 16;
      }

      const temp = d;
      d = c;
      c = b;
      const sum = (a + (f >>> 0) + K[i] + m[g]) >>> 0;
      const shift = S[i];
      const rot = ((sum << shift) | (sum >>> (32 - shift))) >>> 0;
      b = (b + rot) >>> 0;
      a = temp;
    }

    this.h0 = (this.h0 + a) >>> 0;
    this.h1 = (this.h1 + b) >>> 0;
    this.h2 = (this.h2 + c) >>> 0;
    this.h3 = (this.h3 + d) >>> 0;
  }

  update(chunk) {
    if (this.finalized) {
      throw new Error("MD5 instance already finalized");
    }
    const bytes = chunk instanceof Uint8Array ? chunk : new Uint8Array(chunk);
    let offset = 0;
    let remaining = bytes.length;
    this.totalBytes += BigInt(remaining);

    if (this.bufferLen > 0) {
      const take = Math.min(64 - this.bufferLen, remaining);
      this.buffer.set(bytes.subarray(0, take), this.bufferLen);
      this.bufferLen += take;
      offset += take;
      remaining -= take;
      if (this.bufferLen === 64) {
        this._processBlock(this.buffer, 0);
        this.bufferLen = 0;
      }
    }

    while (remaining >= 64) {
      this._processBlock(bytes, offset);
      offset += 64;
      remaining -= 64;
    }

    if (remaining > 0) {
      this.buffer.set(bytes.subarray(offset), 0);
      this.bufferLen = remaining;
    }
  }

  digestHex() {
    if (this.finalized) {
      throw new Error("MD5 instance already finalized");
    }
    this.finalized = true;

    const totalBits = this.totalBytes * 8n;
    const padBuf = new Uint8Array(this.bufferLen < 56 ? 64 : 128);
    padBuf.set(this.buffer.subarray(0, this.bufferLen), 0);
    padBuf[this.bufferLen] = 0x80;

    const lenOffset = padBuf.length - 8;
    const dv = new DataView(padBuf.buffer);
    dv.setUint32(lenOffset, Number(totalBits & 0xffffffffn), true);
    dv.setUint32(lenOffset + 4, Number((totalBits >> 32n) & 0xffffffffn), true);

    this._processBlock(padBuf, 0);
    if (padBuf.length === 128) {
      this._processBlock(padBuf, 64);
    }

    return (
      toHexLE(this.h0) +
      toHexLE(this.h1) +
      toHexLE(this.h2) +
      toHexLE(this.h3)
    );
  }
}

export function md5Hex(bytes) {
  const h = new StreamingMD5();
  h.update(bytes);
  return h.digestHex();
}
