# Security — Brain Yoga Classes website

Working record of every security decision (SECURITY-PROMPT.md §9). **Draft: Phase 7.** Sections marked _pending_ are filled in later phases.

## Versions (checked 5 Dec 2026)

| Package | Version | Note |
|---|---|---|
| Node.js | 26.13.1 | `engines: 26.x` |
| npm | 11.20.0 | |
| next | 16.4.6 | 16.5.0 blocked by the 3-day release-age gate. **Must upgrade to the 15 Dec 2026 security release (16.5.x) before launch.** |
| react / react-dom | 19.3.1 | |
| motion | 14.14.0 | 15.x blocked by the release-age gate |
| zod | 4.6.7 | form validation, shared by browser and `/api/enquiry` |
| botid | 1.5.14 | Vercel BotID on `POST /api/enquiry`; published 30 Nov 2026 (past the gate), no dependencies |
| @next/mdx | 16.4.6 | dev only: compiles the 4 blog articles at build time |
| @mdx-js/loader, @mdx-js/react | 3.1.1 | dev only, needed by `@next/mdx` |
| @types/mdx | 2.0.14 | dev only, types |
| `npm audit` | 0 vulnerabilities | 5 Dec 2026 (after the MDX packages) |

## Headers (`next.config.ts`, every route)

| Header | Value |
|---|---|
| Content-Security-Policy | see below |
| Strict-Transport-Security | `max-age=63072000; includeSubDomains` (no preload yet) |
| X-Content-Type-Options | `nosniff` |
| Referrer-Policy | `strict-origin-when-cross-origin` |
| Permissions-Policy | `camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()` |
| X-Frame-Options | `DENY` |
| Cross-Origin-Opener-Policy | `same-origin` |
| `/api/*` only | `Cache-Control: no-store`, `X-Robots-Tag: noindex` |

`X-Powered-By` is off. Browser source maps are off (0 `.map` files in `.next/static`).

Verified with `curl -sI` against `next start` on: an HTML page, the 404 page, a static JS chunk. (`/api/*` checked once the API exists.)

### CSP

```
default-src 'self';
script-src 'self' 'unsafe-inline' https://*.googletagmanager.com;
style-src 'self' 'unsafe-inline';
img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com;
font-src 'self';
connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com;
frame-src https://www.google.com;
media-src 'self';
worker-src 'self' blob:;
object-src 'none';
base-uri 'self';
form-action 'self';
frame-ancestors 'none';
upgrade-insecure-requests
```

Development adds `'unsafe-eval'` to `script-src` only when `NODE_ENV === 'development'`.

**Decision: SRI was not enough; `'unsafe-inline'` was added to `script-src`.**
Tested 5 Dec 2026 on Next 16.4.6 with `experimental.sri` (sha256), `next build && next start`, Chromium:
- SRI adds `integrity` hashes to the external `/_next/static` chunks. ✔
- Next still writes the React Server Components payload as inline scripts (`self.__next_f.push(…)`, 8 on the test page).
  With `script-src 'self'` the browser blocked all 8 and the page didn't hydrate.
