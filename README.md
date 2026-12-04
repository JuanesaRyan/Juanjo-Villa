# Juanjo Villa

Website for **Juanjo Villa** — a private two-bedroom villa with a private swimming pool in Sanur, Bali.
Tropical contemporary luxury: calm, intimate, editorial.

Built with Next.js 16 (App Router, Cache Components), React 19 and TypeScript. No UI framework — one hand-written design system in `frontend/src/app/globals.css`.

## Getting started

```bash
npm install
cp frontend/.env.example frontend/.env.local   # then fill in what you have
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (type-checks and prerenders every page) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm test` | Unit tests in all three folders (`node --test`) |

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

Languages: English (default), Bahasa Indonesia, 中文 — `/en`, `/id`, `/zh`. Locale-less URLs redirect (`frontend/src/proxy.ts`) to the last language the visitor picked, else English.

SEO: per-page titles/descriptions, canonical + `hreflang` alternates, Open Graph/Twitter, generated OG image and favicons, `sitemap.xml`, `robots.txt`, `LodgingBusiness` JSON-LD.

## Project structure

Three folders, linked as npm workspaces from the root `package.json`. It is still one website with one deploy (Vercel Root Directory = `frontend`).

```
database/              @juanjo/database — the Sanity content database
  sanity/              schemas, Studio desk, field generator, page photo slots, merge/map helpers (+ cms.test.ts)
  sanity.config.ts     Studio config (mounted by the frontend at /admin)
  scripts/seed-sanity.ts  one-time migration — do not re-run
backend/               @juanjo/backend — server logic
  inquiry.ts           form data shape + validation (+ inquiry.test.ts), shared with the form
  inquiry-handler.ts   /api/inquiry: validates and forwards to the webhook (+ test)
frontend/              @juanjo/frontend — the Next.js website
  src/app/             [lang] pages, admin, api/inquiry (calls the backend), globals.css, SEO files
  src/components/      Header, Footer, Photo, Gallery, BookingForm, Sections, RibbonScroller…
  src/dictionaries/    en.ts (source of truth), id.ts, zh.ts
  src/lib/             cms.ts (reads Sanity), config.ts, i18n, photos, content, seo
  public/              photos, logo files (see BRAND.md)
  .env.local           secrets (git-ignored)
```

Elsewhere in this README, `src/…` and `public/…` paths are inside `frontend/`.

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

How it works: content lives in the Sanity project `tnk8szpf` (dataset `production`). The site reads it through `frontend/src/lib/cms.ts`; anything missing, or Sanity being unreachable, falls back to the content in the code (`src/dictionaries`, `src/lib/photoRegistry.ts`, `src/lib/config.ts`), so the site never goes blank. Invite more editors at https://www.sanity.io/manage. `database/scripts/seed-sanity.ts` was the one-time migration — do not re-run it after editing has started (it overwrites the admin content).

## Villa photographs

The real villa photos live in `public/images/villa/` and are listed in `src/lib/photos.ts` (id, category, file, orientation, optional `focus` for cropping inside the arch frames). Alt text for each photo is in every dictionary under `photos`.

To add or replace a photo: put the file in `public/images/villa/`, add or edit its row in `src/lib/photos.ts`, and add its alt text to `src/dictionaries/en.ts`, `id.ts` and `zh.ts`. A registry row whose file does not exist yet renders a placeholder (currently `bedroom-2`) and is left out of the gallery. Journal covers go in `public/images/journal/<article-slug>.jpg`.

## Configuration & integrations

Everything is set through environment variables — see `frontend/.env.example`. Nothing is faked: when a value is missing, the UI says so politely.

- **WhatsApp booking** — `NEXT_PUBLIC_WHATSAPP_NUMBER`. Floating button + CTAs open WhatsApp with the prefilled message. Without a number, WhatsApp opens and lets the guest choose the contact.
- **OTA links** — `NEXT_PUBLIC_AIRBNB_URL`, `NEXT_PUBLIC_BOOKING_COM_URL`, `NEXT_PUBLIC_AGODA_URL`, `NEXT_PUBLIC_TRAVELOKA_URL`. These are plain external links, not a live integration.
- **Map** — set `NEXT_PUBLIC_MAP_LAT`/`NEXT_PUBLIC_MAP_LNG` (or `NEXT_PUBLIC_VILLA_ADDRESS`) once verified. Until then the map shows the Sanur area with a note.
- **Inquiry form** — validates on the client and again on the server. With `INQUIRY_WEBHOOK_URL` set, validated inquiries are POSTed there as JSON. Without it, the guest is handed off to WhatsApp with the details pre-filled. The site never presents an inquiry as a confirmed reservation.
- **Future booking engine** — replace the webhook forwarding in `backend/inquiry-handler.ts` (or add `/api/availability`, `/api/rates`) and swap `BookingForm`'s submit handler. The form's data shape (`backend/inquiry.ts`) is the contract.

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
