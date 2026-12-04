"use client";

import Link from "next/link";
import { useState } from "react";
import { Photo } from "./Photo";
import { href, type Locale } from "@/lib/locales";
import type { JournalCategory } from "@/lib/content";

type Item = { slug: string; category: JournalCategory; tone: string; draft: boolean; cover: string | null; title: string; excerpt: string };
type Labels = { all: string; categories: Record<JournalCategory, string>; draft: string; read: string };

export function JournalList({ lang, items, labels }: { lang: Locale; items: Item[]; labels: Labels }) {
  const [filter, setFilter] = useState<JournalCategory | "all">("all");
  const visible = filter === "all" ? items : items.filter((i) => i.category === filter);
  const categories = [...new Set(items.map((i) => i.category))];

  return (
    <>
      <div className="filters" role="group">
        {(["all", ...categories] as const).map((c) => (
          <button key={c} type="button" className={`filter ${filter === c ? "is-active" : ""}`} aria-pressed={filter === c} onClick={() => setFilter(c)}>
            {c === "all" ? labels.all : labels.categories[c]}
          </button>
        ))}
      </div>
      <ul className="journal-grid">
        {visible.map((a, i) => (
          <li key={a.slug} className={`journal-card ${i === 0 && filter === "all" ? "journal-card--lead" : ""}`}>
            <Link href={href(lang, `/journal/${a.slug}`)}>
              <div className="frame">
                <Photo src={a.cover} alt={a.title} category={a.tone} sizes="(max-width: 700px) 100vw, 50vw" />
              </div>
              <p className="journal-card__meta">
                {labels.categories[a.category]}
                {a.draft ? <span className="badge">{labels.draft}</span> : null}
              </p>
              <h2 className="display-3">{a.title}</h2>
              <p>{a.excerpt}</p>
              <span className="text-link">{labels.read}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
