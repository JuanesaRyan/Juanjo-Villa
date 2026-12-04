/** Pure mapping from Sanity documents to the shapes the site already renders. */
export type SitePhoto = { id: string; category: string; ratio: "landscape" | "portrait"; src: string | null; alt: string; focus?: string };

export type SanityPhoto = {
  _id: string;
  category?: string;
  ratio?: string;
  alt?: Record<string, string | undefined> | null;
  image?: { asset?: { url?: string } | null; hotspot?: { x: number; y: number } | null } | null;
} | null;

/** Item i of a list, wrapping around: a list edited to a different length never crashes the page. */
export const cycle = <T>(list: readonly T[], i: number): T => list[i % list.length];

/** Text in the visitor's language, else English, else empty. */
export const pick = (value: Record<string, string | undefined> | null | undefined, lang: string) => value?.[lang] || value?.en || "";

const pct = (n: number) => `${Math.round(n * 100)}%`;

export function toPhoto(p: SanityPhoto, lang: string): SitePhoto | null {
  const url = p?.image?.asset?.url;
  if (!p || !url) return null;
  const hotspot = p.image?.hotspot;
  return {
    id: p._id.replace(/^(drafts\.)?photo-/, ""),
    category: p.category ?? "pool",
    ratio: p.ratio === "landscape" ? "landscape" : "portrait",
    src: url,
    ...(hotspot ? { focus: `${pct(hotspot.x)} ${pct(hotspot.y)}` } : {}),
    alt: pick(p.alt, lang),
  };
}

/** The photo an editor picked for a page spot, or the code default when none is set or it has no image. */
export function resolveSlot<T extends SitePhoto>(p: SanityPhoto, lang: string, fallback: T): SitePhoto | T {
  return toPhoto(p, lang) ?? fallback;
}
