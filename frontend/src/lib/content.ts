/**
 * Editorial content that is NOT translated UI copy.
 */

export type Testimonial = { name: string; quote: string; source?: string };

/**
 * Genuine guest reviews only. Add real reviews here (with the guest's permission)
 * and the testimonials section switches from its empty state automatically.
 * Never add invented names, ratings or quotes.
 */
export const testimonials: Testimonial[] = [];

export const journalCategories = ["sanur", "beaches", "culture", "dining", "todo", "tips"] as const;
export type JournalCategory = (typeof journalCategories)[number];

/** Journal articles. Text lives in the dictionaries under journal.articles[slug]. */
export const articles = [
  { slug: "slow-guide-to-sanur", category: "sanur", cover: "/images/journal/slow-guide-to-sanur.jpg", tone: "forest", draft: true },
  { slug: "mornings-on-the-shore", category: "beaches", cover: "/images/journal/mornings-on-the-shore.jpg", tone: "pool", draft: true },
  { slug: "living-culture-of-bali", category: "culture", cover: "/images/journal/living-culture-of-bali.jpg", tone: "exterior", draft: true },
  { slug: "dining-around-sanur", category: "dining", cover: "/images/journal/dining-around-sanur.jpg", tone: "kitchen", draft: true },
  { slug: "beyond-sanur", category: "todo", cover: "/images/journal/beyond-sanur.jpg", tone: "surroundings", draft: true },
  { slug: "practical-notes", category: "tips", cover: "/images/journal/practical-notes.jpg", tone: "living", draft: true },
] as const satisfies readonly { slug: string; category: JournalCategory; cover: string; tone: string; draft: boolean }[];

export type ArticleSlug = (typeof articles)[number]["slug"];
