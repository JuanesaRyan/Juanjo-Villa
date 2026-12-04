import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { FinalCta, LocationPoints, MapEmbed, PageHero, SectionHead } from "@/components/Sections";
import { loadPage, type LangParams } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata((await params).lang, "/location", "location");
}

export default async function LocationPage({ params }: LangParams) {
  const { lang, dict, slot, site } = await loadPage(params);
  const l = dict.locationPage;

  return (
    <>
      <PageHero eyebrow={l.eyebrow} title={l.title} intro={l.intro} image={slot("heroLocation")} />

      <section className="section">
        <div className="container">
          <Reveal className="map-wide"><MapEmbed dict={dict} /></Reveal>
          <dl className="specs specs--inline">
            <div><dt>{l.addressLabel}</dt><dd>{site.address || l.addressPending}</dd></div>
          </dl>
        </div>
      </section>

      <section className="section section--stone">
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

      <FinalCta lang={lang} dict={dict} />
    </>
  );
}
