#!/usr/bin/env node
/*
 * After `next build`: prove nothing secret reaches the browser (SECURITY-PROMPT §5).
 *
 * Scans everything a visitor can download (.next/static, the prerendered HTML/RSC
 * in .next/server/app, and public/) for:
 *   - the value of every server-only env var that is set while this runs
 *     (FORMSUBMIT_ENDPOINT etc.; NEXT_PUBLIC_* are public by design and skipped);
 *   - a FormSubmit endpoint or alias URL (formsubmit.co/ajax/… or formsubmit.co/<id>);
 *   - common key shapes (private keys, AWS, GitHub, Vercel, Stripe, Google API keys).
 * The word "formsubmit.co" on its own is fine: /privacy names the service.
 *
 *   node scripts/check-client-secrets.mjs        exit 0 = clean, 1 = found something
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = [".next/static", ".next/server/app", "public"].filter(existsSync);
if (!existsSync(".next/static")) {
  console.error("No .next/static: run `npm run build` first.");
  process.exit(2);
}

const textFile = /\.(js|mjs|css|html|rsc|json|txt|xml|svg|map|body|meta)$/i;
function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : textFile.test(p) ? [p] : [];
  });
}

const serverVars = ["FORMSUBMIT_ENDPOINT", "BOTID_DEV_BYPASS", "VERCEL_OIDC_TOKEN"];
const secrets = serverVars
  .map((name) => [name, process.env[name]?.trim()])
  .filter(([, value]) => value && value.length >= 8);

const patterns = [
  ["FormSubmit endpoint/alias", /formsubmit\.co\/(?:ajax\/)?(?:[a-f0-9]{16,}|[^\s"'<>/]+@[^\s"'<>/]+)/i],
  ["private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["AWS access key", /\bAKIA[0-9A-Z]{16}\b/],
  ["GitHub token", /\bgh[pousr]_[A-Za-z0-9]{36,}\b/],
  ["Vercel token", /\bvercel_[A-Za-z0-9]{24,}\b/i],
  ["Stripe secret key", /\bsk_(?:live|test)_[A-Za-z0-9]{16,}\b/],
  ["Google API key", /\bAIza[0-9A-Za-z_-]{35}\b/],
];

let files = 0;
const hits = [];
for (const root of roots) {
  for (const file of walk(root)) {
    files++;
    const text = readFileSync(file, "latin1");
    for (const [name, value] of secrets) if (text.includes(value)) hits.push(`${file}: value of ${name}`);
    for (const [label, re] of patterns) if (re.test(text)) hits.push(`${file}: ${label}`);
  }
}

console.log(`scanned ${files} files in ${roots.join(", ")}; server env values checked: ${secrets.map(([n]) => n).join(", ") || "none set"}`);
if (hits.length) {
  console.log(hits.join("\n"));
  console.log(`${hits.length} possible secret(s) in files the browser can download`);
  process.exit(1);
}
console.log("no secrets found in client files");
