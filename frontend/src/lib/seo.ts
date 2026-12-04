import type { Metadata } from "next";
import { siteConfig } from "./config";
import { getDictionary, hasLocale, localeLabels, locales, defaultLocale, type Locale } from "./i18n";
import { getContent } from "./cms";

type PageKey = keyof ReturnType<typeof getDictionary>["meta"]["pages"];

/** Builds title/description/canonical/hreflang/Open Graph for a localized route. */
export async function pageMetadata(lang: string, path: string, page?: PageKey, override?: { title: string; description: string }): Promise<Metadata> {
  const locale: Locale = hasLocale(lang) ? lang : defaultLocale;
  const dict = await getContent(locale);
  const title = override?.title ?? (page ? dict.meta.pages[page].title : dict.meta.title);
  const description = override?.description ?? (page ? dict.meta.pages[page].description : dict.meta.description);
  const url = `/${locale}${path}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: page || override ? title : { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [localeLabels[l].htmlLang, `/${l}${path}`])),
        "x-default": `/${defaultLocale}${path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url,
      locale: localeLabels[locale].og,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeLabels[l].og),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
