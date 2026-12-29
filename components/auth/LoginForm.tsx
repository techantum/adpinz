"use client";

import { FormEvent, useEffect, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthShell } from "@/components/auth/AuthShell";
import { getRecaptchaToken, preloadRecaptcha } from "@/lib/recaptcha-client";

export function LoginForm({ brand, blockedMessage }: { brand?: { name: string; logo?: string }; blockedMessage?: string }) {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [sent, setSent] = useState(false);
  const [masked, setMasked] = useState("");
  const [hint, setHint] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [remember, setRemember] = useState(true);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    void preloadRecaptcha();
  }, []);

  useEffect(() => {
    const code = params.get("error");
    if (!code) return;
    const messages: Record<string, string> = {
      AccessDenied: "This Google account cannot sign in here.",
      OAuthAccountNotLinked: "This email is already linked to another sign-in method.",
      Configuration: "Google sign-in is not configured correctly.",
      OAuthCallback: "Google sign-in could not be completed. Try again.",
      Callback: "Google sign-in could not be completed. Try again.",
    };
    setError(messages[code] || "Unable to sign in with Google.");
  }, [params]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  async function sendOtp() {
    setBusy(true);
    setError("");
    const token = await getRecaptchaToken("login");
    const response = await fetch("/api/otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, recaptchaToken: token }),
    });
    const data = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(data.error || "Unable to send the verification code.");
      if (data.cooldownSeconds) setCooldown(data.cooldownSeconds);
      return;
    }
    setSent(true);
    setMasked(data.maskedEmail || email);
    setCooldown(data.cooldownSeconds || 30);
    if (data.devOtp) {
      setHint(`Development code: ${data.devOtp}`);
    } else {
      setHint("We've sent a verification code to your email address.");
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!sent) {
      await sendOtp();
      return;
    }
    setBusy(true);
    setError("");
    const verified = await fetch("/api/otp/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp }),
    });
    const payload = await verified.json();
    if (!verified.ok) {
      setBusy(false);
      setError(payload.error || "The verification code is incorrect. Please try again.");
      return;
    }
    const result = await signIn("otp", { email, otp, remember: remember ? "1" : "0", redirect: false });
    if (result?.error) {
      setBusy(false);
      setError("Unable to start your session. Request a new code to continue.");
      return;
    }
    const next = await fetch(`/api/auth/next?next=${encodeURIComponent(params.get("next") || "")}`);
    const route = await next.json();
    setBusy(false);
    const href = route.href || "/campaigns";
    if (String(href).startsWith("http")) {
      window.location.href = href;
      return;
    }
    router.push(href);
    router.refresh();
  }

  async function continueWithGoogle() {
    setError("");
    setBusy(true);
    const status = await fetch("/api/integrations").then((response) => response.json());
    if (!status.google) {
      setBusy(false);
      setError("Google sign-in is not configured yet. Continue with email OTP.");
      return;
    }
    const next = params.get("next") || "";
    window.location.href = `/api/auth/google-start?next=${encodeURIComponent(next)}`;
  }

  if (blockedMessage) {
    return (
      <AuthShell brand={brand}>
        <div className="w-full max-w-[460px] space-y-4 rounded-xl border border-surface/50 bg-surface/85 p-6 text-center shadow-xl backdrop-blur-md sm:p-8">
          <h1 className="font-display text-headline-lg text-on-surface">Partner login required</h1>
          <p className="font-body text-body-md text-on-surface">{blockedMessage}</p>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell brand={brand}>
      <div className="w-full max-w-[460px] space-y-6 rounded-xl border border-surface/50 bg-surface/85 p-6 shadow-xl backdrop-blur-md sm:p-8">
        <div className="space-y-1.5 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-adpinz-yellow/50 bg-adpinz-yellow-soft px-3 py-1 font-label text-caption text-on-adpinz-yellow">
            <span className="material-symbols-outlined text-[14px]">mark_email_read</span>
            Passwordless Sign In
          </span>
          <h1 className="font-display text-headline-lg text-on-surface">{sent ? "Verify Your Email" : brand ? `Welcome to ${brand.name}` : "Welcome to Adpinz"}</h1>
          <p className="font-body text-body-md text-on-surface">
            {sent ? "We've sent a verification code to your email address." : brand ? "Enter your email address to access this Partner workspace." : "Enter your email address to securely access Adpinz."}
          </p>
          {brand ? <p className="font-caption text-caption text-on-surface-muted">Powered by Adpinz</p> : null}
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          {!sent ? (
            <div>
              <label htmlFor="login-email" className="mb-1.5 block font-label text-label-md text-on-surface">
                Email Address
              </label>
              <div className="relative">
                <span className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-muted">
                  mail
                </span>
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@company.com"
                  className="h-11 w-full rounded-lg border border-border bg-surface/90 pl-10 pr-3.5 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-3 rounded-xl border border-adpinz-yellow/60 bg-adpinz-yellow-soft/80 p-4">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="login-otp" className="font-label text-label-md text-on-surface">
                  Enter 6-Digit Email OTP
                </label>
                <button
                  type="button"
                  disabled={cooldown > 0 || busy}
                  onClick={sendOtp}
                  className="font-label text-caption text-info hover:underline disabled:text-on-surface-muted"
                >
                  {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend OTP"}
                </button>
              </div>
              <input
                id="login-otp"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="Enter 6-digit code"
                className="h-11 w-full rounded-lg border border-border bg-surface px-3.5 text-center font-body text-body-md tracking-widest text-on-surface tabular-nums focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"
              />
              <p className="text-center font-caption text-caption text-on-surface">
                Code sent to <span className="font-semibold">{masked}</span>
              </p>
              {hint ? <p className="text-center font-caption text-caption text-on-surface-muted">{hint}</p> : null}
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setOtp("");
                  setError("");
                }}
                className="w-full font-label text-caption text-info hover:underline"
              >
                Change Email
              </button>
            </div>
          )}

          {!sent ? (
            <label className="flex items-center gap-2 font-body text-body-sm text-on-surface">
              <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
              Remember this device
            </label>
          ) : null}

          {error ? <p className="font-body text-body-sm text-danger">{error}</p> : null}

          <button
            type="submit"
            disabled={busy}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-adpinz-yellow font-button text-button-md text-on-adpinz-yellow shadow-sm transition-colors hover:bg-adpinz-yellow-hover"
          >
            <span>{busy ? "Please wait..." : sent ? "Verify OTP" : "Continue"}</span>
            <span className="material-symbols-outlined text-[18px]">{sent ? "arrow_forward" : "send"}</span>
          </button>
        </form>

        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-border" />
          <span className="px-3 font-caption text-caption uppercase text-on-surface">or</span>
          <div className="flex-grow border-t border-border" />
        </div>

        <button
          type="button"
          id="google-login-btn"
          disabled={busy}
          onClick={() => void continueWithGoogle()}
          className="flex h-11 w-full items-center justify-center gap-2.5 rounded-lg border border-border bg-surface/95 font-button text-label-md text-on-surface shadow-sm transition-colors hover:bg-surface"
        >
          <span className="material-symbols-outlined text-[18px] text-info">g_mobiledata</span>
          <span>Continue with Google</span>
        </button>

        <div className="border-t border-border pt-4 text-center">
          <p className="text-balance font-body text-caption text-on-surface">
            Mobile number is only requested when you perform a sensitive business action—never required to sign in.
          </p>
          <p className="mt-2 font-caption text-caption text-on-surface-muted">
            This site is protected by reCAPTCHA. Google
            {" "}
            <a className="underline" href="https://policies.google.com/privacy">Privacy Policy</a>
            {" "}and{" "}
            <a className="underline" href="https://policies.google.com/terms">Terms of Service</a>
            {" "}apply.
          </p>
        </div>
      </div>
    </AuthShell>
  );
}
