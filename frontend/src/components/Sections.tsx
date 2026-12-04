import Link from "next/link";
import type { ReactNode } from "react";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { RibbonScroller } from "./RibbonScroller";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { mapEmbedSrc, mapIsVerified, whatsappHref } from "@/lib/config";
import { href, type Dictionary, type Locale } from "@/lib/i18n";
import { getPhotoLibrary, getSite, getSlots, getTestimonials } from "@/lib/cms";
import type { SitePhoto as VillaPhoto } from "@juanjo/database/sanity/map";

/** Short label + serif heading used across sections. */
export function SectionHead({ eyebrow, title, children, align = "left" }: { eyebrow: string; title: string; children?: ReactNode; align?: "left" | "center" }) {
  return (
    <Reveal className={`section-head section-head--${align}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display-2">{title}</h2>
      {children ? <div className="lede">{children}</div> : null}
    </Reveal>
  );
}

/** Hero for inner pages: light split — title left, the page's photo in an arch on the right. */
export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro?: string; image?: { src: string | null; alt: string; category: string; focus?: string } }) {
  return (
    <section className={`page-hero ${image ? "" : "page-hero--text"}`}>
      <div className="container page-hero__grid">
        <div className="page-hero__content">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display-1">{title}</h1>
          {intro ? <p className="page-hero__intro">{intro}</p> : null}
        </div>
        {image ? (
          <div className="frame arch page-hero__media">
            <Photo src={image.src} alt={image.alt} category={image.category} focus={image.focus} priority sizes="(max-width: 900px) 90vw, 40vw" />
          </div>
        ) : null}
      </div>
    </section>
  );
}

export async function WhatsAppFloat({ dict }: { dict: Dictionary }) {
  const site = await getSite();
  return (
    <a className="wa-float" href={whatsappHref(dict.whatsappMessage, site.whatsappNumber)} target="_blank" rel="noopener noreferrer" aria-label={dict.common.whatsappFloat}>
      <WhatsAppIcon />
      <span className="wa-float__label">{dict.common.whatsappFloat}</span>
    </a>
  );
}

export async function FinalCta({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [site, library] = await Promise.all([getSite(), getPhotoLibrary(lang)]);
  const bg = (await getSlots(lang, library)).ctaBg;
  return (
    <section className="final-cta">
      <div className="final-cta__bg" aria-hidden="true">
        <Photo src={bg.src} alt="" category="pool" focus={bg.focus ?? "50% 25%"} sizes="100vw" />
      </div>
      <Reveal className="container final-cta__content">
        <h2 className="display-1">{dict.finalCta.title}</h2>
        <p>{dict.finalCta.text}</p>
        <div className="btn-row btn-row--center">
          <Link href={`${href(lang, "/contact")}#inquiry`} className="btn btn--light">{dict.common.reserve}</Link>
          <a href={whatsappHref(dict.whatsappMessage, site.whatsappNumber)} target="_blank" rel="noopener noreferrer" className="btn btn--ghost-light">
            <WhatsAppIcon /> {dict.common.whatsapp}
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export function Faq({ dict }: { dict: Dictionary }) {
  return (
    <section className="section section--stone">
      <div className="container split split--faq">
        <SectionHead eyebrow={dict.faq.eyebrow} title={dict.faq.title} />
        <Reveal className="faq">
          {dict.faq.items.map((item) => (
            <details key={item.q} className="faq__item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/** Shows only genuine reviews from src/lib/content.ts; an honest empty state otherwise. */
export async function Testimonials({ dict }: { dict: Dictionary }) {
  const t = dict.testimonials;
  const testimonials = await getTestimonials();
  return (
    <section className="section section--quote">
      <div className="container">
        <SectionHead eyebrow={t.eyebrow} title={t.title} align="center" />
        {testimonials.length ? (
          <div className="testimonials">
            {testimonials.map((r) => (
              <Reveal as="figure" key={`${r.name}-${r.source}`} className="testimonial">
                <blockquote>“{r.quote}”</blockquote>
                <figcaption>{r.name}{r.source ? ` · ${r.source}` : ""}</figcaption>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="testimonial-empty">
            <span className="testimonial-empty__quote" aria-hidden="true">“</span>
            <p className="testimonial-empty__title">{t.emptyTitle}</p>
            <p className="muted">{t.emptyText}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export async function MapEmbed({ dict }: { dict: Dictionary }) {
  const site = await getSite();
  return (
    <figure className="map">
      <div className="map__frame">
        <iframe src={mapEmbedSrc(site)} title={dict.location.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
      <figcaption className="map__caption">
        {mapIsVerified(site) ? null : <span className="map__note">{dict.location.mapPending}</span>}
        {site.mapsUrl ? (
          <a className="map__link" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
            {dict.location.openMap} <span aria-hidden="true">↗</span>
          </a>
        ) : null}
      </figcaption>
    </figure>
  );
}

export function LocationPoints({ dict }: { dict: Dictionary }) {
  return (
    <ul className="points">
      {dict.location.points.map((p, i) => (
        <Reveal as="li" key={p.title} className="points__item" delay={i * 80}>
          <div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

/** Endless strip of villa photos: drifts by itself, guests can swipe/drag/step it either way. */
export function PhotoRibbon({ photos, dict }: { photos: VillaPhoto[]; dict: Dictionary }) {
  const items = photos.filter((p) => p.src);
  if (items.length < 4) return null;
  const strip = (hidden: boolean) => (
    <ul className="ribbon__track" aria-hidden={hidden || undefined}>
      {items.map((p, i) => (
        <li key={p.id} className={`ribbon__item ${i % 3 === 1 ? "ribbon__item--arch" : ""}`}>
          <Photo src={p.src} alt={hidden ? "" : p.alt} category={p.category} focus={p.focus} sizes="300px" />
        </li>
      ))}
    </ul>
  );
  return (
    <RibbonScroller label={dict.gallery.title} prevLabel={dict.gallery.prev} nextLabel={dict.gallery.next}>
      {strip(false)}
      {strip(true)}
    </RibbonScroller>
  );
}
