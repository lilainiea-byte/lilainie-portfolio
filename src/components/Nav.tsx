"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Work" },
  { href: "/projects#lab", label: "Lab" },
  { href: "/contact", label: "Contact" },
];

const overlayLinks = [...links, { href: "/toolkit", label: "Toolkit", sub: true }];

export default function Nav() {
  const pathname = usePathname();
  // The overlay is open only for the path it was opened on, so any route change closes it.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const [dark, setDark] = useState(false);
  const [hidden, setHidden] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const close = useCallback((returnFocus = false) => {
    setOpenAt(null);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  // Header colour follows the section under it: dark sections carry [data-dark],
  // the growing portrait carries [data-grow] and counts once it has mostly filled the screen.
  useEffect(() => {
    let frame = 0;
    let anchor = window.scrollY;
    let idle = 0;
    let touching = false;
    let scrolled = false;
    const armIdle = () => {
      window.clearTimeout(idle);
      idle = window.setTimeout(() => {
        if (!touching) setHidden(false);
      }, 600);
    };
    const check = (fromResize = false) => {
      frame = 0;
      // Clamp to the real range so iOS rubber-band bounce is not read as scrolling.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.min(Math.max(window.scrollY, 0), Math.max(max, 0));
      const real = scrolled || !fromResize;
      scrolled = false;
      if (!real) {
        anchor = y;
      } else {
        if (!touching) armIdle();
        if (y < 120) {
          setHidden(false);
          anchor = y;
        } else if (y > anchor) {
          setHidden(true);
          anchor = y;
        } else if (y < anchor - 40) {
          setHidden(false);
          anchor = y;
        }
      }
      let isDark = false;
      document.querySelectorAll<HTMLElement>("[data-dark]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < 40 && r.bottom > 40) isDark = true;
      });
      document.querySelectorAll<HTMLElement>("[data-grow]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const travel = r.height - window.innerHeight;
        const p = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 1;
        if (r.top < 40 && r.bottom > 40 && p > 0.5) isDark = true;
      });
      setDark(isDark);
    };
    const onScroll = () => {
      scrolled = true;
      if (!frame) frame = requestAnimationFrame(() => check());
    };
    const onResize = () => {
      if (!frame) frame = requestAnimationFrame(() => check(true));
    };
    const onTouchStart = () => {
      touching = true;
      window.clearTimeout(idle);
    };
    const onTouchEnd = () => {
      touching = false;
      armIdle();
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      if (frame) cancelAnimationFrame(frame);
      window.clearTimeout(idle);
    };
  }, [pathname]);

  // After a click navigation focus stays on the header link; drop it unless it is keyboard focus.
  useEffect(() => {
    const a = document.activeElement;
    if (a instanceof HTMLElement && a.closest("header.hd") && !a.matches(":focus-visible")) a.blur();
  }, [pathname]);

  // Overlay: lock scroll, Esc closes and returns focus, move focus inside.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    overlayRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const current = (href: string) =>
    !href.includes("#") && pathname === href ? "page" : undefined;

  return (
    <>
      <header className={`hd${dark ? " dk" : ""}${open ? " mo" : ""}${hidden ? " hid" : ""}`}>
        <Link className="la" href="/" aria-label="Lilainie Adjei-Addo, home" onClick={() => close()}>
          LA
        </Link>
        <nav className="links" aria-label="Main">
          {links.map((l) => (
            <Link key={l.label} href={l.href} aria-current={current(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <button
          ref={buttonRef}
          type="button"
          className="menub"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpenAt(open ? null : pathname)}
        >
          <i />
          <i />
        </button>
      </header>
      <div
        id="site-menu"
        ref={overlayRef}
        className={`ov${open ? " open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Menu">
          {overlayLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className={"sub" in l ? "sub" : undefined}
              aria-current={current(l.href)}
              onClick={() => close()}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
