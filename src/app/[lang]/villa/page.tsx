import Link from "next/link";
import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { facilityIcons } from "@/components/Icons";
import { FinalCta, PageHero, SectionHead } from "@/components/Sections";
import { href } from "@/lib/i18n";
import { loadPage, type LangParams } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata((await params).lang, "/villa", "villa");
}

export default async function VillaPage({ params }: LangParams) {
  const { lang, dict, photo } = await loadPage(params);
  const v = dict.villaPage;
  const images = [photo("exterior1"), photo("pool2"), photo("living1"), photo("bedroom2")];

  return (
    <>
      <PageHero eyebrow={v.eyebrow} title={v.title} image={photo("exterior2")} />

      <section className="section">
        <div className="container narrow">
          <Reveal><p className="lede lede--xl">{v.intro}</p></Reveal>
        </div>
      </section>

      <section className="section section--tight-top">
        <div className="container">
          {v.sections.map((s, i) => (
            <Reveal key={s.title} className={`feature ${i % 2 ? "feature--reverse" : ""}`}>
              <div className="frame">
                <Photo src={images[i].src} alt={images[i].alt} category={images[i].category} label={dict.common.photoSoon} sizes="(max-width: 900px) 100vw, 55vw" />
              </div>
              <div className="feature__text">
                <span className="story__num">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="display-2">{s.title}</h2>
                <p>{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--forest">
        <div className="container">
          <SectionHead eyebrow={dict.highlights.eyebrow} title={v.facilitiesTitle} align="center" />
          <ul className="highlights">
            {dict.highlights.items.map((item, i) => {
              const Icon = facilityIcons[i];
              return (
                <Reveal as="li" key={item.title} className="highlight" delay={i * 90}>
                  <Icon />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              );
            })}
          </ul>
          <div className="btn-row btn-row--center">
            <Link href={href(lang, "/accommodation")} className="btn btn--light">{dict.nav.accommodation}</Link>
            <Link href={href(lang, "/gallery")} className="btn btn--ghost-light">{dict.common.viewGallery}</Link>
          </div>
        </div>
      </section>

      <FinalCta lang={lang} dict={dict} image={photo("pool1")} />
    </>
  );
}
