# Juanjo Villa — Brand identity

## Logo

The owner's **Juanjo** mark: a classic serif **J** joined by a house roof with a chimney step, a 2×2 window and a palm. It is the Juanjo Properti logo with the sub-line set to **VILLA** for this site. Redrawn as clean vector (no live text; wordmark letters are outlined from Cormorant and Montserrat, both SIL Open Font License).

| File | Use |
| --- | --- |
| `public/brand/logo-primary.svg` / `-ivory.svg` | Stacked: mark, JUANJO, ruled VILLA. Print, signage, documents |
| `public/brand/logo-secondary.svg` / `-ivory.svg` | Horizontal: mark + JUANJO VILLA. Tight spaces |
| `public/brand/monogram.svg` / `-ivory.svg` | Mark alone |
| `public/brand/social-avatar.svg` | Social profile picture (1080×1080) |
| `src/app/icon.svg`, `apple-icon.tsx`, `opengraph-image.tsx` | Favicon (simplified small cut: J + roof), home-screen icon, share image |
| `src/components/Logo.tsx` | `Monogram`, `LogoPrimary`, `LogoInline` for the site (currentColor) |

Minimum size: mark 16 px (favicon uses the simplified cut). Clear space: the width of the window on every side.

## Colour (taken from the logo)

| Token | Hex | Role |
| --- | --- | --- |
| Cream | `#F3EEE8` | Page background |
| Stone | `#EAE2D8` | Alternate sections |
| Mocha | `#9E7C63` | Logo, large headings, hairlines — never small text (3.3:1) |
| Mocha ink | `#7A5C47` | Small labels on light (5.28:1 cream, 4.75:1 stone) |
| Taupe | `#D9C7B4` | Text on espresso (7.87:1); roof/palm tone |
| Espresso | `#3B2F28` | Body text (11.2:1), buttons, dark bands |
| Muted | `#665E57` | Secondary text |

Contrast verified with the ui-ux-pro-max checker and pinned by `src/lib/design.test.ts`.

## Typography

- **Cormorant** (300–500): headings and the wordmark.
- **Montserrat** (400/500): navigation, body, buttons, labels — sentence case.
- Chinese falls back to Noto Serif SC / Songti SC and PingFang SC / Microsoft YaHei.

## Signature

The **arch**: hero and page-hero photos sit in a semicircular-topped frame with a hairline inner border, revealed once on load. One arch per view; everything else stays quiet.
