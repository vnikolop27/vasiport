"use client";

import { useEffect } from "react";

// Scroll-in animation for case studies: each block fades up as it enters the
// viewport. Content stays visible if JavaScript is off, and nothing animates
// for people who have reduced motion turned on.

const TARGETS = [
  "main > h1",
  "main > .lede",
  "main > .meta",
  "main > figure",
  "section.row > .mono",
  "section.row .body > *",
  "section.row > .wide > *",
  ".steps > li > *",
  "main > .next",
].join(",");

export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const all = new Set(
      Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter((el) => !el.matches("ol.steps")),
    );
    // animate each block once: skip anything whose ancestor is already animating
    const els = Array.from(all).filter((el) => {
      for (let p = el.parentElement; p; p = p.parentElement) if (all.has(p)) return false;
      return true;
    });
    const vh = window.innerHeight;
    // anything already on screen at load stays put; only content below the fold animates
    const below = els.filter((el) => el.getBoundingClientRect().top > vh * 0.9);
    below.forEach((el) => el.classList.add("rv"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("rv-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    below.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
