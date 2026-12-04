import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { FinalCta, Faq, PageHero, SectionHead } from "@/components/Sections";
import { loadPage, type LangParams } from "@/lib/page";
import { cycle } from "@juanjo/database/sanity/map";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata((await params).lang, "/accommodation", "accommodation");
}

/**
 * Room details. Fill `bed` and `capacity` only with confirmed information —
 * until then the UI shows "To be confirmed".
 */
const roomSpecs: { bed: string | null; capacity: string | null }[] = [
  { bed: null, capacity: null },
  { bed: null, capacity: null },
];

export default async function AccommodationPage({ params }: LangParams) {
  const { lang, dict, slot } = await loadPage(params);
  const a = dict.accommodation;
  const rooms = [slot("room1"), slot("room2")];

  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} intro={a.intro} image={slot("heroAccommodation")} />

      <section className="section">
        <div className="container">
          {a.bedrooms.map((room, i) => (
            <Reveal key={room.name} className={`feature ${i % 2 ? "feature--reverse" : ""}`}>
              <div className="frame">
                <Photo src={cycle(rooms, i).src} alt={cycle(rooms, i).alt} focus={cycle(rooms, i).focus} category="bedrooms" label={dict.common.photoSoon} sizes="(max-width: 900px) 100vw, 55vw" />
              </div>
              <div className="feature__text">
                <h2 className="display-2">{room.name}</h2>
                <p>{room.text}</p>
                <dl className="specs">
                  <div><dt>{a.bedLabel}</dt><dd>{cycle(roomSpecs, i).bed ?? dict.common.toBeConfirmed}</dd></div>
                  <div><dt>{a.capacityLabel}</dt><dd>{cycle(roomSpecs, i).capacity ?? dict.common.toBeConfirmed}</dd></div>
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--stone">
        <div className="container split">
          <SectionHead eyebrow={a.sharedTitle} title={a.amenitiesTitle}>
            <p>{a.note}</p>
          </SectionHead>
          <Reveal as="ul" className="amenities">
            {a.amenities.map((item) => <li key={item}>{item}</li>)}
          </Reveal>
        </div>
      </section>

      <section className="section section--tight-bottom">
        <div className="container gallery-strip">
          {[slot("accStrip1"), slot("accStrip2"), slot("accStrip3")].map((p, i) => (
            <Reveal key={i} className="frame">
              <Photo src={p.src} alt={p.alt} category={p.category} label={dict.common.photoSoon} sizes="(max-width: 700px) 100vw, 33vw" />
            </Reveal>
          ))}
        </div>
      </section>

      <Faq dict={dict} />
      <FinalCta lang={lang} dict={dict} />
    </>
  );
}
