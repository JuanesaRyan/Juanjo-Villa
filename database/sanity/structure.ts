import type { StructureResolver } from "sanity/structure";

/** Owner-friendly menu: text per language, page photos, photo library, journal, reviews, contact. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Juanjo Villa")
    .items([
      S.listItem()
        .title("Website text")
        .child(
          S.list()
            .title("Website text")
            .items([
              S.documentListItem().schemaType("translations").id("translations-en").title("English"),
              S.documentListItem().schemaType("translations").id("translations-id").title("Bahasa Indonesia"),
              S.documentListItem().schemaType("translations").id("translations-zh").title("中文"),
            ]),
        ),
      S.documentListItem().schemaType("pageMedia").id("pageMedia").title("Page photos"),
      S.documentTypeListItem("photo").title("Photo library").child(S.documentTypeList("photo").title("Photo library").defaultOrdering([{ field: "order", direction: "asc" }])),
      S.divider(),
      S.documentTypeListItem("article").title("Journal articles"),
      S.documentTypeListItem("testimonial").title("Guest reviews"),
      S.divider(),
      S.documentListItem().schemaType("siteSettings").id("siteSettings").title("Contact & links"),
    ]);
