# Juanjo Villa — "Arch and Stone" redesign (owner logo, cream + mocha)

Date: 2026-12-02 · Branch: `feature/skill-redesign` (from `main`, live at juanjo-villa.vercel.app)

## Intent

The owner finds the current site "still lacking and ugly — all of it". They want the whole visual identity redone, guided by the installed design skills (brainstorming, ui-ux-pro-max, logo-design, frontend-design, web-design-guidelines), so it reads as a premium tropical villa that welcomes international guests with confidence. Three rounds of new logo concepts did not satisfy them ("not elegant, doesn't show the villa"); they supplied their **existing Juanjo Properti logo** and asked to use it.

Direction: *Use warm cream, mocha and arched frames to make privacy and calm tangible for international travellers, anchored by the owner's J-house mark and the Balinese gateway arch.*

Attributes: **calm but confident**, **warm and architectural**, **sparse but generous**.

## Goals

- **Owner's logo** (decided by owner): the serif J merged with a house roof, 2×2 window and palm, redrawn as a crisp vector by me, same proportions and colours. Sub-line reads **VILLA** instead of PROPERTI (owner's choice). Used in header, footer, favicon, apple-icon, OG image and `public/brand/`.
- **Palette follows the logo** (owner's choice):
  | Role | Hex | Use |
  |---|---|---|
  | Cream canvas | `#F3EEE8` | page background (sampled from logo) |
  | Stone | `#EAE2D8` | alternate sections |
  | Mocha | `#9E7C63` | logo, large display accents, hairlines (fails AA for small text: 3.30:1) |
  | Mocha ink | `#7A5C47` | small labels/eyebrows on light (5.28:1 cream, 4.75:1 stone) |
  | Taupe | `#D9C7B4` | roof-line tone; text on espresso (7.87:1) |
  | Espresso | `#3B2F28` | body text (11.2:1), primary buttons, footer, dark sections |
  | Muted | `#665E57` | secondary text (5.51:1 cream, 4.96:1 stone) |
  Forest green and bronze are retired.
- **Typography:** display serif with roman capitals to echo the logo wordmark — **Cormorant** (300–500) for headings, **Montserrat** for labels, nav, buttons and body (ui-ux-pro-max "Luxury Serif" pairing).
- **Signature:** key images sit in an **arch frame** (semicircular top); one arch focal per viewport, others rectangular.
- Every existing section redesigned: hero, intro, highlights, villa experience, gallery preview, location, testimonials, FAQ, final CTA, footer, inner-page heroes, contact/form.
- Intentional mobile compositions (arch image first, text below).

## Non-goals

- No new pages, routes, content, CMS or booking engine; copy is frozen (existing en/id/zh strings).
- No feature changes: i18n, inquiry form + API, WhatsApp, OTA links, gallery filter + lightbox, map, journal, SEO/metadata/JSON-LD, sitemap, proxy stay as they are.
- No real photography (none exists); placeholders stay the line scenes, re-toned to the new palette, inside arch frames.

## Anti-goals

- Looks like a template; rounded cards, glassmorphism, decorative gradients, glow.
- Heavy dark pages (espresso only for buttons, footer and at most two dark bands).
- Arch overused as wallpaper.
- Logo altered beyond faithful vectorisation and the PROPERTI → VILLA swap.
- Any fabricated villa fact.

## Constraints

- Next.js 16, Cache Components; styles in `src/app/globals.css` + existing components; no new npm dependencies (fonts via `next/font/google`).
- WCAG AA (pairs above verified with ui-ux-pro-max `contrast_check.py`), visible focus, 44 px targets, reduced motion respected; zh keeps CJK fallbacks.
- Lint, `npm test`, `npm run build` pass; checked at 375 / 768 / 1440 px.

## Approaches considered

| | Direction | Outcome |
|---|---|---|
| A | Arch and Stone — light stone, arch frames, Cormorant + Montserrat | **Chosen by owner**, now re-toned to the logo's cream + mocha |
| B | Tropical Night — dark forest, cinematic | Rejected |
| C | Editorial Journal — magazine layout | Rejected |

Logo: three rounds of new concepts (geometric, fine-line serif, pictorial villa) were rejected; owner supplied their own mark.

## Decided details (my calls unless noted)

- **Hero:** light. Desktop: text left (eyebrow, Cormorant headline, supporting line, primary "Book your stay" espresso button + secondary), tall arch image right with thin mocha inner hairline; facts row below (2 Bedrooms · Private pool · Sanur, Bali). Mobile: arch image first.
- **Section rhythm:** cream → stone → espresso (highlights) → cream → stone → cream → stone → espresso (final CTA) → espresso footer with large mocha-toned wordmark.
- **Photo crops:** optional per-photo `focus` (`object-position`) in `src/lib/photos.ts`, default centre.
- **Logo files:** symbol-only SVG (favicon, apple-icon), stacked lockup and horizontal lockup; wordmark letters converted to outlines with fontTools from the chosen serif so brand files have no live text; header/footer use the inline SVG component.
- **Motion:** keep existing reveals, page fade, header tuck-away, lightbox slide; add arch "unveil" (clip-path rise). All off under reduced motion.
- **Release:** one branch, one Vercel preview, merged to `main` only after the owner approves the preview.

## Left to the builder

Spacing scale, type sizes, breakpoints, which images get arches per section (within the one-arch-per-viewport rule), placeholder scene tweaks, component refactors needed without changing behaviour.
