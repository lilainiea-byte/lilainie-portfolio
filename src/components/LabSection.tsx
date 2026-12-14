import Link from "next/link";
import { getProject, projects } from "@/data/projects";

function CareArt() {
  return (
    <div
      className="art"
      role="img"
      aria-label="Process artefacts: a blurred wireframe stamped Private build, research notes and a journey map line"
    >
      <div className="wf" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <span className="stamp" aria-hidden="true">
        PRIVATE BUILD
      </span>
      <div className="notes" aria-hidden="true">
        <span>NOTE / every entry shows who confirmed it</span>
        <span>Q / which clinician confirmed this entry?</span>
        <span>THREAD / record travels between countries</span>
      </div>
      <svg className="jm" viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 60 C60 60 70 22 130 28 S200 70 250 52 S330 18 400 34"
          fill="none"
          stroke="#E0461F"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
        />
        <g fill="#181818" stroke="#E0461F" strokeWidth="1.4" vectorEffect="non-scaling-stroke">
          <circle cx="40" cy="58" r="4" />
          <circle cx="130" cy="28" r="4" />
          <circle cx="250" cy="52" r="4" />
          <circle cx="360" cy="26" r="4" />
        </g>
      </svg>
    </div>
  );
}

function LogArt() {
  return (
    <div className="log" role="img" aria-label="Sample log lines">
      <div>Ran a survey redesign workshop</div>
      <div>Cleaned the cohort data for the report</div>
      <div>Pitched a new onboarding flow</div>
      <div>Resume line ready</div>
    </div>
  );
}

/** The two Lab panels. Content comes from src/data/projects.ts; the visuals are components. */
export default function LabSection({ heading = "h2", link = false }: { heading?: "h1" | "h2"; link?: boolean }) {
  const care = getProject("care-that-travels");
  const work = getProject("paper-trail");
  const Heading = heading;
  const builds = projects.filter((p) => p.type === "lab").length;
  return (
    <section className="sec" id="lab" aria-labelledby="lab-h">
      <div className="wrap">
        <Heading id="lab-h" className="disp fb s1" data-rv="h">
          <span className="sr-only">The Lab</span>
          <span aria-hidden="true">
            <span className="a">
              <span className="ln">
                <span>The</span>
              </span>
            </span>{" "}
            <span className="it b">
              <span className="ln" style={{ "--d": "0.08s" } as React.CSSProperties}>
                <span>
                  Lab<span className="sph" />
                </span>
              </span>
            </span>
          </span>
        </Heading>
        <div className="row3 rl bt" data-rv="rule" style={{ "--rc": "var(--ink)" } as React.CSSProperties}>
          <div className="col">
            <span className="mono k">Things I&apos;m building</span>
          </div>
          <div className="col">
            <p className="lede">Two things I&apos;m building with AI, in the open.</p>
          </div>
          <div className="col">
            <span className="mono k">{builds} builds &middot; In progress</span>
          </div>
        </div>
        <div className="labs">
          <article className="lp" data-rv="scale">
            <div>
              <span className="mono stt">{care.status}</span>
              <h3>{care.title}</h3>
              <p>{care.description}</p>
              <ul className="chips">
                {care.tags.map((t) => (
                  <li className="chip" key={t}>
                    {t}
                  </li>
                ))}
              </ul>
              {care.cta && (
                <a className="pill w" href={care.cta.href}>
                  {care.cta.label}
                </a>
              )}
              {care.note && <span className="note">{care.note}</span>}
            </div>
            <CareArt />
          </article>
          <article className="lp rev" data-rv="scale">
            <div>
              <span className="mono stt">{work.status}</span>
              <h3>{work.title}</h3>
              <p>{work.description}</p>
              <ul className="chips">
                {work.tags.map((t) => (
                  <li className="chip" key={t}>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <LogArt />
          </article>
        </div>
        {link && (
          <p style={{ marginTop: 32 }}>
            <Link className="pill o" href="/projects#lab">
              More about the Lab
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
