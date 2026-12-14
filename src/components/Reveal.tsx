"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll reveals. Adds `in` once to every [data-rv] element as it enters the viewport and
 * nudges the sphere / photo circle in section headings with scroll (transform only).
 * Hidden initial states live in globals.css behind the `js` class on <html>.
 */
export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-rv]:not(.in)"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );
    for (const el of els) {
      // Already scrolled past (anchor jump, restored scroll): show without waiting.
      if (el.getBoundingClientRect().bottom < 0) el.classList.add("in");
      else io.observe(el);
    }

    // Very slight scroll-linked drift on the heading sphere and photo circle.
    const drifters = reduce
      ? []
      : Array.from(document.querySelectorAll<HTMLElement>(".fb .sph, .fb .duo.ol"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of drifters) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) continue;
        const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
        const spin = el.classList.contains("sph") ? 0 : p * 14;
        el.style.transform = `translate3d(0, ${(p * -10).toFixed(1)}px, 0) rotate(${spin.toFixed(1)}deg)`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    if (drifters.length) {
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
