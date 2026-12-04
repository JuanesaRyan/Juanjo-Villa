import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { getArticles } from "@/lib/cms";
import { localeLabels, locales } from "@/lib/locales";

const paths = ["", "/villa", "/accommodation", "/gallery", "/location", "/experiences", "/contact", "/journal"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles("en");
  // Draft journal articles are noindex, so they are left out until published.
  const all = [...paths, ...articles.filter((a) => !a.draft).map((a) => `/journal/${a.slug}`)];
  return all.flatMap((path) =>
    locales.map((lang) => ({
      url: `${siteConfig.url}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(locales.map((l) => [localeLabels[l].htmlLang, `${siteConfig.url}/${l}${path}`])) },
    })),
  );
}
