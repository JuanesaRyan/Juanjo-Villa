/**
 * Reservation inquiry validation — shared by the client form and the API route.
 * Pure module (no imports) so it runs in the browser, on the server and in tests.
 */

export type Inquiry = {
  name: string;
  email: string;
  whatsapp: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  guests: string;
  requests: string;
};

export type InquiryError = "required" | "email" | "phone" | "checkInPast" | "checkOutOrder" | "guests";
export type InquiryErrors = Partial<Record<keyof Inquiry, InquiryError>>;

export const emptyInquiry: Inquiry = { name: "", email: "", whatsapp: "", checkIn: "", checkOut: "", guests: "", requests: "" };

const LIMITS: Record<keyof Inquiry, number> = { name: 120, email: 160, whatsapp: 32, checkIn: 10, checkOut: 10, guests: 3, requests: 2000 };
const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Coerces unknown input (e.g. a JSON body) into a trimmed, length-capped Inquiry. */
export function normalizeInquiry(input: unknown): Inquiry {
  const src = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const out = { ...emptyInquiry };
  for (const key of Object.keys(emptyInquiry) as (keyof Inquiry)[]) {
    const v = src[key];
    out[key] = typeof v === "string" || typeof v === "number" ? String(v).trim().slice(0, LIMITS[key]) : "";
  }
  return out;
}

/** `today` is YYYY-MM-DD in the guest's (or server's) timezone. */
export function validateInquiry(d: Inquiry, today: string): InquiryErrors {
  const e: InquiryErrors = {};
  for (const key of ["name", "email", "whatsapp", "checkIn", "checkOut", "guests"] as const) {
    if (!d[key]) e[key] = "required";
  }
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) e.email = "email";
  if (d.whatsapp) {
    const digits = d.whatsapp.replace(/\D/g, "");
    if (!/^\+?[\d\s().-]+$/.test(d.whatsapp) || digits.length < 8 || digits.length > 15) e.whatsapp = "phone";
  }
  if (d.checkIn && (!DATE.test(d.checkIn) || d.checkIn < today)) e.checkIn = "checkInPast";
  if (d.checkOut && (!DATE.test(d.checkOut) || (d.checkIn && d.checkOut <= d.checkIn))) e.checkOut = "checkOutOrder";
  if (d.guests && !(Number.isInteger(Number(d.guests)) && Number(d.guests) >= 1 && Number(d.guests) <= 99)) e.guests = "guests";
  return e;
}

/** Local-date string (avoids UTC shifting the day). */
export function localToday(date = new Date()) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
