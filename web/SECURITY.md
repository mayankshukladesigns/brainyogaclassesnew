# Security — Brain Yoga Classes website

Working record of every security decision (SECURITY-PROMPT.md §9). **Complete as of Phase 8, 6 Dec 2026.** Two things
still have to happen before launch: the Next.js security release (see "Before launch") and the owner checklist at the end.

## Versions (checked 6 Dec 2026)

| Package | Version | Note |
|---|---|---|
| Node.js | 26.13.1 | `engines: 26.x` |
| npm | 11.20.0 | |
| next | 16.4.6 | `npm ls next react react-dom` on 6 Dec 2026. 16.5.0 (2 Dec) is now past the age gate but was left for the 15 Dec upgrade. **Must upgrade to the 15 Dec 2026 security release (16.5.x) before launch.** |
| react / react-dom | 19.3.1 | |
| motion | 14.14.0 | 15.x blocked by the release-age gate |
| zod | 4.6.7 | form validation, shared by browser and `/api/enquiry` |
| botid | 1.5.14 | Vercel BotID on `POST /api/enquiry`; published 30 Nov 2026 (past the gate), no dependencies |
| @next/mdx | 16.4.6 | dev only: compiles the 4 blog articles at build time |
| @mdx-js/loader, @mdx-js/react | 3.1.1 | dev only, needed by `@next/mdx` |
| @types/mdx | 2.0.14 | dev only, types |
| @playwright/test | 1.65.2 | dev only: the security tests in `tests/` (§7). Microsoft, no install script, no dependencies besides `playwright`/`playwright-core`; browsers are installed separately (`npx playwright install`, CI only) |
| `npm audit` | 0 vulnerabilities | 6 Dec 2026, both `--omit=dev` and all. `npm query` finds no package with an install script |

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

Verified 6 Dec 2026 with `curl -sI` against `next start`: `/` (HTML), a `/_next/static` chunk (also
`Cache-Control: public, max-age=31536000, immutable`), `/api/health` (also `no-store` and `noindex`) and
`/.well-known/security.txt` all carry every header above, and none has `X-Powered-By`. The `/<page>.html` → `/<page>`
redirects answer 308 with only `Location` (no body). The same checks run on every CI build (`tests/headers.spec.ts`).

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
- SRI adds `integrity` hashes to Next's bootstrap chunks (Turbopack runtime, main, polyfills). **Correction found in
  Phase 8:** the page and layout chunks (about 8 per page) are written without `integrity` in 16.4.6. They are all
  same-origin `/_next/static` files and `script-src` allows no other script host except Google Tag Manager, so the gap is
  small; `tests/headers.spec.ts` checks every script is same-origin and the runtime chunk is hashed. Re-check after upgrades.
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
| 1 | `Origin` is brainyogaclassroom.in, www, `https://$VERCEL_URL`, `https://$VERCEL_BRANCH_URL`, `https://$VERCEL_PROJECT_PRODUCTION_URL` (and `http://localhost:3000` only off Vercel) | 403 |
| 2 | `Content-Type: application/json` | 400 |
| 3 | Body ≤ 8 KB (`Content-Length` and a capped stream read) | 413 |
| 4 | Body is valid UTF-8 | 400 |
| 5 | BotID `checkBotId()` says human | 403 (502 if BotID throws: fail closed) |
| 6 | JSON parses and matches the zod union (strict; free text has no `<`, `>` or control characters) | 400 |
| 7 | Honeypot empty and form open ≥ 3 s | 200 `{ok:true}`, **not forwarded** |
| 8 | Destination: on Vercel always the centre's Gmail (`CENTRE_ENDPOINT`); locally only a localhost mock or that same URL | 502 if neither |
| 9 | FormSubmit answers `success` (no redirects followed) | 200; 502 on error. No answer in 8 s: **202** `{ok:true}`, the server keeps waiting up to 25 s in `after()` and logs `late-…` |

- The email to the centre is built on the server (`src/lib/enquiry-mail.ts`, `server-only`): fixed `_template`, `_captcha`,
  `_subject`; `_replyto` only from a validated email; honeypot and timing never forwarded.
- Logs: one line per request, `{"event":"enquiry","form":…,"outcome":…,"ms":…}`. No names, numbers or emails (checked by
  grepping the server log after the test run).
