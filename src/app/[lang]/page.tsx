import Link from "next/link";
import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { Gallery } from "@/components/Gallery";
import { facilityIcons } from "@/components/Icons";
import { FinalCta, Faq, LocationPoints, MapEmbed, SectionHead, Testimonials } from "@/components/Sections";
import { href } from "@/lib/i18n";
import { loadPage, type LangParams } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata((await params).lang, "");
}

export default async function Home({ params }: LangParams) {
  const { lang, dict, photos, photo } = await loadPage(params);
  const hero = photo("pool1");
  const storyPhotos = [photo("exterior2"), photo("pool2"), photo("living1"), photo("bedroom1"), photo("surroundings1")];

  return (
    <>
      {/* 1 — Hero */}
      <section className="hero">
        <div className="hero__media">
          <Photo src={hero.src} alt={hero.alt} category="pool" priority />
        </div>
        <div className="container hero__content">
          <p className="hero__brand">JUANJO <span>VILLA</span></p>
          <h1 className="display-hero">{dict.hero.title}</h1>
          <p className="hero__text">{dict.hero.text}</p>
          <div className="btn-row">
            <Link href={href(lang, "/villa")} className="btn btn--light">{dict.common.explore}</Link>
            <Link href={`${href(lang, "/contact")}#inquiry`} className="btn btn--ghost-light">{dict.common.bookStay}</Link>
          </div>
        </div>
        <p className="hero__meta" aria-hidden="true">{dict.hero.eyebrow}</p>
        <a href="#intro" className="hero__scroll">{dict.hero.scroll}<span /></a>
      </section>

      {/* 2 — Introduction */}
      <section className="section" id="intro">
        <div className="container intro">
          <Reveal className="intro__media">
            <div className="frame frame--tall">
              <Photo src={photo("exterior1").src} alt={photo("exterior1").alt} category="exterior" label={dict.common.photoSoon} sizes="(max-width: 900px) 100vw, 45vw" />
            </div>
          </Reveal>
          <div className="intro__text">
            <SectionHead eyebrow={dict.intro.eyebrow} title={dict.intro.title} />
            <Reveal>
              <p className="lede">{dict.intro.p1}</p>
              <p>{dict.intro.p2}</p>
              <Link href={href(lang, "/villa")} className="text-link">{dict.intro.cta}</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3 — Highlights */}
      <section className="section section--forest">
        <div className="container">
          <SectionHead eyebrow={dict.highlights.eyebrow} title={dict.highlights.title} align="center" />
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
        </div>
      </section>

      {/* 4 — Villa experience */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow={dict.experience.eyebrow} title={dict.experience.title} />
          <ol className="story">
            {dict.experience.items.map((item, i) => (
              <Reveal as="li" key={item.title} className={`story__item story__item--${i % 2 ? "b" : "a"}`}>
                <div className="frame">
                  <Photo src={storyPhotos[i].src} alt={storyPhotos[i].alt} category={storyPhotos[i].category} label={dict.common.photoSoon} sizes="(max-width: 900px) 100vw, 50vw" />
                </div>
                <div className="story__text">
                  <span className="story__num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="display-3">{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 5 — Gallery preview */}
      <section className="section section--tight-top">
        <div className="container">
          <div className="section-bar">
            <SectionHead eyebrow={dict.galleryPreview.eyebrow} title={dict.galleryPreview.title} />
            <Link href={href(lang, "/gallery")} className="text-link">{dict.common.viewGallery}</Link>
          </div>
          <Gallery photos={photos.slice(0, 6)} labels={dict.gallery} placeholderLabel={dict.common.photoSoon} />
        </div>
      </section>

      {/* 6 — Location */}
      <section className="section section--sand">
        <div className="container split">
          <div>
            <SectionHead eyebrow={dict.location.eyebrow} title={dict.location.title}>
              <p>{dict.location.text}</p>
            </SectionHead>
            <LocationPoints dict={dict} />
          </div>
          <Reveal>
            <MapEmbed dict={dict} />
          </Reveal>
        </div>
      </section>

      {/* 7 — Testimonials */}
      <Testimonials dict={dict} />

      {/* FAQ */}
      <Faq dict={dict} />

      {/* 8 — Final booking CTA */}
      <FinalCta lang={lang} dict={dict} image={photo("pool2")} />
    </>
  );
}
