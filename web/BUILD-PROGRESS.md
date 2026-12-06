# Build progress — Brain Yoga Classes (Next.js rebuild)

Spec: `design-handoff/CLAUDE-CODE-PROMPT.md`, `BUILD-BRIEF.md`, `SECURITY-PROMPT.md` (in `E:\Coding\Brain Yoga Classes`).

Repo: `E:\Coding\brainyogaclasses-web` → GitHub `mayankshukladesigns/brainyogaclassesnew`, branch `react-rebuild`.
The Next.js app lives in `web/` (Vercel Root Directory = `web`). Never push to the old `brainyogaclasses` repo.

## Phase 1 — setup, security, tokens, layout shell

- [x] Node 26.13.1 / npm 11.20.0 checked
- [x] Next.js app scaffolded in `web/` (TypeScript strict, App Router, `src/`, `@/*`, ESLint, Tailwind v4)
- [x] `web/.npmrc` hardening (min-release-age=3, ignore-scripts, engine-strict, save-exact, audit-level=high)
- [x] `engines.node: 26.x`, exact versions, `.gitignore`, `.env.example` (names only)
- [x] `next.config.ts`: security headers + CSP, `poweredByHeader: false`, no source maps, local images only, SRI on
- [x] Removed template's `cacheComponents` / `partialPrefetching` (forbidden by SECURITY-PROMPT §1.4)
- [x] `react/no-danger` and `no-explicit-any` set to error
- [x] Design tokens in `src/styles/globals.css`, mapped in Tailwind `@theme` (default palette/breakpoints removed)
- [x] Fonts via `next/font` (Bricolage Grotesque var + opsz, Kalam 400/700, Mukta 500/600 devanagari)
- [x] Build, lint, typecheck clean; headers verified with curl on page, 404 and static asset; no CSP violations in browser
- [x] Header: logo, 9 links with coral underline (shared view-transition element), English/हिंदी switch, "Book a free demo" pill
- [x] Mobile menu sheet (native modal `<dialog>`): focus trap, Esc, focus returns to button, closes on navigation, scroll lock
- [x] Footer: brand + socials + brochure, Explore, Classes, Visit us + Talk to us, Privacy link
- [x] WhatsApp float: CSS pop-in after 2 s, once; skip link; `<main id="main">` in the root layout
- [x] Page transitions: `PageTransition` wrapper (use in every `page.tsx`), header anchored, reduced-motion = fade only
- [x] `PillButton` (sm / md / lg × plum / coral / mint), inline SVG icon set (no Font Awesome CDN)
- [x] Logo → `public/images/logo.webp` (35 KB, metadata stripped); `Brochure.pdf` kept at its live URL
- [x] Verified in Chromium (`next start`): 1440, 1024, 390, 360 px — no horizontal scroll, no CSP violations,
      client-side navigation runs a view transition and moves the active link, menu keyboard behaviour correct
- [x] "Cookie choices" footer link (Phase 7, with the consent card; shown only when GA is set up)
- [x] `.github/workflows/ci.yml`, `.github/dependabot.yml` at the repo root (Phase 8)
- [x] Copy remaining images / illustrations into `public/` + metadata strip script (Phases 3–6)

## Phases 2–8

- [x] 2. Shared UI and section components (see below)
- [x] 3. Homepage + first-load animation (see below)
- [x] 4. Programs, class template + 10 class pages, Daycare (see below)
- [x] 5. `/api/enquiry`, Admissions, Contact, FAQs, Gallery, Workshops (see below)
- [x] 6. About, Blogs + 4 MDX articles, 404 (see below)
- [x] 7. SEO, analytics + consent card, `/privacy`, Lighthouse (see below)
- [x] 8. Security pass, `SECURITY.md` final, live-site headers proposal (§8) (see below)

## Phase 2 — shared components

- [x] UI: `PillButton`, `GhostButton` (+ light), `Stars`, `Hand`, `Bead`, `Accordion` (one open, closed answers `inert` but in the HTML)
- [x] Sections: `Section` (white / lavender / paper + doodles), `SectionHeading` (h1/h2, kicker, sizes), `Reveal`, `Doodles`,
      `TicketStrip`, `Review`, `NotebookChecklist`, `RelatedClassCard`, `ClassGlyph`, `Breadcrumbs`
- [x] `/styleguide` component sheet, only in builds made with `STYLEGUIDE=1` (otherwise a static 404, noindex)
- [x] Verified at 1440, 390, 360 px: no horizontal scroll, reveals fire, accordion keyboard + `aria-expanded`
- Deferred to the pages that use them: form parts (Phase 5), class-page blocks (Phase 4), blog/about blocks (Phase 6)

