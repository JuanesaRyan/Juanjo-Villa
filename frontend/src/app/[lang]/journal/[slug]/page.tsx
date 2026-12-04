import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { FinalCta, PageHero } from "@/components/Sections";
import { articles } from "@/lib/content";
import { getArticles } from "@/lib/cms";
import { hasLocale, href, locales } from "@/lib/i18n";
import { loadPage } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string; slug: string }> };

// Code articles are prerendered; articles added in Studio render on first visit.
export function generateStaticParams() {
  return locales.flatMap((lang) => articles.map((a) => ({ lang, slug: a.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const article = (await getArticles(lang)).find((a) => a.slug === slug);
  if (!article) return {};
  return {
    ...(await pageMetadata(lang, `/journal/${slug}`, undefined, { title: article.title, description: article.excerpt })),
    // Draft articles stay out of search results until they are finished.
    robots: article.draft ? { index: false, follow: true } : undefined,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const { lang, dict } = await loadPage(params);
  const article = (await getArticles(lang)).find((a) => a.slug === slug);
  if (!article) notFound();
  const j = dict.journal;

  return (
    <>
      <article>
        <PageHero eyebrow={j.categories[article.category]} title={article.title} intro={article.excerpt} image={{ src: article.cover, alt: article.title, category: article.tone, focus: article.focus }} />
        <div className="section">
          <Reveal className="container prose">
            {article.draft ? (
              <p className="notice"><span className="badge">{j.placeholderBadge}</span> {j.placeholderNote}</p>
            ) : null}
            {article.body.map((p, i) => <p key={i} className={i === 0 ? "lede lede--xl" : undefined}>{p}</p>)}
            <Link href={href(lang, "/journal")} className="text-link">{j.back}</Link>
          </Reveal>
        </div>
      </article>
      <FinalCta lang={lang} dict={dict} />
    </>
  );
}
