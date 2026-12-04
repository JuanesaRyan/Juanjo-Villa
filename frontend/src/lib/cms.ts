import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "next-sanity";
import { clientOptions } from "@juanjo/database/sanity/env";
import { mergeContent, safe } from "@juanjo/database/sanity/merge";
import { pick, resolveSlot, toPhoto, type SanityPhoto, type SitePhoto } from "@juanjo/database/sanity/map";
import { SLOTS, type SlotName } from "@juanjo/database/sanity/slots";
import { siteConfig } from "./config";
import { articles as codeArticles, testimonials as codeTestimonials, type JournalCategory, type Testimonial } from "./content";
import { getDictionary, type Dictionary, type Locale } from "./i18n";
import { getPhotos, publicFile } from "./photos";

const client = createClient(clientOptions);
const FAILED = "__sanity_failed__";

/** Every Sanity read goes through here: cached, refreshed at most every 60 s after an editor publishes. */
async function cachedQuery(groq: string, params: Record<string, string>): Promise<unknown> {
  "use cache";
  cacheTag("sanity");
  try {
    const data = await client.fetch(groq, params);
    cacheLife({ revalidate: 60 });
    return data;
  } catch (err) {
    // Cache the failure only briefly, so the page retries Sanity soon instead of freezing on code content.
    console.error("[cms] Sanity request failed:", err instanceof Error ? err.message : err);
    cacheLife({ revalidate: 10, expire: 60 });
    return FAILED;
  }
}

async function query<T>(groq: string, params: Record<string, string> = {}): Promise<T> {
  const data = await cachedQuery(groq, params);
  if (data === FAILED) throw new Error("Sanity unavailable");
  return data as T;
}

const PHOTO = `_id, category, ratio, alt, image{ hotspot, asset->{ url } }`;

/** Page text: Sanity first, code dictionary for anything missing or when Sanity is unreachable. */
export async function getContent(lang: Locale): Promise<Dictionary> {
  const code = getDictionary(lang);
  return safe(async () => mergeContent(code, await query(`*[_id == $id][0]`, { id: `translations-${lang}` })), code);
}

/** Photo library in gallery order; the code photos while Sanity has none. */
export async function getPhotoLibrary(lang: Locale): Promise<SitePhoto[]> {
  const code = getPhotos(getDictionary(lang).photos);
  return safe(async () => {
    const rows = await query<SanityPhoto[]>(`*[_type == "photo"] | order(order asc, _createdAt asc){ ${PHOTO} }`);
    const photos = rows.map((p) => toPhoto(p, lang)).filter((p): p is SitePhoto => p !== null);
    return photos.length ? photos : code;
  }, code);
}

/** Resolves every page photo spot: the editor's pick, else the default photo from the library/code. */
export async function getSlots(lang: Locale, library: SitePhoto[]): Promise<Record<SlotName, SitePhoto>> {
  const code = getPhotos(getDictionary(lang).photos);
  const byId = (id: string) => library.find((p) => p.id === id) ?? code.find((p) => p.id === id) ?? code[0];
  const projection = Object.keys(SLOTS).map((name) => `${name}->{ ${PHOTO} }`).join(", ");
  const picked = await safe(() => query<Record<string, SanityPhoto> | null>(`*[_id == "pageMedia"][0]{ ${projection} }`), null);
  return Object.fromEntries(
    (Object.keys(SLOTS) as SlotName[]).map((name) => [name, resolveSlot(picked?.[name] ?? null, lang, byId(SLOTS[name].fallback))]),
  ) as Record<SlotName, SitePhoto>;
}

type SanitySettings = Partial<Record<"whatsappNumber" | "email" | "address" | "mapsUrl" | "airbnb" | "bookingCom" | "agoda" | "traveloka" | "instagram" | "facebook" | "tiktok", string>> & {
  geo?: { lat: number; lng: number } | null;
};

export type Site = {
  name: string;
  url: string;
  locality: string;
  region: string;
  countryCode: string;
  whatsappNumber: string;
  email: string;
  address: string;
  mapsUrl: string;
  geo: { lat: number; lng: number } | null;
  otaLinks: { name: string; url: string }[];
  socials: { name: string; url: string }[];
};

