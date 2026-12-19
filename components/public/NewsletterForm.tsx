"use client";

import { FormEvent, useEffect, useState } from "react";
import { getRecaptchaToken, preloadRecaptcha } from "@/lib/recaptcha-client";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    void preloadRecaptcha();
  }, []);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const recaptchaToken = await getRecaptchaToken("newsletter");
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, recaptchaToken }),
    });
    setMessage(response.ok ? "Subscribed." : "Unable to subscribe.");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-2">
      <input
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Your Work Email"
        className="h-10 w-full rounded border border-sidebar-border bg-sidebar-surface px-3.5 font-body text-body-sm text-surface"
      />
      <button type="submit" className="h-10 w-full rounded bg-adpinz-yellow font-button text-label-md text-on-adpinz-yellow">
        Subscribe
      </button>
      {message ? <p className="font-caption text-caption text-sidebar-muted">{message}</p> : null}
    </form>
  );
}
