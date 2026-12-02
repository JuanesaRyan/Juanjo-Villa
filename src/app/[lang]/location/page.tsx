import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { FinalCta, LocationPoints, MapEmbed, PageHero, SectionHead } from "@/components/Sections";
import { siteConfig } from "@/lib/config";
import { loadPage, type LangParams } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata((await params).lang, "/location", "location");
}

export default async function LocationPage({ params }: LangParams) {
  const { lang, dict, photo } = await loadPage(params);
  const l = dict.locationPage;

  return (
    <>
      <PageHero eyebrow={l.eyebrow} title={l.title} intro={l.intro} image={photo("surroundings1")} />

      <section className="section">
        <div className="container">
          <Reveal className="map-wide"><MapEmbed dict={dict} /></Reveal>
          <dl className="specs specs--inline">
            <div><dt>{l.addressLabel}</dt><dd>{siteConfig.address || l.addressPending}</dd></div>
          </dl>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container split">
          <SectionHead eyebrow={dict.location.eyebrow} title={dict.location.title}>
            <p>{dict.location.text}</p>
          </SectionHead>
          <LocationPoints dict={dict} />
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <SectionHead eyebrow={l.eyebrow} title={l.nearbyTitle}>
            <p>{l.nearbyText}</p>
          </SectionHead>
        </div>
      </section>

      <FinalCta lang={lang} dict={dict} image={photo("pool1")} />
    </>
  );
}
