"use client";

import { useState } from "react";

// Web3Forms access key. Public by design: it only lets this form send to Lilainie's inbox.
const WEB3FORMS_KEY = "";
const TO = "lilainiea@gmail.com";

type Status = "idle" | "sending" | "sent" | "error";

export default function ResumeRequest() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const subject = `Resume request: ${reason} (${name})`;
  const body = `Hi Lilainie,\n\nI'd like to request your resume.\n\nName: ${name}\nEmail: ${email}\nReason: ${reason}${message ? `\n\n${message}` : ""}`;
  const mailto = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!WEB3FORMS_KEY) {
      window.location.href = mailto;
      return;
    }

    const botcheck = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked;
    if (botcheck) return;

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject,
          from_name: "lilainie.com",
          replyto: email,
          name,
          email,
          reason,
          message: message || "(none)",
        }),
      });
      const data = await res.json().catch(() => ({}));
      setStatus(res.ok && data.success ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="reqf" role="status">
        <p className="lede" style={{ margin: 0 }}>
          Sent, thank you{name ? `, ${name.split(" ")[0]}` : ""}. I&apos;ll be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="reqf">
      <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="fld">
        <label htmlFor="name" className="mono">
          Name
        </label>
        <input
          id="name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="fld">
        <label htmlFor="email" className="mono">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="fld">
        <label htmlFor="reason" className="mono">
          Reason
        </label>
        <select id="reason" required value={reason} onChange={(e) => setReason(e.target.value)}>
          <option value="" disabled>
            Select a reason
          </option>
          <option value="Job opportunity">Job opportunity</option>
          <option value="Project / collaboration">Project / collaboration</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="fld">
        <label htmlFor="message" className="mono">
          Message (optional)
        </label>
        <textarea
          id="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Anything you'd like to add: role, company, timeline"
        />
      </div>

      <button type="submit" className="pill" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Request resume"}
      </button>
      {status === "error" ? (
        <p role="alert" style={{ fontSize: 13, color: "var(--accent)", marginTop: 14 }}>
          That didn&apos;t go through. <a href={mailto} style={{ textDecoration: "underline" }}>Send it from your email app instead</a>.
        </p>
      ) : (
        <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 14 }}>
          {WEB3FORMS_KEY
            ? "Your request comes straight to my inbox. Nothing is stored on this site."
            : "Submitting opens your email app with everything pre-filled. Nothing is stored on this site."}
        </p>
      )}
    </form>
  );
}
