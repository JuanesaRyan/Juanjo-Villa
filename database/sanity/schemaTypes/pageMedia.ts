import { defineField, defineType } from "sanity";
import { SLOTS } from "../slots";

const pages = [...new Set(Object.values(SLOTS).map((s) => s.page))];
const key = (page: string) => page.toLowerCase().replace(/[^a-z]+/g, "_");

export const pageMedia = defineType({
  name: "pageMedia",
  title: "Page photos",
  type: "document",
  fieldsets: pages.map((page) => ({ name: key(page), title: page, options: { collapsible: true, collapsed: page !== "Home" } })),
  fields: Object.entries(SLOTS).map(([name, slot]) =>
    defineField({ name, title: slot.title, type: "reference", to: [{ type: "photo" }], fieldset: key(slot.page) }),
  ),
  preview: { prepare: () => ({ title: "Page photos" }) },
});
