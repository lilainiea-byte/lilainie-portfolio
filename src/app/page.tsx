import Link from "next/link";
import Orb from "@/components/Orb";
import GrowPortrait from "@/components/GrowPortrait";
import ManifestoText from "@/components/ManifestoText";
import LabSection from "@/components/LabSection";
import Duo from "@/components/Duo";
import { projects, typeLabels } from "@/data/projects";

const faces = [
  { src: "/images/projects/byis-award-ceremony.jpg", alt: "Lilainie at the Black Youth In STEAM award event", position: "50% 30%", caption: "Projects & Programs" },
  { src: "/images/projects/pee4pizza-team-photo.jpg", alt: "The Pee4Pizza team holding hand-made signs", position: "50% 62%", caption: "Campaigns" },
  { src: "/images/projects/mcmaster-yearbook-raw-shot.jpg", alt: "Four students posed together for the yearbook", position: "50% 40%", caption: "Freelance & Creative Work" },
  { src: "/images/projects/mcmaster-yearbook-subteam-bts.jpg", alt: "Behind the scenes with the yearbook team", position: "50% 40%", caption: "Behind the scenes" },
];

const steps = [
  { t: "Find the problem", d: "Research, surveys and data to see where people drop off and why." },
  { t: "Redesign the experience", d: "Programs and services rebuilt around how people behave." },
  { t: "Prototype and test", d: "AI-assisted prototypes people can click and react to, early and often." },
  { t: "Tell the story", d: "Turning data and ideas into something people understand and act on." },
];

/** Stagger delay for the scroll reveals. */
const d = (i: number, step = 0.08) => ({ "--d": `${(i * step).toFixed(2)}s` }) as React.CSSProperties;

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <section className="hero" id="home">
        <div className="wrap">
          <p className="mono">Lilainie Adjei-Addo / Creative technologist / Toronto</p>
          <h1 className="disp">
            <span className="l1">Curious about the people</span>{" "}
            <span className="rw">
              <span className="w" style={{ "--i": 0 } as React.CSSProperties}>who</span>{" "}
              <span className="w" style={{ "--i": 1 } as React.CSSProperties}>don&apos;t</span>{" "}
              <span className="w" style={{ "--i": 2 } as React.CSSProperties}>come</span>{" "}
              <span className="w it acc" style={{ "--i": 3 } as React.CSSProperties}>back.</span>
            </span>
          </h1>
          <div className="hero-b">
            <Link className="pill" href="/projects">See my work</Link>
            <Link className="pill o" href="#lab">Peek into the Lab</Link>
          </div>
        </div>
        <Orb />
        <div className="wrap">
          <p className="cred">
            <b>Where I&apos;ve worked:</b>{" "}McMaster University &middot; Skills for Change &middot; The King&apos;s Trust Canada
          </p>
        </div>
      </section>

      <GrowPortrait />

      <section className="dk-s man" data-dark>
        <div className="wrap">
          <ManifestoText />
          <div className="faces">
            {faces.map((f) => (
              <figure key={f.src}>
                <Duo src={f.src} alt={f.alt} position={f.position} sizes="(min-width: 900px) 300px, 42vw" interactive />
                <figcaption className="mono">{f.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="pnn-h">
        <div className="wrap pnn">
          <h2 id="pnn-h" className="disp stack" data-rv="h">
            <span className="ln" style={d(0)}><span>Past,</span></span>{" "}
            <span className="ln" style={d(1)}><span>now,</span></span>{" "}
            <span className="ln" style={d(2)}><span className="it">next</span></span>
          </h2>
          <div className="rows rl bt" data-rv="rule" style={{ "--rc": "var(--ink)" } as React.CSSProperties}>
            <div className="row rl bb" data-rv="up" style={d(0, 0.12)}>
              <span className="mono">Past</span>
              <div className="t">
                <h3>People and programs</h3>
                <p>Behavioural science at McMaster, student wellness work, then community programs at Skills for Change.</p>
              </div>
            </div>
            <div className="row rl bb" data-rv="up" style={d(1, 0.12)}>
              <span className="mono">Now</span>
              <div className="t">
                <h3>Data and building</h3>
                <p>Program data and evaluation at The King&apos;s Trust Canada. Outside work, I design and build my own products with AI.</p>
              </div>
            </div>
            <div className="row rl bb" data-rv="up" style={d(2, 0.12)}>
              <span className="mono">Next</span>
              <div className="t">
                <h3>Where research, design and AI meet</h3>
                <p>Health is the long game.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec dk-s" id="how" data-dark>
        <div className="wrap">
          <h2 className="disp stack hw" data-rv="h">
            <span className="ln" style={d(0)}><span>How</span></span>{" "}
            <span className="ln" style={d(1)}>
              <span>
                I <span className="it acc">work</span>
              </span>
            </span>
          </h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.t} className="rl bt" data-rv="up" style={{ ...d(i, 0.1), "--rc": "rgba(255,255,255,0.2)" } as React.CSSProperties}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <LabSection link />

      <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="work-h">
        <div className="wrap">
          <h2 id="work-h" className="disp fb s2" data-rv="h">
            <span className="sr-only">Field Work</span>
            <span aria-hidden="true">
              <span className="a"><span className="ln" style={d(0)}><span>Field</span></span></span>{" "}
              <span className="it b">
                <span className="ln" style={d(1)}>
                  <span>
                    W
                    <Duo className="ol" src="/images/projects/pee4pizza-team-photo.jpg" alt="" position="50% 55%" sizes="200px" />
                    rk
                  </span>
                </span>
              </span>
            </span>
          </h2>
          <div className="row3 rl bt" data-rv="rule" style={{ "--rc": "var(--ink)" } as React.CSSProperties}>
            <div className="col">
              <span className="mono k">Selected work</span>
              <span className="mono k">
                {projects.filter((p) => p.featured).length} featured &middot; {projects.filter((p) => p.type !== "lab").length} projects
              </span>
            </div>
            <div className="col">
              <p className="lede">Youth programs and health campaigns, each designed around why people engage or walk away.</p>
            </div>
            <div className="col" />
          </div>
          <ul className="list">
            {featured.map((p, i) => (
              <li key={p.slug} data-rv="up" style={d(i, 0.08)}>
                <Link className="li" href="/projects">
                  {p.image ? (
                    <Duo src={p.image} alt="" position={p.imagePosition} sizes="60px" />
                  ) : (
                    <span className="ini" aria-hidden="true">{p.initials}</span>
                  )}
                  <b>{p.title}</b>
                  <small>{p.context}</small>
                  <em>{typeLabels[p.type]}</em>
                </Link>
              </li>
            ))}
          </ul>
          <p style={{ marginTop: 32 }}>
            <Link className="pill" href="/projects">See all work</Link>
          </p>
        </div>
      </section>
    </>
  );
}
