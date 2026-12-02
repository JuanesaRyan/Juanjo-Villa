import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { FinalCta, Faq, PageHero, SectionHead } from "@/components/Sections";
import { loadPage, type LangParams } from "@/lib/page";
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
  const { lang, dict, photo } = await loadPage(params);
  const a = dict.accommodation;
  const rooms = [photo("bedroom1"), photo("bedroom2")];

  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} intro={a.intro} image={photo("bedroom1")} />

      <section className="section">
        <div className="container">
          {a.bedrooms.map((room, i) => (
            <Reveal key={room.name} className={`feature ${i % 2 ? "feature--reverse" : ""}`}>
              <div className="frame">
                <Photo src={rooms[i].src} alt={rooms[i].alt} category="bedrooms" label={dict.common.photoSoon} sizes="(max-width: 900px) 100vw, 55vw" />
              </div>
              <div className="feature__text">
                <span className="story__num">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="display-2">{room.name}</h2>
                <p>{room.text}</p>
                <dl className="specs">
                  <div><dt>{a.bedLabel}</dt><dd>{roomSpecs[i].bed ?? dict.common.toBeConfirmed}</dd></div>
                  <div><dt>{a.capacityLabel}</dt><dd>{roomSpecs[i].capacity ?? dict.common.toBeConfirmed}</dd></div>
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--sand">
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
          {[photo("pool1"), photo("living2"), photo("kitchen1")].map((p) => (
            <Reveal key={p.id} className="frame">
              <Photo src={p.src} alt={p.alt} category={p.category} label={dict.common.photoSoon} sizes="(max-width: 700px) 100vw, 33vw" />
            </Reveal>
          ))}
        </div>
      </section>

      <Faq dict={dict} />
      <FinalCta lang={lang} dict={dict} image={photo("pool2")} />
    </>
  );
}
