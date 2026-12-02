import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Faq, MapEmbed, PageHero } from "@/components/Sections";
import { siteConfig, whatsappHref } from "@/lib/config";
import { loadPage, type LangParams } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata((await params).lang, "/contact", "contact");
}

export default async function ContactPage({ params }: LangParams) {
  const { dict, photo } = await loadPage(params);
  const c = dict.contact;

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} image={photo("pool1")} />

      <section className="section">
        <div className="container contact">
          <aside className="contact__aside">
            <Reveal className="contact__block">
              <h2 className="display-3">{c.whatsappTitle}</h2>
              <p>{c.whatsappText}</p>
              <a className="btn btn--whatsapp" href={whatsappHref(dict.whatsappMessage)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> {dict.common.whatsapp}
              </a>
              {siteConfig.whatsappNumber ? <p className="muted">+{siteConfig.whatsappNumber}</p> : null}
            </Reveal>

            <Reveal className="contact__block">
              <h2 className="display-3">{c.otaTitle}</h2>
              {siteConfig.otaLinks.length ? (
                <>
                  <p>{c.otaText}</p>
                  <ul className="ota">
                    {siteConfig.otaLinks.map((o) => (
                      <li key={o.name}><a href={o.url} target="_blank" rel="noopener noreferrer" className="text-link">{o.name}</a></li>
                    ))}
                  </ul>
                </>
              ) : <p className="muted">{c.otaEmpty}</p>}
            </Reveal>

            <Reveal className="contact__block">
              <h2 className="display-3">{c.emailTitle}</h2>
              {siteConfig.email ? <a href={`mailto:${siteConfig.email}`} className="text-link">{siteConfig.email}</a> : <p className="muted">{dict.footer.notSet}</p>}
            </Reveal>

            <Reveal className="contact__block">
              <h2 className="display-3">{c.followTitle}</h2>
              {siteConfig.socials.length ? (
                <ul className="ota">
                  {siteConfig.socials.map((s) => <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-link">{s.name}</a></li>)}
                </ul>
              ) : <p className="muted">{dict.footer.socialSoon}</p>}
            </Reveal>
          </aside>

          <Reveal className="contact__form" >
            <div id="inquiry" className="anchor" />
            <h2 className="display-2">{c.formTitle}</h2>
            <p className="muted">{c.formIntro}</p>
            <BookingForm labels={dict.form} whatsappNumber={siteConfig.whatsappNumber} />
          </Reveal>
        </div>
      </section>

      <section className="section section--stone">
        <div className="container">
          <p className="eyebrow">{c.locationTitle}</p>
          <h2 className="display-2 spaced">{dict.common.sanurBali}</h2>
          <MapEmbed dict={dict} />
        </div>
      </section>

      <Faq dict={dict} />
    </>
  );
}
