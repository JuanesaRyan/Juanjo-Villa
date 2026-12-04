import { defineField } from "sanity";

/** One field per language, shown side by side. */
export const localized = (name: string, title: string, type: "string" | "text" = "string", required = true) =>
  defineField({
    name,
    title,
    type: "object",
    options: { columns: 3 },
    fields: [
      { name: "en", title: "English", type, validation: (r) => (required ? r.required() : r) },
      { name: "id", title: "Bahasa Indonesia", type, validation: (r) => (required ? r.required() : r) },
      { name: "zh", title: "中文", type, validation: (r) => (required ? r.required() : r) },
    ],
  });
