/**
 * Every photo spot on the site, with the photo it shows when the editor has not
 * picked one in Studio ("Page photos"). Shared by the schema and the site.
 */
export const SLOTS = {
  homeHero: { page: "Home", title: "Hero background", fallback: "pool3" },
  homeArch: { page: "Home", title: "Hero arch", fallback: "pool2" },
  introMain: { page: "Home", title: "Welcome — large photo", fallback: "exterior1" },
  introInset: { page: "Home", title: "Welcome — small photo", fallback: "pool1" },
  band: { page: "Home", title: "Full-width band", fallback: "exterior2" },
  highlightsBg: { page: "Home", title: "Essentials background", fallback: "living2" },
  story1: { page: "Home", title: "Experience 1", fallback: "exterior2" },
  story2: { page: "Home", title: "Experience 2", fallback: "pool2" },
  story3: { page: "Home", title: "Experience 3", fallback: "living1" },
  story4: { page: "Home", title: "Experience 4", fallback: "bedroom1" },
  story5: { page: "Home", title: "Experience 5", fallback: "surroundings1" },
  ctaBg: { page: "All pages", title: "Reservation banner background", fallback: "pool2" },
  heroVilla: { page: "The Villa", title: "Header photo", fallback: "exterior2" },
  villa1: { page: "The Villa", title: "Atmosphere", fallback: "exterior1" },
  villa2: { page: "The Villa", title: "Design", fallback: "pool2" },
  villa3: { page: "The Villa", title: "Privacy", fallback: "living1" },
  villa4: { page: "The Villa", title: "Comfort", fallback: "bedroom1" },
  heroAccommodation: { page: "Accommodation", title: "Header photo", fallback: "bedroom1" },
  room1: { page: "Accommodation", title: "Bedroom one", fallback: "bedroom1" },
  room2: { page: "Accommodation", title: "Bedroom two", fallback: "bedroom2" },
  accStrip1: { page: "Accommodation", title: "Photo strip 1", fallback: "pool1" },
  accStrip2: { page: "Accommodation", title: "Photo strip 2", fallback: "living2" },
  accStrip3: { page: "Accommodation", title: "Photo strip 3", fallback: "bathroom1" },
  heroGallery: { page: "Gallery", title: "Header photo", fallback: "pool2" },
  heroLocation: { page: "Location", title: "Header photo", fallback: "surroundings1" },
  heroExperiences: { page: "Experiences", title: "Header photo", fallback: "pool3" },
  exp1: { page: "Experiences", title: "Relaxation", fallback: "pool1" },
  exp2: { page: "Experiences", title: "The beach", fallback: "pool3" },
  exp3: { page: "Experiences", title: "Local culture", fallback: "exterior1" },
  exp4: { page: "Experiences", title: "Dining", fallback: "living1" },
  exp5: { page: "Experiences", title: "Exploration", fallback: "surroundings1" },
  heroContact: { page: "Contact", title: "Header photo", fallback: "pool1" },
  heroJournal: { page: "Journal", title: "Header photo", fallback: "surroundings1" },
} as const;

export type SlotName = keyof typeof SLOTS;
