/** Photo list shared by the site (code fallback) and database/scripts/seed-sanity.ts. Pure: no server-only imports. */
export const photoCategories = ["pool", "bedrooms", "living", "bathroom", "exterior", "surroundings"] as const;
export type PhotoCategory = (typeof photoCategories)[number];

/**
 * Photo registry. To use real villa photography, drop files into /public with
 * exactly these paths — they are picked up automatically at build time.
 * Until a file exists, an art-directed placeholder is rendered instead.
 */
export const registry = [
  { id: "pool1", category: "pool", src: "/images/villa/pool-1.webp", ratio: "portrait", focus: "50% 60%" },
  { id: "exterior1", category: "exterior", src: "/images/villa/exterior-1.webp", ratio: "portrait" },
  { id: "bedroom1", category: "bedrooms", src: "/images/villa/bedroom-1.webp", ratio: "portrait", focus: "50% 70%" },
  { id: "living2", category: "living", src: "/images/villa/living-2.webp", ratio: "portrait" },
  { id: "pool2", category: "pool", src: "/images/villa/pool-2.webp", ratio: "portrait", focus: "50% 30%" },
  { id: "bathroom1", category: "bathroom", src: "/images/villa/bathroom-1.webp", ratio: "landscape" },
  { id: "surroundings1", category: "surroundings", src: "/images/villa/surroundings-1.webp", ratio: "portrait" },
  { id: "exterior2", category: "exterior", src: "/images/villa/exterior-2.webp", ratio: "portrait" },
  { id: "living1", category: "living", src: "/images/villa/living-1.webp", ratio: "portrait" },
  { id: "pool3", category: "pool", src: "/images/villa/pool-3.webp", ratio: "portrait" },
  // No photo yet: renders a placeholder; hidden from the gallery while real photos exist.
  { id: "bedroom2", category: "bedrooms", src: "/images/villa/bedroom-2.webp", ratio: "portrait" },
] as const satisfies readonly { id: string; category: PhotoCategory; src: string; ratio: "landscape" | "portrait"; focus?: string }[];

