"use client";

import { useEffect, useState } from "react";

export function MobileGate({
  open,
  onClose,
  onVerified,
  title = "Verify Your Mobile Number",
}: {
  open: boolean;
  onClose: () => void;
  onVerified: () => void;
  title?: string;
}) {
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [sent, setSent] = useState(false);
  const [masked, setMasked] = useState("");
  const [hint, setHint] = useState("");
  const [error, setError] = useState("");
  const [verifiedPhone, setVerifiedPhone] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (!open) return;
    fetch("/api/step-up/status")
      .then((response) => response.json())
      .then((payload) => {
        setVerifiedPhone(Boolean(payload.phoneVerified));
        if (payload.phone) setPhone(payload.phone);
        if (payload.countryCode) setCountryCode(payload.countryCode);
        if (payload.stepUpValid) onVerified();
      });
  }, [open, onVerified]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  if (!open) return null;

  async function sendOtp() {
    setError("");
    const purpose = verifiedPhone ? "STEP_UP" : "MOBILE_VERIFY";
    const response = await fetch("/api/mobile/otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ countryCode, phone, purpose }),
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to send the mobile OTP.");
      return;
    }
    setSent(true);
    setMasked(payload.maskedPhone);
    setCooldown(payload.cooldownSeconds || 30);
    if (payload.devOtp) setHint(`Development code: ${payload.devOtp}`);
  }

  async function verify() {
    setError("");
    const purpose = verifiedPhone ? "STEP_UP" : "MOBILE_VERIFY";
    const response = await fetch("/api/mobile/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ countryCode, phone, otp, purpose }),
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "The verification code is incorrect. Please try again.");
      return;
    }
    onVerified();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-sidebar-bg/70 p-4">
      <div className="w-full max-w-[460px] space-y-5 rounded-xl border border-border bg-surface p-6 shadow-lg">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-adpinz-yellow-soft text-on-adpinz-yellow">
              <span className="material-symbols-outlined text-[22px]">smartphone</span>
            </span>
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">{title}</h2>
              <p className="font-caption text-caption text-on-surface-muted">Required for this sensitive business action</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="text-on-surface-muted hover:text-on-surface">
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        {!verifiedPhone ? (
          <div className="flex gap-2">
            <input value={countryCode} onChange={(event) => setCountryCode(event.target.value)} className="h-11 w-20 rounded-lg border border-border px-3" />
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="98765 43210"
              className="h-11 flex-1 rounded-lg border border-border px-3"
            />
          </div>
        ) : (
          <p className="font-body text-body-sm">We'll send a code to your verified mobile number.</p>
        )}

        {!sent ? (
          <button type="button" onClick={sendOtp} className="h-11 w-full rounded-lg bg-adpinz-yellow font-button text-on-adpinz-yellow">
            Send OTP
          </button>
        ) : (
          <div className="space-y-3">
            <p className="font-caption text-caption">Code sent to {masked}</p>
            <input
              value={otp}
              onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))}
              maxLength={6}
              className="h-11 w-full rounded-lg border border-border px-3 text-center tracking-widest"
            />
            {hint ? <p className="font-caption text-caption text-on-surface-muted">{hint}</p> : null}
            <button type="button" disabled={cooldown > 0} onClick={sendOtp} className="font-label text-caption text-info">
              {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend OTP"}
            </button>
            {!verifiedPhone ? (
              <button type="button" onClick={() => setSent(false)} className="ml-3 font-label text-caption text-info">
                Change Mobile Number
              </button>
            ) : null}
            <button type="button" onClick={verify} className="h-11 w-full rounded-lg bg-adpinz-yellow font-button text-on-adpinz-yellow">
              Verify
            </button>
          </div>
        )}
        {error ? <p className="font-body text-body-sm text-danger">{error}</p> : null}
      </div>
    </div>
  );
}