## Phase 3 — homepage

- [x] All sections of `Main.dc.html`: hero, abacus band, class bento, founder note, classroom mosaic + gallery fan,
      parent reviews, daycare band, FAQs, "Starting is easy" (steps, demo form, visit card with the drawn map). No prices.
- [x] First load, once per tab session: header drops in, headline lines rise from their masks (80 ms stagger), photo pill
      scales from 0.9, the Kalam note's arrow draws in; abacus beads slide along their rods with a soft spring when the band
      scrolls into view. Reduced motion: nothing moves. No JavaScript: nothing is hidden.
- [x] Homepage demo form: zod rules shared with the future `/api/enquiry` (`src/lib/enquiry-schema.ts`), summary + field
      messages, focus + one shake on the first error, consent tick, honeypot, `startedAt`, locked "Booking your demo…" button,
      sent / failed / 429 states. **Until Phase 5 builds `/api/enquiry`, submitting shows the "didn't send" state.**
- [x] Photos copied with `scripts/import-images.mjs` (strips EXIF/XMP from WebP, prints sizes; `--check` audits a folder).
- [x] Verified at 1440, 1024, 390, 360 px: no horizontal scroll, one `<h1>`, no CSP errors (console 404s are only prefetches of
      pages not built yet), form error / failed / sent states, intro and bead animations.

## Phase 4 — Programs, class pages, Daycare

- [x] `/programs`: hero, age-finder bead rod (`<4` … `16+`, `aria-pressed`, spring lift, result line `aria-live`), three
      groups with sticky intros, cards fade to 32% with a stagger when they don't fit (still clickable), matching age chips
      turn coral, daycare band, "Not sure which class fits?", FAQs. No prices.
- [x] One class template, `src/app/[classSlug]/page.tsx` (`generateStaticParams`, `dynamicParams = false`) for all 10 live
      URLs: hero + ticket strip, "How it works" (3 drawn steps), gains + "Is … right for your child?" notebook, course
      details table + batch timings, review or "Inside a class", `#book` demo form, FAQs + 3 related classes, full article
      (native `<details>`). Content in `src/content/class-pages.ts` and `class-articles.ts` (generated from the live pages).
- [x] `/daycare`: hero, facts strip, "What’s included" tiles, review + "Timings and fees" (call / WhatsApp, no prices),
      `#book` visit form, FAQs.
- [x] Class / daycare form: `ClassDemoForm` on a shared `form-kit` (also used by the homepage form now). Same field names as
      the Contact demo form plus `Preferred_Time`; `form: "class-demo"` and a hidden `Program` key. Each program has its own
      zod schema (`classDemoSchemaFor`) with its age range, so `/api/enquiry` re-checks it in Phase 5.
- [x] Class photos (9) and the daycare photo imported with `scripts/import-images.mjs` (metadata stripped).
- [x] Verified at 1440, 390 and 360 px: no horizontal scroll on all 12 pages, one `<h1>` each, form error and sent states
      (mocked), finder states, no CSP errors or failed requests.

## Phase 5 — enquiry API, Admissions, Contact, FAQs, Gallery, Workshops

- [x] `POST /api/enquiry` (Node runtime, never cached). Checks, in order: origin allow-list (403) → JSON content type (400)
      → body ≤ 8 KB, read with a capped stream (413) → valid UTF-8 (400) → BotID (403; 502 if BotID itself fails) → zod
      (one discriminated union for `demo`, `class-demo` × 11 programs, `admission`, `workshop-notify`; unknown fields
      rejected; 400) → honeypot / sent in under 3 s (answers 200 but forwards nothing) → FormSubmit endpoint check (502)
      → forward to FormSubmit (8 s timeout, no redirects; 502 on error or timeout). Logs one JSON line per request with
      form, outcome and time only, no personal data. `GET /api/health` returns `{ok:true}`.
- [x] `scripts/test-enquiry-api.mjs`: 29 cases against a mock FormSubmit (valid forms, every rejection above, honeypot,
      too fast, upstream error and timeout) plus the BotID "bot" run. All pass on the final build.
- [x] `/contact`: hero, `#book-demo` form (light tone; Required/Optional tags; "Not sure yet – help me choose"), call /
      WhatsApp / email cards, socials, "Visit us" with address and a Google Map that loads only when scrolled near
      (sandboxed iframe; the drawn map stays underneath if it fails, "The map couldn’t load." after 12 s).
