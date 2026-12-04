"use client";

import { useEffect, useRef, useState } from "react";
import { Photo as PhotoView } from "./Photo";
import type { PhotoCategory } from "@/lib/photos";
import type { SitePhoto as Photo } from "@juanjo/database/sanity/map";
import type { Dictionary } from "@/lib/i18n";

type Props = {
  photos: Photo[];
  labels: Dictionary["gallery"];
  placeholderLabel: string;
  filterable?: boolean;
  /** Fixed editorial composition for the homepage. */
  preview?: boolean;
};

export function Gallery({ photos, labels, placeholderLabel, filterable = false, preview = false }: Props) {
  const [filter, setFilter] = useState<PhotoCategory | "all">("all");
  const [index, setIndex] = useState<number | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const touchX = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = filter === "all" ? photos : photos.filter((p) => p.category === filter);
  const categories = [...new Set(photos.map((p) => p.category as PhotoCategory))];
  const current = index === null ? null : visible[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  const step = (delta: 1 | -1) => {
    setDir(delta);
    setIndex((i) => (i === null ? i : (i + delta + visible.length) % visible.length));
  };

  return (
    <div className="gallery">
      {filterable ? (
        <div className="filters" role="group" aria-label={labels.title}>
          {(["all", ...categories] as const).map((c) => (
            <button key={c} type="button" className={`filter ${filter === c ? "is-active" : ""}`} aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c === "all" ? labels.all : labels.categories[c]}
            </button>
          ))}
        </div>
      ) : null}

      <ul className={`masonry ${preview ? "masonry--preview" : ""}`}>
        {visible.map((p, i) => (
          <li key={p.id} className={`masonry__item masonry__item--${p.ratio}`}>
            <button type="button" className="masonry__btn" onClick={() => setIndex(i)} aria-label={`${labels.open}: ${p.alt}`}>
              <PhotoView src={p.src} alt={p.alt} category={p.category} focus={p.focus} label={`${labels.categories[p.category as PhotoCategory]} · ${placeholderLabel}`} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
              <span className="masonry__caption">{labels.categories[p.category as PhotoCategory]}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialogRef} className="lightbox" aria-label={labels.title} onClose={() => setIndex(null)} onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }} onClick={(e) => e.target === e.currentTarget && setIndex(null)}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        }}>
        {current ? (
          <>
            <div className={`lightbox__stage lightbox__stage--${dir > 0 ? "next" : "prev"}`} key={current.id}>
              <PhotoView src={current.src} alt={current.alt} category={current.category} focus={current.focus} label={labels.categories[current.category as PhotoCategory]} sizes="100vw" />
            </div>
            <div className="lightbox__bar">
              <span>{current.alt}</span>
              <span className="lightbox__count">{index! + 1} {labels.of} {visible.length}</span>
            </div>
            <button type="button" className="lightbox__btn lightbox__btn--prev" onClick={() => step(-1)} aria-label={labels.prev}>‹</button>
            <button type="button" className="lightbox__btn lightbox__btn--next" onClick={() => step(1)} aria-label={labels.next}>›</button>
            <button type="button" className="lightbox__close" onClick={() => setIndex(null)} aria-label={labels.close}>×</button>
          </>
        ) : null}
      </dialog>
    </div>
  );
}
