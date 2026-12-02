import type { Metadata } from "next";
import { JournalList } from "@/components/JournalList";
import { PageHero } from "@/components/Sections";
import { articles } from "@/lib/content";
import { publicFile } from "@/lib/photos";
import { loadPage, type LangParams } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata((await params).lang, "/journal", "journal");
}

export default async function JournalPage({ params }: LangParams) {
  const { lang, dict, photo } = await loadPage(params);
  const j = dict.journal;
  const items = articles.map((a) => ({
    slug: a.slug,
    category: a.category,
    tone: a.tone,
    draft: a.draft,
    cover: publicFile(a.cover),
    title: j.articles[a.slug].title,
    excerpt: j.articles[a.slug].excerpt,
  }));

  return (
    <>
      <PageHero eyebrow={j.eyebrow} title={j.title} intro={j.intro} image={photo("surroundings1")} />
      <section className="section">
        <div className="container">
          <JournalList lang={lang} items={items} labels={{ all: j.all, categories: j.categories, draft: j.placeholderBadge, read: dict.common.readArticle }} />
        </div>
      </section>
    </>
  );
}
