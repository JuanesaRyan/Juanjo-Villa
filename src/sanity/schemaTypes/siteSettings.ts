import { defineField, defineType } from "sanity";

const link = (name: string, title: string) => defineField({ name, title, type: "url" });

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Contact & links",
  type: "document",
  fields: [
    defineField({ name: "whatsappNumber", title: "WhatsApp number (country code, digits only, e.g. 628179236626)", type: "string", validation: (r) => r.regex(/^\d{8,15}$/) }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "address", title: "Street address (leave empty to keep it private)", type: "string" }),
    defineField({ name: "mapsUrl", title: "Google Maps link (the \"Open in Google Maps\" button)", type: "url" }),
    defineField({ name: "geo", title: "Map pin (only when verified)", type: "geopoint" }),
    link("airbnb", "Airbnb listing"),
    link("bookingCom", "Booking.com listing"),
    link("agoda", "Agoda listing"),
    link("traveloka", "Traveloka listing"),
    link("instagram", "Instagram"),
    link("facebook", "Facebook"),
    link("tiktok", "TikTok"),
  ],
  preview: { prepare: () => ({ title: "Contact & links" }) },
});
