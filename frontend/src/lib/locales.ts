/** Client-safe locale helpers (no dictionary imports). */

/** Add a language: add its code here, create src/dictionaries/<code>.ts and register it in i18n.ts. */
export const locales = ["en", "id", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, { short: string; name: string; htmlLang: string; og: string }> = {
  en: { short: "EN", name: "English", htmlLang: "en", og: "en_US" },
  id: { short: "ID", name: "Bahasa Indonesia", htmlLang: "id", og: "id_ID" },
  zh: { short: "中文", name: "中文", htmlLang: "zh-Hans", og: "zh_CN" },
};

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Localised path helper: href("en", "/gallery") -> "/en/gallery" */
export const href = (locale: Locale, path = "") => `/${locale}${path === "/" ? "" : path}`;

export const navItems = [
  { key: "home", path: "/" },
  { key: "villa", path: "/villa" },
  { key: "accommodation", path: "/accommodation" },
  { key: "gallery", path: "/gallery" },
  { key: "location", path: "/location" },
  { key: "experiences", path: "/experiences" },
  { key: "contact", path: "/contact" },
] as const;
