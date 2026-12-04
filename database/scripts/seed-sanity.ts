/**
 * One-time migration of today's site content into Sanity (the admin at /admin).
 *
 *   node --env-file=frontend/.env.local database/scripts/seed-sanity.ts
 *
 * Needs SANITY_API_WRITE_TOKEN (editor token) in .env.local. Document ids are
 * fixed, so a re-run updates the same documents instead of duplicating them —
 * but it also OVERWRITES edits made in the admin. Run it only to set up a fresh
 * project, never after the owner has started editing.
 */
import { createReadStream, existsSync } from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";
import en from "@juanjo/frontend/src/dictionaries/en.ts";
import id from "@juanjo/frontend/src/dictionaries/id.ts";
import zh from "@juanjo/frontend/src/dictionaries/zh.ts";
import { articles } from "@juanjo/frontend/src/lib/content.ts";
import { siteConfig } from "@juanjo/frontend/src/lib/config.ts";
import { registry } from "@juanjo/frontend/src/lib/photoRegistry.ts";
import { SLOTS } from "../sanity/slots.ts";
import { apiVersion, dataset, projectId } from "../sanity/env.ts";

const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) throw new Error("SANITY_API_WRITE_TOKEN missing: run with --env-file=frontend/.env.local");

const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });
const dicts = { en, id, zh } as const;
const langs = ["en", "id", "zh"] as const;

/** Sanity needs a stable _key on every object inside an array. */
function withKeys(value: unknown, key = "k"): unknown {
  if (Array.isArray(value)) return value.map((v, i) => (typeof v === "object" && v !== null ? { _key: `${key}${i}`, ...(withKeys(v, `${key}${i}_`) as object) } : v));
  if (typeof value === "object" && value !== null) return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withKeys(v, `${k}_`)]));
  return value;
}

const percent = (focus: string | undefined) => {
  if (!focus) return undefined;
  const [x, y] = focus.split(" ").map((v) => parseFloat(v) / 100);
  return { _type: "sanity.imageHotspot", x, y, width: 1, height: 1 };
};

async function main() {
  const tx = client.transaction();

  // 1. Website text, one document per language (photo alt text and articles live elsewhere).
  for (const lang of langs) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- photos and articles are their own documents
    const { photos: _photos, journal, ...rest } = dicts[lang];
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { articles: _articles, ...journalRest } = journal;
    tx.createOrReplace({ _id: `translations-${lang}`, _type: "translations", language: lang, ...(withKeys({ ...rest, journal: journalRest }) as object) });
  }

  // 2. Photo library: upload the graded photos (Sanity de-duplicates identical files).
  const uploaded = new Set<string>();
  for (const [i, p] of registry.entries()) {
    const file = path.join("frontend", "public", p.src);
    if (!existsSync(file)) continue;
    const asset = await client.assets.upload("image", createReadStream(file), { filename: path.basename(file) });
    const alt = Object.fromEntries(langs.map((l) => [l, dicts[l].photos[p.id]]));
    const focus = "focus" in p ? p.focus : undefined;
    tx.createOrReplace({
      _id: `photo-${p.id}`,
      _type: "photo",
      image: { _type: "image", asset: { _type: "reference", _ref: asset._id }, ...(focus ? { hotspot: percent(focus) } : {}) },
      alt,
      category: p.category,
      ratio: p.ratio,
      order: (i + 1) * 10,
    });
    uploaded.add(p.id);
    console.log(`photo ${p.id} ✓`);
  }

  // 3. Page photos: today's choice for every spot (spots whose photo isn't uploaded stay empty → code fallback).
  const media = Object.fromEntries(
    Object.entries(SLOTS)
      .filter(([, s]) => uploaded.has(s.fallback))
      .map(([name, s]) => [name, { _type: "reference", _ref: `photo-${s.fallback}` }]),
  );
  tx.createOrReplace({ _id: "pageMedia", _type: "pageMedia", ...media });

  // 4. Contact & links.
  const ota = (name: string) => siteConfig.otaLinks.find((l) => l.name === name)?.url;
  tx.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    whatsappNumber: siteConfig.whatsappNumber,
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    ...(siteConfig.address ? { address: siteConfig.address } : {}),
    ...(ota("Airbnb") ? { airbnb: ota("Airbnb") } : {}),
    ...(ota("Booking.com") ? { bookingCom: ota("Booking.com") } : {}),
  });

  // 5. Journal articles (text from each dictionary).
  for (const [i, a] of articles.entries()) {
    const field = (k: "title" | "excerpt") => Object.fromEntries(langs.map((l) => [l, dicts[l].journal.articles[a.slug][k]]));
    tx.createOrReplace({
      _id: `article-${a.slug}`,
      _type: "article",
      slug: { _type: "slug", current: a.slug },
      category: a.category,
      draft: a.draft,
      order: (i + 1) * 10,
      title: field("title"),
      excerpt: field("excerpt"),
      body: Object.fromEntries(langs.map((l) => [l, [...dicts[l].journal.articles[a.slug].body]])),
    });
  }

  const res = await tx.commit();
  console.log(`committed ${res.results.length} documents`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