- **Delivery is pinned (changed 6 Dec 2026 at Mayank's request).** Every form goes to `https://formsubmit.co/ajax/` +
  `site.email` (brainyogaclassroom@gmail.com), set in `src/app/api/enquiry/route.ts`. On Vercel no environment variable
  can change it, so a wrong or missing value can't lose or redirect enquiries. This replaces the earlier plan of a
  secret FormSubmit alias in `FORMSUBMIT_ENDPOINT`. The alias only hides the address from people who read the page
  source, and here only the server ever sees the URL. The address is public anyway (contact page, footer, JSON-LD),
  and the build scan shows the URL is in a server chunk only, never in a file the browser downloads.
- `FORMSUBMIT_ENDPOINT` is now **local only**: a localhost mock for the tests, or the centre URL itself for a deliberate
  real test. Anything else (e.g. another FormSubmit alias) is refused with 502 and nothing is sent; checked 6 Dec.
  Unset locally means nothing is sent, so running the site on a laptop never emails the centre.
- **Real delivery tested 6 Dec 2026:** one demo enquiry ("Website Test - please ignore") sent from a local build reached
  brainyogaclassroom@gmail.com, in the **Spam** folder. FormSubmit took longer than 8 s to answer, so the route (as it was
  then) logged `upstream-timeout` and showed the failure message, though the email had arrived.
- **Slow FormSubmit no longer causes duplicates (6 Dec 2026).** The visitor still waits at most 8 s (Mayank's call), but
  the server no longer gives up at 8 s: it answers 202 and keeps waiting in the background (`after()`, up to 25 s,
  `maxDuration = 30`). The form then shows "Your request is on its way… no need to send it again" (a status box, not an
  error) with WhatsApp and call links, and its button is locked as "Request sent". The late result is logged as
  `late-sent`, `late-upstream-error` or `late-upstream-timeout`; search the Vercel logs for `late-upstream` to find any
  that didn't arrive.
- **Spam:** FormSubmit sends from its own servers, so Gmail may file enquiries as spam, and nothing in the site's code can
  stop that. The fix is a Gmail filter in the centre's inbox that never sends FormSubmit emails to Spam (steps in the
  owner checklist). Fully avoiding it would mean replacing FormSubmit with a provider that sends from
  brainyogaclassroom.in with SPF/DKIM DNS records; that needs a new account and domain DNS changes, so it isn't done.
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
over 8 KB, GET. Also: `GET /api/health`, honeypot filled and sent under 3 s (200, not forwarded), FormSubmit error
(502), and (since 6 Dec) a FormSubmit that answers after 9.5 s (202 at 8 s, email still forwarded). `--bot` run with `BOTID_DEV_BYPASS=BAD-BOT`: "BotID says bot" → 403.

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

- Photos: `scripts/import-images.mjs` strips EXIF/XMP from WebP. Its `--check` covers WebP and JPEG (EXIF, XMP and IPTC
  blocks) and exits 1 on a hit; tested with a JPEG carrying EXIF (caught). `npm run check:media` on `public/` (6 Dec 2026):
  "no EXIF/XMP/IPTC in any WebP or JPEG", "no metadata in 5 video(s)". Runs in CI.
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
BotID), FormSubmit → the centre's Gmail, Google Maps (IP on load) and Google Analytics (only with consent). At the client's
request (6 Dec 2026) "How long we keep it" is one plain sentence with no fixed period: form emails are kept only as long as
needed to help, then deleted. Set GA4 data retention to 2 months when the property is created.

## Audit tools (not in the project)

Lighthouse 13.6.0 was installed in a scratch folder outside the repo with a copy of `web/.npmrc` (release-age gate, no
install scripts; 118 packages, `npm audit` 0), only to audit the local build. Nothing was added to `package.json` and no
npx was used.

## Error pages (§1.9)

- `src/app/error.tsx`: shown if a page fails while rendering. Friendly text, "Try again", "Go to Home" and WhatsApp; the
  header and footer stay. It never shows the error message, stack or digest.
- `src/app/global-error.tsx`: last resort if the root layout itself fails. It brings its own `<html>`, `<body>`, styles
  and fonts, with the same friendly text and no error details.
