# Juanjo Villa

Website for **Juanjo Villa** — a private two-bedroom villa with a private swimming pool in Sanur, Bali.
Tropical contemporary luxury: calm, intimate, editorial.

Built with Next.js 16 (App Router, Cache Components), React 19 and TypeScript. No UI framework — one hand-written design system in `src/app/globals.css`.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in what you have
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (type-checks and prerenders every page) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm test` | Unit tests for inquiry validation (`node --test`) |

Requires Node.js 22+.

## What's inside

| Route | Page |
| --- | --- |
| `/[lang]` | Home: hero, introduction, highlights, villa experience, gallery preview, location + map, testimonials, FAQ, booking CTA |
| `/[lang]/villa` | The Villa |
| `/[lang]/accommodation` | Two bedrooms, amenities, FAQ |
| `/[lang]/gallery` | Filterable gallery with fullscreen lightbox (keyboard: ← → Esc) |
| `/[lang]/location` | Map, location advantages |
| `/[lang]/experiences` | Ideas around Sanur (clearly not villa services) |
| `/[lang]/contact` | WhatsApp, OTA links, reservation inquiry form, map |
| `/[lang]/journal` and `/[lang]/journal/[slug]` | Bali travel guide (placeholder drafts, `noindex` until published) |
| `/api/inquiry` | Validates inquiries server-side and forwards them to a webhook |

Languages: English (default), Bahasa Indonesia, 中文 — `/en`, `/id`, `/zh`. Locale-less URLs redirect (`src/proxy.ts`) to the last language the visitor picked, else English.

SEO: per-page titles/descriptions, canonical + `hreflang` alternates, Open Graph/Twitter, generated OG image and favicons, `sitemap.xml`, `robots.txt`, `LodgingBusiness` JSON-LD.

## Project structure

```
src/
  app/
    [lang]/            localized pages, layout, template (page transition), not-found
    api/inquiry/       reservation inquiry endpoint
    globals.css        design tokens + all styles
    icon.svg, apple-icon.tsx, opengraph-image.tsx, sitemap.ts, robots.ts, manifest.ts
  components/          Header, Footer, Logo, Photo, Gallery, BookingForm, Sections, Reveal…
  dictionaries/        en.ts (source of truth), id.ts, zh.ts
  lib/
    config.ts          all env-driven settings (WhatsApp, OTA, map, socials)
    i18n.ts, locales.ts
    photos.ts          photo registry (auto-detects files in /public)
    content.ts         testimonials + journal article list
    inquiry.ts         shared form validation (+ inquiry.test.ts)
    seo.ts             metadata helper
public/brand/          logo files (see BRAND.md)
```

## Editing the site (admin)

Open **/admin** (e.g. https://juanjo-villa.vercel.app/admin) on any phone, tablet or computer and log in with the Sanity account that owns the project. Changes go live about a minute after **Publish**.

| Menu | What you edit |
| --- | --- |
| Website text → English / Bahasa Indonesia / 中文 | Every heading, paragraph, button, FAQ and form label on the site |
| Page photos | Which photo appears in each spot of each page |
| Photo library | Upload, replace, describe (3 languages), categorise and order photos; set the focus point with the crop tool |
| Journal articles | Add or edit travel-guide articles (unpublish to hide one) |
| Guest reviews | Genuine reviews only |
| Contact & links | WhatsApp, email, address, map pin, Airbnb / Booking.com / social links |

How it works: content lives in the Sanity project `tnk8szpf` (dataset `production`). The site reads it through `src/lib/cms.ts`; anything missing, or Sanity being unreachable, falls back to the content in the code (`src/dictionaries`, `src/lib/photoRegistry.ts`, `src/lib/config.ts`), so the site never goes blank. Invite more editors at https://www.sanity.io/manage. `scripts/seed-sanity.ts` was the one-time migration — do not re-run it after editing has started (it overwrites the admin content).

## Villa photographs

The real villa photos live in `public/images/villa/` and are listed in `src/lib/photos.ts` (id, category, file, orientation, optional `focus` for cropping inside the arch frames). Alt text for each photo is in every dictionary under `photos`.

To add or replace a photo: put the file in `public/images/villa/`, add or edit its row in `src/lib/photos.ts`, and add its alt text to `src/dictionaries/en.ts`, `id.ts` and `zh.ts`. A registry row whose file does not exist yet renders a placeholder (currently `bedroom-2`) and is left out of the gallery. Journal covers go in `public/images/journal/<article-slug>.jpg`.

## Configuration & integrations

Everything is set through environment variables — see `.env.example`. Nothing is faked: when a value is missing, the UI says so politely.

- **WhatsApp booking** — `NEXT_PUBLIC_WHATSAPP_NUMBER`. Floating button + CTAs open WhatsApp with the prefilled message. Without a number, WhatsApp opens and lets the guest choose the contact.
- **OTA links** — `NEXT_PUBLIC_AIRBNB_URL`, `NEXT_PUBLIC_BOOKING_COM_URL`, `NEXT_PUBLIC_AGODA_URL`, `NEXT_PUBLIC_TRAVELOKA_URL`. These are plain external links, not a live integration.
- **Map** — set `NEXT_PUBLIC_MAP_LAT`/`NEXT_PUBLIC_MAP_LNG` (or `NEXT_PUBLIC_VILLA_ADDRESS`) once verified. Until then the map shows the Sanur area with a note.
- **Inquiry form** — validates on the client and again on the server. With `INQUIRY_WEBHOOK_URL` set, validated inquiries are POSTed there as JSON. Without it, the guest is handed off to WhatsApp with the details pre-filled. The site never presents an inquiry as a confirmed reservation.
- **Future booking engine** — replace the webhook forwarding in `src/app/api/inquiry/route.ts` (or add `/api/availability`, `/api/rates`) and swap `BookingForm`'s submit handler. The form's data shape (`src/lib/inquiry.ts`) is the contract.

## Content rules (please keep)

- Only confirmed facts: 2 bedrooms, private pool, living room, kitchen; close to the beach, main road access, relatively close to the airport, quiet surroundings.
- Bed sizes and capacity show “To be confirmed” — fill `roomSpecs` in `src/app/[lang]/accommodation/page.tsx` when known.
- Testimonials: add only genuine reviews to `src/lib/content.ts` (empty state shows otherwise).
- Journal articles are placeholders marked “Draft”. Set `draft: false` in `src/lib/content.ts` once real, verified text is written — they then join the sitemap and become indexable.

## Adding a language

1. Create `src/dictionaries/<code>.ts` typed as `typeof en` (TypeScript flags any missing key).
2. Add the code to `locales` and `localeLabels` in `src/lib/locales.ts`.
3. Register it in `src/lib/i18n.ts`.

## Brand

See [BRAND.md](BRAND.md).
