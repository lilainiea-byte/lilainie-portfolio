"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/**
 * A sticky stage inside a tall section. Scroll progress through the section drives a
 * circular clip-path from a small disc to the full viewport, which reveals the portrait,
 * then the name. Only clip-path and opacity/transform are written, in one rAF per scroll
 * frame, so there is no layout work while scrolling. Reduced motion shows the end state via CSS.
 */
export default function GrowPortrait() {
  const growRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const picRef = useRef<HTMLDivElement>(null);
  const capRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const grow = growRef.current;
    const stage = stageRef.current;
    const disc = discRef.current;
    const pic = picRef.current;
    const cap = capRef.current;
    const hint = hintRef.current;
    if (!grow || !stage || !disc || !pic || !cap || !hint) return;

    let w = stage.clientWidth;
    let h = stage.clientHeight;
    let frame = 0;

    const update = () => {
      frame = 0;
      const r = grow.getBoundingClientRect();
      const travel = r.height - h;
      const p = travel > 0 ? clamp(-r.top / travel) : 1;
      const r0 = Math.min(w, h) * 0.085;
      const r1 = Math.hypot(w, h) / 2 + 10;
      const q = clamp(p / 0.78);
      const rad = p >= 0.78 ? r1 : r0 + (r1 - r0) * q * q;
      const co = clamp((p - 0.82) / 0.14);
      disc.style.clipPath = `circle(${rad.toFixed(1)}px at 50% 50%)`;
      pic.style.opacity = String(clamp((p - 0.3) / 0.4));
      cap.style.opacity = String(co);
      cap.style.transform = `translateY(${((1 - co) * 20).toFixed(1)}px)`;
      hint.style.opacity = p > 0.04 ? "0" : "1";
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      w = stage.clientWidth;
      h = stage.clientHeight;
      onScroll();
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="grow" data-grow ref={growRef} aria-label="Portrait">
      <div className="stage" ref={stageRef}>
        <div className="disc" ref={discRef}>
          <div className="pic-w" ref={picRef}>
            <Image
              src="/images/portrait-v2.jpg"
              alt="Lilainie Adjei-Addo in a red outfit, lit by a red circle of light"
              fill
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "50% 42%" }}
            />
          </div>
          <div className="cap" ref={capRef}>
            <p className="mono" style={{ color: "rgba(255,255,255,.7)" }}>
              Research / Service design / Prototyping
            </p>
            <div className="disp">
              Lilainie <span className="it">Adjei-Addo</span>
            </div>
          </div>
        </div>
        <p className="hint mono" ref={hintRef}>
          Scroll
        </p>
      </div>
    </section>
  );
}
