#!/usr/bin/env node
/*
 * API tests for /api/enquiry (SECURITY-PROMPT §7). Runs a mock FormSubmit on
 * port 4010 and sends requests to a local `next start`.
 *
 * 1. npm run build
 * 2. Start the site with the mock endpoint (PowerShell):
 *      $env:FORMSUBMIT_ENDPOINT="http://localhost:4010/ajax/test"
 *      $env:VERCEL_PROJECT_PRODUCTION_URL="brainyogaclassesnew.vercel.app"; npm run start
 * 3. node scripts/test-enquiry-api.mjs
 *
 * The BotID "bot" case needs a second run of the site with BOTID_DEV_BYPASS=BAD-BOT
 * and `node scripts/test-enquiry-api.mjs --bot`.
 */
import { createServer } from "node:http";

const SITE = process.env.SITE ?? "http://localhost:3000";
const API = `${SITE}/api/enquiry`;
const botRun = process.argv.includes("--bot");

let mode = "ok"; // ok | slow | fail
const received = [];
const mock = createServer((req, res) => {
  let raw = "";
  req.on("data", (c) => (raw += c));
  req.on("end", () => {
    received.push(JSON.parse(raw || "{}"));
    const send = (status, body) => {
      res.writeHead(status, { "Content-Type": "application/json" });
      res.end(JSON.stringify(body));
    };
    if (mode === "slow") setTimeout(() => send(200, { success: "true" }), 9500);
    else if (mode === "fail") send(500, { success: "false", message: "upstream secret detail" });
    else send(200, { success: "true", message: "The form was submitted successfully." });
  });
});
await new Promise((r) => mock.listen(4010, r));

const old = () => Date.now() - 10_000;
const valid = {
  demo: { form: "demo", Parent_Name: "Asha Verma", WhatsApp_Number: "+91 98184-23645", Child_Age: 7, consent: true, website: "", startedAt: old() },
  contact: {
    form: "demo", Parent_Name: "Asha Verma", WhatsApp_Number: "9818423645", Child_Age: "9", Preferred_Time: "Evening",
    Program: "Not sure yet", email: "asha@example.com", consent: true, website: "", startedAt: old(),
  },
  classDemo: {
    form: "class-demo", Program: "abacus", Parent_Name: "राहुल शर्मा", WhatsApp_Number: "09818423645", Child_Age: 6,
    Preferred_Time: "Any time", consent: true, website: "", startedAt: old(),
  },
  admission: {
    form: "admission", Student_Name: "Riya Verma", Student_Age: "8", Class_or_Grade: "3rd Grade", School_Name: "St. Mary’s School",
    Improvement_Areas: ["Concentration"], Interested_Programs: ["Abacus", "Hindi Classes"], Parent_Name: "Asha Verma",
    Contact_Number: "98184 23645", Email_ID: "asha@example.com", Book_Free_Demo: "Yes", How_Hear_About_Us: "Other",
    Other_Hear_About_Source: "School notice board", consent: true, website: "", startedAt: old(),
  },
  workshop: {
    form: "workshop-notify", Email_Subscription: "asha@example.com", Workshops: ["Speak Up! Public Speaking Camp"],
    consent: true, website: "", startedAt: old(),
  },
};

async function post(body, { origin = SITE, type = "application/json", raw } = {}) {
  const headers = { "Content-Type": type };
  if (origin) headers.Origin = origin;
  const res = await fetch(API, { method: "POST", headers, body: raw ?? JSON.stringify(body) });
  return { status: res.status, text: await res.text() };
}

let failures = 0;
function fail(what) {
  failures++;
  console.log(`FAIL  ${what}`);
}
function check(name, got, wantStatus, { forwarded, noEcho } = {}) {
  const problems = [];
  if (got.status !== wantStatus) problems.push(`status ${got.status}, wanted ${wantStatus}`);
  const okBody = got.text === '{"ok":true}' || got.text === '{"ok":false}';
  if (wantStatus !== 405 && !okBody) problems.push(`body ${got.text.slice(0, 80)}`);
  if (noEcho && noEcho.some((s) => got.text.includes(s))) problems.push("input echoed");
  if (forwarded !== undefined && got.forwarded !== forwarded) problems.push(`forwarded=${got.forwarded}, wanted ${forwarded}`);
  if (problems.length) failures++;
  console.log(`${problems.length ? "FAIL" : "pass"}  ${name}${problems.length ? ` (${problems.join("; ")})` : ""}`);
}

async function run(name, body, opts, want, extra = {}) {
  const before = received.length;
  const got = await post(body, opts);
  got.forwarded = received.length > before;
  check(name, got, want, extra);
  return got;
}

