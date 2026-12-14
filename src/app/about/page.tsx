import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Lilainie Adjei-Addo is a creative technologist in Toronto, working where people, research and AI prototyping meet.",
};

export default function About() {
  return (
    <>
      <section className="sec" style={{ paddingTop: "clamp(120px, 20svh, 200px)" }}>
        <div className="wrap">
          <p className="mono" style={{ color: "var(--muted)" }}>About</p>
          <h1
            className="disp"
            style={{ fontSize: "clamp(40px, 9vw, 120px)", marginTop: 18, maxWidth: "16ch" }}
          >
            I&apos;m the girl with the big, beautiful,{" "}
            <span className="it acc">creative brain.</span>
          </h1>

          <div
            className="grid md:grid-cols-[5fr_6fr] gap-12 md:gap-[6vw] items-start"
            style={{ marginTop: "clamp(48px, 9svh, 110px)" }}
          >
            <div className="ab-pic md:sticky md:top-28">
              <Image
                src="/images/portrait-v2.jpg"
                alt="Portrait of Lilainie Adjei-Addo"
                fill
                priority
                sizes="(min-width: 768px) 420px, 100vw"
                style={{ objectFit: "cover", objectPosition: "50% 38%" }}
              />
            </div>

            <div className="ab-body">
              <p>
                Curious by nature, creative by instinct. When people have an idea they can&apos;t stop thinking about but can&apos;t quite explain yet, they come to me. That&apos;s my favourite part. I ask a lot of questions, pull on the interesting threads, and keep going until there&apos;s something real we can both look at and say{" "}
                <span className="it acc">yes, that.</span>
              </p>
              <p>
                Lately the something is usually a website. I designed a microsite for work and I&apos;m very proud of it. I built the site for{" "}
                <a href="https://ltlforever.com/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>Larger Than Life</a>. I help friends make sites that look and sound like the person behind them, and I show people how AI can take the boring parts of their work off their plate, so there&apos;s more room for the good parts.
              </p>
              <p>
                Where I&apos;m headed is somewhere people, research and AI prototyping meet, ideally with{" "}
                <span className="it acc">health running through it.</span>{" "}Creative technologist is the closest name I&apos;ve found for that. If you&apos;re building something in that space, I&apos;d love to hear about it.
              </p>

              <div className="hero-b" style={{ marginTop: 44 }}>
                <Link className="pill" href="/projects">See my work</Link>
                <Link className="pill o" href="/toolkit">See the toolkit</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