const codeSite: Site = { ...siteConfig, otaLinks: [...siteConfig.otaLinks], socials: [...siteConfig.socials] };

/** Contact details and links: fields set in Studio override the code defaults one by one. */
export async function getSite(): Promise<Site> {
  return safe(async () => {
    const s = await query<SanitySettings | null>(`*[_id == "siteSettings"][0]`);
    if (!s) return codeSite;
    const link = (name: string, value: string | undefined, fallback?: string) => ({ name, url: value ?? fallback ?? "" });
    const codeUrl = (name: string) => [...siteConfig.otaLinks, ...siteConfig.socials].find((l) => l.name === name)?.url;
    return {
      ...codeSite,
      whatsappNumber: (s.whatsappNumber ?? codeSite.whatsappNumber).replace(/\D/g, ""),
      email: s.email ?? codeSite.email,
      address: s.address ?? codeSite.address,
      mapsUrl: s.mapsUrl ?? codeSite.mapsUrl,
      geo: s.geo ? { lat: s.geo.lat, lng: s.geo.lng } : codeSite.geo,
      otaLinks: [link("Airbnb", s.airbnb, codeUrl("Airbnb")), link("Booking.com", s.bookingCom, codeUrl("Booking.com")), link("Agoda", s.agoda, codeUrl("Agoda")), link("Traveloka", s.traveloka, codeUrl("Traveloka"))].filter((l) => l.url),
      socials: [link("Instagram", s.instagram, codeUrl("Instagram")), link("Facebook", s.facebook, codeUrl("Facebook")), link("TikTok", s.tiktok, codeUrl("TikTok"))].filter((l) => l.url),
    };
  }, codeSite);
}

/** Genuine guest reviews: Studio list when it has any documents, else the code list. */
export async function getTestimonials(): Promise<Testimonial[]> {
  return safe(async () => {
    const rows = await query<Testimonial[]>(`*[_type == "testimonial"] | order(_createdAt asc){ name, quote, source }`);
    return rows.length ? rows : codeTestimonials;
  }, codeTestimonials);
}

export type Article = {
  slug: string;
  category: JournalCategory;
  cover: string | null;
  focus?: string;
  tone: string;
  draft: boolean;
  title: string;
  excerpt: string;
  body: string[];
};

type SanityArticle = {
  slug: string;
  category: JournalCategory;
  draft?: boolean;
  title?: Record<string, string>;
  excerpt?: Record<string, string>;
  body?: Record<string, string[]>;
  cover?: { hotspot?: { x: number; y: number } | null; asset?: { url?: string } | null } | null;
};

/** Journal: Studio articles when any are published, else the code articles. */
export async function getArticles(lang: Locale): Promise<Article[]> {
  const j = getDictionary(lang).journal;
  const code: Article[] = codeArticles.map((a) => ({ ...a, cover: publicFile(a.cover), title: j.articles[a.slug].title, excerpt: j.articles[a.slug].excerpt, body: [...j.articles[a.slug].body] }));
  return safe(async () => {
    const rows = await query<SanityArticle[]>(`*[_type == "article" && defined(slug.current)] | order(order asc, _createdAt desc){ "slug": slug.current, category, draft, title, excerpt, body, cover{ hotspot, asset->{ url } } }`);
    if (!rows.length) return code;
    return rows.map((a) => ({
      slug: a.slug,
      category: a.category,
      cover: a.cover?.asset?.url ?? null,
      ...(a.cover?.hotspot ? { focus: `${Math.round(a.cover.hotspot.x * 100)}% ${Math.round(a.cover.hotspot.y * 100)}%` } : {}),
      tone: "pool",
      draft: a.draft ?? false,
      title: pick(a.title, lang),
      excerpt: pick(a.excerpt, lang),
      body: a.body?.[lang]?.length ? a.body[lang] : (a.body?.en ?? []),
    }));
  }, code);
}
