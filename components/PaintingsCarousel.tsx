"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";

// The paintings are loaded from the Framer site's image CDN.
const BASE = "https://framerusercontent.com/images/";
const PAINTINGS = [
  { id: "P07wU8e7Qu6pP7dBw92Chlm8MtU", w: 773, h: 1010 },
  { id: "26FV8ONADuRo1Y6r59i5VH0VWo", w: 1500, h: 982 },
  { id: "0jbamk0PDXOvGy5cQTJO2C7WRQ", w: 1499, h: 1102 },
  { id: "ACPbCtWuUyoHXGrQgty10LwqD1g", w: 1906, h: 1499 },
  { id: "Up40IGKgn2x1JLXKr2YJD5uZ8", w: 1593, h: 1999 },
  { id: "1SUPQvGiyDktwSLVtA4raQcd3Fg", w: 1555, h: 1999 },
  { id: "6k5ADWKalHzp8f0L6ybDk791KVo", w: 1565, h: 2000 },
];

const SPEED = 28; // px per second
const GAP = 16;

// The strip drifts slowly on its own in a seamless loop (the set is rendered twice
// and wraps at the halfway point). It pauses while hovered, touched or focused,
// and stays still for people who prefer reduced motion.
export default function PaintingsCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const resumeAt = useRef(0);
  const pos = useRef(0);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    const half = () => t.scrollWidth / 2;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      if (!reduce && !paused.current && now > resumeAt.current) {
        pos.current += SPEED * dt;
        if (pos.current >= half()) pos.current -= half();
        t.scrollLeft = pos.current;
      } else {
        pos.current = t.scrollLeft; // follow manual scrolling while paused
        if (pos.current >= half()) {
          pos.current -= half();
          t.scrollLeft = pos.current;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const hold = (ms = 0) => {
    paused.current = ms === 0;
    if (ms) resumeAt.current = performance.now() + ms;
  };

  const go = (dir: 1 | -1) => {
    const t = track.current;
    if (!t) return;
    const card = t.querySelector<HTMLElement>(".pc-item");
    const step = card ? card.getBoundingClientRect().width + GAP : t.clientWidth * 0.8;
    if (dir === -1 && t.scrollLeft < step) t.scrollLeft += t.scrollWidth / 2; // wrap backwards
    resumeAt.current = performance.now() + 2500;
    t.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const items = [...PAINTINGS, ...PAINTINGS];
  return (
    <div className="pc" aria-roledescription="carousel" aria-label="Paintings">
      <div
        className="pc-track"
        ref={track}
        tabIndex={0}
        onMouseEnter={() => hold()}
        onMouseLeave={() => {
          paused.current = false;
        }}
        onFocus={() => hold()}
        onBlur={() => {
          paused.current = false;
        }}
        onTouchStart={() => hold()}
        onTouchEnd={() => {
          paused.current = false;
          resumeAt.current = performance.now() + 2500;
        }}
      >
        {items.map((p, i) => {
          const n = (i % PAINTINGS.length) + 1;
          const dup = i >= PAINTINGS.length;
          return (
            <figure className="pc-item" key={`${p.id}-${i}`} aria-hidden={dup || undefined}>
              <img
                src={`${BASE}${p.id}.png?scale-down-to=1024`}
                alt={dup ? "" : `Painting by Vasili Nikolopoulos, ${n} of ${PAINTINGS.length}`}
                width={p.w}
                height={p.h}
                loading={i < 4 ? "eager" : "lazy"}
                draggable={false}
              />
            </figure>
          );
        })}
      </div>
      <div className="pc-nav">
        <button type="button" className="pc-btn" onClick={() => go(-1)} aria-label="Previous painting">
          ←
        </button>
        <button type="button" className="pc-btn" onClick={() => go(1)} aria-label="Next painting">
          →
        </button>
      </div>
    </div>
  );
}