- [x] `/admissions`: hero + step card, `#apply` with "Apply for admission" (4 steps: Your child / Goals / Your details /
      Demo; progress dots, step check before Continue, Enter = Continue, under-4 → "See daycare") or "Just book a free
      demo" (3 fields), help aside, FAQs, visit section. Sent and failed states for both.
- [x] `/faqs`: search across all 30 answers (result count announced, tags show who each answer is for, "hmm, nothing yet"
      with WhatsApp + Clear search), tabs For students / parents / teachers (arrow keys), sticky "Still have a question?"
      and "Want to teach at Brain Yoga?" aside, closing demo panel.
- [x] `/gallery`: All / Photos / Videos tabs with counts, masonry 3 / 2 / 1 columns, lazy thumbnails on soft colour blocks,
      "Photo couldn’t load" fallback with caption kept, video badge, empty-filter state. Viewer is a native modal
      `<dialog>`: "7 of 28", ← / →, swipe, Esc, focus returns to the photo last shown; videos only play when tapped.
- [x] `/workshops`: "Be the first to know!" email form (`#notify`), three "coming soon" tickets with "Remind me about this
      one" (picks are sent with the email), "What to expect", "Can’t wait for the workshops?" panel.
- [x] Media: 18 gallery photos + 5 video posters imported (no metadata found); 5 videos checked with
      `scripts/strip-video-metadata.mjs` (no location, camera or date tags; see SECURITY.md).
- [x] Verified at 1440, 390 and 360 px: no horizontal scroll, one `<h1>` on all five pages; every form's error, sent and
      failed states against the mock; FAQ search / tabs; gallery viewer (keys, swipe, focus, broken photo, Videos filter);
      all 33 gallery files load; no CSP errors. Console 404s are only links to `/about` and `/blogs` (Phase 6).

## Phase 6 — About, Blogs, MDX articles, 404

- [x] MDX through `@next/mdx` (no remark/rehype plugins, no raw-HTML plugin). Articles are repo files in
      `src/content/blog/*.mdx`, compiled at build time; `src/mdx-components.tsx` styles headings, lists, links and the
      `<ContactLine>` box. Article text is the live text, from the start of the article to just before "Want to see…".
- [x] `/blogs`: "Our blogs" hero, featured card, "More for parents" (3 cards), closing CTA. Card art morphs into the article
      header (`<ViewTransition>`, shared name per post; reduced motion = no morph).
- [x] 4 articles at their live URLs: breadcrumbs, read time, h1 + opening paragraph, drawing, sticky "In this article"
      list (links to the `## ` headings), "Classes that train exactly this" (2 class cards), plum CTA, "More articles".
- [x] `/about`: hero with the founder's quote and two photos, "Our story, in 30 seconds" (5 steps with arrows; vertical on
      phones), "What we build in every child", ideology + "six ideas" flower, founder notebook, "Why parents choose us"
      (stats, cards, promises), 8 parent reviews, "Read our full story" (native `<details>` with the complete live
      About text in 4 chapters), demo form at `#book`.
- [x] 404 (`not-found.tsx`): "count the beads…" abacus, Home / Programs / Book a Demo, "Looking for a class?" chips for
      the 10 classes + Daycare. Served with status 404 and `noindex`.
- [x] Blog and flower drawings converted from the handoff SVGs to React (their text uses the site fonts).
- [x] Verified at 1440, 390 and 360 px: no horizontal scroll and one `<h1>` on all 7 pages; every "In this article" link
      lands on its heading; full story opens/closes; About demo form sends against the mock; titles, canonicals and
      descriptions checked; only console 404 is the 404 page itself.

## Phase 7 — SEO, analytics + consent, /privacy, Lighthouse

- [x] `src/lib/seo.ts`: `pageMetadata()` gives every page its title, live description, canonical, Open Graph (`en_IN`, site
      name, the live share image `/images/og-image.jpg` 1200 × 630) and a Twitter large card. All pages use it.
- [x] JSON-LD (`JsonLd` component, no `dangerouslySetInnerHTML`): `EducationalOrganization` + `LocalBusiness` on every page
      (name, address, phone, email, geo and map from the live site, founder, socials; opening hours added 6 Dec); `BreadcrumbList`
      from the same items as the visible breadcrumbs; `FAQPage` wherever FAQs show (home, programs, 10 class pages,
      daycare, admissions, FAQs); `Course` on class pages (no price); `Article` on the 4 posts (no dates, question 16).
