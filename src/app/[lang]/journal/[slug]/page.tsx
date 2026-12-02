import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/Sections";
import { articles, type ArticleSlug } from "@/lib/content";
import { getDictionary, hasLocale, href, locales } from "@/lib/i18n";
import { publicFile } from "@/lib/photos";
import { loadPage } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((lang) => articles.map((a) => ({ lang, slug: a.slug })));
}

const findArticle = (slug: string) => articles.find((a) => a.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const article = findArticle(slug);
  if (!article || !hasLocale(lang)) return {};
  const text = getDictionary(lang).journal.articles[article.slug as ArticleSlug];
  return {
    ...pageMetadata(lang, `/journal/${slug}`, undefined, { title: text.title, description: text.excerpt }),
    // Draft placeholders stay out of search results until real content is published.
    robots: article.draft ? { index: false, follow: true } : undefined,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const { lang, dict, photo } = await loadPage(params);
  const article = findArticle(slug);
  if (!article) notFound();
  const j = dict.journal;
  const text = j.articles[article.slug];

  return (
    <>
      <article>
        <header className="article-hero">
          <div className="article-hero__media">
            <Photo src={publicFile(article.cover)} alt={text.title} category={article.tone} priority />
          </div>
          <div className="container article-hero__content">
            <p className="eyebrow eyebrow--light">{j.categories[article.category]}</p>
            <h1 className="display-1">{text.title}</h1>
            <p className="page-hero__intro">{text.excerpt}</p>
          </div>
        </header>

        <div className="section">
          <Reveal className="container prose">
            {article.draft ? (
              <p className="notice"><span className="badge">{j.placeholderBadge}</span> {j.placeholderNote}</p>
            ) : null}
            {text.body.map((p, i) => <p key={i} className={i === 0 ? "lede lede--xl" : undefined}>{p}</p>)}
            <Link href={href(lang, "/journal")} className="text-link">← {j.back}</Link>
          </Reveal>
        </div>
      </article>
      <FinalCta lang={lang} dict={dict} image={photo("pool1")} />
    </>
  );
}
