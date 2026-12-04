import type { Metadata, Viewport } from "next";
import { Cormorant, Montserrat } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/Sections";
import { getContent, getSite } from "@/lib/cms";
import { siteConfig as defaults } from "@/lib/config";
import { hasLocale, localeLabels, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const serif = Cormorant({ subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Montserrat({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-sans", display: "swap" });

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#F3EEE8", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return {
    ...(await pageMetadata(lang, "")),
    metadataBase: new URL(defaults.url),
    title: { default: (await getContent(hasLocale(lang) ? lang : "en")).meta.title, template: "%s · Juanjo Villa" },
    applicationName: "Juanjo Villa",
  };
}

export default async function LangLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const [dict, siteConfig] = await Promise.all([getContent(lang), getSite()]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: siteConfig.name,
    description: dict.meta.description,
    url: `${siteConfig.url}/${lang}`,
    image: `${siteConfig.url}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      ...(siteConfig.address ? { streetAddress: siteConfig.address } : {}),
      addressLocality: siteConfig.locality,
      addressRegion: siteConfig.region,
      addressCountry: siteConfig.countryCode,
    },
    ...(siteConfig.geo ? { geo: { "@type": "GeoCoordinates", latitude: siteConfig.geo.lat, longitude: siteConfig.geo.lng } } : {}),
    ...(siteConfig.whatsappNumber ? { telephone: `+${siteConfig.whatsappNumber}` } : {}),
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    amenityFeature: ["Private swimming pool", "Kitchen", "Living room"].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    numberOfRooms: 2,
    ...(siteConfig.socials.length ? { sameAs: siteConfig.socials.map((s) => s.url) } : {}),
  };

  return (
    <html lang={localeLabels[lang].htmlLang} className={`${serif.variable} ${sans.variable}`}>
      <body data-lang={lang}>
        <Header lang={lang} nav={dict.nav} />
        <main id="main">{children}</main>
        <Footer lang={lang} dict={dict} />
        <WhatsAppFloat dict={dict} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
