# Arch and Stone Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Re-skin the live Juanjo Villa site with the owner's J-house logo, a cream + mocha palette and arch-framed editorial layouts, without changing any feature.

**Architecture:** All visual decisions stay in `src/app/globals.css` (tokens on `:root`) plus existing components; page TSX only changes markup structure where a layout needs it. The logo becomes inline SVG paths in `src/components/Logo.tsx` and static SVGs in `public/brand/`.

**Tech Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, `next/font/google`, Python (fontTools) for one-off logo outlining.

**Spec:** `docs/superpowers/specs/2026-12-02-arch-and-stone-redesign-design.md`

## Global Constraints

- Palette exactly: cream `#F3EEE8`, stone `#EAE2D8`, mocha `#9E7C63` (never small text), mocha ink `#7A5C47`, taupe `#D9C7B4`, espresso `#3B2F28`, muted `#665E57`. No forest `#263D32` or bronze `#A68B65` left in `src/`.
- Fonts: Cormorant 300/400/500 (display) + Montserrat 400/500 (UI/body), via `next/font/google`. No new npm dependencies.
- Logo sub-line text `VILLA`; logo otherwise faithful to the owner's mark.
- Copy frozen: no dictionary key added, removed or reworded.
- One arch-framed focal image per viewport; no rounded cards, gradients-as-decoration, glass, glow.
- WCAG AA text contrast, visible focus, 44 px targets, `prefers-reduced-motion` disables all new motion.
- `npm run lint`, `npm test`, `npm run build` pass; checked at 375 / 768 / 1440 px.

## Review Focus

- Chinese (zh) hero and section headings (shorter but taller glyphs) must not overflow arch layouts → checked in Task 6 viewport sweep for `/zh`.
- 375 px hero: arch image + headline + two buttons fit without horizontal scroll → Task 6 overflow script.
- Keyboard focus on espresso buttons and cream links stays visible (focus ring colour vs both backgrounds) → Task 6 tab-through.
- Reduced motion: arch unveil and reveals render final state immediately → Task 6 emulated `prefers-reduced-motion`.
- A real landscape photo inside a tall arch keeps its subject (focus) → Task 3 `focus` field honoured in `<Photo>` (`style.objectPosition`).

---

### Task 1: Owner logo as vector + brand assets

**Files:**
- Modify: `src/components/Logo.tsx` (replace `Monogram` paths; keep exports `Monogram`, `LogoPrimary`, `LogoInline`)
- Modify: `src/app/icon.svg`, `src/app/apple-icon.tsx`, `src/app/opengraph-image.tsx`
- Replace: `public/brand/{monogram,monogram-ivory,logo-primary,logo-primary-ivory,logo-secondary,logo-secondary-ivory,social-avatar}.svg`
- Scratch (not committed): tracing reference = owner screenshot crop

**Interfaces:**
- Produces: `Monogram({className,title})` renders the J-house mark in `currentColor` (roof/palm at 55% opacity of the same colour); `LogoPrimary` = mark over `JUANJO` + `— VILLA —`; `LogoInline` = mark + `JUANJO VILLA` on one line.

- [ ] Step 1: Redraw the mark in a 256×256 SVG: serif J (bracketed top serif, tapered stem, ball-terminal hook, small step/chimney on left of stem), roof chevron crossing the stem, 2×2 window, palm right. Fill only, no strokes in final.
- [ ] Step 2: Run `svg_audit.py` on the mark → score ≥ 95, no WARN; render 512 px and compare side-by-side with the owner crop.
- [ ] Step 3: Outline `JUANJO` and `VILLA` from Cormorant with fontTools into path data for the brand SVG lockups.
- [ ] Step 4: Wire `Logo.tsx`, `icon.svg` (mark mocha on cream), apple-icon + OG image (mocha mark on cream, wordmark), brand files (mocha + cream-reversed versions).
- [ ] Step 5: `npm run build` passes; commit `feat(brand): owner J-house logo as vector`.

### Task 2: Palette, fonts and base tokens

