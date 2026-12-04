import "server-only";
import { notFound } from "next/navigation";
import { hasLocale } from "./i18n";
import { getContent, getPhotoLibrary, getSite, getSlots } from "./cms";
import type { SlotName } from "@juanjo/database/sanity/slots";

export type LangParams = { params: Promise<{ lang: string }> };

/** Resolves locale, editable content, photos and contact settings for a page; 404s on unknown locales. */
export async function loadPage(params: LangParams["params"]) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const [dict, photos, site] = await Promise.all([getContent(lang), getPhotoLibrary(lang), getSite()]);
  const slots = await getSlots(lang, photos);
  const slot = (name: SlotName) => slots[name];
  // Gallery shows only real photos once any exist; placeholders fill in before that.
  const gallery = photos.some((p) => p.src) ? photos.filter((p) => p.src) : photos;
  return { lang, dict, photos, gallery, slot, site };
}
