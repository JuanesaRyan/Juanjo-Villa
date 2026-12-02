# Juanjo Villa — Brand identity

## Concept: “The Gate”

The monogram is a single continuous idea drawn in three thin lines:

1. **An arched doorway** — the entrance to a private retreat, echoing tropical and Balinese gateway architecture.
2. **A J** — hung inside the arch like a figure standing in the doorway.
3. **Two water lines** — the private pool, the calm horizon of Sanur.

It avoids palm trees and clip-art; it reads as architecture, privacy and water. Strokes are hairline and round-capped, so the mark feels drawn rather than built.

## Marks

| File | Use |
| --- | --- |
| `public/brand/logo-primary.svg` / `-ivory.svg` | Primary: monogram + stacked “JUANJO / VILLA · SANUR · BALI”. Footer, print, signage |
| `public/brand/logo-secondary.svg` / `-ivory.svg` | Secondary: single-line wordmark. Navigation, tight spaces |
| `public/brand/monogram.svg` / `-ivory.svg` | Monogram alone. Stamps, embossing, details |
| `src/app/icon.svg`, `apple-icon.tsx` | Favicon / home-screen icon (ivory monogram on forest) |
| `public/brand/social-avatar.svg` | Social profile picture (1080×1080) |
| `src/components/Logo.tsx` | React components (`Monogram`, `LogoPrimary`, `LogoInline`) — use these on the site |

Clear space: at least the width of the arch on every side. Minimum size: monogram 16px tall on screen, 8mm in print.
For print production, convert the wordmark text in the SVGs to outlines with the brand fonts installed.

## Colour

| Token | Hex | Role |
| --- | --- | --- |
| Warm ivory | `#F6F3EC` | Main background |
| Ivory 2 | `#EFE9DE` | Alternate section background |
| Sand beige | `#E5D9C8` | Soft surfaces, text on dark |
| Deep forest | `#263D32` | Brand colour, buttons, dark sections |
| Forest 2 | `#1B2C24` | Deepest shadow tone |
| Warm charcoal | `#242522` | Body text, footer |
| Stone | `#5F5E57` | Secondary text (AA on ivory) |
| Muted bronze | `#A68B65` | Monogram on dark, hairlines, accents |
| Bronze ink | `#7D6545` | Bronze for small text on light backgrounds (AA) |

Rules: no gradients as decoration, no neon, no gold foil effects. Bronze is an accent — never a large fill.

## Typography

- **Cormorant Garamond** (300/400/500) — headings, wordmark, storytelling. Light weight, tight leading.
- **Jost** (300/400) — navigation, body, buttons. Uppercase labels use wide tracking (0.16–0.28em).
- Chinese falls back to Noto Serif SC / Songti SC and PingFang SC / Microsoft YaHei with reduced tracking.

## Voice

Calm, warm, precise. Short sentences. Never overclaim: describe only what is confirmed.
