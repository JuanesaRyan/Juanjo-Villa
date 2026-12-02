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
  const band = photo("exterior1");
  const inset = photo("pool2");

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero__media">
          <Photo src={hero.src} alt={hero.alt} category="pool" priority />
        </div>
        <div className="container hero__content">
          <p className="hero__brand">JUANJO <span>VILLA</span></p>
          <h1 className="display-hero">{dict.hero.title}</h1>
          <p className="hero__text">{dict.hero.text}</p>
          <div className="btn-row">
            <Link href={`${href(lang, "/contact")}#inquiry`} className="btn btn--light">{dict.common.bookStay}</Link>
            <Link href={href(lang, "/villa")} className="btn btn--ghost-light">{dict.common.explore}</Link>
          </div>
        </div>
        <div className="hero__facts">
          <div className="container hero__facts-inner">
            <span>{dict.highlights.items[0].title}</span>
            <span>{dict.highlights.items[1].title}</span>
            <span>{dict.common.sanurBali}</span>
            <a href="#intro" className="hero__scroll">{dict.hero.scroll}<span aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      {/* Introduction — two-image collage */}
      <section className="section" id="intro">
        <div className="container intro">
          <div className="intro__media">
            <Reveal className="frame frame--tall intro__main">
              <Photo src={band.src} alt={band.alt} category="exterior" label={dict.common.photoSoon} sizes="(max-width: 900px) 90vw, 40vw" />
            </Reveal>
            <Reveal className="frame intro__inset" delay={200}>
              <Photo src={inset.src} alt={inset.alt} category="pool" sizes="(max-width: 900px) 50vw, 20vw" />
            </Reveal>
          </div>
          <div className="intro__text">
            <SectionHead eyebrow={dict.intro.eyebrow} title={dict.intro.title} />
            <Reveal>
              <p className="lede lede--xl">{dict.intro.p1}</p>
              <p>{dict.intro.p2}</p>
              <Link href={href(lang, "/villa")} className="text-link">{dict.intro.cta}</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section section--forest">
        <div className="container highlights-wrap">
          <SectionHead eyebrow={dict.highlights.eyebrow} title={dict.highlights.title} />
          <ul className="highlights">
            {dict.highlights.items.map((item, i) => {
              const Icon = facilityIcons[i];
              return (
                <Reveal as="li" key={item.title} className="highlight" delay={i * 90}>
                  <span className="highlight__num">{String(i + 1).padStart(2, "0")}</span>
                  <Icon />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Villa experience — full-bleed band + editorial mosaic */}
      <section className="band">
        <div className="band__media">
          <Photo src={storyPhotos[0].src} alt={storyPhotos[0].alt} category={storyPhotos[0].category} sizes="100vw" />
        </div>
        <Reveal className="container band__content">
          <p className="eyebrow eyebrow--light">{dict.experience.eyebrow}</p>
          <h2 className="display-1">{dict.experience.title}</h2>
        </Reveal>
      </section>
      <section className="section">
        <div className="container">
          <ol className="mosaic">
            {dict.experience.items.map((item, i) => (
              <Reveal as="li" key={item.title} className={`mosaic__item mosaic__item--${i + 1}`} delay={(i % 2) * 120}>
                <div className="frame">
                  <Photo src={storyPhotos[i].src} alt={storyPhotos[i].alt} category={storyPhotos[i].category} label={dict.common.photoSoon} sizes="(max-width: 900px) 100vw, 50vw" />
                </div>
                <div className="mosaic__text">
                  <span className="story__num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="display-3">{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="section section--tight-top">
        <div className="container">
          <div className="section-bar">
            <SectionHead eyebrow={dict.galleryPreview.eyebrow} title={dict.galleryPreview.title} />
            <Link href={href(lang, "/gallery")} className="text-link">{dict.common.viewGallery}</Link>
          </div>
          <Gallery photos={photos.slice(0, 5)} labels={dict.gallery} placeholderLabel={dict.common.photoSoon} preview />
        </div>
      </section>

      {/* Location */}
      <section className="section section--sand">
        <div className="container split split--location">
          <div>
            <SectionHead eyebrow={dict.location.eyebrow} title={dict.location.title}>
              <p>{dict.location.text}</p>
            </SectionHead>
            <LocationPoints dict={dict} />
          </div>
          <Reveal className="map-offset">
            <MapEmbed dict={dict} />
          </Reveal>
        </div>
      </section>

      <Testimonials dict={dict} />
      <Faq dict={dict} />
      <FinalCta lang={lang} dict={dict} image={photo("pool2")} />
    </>
  );
}