**Files:**
- Modify: `src/app/globals.css` (`:root` tokens, base, buttons, header, eyebrow, links)
- Modify: `src/app/[lang]/layout.tsx` (fonts; `viewport.themeColor` → `#3B2F28`)
- Modify: `src/app/manifest.ts` (`background_color #F3EEE8`, `theme_color #3B2F28`)
- Modify: `BRAND.md` (new palette/type/logo)

**Interfaces:**
- Produces CSS custom properties used by every later task: `--cream --stone --mocha --mocha-ink --taupe --espresso --muted --line --line-light --serif --sans`. Old names `--ivory --sand --forest --bronze --bronze-ink --charcoal --stone(old meaning)` removed; every usage migrated.

- [ ] Step 1: Replace tokens; `rg -n "forest|bronze|ivory|charcoal|#263D32|#A68B65" src` returns nothing.
- [ ] Step 2: Swap fonts to Cormorant + Montserrat (CSS vars `--font-serif`, `--font-sans` unchanged names).
- [ ] Step 3: Run contrast checker for every text/background pair used (list in spec) → all PASS.
- [ ] Step 4: `npm run lint && npm run build` pass; commit `feat(design): cream + mocha tokens, Cormorant + Montserrat`.

### Task 3: Arch frame, photo focus, placeholder re-tone

**Files:**
- Modify: `src/lib/photos.ts` (add optional `focus?: string` to registry rows and `Photo` type, default `"center"`)
- Modify: `src/components/Photo.tsx` (prop `focus?: string` → `style={{ objectPosition: focus }}` on `<Image>`; placeholder tones to new palette)
- Modify: `src/app/globals.css` (`.arch` frame class: `border-radius: 999px 999px 0 0`, inner mocha hairline via `::after`, unveil animation `clip-path: inset(100% 0 0 0)` → `inset(0)` on `.is-visible`)

**Interfaces:**
- Produces: CSS class `.arch` usable on any `.frame`; `Photo` accepts `focus`.

- [ ] Step 1: Implement; placeholder tones = cream/stone/taupe/espresso only.
- [ ] Step 2: `npm run build` passes; commit `feat(design): arch frames and photo focus`.

### Task 4: Home page sections

**Files:**
- Modify: `src/app/[lang]/page.tsx`, `src/components/Sections.tsx`, `src/components/Gallery.tsx` (class names only if needed), `src/app/globals.css`

- [ ] Step 1: Hero (light): two-column grid, text left, `.frame.arch` right, facts row; mobile arch first.
- [ ] Step 2: Intro (cream), highlights (espresso band, taupe text, mocha numerals large), experience band + mosaic (stone), gallery preview (cream), location (stone), testimonials (cream), FAQ (stone), final CTA (espresso, centred, arch outline motif).
- [ ] Step 3: `npm run build`; visual check 1440 + 375; commit `feat(home): arch and stone layout`.

### Task 5: Inner pages, header, footer, form

**Files:**
- Modify: `src/components/Sections.tsx` (`PageHero` → light split hero with arch image), `src/components/Header.tsx` (no logic change), `src/components/Footer.tsx`, `src/app/globals.css`

- [ ] Step 1: PageHero light variant used by villa/accommodation/gallery/location/experiences/contact/journal; article hero same pattern.
- [ ] Step 2: Header: transparent over cream hero means dark text from the start (no white-on-light); mobile menu espresso.
- [ ] Step 3: Footer espresso with `LogoPrimary` in mocha/taupe, large outlined wordmark at 10% opacity.
- [ ] Step 4: Form fields, filters, lightbox chrome retoned.
- [ ] Step 5: Build; commit `feat(pages): inner pages, header, footer, form`.

### Task 6: Audit and verification

- [ ] Step 1: Run web-design-guidelines skill against changed files; fix findings.
- [ ] Step 2: `npm run lint`, `npm test`, `npm run build` all pass.
- [ ] Step 3: Overflow + broken-image sweep: 9 routes × 3 locales × 375/768 px → `{}`.
- [ ] Step 4: Tab-through header/hero/form; reduced-motion emulation; screenshots 1440/375 of home, villa, contact.
- [ ] Step 5: Commit, `git push -u origin feature/skill-redesign`, report Vercel preview URL.
