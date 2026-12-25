"use client";

import { useEffect, useRef, useState } from "react";

// "Visual Arts" in the homepage intro. On hover (or keyboard focus) each letter
// turns into a dripping-paint glyph in a different paint color, and the cursor
// becomes a palette. Each letter is locked to its original width so the rest of
// the sentence never reflows.

const WORD = "Visual Arts";
const PAINTS = ["#2F5BEA", "#E2412F", "#F2B705", "#1F9D6B", "#C2408F", "#F0742E"];
const TILT = [-8, 6, -4, 9, -6, 0, 5, -9, 7, -3, 8];
const LIFT = [-2, 3, -1, 2, -3, 0, 1, -2, 3, -1, 2];

const STAGGER = 45; // ms between letters
const HOLD = 2600; // ms the painted word stays after the last letter lands

export default function VisualArts() {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  const timer = useRef<number | null>(null);

  const paint = () => {
    if (on) return; // already painted: let it finish its hold
    setOn(true);
    const letters = WORD.replace(" ", "").length;
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOn(false), letters * STAGGER + 400 + HOLD);
  };
  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const lock = () => {
      el.querySelectorAll<HTMLSpanElement>(".va-l").forEach((l) => {
        l.style.width = "";
        l.style.width = `${l.getBoundingClientRect().width}px`;
      });
    };
    lock();
    // re-measure once web fonts settle and when the layout changes size
    document.fonts?.ready.then(lock);
    const ro = new ResizeObserver(lock);
    ro.observe(el.parentElement ?? el);
    return () => ro.disconnect();
  }, []);

  let pi = 0;
  const n = WORD.length;
  return (
    <span ref={ref} className={`va${on ? " on" : ""}`} tabIndex={0} onMouseEnter={paint} onFocus={paint} onTouchStart={paint}>
      {/* Real text for screen readers, search engines and text readers; the painted letters below are decorative. */}
      <span className="va-sr">{WORD}</span>
      {WORD.split("").map((ch, i) => {
        if (ch === " ") return <span key={i} className="va-sp" aria-hidden="true"> </span>;
        const c = PAINTS[pi++ % PAINTS.length];
        return (
          <span
            key={i}
            className="va-l"
            aria-hidden="true"
            style={
              {
                "--c": c,
                "--r": `${TILT[i]}deg`,
                "--y": `${LIFT[i]}px`,
                "--d": `${i * STAGGER}ms`,
                "--dr": `${(n - 1 - i) * STAGGER}ms`,
              } as React.CSSProperties
            }
          >
            <span className="va-a">{ch}</span>
            <span className="va-b">{ch}</span>
          </span>
        );
      })}
    </span>
  );
}
