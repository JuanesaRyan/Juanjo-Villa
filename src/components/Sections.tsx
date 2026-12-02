import Link from "next/link";
import type { ReactNode } from "react";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { mapEmbedSrc, mapIsVerified, whatsappHref } from "@/lib/config";
import { href, type Dictionary, type Locale } from "@/lib/i18n";
import { testimonials } from "@/lib/content";

/** Small uppercase label + serif heading used across sections. */
export function SectionHead({ eyebrow, title, children, align = "left" }: { eyebrow: string; title: string; children?: ReactNode; align?: "left" | "center" }) {
  return (
    <Reveal className={`section-head section-head--${align}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display-2">{title}</h2>
      {children ? <div className="lede">{children}</div> : null}
    </Reveal>
  );
}

/** Hero for inner pages: dark band with title, sits behind the transparent header. */
export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro?: string; image?: { src: string | null; alt: string; category: string } }) {
  return (
    <section className="page-hero">
      {image ? (
        <div className="page-hero__media">
          <Photo src={image.src} alt={image.alt} category={image.category} priority />
        </div>
      ) : null}
      <div className="container page-hero__content">
        <p className="eyebrow eyebrow--light">{eyebrow}</p>
        <h1 className="display-1">{title}</h1>
        {intro ? <p className="page-hero__intro">{intro}</p> : null}
      </div>
    </section>
  );
}

export function WhatsAppFloat({ dict }: { dict: Dictionary }) {
  return (
    <a className="wa-float" href={whatsappHref(dict.whatsappMessage)} target="_blank" rel="noopener noreferrer" aria-label={dict.common.whatsappFloat}>
      <WhatsAppIcon />
      <span className="wa-float__label">{dict.common.whatsappFloat}</span>
    </a>
  );
}

export function FinalCta({ lang, dict, image }: { lang: Locale; dict: Dictionary; image: { src: string | null; alt: string } }) {
  return (
    <section className="final-cta">
      <div className="final-cta__media">
        <Photo src={image.src} alt={image.alt} category="pool" />
      </div>
      <Reveal className="container final-cta__content">
        <h2 className="display-1">{dict.finalCta.title}</h2>
        <p>{dict.finalCta.text}</p>
        <div className="btn-row btn-row--center">
          <Link href={`${href(lang, "/contact")}#inquiry`} className="btn btn--light">{dict.common.reserve}</Link>
          <a href={whatsappHref(dict.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn btn--ghost-light">
            <WhatsAppIcon /> {dict.common.whatsapp}
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export function Faq({ dict }: { dict: Dictionary }) {
  return (
    <section className="section section--sand">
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
export function Testimonials({ dict }: { dict: Dictionary }) {
  const t = dict.testimonials;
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

export function MapEmbed({ dict }: { dict: Dictionary }) {
  return (
    <figure className="map">
      <div className="map__frame">
        <iframe src={mapEmbedSrc()} title={dict.location.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
      {mapIsVerified() ? null : <figcaption className="map__note">{dict.location.mapPending}</figcaption>}
    </figure>
  );
}

export function LocationPoints({ dict }: { dict: Dictionary }) {
  return (
    <ol className="points">
      {dict.location.points.map((p, i) => (
        <Reveal as="li" key={p.title} className="points__item" delay={i * 80}>
          <span className="points__num">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
