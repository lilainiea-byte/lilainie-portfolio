import type { Metadata } from "next";
import ResumeRequest from "@/components/ResumeRequest";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Want to talk about research, service design, or something you're building? Reach out to Lilainie Adjei-Addo.",
};

export default function Contact() {
  return (
    <>
      <section className="sec" style={{ paddingTop: "clamp(120px, 20svh, 200px)" }}>
        <div className="wrap">
          <h1 className="disp fb s3">
            <span className="sr-only">Reach out</span>
            <span className="a" aria-hidden="true">
              Reach
            </span>{" "}
            <span className="it acc b">
              <a className="ol solid" href="mailto:lilainiea@gmail.com" aria-label="Email me" />
              <span aria-hidden="true">ut</span>
            </span>
          </h1>
          <div className="row3">
            <div className="col">
              <span className="mono k">Contact</span>
              <span className="mono k">Based in Toronto</span>
            </div>
            <div className="col">
              <p className="lede">Want to talk about research, service design, or something you&apos;re building? Reach out.</p>
            </div>
            <div className="col">
              <div className="btns">
                <a className="pill" href="mailto:lilainiea@gmail.com">
                  lilainiea@gmail.com
                </a>
                <a
                  className="pill o"
                  href="https://www.linkedin.com/in/lilainie"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  className="pill o"
                  href="https://app.trainingground.ai/mk/Lilainie"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  My Social Dashboard
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="resume" className="sec scroll-mt-24" style={{ paddingTop: 0 }} aria-labelledby="resume-h">
        <div className="wrap">
         <div style={{ maxWidth: 700 }}>
          <h2 id="resume-h" className="disp" style={{ fontSize: "clamp(40px, 8vw, 80px)" }}>
            Want my <span className="it acc">resume?</span>
          </h2>
          <p style={{ margin: "18px 0 28px", maxWidth: "44ch", color: "#4b4844" }}>
            Always excited about new opportunities. Tell me a little about what you&apos;re working on and I&apos;ll be in touch soon.
          </p>
          <ResumeRequest />
         </div>
        </div>
      </section>
    </>
  );
}
