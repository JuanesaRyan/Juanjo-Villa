import "server-only";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "./i18n";
import { getPhotos, type PhotoId } from "./photos";

export type LangParams = { params: Promise<{ lang: string }> };

/** Resolves locale, dictionary and photos for a page; 404s on unknown locales. */
export async function loadPage(params: LangParams["params"]) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const photos = getPhotos(dict.photos);
  const photo = (id: PhotoId) => photos.find((p) => p.id === id)!;
  // Gallery shows only real photos once any exist; placeholders fill in before that.
  const gallery = photos.some((p) => p.src) ? photos.filter((p) => p.src) : photos;
  return { lang, dict, photos, gallery, photo };
}
