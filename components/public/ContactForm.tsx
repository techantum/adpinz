"use client";

import { FormEvent, useEffect, useState } from "react";
import { getRecaptchaToken, preloadRecaptcha } from "@/lib/recaptcha-client";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void preloadRecaptcha();
  }, []);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setStatus("");
    const recaptchaToken = await getRecaptchaToken("contact");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, message, recaptchaToken }),
    });
    const payload = await response.json().catch(() => ({}));
    setBusy(false);
    if (!response.ok) {
      setError(payload.error || "Unable to send your message.");
      return;
    }
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setStatus("Thanks. Our media desk will reply shortly.");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-border bg-surface p-6 shadow-sm">
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block font-label text-label-md text-on-surface">
          Full name
        </label>
        <input
          id="contact-name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="h-11 w-full rounded-lg border border-border bg-surface px-3.5 font-body text-body-md text-on-surface focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-1.5 block font-label text-label-md text-on-surface">
          Work email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="h-11 w-full rounded-lg border border-border bg-surface px-3.5 font-body text-body-md text-on-surface focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"
        />
      </div>
      <div>
        <label htmlFor="contact-phone" className="mb-1.5 block font-label text-label-md text-on-surface">
          Mobile number
        </label>
        <input
          id="contact-phone"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className="h-11 w-full rounded-lg border border-border bg-surface px-3.5 font-body text-body-md text-on-surface focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block font-label text-label-md text-on-surface">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          minLength={10}
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="w-full rounded-lg border border-border bg-surface px-3.5 py-3 font-body text-body-md text-on-surface focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"
        />
      </div>
      {error ? <p className="font-body text-body-sm text-danger">{error}</p> : null}
      {status ? <p className="font-body text-body-sm text-success">{status}</p> : null}
      <button
        type="submit"
        disabled={busy}
        className="flex h-11 w-full items-center justify-center rounded-lg bg-adpinz-yellow font-button text-button-md text-on-adpinz-yellow hover:bg-adpinz-yellow-hover"
      >
        {busy ? "Sending..." : "Send message"}
      </button>
      <p className="font-caption text-caption text-on-surface-muted">
        This site is protected by reCAPTCHA. Google{" "}
        <a className="underline" href="https://policies.google.com/privacy">
          Privacy Policy
        </a>{" "}
        and{" "}
        <a className="underline" href="https://policies.google.com/terms">
          Terms of Service
        </a>{" "}
        apply.
      </p>
    </form>
  );
}
