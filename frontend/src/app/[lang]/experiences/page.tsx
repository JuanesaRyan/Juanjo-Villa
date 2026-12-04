import Link from "next/link";
import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { FinalCta, PageHero } from "@/components/Sections";
import { href } from "@/lib/i18n";
import { cycle } from "@juanjo/database/sanity/map";
import { loadPage, type LangParams } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata((await params).lang, "/experiences", "experiences");
}

export default async function ExperiencesPage({ params }: LangParams) {
  const { lang, dict, slot } = await loadPage(params);
  const e = dict.experiences;
  const images = [slot("exp1"), slot("exp2"), slot("exp3"), slot("exp4"), slot("exp5")];

  return (
    <>
      <PageHero eyebrow={e.eyebrow} title={e.title} intro={e.intro} image={slot("heroExperiences")} />

      <section className="section">
        <div className="container">
          <p className="notice">{e.disclaimer}</p>
          <ol className="story">
            {e.items.map((item, i) => (
              <Reveal as="li" key={item.title} className={`story__item story__item--${i % 2 ? "b" : "a"}`}>
                <div className="frame">
                  <Photo src={cycle(images, i).src} alt={cycle(images, i).alt} category={cycle(images, i).category} focus={cycle(images, i).focus} label={dict.common.photoSoon} sizes="(max-width: 900px) 100vw, 50vw" />
                </div>
                <div className="story__text">
                  <h2 className="display-3">{item.title}</h2>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--stone">
        <Reveal className="container narrow center">
          <p className="eyebrow">{dict.nav.journal}</p>
          <h2 className="display-2">{e.journalTitle}</h2>
          <p>{e.journalText}</p>
          <Link href={href(lang, "/journal")} className="btn">{e.journalCta}</Link>
        </Reveal>
      </section>

      <FinalCta lang={lang} dict={dict} />
    </>
  );
}
