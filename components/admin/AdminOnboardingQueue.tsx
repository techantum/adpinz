"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cardClass } from "@/components/portal/buttons";

type Queue = {
  applications: number;
  pendingReview: number;
  corrections: number;
  resubmitted: number;
  approved: number;
  rejected: number;
};

export function AdminOnboardingQueue() {
  const [queue, setQueue] = useState<Queue | null>(null);

  useEffect(() => {
    let cancelled = false;
    void fetch("/api/admin/portal")
      .then((response) => (response.ok ? response.json() : null))
      .then((payload) => {
        if (!cancelled && payload?.stats?.onboardingQueue) setQueue(payload.stats.onboardingQueue);
      })
      .catch(() => null);
    return () => {
      cancelled = true;
    };
  }, []);

  if (!queue) return null;

  const items = [
    ["Applications", queue.applications],
    ["Pending Review", queue.pendingReview],
    ["Corrections", queue.corrections],
    ["Resubmitted", queue.resubmitted],
    ["Approved", queue.approved],
    ["Rejected", queue.rejected],
  ] as const;

  return (
    <section className="px-page-margin pt-page-margin">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="font-title text-title-md">Partner onboarding queue</h2>
        <Link href="/admin/providers" className="font-label text-label-sm text-info">Review applications</Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
        {items.map(([label, value]) => (
          <article key={label} className={`${cardClass} p-4`}>
            <p className="font-label text-label-sm text-on-surface-muted">{label}</p>
            <p className="mt-1 font-display text-headline-md tabular-nums">{value}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
