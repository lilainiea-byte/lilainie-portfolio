"use client";

import { useEffect, useRef } from "react";

/** The steel sphere in the hero. Highlights follow the pointer on hover-capable devices. */
export default function Orb() {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(hover: hover)").matches
    )
      return;
    const orb = orbRef.current;
    if (!orb) return;
    let frame = 0;
    let ev: PointerEvent | null = null;
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    const apply = () => {
      frame = 0;
      if (!ev) return;
      const r = orb.getBoundingClientRect();
      const x = clamp(((ev.clientX - (r.left + r.width / 2)) / window.innerWidth) * 2);
      const y = clamp(((ev.clientY - (r.top + r.height / 2)) / window.innerHeight) * 2);
      orb.style.setProperty("--lx", x.toFixed(2));
      orb.style.setProperty("--ly", y.toFixed(2));
    };
    const onMove = (e: PointerEvent) => {
      ev = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="orbwrap" aria-hidden="true">
      <div className="orb" ref={orbRef} />
    </div>
  );
}
