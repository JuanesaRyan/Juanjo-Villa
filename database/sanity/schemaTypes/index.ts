import { article } from "./article";
import { pageMedia } from "./pageMedia";
import { photo } from "./photo";
import { siteSettings } from "./siteSettings";
import { testimonial } from "./testimonial";
import { translations } from "./translations";

export const schemaTypes = [translations, pageMedia, photo, article, testimonial, siteSettings];
export const SINGLETONS = ["siteSettings", "pageMedia", "translations-en", "translations-id", "translations-zh"];
