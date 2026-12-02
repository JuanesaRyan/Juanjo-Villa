/**
 * Central site configuration.
 * Every external integration is driven by environment variables (see .env.example).
 * Empty values mean "not configured yet" — the UI then shows an honest placeholder
 * instead of pretending the integration exists.
 */

const env = (value: string | undefined) => (value ?? "").trim();

export type OtaLink = { name: string; url: string };

const otaCandidates: OtaLink[] = [
  { name: "Airbnb", url: env(process.env.NEXT_PUBLIC_AIRBNB_URL) },
  { name: "Booking.com", url: env(process.env.NEXT_PUBLIC_BOOKING_COM_URL) },
  { name: "Agoda", url: env(process.env.NEXT_PUBLIC_AGODA_URL) },
  { name: "Traveloka", url: env(process.env.NEXT_PUBLIC_TRAVELOKA_URL) },
];

const socialCandidates = [
  { name: "Instagram", url: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL) },
  { name: "Facebook", url: env(process.env.NEXT_PUBLIC_FACEBOOK_URL) },
  { name: "TikTok", url: env(process.env.NEXT_PUBLIC_TIKTOK_URL) },
];

const lat = env(process.env.NEXT_PUBLIC_MAP_LAT);
const lng = env(process.env.NEXT_PUBLIC_MAP_LNG);

export const siteConfig = {
  name: "Juanjo Villa",
  url: env(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000",
  locality: "Sanur",
  region: "Bali",
  country: "Indonesia",
  countryCode: "ID",
  /** International format, digits only (e.g. 6281234567890). Empty = not configured. */
  whatsappNumber: env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER).replace(/\D/g, ""),
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  /** Verified street address. Empty = not supplied yet. */
  address: env(process.env.NEXT_PUBLIC_VILLA_ADDRESS),
  /** Verified coordinates. Both empty = map shows the Sanur area only. */
  geo: lat && lng ? { lat: Number(lat), lng: Number(lng) } : null,
  otaLinks: otaCandidates.filter((o) => o.url),
  socials: socialCandidates.filter((s) => s.url),
} as const;

/** Builds a wa.me link. Without a configured number WhatsApp lets the user pick a contact. */
export function whatsappHref(message: string) {
  const text = encodeURIComponent(message);
  return siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

/** Google Maps embed (no API key needed). Pins the villa when verified data exists. */
export function mapEmbedSrc() {
  const q = siteConfig.geo
    ? `${siteConfig.geo.lat},${siteConfig.geo.lng}`
    : siteConfig.address || "Sanur, Denpasar, Bali, Indonesia";
  const zoom = siteConfig.geo || siteConfig.address ? 16 : 14;
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=${zoom}&output=embed`;
}

export const mapIsVerified = () => Boolean(siteConfig.geo || siteConfig.address);
