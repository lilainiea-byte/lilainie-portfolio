"use client";

import { useEffect, useRef } from "react";

const words: { t: string; accent?: boolean }[] = [
  { t: "I" },
  { t: "find" },
  { t: "out" },
  { t: "why" },
  { t: "people" },
  { t: "leave," },
  { t: "then" },
  { t: "design" },
  { t: "something" },
  { t: "they'll" },
  { t: "stay", accent: true },
  { t: "for." },
];

const sentence = words.map((w) => w.t).join(" ");

/** Big statement whose words light up one by one as it scrolls into view. */
export default function ManifestoText() {
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wrap = wrapRef.current;
    if (!wrap) return;
    const spans = Array.from(wrap.querySelectorAll<HTMLElement>(".sw"));
    wrap.classList.add("armed");
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.55 + r.height * 0.6)));
      const n = Math.round(p * spans.length);
      spans.forEach((s, i) => s.classList.toggle("on", i < n));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <p className="big">
      <span className="sr-only">{sentence}</span>
      <span ref={wrapRef} aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <span className={`sw${w.accent ? " it acc" : ""}`}>{w.t}</span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </p>
  );
}
