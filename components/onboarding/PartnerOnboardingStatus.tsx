"use client";

import { useEffect, useState } from "react";
import { PartnerOnboardingShell } from "@/components/onboarding/PartnerOnboardingShell";
import { btnPrimary, btnSecondary, cardClass } from "@/components/portal/buttons";
import { onboardingStatusLabel } from "@/lib/partner-onboarding-labels";

type Bundle = {
  provider: {
    companyName: string;
    applicationId: string | null;
    onboardingStatus: string;
    accountStatus: string;
    submittedAt: string | Date | null;
    rejectionReason: string;
    resubmissionAllowed: boolean;
  };
  evaluation: { percent: number; checklist: { label: string; done: boolean }[] };
};

export function PartnerOnboardingStatus() {
  const [data, setData] = useState<Bundle | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    void fetch("/api/onboarding/partner")
      .then(async (response) => {
        const payload = await response.json();
        if (cancelled) return;
        if (!response.ok) throw new Error(payload.error || "Unable to load application status.");
        setData(payload);
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const status = data?.provider.onboardingStatus || "";
  const suspended = data?.provider.accountStatus === "SUSPENDED" || status === "SUSPENDED";
  const rejected = status === "REJECTED";

  return (
    <PartnerOnboardingShell title="Partner application status">
      <section className={`${cardClass} mx-auto max-w-[760px] space-y-5 p-6`}>
        <p className="font-label text-label-sm text-on-surface-muted">Become an Authorized Adpinz Partner</p>
        <h1 className="font-headline text-headline-lg">
          {suspended ? "Partner account restricted" : rejected ? "Application rejected" : "Application under review"}
        </h1>
        {error ? <p className="font-body text-body-sm text-danger">{error}</p> : null}
        {!data && !error ? <p className="font-body text-body-sm text-on-surface-muted">Loading application status…</p> : null}
        {data ? (
          <>
            <p className="font-body text-body-md text-on-surface-muted">
              {suspended
                ? "This Partner account is suspended or inactive. Operational tools remain unavailable until Adpinz reactivates the account."
                : rejected
                  ? data.provider.rejectionReason || "Adpinz could not approve this application."
                  : "Adpinz is verifying your business information and documents. Dashboard, listings, bookings, and Agent tools stay locked until approval."}
            </p>
            <dl className="grid gap-3 sm:grid-cols-2">
              <div>
                <dt className="font-label text-label-sm text-on-surface-muted">Application ID</dt>
                <dd className="font-label text-label-md tabular-nums">{data.provider.applicationId || "—"}</dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-on-surface-muted">Status</dt>
                <dd className="font-label text-label-md">{onboardingStatusLabel(status)}</dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-on-surface-muted">Business</dt>
                <dd className="font-label text-label-md">{data.provider.companyName}</dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-on-surface-muted">Completion</dt>
                <dd className="font-label text-label-md tabular-nums">{data.evaluation.percent}%</dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-2">
              {rejected && data.provider.resubmissionAllowed ? (
                <a href="/onboarding?mode=corrections" className={btnPrimary}>Update and resubmit</a>
              ) : null}
              {status === "CHANGES_REQUIRED" ? (
                <a href="/onboarding?mode=corrections" className={btnPrimary}>Review requested changes</a>
              ) : null}
              <a href="/contact" className={btnSecondary}>Contact support</a>
            </div>
          </>
        ) : null}
      </section>
    </PartnerOnboardingShell>
  );
}
