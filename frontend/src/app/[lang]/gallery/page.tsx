import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/Sections";
import { loadPage, type LangParams } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata((await params).lang, "/gallery", "gallery");
}

export default async function GalleryPage({ params }: LangParams) {
  const { dict, gallery, slot } = await loadPage(params);
  return (
    <>
      <PageHero eyebrow={dict.gallery.eyebrow} title={dict.gallery.title} intro={dict.gallery.intro} image={slot("heroGallery")} />
      <section className="section">
        <div className="container">
          <Gallery photos={gallery} labels={dict.gallery} placeholderLabel={dict.common.photoSoon} filterable />
        </div>
      </section>
    </>
  );
}
