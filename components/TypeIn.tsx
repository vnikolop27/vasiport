"use client";

import { useEffect } from "react";

// Types the homepage intro in on a visitor's first landing (once per session).
// The layout's head script adds `pre-type` to <html> before first paint so the
// finished sentence never flashes. Letters inside "Visual Arts" are revealed in
// place, so its paint hover keeps working.

const SPEED = 22; // ms per character
const PAUSE = 260; // extra pause after a full stop

export default function TypeIn() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("pre-type")) return;
    const h1 = document.querySelector<HTMLElement>("h1.intro");
    if (!h1) {
      root.classList.remove("pre-type");
      return;
    }

    // Collect every visible unit in reading order: plain characters get wrapped
    // in spans; Visual Arts letters are used as they are.
    const units: HTMLElement[] = [];
    const walk = (node: Node) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === Node.TEXT_NODE) {
          const text = (n.textContent ?? "").replace(/\s+/g, " ");
          const frag = document.createDocumentFragment();
          for (const ch of text) {
            const s = document.createElement("span");
            s.className = "ti-c";
            s.textContent = ch;
            frag.appendChild(s);
            units.push(s);
          }
          n.parentNode?.replaceChild(frag, n);
        } else if (n instanceof HTMLElement && n.classList.contains("va")) {
          n.querySelectorAll<HTMLElement>(".va-l, .va-sp").forEach((l) => {
            l.classList.add("ti-c");
            units.push(l);
          });
        } else if (n instanceof HTMLElement) {
          walk(n);
        }
      });
    };
    walk(h1);
    // drop leading/trailing whitespace units
    while (units.length && units[0].textContent === " ") units.shift()?.remove();

    const caret = document.createElement("span");
    caret.className = "ti-caret";
    caret.setAttribute("aria-hidden", "true");
    h1.insertBefore(caret, h1.firstChild);
    root.classList.remove("pre-type");

    let i = 0;
    let timer = 0;
    const step = () => {
      const u = units[i];
      if (!u) {
        caret.classList.add("done");
        timer = window.setTimeout(() => caret.remove(), 2400);
        try {
          sessionStorage.setItem("typed", "1");
        } catch {}
        return;
      }
      u.classList.add("on");
      // keep the caret after the newest character (after the whole word inside Visual Arts)
      const va = u.closest(".va");
      (va ?? u).after(caret);
      i++;
      const ch = u.textContent ?? "";
      timer = window.setTimeout(step, ch === "." ? SPEED + PAUSE : SPEED);
    };
    timer = window.setTimeout(step, 350);
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}
