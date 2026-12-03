/**
 * Central site configuration.
 * Every external integration is driven by environment variables (see .env.example).
 * Empty values mean "not configured yet" — the UI then shows an honest placeholder
 * instead of pretending the integration exists.
 */

const env = (value: string | undefined) => (value ?? "").trim();

export type OtaLink = { name: string; url: string };

const otaCandidates: OtaLink[] = [
  { name: "Airbnb", url: env(process.env.NEXT_PUBLIC_AIRBNB_URL) || "https://www.airbnb.co.id/rooms/1350505403097757894" },
  { name: "Booking.com", url: env(process.env.NEXT_PUBLIC_BOOKING_COM_URL) || "https://www.booking.com/Pulse-OfHqR9" },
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
  url: env(process.env.NEXT_PUBLIC_SITE_URL) || "https://juanjo-villa.vercel.app",
  locality: "Sanur",
  region: "Bali",
  country: "Indonesia",
  countryCode: "ID",
  /** International format, digits only. Defaults to the number on the owner's Linktree. */
  whatsappNumber: (env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) || "628179236626").replace(/\D/g, ""),
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  /** Verified street address. Empty = not supplied yet. */
  address: env(process.env.NEXT_PUBLIC_VILLA_ADDRESS) || "Villa Juanjo 3B, Jl. Pengiyasan XV No.3b, Sidakarya, Denpasar Selatan, Denpasar City, Bali",
  /** The villa's own Google Maps place (from the owner). */
  mapsUrl: env(process.env.NEXT_PUBLIC_MAPS_URL) || "https://maps.app.goo.gl/RZ4njJwtgfTygL859",
  /** Verified coordinates. Both empty = map shows the Sanur area only. */
  geo: lat && lng ? { lat: Number(lat), lng: Number(lng) } : null,
  otaLinks: otaCandidates.filter((o) => o.url),
  socials: socialCandidates.filter((s) => s.url),
} as const;

/** Builds a wa.me link. Without a configured number WhatsApp lets the user pick a contact. */
export function whatsappHref(message: string, number: string = siteConfig.whatsappNumber) {
  const text = encodeURIComponent(message);
  return number
    ? `https://wa.me/${number}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

/** Google Maps embed (no API key needed). Pins the villa when verified data exists. */
type MapSite = { geo: { lat: number; lng: number } | null; address: string };

export function mapEmbedSrc(site: MapSite = siteConfig) {
  const q = site.geo
    ? `${site.geo.lat},${site.geo.lng}`
    : site.address || "Sanur, Denpasar, Bali, Indonesia";
  const zoom = site.geo || site.address ? 16 : 14;
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=${zoom}&output=embed`;
}

export const mapIsVerified = (site: MapSite = siteConfig) => Boolean(site.geo || site.address);
