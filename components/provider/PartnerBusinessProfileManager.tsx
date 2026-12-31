"use client";

import { useEffect, useState } from "react";
import { MobileGate } from "@/components/auth/MobileGate";
import { btnPrimary, btnSecondary, cardClass, fieldClass } from "@/components/portal/buttons";

type DocumentRow = {
  id: string;
  documentCode: string;
  documentName: string;
  fileName: string;
  status: string;
  expiryDate: string | null;
};

type ProfileBundle = {
  provider: { companyName?: string; description?: string; brandName?: string; contactName?: string };
  data: {
    business?: { registeredName?: string; panNumber?: string; gstNumber?: string; authorizedRepresentative?: string };
    address?: { registeredAddress?: string };
    bank?: { accountHolderName?: string; bankName?: string; accountNumber?: string; ifscCode?: string };
  };
  documents: DocumentRow[];
  requests: Array<{ id: string; requestType: string; status: string }>;
  catalog: Array<{ subcategories?: Array<{ id: string; name: string }> }>;
};

export function PartnerBusinessProfileManager() {
  const [data, setData] = useState<ProfileBundle | null>(null);
  const [description, setDescription] = useState("");
  const [brandName, setBrandName] = useState("");
  const [contactName, setContactName] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [legalName, setLegalName] = useState("");
  const [panNumber, setPanNumber] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [authorizedRepresentative, setAuthorizedRepresentative] = useState("");
  const [registeredAddress, setRegisteredAddress] = useState("");
  const [accountHolderName, setAccountHolderName] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [ifscCode, setIfscCode] = useState("");
  const [gateOpen, setGateOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<"sensitive" | "services" | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function applyBundle(payload: ProfileBundle) {
    setData(payload);
    setDescription(payload.provider.description || "");
    setBrandName(payload.provider.brandName || "");
    setContactName(payload.provider.contactName || "");
    setLegalName(payload.data.business?.registeredName || payload.provider.companyName || "");
    setPanNumber(payload.data.business?.panNumber || "");
    setGstNumber(payload.data.business?.gstNumber || "");
    setAuthorizedRepresentative(payload.data.business?.authorizedRepresentative || "");
    setRegisteredAddress(payload.data.address?.registeredAddress || "");
    setAccountHolderName(payload.data.bank?.accountHolderName || "");
    setBankName(payload.data.bank?.bankName || "");
    setAccountNumber(payload.data.bank?.accountNumber || "");
    setIfscCode(payload.data.bank?.ifscCode || "");
  }

  async function load() {
    const response = await fetch("/api/provider/business-profile");
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to load business profile.");
      return;
    }
    applyBundle(payload);
  }

  useEffect(() => {
    let cancelled = false;
    void fetch("/api/provider/business-profile")
      .then(async (response) => {
        const payload = await response.json();
        if (cancelled) return;
        if (!response.ok) {
          setError(payload.error || "Unable to load business profile.");
          return;
        }
        applyBundle(payload);
      })
      .catch(() => {
        if (!cancelled) setError("Unable to load business profile.");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function saveOrdinary() {
    setError("");
    const response = await fetch("/api/provider/business-profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "ordinary", description, brandName, contactName }),
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to save profile.");
      return;
    }
    setNotice("Public business profile updated.");
  }

  async function submitSensitive() {
    setError("");
    const response = await fetch("/api/provider/business-profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "sensitive",
        payload: {
          registeredName: legalName,
          panNumber,
          gstNumber,
          authorizedRepresentative,
          registeredAddress,
          accountHolderName,
          bankName,
          accountNumber,
          ifscCode,
        },
      }),
    });
    const payload = await response.json();
    if (payload.code === "STEP_UP_REQUIRED") {
      setPendingAction("sensitive");
      setGateOpen(true);
      return;
    }
    if (!response.ok) {
      setError(payload.error || "Unable to submit sensitive change request.");
      return;
    }
    setNotice("Sensitive change request submitted. Current approved details stay in effect until Adpinz reviews it.");
    await load();
  }

  async function requestServices() {
    setError("");
    const names = (data?.catalog || [])
      .flatMap((category) => category.subcategories || [])
      .filter((sub) => selected.includes(sub.id))
      .map((sub) => sub.name);
    const response = await fetch("/api/provider/business-profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "additional-services", subcategoryIds: selected, subcategoryNames: names }),
    });
    const payload = await response.json();
    if (payload.code === "STEP_UP_REQUIRED") {
      setPendingAction("services");
      setGateOpen(true);
      return;
    }
    if (!response.ok) {
      setError(payload.error || "Unable to submit additional services request.");
      return;
    }
    setNotice("Additional services request submitted for Adpinz review.");
    await load();
  }

  async function renewDocument(code: string, file: File) {
    setError("");
    const body = new FormData();
    body.set("file", file);
    body.set("documentCode", code);
    const response = await fetch("/api/onboarding/partner/documents", { method: "POST", body });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to upload replacement document.");
      return;
    }
    setNotice("Replacement document uploaded for Adpinz review.");
    await load();
  }

  if (!data && !error) {
    return <p className="p-page-margin font-body text-body-sm text-on-surface-muted">Loading business profile…</p>;
  }

  return (
    <section className="space-y-4 p-page-margin">
      {error ? <p className="font-body text-body-sm text-danger">{error}</p> : null}
      {notice ? <p className="font-body text-body-sm text-success">{notice}</p> : null}

      <div className={`${cardClass} space-y-3 p-4`}>
        <h2 className="font-title text-title-md">Public profile</h2>
        <p className="font-body text-body-sm text-on-surface-muted">These fields can be updated without a new verification cycle.</p>
        <label className="block space-y-1"><span className="font-label text-label-sm">Brand name</span><input className={fieldClass} value={brandName} onChange={(e) => setBrandName(e.target.value)} /></label>
        <label className="block space-y-1"><span className="font-label text-label-sm">Public contact name</span><input className={fieldClass} value={contactName} onChange={(e) => setContactName(e.target.value)} /></label>
        <label className="block space-y-1"><span className="font-label text-label-sm">Public description</span><textarea className={`${fieldClass} h-24 py-2`} value={description} onChange={(e) => setDescription(e.target.value)} /></label>
        <button type="button" className={btnPrimary} onClick={() => void saveOrdinary()}>Save profile</button>
      </div>

      <div className={`${cardClass} space-y-3 p-4`}>
        <h2 className="font-title text-title-md">Sensitive business details</h2>
        <p className="font-body text-body-sm text-on-surface-muted">Legal name, tax, address, representative, and bank changes stay pending until Adpinz verifies them. Mobile OTP is required.</p>
        <div className="grid gap-3 md:grid-cols-2">
          <label className="space-y-1"><span className="font-label text-label-sm">Legal name</span><input className={fieldClass} value={legalName} onChange={(e) => setLegalName(e.target.value)} /></label>
          <label className="space-y-1"><span className="font-label text-label-sm">PAN</span><input className={fieldClass} value={panNumber} onChange={(e) => setPanNumber(e.target.value.toUpperCase())} /></label>
          <label className="space-y-1"><span className="font-label text-label-sm">GSTIN</span><input className={fieldClass} value={gstNumber} onChange={(e) => setGstNumber(e.target.value.toUpperCase())} /></label>
          <label className="space-y-1"><span className="font-label text-label-sm">Authorized representative</span><input className={fieldClass} value={authorizedRepresentative} onChange={(e) => setAuthorizedRepresentative(e.target.value)} /></label>
          <label className="space-y-1 md:col-span-2"><span className="font-label text-label-sm">Registered address</span><input className={fieldClass} value={registeredAddress} onChange={(e) => setRegisteredAddress(e.target.value)} /></label>
          <label className="space-y-1"><span className="font-label text-label-sm">Account holder</span><input className={fieldClass} value={accountHolderName} onChange={(e) => setAccountHolderName(e.target.value)} /></label>
          <label className="space-y-1"><span className="font-label text-label-sm">Bank name</span><input className={fieldClass} value={bankName} onChange={(e) => setBankName(e.target.value)} /></label>
          <label className="space-y-1"><span className="font-label text-label-sm">Account number</span><input className={fieldClass} value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} /></label>
          <label className="space-y-1"><span className="font-label text-label-sm">IFSC</span><input className={fieldClass} value={ifscCode} onChange={(e) => setIfscCode(e.target.value.toUpperCase())} /></label>
        </div>
        <button type="button" className={btnSecondary} onClick={() => void submitSensitive()}>Request sensitive change</button>
      </div>

      <div className={`${cardClass} space-y-3 p-4`}>
        <h2 className="font-title text-title-md">Request additional services</h2>
        <p className="font-body text-body-sm text-on-surface-muted">Existing approved services stay active while Adpinz reviews the expansion request.</p>
        <div className="flex flex-wrap gap-2">
          {(data?.catalog || []).flatMap((category) => category.subcategories || []).map((sub) => {
            const active = selected.includes(sub.id);
            return (
              <button key={sub.id} type="button" className={`rounded-full border px-3 py-1 font-label text-label-sm ${active ? "border-adpinz-yellow bg-adpinz-yellow-soft" : "border-border"}`} onClick={() => setSelected((current) => current.includes(sub.id) ? current.filter((id) => id !== sub.id) : [...current, sub.id])}>
                {sub.name}
              </button>
            );
          })}
        </div>
        <button type="button" className={btnSecondary} onClick={() => void requestServices()}>Submit additional services request</button>
      </div>

      <div className={`${cardClass} space-y-3 p-4`}>
        <h2 className="font-title text-title-md">Document renewals</h2>
        {(data?.documents || []).length === 0 ? (
          <p className="font-body text-body-sm text-on-surface-muted">No current verification documents are on file.</p>
        ) : (
          (data?.documents || []).map((doc) => (
            <article key={doc.id} className="space-y-2 rounded-md border border-border p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-label text-label-md">{doc.documentName}</p>
                <span className="font-label text-label-sm text-on-surface-muted">{doc.status}</span>
              </div>
              <p className="font-caption text-caption text-on-surface-muted tabular-nums">{doc.fileName}{doc.expiryDate ? ` · Expires ${doc.expiryDate.slice(0, 10)}` : ""}</p>
              <input className={fieldClass} type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void renewDocument(doc.documentCode, file);
              }} />
            </article>
          ))
        )}
      </div>

      {(data?.requests || []).length ? (
        <div className={`${cardClass} space-y-2 p-4`}>
          <h2 className="font-title text-title-md">Open requests</h2>
          {data?.requests.map((item) => (
            <p key={item.id} className="font-body text-body-sm">{item.requestType} · {item.status}</p>
          ))}
        </div>
      ) : null}

      <MobileGate
        open={gateOpen}
        onClose={() => {
          setGateOpen(false);
          setPendingAction(null);
        }}
        onVerified={() => {
          setGateOpen(false);
          const action = pendingAction;
          setPendingAction(null);
          if (action === "sensitive") void submitSensitive();
          if (action === "services") void requestServices();
        }}
      />
    </section>
  );
}