- [x] `sitemap.ts` (the 24 live URLs + `/privacy`) and `robots.ts` (allow all, disallow `/api/`, sitemap link).
- [x] GA4 + consent card (`Analytics.tsx`, `lib/analytics.ts`): loads only after "Allow analytics", Consent Mode v2, ads
      always denied, choice in `localStorage`, "Cookie choices" in the footer reopens it. Events `generate_lead` (form sent),
      `whatsapp_click`, `call_click` with only page path / form type / program. Set `NEXT_PUBLIC_GA_ID` in Vercel.
- [x] `/privacy` in the article layout (MDX + "On this page" list). **Draft for the client and their lawyer** (question 17).
- [x] Lighthouse 13.6 (mobile, simulated throttling) on the local production build, consent card showing (first visit):

      | Page | Perf | A11y | Best pr. | SEO |
      |---|---|---|---|---|
      | Home, Programs, Abacus, Contact (the four the brief names) | 100 | 100 | 100 | 100 |
      | Vedic, Hindi, Public speaking, Spoken English, Art, Personality, Admissions, Blogs + 4 articles, Workshops, FAQs, Privacy | 99–100 | 100 | 100 | 100 |
      | About, Handwriting, Tuition, Calligraphy, Daycare, Gallery | 83–88 | 100 | 100 | 100 |

      The last six are the pages whose largest element is a photo. Their photos are small (21–29 KB) and marked
      high priority, but Lighthouse's simulated slow-4G model counts all ~230 KB of JavaScript requested before the photo
      paints. With real throttling (`throttlingMethod: devtools`) the same pages score 92–96 with LCP 2.2–2.4 s.
      Possible next steps: load zod only when a form is first used (−35 KB on form pages), and a tiny Mukta subset
      for the हिंदी switch (−60 KB on every page). Check again with PageSpeed Insights on the first Vercel preview.
- [x] Fixes from the audit: zod's `new Function` probe (CSP violation) → `jitless`; Kalam Devanagari no longer preloaded
      (−100 KB on every page); hero photos `fetchPriority="high"`; consent card moved into the static HTML (it was becoming
      the late LCP on Contact); FAQ questions got an h2 above them; two colours darkened for contrast (below).
- [x] Verified: build, lint, typecheck clean; all 25 sitemap URLs 200 with one `<h1>`, correct canonical / OG / Twitter
      tags, JSON-LD parses; 404 = status 404 + noindex; 0 CSP violations and 0 console errors on all 26 pages before and
      after allowing analytics; consent flows (allow, refuse, withdraw, reopen, returning visitor, no flash), events in
      `dataLayer`, card never covers WhatsApp or a submit button (390 / 360 px); API suite 29/29.

## Phase 8 — security pass

- [x] `error.tsx` (friendly page inside the site: Try again / Go to Home / WhatsApp) and `global-error.tsx` (own
      `<html>`, styles and fonts). Neither ever shows error details.
- [x] Old `/<page>.html` addresses (23) plus `/index` and `/index.html` → 308 to the clean URL. Fixed destinations, no open redirect.
- [x] `import "server-only"` in `/api/enquiry` (and `enquiry-mail.ts`, from Phase 5).
- [x] Playwright (`@playwright/test` 1.65.2, dev only): `playwright.config.ts` + `tests/`. `npm run test:e2e` runs against
      the last build; it starts `next start` with `FORMSUBMIT_ENDPOINT` on the mock. 91 tests: 25 pages × first visit /
      declined / allowed (no CSP violations, console errors or exceptions; Google only after "Allow"), headers on HTML /
      chunk / API / 404, SRI on the runtime chunk, `.map` 404, GET `/api/enquiry` 405, redirects and open-redirect
      attempts, robots / sitemap / security.txt, and the API suite. **91/91 pass.**
