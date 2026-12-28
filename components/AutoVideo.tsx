"use client";
import { useEffect, useRef } from "react";

// A silent loop that plays only while it is on screen, and not at all for people who ask for reduced motion.
export default function AutoVideo({
  src,
  poster,
  label,
  width,
  height,
}: {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
}) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.controls = true;
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={v}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      width={width}
      height={height}
      aria-label={label}
      style={{ display: "block", width: "100%", height: "auto" }}
    />
  );
}
