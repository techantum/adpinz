"use client";

import { FormEvent, useEffect, useState } from "react";
import { btnPrimary, btnTable, cardClass, fieldClass, tableHeadClass } from "@/components/portal/buttons";

type Requirement = {
  id: string;
  name: string;
  code: string;
  description: string;
  isMandatory: boolean;
  gstRequiredOnly: boolean;
  isActive: boolean;
  displayOrder: number;
};

export function DocumentRequirementsMaster() {
  const [rows, setRows] = useState<Requirement[]>([]);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [code, setCode] = useState("");

  async function load() {
    const response = await fetch("/api/admin/partner-documents");
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to load document requirements.");
      return;
    }
    setRows(payload.requirements || []);
  }

  useEffect(() => {
    let cancelled = false;
    void fetch("/api/admin/partner-documents")
      .then(async (response) => {
        const payload = await response.json();
        if (cancelled) return;
        if (!response.ok) {
          setError(payload.error || "Unable to load document requirements.");
          return;
        }
        setRows(payload.requirements || []);
      })
      .catch(() => {
        if (!cancelled) setError("Unable to load document requirements.");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function create(event: FormEvent) {
    event.preventDefault();
    const response = await fetch("/api/admin/partner-documents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, code, isMandatory: true }),
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to save requirement.");
      return;
    }
    setName("");
    setCode("");
    await load();
  }

  async function toggle(row: Requirement) {
    await fetch("/api/admin/partner-documents", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: row.id, isActive: !row.isActive }),
    });
    await load();
  }

  return (
    <div className="space-y-4">
      {error ? <p className="font-body text-body-sm text-danger">{error}</p> : null}
      <form onSubmit={(event) => void create(event)} className={`${cardClass} flex flex-wrap items-end gap-3 p-4`}>
        <label className="space-y-1"><span className="font-label text-label-sm">Document name</span><input className={fieldClass} value={name} onChange={(e) => setName(e.target.value)} required /></label>
        <label className="space-y-1"><span className="font-label text-label-sm">Code</span><input className={fieldClass} value={code} onChange={(e) => setCode(e.target.value)} required /></label>
        <button type="submit" className={btnPrimary}>Add requirement</button>
      </form>
      <section className={`${cardClass} overflow-x-auto`}>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-surface-subtle border-b border-border">
              {["Name", "Code", "Mandatory", "GST only", "Status", "Actions"].map((heading) => (
                <th key={heading} className={tableHeadClass}>{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3">{row.name}</td>
                <td className="px-4 py-3 tabular-nums">{row.code}</td>
                <td className="px-4 py-3">{row.isMandatory ? "Yes" : "No"}</td>
                <td className="px-4 py-3">{row.gstRequiredOnly ? "Yes" : "No"}</td>
                <td className="px-4 py-3">{row.isActive ? "Active" : "Inactive"}</td>
                <td className="px-4 py-3"><button type="button" className={btnTable} onClick={() => void toggle(row)}>{row.isActive ? "Deactivate" : "Activate"}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
