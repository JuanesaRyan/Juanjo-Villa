# Juanjo Villa — Admin / CMS (Sanity)

Date: 2026-12-03 · Base: `main` (live at juanjo-villa.vercel.app)

## Intent

The owner wants an admin website to change and add the site's text and photos themselves, without a developer, from Android, iOS, tablet and desktop. They chose a **full page editor** (every text on every page, in all three languages), not a small settings form, and chose **approach A: Sanity**, embedded in this Next.js app.

## Goals

- `/admin` on the same domain opens Sanity Studio: responsive on phone, tablet and desktop.
- Login through Sanity accounts (Google or email). Only invited people can edit.
- Editable in EN / ID / ZH side by side:
  - all page text that today lives in `src/dictionaries/{en,id,zh}.ts` (hero, intro, highlights, experience, location, FAQ, villa, accommodation, gallery labels, experiences, contact, form labels, journal, not-found, meta titles/descriptions);
  - FAQ items and highlights: add, remove, reorder;
  - testimonials (genuine reviews): add, remove;
  - journal articles: add new, with cover photo, category, title, excerpt, body, draft flag;
  - site settings: WhatsApp number, email, address, map coordinates, Airbnb / Booking.com / other links, social links.
- Photos: upload, replace, delete, reorder, set category, alt text (3 languages) and focus point (Sanity hotspot/crop). Gallery, hero, ribbon and every page image come from these.
- Changes appear on the live site within about a minute, without a code deploy.
- Today's content (all three dictionaries, 10 graded photos, links) is migrated into Sanity so nothing is lost on day one.

## Non-goals

- A page builder: adding new page types or rearranging section layouts. Layout stays in code; content inside it is editable.
- Booking engine, payments, availability calendar.
- Custom-built admin UI. Sanity Studio is the admin.

## Anti-goals

- The live site breaks or goes blank if Sanity is slow, down or a field is left empty.
- An editor can expose the site to a security hole (secrets in the browser, open write API).
- Editing is awkward on a phone.

## Constraints

- Next.js 16.4 (App Router, Cache Components), React 19.3, Vercel Hobby. Packages verified compatible: `next-sanity` 13.5.1 (peer next ^16, react ^19.2.3, sanity ^5.29||^6), `sanity` 6.27, `@sanity/document-internationalization` 7.0 (or internationalized-array fields), `@sanity/image-url` 2.2.
- Provision Sanity through the Vercel Marketplace (`sanity/project`, native integration, found with `vercel integration discover --category cms`) so env vars are set automatically. The owner must approve the install / account step in the browser.
- Write token server-only (never `NEXT_PUBLIC_`). Revalidation endpoint protected by a secret.
- Keep the existing design, routes, i18n URLs, SEO, inquiry API, tests.

## Approaches considered

| | Approach | Trade-off | Outcome |
|---|---|---|---|
| A | Sanity Studio at `/admin`, content + image CDN in Sanity | Least custom code, best mobile editing, i18n and image hotspot built in; needs a Sanity account (free tier) | **Chosen by owner** |
| B | Custom admin: Next.js forms + database + Vercel Blob + auth | Full control; every editor, upload, crop, i18n and security piece written and maintained by hand | Rejected |
| C | Git-based CMS (TinaCMS / Decap) | Content stays in repo; every save rebuilds (1–2 min), photos bloat the repo, weaker on phones | Rejected |

## Design (my calls unless noted)

- **Studio** mounted at `src/app/admin/[[...tool]]/page.tsx` with its own minimal layout (outside `[lang]`); `src/proxy.ts` matcher excludes `/admin`. `robots.txt` disallows `/admin`.
- **Content model**
  - `siteSettings` (singleton): contact + links.
  - `translations` (one document per language: en / id / zh, via document-internationalization): fields mirror the current `Dictionary` type section by section, so every string on the site has a field. Arrays (FAQ, highlights, experience items, location points, bedrooms, amenities) are editable lists.
  - `photo`: image (hotspot on), category, orientation, order, alt per language.
  - `testimonial`: name, quote, source, language.
  - `article`: slug, category, cover, title / excerpt / body per language, draft.
- **Reading on the site**: `getDictionary(lang)` and the photo / article / settings loaders fetch from Sanity and **deep-merge over the current TypeScript content as fallback**, so an empty or missing field never renders blank and the site still works if Sanity is unreachable. Data fetched in cached functions tagged per type; a Sanity webhook calls `/api/revalidate` (secret) to refresh tags on publish.
- **Images**: Sanity CDN through `next/image` (`remotePatterns` for `cdn.sanity.io`), hotspot → `object-position` (replaces today's `focus` field).
- **Migration**: one script (`scripts/seed-sanity.ts`) pushes the three dictionaries, `content.ts` (articles, testimonials), `config.ts` defaults and the 10 photos from `public/images/villa` into Sanity. Re-runnable without duplicating (deterministic document ids).
- **Access**: owner's account is Sanity project Administrator; more editors can be invited from Sanity's manage page.

## Resolved after builder check (my calls)

- **Which photo goes where:** every image spot on a page (home hero, intro pair, band, experience mosaic, each page hero, villa/accommodation feature images, final CTA background, highlights background) is an **image field on that page's settings that references a photo from the library**. Seeded with today's choices. The gallery and ribbon show the whole library in its order. Sanity blocks deleting a photo that a page still uses, so no spot goes empty by accident.
- **Fallback rule:** Sanity content wins as a whole — a list from Sanity (FAQ, highlights, photos…) replaces the code list entirely, so deleting an item really removes it. The TypeScript copy is used only when the Sanity document is missing, a field is undefined, or Sanity can't be reached. Text fields the page needs are marked required in Studio, so they can't be published blank by mistake.
- **Article "draft" flag:** keeps today's behaviour — shown with a Draft badge and note, `noindex`, left out of the sitemap. Sanity's own unpublished drafts never reach the site (that is how an editor hides an article).
- **Testimonials:** one list, shown on all three language versions in the language the guest wrote it (no per-language filtering).

## Left to the builder

Exact schema field names, Studio desk structure (grouping by page), preview pane, revalidation tag names, whether i18n uses document-internationalization or internationalized-array fields, and test shape — as long as the goals and anti-goals hold.