if (botRun) {
  await run("BotID says bot", valid.demo, {}, 403, { forwarded: false });
} else {
  await run("valid homepage demo", valid.demo, {}, 200, { forwarded: true });
  const sent = received.at(-1);
  console.log("      forwarded keys:", Object.keys(sent).join(", "));
  if (sent.WhatsApp_Number !== "9818423645" || sent._subject !== "New demo request" || "website" in sent || "startedAt" in sent) {
    failures++;
    console.log("FAIL  forwarded payload shape");
  }
  await run("valid contact demo", valid.contact, {}, 200, { forwarded: true });
  if (received.at(-1)._replyto !== "asha@example.com") fail("_replyto from validated email");
  await run("valid class demo (Hindi name)", valid.classDemo, {}, 200, { forwarded: true });
  if (received.at(-1)._subject !== "New demo request: Abacus") fail("class subject");
  await run("valid admission", valid.admission, {}, 200, { forwarded: true });
  await run("valid workshop notify", valid.workshop, {}, 200, { forwarded: true });

  await run("missing field", { ...valid.demo, Parent_Name: undefined }, {}, 400, { forwarded: false });
  await run("invalid mobile", { ...valid.demo, WhatsApp_Number: "12345" }, {}, 400, { forwarded: false, noEcho: ["12345"] });
  await run("age outside program range", { ...valid.classDemo, Child_Age: 12 }, {}, 400, { forwarded: false });
  await run("unknown program", { ...valid.classDemo, Program: "karate" }, {}, 400, { forwarded: false, noEcho: ["karate"] });
  await run("unknown key", { ...valid.demo, _cc: "x@example.com" }, {}, 400, { forwarded: false, noEcho: ["x@example.com"] });
  await run("_subject from user", { ...valid.demo, _subject: "Hi" }, {}, 400, { forwarded: false });
  await run("consent false", { ...valid.demo, consent: false }, {}, 400, { forwarded: false });
  await run("unknown form", { ...valid.demo, form: "newsletter" }, {}, 400, { forwarded: false });
  await run("unknown workshop", { ...valid.workshop, Workshops: ["Free iPad"] }, {}, 400, { forwarded: false });
  await run("<script> in name", { ...valid.demo, Parent_Name: "<script>alert(1)</script>" }, {}, 400, { forwarded: false, noEcho: ["<script>"] });
  await run("attribute injection in school", { ...valid.admission, School_Name: '"><img src=x onerror=alert(1)>' }, {}, 400, { forwarded: false, noEcho: ["onerror"] });
  await run("header injection in name", { ...valid.demo, Parent_Name: "Asha\r\nBcc: x@example.com" }, {}, 400, { forwarded: false });
  await run("header injection in email", { ...valid.contact, email: "a@example.com\r\nBcc: x@example.com" }, {}, 400, { forwarded: false });
  await run("not JSON", null, { raw: "Parent_Name=Asha" }, 400, { forwarded: false });
  await run("wrong content type", valid.demo, { type: "text/plain" }, 400, { forwarded: false });

  // Vercel's production address (VERCEL_PROJECT_PRODUCTION_URL, set by playwright.config.ts). 403 here was the 6 Dec bug.
  await run("Vercel production address as Origin", valid.demo, { origin: "https://brainyogaclassesnew.vercel.app" }, 200, { forwarded: true });
  await run("lookalike of the production address", valid.demo, { origin: "https://brainyogaclassesnew.vercel.app.evil.example" }, 403, { forwarded: false });
  await run("wrong Origin", valid.demo, { origin: "https://evil.example" }, 403, { forwarded: false });
  await run("no Origin", valid.demo, { origin: null }, 403, { forwarded: false });
  await run("body over 8 KB", { ...valid.demo, website: "x".repeat(9000) }, {}, 413, { forwarded: false });

  const get = await fetch(API);
  check("GET", { status: get.status, text: await get.text() }, 405);
  const health = await fetch(`${SITE}/api/health`);
  check("GET /api/health", { status: health.status, text: await health.text() }, 200);

  await run("honeypot filled", { ...valid.demo, website: "http://spam.example" }, {}, 200, { forwarded: false });
  await run("sent under 3 s", { ...valid.demo, startedAt: Date.now() - 500 }, {}, 200, { forwarded: false });

  mode = "fail";
  const failed = await run("FormSubmit error", valid.demo, {}, 502);
  if (failed.text.includes("secret")) fail("upstream text leaked");
  mode = "slow";
  // FormSubmit answers after 9.5 s: the visitor gets 202 at 8 s and the email still goes out.
  const slow = await run("slow FormSubmit: 202 at 8 s, still forwarded", valid.demo, {}, 202, { forwarded: true });
  if (slow.text !== '{"ok":true}') fail("slow FormSubmit reply body");
  mode = "ok";
}

mock.close();
console.log(failures ? `\n${failures} failed` : "\nAll passed");
process.exit(failures ? 1 : 0);
