import Link from "next/link";
import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { FinalCta, PageHero } from "@/components/Sections";
import { href } from "@/lib/i18n";
import { loadPage, type LangParams } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata((await params).lang, "/experiences", "experiences");
}

export default async function ExperiencesPage({ params }: LangParams) {
  const { lang, dict, photo } = await loadPage(params);
  const e = dict.experiences;
  const images = [photo("pool1"), photo("surroundings2"), photo("exterior1"), photo("kitchen2"), photo("surroundings1")];

  return (
    <>
      <PageHero eyebrow={e.eyebrow} title={e.title} intro={e.intro} image={photo("surroundings2")} />

      <section className="section">
        <div className="container">
          <p className="notice">{e.disclaimer}</p>
          <ol className="story">
            {e.items.map((item, i) => (
              <Reveal as="li" key={item.title} className={`story__item story__item--${i % 2 ? "b" : "a"}`}>
                <div className="frame">
                  <Photo src={images[i].src} alt={images[i].alt} category={images[i].category} label={dict.common.photoSoon} sizes="(max-width: 900px) 100vw, 50vw" />
                </div>
                <div className="story__text">
                  <span className="story__num">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="display-3">{item.title}</h2>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--sand">
        <Reveal className="container narrow center">
          <p className="eyebrow">{dict.nav.journal}</p>
          <h2 className="display-2">{e.journalTitle}</h2>
          <p>{e.journalText}</p>
          <Link href={href(lang, "/journal")} className="btn">{e.journalCta}</Link>
        </Reveal>
      </section>

      <FinalCta lang={lang} dict={dict} image={photo("pool2")} />
    </>
  );
}
