"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Monogram } from "@/components/Logo";
import { defaultLocale, hasLocale, href } from "@/lib/locales";
import en from "@/dictionaries/en";
import id from "@/dictionaries/id";
import zh from "@/dictionaries/zh";

const copy = { en: en.notFound, id: id.notFound, zh: zh.notFound };

export default function NotFound() {
  // not-found receives no params; derive the locale from the URL.
  const seg = usePathname()?.split("/")[1] ?? "";
  const lang = hasLocale(seg) ? seg : defaultLocale;
  const t = copy[lang];
  return (
    <section className="page-hero page-hero--full">
      <div className="container page-hero__content center">
        <Monogram className="nf-mark" />
        <h1 className="display-1">{t.title}</h1>
        <p className="page-hero__intro">{t.text}</p>
        <Link href={href(lang)} className="btn btn--light">{t.cta}</Link>
      </div>
    </section>
  );
}
