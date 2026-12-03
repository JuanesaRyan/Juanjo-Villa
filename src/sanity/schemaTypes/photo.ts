import { defineField, defineType } from "sanity";
import { localized } from "./localized";

export const photo = defineType({
  name: "photo",
  title: "Photo",
  type: "document",
  fields: [
    defineField({ name: "image", title: "Photo", type: "image", options: { hotspot: true }, validation: (r) => r.required(), description: "Click the crop icon to set the focus point — it stays in view in arches and small frames." }),
    localized("alt", "Description (for screen readers and Google)"),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: ["pool", "bedrooms", "living", "bathroom", "exterior", "surroundings"], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "ratio", title: "Orientation", type: "string", options: { list: ["portrait", "landscape"], layout: "radio" }, initialValue: "portrait" }),
    defineField({ name: "order", title: "Order in gallery", type: "number", initialValue: 100 }),
  ],
  orderings: [{ title: "Gallery order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "alt.en", subtitle: "category", media: "image" } },
});
