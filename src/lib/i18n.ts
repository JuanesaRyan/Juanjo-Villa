import en from "@/dictionaries/en";
import id from "@/dictionaries/id";
import zh from "@/dictionaries/zh";
import type { Locale } from "./locales";

export * from "./locales";

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { en, id, zh };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
