"use client";

import { useState } from "react";

export default function ResumeRequest() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const subject = `Resume request — ${reason} (${name})`;
    const body = `Hi Lilainie,\n\nI'd like to request your resume.\n\nName: ${name}\nEmail: ${email}\nReason: ${reason}${message ? `\n\n${message}` : ""}`;
    window.location.href = `mailto:lilainiea@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="reqf">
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

      <button type="submit" className="pill">
        Request resume
      </button>
      <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 14 }}>
        Submitting opens your email app with everything pre-filled. Nothing is stored on this site.
      </p>
    </form>
  );
}
