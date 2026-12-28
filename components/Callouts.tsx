"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Note = { x: number; y: number; text: string };

// Matchlio's own annotation style: a cobalt dot on the screen, a line out to a cobalt-framed note.
// Notes sit beside the image, as close to their point as they can without overlapping.
const GAP = 12;

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function Callouts({
  src,
  alt,
  width,
  height,
  label,
  notes,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  label?: string;
  notes: Note[];
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const boxes = useRef<(HTMLDivElement | null)[]>([]);
  const [tops, setTops] = useState<number[] | null>(null);
  const [paths, setPaths] = useState<{ d: string; ax: number; ay: number; bx: number; by: number }[]>([]);
  const [colH, setColH] = useState<number | undefined>(undefined);

  useIso(() => {
    const el = wrap.current;
    if (!el) return;
    const layout = () => {
      const im = img.current;
      if (!im) return;
      const wide = window.matchMedia("(min-width: 861px)").matches;
      if (!wide) {
        setTops(null);
        setPaths([]);
        setColH(undefined);
        return;
      }
      const w = el.getBoundingClientRect();
      const r = im.getBoundingClientRect();
      const hs = boxes.current.map((b) => b?.offsetHeight ?? 0);
      // desired top for each note: centred on its point, then pushed down so none overlap
      const t: number[] = [];
      notes.forEach((n, i) => {
        const ay = r.top - w.top + (n.y / 100) * r.height;
        let top = Math.max(0, ay - hs[i] / 2);
        if (i > 0) top = Math.max(top, t[i - 1] + hs[i - 1] + GAP);
        t.push(top);
      });
      setTops(t);
      setColH(Math.max(r.height, t[t.length - 1] + hs[hs.length - 1]));
      const colLeft = r.right - w.left + 56;
      // each line turns at its own x, earlier notes further right, so no two lines cross
      const elbow = (i: number) => colLeft - 12 - i * 8;
      setPaths(
        notes.map((n, i) => {
          const ax = r.left - w.left + (n.x / 100) * r.width;
          const ay = r.top - w.top + (n.y / 100) * r.height;
          const by = t[i] + hs[i] / 2;
          const bx = colLeft;
          const d = `M ${ax} ${ay} H ${elbow(i)} V ${by} H ${bx}`;
          return { d, ax, ay, bx, by };
        }),
      );
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(el);
    window.addEventListener("resize", layout);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", layout);
    };
  }, [notes]);

  return (
    <figure className="co" ref={wrap}>
      <div className="co-img shot" ref={img}>
        <img src={src} alt={alt} width={width} height={height} loading="lazy" />
        {notes.map((n, i) => (
          <span key={i} className="co-num co-num-img" style={{ left: `${n.x}%`, top: `${n.y}%` }} aria-hidden="true">
            {i + 1}
          </span>
        ))}
      </div>
      <div className="co-col" style={{ height: colH }}>
        {label && <p className="mono co-label">{label}</p>}
        {notes.map((n, i) => (
          <div
            key={i}
            ref={(b) => {
              boxes.current[i] = b;
            }}
            className="co-box"
            style={tops ? { position: "absolute", top: tops[i], left: 0, right: 0 } : undefined}
          >
            <span className="co-num" aria-hidden="true">
              {i + 1}
            </span>
            <span>{n.text}</span>
          </div>
        ))}
      </div>
      {paths.length > 0 && (
        <svg className="co-lines" aria-hidden="true">
          {paths.map((p, i) => (
            <g key={i}>
              <path d={p.d} />
              <circle cx={p.ax} cy={p.ay} r={5.5} className="co-dot" />
              <circle cx={p.bx} cy={p.by} r={2.5} className="co-end" />
            </g>
          ))}
        </svg>
      )}
    </figure>
  );
}
