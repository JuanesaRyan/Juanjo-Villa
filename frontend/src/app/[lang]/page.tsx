import Link from "next/link";
import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { Gallery } from "@/components/Gallery";
import { facilityIcons } from "@/components/Icons";
import { FinalCta, Faq, LocationPoints, MapEmbed, PhotoRibbon, SectionHead, Testimonials } from "@/components/Sections";
import { Ornament } from "@/components/Ornament";
import { href } from "@/lib/i18n";
import { cycle } from "@juanjo/database/sanity/map";
import { loadPage, type LangParams } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata((await params).lang, "");
}

export default async function Home({ params }: LangParams) {
  const { lang, dict, gallery, slot } = await loadPage(params);
  const heroBg = slot("homeHero");
  const hero = slot("homeArch");
  const storyPhotos = [slot("story1"), slot("story2"), slot("story3"), slot("story4"), slot("story5")];
  const bandPhoto = slot("band");
  const band = slot("introMain");
  const inset = slot("introInset");

  return (
    <>
      {/* Hero — full-bleed villa photo, the dusk pool held in an arch */}
      <section className="hero hero--photo">
        <div className="hero__bg">
          <Photo src={heroBg.src} alt={heroBg.alt} category="pool" focus="50% 70%" priority sizes="100vw" />
        </div>
        <div className="container hero__grid">
          <div className="hero__content">
            <p className="hero__brand">{dict.hero.eyebrow}</p>
            <h1 className="display-hero">{dict.hero.title}</h1>
            <p className="hero__text">{dict.hero.text}</p>
            <div className="btn-row">
              <Link href={`${href(lang, "/contact")}#inquiry`} className="btn btn--light">{dict.common.bookStay}</Link>
              <Link href={href(lang, "/villa")} className="btn btn--ghost-light">{dict.common.explore}</Link>
            </div>
          </div>
          <div className="frame arch hero__media">
            <Photo src={hero.src} alt={hero.alt} category="pool" focus={hero.focus} sizes="(max-width: 900px) 0px, 34vw" />
          </div>
        </div>
        <ul className="container hero__facts">
          {dict.highlights.items.slice(0, 2).map((item) => <li key={item.title}>{item.title}</li>)}
          <li>{dict.common.sanurBali}</li>
        </ul>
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
            <Ornament className="ornament ornament--intro" />
            <SectionHead eyebrow={dict.intro.eyebrow} title={dict.intro.title} />
            <Reveal>
              <p className="lede lede--xl">{dict.intro.p1}</p>
              <p>{dict.intro.p2}</p>
              <Link href={href(lang, "/villa")} className="text-link">{dict.intro.cta}</Link>
            </Reveal>
          </div>
        </div>
      </section>

      <PhotoRibbon photos={gallery} dict={dict} />

      {/* Highlights */}
      <section className="section section--dark section--photo">
        <div className="section__bg" aria-hidden="true">
          <Photo src={slot("highlightsBg").src} alt="" category="living" sizes="100vw" />
        </div>
        <div className="container highlights-wrap">
          <SectionHead eyebrow={dict.highlights.eyebrow} title={dict.highlights.title} />
          <ul className="highlights">
            {dict.highlights.items.map((item, i) => {
              const Icon = cycle(facilityIcons, i);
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

      {/* Villa experience — full-bleed band + editorial mosaic */}
      <section className="band">
        <div className="band__media">
          <Photo src={bandPhoto.src} alt={bandPhoto.alt} category={bandPhoto.category} focus={bandPhoto.focus} sizes="100vw" />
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
                  <Photo src={cycle(storyPhotos, i).src} alt={cycle(storyPhotos, i).alt} category={cycle(storyPhotos, i).category} focus={cycle(storyPhotos, i).focus} label={dict.common.photoSoon} sizes="(max-width: 900px) 100vw, 50vw" />
                </div>
                <div className="mosaic__text">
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
          <Gallery photos={gallery.slice(0, 5)} labels={dict.gallery} placeholderLabel={dict.common.photoSoon} preview />
        </div>
      </section>

      {/* Location */}
      <section className="section section--stone">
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
      <FinalCta lang={lang} dict={dict} />
    </>
  );
}
