import Link from "next/link";

export default function Footer() {
  return (
    <footer className="ft" data-dark>
      <div className="wrap">
        <h2 className="disp">
          Let&apos;s <span className="it acc">talk.</span>
        </h2>
        <div className="flinks">
          <a
            className="pill w"
            href="https://www.linkedin.com/in/lilainie"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a className="pill ow" href="mailto:lilainiea@gmail.com">
            Email
          </a>
          <Link className="pill ow" href="/contact#resume">
            Request my resume
          </Link>
        </div>
        <div className="fine">
          <span>Based in Toronto</span>
          <span>&copy; 2026 Lilainie Adjei-Addo</span>
        </div>
      </div>
    </footer>
  );
}
