"use client";

import { FormEvent, useState } from "react";
import { MobileGate } from "@/components/auth/MobileGate";

export function AccountSecurityForm({
  email,
  phone,
  phoneVerified,
}: {
  email: string;
  phone: string | null;
  phoneVerified: boolean;
}) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pendingEmail, setPendingEmail] = useState("");
  const [emailOtp, setEmailOtp] = useState("");
  const [gateOpen, setGateOpen] = useState(false);
  const [changingMobile, setChangingMobile] = useState(false);
  const [newPhone, setNewPhone] = useState("");
  const [mobileOtp, setMobileOtp] = useState("");
  const [mobileSent, setMobileSent] = useState(false);

  async function requestEmail(event: FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/account/email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: pendingEmail }),
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error);
      return;
    }
    setMessage(`Code sent to ${payload.maskedEmail}`);
  }

  async function confirmEmail() {
    const response = await fetch("/api/account/email", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ otp: emailOtp }),
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error);
      return;
    }
    setMessage("Login email updated. Please sign in again.");
    window.location.href = "/login";
  }

  async function startMobileChange() {
    const status = await fetch("/api/account/mobile").then((response) => response.json());
    if (!status.canChange) {
      setChangingMobile(true);
      setGateOpen(true);
      return;
    }
    setChangingMobile(true);
  }

  async function sendNewMobileOtp() {
    const response = await fetch("/api/mobile/otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ countryCode: "+91", phone: newPhone, purpose: "MOBILE_CHANGE" }),
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error);
      return;
    }
    setMobileSent(true);
    setMessage(`Code sent to ${payload.maskedPhone}`);
  }

  async function confirmMobile() {
    const response = await fetch("/api/mobile/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ countryCode: "+91", phone: newPhone, otp: mobileOtp, purpose: "MOBILE_CHANGE" }),
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error);
      return;
    }
    setMessage("Mobile Verified ✓");
    setChangingMobile(false);
  }

  return (
    <div className="space-y-6">
      <section className="space-y-3 rounded-xl border border-border bg-surface/90 p-5">
        <h2 className="font-headline text-headline-md text-on-surface">Login email</h2>
        <p className="font-body text-body-sm text-on-surface-muted">{email}</p>
        <form onSubmit={requestEmail} className="flex flex-wrap gap-2">
          <input
            type="email"
            value={pendingEmail}
            onChange={(event) => setPendingEmail(event.target.value)}
            placeholder="New email address"
            className="h-11 min-w-[240px] flex-1 rounded-lg border border-border bg-surface px-3 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"
          />
          <button className="h-11 rounded-lg bg-adpinz-yellow px-4 font-button text-button-md text-on-adpinz-yellow hover:bg-adpinz-yellow-hover">
            Send OTP to New Email
          </button>
        </form>
        {message.includes("Code sent to") && pendingEmail ? (
          <div className="flex gap-2">
            <input
              value={emailOtp}
              onChange={(event) => setEmailOtp(event.target.value)}
              className="h-11 rounded-lg border border-border bg-surface px-3 font-body text-body-md tracking-widest tabular-nums focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"
            />
            <button type="button" onClick={confirmEmail} className="h-11 rounded-lg border border-border px-4 font-button text-on-surface">
              Verify New Email
            </button>
          </div>
        ) : null}
      </section>

      <section className="space-y-3 rounded-xl border border-border bg-surface/90 p-5">
        <h2 className="font-headline text-headline-md text-on-surface">Mobile number</h2>
        <p className="font-body text-body-sm text-on-surface">
          {phoneVerified ? `Mobile Verified ✓ ${phone}` : "Mobile number is not verified yet."}
        </p>
        {!changingMobile ? (
          <button type="button" onClick={startMobileChange} className="h-11 rounded-lg border border-border px-4 font-button text-on-surface hover:bg-surface-subtle">
            {phoneVerified ? "Change Mobile Number" : "Verify Mobile Number"}
          </button>
        ) : (
          <div className="space-y-2">
            <input
              value={newPhone}
              onChange={(event) => setNewPhone(event.target.value)}
              placeholder="New mobile number"
              className="h-11 w-full rounded-lg border border-border bg-surface px-3 font-body text-body-md focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"
            />
            {!mobileSent ? (
              <button type="button" onClick={sendNewMobileOtp} className="h-11 rounded-lg bg-adpinz-yellow px-4 font-button text-on-adpinz-yellow hover:bg-adpinz-yellow-hover">
                Send OTP
              </button>
            ) : (
              <div className="flex gap-2">
                <input
                  value={mobileOtp}
                  onChange={(event) => setMobileOtp(event.target.value)}
                  className="h-11 rounded-lg border border-border bg-surface px-3 font-body text-body-md tracking-widest tabular-nums focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"
                />
                <button type="button" onClick={confirmMobile} className="h-11 rounded-lg bg-adpinz-yellow px-4 font-button text-on-adpinz-yellow hover:bg-adpinz-yellow-hover">
                  Verify OTP
                </button>
              </div>
            )}
          </div>
        )}
      </section>
      {message ? <p className="font-body text-body-sm text-success">{message}</p> : null}
      {error ? <p className="font-body text-body-sm text-danger">{error}</p> : null}
      <MobileGate
        open={gateOpen}
        onClose={() => setGateOpen(false)}
        onVerified={() => {
          setGateOpen(false);
          setChangingMobile(true);
        }}
      />
    </div>
  );
}
