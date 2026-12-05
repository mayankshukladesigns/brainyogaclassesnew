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
- [ ] "Cookie choices" footer link (Phase 7, with the consent card)
- [ ] `.github/workflows/ci.yml`, `.github/dependabot.yml` (repo root — waiting for the new repo's layout)
- [ ] Copy remaining images / illustrations into `public/` + metadata strip script

## Phases 2–8

- [x] 2. Shared UI and section components (see below)
- [x] 3. Homepage + first-load animation (see below)
- [x] 4. Programs, class template + 10 class pages, Daycare (see below)
- [ ] 5. `/api/enquiry`, Admissions, Contact, FAQs, Gallery, Workshops
- [ ] 6. About, Blogs + 4 MDX articles, 404
- [ ] 7. SEO, analytics + consent card, `/privacy`, Lighthouse
- [ ] 8. Security pass, `SECURITY.md` final, live-site headers PR (§8)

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
- Breakpoints: Tailwind `max-*` variants are `width < N`, the design's CSS is `max-width: N` (≤). 1px difference at exactly 560/900/1100/1180/1240.

## Questions for Mayank

1. ~~New GitHub repo~~ shared 5 Dec: `brainyogaclassesnew`. Kept the `web/` subfolder layout, so Vercel Root Directory = `web`.
2. Which email goes in `/.well-known/security.txt` `Contact:`?
3. CSP needs `'unsafe-inline'` in `script-src` (see SECURITY.md). Security headers grade will be A, not A+, unless Next adds inline-script hashing.
4. Brochure: the live `Brochure.pdf` (11 MB) is served at the same URL. Is it still current? A smaller file would help phones.
5. Is "Hindi pages are coming soon." OK for the हिंदी button until the Hindi pages are built?
6. The consent wording on every form is the SECURITY-PROMPT draft ("I’m the parent or guardian. Brain Yoga Classes may
   contact me…"); the client should approve it. The error line "Tick the box so we can contact you about this request."
   is new wording (not on the states boards).
7. Hindi (5–80) and Vedic Maths (12–60) accept adult ages, as drawn, but the field is labelled "Child’s age". Should
   adults be able to book these demos, and should the label change for them?
8. Batch timings on all 10 class pages show `[TIMINGS TO CONFIRM]`. Please send the real timings for each class.
9. The Abacus registration fee (₹750, one time) appears only on the Abacus page, as drawn. Do other classes have one?
