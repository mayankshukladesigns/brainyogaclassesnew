# Security — Brain Yoga Classes website

Working record of every security decision (SECURITY-PROMPT.md §9). **Draft: Phase 3.** Sections marked _pending_ are filled in later phases.

## Versions (checked 5 Dec 2026)

| Package | Version | Note |
|---|---|---|
| Node.js | 26.13.1 | `engines: 26.x` |
| npm | 11.20.0 | |
| next | 16.4.6 | 16.5.0 blocked by the 3-day release-age gate. **Must upgrade to the 15 Dec 2026 security release (16.5.x) before launch.** |
| react / react-dom | 19.3.1 | |
| motion | 14.14.0 | 15.x blocked by the release-age gate |
| zod | 4.6.7 | form validation, shared by browser and `/api/enquiry` |
| `npm audit` | 0 vulnerabilities | 5 Dec 2026 |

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
- Mitigations still in place: no `dangerouslySetInnerHTML` (ESLint `react/no-danger` = error, one JSON-LD helper excepted),
  no user HTML, no third-party scripts except GA after consent, `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'`.
- **Our own inline script:** one ~200-byte script in `<head>` (root layout) that reads `sessionStorage` and adds a class to
  `<html>` for the once-per-session homepage intro. No user input, no network, no `dangerouslySetInnerHTML` (React 19 `<script>` children).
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
- `motion`: height/layout animations the brief asks for (accordion, later the first-load sequence); loaded as `LazyMotion` + `domAnimation`, honours reduced motion.

## Pending

Form pipeline (§3) · privacy & consent (§4) · secret scan of client bundle (§5) · Dependabot + CI (§6) · test results (§7) ·
rate-limit rule + `vercel firewall` command · incident plan · owner checklist · `security.txt`.
