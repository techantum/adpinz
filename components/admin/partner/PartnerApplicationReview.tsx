"use client";

import { useEffect, useState } from "react";
import { AdminChrome, statusChip } from "@/components/portal/AdminChrome";
import { SecondaryNav } from "@/components/portal/SecondaryNav";
import { btnPrimary, btnSecondary, btnTable, cardClass, fieldClass } from "@/components/portal/buttons";
import { onboardingStatusLabel } from "@/lib/partner-onboarding-labels";

const TABS = ["Overview", "Business", "Contact", "Address", "Services", "Documents", "Bank", "Agreements", "History"] as const;

export function PartnerApplicationReview({ partnerId }: { partnerId: string }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Overview");
  const [data, setData] = useState<{
    partner: { applicationId?: string; companyName: string; onboardingStatus: string };
    user: { emailVerified: boolean; phoneVerified: boolean };
    data: {
      contact?: Record<string, string>;
      business?: Record<string, string>;
      address?: Record<string, string>;
      services?: { subcategoryNames?: string[]; businessNature?: string; inventoryOwnership?: string };
      bank?: Record<string, string>;
      agreements?: Record<string, boolean | string>;
    };
    evaluation: { canApprove: boolean; checklist: Array<{ label: string; done: boolean }>; approvalBlockers?: string[] };
    documents: Array<{ id: string; documentName: string; status: string; fileName: string }>;
    history: Array<{ id: string; action: string; detail: string; createdAt: string }>;
    changeRequests: Array<{ id: string; requestType: string; status: string }>;
  } | null>(null);
  const [error, setError] = useState("");
  const [reason, setReason] = useState("");
  const [comments, setComments] = useState("");

  async function load() {
    const response = await fetch(`/api/admin/partners/${partnerId}/review`);
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to load application.");
      return;
    }
    setData(payload);
  }

  useEffect(() => {
    let cancelled = false;
    void fetch(`/api/admin/partners/${partnerId}/review`)
      .then(async (response) => {
        const payload = await response.json();
        if (cancelled) return;
        if (!response.ok) {
          setError(payload.error || "Unable to load application.");
          return;
        }
        setData(payload);
      })
      .catch(() => {
        if (!cancelled) setError("Unable to load application.");
      });
    return () => {
      cancelled = true;
    };
  }, [partnerId]);

  async function act(body: Record<string, unknown>) {
    setError("");
    const response = await fetch(`/api/admin/partners/${partnerId}/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to complete review action.");
      return;
    }
    setReason("");
    await load();
  }

  if (!data) {
    return (
      <AdminChrome title="Partner Application Review">
        <p className="font-body text-body-sm text-on-surface-muted">{error || "Loading application…"}</p>
      </AdminChrome>
    );
  }

  return (
    <AdminChrome
      title="Partner Application Review"
      secondaryNav={<SecondaryNav title="Review" items={TABS.map((item) => ({ id: item, label: item }))} active={tab} onChange={(id) => setTab(id as (typeof TABS)[number])} />}
    >
      {error ? <p className="font-body text-body-sm text-danger">{error}</p> : null}
      <section className={`${cardClass} grid gap-3 p-4 md:grid-cols-4`}>
        <div><p className="font-label text-label-sm text-on-surface-muted">Application</p><p className="font-label text-label-md tabular-nums">{data.partner.applicationId || "—"}</p></div>
        <div><p className="font-label text-label-sm text-on-surface-muted">Business</p><p className="font-label text-label-md">{data.partner.companyName}</p></div>
        <div><p className="font-label text-label-sm text-on-surface-muted">Onboarding</p><p><span className={statusChip(data.partner.onboardingStatus)}>{onboardingStatusLabel(data.partner.onboardingStatus)}</span></p></div>
        <div><p className="font-label text-label-sm text-on-surface-muted">Approval ready</p><p className="font-label text-label-md">{data.evaluation.canApprove ? "Yes" : "No"}</p></div>
      </section>

      {tab === "Overview" ? (
        <section className={`${cardClass} space-y-3 p-4`}>
          <p className="font-body text-body-sm">Email verified: {data.user.emailVerified ? "Yes" : "No"} · Mobile verified: {data.user.phoneVerified ? "Yes" : "No"}</p>
          <ul className="space-y-1">
            {data.evaluation.checklist.map((item) => (
              <li key={item.label} className="font-body text-body-sm">{item.done ? "Done" : "Pending"} · {item.label}</li>
            ))}
          </ul>
          {data.evaluation.approvalBlockers?.length ? (
            <ul className="list-disc pl-5 font-body text-body-sm text-danger">
              {data.evaluation.approvalBlockers.map((item: string) => <li key={item}>{item}</li>)}
            </ul>
          ) : null}
        </section>
      ) : null}

      {tab === "Business" ? (
        <section className={`${cardClass} grid gap-3 p-4 md:grid-cols-2`}>
          {Object.entries({
            "Registered name": data.data.business?.registeredName,
            "Brand name": data.data.business?.brandName,
            "Business type": data.data.business?.businessType,
            PAN: data.data.business?.panNumber,
            GSTIN: data.data.business?.gstNumber,
            Address: data.data.address?.registeredAddress,
            City: data.data.address?.city,
            Services: (data.data.services?.subcategoryNames || []).join(", "),
          }).map(([label, value]) => (
            <div key={label}><p className="font-label text-label-sm text-on-surface-muted">{label}</p><p className="font-label text-label-md">{String(value || "—")}</p></div>
          ))}
        </section>
      ) : null}

      {tab === "Contact" ? (
        <section className={`${cardClass} grid gap-3 p-4 md:grid-cols-2`}>
          {Object.entries({
            "Contact person": data.data.contact?.contactName,
            Designation: data.data.contact?.designation,
            "Alternate phone": data.data.contact?.alternatePhone,
            "Email verified": data.user.emailVerified ? "Yes" : "No",
            "Mobile verified": data.user.phoneVerified ? "Yes" : "No",
          }).map(([label, value]) => (
            <div key={label}><p className="font-label text-label-sm text-on-surface-muted">{label}</p><p className="font-label text-label-md">{String(value || "—")}</p></div>
          ))}
        </section>
      ) : null}

      {tab === "Address" ? (
        <section className={`${cardClass} grid gap-3 p-4 md:grid-cols-2`}>
          {Object.entries({
            "Registered address": data.data.address?.registeredAddress,
            State: data.data.address?.state,
            City: data.data.address?.city,
            Area: data.data.address?.area,
            PIN: data.data.address?.pinCode,
          }).map(([label, value]) => (
            <div key={label}><p className="font-label text-label-sm text-on-surface-muted">{label}</p><p className="font-label text-label-md">{String(value || "—")}</p></div>
          ))}
        </section>
      ) : null}

      {tab === "Services" ? (
        <section className={`${cardClass} space-y-3 p-4`}>
          <p className="font-body text-body-sm">{(data.data.services?.subcategoryNames || []).join(", ") || "No services selected."}</p>
          <p className="font-body text-body-sm text-on-surface-muted">Nature: {data.data.services?.businessNature || "—"} · Ownership: {data.data.services?.inventoryOwnership || "—"}</p>
        </section>
      ) : null}

      {tab === "Documents" ? (
        <section className="space-y-3">
          {data.documents.map((doc) => (
            <article key={doc.id} className={`${cardClass} space-y-2 p-4`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-label text-label-md">{doc.documentName}</p>
                <span className={statusChip(doc.status)}>{doc.status}</span>
              </div>
              <a className="font-label text-label-sm text-info" href={`/api/onboarding/partner/documents/${doc.id}`} target="_blank" rel="noreferrer">Preview {doc.fileName}</a>
              <div className="flex flex-wrap gap-2">
                <button type="button" className={btnTable} onClick={() => void act({ action: "document", documentId: doc.id, status: "VERIFIED" })}>Mark Verified</button>
                <button type="button" className={btnTable} onClick={() => void act({ action: "document", documentId: doc.id, status: "CORRECTION_REQUIRED", reason: reason || "Please replace this document." })}>Request Correction</button>
                <button type="button" className={btnTable} onClick={() => void act({ action: "document", documentId: doc.id, status: "REJECTED", reason: reason || "Document rejected." })}>Reject</button>
              </div>
            </article>
          ))}
        </section>
      ) : null}

      {tab === "Bank" ? (
        <section className={`${cardClass} grid gap-3 p-4 md:grid-cols-2`}>
          <div><p className="font-label text-label-sm text-on-surface-muted">Account holder</p><p>{data.data.bank?.accountHolderName || "—"}</p></div>
          <div><p className="font-label text-label-sm text-on-surface-muted">Bank</p><p>{data.data.bank?.bankName || "—"}</p></div>
          <div><p className="font-label text-label-sm text-on-surface-muted">Account</p><p className="tabular-nums">{data.data.bank?.accountNumber || "—"}</p></div>
          <div><p className="font-label text-label-sm text-on-surface-muted">IFSC</p><p>{data.data.bank?.ifscCode || "—"}</p></div>
          <button type="button" className={btnSecondary} onClick={() => void act({ action: "verify-section", section: "bank" })}>Mark bank reviewed</button>
        </section>
      ) : null}

      {tab === "Agreements" ? (
        <section className={`${cardClass} space-y-2 p-4`}>
          {Object.entries(data.data.agreements || {}).map(([key, value]) => (
            <p key={key} className="font-body text-body-sm">{key}: {value === true ? "Accepted" : String(value || "Not accepted")}</p>
          ))}
          {!data.data.agreements ? <p className="font-body text-body-sm text-on-surface-muted">No declarations recorded yet.</p> : null}
        </section>
      ) : null}

      {tab === "History" ? (
        <section className={`${cardClass} divide-y divide-border-subtle`}>
          {data.history.map((event) => (
            <div key={event.id} className="px-4 py-3">
              <p className="font-label text-label-md">{event.action}</p>
              <p className="font-body text-body-sm text-on-surface-muted">{event.detail} · {event.createdAt.slice(0, 19).replace("T", " ")}</p>
            </div>
          ))}
        </section>
      ) : null}

      {data.changeRequests?.length ? (
        <section className={`${cardClass} space-y-3 p-4`}>
          <h2 className="font-title text-title-md">Change requests</h2>
          {data.changeRequests.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3">
              <p className="font-body text-body-sm">{item.requestType} · {item.status}</p>
              {item.status === "PENDING" ? (
                <div className="flex gap-2">
                  <button type="button" className={btnTable} onClick={() => void act({ action: "change-request", requestId: item.id, status: "APPROVED" })}>Approve</button>
                  <button type="button" className={btnTable} onClick={() => void act({ action: "change-request", requestId: item.id, status: "REJECTED" })}>Reject</button>
                </div>
              ) : null}
            </div>
          ))}
        </section>
      ) : null}

      <section className={`${cardClass} space-y-3 p-4`}>
        <label className="block space-y-1"><span className="font-label text-label-sm">Reason / comments</span><textarea className={`${fieldClass} h-20 py-2`} value={reason} onChange={(e) => setReason(e.target.value)} /></label>
        <label className="block space-y-1"><span className="font-label text-label-sm">Approval comments</span><input className={fieldClass} value={comments} onChange={(e) => setComments(e.target.value)} /></label>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={btnSecondary} onClick={() => void act({ action: "corrections", sections: ["documents", "business"], reason })}>Request Corrections</button>
          <button type="button" className={btnPrimary} disabled={!data.evaluation.canApprove} onClick={() => void act({ action: "approve", comments })}>Approve Partner</button>
          <button type="button" className={btnSecondary} onClick={() => void act({ action: "reject", reason, resubmissionAllowed: true })}>Reject</button>
        </div>
      </section>
    </AdminChrome>
  );
}
