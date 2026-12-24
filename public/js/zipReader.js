/**
 * Hardened client-side ZIP reader using native DecompressionStream('deflate-raw').
 * - Reads directly from Blob/File slices (low memory footprint for large APKs).
 * - Protects against ZIP bombs with strict entry count and streaming byte limits.
 * - Detects encrypted entries and rejects malformed offsets/headers safely.
 */

const EOCD_SIG = 0x06054b50;
const CD_SIG = 0x02014b50;
const LFH_SIG = 0x04034b50;

const MAX_EOCD_SEARCH = 65557; // 22 bytes min EOCD + 65535 max comment
const MAX_ENTRIES = 20_000;
const UTF8_DECODER = new TextDecoder("utf-8", { fatal: false });
const LATIN1_DECODER = new TextDecoder("iso-8859-1");

async function readSliceBytes(blob, start, end) {
  const safeStart = Math.max(0, start);
  const safeEnd = Math.min(blob.size, end);
  if (safeEnd < safeStart) {
    throw new Error("Invalid ZIP slice bounds");
  }
  const ab = await blob.slice(safeStart, safeEnd).arrayBuffer();
  return new Uint8Array(ab);
}

function concatChunks(chunks, totalLen) {
  const out = new Uint8Array(totalLen);
  let pos = 0;
  for (const chunk of chunks) {
    out.set(chunk, pos);
    pos += chunk.length;
  }
  return out;
}

/**
 * Opens a ZIP/APK Blob and returns { entries, readEntry }.
 */
export async function openZip(blob) {
  if (!blob || typeof blob.size !== "number" || blob.size < 22) {
    throw new Error("File is too small to be a valid APK/ZIP archive");
  }

  // Verify local file header magic or allow APK with ZIP signature
  const head = await readSliceBytes(blob, 0, 4);
  if (head[0] !== 0x50 || head[1] !== 0x4b) {
    throw new Error("File does not start with a valid ZIP/APK signature");
  }

  const tailLen = Math.min(blob.size, MAX_EOCD_SEARCH);
  const tailOffset = blob.size - tailLen;
  const tail = await readSliceBytes(blob, tailOffset, blob.size);
  const tailView = new DataView(tail.buffer, tail.byteOffset, tail.byteLength);

  let eocdPos = -1;
  for (let i = tail.length - 22; i >= 0; i--) {
    if (tailView.getUint32(i, true) === EOCD_SIG) {
      const commentLen = tailView.getUint16(i + 20, true);
      if (i + 22 + commentLen === tail.length) {
        eocdPos = i;
        break;
      }
    }
  }

  if (eocdPos === -1) {
    throw new Error("End of Central Directory record not found");
  }

  const entryCount = tailView.getUint16(eocdPos + 10, true);
  const cdSize = tailView.getUint32(eocdPos + 12, true);
  const cdOffset = tailView.getUint32(eocdPos + 16, true);

  if (
    entryCount === 0xffff ||
    cdSize === 0xffffffff ||
    cdOffset === 0xffffffff
  ) {
    throw new Error("ZIP64 archives are not supported");
  }

  if (entryCount > MAX_ENTRIES) {
    throw new Error(`Archive exceeds maximum allowed entry count (${MAX_ENTRIES})`);
  }

  if (cdOffset + cdSize > blob.size) {
    throw new Error("Central Directory exceeds archive bounds");
  }

  const cdBytes = await readSliceBytes(blob, cdOffset, cdOffset + cdSize);
  const cdView = new DataView(cdBytes.buffer, cdBytes.byteOffset, cdBytes.byteLength);

  const entries = [];
  let pos = 0;

  for (let idx = 0; idx < entryCount; idx++) {
    if (pos + 46 > cdBytes.length) {
      throw new Error("Truncated Central Directory entry");
    }
    if (cdView.getUint32(pos, true) !== CD_SIG) {
      throw new Error("Invalid Central Directory signature");
    }

    const flags = cdView.getUint16(pos + 8, true);
    const method = cdView.getUint16(pos + 10, true);
    const compressedSize = cdView.getUint32(pos + 20, true);
    const uncompressedSize = cdView.getUint32(pos + 24, true);
    const nameLen = cdView.getUint16(pos + 28, true);
    const extraLen = cdView.getUint16(pos + 30, true);
    const commentLen = cdView.getUint16(pos + 32, true);
    const localHeaderOffset = cdView.getUint32(pos + 42, true);

    const recordEnd = pos + 46 + nameLen + extraLen + commentLen;
    if (recordEnd > cdBytes.length) {
      throw new Error("Central Directory entry extends past buffer");
    }

    const nameBytes = cdBytes.subarray(pos + 46, pos + 46 + nameLen);
    const utf8Flag = (flags & 0x0800) !== 0;
    const filename = utf8Flag
      ? UTF8_DECODER.decode(nameBytes)
      : LATIN1_DECODER.decode(nameBytes);

    entries.push({
      filename,
      isDir: filename.endsWith("/"),
      encrypted: (flags & 0x0001) !== 0,
      method,
      compressedSize,
      uncompressedSize,
      localHeaderOffset,
    });

    pos = recordEnd;
  }

  async function readEntry(entry, maxBytes) {
    if (!entry) {
      throw new Error("Missing ZIP entry");
    }
    if (entry.encrypted) {
      throw new Error("Encrypted entry");
    }
    if (entry.method !== 0 && entry.method !== 8) {
      throw new Error(`Unsupported compression method (${entry.method})`);
    }
    if (entry.localHeaderOffset + 30 > blob.size) {
      throw new Error("Invalid local file header offset");
    }

    const lfh = await readSliceBytes(
      blob,
      entry.localHeaderOffset,
      entry.localHeaderOffset + 30
    );
    const lfhView = new DataView(lfh.buffer, lfh.byteOffset, lfh.byteLength);
    if (lfhView.getUint32(0, true) !== LFH_SIG) {
      throw new Error("Invalid local file header signature");
    }

    const nameLen = lfhView.getUint16(26, true);
    const extraLen = lfhView.getUint16(28, true);
    const dataStart = entry.localHeaderOffset + 30 + nameLen + extraLen;
    const dataEnd = dataStart + entry.compressedSize;

    if (dataStart > blob.size || dataEnd > blob.size || dataEnd < dataStart) {
      throw new Error("Entry payload exceeds archive bounds");
    }

    if (entry.method === 0) {
      const readLen = Math.min(entry.compressedSize, maxBytes);
      return await readSliceBytes(blob, dataStart, dataStart + readLen);
    }

    // Method 8: DEFLATE-raw with strict streaming byte cap (ZIP-bomb defense)
    if (typeof DecompressionStream !== "function") {
      throw new Error("Browser does not support native DecompressionStream");
    }

    const compressedSlice = blob.slice(dataStart, dataEnd);
    const ds = new DecompressionStream("deflate-raw");
    const reader = compressedSlice.stream().pipeThrough(ds).getReader();

    const chunks = [];
    let total = 0;

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value || value.length === 0) continue;

        const remaining = maxBytes - total;
        if (value.length >= remaining) {
          chunks.push(value.subarray(0, remaining));
          total += remaining;
          await reader.cancel();
          break;
        }
        chunks.push(value);
        total += value.length;
      }
    } catch (err) {
      try {
        await reader.cancel();
      } catch {
        // Ignore cancellation error
      }
      throw err;
    }

    return concatChunks(chunks, total);
  }

  return { entries, readEntry };
}
