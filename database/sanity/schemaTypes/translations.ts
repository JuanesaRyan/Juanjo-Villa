import { defineField, defineType } from "sanity";
import en from "@juanjo/frontend/src/dictionaries/en";
import { fieldsFrom, SKIP, type FieldDef } from "../generate";

/** Turns the generated definitions into Sanity fields (required strings, collapsible groups). */
const toSanity = (f: FieldDef): Record<string, unknown> => ({
  name: f.name,
  title: f.title,
  type: f.type,
  ...(f.type === "text" ? { rows: 3 } : {}),
  ...(f.required ? { validation: (r: { required: () => unknown }) => r.required() } : {}),
  ...(f.length ? { validation: (r: { length: (n: number) => unknown }) => r.length(f.length!), description: `Exactly ${f.length} items — each one is paired with a photo or icon on the page.` } : {}),
  ...(f.fields ? { fields: f.fields.map(toSanity), options: { collapsible: true, collapsed: true } } : {}),
  ...(f.of ? { of: f.of.map((o) => ({ ...toSanity(o), name: undefined })) } : {}),
});

export const translations = defineType({
  name: "translations",
  title: "Website text",
  type: "document",
  fields: [
    defineField({ name: "language", title: "Language", type: "string", readOnly: true }),
    ...fieldsFrom(en, SKIP).map((f) => defineField(toSanity(f) as never)),
  ],
  preview: { select: { title: "language" }, prepare: ({ title }) => ({ title: `Website text — ${String(title).toUpperCase()}` }) },
});
