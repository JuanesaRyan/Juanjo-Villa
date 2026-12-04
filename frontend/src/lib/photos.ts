import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";

import { photoCategories, registry, type PhotoCategory } from "./photoRegistry";

export { photoCategories, type PhotoCategory };

export type PhotoId = (typeof registry)[number]["id"];

export type Photo = {
  id: PhotoId;
  category: PhotoCategory;
  ratio: "landscape" | "portrait";
  /** Optional object-position for the real photo (default centre), e.g. focus: "30% 60%" on a registry row. */
  focus?: string;
  /** null when the file is not in /public yet */
  src: string | null;
  alt: string;
};

const fileExists = (src: string) => existsSync(path.join(process.cwd(), "public", src));

export function getPhotos(alts: Record<PhotoId, string>): Photo[] {
  return registry.map((p) => ({ ...p, src: fileExists(p.src) ? p.src : null, alt: alts[p.id] }));
}

export function getPhoto(id: PhotoId, alts: Record<PhotoId, string>): Photo {
  return getPhotos(alts).find((p) => p.id === id)!;
}

/** Same auto-detection for arbitrary assets (hero, journal covers). */
export const publicFile = (src: string) => (fileExists(src) ? src : null);
