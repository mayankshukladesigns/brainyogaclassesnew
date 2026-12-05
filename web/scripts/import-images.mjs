#!/usr/bin/env node
/*
 * Copy WebP photos into public/ with their EXIF and XMP metadata removed
 * (camera, GPS, dates, editing software), and print each image's size.
 * No dependencies: WebP is a RIFF file, so we drop the "EXIF" and "XMP "
 * chunks, clear the matching VP8X flags and fix the RIFF length.
 * The pixels and colour profile (ICCP) are left untouched.
 *
 *   node scripts/import-images.mjs <source.webp> <public/path.webp> [...more pairs]
 *   node scripts/import-images.mjs --check public/images   (report any metadata left)
 *
 * --check also reads JPEGs (the share image): it reports EXIF/XMP (APP1) and
 * IPTC (APP13) segments. JPEGs are only checked here, not rewritten.
 */
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const EXIF_FLAG = 0x08;
const XMP_FLAG = 0x04;

function readChunks(buf) {
  if (buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WEBP") {
    throw new Error("not a WebP file");
  }
  const chunks = [];
  let off = 12;
  while (off + 8 <= buf.length) {
    const id = buf.toString("ascii", off, off + 4);
    const size = buf.readUInt32LE(off + 4);
    const padded = size + (size & 1);
    chunks.push({ id, data: buf.subarray(off + 8, off + 8 + size), raw: buf.subarray(off, off + 8 + padded) });
    off += 8 + padded;
  }
  return chunks;
}

function dimensions(chunks) {
  for (const c of chunks) {
    const d = c.data;
    if (c.id === "VP8X") return { width: 1 + d.readUIntLE(4, 3), height: 1 + d.readUIntLE(7, 3) };
    if (c.id === "VP8 ") return { width: d.readUInt16LE(6) & 0x3fff, height: d.readUInt16LE(8) & 0x3fff };
    if (c.id === "VP8L") {
      const bits = d.readUInt32LE(1);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
  }
  throw new Error("no image chunk");
}

function strip(buf) {
  const chunks = readChunks(buf);
  const kept = chunks.filter((c) => c.id !== "EXIF" && c.id !== "XMP ");
  const removed = chunks.length - kept.length;
  const parts = kept.map((c) => {
    if (c.id !== "VP8X") return c.raw;
    const copy = Buffer.from(c.raw);
    copy[8] &= ~(EXIF_FLAG | XMP_FLAG);
    return copy;
  });
  const body = Buffer.concat(parts);
  const header = Buffer.alloc(12);
  header.write("RIFF", 0, "ascii");
  header.writeUInt32LE(body.length + 4, 4);
  header.write("WEBP", 8, "ascii");
  return { out: Buffer.concat([header, body]), removed, ...dimensions(chunks) };
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : /\.(webp|jpe?g)$/i.test(p) ? [p] : [];
  });
}

/** Metadata segments in a JPEG, read up to the start of the image data. */
function jpegMetadata(buf) {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) throw new Error("not a JPEG file");
  const found = [];
  let off = 2;
  while (off + 4 <= buf.length && buf[off] === 0xff) {
    const marker = buf[off + 1];
    if (marker === 0xda || marker === 0xd9) break; // start of scan / end of image
    const len = buf.readUInt16BE(off + 2);
    const data = buf.subarray(off + 4, off + 2 + len);
    if (marker === 0xe1 && data.toString("latin1", 0, 4) === "Exif") found.push("EXIF");
    if (marker === 0xe1 && data.toString("latin1", 0, 20).startsWith("http://ns.adobe.com")) found.push("XMP");
    if (marker === 0xed) found.push("IPTC");
    off += 2 + len;
  }
  return found;
}

const args = process.argv.slice(2);
if (args[0] === "--check") {
  let bad = 0;
  for (const file of walk(args[1] ?? "public")) {
    const buf = readFileSync(file);
    const meta = /\.jpe?g$/i.test(file)
      ? jpegMetadata(buf)
      : readChunks(buf)
          .filter((c) => c.id === "EXIF" || c.id === "XMP ")
          .map((c) => c.id.trim());
    if (meta.length) {
      bad++;
      console.log(`metadata left: ${file} (${meta.join(", ")})`);
    }
  }
  console.log(bad ? `${bad} file(s) still carry metadata` : "no EXIF/XMP/IPTC in any WebP or JPEG");
  process.exit(bad ? 1 : 0);
}

if (args.length === 0 || args.length % 2) {
  console.error("usage: import-images.mjs <src> <dest> [<src> <dest> ...] | --check <dir>");
  process.exit(2);
}
for (let i = 0; i < args.length; i += 2) {
  const { out, removed, width, height } = strip(readFileSync(args[i]));
  mkdirSync(dirname(args[i + 1]), { recursive: true });
  writeFileSync(args[i + 1], out);
  console.log(`${args[i + 1]}  ${width}x${height}  ${(out.length / 1024).toFixed(0)} KB  removed ${removed} metadata chunk(s)`);
}