- Server errors in `/api/enquiry` answer with fixed messages only (see the form pipeline); the details stay in the
  server log and never contain the visitor's data.

## Old addresses (`.html`) and redirects (§1.10)

The old static site also answered at `/<page>.html`. `next.config.ts` sends those 23 addresses, plus `/index` and
`/index.html`, to the clean URL with a permanent 308. Every destination is a fixed path written in the config, never
taken from the request, so there is no open redirect. Tested: `//evil.example/about.html`, `/%2F%2Fevil.example.html`
and `?next=https://evil.example` all stay on this site.

## `server-only`

`src/app/api/enquiry/route.ts` and `src/lib/enquiry-mail.ts` start with `import "server-only"`, so the build fails if
either is ever imported into browser code (it would carry the FormSubmit logic and endpoint handling with it).

## Secrets (§5)

- `.gitignore` (repo root and `web/`) covers `.env*` except `.env.example`, `.vercel`, `site/`, `AUDIT.md`, `_server-info/`.
  `web/.env.example` has names only: `FORMSUBMIT_ENDPOINT` (local tests only), `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_SITE_URL`.
- **Client bundle scan:** `scripts/check-client-secrets.mjs` (`npm run check:secrets`, runs in CI after the build) reads
  every file a browser can download (`.next/static`, the prerendered HTML/RSC, `public/`) and looks for the value of every
  server env var that is set, any FormSubmit endpoint or alias (`formsubmit.co/ajax/<id>` or `formsubmit.co/<email>`), and
  common key shapes (private keys, AWS, GitHub, Vercel, Stripe, Google API keys). 6 Dec 2026, with a fake
  `FORMSUBMIT_ENDPOINT` set: **457 files, nothing found.** Tested with a planted file: all three planted secrets caught, exit 1.
- **Git history:** gitleaks isn't installed here. Instead, all 6 commits on every branch were searched with the same
  patterns (plus GA IDs other than the test one) and the list of every file ever committed was checked: **nothing found**;
  the only env file ever committed is `web/.env.example`. **GitHub secret scanning and push protection must be on** (owner
  checklist), since the repo may be public.

## CI and Dependabot (§6)

`.github/workflows/ci.yml` runs on pushes to `main` and `react-rebuild` and on every pull request:
`npm ci` → `npm audit --omit=dev --audit-level=high` → typecheck → lint → build (with the fake GA ID `G-TEST12345`, so the
consent card is tested) → client secret scan → media metadata check → Playwright Chromium install → Playwright tests.
The build comes before the Playwright tests (not after, as listed in the prompt) because the tests run against `next start`.

Hardening:
- top-level `permissions: contents: read`; no secrets used; no `pull_request_target`;
- actions pinned to full commit SHAs, resolved with `git ls-remote` on 6 Dec 2026:
  `actions/checkout` v7.0.1 `3d3c42e5…`, `actions/setup-node` v7.1.0 `949feb24…` (v7.2.0 is only 4 days old),
  `actions/upload-artifact` v7.0.2 `cf430e03…` (Playwright report, only when tests fail);
- `persist-credentials: false` on checkout; `web/.npmrc` (age gate, no install scripts) applies to `npm ci` in CI too.

`.github/dependabot.yml`: `npm` in `/web` and `github-actions` in `/`, weekly (Monday, IST), grouped,
`cooldown: default-days: 3`. "Dependabot security updates" is a repo setting: turn it on (owner checklist).

## Tests (§7), 6 Dec 2026, Next 16.4.6 production build with `NEXT_PUBLIC_GA_ID=G-TEST12345`

`npm run test:e2e` (Playwright 1.65.2, Chrome; starts `next start` itself): **91 passed, 0 failed.**

