import "server-only";
import { checkBotId } from "botid/server";
import { NextResponse } from "next/server";
import { site } from "@/content/site";
import { buildMail } from "@/lib/enquiry-mail";
import { enquirySchema, type Enquiry } from "@/lib/enquiry-schema";

/*
 * POST /api/enquiry: the only way a form leaves the site (SECURITY-PROMPT §3).
 * Every form on the site posts JSON here; the browser never talks to FormSubmit.
 *
 * Checks, in this order:
 *   1. Origin is our own site (else 403)
 *   2. JSON, at most 8 KB (else 400 / 413)
 *   3. Vercel BotID says human (else 403)
 *   4. The body matches one strict schema (else 400, never echoing input)
 *   5. Honeypot empty and the form took ≥ 3 s (else 200 and nothing is sent)
 * Then the email is built on the server and forwarded through FormSubmit to the
 * centre's Gmail (CENTRE_ENDPOINT below), with an 8-second timeout (502 on any failure).
 *
 * Responses are only { ok: true } or { ok: false }. Logs carry the form type,
 * the outcome and the time taken: never names, numbers, ages, emails or IPs.
 * Rate limiting is a Vercel Firewall rule (see SECURITY.md), not code.
 * Only POST is exported, so every other method gets 405.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 8 * 1024;
const MIN_FILL_MS = 3000;
const UPSTREAM_TIMEOUT_MS = 8000;
const SITE_ORIGIN = "https://brainyogaclassroom.in";

/** True on Vercel (preview or production). Locally (`next dev` / `next start`) it is false. */
const onVercel = process.env.VERCEL === "1";

type Outcome =
  | "sent"
  | "trap"
  | "bad-origin"
  | "bad-type"
  | "too-large"
  | "bad-json"
  | "invalid"
  | "bot"
  | "botid-error"
  | "not-configured"
  | "upstream-error"
  | "upstream-timeout";

function reply(ok: boolean, status: number, outcome: Outcome, form: Enquiry["form"] | "unknown", started: number) {
  console.info(JSON.stringify({ event: "enquiry", form, outcome, ms: Date.now() - started }));
  return NextResponse.json({ ok }, { status });
}

function allowedOrigins(): Set<string> {
  const set = new Set([SITE_ORIGIN, "https://www.brainyogaclassroom.in"]);
  if (process.env.VERCEL_URL) set.add(`https://${process.env.VERCEL_URL}`);
  if (process.env.VERCEL_BRANCH_URL) set.add(`https://${process.env.VERCEL_BRANCH_URL}`);
  // Local only (never on a Vercel deployment): `next dev` and `next start` tests.
  if (!onVercel) set.add("http://localhost:3000");
  return set;
}

/** Reads the body, stopping as soon as it passes the limit (Content-Length can be missing or wrong). */
async function readCapped(request: Request): Promise<string | "too-large" | "bad-encoding"> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BYTES) {
      await reader.cancel();
      return "too-large";
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return "bad-encoding";
  }
}

/**
 * Every form (demo, class demo, admission, workshop notify) is delivered to the centre's
 * Gmail, `site.email` (brainyogaclassroom@gmail.com), through FormSubmit. Pinned in code so no
 * environment variable can send enquiries anywhere else. The address is already public
 * (contact page, footer, JSON-LD), and only this server ever sees this URL.
 */
const CENTRE_ENDPOINT = `https://formsubmit.co/ajax/${site.email}`;

/**
 * On Vercel (preview and production): always CENTRE_ENDPOINT, whatever the env says.
 * Locally: only FORMSUBMIT_ENDPOINT set to a localhost mock (the tests) or to CENTRE_ENDPOINT
 * itself (a deliberate real test). Unset locally means nothing is sent, so running the site
 * on a laptop never emails the centre by accident.
 */
function formSubmitEndpoint(): string | null {
  if (onVercel) return CENTRE_ENDPOINT;
  const value = process.env.FORMSUBMIT_ENDPOINT?.trim();
  if (value === CENTRE_ENDPOINT) return value;
  if (value && /^http:\/\/(localhost|127\.0\.0\.1):\d+\/[\w/-]*$/.test(value)) return value;
  return null;
}

/** Locally BotID can't run, so it answers "human" (or BOTID_DEV_BYPASS, to test the bot path). */
function botIdDevBypass() {
  const v = process.env.BOTID_DEV_BYPASS;
  return v === "BAD-BOT" || v === "GOOD-BOT" ? v : "HUMAN";
}

export async function POST(request: Request) {
  const started = Date.now();

  // 1. Origin
  const origin = request.headers.get("origin");
  if (!origin || !allowedOrigins().has(origin)) return reply(false, 403, "bad-origin", "unknown", started);

  // 2. Type and size
  const type = request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  if (type !== "application/json") return reply(false, 400, "bad-type", "unknown", started);
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (declared > MAX_BYTES) return reply(false, 413, "too-large", "unknown", started);
  const text = await readCapped(request);
  if (text === "too-large") return reply(false, 413, "too-large", "unknown", started);
  if (text === "bad-encoding") return reply(false, 400, "bad-json", "unknown", started);

  // 3. Bots (Vercel BotID, Basic mode)
  try {
    const verdict = await checkBotId({
      developmentOptions: onVercel ? undefined : { isDevelopment: true, bypass: botIdDevBypass() },
    });
    if (verdict.isBot) return reply(false, 403, "bot", "unknown", started);
  } catch {
    // Fail closed: without a verdict nothing is forwarded. The form shows its WhatsApp fallback.
    return reply(false, 502, "botid-error", "unknown", started);
  }

  // 4. Validation (one strict schema per form; unknown keys are rejected)
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return reply(false, 400, "bad-json", "unknown", started);
  }
  const parsed = enquirySchema.safeParse(json);
  if (!parsed.success) return reply(false, 400, "invalid", "unknown", started);
  const data = parsed.data;

  // 5. Silent traps: bots learn nothing. A negative time means the visitor's clock runs
  //    ahead of ours, which says nothing about speed, so only 0–3 s counts as too fast.
  const elapsed = started - data.startedAt;
  if (data.website !== "" || (elapsed >= 0 && elapsed < MIN_FILL_MS)) {
    return reply(true, 200, "trap", data.form, started);
  }

  // 6–7. Build the email on the server and forward it
  const endpoint = formSubmitEndpoint();
  if (!endpoint) return reply(false, 502, "not-configured", data.form, started);
  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: SITE_ORIGIN,
        Referer: `${SITE_ORIGIN}/`,
      },
      body: JSON.stringify(buildMail(data)),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      redirect: "error",
      cache: "no-store",
    });
    const body: unknown = await upstream.json().catch(() => null);
    const success = (body as { success?: unknown } | null)?.success;
    if (!upstream.ok || (success !== true && success !== "true")) {
      return reply(false, 502, "upstream-error", data.form, started);
    }
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === "TimeoutError";
    return reply(false, 502, timedOut ? "upstream-timeout" : "upstream-error", data.form, started);
  }

  return reply(true, 200, "sent", data.form, started);
}
