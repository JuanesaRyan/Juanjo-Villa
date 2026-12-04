import type { Metadata } from "next";
import { JournalList } from "@/components/JournalList";
import { PageHero } from "@/components/Sections";
import { getArticles } from "@/lib/cms";
import { loadPage, type LangParams } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata((await params).lang, "/journal", "journal");
}

export default async function JournalPage({ params }: LangParams) {
  const { lang, dict, slot } = await loadPage(params);
  const j = dict.journal;
  const items = (await getArticles(lang)).map(({ slug, category, tone, draft, cover, title, excerpt }) => ({ slug, category, tone, draft, cover, title, excerpt }));

  return (
    <>
      <PageHero eyebrow={j.eyebrow} title={j.title} intro={j.intro} image={slot("heroJournal")} />
      <section className="section">
        <div className="container">
          <JournalList lang={lang} items={items} labels={{ all: j.all, categories: j.categories, draft: j.placeholderBadge, read: dict.common.readArticle }} />
        </div>
      </section>
    </>
  );
}