- [x] `scripts/check-client-secrets.mjs` (`npm run check:secrets`): 457 client files, nothing found; a planted secret is caught.
- [x] `import-images.mjs --check` now also checks JPEGs (EXIF, XMP, IPTC). `npm run check:media`: clean.
- [x] Git history searched for secrets (gitleaks isn't installed): nothing found.
- [x] `.github/workflows/ci.yml` (read-only token, SHA-pinned actions, `persist-credentials: false`, no secrets) and
      `.github/dependabot.yml` (npm + actions, weekly, grouped, 3-day cooldown). First run is on this push.
- [x] `public/.well-known/security.txt` (contact still to confirm, question 2).
- [x] Live-site headers: proposed `vercel.json` + README in `E:\Coding\Brain Yoga Classes\live-site-headers\` (outside
      both repos). Tested locally on all 24 live pages + 404: 0 CSP violations, with and without a GA ID. Not deployed
      (question 20).
- [x] `SECURITY.md` finished: versions, headers, CSP decision (with the SRI correction below), form pipeline, test
      results, secrets, CI, incident plan, full owner checklist.
- [x] Verified: typecheck, lint, build clean; `npm audit` 0 (prod and all); no package with an install script.

## Notes / decisions

- **Next.js 16.4.6, not 16.5.0 (for now).** 16.5.0 was published 2 Dec 2026, inside the 3-day `min-release-age` gate,
  and it is not a security patch, so the gate was respected. Upgrade to 16.5.x once it clears; **launch must wait for the
  15 Dec 2026 security release** (SECURITY-PROMPT §1.1).
- **Tailwind via `@tailwindcss/postcss`**, as the bundled 16.4.6 docs describe (the 16.5 template uses a Turbopack loader instead).
- **ESLint 10 peer warnings:** `eslint-plugin-react`, `-import`, `-jsx-a11y` don't list ESLint 10 in their peer ranges yet.
  Dev-only; lint runs correctly. Re-check when those plugins update.
- **Typecheck** runs `next typegen` first so the global `LayoutProps`/`PageProps` types exist.
- **Header CTA goes to the nearest form** (from the designs): `/` → `#visit`, class pages + Daycare → `#book`,
  `/admissions` → `#apply`, `/contact` → `#book-demo`, everywhere else → `/contact#book-demo`. Active link: class pages
  and Daycare highlight Programs, blog articles highlight Blogs (as drawn).
- **Mobile menu sheet** wasn't drawn; built in the design's language: large Bricolage links, coral bead marks the current
  page, plum "Book a free demo" pill, outlined Call + green WhatsApp at the bottom. Mayank may want to restyle.
- **Language switch:** Hindi pages don't exist yet, so हिंदी can't really be selected. Tapping it keeps English and shows
  "Hindi pages are coming soon." for 4 s (the button is `aria-disabled`). The sliding pill comes with the Hindi routes.
- **Language pills** are drawn ~30px tall; an invisible `::before` extends their tap area to ≥ 44px without changing the look.
- **Prefetch 404s in dev:** header/footer links prefetch routes that aren't built yet, so the console shows 404s for them.
  They disappear as pages are added; `/privacy` arrives in Phase 7.
- **Motion 14.14.0, not 15.x:** 15 is inside the release-age gate. `LazyMotion` + `domAnimation` (strict), `m` components,
  `MotionConfig reducedMotion="user"`. Most motion is CSS; Motion is only used where height/layout animates (accordion).
- **Review stars are plum everywhere** (BUILD-BRIEF), although some class-page drawings show gold ★.
- **Reveal-on-scroll is CSS + one IntersectionObserver;** the hidden start state only applies under `@media (scripting: enabled)`,
  so content is always visible without JavaScript.
- **"Once per session" intro:** a ~200-byte inline script in `<head>` reads `sessionStorage` before first paint and adds
  `intro-play` (first homepage load in this tab) or `intro-seen` to `<html>`. CSS does all the animating; `HomeIntro`
  sets the flag, `BeadBand` marks the beads as seen. Landing on another page first and then opening Home skips the hero
  intro but still plays the beads once.
- **Homepage form fields** use the Contact demo names (`Parent_Name`, `WhatsApp_Number`, `Child_Age`, `form: "demo"`);
  age range 2–18 as on the live form (the drawing's input said 3–18).
- **Small layout additions not in the drawing:** hero headline steps to 72px between 900 and 1100px (92px would wrap
  awkwardly there); on phones the abacus-band beads shrink (28/24px) so the longest rod fits 360px; mosaic photo labels
  shrink under 900px so they don't cover the photos; the visit-card map stops growing at 300px tall.
- **Phase 4 decisions:**
  - Class and daycare forms use the Contact demo names (`Parent_Name`, `WhatsApp_Number`, `Child_Age`) plus
    `Preferred_Time`, with `form: "class-demo"` and `Program`. Age ranges come from each design's form: Abacus 4–10,
    Vedic 12–60, Hindi 5–80, Handwriting 5–18, Public speaking 6–18, Tuition 5–16, English 6–18, Art 5–18,
    Personality 6–18, Calligraphy 7–18, Daycare 2–14.
  - No react-hook-form: plain React state + the shared zod schemas (`form-kit.tsx`) keep the bundle smaller.
  - The program chip on each form uses the class colour.
  - Review stars sit inside the speech bubble (some drawings show them above it).
  - The `<4` finder state also gets a "WhatsApp us" link (from the states board).
  - Finder grammar: "an 8-year-old", "an 11-year-old"; "16+" reads "a child aged 16 or older".
  - The Spoken English step-1 bubble uses a smaller font on phones so it isn't clipped at 360 px.
  - Titles and meta descriptions are the live ones (class descriptions include prices, allowed on class pages only);
    Tuition uses the design's title.
  - The class photos on the live site are only 320–426 px wide, so they may look soft on retina screens. Larger
    originals would help.
  - **npx slip:** during this phase `npx prettier` fetched prettier 3.10.1 from npm into the npx cache (outside
    `.npmrc`'s release-age gate) to format one generated file. Nothing was added to the project or run in the app.
    From now on only tools in `package.json` are used.
- **Phase 5 decisions:**
  - BotID runs only in builds made on Vercel (`NEXT_PUBLIC_BOTID` is set from `VERCEL` at build time). Off Vercel the
    server check uses BotID's development mode (`BOTID_DEV_BYPASS`, default "HUMAN"). If BotID errors, the request fails
    closed with 502 and the visitor sees the "didn’t send" state with WhatsApp.
  - `http://localhost:3000` is an allowed origin only when not running on Vercel.
  - The "too fast" trap only counts 0–3 s. A negative time (the visitor’s clock runs ahead of the server’s) is accepted,
    so real parents aren’t silently dropped.
  - Admissions "Just book a free demo" sends `form: "demo"`, the same as Contact.
  - The admission email address is required, as on the live form.
  - Workshop "Remind me" picks travel with the email (`Workshops` field; "Any" if none picked).
  - Titles use the design’s wording with the locality (e.g. "Admissions | Brain Yoga Classes, Raj Nagar Extension");
    meta descriptions are the live ones.
  - The map pin searches the River Heights address. Its iframe only loads when the visitor scrolls near it.
  - On phones the Admissions help aside moves below the form.
  - No "you already sent this" / "already on the list" messages: that would need storing visitors’ details (DPDP), so
    nothing is stored.
  - Gallery filter changes fade and rise the grid (CSS) instead of animating every tile’s position.
  - The gallery videos keep their C2PA "Content Credentials" box (a signed provenance label, no personal data).
  - The Google Maps embed shares the visitor’s IP address with Google when it loads. Mention it in `/privacy` (Phase 7).
  - Empty admission age shows "Enter an age between 4 and 18." (not the under-4 message).
- **Phase 6 decisions:**
  - Article routes are static folders (`src/app/blog-…/page.tsx`), not `[slug]`: the root dynamic segment is already
    `[classSlug]`, and the live URLs have no `/blog/` prefix.
  - The article h1, opening paragraph, read time and contents list live in `src/content/blogs.ts`; the MDX holds the body.
    Heading ids come from `src/lib/heading-id.ts` and must match the `toc` ids (same rule: lowercase, non-alphanumerics →
    `-`, max 48 characters). If a heading changes, change both.
  - Live lines that ended with ":" and introduced a list became paragraphs; Address and Phone lines are `<ContactLine>`.
  - Page titles are the design's; meta descriptions are the live ones (article description = card excerpt).
  - Read times are the design's rule (words ÷ 200, rounded): 4 / 4 / 4 / 3 minutes.
  - Related classes per article: memory → Abacus + Vedic, concentration → Abacus + Handwriting, maths → Vedic + Abacus,
    English → Spoken English + Public speaking.
  - Only the blog card art morphs for now. The class-card and gallery morphs from the brief are not built yet.
  - The drawings' C2PA metadata block was dropped when converting them to React (nothing personal in it).
  - About demo form: dark panel version (`PanelDemoForm`), `form: "demo"` with a Program select; ages 2–18 from the shared
    demo schema (the drawing says 4–18). The header CTA on `/about` goes to `#book`.
  - The hero quote is a `<figure>` with `<figcaption>` (a `<footer>` inside it showed up as a second page footer landmark).
  - About stats (1:5, 25+, 500+, 10+) are the figures on the live homepage.
  - The full live About text is kept inside "Read our full story", including the "Why choose us?" reasons, except the
    line naming Akbar, Hitler and others (removed 6 Dec, question 15).
- **Phase 7 decisions:**
  - Two design colours changed for WCAG AA text contrast: `--red-ink` #D2552E → #B54421 (Kalam notes at 21px were 4.13:1
    on white and ~3.4:1 on tints; now ≥ 4.5:1 on every tint) and `--whatsapp` #2E9E6B → #238155 (white button labels were
    3.38:1, now 4.84:1). Drawings keep their original colours. Mayank may prefer other shades.
  - The consent card wasn't drawn. Built in the site's style: white card, 3px plum outline, two identical plum buttons
    ("Allow analytics" / "No thanks"), bottom-left; on phones it sits above the WhatsApp button. Mayank may want to restyle.
  - The homepage canonical is written `https://brainyogaclassroom.in` (Next drops the root slash); the live site has the
    trailing slash. Same URL for search engines.
  - `Course` JSON-LD uses the class page's opening paragraph as the description, because the meta descriptions mention
    prices, which stay out of structured data until the client approves.
  - No `lastModified` in the sitemap: there are no real change dates, and a made-up one is worse than none.
- **Phase 8 decisions:**
  - **SRI correction.** Phase 1 recorded that SRI hashes "the external chunks". In fact Next 16.4.6 hashes only its
    bootstrap chunks; the ~8 page/layout chunks per page have no `integrity`. All scripts are same-origin and the CSP
    allows no other script host except Google Tag Manager, so the risk is low. The test now checks what is true, and
    SECURITY.md says so. Re-check after the Next upgrade.
  - Next 16.5.0 (2 Dec) is past the age gate now, but was left for the 15 Dec security release so the upgrade and its
    full re-test happen once (question 21).
  - `actions/setup-node` pinned to v7.1.0 rather than v7.2.0 (published 4 days ago); Dependabot will propose updates.
  - CI builds before the Playwright tests (the prompt lists them the other way round): the tests need the build.
  - The `.html` redirects answer 308 without the security headers. A body-less redirect doesn't need them.
  - §8 asked for a pull request on the live site's repo. That repo is the old one I must not touch, and the new repo
    doesn't contain `website/`, so it is a tested proposal in a folder instead.
- **Client answers, 6 Dec 2026** (after Phase 8):
  - **Centre hours:** Mon–Fri 2–7:30 pm, Sat 12–7 pm, Sunday closed (from the client's Google Business Profile).
    One source, `site.hours` in `src/content/site.ts`, shown compactly in three places only: the "Visit us" line on
    /contact (with "Sunday closed"), the last row of every class page's "Course details" table ("Centre hours", replacing
    the `[TIMINGS TO CONFIRM]` row), and `openingHoursSpecification` in the organisation JSON-LD. Not in the header,
    footer or home page. `<Hours>` (`src/components/ui/Hours.tsx`) keeps each day group on one line at 360px.
  - **Privacy notice, "How long we keep it":** the two retention placeholders are gone. Now one plain sentence: form
    details reach the centre by email, are kept only as long as needed to help, then deleted. No Google Analytics period.
  - **Blog dates (assumed):** memory 4 Nov 2026, concentration 14 Oct, maths 23 Sep, English 2 Sep (newest first, all
    before the live-site backup of 17 Nov). Shown as "4 Nov 2026 · 4 min read" on the article header and the /blogs
    cards, and as `datePublished` in the Article JSON-LD. Change them in `src/content/blogs.ts` if the client knows the real ones.
  - **About:** the "…story telling sessions with Akbar, Hitler and our great Indian freedom fighters…" sentence is
    removed from the first "Why choose us?" reason; the rest of that reason is unchanged.
- **Mayank's changes, 6 Dec 2026** (second round):
  - **Founder name is now Sumaan Gupta** (was Sumaan Rastogi) everywhere in the site, including image alt text and the
    privacy notice. The founder photo is renamed `founder-sumaan-gupta.webp`. Not changed: `public/Brochure.pdf`
    (the client's PDF still says Rastogi), the live `website/` and the `design-handoff/` sources. CLAUDE.md is updated.
  - **Every form goes to brainyogaclassroom@gmail.com.** All six forms post to `/api/enquiry`, which now always forwards
    to FormSubmit for `site.email` on Vercel. No env var is needed or can redirect it (see SECURITY.md, "Delivery is pinned").
  - **Delivery tested:** one real test enquiry reached the centre's Gmail on 6 Dec, in Spam. FormSubmit replied after the
    8-second limit, so the form showed its failure message even though the email arrived.
  - **No more duplicates from a slow FormSubmit:** the visitor still waits at most 8 s, but then gets a 202 and an
    "on its way, no need to send it again" message with the button locked, while the server keeps waiting in the
    background (up to 25 s) and logs the late result. See SECURITY.md row 9.
  - **Spam:** can't be fixed in code (FormSubmit sends from its own servers). The fix is a one-time Gmail filter in the
    centre's inbox, "Never send it to Spam"; steps in SECURITY.md's owner checklist.
- **Fix, 6 Dec 2026: forms failed on brainyogaclassesnew.vercel.app.** Every form showed "Your request didn’t send".
  Cause: `/api/enquiry` only accepted requests from brainyogaclassroom.in, www, `VERCEL_URL` (the deployment's unique
  URL) and `VERCEL_BRANCH_URL`. The project's production address, `brainyogaclassesnew.vercel.app`, is a third Vercel
  address (`VERCEL_PROJECT_PRODUCTION_URL`) and wasn't in the list, so the Origin check refused every form with 403
  before anything was sent. Found by sending an invalid request from the live page: 403 before validation, with BotID's
  challenge loading normally. Fix: `VERCEL_PROJECT_PRODUCTION_URL` added to the allowed list (it's set by Vercel and is
  always this project's own address). The API test now checks that address gets 200 and a lookalike gets 403.
- Breakpoints: Tailwind `max-*` variants are `width < N`, the design's CSS is `max-width: N` (≤). 1px difference at exactly 560/900/1100/1180/1240.

## Questions for Mayank

1. ~~New GitHub repo~~ shared 5 Dec: `brainyogaclassesnew`. Kept the `web/` subfolder layout, so Vercel Root Directory = `web`.
2. Which email goes in `/.well-known/security.txt` `Contact:`? For now it's the centre's public address,
   `brainyogaclassroom@gmail.com`. You may prefer your own, since security reports are technical.
3. CSP needs `'unsafe-inline'` in `script-src` (see SECURITY.md). Security headers grade will be A, not A+, unless Next adds inline-script hashing.
4. Brochure: the live `Brochure.pdf` (11 MB) is served at the same URL. Is it still current? A smaller file would help phones.
5. Is "Hindi pages are coming soon." OK for the हिंदी button until the Hindi pages are built?
6. The consent wording on every form is the SECURITY-PROMPT draft ("I’m the parent or guardian. Brain Yoga Classes may
   contact me…"); the client should approve it. The error line "Tick the box so we can contact you about this request."
   is new wording (not on the states boards).
7. Hindi (5–80) and Vedic Maths (12–60) accept adult ages, as drawn, but the field is labelled "Child’s age". Should
   adults be able to book these demos, and should the label change for them?
8. ~~Batch timings~~ 6 Dec: class pages now show the centre hours instead. If each class gets its own batch times later,
   they replace the "Centre hours" row in `ClassDetails.tsx`.
9. The Abacus registration fee (₹750, one time) appears only on the Abacus page, as drawn. Do other classes have one?
10. ~~Centre hours~~ 6 Dec: Mon–Fri 2–7:30 pm, Sat 12–7 pm, Sunday closed.
11. Please confirm the map pin (River Heights Society, Raj Nagar Extension) is the right place.
12. The 5 gallery videos carry a C2PA "Content Credentials" label saying they were provided through Claude. It holds no
    personal data and was left in place, but the client may prefer re-exported originals without it.
13. Workshop reminders: picks are emailed to the centre with the subscriber’s address. Is the client happy to send the
    reminders by hand when workshops open?
14. After the first Vercel preview deploy, check that BotID loads with no CSP errors and that the Firewall rate-limit
    rule is in place (see SECURITY.md). I won’t add Firewall rules without your OK.
15. ~~Akbar/Hitler line~~ 6 Dec: removed.
16. ~~Blog dates~~ 6 Dec: assumed dates (see "Client answers"). Replace them if the client knows the real ones.
17. `/privacy` is a draft. Please have the client (and ideally their lawyer) review it. The retention placeholders were
    replaced on 6 Dec with one plain sentence ("only as long as we need them to help you, then delete them"). Set the
    Google Analytics data retention to the shortest option (2 months) when the GA4 property is created. It also says
    "We don’t use your details for advertising, and we don’t sell them." Please confirm that's true.
18. Google Analytics: please create the GA4 property (or share the existing ID) and set `NEXT_PUBLIC_GA_ID` in Vercel.
    Until then the site has no analytics, no consent card and no "Cookie choices" link.
19. Two colours were darkened for contrast (red notes and the WhatsApp green, see Phase 7 decisions). OK?
20. Live-site security headers (SECURITY-PROMPT §8): the proposed `vercel.json` and how to apply it are in
    `E:\Coding\Brain Yoga Classes\live-site-headers\README.md`. Where should it go: a PR on the repo that deploys the
    live site, or skip it because the new site launches soon? Nothing has been deployed.
21. Next.js: the 15 Dec 2026 16.5.x security release must be installed before launch (`--min-release-age=0` for that one
    install, then the full test run). Shall I do it as soon as it's out?
22. GitHub settings for `brainyogaclassesnew` (owner checklist): repo private, or public with secret scanning + push
    protection; Dependabot alerts + security updates; CodeQL default setup; branch protection on `main` with the CI check.