- The inline payload differs on every page and every build, so static hashes in a header aren't practical, and nonces
  would force dynamic rendering (SECURITY-PROMPT §2: don't).
- So, per SECURITY-PROMPT §2.3: `'unsafe-inline'` in `script-src` only; everything else stays strict.
  After the change: 0 CSP violations, page hydrates.
- Mitigations still in place: no `dangerouslySetInnerHTML` anywhere (ESLint `react/no-danger` = error; JSON-LD is a
  text child, see below), no user HTML, no third-party scripts except GA after consent, `object-src 'none'`,
  `base-uri 'self'`, `frame-ancestors 'none'`.
- **Our own inline script:** one ~300-byte script in `<head>` (root layout) that only adds classes to `<html>`: the
  once-per-session homepage intro (`sessionStorage`) and, when analytics is set up, `consent-ask` if no consent choice is
  stored (`localStorage`). No user input, no network, no `dangerouslySetInnerHTML` (React 19 `<script>` children).
- **No `unsafe-eval`, and nothing asks for it.** zod 4 probes `new Function("")` on first parse to decide whether to
  JIT-compile; the CSP blocked it and Chrome logged a violation on every page with a form. Fixed with
  `z.config({ jitless: true })` in `enquiry-schema.ts` (same validation, no probe). Re-checked: 0 violations on all 26
  pages, before and after allowing analytics (Phase 7, headless Chrome + DevTools issues).
- **Re-test after every Next.js upgrade**; drop `'unsafe-inline'` if Next starts hashing its inline scripts.

## Framework settings

- Not used: Cache Components / `'use cache'`, PPR / partial prefetching (removed from the 16.5 template config), Edge runtime,
  Server Actions, `next/og`, remote images, SVG through `next/image`.
- Fonts self-hosted through `next/font` (no runtime Google Fonts CDN).

## Supply chain

`web/.npmrc`:
```
min-release-age=3
ignore-scripts=true
engine-strict=true
save-exact=true
audit-level=high
```
The age gate already did its job once: it refused `next@16.5.0` (2.6 days old) on 5 Dec 2026.

Runtime dependencies (one line each, kept few):
- `next`: framework.
- `react`, `react-dom`: UI library required by Next.
- `zod`: one schema file for form rules, used by the browser for messages and by `/api/enquiry` to re-check every request (SECURITY-PROMPT §3.4). Class and daycare forms send a `Program` key that must be one of the 11 allow-listed programs (`programKey`); each has its own strict schema with its own age range (`classDemoSchemaFor`), and unknown fields are rejected.
- `botid`: Vercel’s invisible bot check for the one write endpoint, `/api/enquiry` (SECURITY-PROMPT §3.3).
- `motion`: height/layout animations the brief asks for (accordion, later the first-load sequence); loaded as `LazyMotion` + `domAnimation`, honours reduced motion.

## Form pipeline (§3)

Every form posts JSON to `POST /api/enquiry` (`src/app/api/enquiry/route.ts`). Nothing in the browser talks to FormSubmit.

| Order | Check | Fails with |
|---|---|---|
| 1 | `Origin` is brainyogaclassroom.in, www, `https://$VERCEL_URL`, `https://$VERCEL_BRANCH_URL` (and `http://localhost:3000` only off Vercel) | 403 |
| 2 | `Content-Type: application/json` | 400 |
| 3 | Body ≤ 8 KB (`Content-Length` and a capped stream read) | 413 |
| 4 | Body is valid UTF-8 | 400 |
| 5 | BotID `checkBotId()` says human | 403 (502 if BotID throws: fail closed) |
| 6 | JSON parses and matches the zod union (strict; free text has no `<`, `>` or control characters) | 400 |
| 7 | Honeypot empty and form open ≥ 3 s | 200 `{ok:true}`, **not forwarded** |
| 8 | `FORMSUBMIT_ENDPOINT` matches `^https://formsubmit\.co/ajax/[A-Za-z0-9]+$` | 502 |
| 9 | FormSubmit answers `success` within 8 s (no redirects followed) | 502 |

- The email to the centre is built on the server (`src/lib/enquiry-mail.ts`, `server-only`): fixed `_template`, `_captcha`,
  `_subject`; `_replyto` only from a validated email; honeypot and timing never forwarded.
- Logs: one line per request, `{"event":"enquiry","form":…,"outcome":…,"ms":…}`. No names, numbers or emails (checked by
  grepping the server log after the test run).
- `FORMSUBMIT_ENDPOINT` is a Vercel environment variable (Production + Preview), never in the repo. Use the FormSubmit
  random-string endpoint, not the email address.
- **BotID:** client `initBotId` in `src/instrumentation-client.ts`, only in builds made on Vercel. Locally the server check
  runs in development mode; `BOTID_DEV_BYPASS=BAD-BOT` simulates a bot (used by `test-enquiry-api.mjs --bot`). On Vercel
  the challenge is served from the site’s own origin (no `withBotId` wrapper needed, CSP `'self'` covers it). **Check on
  the first preview deploy that the console shows no CSP errors.**

### Rate limit (Vercel Firewall, needs Mayank’s OK before adding)

Custom rule: `POST` to `/api/enquiry`, 5 requests per 10 minutes per IP, action Deny (429). The forms already show a
"too many tries" message for 429. Dashboard: Project → Firewall → Configure → New Rule → "Request Path equals
/api/enquiry" and "Method equals POST" → Rate Limit, fixed window 10 min, 5 requests, key IP → Deny.
The `vercel firewall` CLI can add the same rule; its exact flags were not checked here, so confirm with
`vercel firewall --help` before scripting it.

### Test results (§7), 5 Dec 2026, Next 16.4.6 production build

`node scripts/test-enquiry-api.mjs`: all 29 cases pass. Valid: homepage demo, contact demo, class demo (Hindi name),
admission, workshop notify. Rejected: missing field, invalid mobile, age outside the program’s range, unknown program,
unknown key, `_subject` from the user, consent false, unknown form, unknown workshop, `<script>` in a name, attribute
injection in school, header injection in name and in email, not JSON, wrong content type, wrong Origin, no Origin, body
over 8 KB, GET. Also: `GET /api/health`, honeypot filled and sent under 3 s (200, not forwarded), FormSubmit error and
timeout (502). `--bot` run with `BOTID_DEV_BYPASS=BAD-BOT`: "BotID says bot" → 403.

## MDX (blog articles)

- Dev dependencies only: `@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`, `@types/mdx` (exact versions, past the age gate).
  They brought in ~110 unified/remark packages; none has an install script, `npm audit` is still 0.
- MDX comes only from repo files (`src/content/blog/*.mdx`), imported by static routes and compiled at build time.
  Nothing is fetched or compiled at runtime, and there is no user-supplied MDX.
- `createMDX({})` with no remark/rehype plugins: no raw-HTML pass-through (`rehype-raw`), no `dangerouslySetInnerHTML`.
  Article links are plain `<a>`; the only custom element is `<ContactLine>`.

## 404 page

`not-found.tsx` is served with status 404, and Next adds `<meta name="robots" content="noindex">`. It shows no path,
error or stack details.

## Media metadata (§4)

- Photos: `scripts/import-images.mjs` strips EXIF/XMP from WebP; `--check public/images` finds none.
- Videos: `scripts/strip-video-metadata.mjs` removes location, camera, date and XMP tags from MP4 `udta`/`meta` boxes and
  zeroes creation times without re-encoding. `--check public` → "no metadata in 5 video(s)". The 5 gallery videos had
  only an encoder name ("Lavf"), so they are byte-identical to the live files.
- Each video also has a top-level C2PA "Content Credentials" box (signed provenance label; no location, camera or personal
  data). It was kept: removing it is not a privacy need and would break its signature.
- The Google Maps embed on `/contact` loads only near the map, sandboxed (`allow-scripts allow-same-origin allow-popups
  allow-popups-to-escape-sandbox`); `frame-src` allows only `https://www.google.com`. It shares the visitor’s IP with
  Google; `/privacy` must say so (Phase 7).
- Blog and flower drawings (`design-handoff/assets/illustrations/*.svg`) are inlined as React components; their C2PA
  `<metadata>` block was dropped in the conversion.

## Analytics and consent (§2.5, §4)

- GA4 is loaded by `src/components/analytics/Analytics.tsx` (client) with `next/script` `src` only after the visitor taps
  "Allow analytics". `dataLayer`/`gtag` are set up in bundled code (`src/lib/analytics.ts`); no inline GA snippet and no
  `@next/third-parties`.
- Consent Mode v2: `analytics_storage` default denied, then granted on "Allow"; `ad_storage`, `ad_user_data`,
  `ad_personalization` always denied; `allow_google_signals` and `allow_ad_personalization_signals` false. Verified on a
  GA hit: `gcs=G101`, `npa=1`.
- The choice is kept in `localStorage` (`by-analytics-consent`), not a cookie. "No thanks" after allowing sets
  `ga-disable-<ID>`, sends a consent update and deletes the `_ga*` cookies; after reload nothing from Google loads.
- Events: `generate_lead` (only after a successful send), `whatsapp_click`, `call_click`. Parameters are allow-listed in
  `trackEvent()`: `page_path`, `form_type`, `program` (an allow-listed value). Never names, numbers, ages, schools or free
  text. Verified in `dataLayer`.
- No measurement ID (`NEXT_PUBLIC_GA_ID` unset or not `G-…`) = no analytics code paths: no card, no "Cookie choices" link.
- The card is not a modal, never covers the WhatsApp button (on phones it sits above it) and hides while it would cover a
  form's submit button.

## JSON-LD

`src/components/seo/JsonLd.tsx` renders `<script type="application/ld+json">` with the JSON as a text child, every `<`
written as `\u003c` so no string can close the tag. Data comes only from repo content. Checked: every block on all 25
pages parses as JSON, and none contains a price.

## Privacy notice

`/privacy` (MDX, `src/content/privacy.mdx`) is a **draft for the client and their lawyer**. It names Vercel (hosting,
BotID), FormSubmit → the centre's Gmail, Google Maps (IP on load) and Google Analytics (only with consent). Placeholders:
`[RETENTION PERIOD TO CONFIRM]`, `[ANALYTICS RETENTION TO CONFIRM]`.

## Audit tools (not in the project)

Lighthouse 13.6.0 was installed in a scratch folder outside the repo with a copy of `web/.npmrc` (release-age gate, no
install scripts; 118 packages, `npm audit` 0), only to audit the local build. Nothing was added to `package.json` and no
npx was used.

## Pending

Secret scan of client bundle (§5) · Dependabot + CI (§6) · incident plan · owner checklist · `security.txt`.
