#!/usr/bin/env node
/*
 * Copy MP4 videos into public/ with their metadata removed (SECURITY-PROMPT §4:
 * GPS location, camera, dates, software). No dependencies and no re-encoding:
 * an MP4 is a tree of boxes, and metadata lives in `udta` (user data, where
 * phones put the ©xyz GPS location) and `meta` boxes. Each one inside `moov`
 * or a track that holds personal data (location, camera make/model, recording
 * date, XMP) is turned into a `free` box of the same size with its bytes
 * zeroed, so every offset in the file stays valid and the video plays exactly
 * as before. A box holding only the encoder name ("Lavf") is not personal and
 * is left as it is. Creation/modification times in `mvhd`/`tkhd`/`mdhd` are
 * zeroed too.
 *
 * A top-level `uuid` box is left alone: in these files it is a signed C2PA
 * "Content Credentials" provenance manifest (no location, camera or personal
 * data), and provenance labels should not be removed.
 *
 *   node scripts/strip-video-metadata.mjs <source.mp4> <public/path.mp4> [...more pairs]
 *   node scripts/strip-video-metadata.mjs --check public/videos   (report any metadata left)
 *
 * The same job with ffmpeg, where it is installed: ffmpeg -i in.mp4 -map_metadata -1 -c copy out.mp4
 */
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

/** Boxes that only contain other boxes (where metadata can hide). */
const CONTAINERS = new Set(["moov", "trak", "mdia", "minf", "stbl", "edts", "dinf", "mvex", "moof", "traf"]);
const METADATA = new Set(["udta", "meta", "uuid", "XMP_"]);
const TIMED_HEADERS = new Set(["mvhd", "tkhd", "mdhd"]);
/** Markers of personal data inside a udta/meta box. */
const SENSITIVE = [
  "©xyz", // GPS location (QuickTime / Android)
  "loci", // 3GPP location
  "©mak", // camera make
  "©mod", // camera model
  "©day", // recording date
  "XMP_",
  "<x:xmpmeta",
  "com.apple.quicktime.location",
  "com.apple.quicktime.make",
  "com.apple.quicktime.model",
  "com.apple.quicktime.creationdate",
  "com.android.capture",
];
const isSensitive = (buf, box) =>
  SENSITIVE.some((m) => buf.subarray(box.off, box.off + box.size).includes(Buffer.from(m, "latin1")));

function* boxes(buf, start, end) {
  let off = start;
  while (off + 8 <= end) {
    let size = buf.readUInt32BE(off);
    const type = buf.toString("latin1", off + 4, off + 8);
    let header = 8;
    if (size === 1) {
      size = Number(buf.readBigUInt64BE(off + 8));
      header = 16;
    } else if (size === 0) {
      size = end - off;
    }
    if (size < header || off + size > end) throw new Error(`bad box "${type}" at ${off}`);
    yield { type, off, size, header };
    off += size;
  }
}

/** Walks the box tree; calls visit(box, path) for each box. */
function walk(buf, visit, start = 0, end = buf.length, path = []) {
  for (const box of boxes(buf, start, end)) {
    visit(box, [...path, box.type]);
    if (CONTAINERS.has(box.type)) walk(buf, visit, box.off + box.header, box.off + box.size, [...path, box.type]);
  }
}

function findings(buf) {
  const found = [];
  walk(buf, (box, path) => {
    if (METADATA.has(box.type) && path.length > 1 && isSensitive(buf, box)) found.push(`${path.join("/")} (${box.size} bytes)`);
    if (TIMED_HEADERS.has(box.type)) {
      const version = buf[box.off + box.header];
      const at = box.off + box.header + 4;
      const created = version === 1 ? buf.readBigUInt64BE(at) : BigInt(buf.readUInt32BE(at));
      if (created !== 0n) found.push(`${path.join("/")} creation time`);
    }
  });
  return found;
}

function strip(buf) {
  const out = Buffer.from(buf);
  walk(out, (box, path) => {
    // Top-level `udta`/`meta`/`uuid` are rare; inside moov/trak is where phones write them.
    if (METADATA.has(box.type) && path.length > 1 && isSensitive(out, box)) {
      out.fill(0, box.off + box.header, box.off + box.size);
      out.write("free", box.off + 4, "latin1");
    }
    if (TIMED_HEADERS.has(box.type)) {
      const version = out[box.off + box.header];
      const at = box.off + box.header + 4;
      const len = version === 1 ? 16 : 8; // creation + modification time
      if (out.subarray(at, at + len).some((b) => b !== 0)) out.fill(0, at, at + len);
    }
  });
  return out;
}

const args = process.argv.slice(2);
if (args[0] === "--check") {
  const dir = args[1] ?? "public";
  const files = [];
  const scan = (d) => {
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) scan(p);
      else if (/\.(mp4|m4v|mov)$/i.test(name)) files.push(p);
    }
  };
  scan(dir);
  let bad = 0;
  for (const f of files) {
    const left = findings(readFileSync(f));
    if (left.length) {
      bad++;
      console.log(`${f}: ${left.join(", ")}`);
    }
  }
  console.log(bad ? `${bad} of ${files.length} video(s) still have metadata` : `no metadata in ${files.length} video(s)`);
  process.exit(bad ? 1 : 0);
}

if (args.length === 0 || args.length % 2 !== 0) {
  console.error("usage: strip-video-metadata.mjs <src.mp4> <dest.mp4> [...] | --check <dir>");
  process.exit(2);
}
for (let i = 0; i < args.length; i += 2) {
  const [src, dest] = [args[i], args[i + 1]];
  const buf = readFileSync(src);
  const before = findings(buf);
  const clean = strip(buf);
  const after = findings(clean);
  if (after.length) throw new Error(`${src}: metadata left after stripping: ${after.join(", ")}`);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, clean);
  console.log(`${dest}  ${Math.round(clean.length / 1024)} KB  removed: ${before.length ? before.join(", ") : "nothing"}`);
}
