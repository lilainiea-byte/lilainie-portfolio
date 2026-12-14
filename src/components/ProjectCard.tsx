"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { typeLabels } from "@/data/projects";
import Duo from "./Duo";

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

const Arrow = () => (
  <span aria-hidden="true" className="mono">
    &#8599;
  </span>
);

/**
 * Detail view for a project: full description, links, files and images.
 * Esc closes, Tab is trapped inside, focus returns to whatever opened it, body scroll is locked.
 */
export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const external = project.link ?? project.fileUrl;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>(".mdl-x")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !panelRef.current.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !panelRef.current.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      opener?.focus();
    };
  }, [onClose]);

  const paragraphs = project.description.split("\n\n");

  return (
    <motion.div
      className="mdl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.2 }}
    >
      <div className="mdl-bd" onClick={onClose} aria-hidden="true" />
      <motion.div
        ref={panelRef}
        className="mdl-p"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mdl-title"
        initial={reduce ? false : { y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={reduce ? { opacity: 0 } : { y: 40, opacity: 0 }}
        transition={{ duration: reduce ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <button type="button" className="mdl-x" onClick={onClose} aria-label="Close">
          <span aria-hidden="true">&#10005;</span>
        </button>

        {project.image && (
          <div style={{ width: 104, marginBottom: 22 }}>
            <Duo
              src={project.image}
              alt={project.title}
              position={project.imagePosition}
              sizes="104px"
              interactive
            />
          </div>
        )}

        <p className="mono" style={{ color: "var(--accent)" }}>
          {typeLabels[project.type]} <span aria-hidden="true">/</span> {project.status ?? project.context}
        </p>
        <h2 id="mdl-title">
          {project.display ? (
            <>
              {project.display.lead}
              <span className="it">{project.display.accent}</span>
            </>
          ) : (
            project.title
          )}
        </h2>

        {((project.type === "lab" && project.tags.length > 0) || (project.impact?.length ?? 0) > 0) && (
          <ul className="chips" style={{ marginBottom: 26 }}>
            {[...(project.impact ?? []), ...(project.type === "lab" ? project.tags : [])].map((t) => (
              <li className="chip" key={t}>{t}</li>
            ))}
          </ul>
        )}

        <div className="desc">
          {paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {(external || project.cta) && (
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, marginTop: 28 }}>
            {external && (
              <a className="pill" href={external} target="_blank" rel="noopener noreferrer">
                View project <span aria-hidden="true">&#8599;</span>
              </a>
            )}
            {project.cta && (
              <a className="pill" href={project.cta.href}>
                {project.cta.label}
              </a>
            )}
            {project.note && (
              <span style={{ fontSize: 13, color: "var(--muted)" }}>{project.note}</span>
            )}
          </div>
        )}

        {project.extraLinks?.length ? (
          <>
            <h3 className="mono mdl-h">Links</h3>
            <ul className="mdl-links">
              {project.extraLinks.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer">
                    <span>{l.label}</span>
                    <Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {project.extraFiles?.length ? (
          <>
            <h3 className="mono mdl-h">Files</h3>
            <ul className="mdl-links">
              {project.extraFiles.map((f) => (
                <li key={f.url}>
                  <a href={f.url} target="_blank" rel="noopener noreferrer">
                    <span>{f.label}</span>
                    <span aria-hidden="true" className="mono">PDF</span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {project.extraImages?.length ? (
          <>
            <h3 className="mono mdl-h">Images</h3>
            <ul className="mdl-imgs">
              {project.extraImages.map((img, i) => (
                <li key={img.src}>
                  <a href={img.src} target="_blank" rel="noopener noreferrer">
                    <span className="th" style={{ display: "block" }}>
                      <Image
                        src={img.src}
                        alt={img.label ?? `${project.title} image ${i + 1}`}
                        fill
                        sizes="(min-width: 700px) 200px, 45vw"
                        style={{ objectFit: "cover" }}
                      />
                    </span>
                    {img.label && <span className="cp">{img.label}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