| Check | Result |
|---|---|
| `npm audit --omit=dev` | 0 vulnerabilities (0 high/critical) |
| `npm ls next react react-dom` | next 16.4.6, react 19.3.1, react-dom 19.3.1 (16.5.x security release due 15 Dec) |
| All 25 sitemap pages × first visit / analytics declined / analytics allowed (75 loads, scrolled to the end) | status 200, 0 CSP violations (`securitypolicyviolation`), 0 console errors, 0 uncaught exceptions |
| Consent | card shows only on a first visit; Google is requested only after "Allow analytics" (Google's replies stubbed in tests) |
| Headers on HTML, a static chunk, `/api/health`, the 404 page | all present, no `X-Powered-By`, no `unsafe-eval`; chunk is `immutable`; its `.map` is 404 |
| Scripts | all same-origin `/_next/static`; runtime chunk has SRI |
| `/api/enquiry` with `GET` | 405, `no-store` |
| Unknown page | 404 with `noindex` |
| `/about.html`, `/abacus-classes.html`, `/blog-remove-fear-of-maths.html`, `/contact.html`, `/index.html`, `/index` | 308 to the clean URL; no open redirect |
| `robots.txt`, `sitemap.xml`, `security.txt` | served; `Disallow: /api/`; security.txt has `Contact` and an unexpired `Expires` |
| API suite (`scripts/test-enquiry-api.mjs`, run by `tests/api.spec.ts`) | all cases pass (table in "Test results" above: valid 200; invalid/unknown key/script/`"><img onerror>`/`\r\nBcc:` 400 with no echo; Vercel production address 200, lookalike and wrong Origin 403; >8 KB 413; GET 405; honeypot/too fast 200 and not forwarded; FormSubmit error 502; slow FormSubmit 202 and still forwarded) |
| Client secret scan | 457 files, nothing found |
| Media metadata | 0 photos with EXIF/XMP/IPTC, 0 videos with metadata |

The UI side of a FormSubmit failure (failed state with the WhatsApp button) was checked by hand in Phase 4, and the
"on its way" state for a slow FormSubmit (202) on 6 Dec.

## `security.txt`

`public/.well-known/security.txt` (RFC 9116): `Contact: mailto:brainyogaclassroom@gmail.com` (the centre's public
address; **Mayank to confirm**, BUILD-PROGRESS question 2), `Expires: 2027-11-30`, `Preferred-Languages: en, hi`,
`Canonical: https://brainyogaclassroom.in/.well-known/security.txt`. Renew `Expires` every year.

## The current live site (§8)

The new repo doesn't contain `website/`, and the old repo must not be touched, so §8 couldn't be a pull request. A
proposed `vercel.json` with the same headers and a CSP for what the live site loads (Google Fonts, Font Awesome on cdnjs,
GA4, `formsubmit.co` for `form-action`/`connect-src`, the Google Maps frame) is in the project folder
`live-site-headers/` (outside this repo, with a README). Tested 6 Dec 2026 by serving `website/` locally with those
headers: all 24 pages and the 404 load with 0 CSP violations, with and without a GA ID. Not deployed: Mayank decides
where it goes. The live site needs `'unsafe-inline'` scripts too (inline scripts and `on…` handlers in its HTML).

## Before launch

1. **Install the 15 Dec 2026 Next.js 16.5.x security release** (and `@next/mdx`, `eslint-config-next` to match). It is an
   urgent patch, so it may skip the age gate: `npm install next@<patched> --min-release-age=0 --save-exact`, then record it
   here, confirm `npm ci` still installs from the lockfile, and re-run everything in "Tests" (the CSP decision included).
2. Set `NEXT_PUBLIC_GA_ID` in Vercel (no form setting is needed); check the first preview for CSP errors (BotID), then
   send one test from each form (contact demo, a class demo, admissions, workshops) and check they arrive in the Gmail.
3. Add the Firewall rate-limit rule (Mayank's OK first).
4. Work through the owner checklist below.

## Incident plan

1. Use Vercel Instant Rollback to go back to the last good deployment.
2. Turn on Attack Challenge Mode if the site is being flooded.
3. Rotate the env vars and the account passwords.
4. Check the Gmail forwarding rules and the DNS records.
5. If parents' data may have leaked, tell the client the same day. The DPDP Rules require telling the affected people and
   the Data Protection Board, so the client should take legal advice.

## Owner checklist (for Mayank and the client, not Claude Code)

Copied from SECURITY-PROMPT.md. Claude Code has not done any of these; they need Mayank's and the client's accounts.

**Accounts and ownership.** The previous developer withheld the code, so make sure the client owns everything this time.
- [ ] The client owns the GoDaddy account, the Vercel team, the GitHub repo (or organisation), Google Analytics, Search Console, Google Business Profile and the Gmail inbox. Mayank is added as a member with his own login, never a shared password.
- [ ] 2-step verification is on everywhere, using an authenticator app or passkey rather than SMS where possible: GoDaddy, Vercel, GitHub, Google and the Instagram, Facebook and LinkedIn pages.
- [ ] Gmail `brainyogaclassroom@gmail.com` (it now holds every lead):
  - recovery phone and email belong to the client;
  - forwarding rules, filters and connected third-party apps reviewed, because attackers add forwarding rules to steal leads;
  - a habit of deleting old enquiry emails once they're no longer needed (the privacy notice promises this).
- [ ] All passwords live in a password manager and are never shared over WhatsApp.

**Domain and DNS (GoDaddy)**
- [ ] The nameservers are GoDaddy's, or the client's own account. **They must not be the previous developer's Cloudflare account**, or that developer still controls the site's DNS.
- [ ] Old DNS records from the previous host are removed (compare with `_server-info/`). Records pointing at services nobody uses can be taken over (subdomain takeover).
- [ ] Domain lock (transfer lock) on, auto-renew on, contact privacy on.
- [ ] CAA record: `0 issue "letsencrypt.org"`. Vercel's docs require Let's Encrypt to be allowed if any CAA record exists.
- [ ] If no email is ever sent from `@brainyogaclassroom.in`, block spoofing:
  - SPF `v=spf1 -all`;
  - DMARC `v=DMARC1; p=reject; adkim=s; aspf=s`;
  - a null MX (`0 .`) only if the domain receives no email either. Check GoDaddy email forwarding first.

  Change these before ever sending mail from the domain.
- [ ] DNSSEC on, if GoDaddy supports it for this zone (optional).
- [ ] HSTS preload only after a month of clean HTTPS on every subdomain, via hstspreload.org. It is hard to undo.

**Vercel**
- [ ] **Plan:** Vercel's Hobby plan is for personal, non-commercial use only. A business website needs Pro; the client decides.
- [ ] Node.js 26.x, install command `npm ci`.
- [ ] Env vars set: `NEXT_PUBLIC_GA_ID`. `FORMSUBMIT_ENDPOINT` is not needed on Vercel (forms are pinned to the centre's Gmail).
- [ ] Deployment Protection on for previews (Vercel Authentication), and Git fork protection on.
- [ ] Firewall: the `/api/enquiry` rate-limit rule from `SECURITY.md`. Know where Attack Challenge Mode is for emergencies.
- [ ] AI crawlers stay allowed, because the site wants AI-search visibility.
- [ ] Spend management with alerts (Pro).
- [ ] Team members get the least access they need.

**GitHub**
- [ ] Either make the repo private (recommended), or keep it public with secret scanning and push protection on.
- [ ] Dependabot alerts and CodeQL default setup on.
- [ ] Branch protection on `main`: pull requests and CI checks required, no force-push.
- [ ] Watch `vercel/next.js` → Custom → Security alerts.

**FormSubmit and content**
- [ ] After the first Vercel deploy, send one test from each form and check each arrives in brainyogaclassroom@gmail.com.
  If FormSubmit sends an activation email instead, click it once in that inbox. Check Spam too: the 6 Dec test landed there.
- [ ] **Stop enquiries going to Spam (Gmail filter, one time, in brainyogaclassroom@gmail.com on a computer):** open the
  FormSubmit test email in Spam → click **Not spam** → with it open, ⋮ (More) → **Filter messages like this** (this fills in
  FormSubmit's real sender address) → **Create filter** → tick **Never send it to Spam** (and **Always mark it as important**,
  optionally **Apply the label** "Website enquiries") → **Create filter**. Then send one test from a form and confirm it
  lands in the Inbox.
- [ ] The client confirms written parental consent for every child shown in photos and videos; remove any without it.
- [ ] The client (and ideally a lawyer) approves the privacy notice, the consent wording and the plain "how long we keep it" wording.

**After launch**
- [ ] Uptime monitor on `/` and `/api/health`.
- [ ] Mozilla HTTP Observatory and securityheaders.com score A+, or A if `'unsafe-inline'` scripts were needed.
- [ ] Monthly: Next.js advisories, `npm audit`, Dependabot pull requests, a header re-scan, and a look at the Firewall logs.
