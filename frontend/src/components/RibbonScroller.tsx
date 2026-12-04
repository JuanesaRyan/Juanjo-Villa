"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { wrapLoop } from "@/lib/ribbon";

type Props = { children: ReactNode; label: string; prevLabel: string; nextLabel: string };

const SPEED = 32; // px per second while drifting
const RESUME_AFTER = 2500; // ms of calm after a manual move before drifting again

/**
 * Endless photo strip: drifts on its own, and the guest can take over at any time —
 * swipe (touch), drag (mouse), trackpad/keyboard scroll, or the arrow buttons.
 * Children must be the photo list rendered twice (the loop needs two copies).
 */
export function RibbonScroller({ children, label, prevLabel, nextLabel }: Props) {
  const viewport = useRef<HTMLDivElement>(null);
  const state = useRef({ pos: 0, hover: false, drag: null as null | { x: number; start: number; id: number }, calmFrom: 0 });

  const loopWidth = () => (viewport.current ? viewport.current.scrollWidth / 2 : 0);
  const hold = () => { state.current.calmFrom = performance.now() + RESUME_AFTER; };

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const s = state.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let visible = false;
    let written = -1; // last scrollLeft the drift itself set

    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 64) / 1000 : 0;
      last = now;
      if (!reduce.matches && !s.hover && !s.drag && now > s.calmFrom) {
        s.pos = wrapLoop(s.pos + SPEED * dt, loopWidth());
        el.scrollLeft = s.pos;
        written = el.scrollLeft;
      } else {
        s.pos = el.scrollLeft; // follow the guest, so drifting resumes from where they left it
      }
      frame = requestAnimationFrame(tick);
    };
    const start = () => { if (!frame) { last = 0; frame = requestAnimationFrame(tick); } };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };

    // Only animate while the strip is on screen.
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); else stop(); });
    io.observe(el);

    // Manual scroll (swipe, trackpad, keyboard): keep it inside the loop, then rest before drifting again.
    const onScroll = () => {
      if (Math.abs(el.scrollLeft - written) < 1) return; // our own drift
      const w = loopWidth();
      // Wrap only at the real ends, so a smooth button scroll is never cut short.
      if (!s.drag && el.scrollLeft >= el.scrollWidth - el.clientWidth - 1) el.scrollLeft -= w;
      else if (!s.drag && el.scrollLeft <= 0) el.scrollLeft += w;
      s.pos = el.scrollLeft;
      hold();
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    // Touch: stop drifting the moment a finger lands, so it never fights the swipe.
    const onTouch = () => hold();
    el.addEventListener("touchstart", onTouch, { passive: true });

    return () => { stop(); io.disconnect(); el.removeEventListener("scroll", onScroll); el.removeEventListener("touchstart", onTouch); };
  }, []);

  // Mouse drag (touch already scrolls natively).
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !viewport.current) return;
    e.preventDefault();
    hold();
    state.current.drag = { x: e.clientX, start: viewport.current.scrollLeft, id: e.pointerId };
    viewport.current.setPointerCapture(e.pointerId);
    viewport.current.classList.add("is-dragging");
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = state.current.drag;
    const el = viewport.current;
    if (!d || !el || d.id !== e.pointerId) return;
    const target = d.start - (e.clientX - d.x);
    const wrapped = wrapLoop(target, loopWidth());
    d.start += wrapped - target; // keep the drag anchored after a loop jump
    el.scrollLeft = wrapped;
  };
  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!state.current.drag || state.current.drag.id !== e.pointerId) return;
    state.current.drag = null;
    viewport.current?.classList.remove("is-dragging");
    hold();
  };

  const step = (dir: 1 | -1) => {
    const el = viewport.current;
    if (!el) return;
    hold();
    const item = el.querySelector("li");
    const by = (item ? item.getBoundingClientRect().width : 260) + 16;
    const w = loopWidth();
    // Jump to the identical spot in the other copy first, so the smooth scroll never crosses the loop seam.
    if (dir === 1 && el.scrollLeft + by >= el.scrollWidth - el.clientWidth - 1) el.scrollLeft -= w;
    if (dir === -1 && el.scrollLeft - by <= 0) el.scrollLeft += w;
    el.scrollBy({ left: dir * by, behavior: "smooth" });
  };

  return (
    <section className="ribbon" aria-label={label}>
      <div
        ref={viewport}
        className="ribbon__viewport"
        tabIndex={0}
        aria-label={label}
        onPointerEnter={(e) => { if (e.pointerType === "mouse") state.current.hover = true; }}
        onPointerLeave={(e) => { if (e.pointerType === "mouse") state.current.hover = false; }}
        onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) state.current.hover = true; }}
        onBlur={() => { state.current.hover = false; }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="ribbon__rail">{children}</div>
      </div>
      <div className="container ribbon__controls">
        <button type="button" className="ribbon__btn" aria-label={prevLabel} onClick={() => step(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button type="button" className="ribbon__btn" aria-label={nextLabel} onClick={() => step(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </section>
  );
}
