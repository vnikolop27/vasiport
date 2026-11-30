"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";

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

export default function PaintingsCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const t = track.current;
    if (!t) return;
    setAtStart(t.scrollLeft <= 4);
    setAtEnd(t.scrollLeft + t.clientWidth >= t.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir: 1 | -1) => {
    const t = track.current;
    if (!t) return;
    const card = t.querySelector<HTMLElement>(".pc-item");
    const step = card ? card.getBoundingClientRect().width + 16 : t.clientWidth * 0.8;
    t.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="pc" aria-roledescription="carousel" aria-label="Paintings">
      <div className="pc-track" ref={track} onScroll={update} tabIndex={0}>
        {PAINTINGS.map((p, i) => (
          <figure className="pc-item" key={p.id} aria-label={`Painting ${i + 1} of ${PAINTINGS.length}`}>
            <img
              src={`${BASE}${p.id}.png?scale-down-to=1024`}
              alt={`Painting by Vasili Nikolopoulos, ${i + 1} of ${PAINTINGS.length}`}
              width={p.w}
              height={p.h}
              loading={i < 3 ? "eager" : "lazy"}
              draggable={false}
            />
          </figure>
        ))}
      </div>
      <div className="pc-nav">
        <button type="button" className="pc-btn" onClick={() => go(-1)} disabled={atStart} aria-label="Previous painting">
          ←
        </button>
        <button type="button" className="pc-btn" onClick={() => go(1)} disabled={atEnd} aria-label="Next painting">
          →
        </button>
      </div>
    </div>
  );
}
