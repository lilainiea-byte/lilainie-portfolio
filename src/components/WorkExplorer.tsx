"use client";

import { Fragment, useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { projects, TYPE_ORDER, typeLabels, type Project, type TypeFilter } from "@/data/projects";
import Duo from "./Duo";
import ProjectModal from "./ProjectCard";

const filters: { id: TypeFilter; label: string }[] = [
  { id: "all", label: "All" },
  ...TYPE_ORDER.map((t) => ({ id: t as TypeFilter, label: typeLabels[t] })),
];

export default function WorkExplorer({ initialType }: { initialType: TypeFilter }) {
  const [type, setType] = useState<TypeFilter>(initialType);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const close = useCallback(() => setOpenSlug(null), []);

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const match = (p: Project) => type === "all" || p.type === type;
  const cases = featured.filter(match);
  const list = rest.filter(match);
  const open = projects.find((p) => p.slug === openSlug);

  const select = (id: TypeFilter) => {
    setType(id);
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("type");
    else url.searchParams.set("type", id);
    window.history.replaceState(null, "", url);
  };

  return (
    <>
      <section className="sec" id="work" style={{ paddingBottom: 0 }} aria-labelledby="work-h">
        <div className="wrap">
          <h2 id="work-h" className="disp fb s2">
            <span className="sr-only">Field Work</span>
            <span aria-hidden="true">
              <span className="a">Field</span>{" "}
              <span className="it b">
                W
                <Duo className="ol" src="/images/projects/pee4pizza-team-photo.jpg" alt="" position="50% 55%" sizes="200px" />
                rk
              </span>
            </span>
          </h2>
          <div className="row3">
            <div className="col">
              <span className="mono k">Selected work</span>
              <span className="mono k">
                {projects.filter((p) => p.featured).length} featured &middot; {projects.filter((p) => p.type !== "lab").length} projects
              </span>
            </div>
            <div className="col">
              <p className="lede">Youth programs and health campaigns, each designed around why people engage or walk away.</p>
            </div>
            <div className="col">
              <div className="filters" role="group" aria-label="Filter work by type">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className="fchip"
                aria-pressed={type === f.id}
                onClick={() => select(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
            </div>
          </div>
        </div>

        {cases.length > 0 && (
          <div className="band">
            <div className="wrap">
              {cases.map((p) => {
                const n = featured.indexOf(p) + 1;
                const meta = [`Case ${String(n).padStart(2, "0")}`, ...(p.caseMeta ?? [])];
                return (
                  <article className="case" key={p.slug}>
                    {p.heroPhoto && (
                      <div className="pic">
                        <Duo
                          src={p.heroPhoto.src}
                          alt={p.heroPhoto.alt}
                          position={p.heroPhoto.position}
                          fit={p.heroPhoto.fit}
                          sizes="(min-width: 900px) 560px, 100vw"
                          interactive
                        />
                        {p.insetPhoto && (
                          <Duo
                            className="sm"
                            src={p.insetPhoto.src}
                            alt=""
                            position={p.insetPhoto.position}
                            fit={p.insetPhoto.fit}
                            sizes="200px"
                          />
                        )}
                      </div>
                    )}
                    <div>
                      <p className="mono meta">
                        {meta.map((part, i) => (
                          <Fragment key={part}>
                            {i > 0 && <s aria-hidden="true">/</s>}
                            <span>{part}</span>
                          </Fragment>
                        ))}
                      </p>
                      <h3>
                        {p.display ? (
                          <>
                            {p.display.lead}
                            <span className="it">{p.display.accent}</span>
                          </>
                        ) : (
                          p.title
                        )}
                      </h3>
                      {p.blurb && <p className="lead">{p.blurb}</p>}
                      {p.stats && (
                        <div className="figs">
                          {p.stats.map((s) => (
                            <div className="fig" key={s.label}>
                              <b>{s.value}</b>
                              <span>{s.label}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      {p.chips && (
                        <ul className="chips">
                          {p.chips.map((c) => (
                            <li className="chip" key={c}>{c}</li>
                          ))}
                        </ul>
                      )}
                      <button type="button" className="pill o" onClick={() => setOpenSlug(p.slug)}>
                        Read more<span className="sr-only">: {p.title}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {list.length > 0 && (
          <div className="wrap more">
            <h2 className="disp stack">
              <span>More</span>{" "}
              <span className="it">work</span>
            </h2>
            <ul className="list">
              {list.map((p) => (
                <li key={p.slug}>
                  <button type="button" className="li" onClick={() => setOpenSlug(p.slug)}>
                    {p.image && !p.initials ? (
                      <Duo src={p.image} alt="" position={p.imagePosition} sizes="60px" />
                    ) : (
                      <span className="ini" aria-hidden="true">{p.initials}</span>
                    )}
                    <b>{p.title}</b>
                    <small>{p.context}</small>
                    <em>{p.listNote}</em>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div style={{ height: "13svh" }} />
      </section>

      <AnimatePresence>
        {open && <ProjectModal key={open.slug} project={open} onClose={close} />}
      </AnimatePresence>
    </>
  );
}
