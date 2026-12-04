import { defineArrayMember, defineField, defineType } from "sanity";
import { localized } from "./localized";

export const article = defineType({
  name: "article",
  title: "Journal article",
  type: "document",
  fields: [
    localized("title", "Title"),
    defineField({ name: "slug", title: "Web address", type: "slug", options: { source: "title.en" }, validation: (r) => r.required() }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: ["sanur", "beaches", "culture", "dining", "todo", "tips"] },
      validation: (r) => r.required(),
    }),
    defineField({ name: "cover", title: "Cover photo", type: "image", options: { hotspot: true } }),
    localized("excerpt", "Short summary", "text"),
    defineField({
      name: "body",
      title: "Article text (one block per paragraph)",
      type: "object",
      fields: (["en", "id", "zh"] as const).map((l) =>
        defineField({ name: l, title: { en: "English", id: "Bahasa Indonesia", zh: "中文" }[l], type: "array", of: [defineArrayMember({ type: "text", rows: 4 })] }),
      ),
    }),
    defineField({ name: "draft", title: "Show as draft (with a 'Draft' badge, hidden from Google)", type: "boolean", initialValue: true }),
    defineField({ name: "order", title: "Order", type: "number", initialValue: 100 }),
  ],
  preview: { select: { title: "title.en", subtitle: "category", media: "cover" } },
});
