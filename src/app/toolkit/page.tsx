import type { Metadata } from "next";
import Image from "next/image";
import { tools, toolGroups, certifications, type Tool } from "@/data/toolkit";

export const metadata: Metadata = {
  title: "Toolkit",
  description:
    "The AI, research, design and workspace tools Lilainie Adjei-Addo works with, and how she builds with AI.",
};

function Logo({ tool, size }: { tool: Tool; size: number }) {
  return tool.logo ? (
    <Image src={tool.logo} alt="" fill sizes={`${size}px`} />
  ) : (
    <span className="initial" aria-hidden="true">
      {tool.name.charAt(0)}
    </span>
  );
}

export default function Toolkit() {
  return (
    <>
      <section className="sec" style={{ paddingTop: "clamp(120px, 20svh, 200px)" }}>
        <div className="wrap">
          <p className="mono" style={{ color: "var(--muted)" }}>What I work with</p>
          <h1 className="disp" style={{ marginTop: 14, fontSize: "clamp(64px, 17vw, 210px)" }}>
            Tool<span className="it acc">kit</span>
          </h1>

          <div style={{ marginTop: "clamp(40px, 8svh, 90px)" }}>
            {toolGroups.map((g) => {
              const items = tools.filter((t) => t.group === g.id);
              return (
                <details className="tg" key={g.id} open={g.open}>
                  <summary>
                    <h2>
                      {g.label}
                      <span className="tgn mono">{items.length}</span>
                    </h2>
                    <span className="tgi" aria-hidden="true">+</span>
                  </summary>
                  {g.id === "ai" ? (
                    <ul className="tai">
                      {items.map((t) => (
                        <li key={t.name}>
                          <span className="lg">
                            <Logo tool={t} size={52} />
                          </span>
                          <b>{t.name}</b>
                          <p>{t.blurb}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="tgrid">
                      {items.map((t) => (
                        <li className="tool" key={t.name}>
                          <span className="lg">
                            <Logo tool={t} size={44} />
                          </span>
                          {t.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </details>
              );
            })}
          </div>

          <div style={{ marginTop: "clamp(60px, 10svh, 120px)" }}>
            <h2 className="disp" style={{ fontSize: "clamp(34px, 6vw, 64px)" }}>
              Certifications
            </h2>
            <div style={{ marginTop: 24 }}>
              {certifications.length === 0 ? (
                <div className="empty">
                  <p>Certifications coming soon.</p>
                </div>
              ) : (
                <ul style={{ borderTop: "1px solid var(--ink)", listStyle: "none", padding: 0 }}>
                  {certifications.map((c) => (
                    <li className="cert" key={c.name}>
                      <div>
                        {c.url ? (
                          <a href={c.url} target="_blank" rel="noopener noreferrer"><b>{c.name}</b></a>
                        ) : (
                          <b>{c.name}</b>
                        )}
                        <p style={{ color: "var(--muted)", fontSize: 14 }}>{c.issuer}</p>
                      </div>
                      {c.year && <span className="mono">{c.year}</span>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
