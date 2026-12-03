import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Guest review",
  type: "document",
  description: "Only genuine reviews, with the guest's permission.",
  fields: [
    defineField({ name: "name", title: "Guest name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "quote", title: "Review", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "source", title: "Where it was posted (e.g. Airbnb)", type: "string" }),
  ],
  preview: { select: { title: "name", subtitle: "quote" } },
});
