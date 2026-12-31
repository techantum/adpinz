"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AdminChrome, statusChip } from "@/components/portal/AdminChrome";
import { SecondaryNav } from "@/components/portal/SecondaryNav";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import {
  btnPrimary,
  btnSecondary,
  btnTable,
  btnTableDanger,
  btnTablePrimary,
  cardClass,
  fieldClass,
  tableHeadClass,
} from "@/components/portal/buttons";

type AgentPayload = {
  agent: {
    id: string;
    agentCode: string;
    slug: string;
    dashboardUrl: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    city: string;
    status: string;
    createdAt: string;
    lastLogin: string | null;
  };
  partners: Array<{
    id: string;
    partnerId: string;
    partner: string;
    slug: string;
    status: string;
    joined: string;
    bookings: number;
  }>;
  availablePartners: Array<{ id: string; companyName: string; slug: string }>;
  bookings: Array<{
    id: string;
    campaignName: string;
    listingTitle: string;
    partner: string;
    partnerId: string;
    status: string;
    totalAmount: number;
    startDate: string;
    endDate: string;
    invoiceNumber: string | null;
  }>;
  activity: Array<{
    id: string;
    source: "auth" | "audit";
    action: string;
    detail: string;
    createdAt: string;
  }>;
};

type TabKey = "overview" | "partners" | "bookings" | "activity";

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase() || "AG";
}

function formatDate(iso?: string | null) {
  if (!iso) return "—";
  return iso.slice(0, 10);
}

function formatTimestamp(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return { date: iso.slice(0, 10), time: "" };
  return {
    date: d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
    time: d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
  };
}

function formatActionLabel(action: string) {
  const map: Record<string, string> = {
    EMAIL_OTP_LOGIN: "Email OTP Login",
    OTP_LOGIN: "Email OTP Login",
    PASSWORD_LOGIN: "Password Login",
    STEP_UP_VERIFIED: "Mobile Verification",
    PHONE_VERIFIED: "Mobile Verification",
    AGENT_INVITED: "Agent Invited",
    AGENT_ACTIVATED: "Account Activated",
    AGENT_UPDATED: "Agent Profile Updated",
    AGENT_SUSPENDED_GLOBAL: "Suspended Globally",
    AGENT_REACTIVATED_GLOBAL: "Reactivated Globally",
    AGENT_PARTNER_ASSIGNED: "Partner Assigned",
    AGENT_PARTNER_ACTIVE: "Partner Association Restored",
    AGENT_PARTNER_SUSPENDED: "Partner Association Suspended",
    AGENT_PARTNER_REMOVED: "Partner Association Removed",
  };
  if (map[action]) return map[action];
  return action
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatInr(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);
}

export default function AdminAgentDetailPage() {
  const params = useParams<{ id: string }>();
  const [data, setData] = useState<AgentPayload | null>(null);
  const [tab, setTab] = useState<TabKey>("overview");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  // More actions menu & row menus
  const [moreOpen, setMoreOpen] = useState(false);
  const [openRowMenu, setOpenRowMenu] = useState<string | null>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  // Edit Agent modal
  const [editOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editCompany, setEditCompany] = useState("");
  const [editCity, setEditCity] = useState("");

  // Assign Partner modal
  const [assignOpen, setAssignOpen] = useState(false);
  const [assignPartnerId, setAssignPartnerId] = useState("");

  // Tab filters
  const [partnerQuery, setPartnerQuery] = useState("");
  const [partnerStatus, setPartnerStatus] = useState("all");
  const [bookingQuery, setBookingQuery] = useState("");
  const [bookingStatus, setBookingStatus] = useState("all");

  async function load() {
    const response = await fetch(`/api/admin/agents/${params.id}`);
    const payload = await response.json();
    if (response.ok) {
      setData(payload);
    } else {
      setError(payload?.error || "Unable to load agent profile.");
    }
  }

  useEffect(() => {
    void load();
  }, [params.id]);

  useEffect(() => {
    function onDocClick(event: MouseEvent) {
      if (!moreRef.current?.contains(event.target as Node)) setMoreOpen(false);
      if (!(event.target as HTMLElement)?.closest("[data-row-menu]")) setOpenRowMenu(null);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMoreOpen(false);
        setOpenRowMenu(null);
        setEditOpen(false);
        setAssignOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function flash(msg: string) {
    setNotice(msg);
    setError("");
    window.setTimeout(() => setNotice(""), 3500);
  }

  async function setGlobalStatus(status: "ACTIVE" | "SUSPENDED") {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/agents", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: params.id, status }),
      });
      if (!response.ok) {
        const p = await response.json().catch(() => ({}));
        setError(p.error || "Unable to update agent status.");
        return;
      }
      await load();
      flash(status === "SUSPENDED" ? "Agent suspended globally." : "Agent reactivated globally.");
    } finally {
      setBusy(false);
    }
  }

  function openEditModal() {
    if (!data) return;
    setEditName(data.agent.name);
    setEditPhone(data.agent.phone || "");
    setEditCompany(data.agent.company || "");
    setEditCity(data.agent.city || "");
    setEditOpen(true);
  }

  async function saveEditAgent(event: React.FormEvent) {
    event.preventDefault();
    if (!editName.trim()) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/agents/${params.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "edit",
          name: editName.trim(),
          phone: editPhone.trim(),
          company: editCompany.trim(),
          city: editCity.trim(),
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(payload.error || "Unable to save agent changes.");
        return;
      }
      setEditOpen(false);
      await load();
      flash("Agent details updated.");
    } finally {
      setBusy(false);
    }
  }

  async function updateRelationshipStatus(relationshipId: string, status: "ACTIVE" | "SUSPENDED" | "REMOVED") {
    setBusy(true);
    setOpenRowMenu(null);
    setError("");
    try {
      const response = await fetch(`/api/admin/agents/${params.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "relationship_status", relationshipId, status }),
      });
      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        setError(payload.error || "Unable to update partner association.");
        return;
      }
      await load();
      flash(`Partner association set to ${status}.`);
    } finally {
      setBusy(false);
    }
  }

  async function assignPartner(event: React.FormEvent) {
    event.preventDefault();
    if (!assignPartnerId) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/agents/${params.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "assign_partner", partnerId: assignPartnerId }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(payload.error || "Unable to assign partner.");
        return;
      }
      setAssignOpen(false);
      setAssignPartnerId("");
      await load();
      flash("Agent assigned to partner.");
    } finally {
      setBusy(false);
    }
  }

  const activePartnerCount = useMemo(
    () => (data?.partners || []).filter((p) => p.status === "ACTIVE").length,
    [data]
  );

  const visiblePartners = useMemo(() => {
    const list = (data?.partners || []).filter((p) => p.status !== "REMOVED");
    return list.filter((p) => {
      const matchesQ = !partnerQuery || p.partner.toLowerCase().includes(partnerQuery.toLowerCase());
      const matchesS = partnerStatus === "all" || p.status === partnerStatus;
      return matchesQ && matchesS;
    });
  }, [data, partnerQuery, partnerStatus]);

  const visibleBookings = useMemo(() => {
    const list = data?.bookings || [];
    return list.filter((b) => {
      const hay = `${b.campaignName} ${b.partner} ${b.listingTitle}`.toLowerCase();
      const matchesQ = !bookingQuery || hay.includes(bookingQuery.toLowerCase());
      const matchesS = bookingStatus === "all" || b.status === bookingStatus;
      return matchesQ && matchesS;
    });
  }, [data, bookingQuery, bookingStatus]);

  const bookingStatuses = useMemo(
    () => Array.from(new Set((data?.bookings || []).map((b) => b.status))),
    [data]
  );

  const unassignedPartners = useMemo(() => {
    if (!data) return [];
    const activeIds = new Set(data.partners.filter((p) => p.status === "ACTIVE").map((p) => p.partnerId));
    return data.availablePartners.filter((p) => !activeIds.has(p.id));
  }, [data]);

  if (!data) {
    return (
      <ScreenPage>
        <AdminChrome title="Agents">
          <div className={`${cardClass} p-6`}>
            <p className="font-body text-body-sm text-on-surface-muted">
              {error || "Loading Agent profile…"}
            </p>
          </div>
        </AdminChrome>
      </ScreenPage>
    );
  }

  const { agent } = data;
  const overviewPartners = data.partners.filter((p) => p.status !== "REMOVED").slice(0, 5);
  const overviewBookings = data.bookings.slice(0, 5);

  return (
    <ScreenPage>
      <AdminChrome title="Agents">
        {/* Breadcrumb + Header Row */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted">
                <Link href="/admin/agents" className="hover:text-on-surface transition-colors">
                  Agents
                </Link>
                <span className="material-symbols-outlined text-[15px]">chevron_right</span>
                <span className="text-on-surface">{agent.name}</span>
              </nav>
              <h2 className="font-headline text-headline-lg text-on-surface">{agent.name}</h2>
              <p className="font-body text-body-sm text-on-surface-muted">
                Agent details, partner associations, bookings and activity.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {agent.status === "SUSPENDED" ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void setGlobalStatus("ACTIVE")}
                  className={btnSecondary}
                >
                  <span className="material-symbols-outlined text-[18px]">play_circle</span>
                  Reactivate Globally
                </button>
              ) : (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void setGlobalStatus("SUSPENDED")}
                  className={btnSecondary}
                >
                  <span className="material-symbols-outlined text-[18px]">pause_circle</span>
                  Suspend Globally
                </button>
              )}

              <button type="button" onClick={openEditModal} className={btnSecondary}>
                <span className="material-symbols-outlined text-[18px]">edit</span>
                Edit Agent
              </button>

              <div ref={moreRef} className="relative">
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={moreOpen}
                  onClick={() => setMoreOpen((v) => !v)}
                  className={btnPrimary}
                >
                  More Actions
                  <span className="material-symbols-outlined text-[18px]">keyboard_arrow_down</span>
                </button>
                {moreOpen ? (
                  <div
                    role="menu"
                    className="absolute right-0 top-full z-40 mt-2 w-56 rounded-lg border border-border bg-surface py-1.5 shadow-md"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMoreOpen(false);
                        setAssignOpen(true);
                      }}
                      className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left font-label text-label-md text-on-surface hover:bg-surface-subtle"
                    >
                      <span className="material-symbols-outlined text-[18px] text-on-surface-muted">handshake</span>
                      Assign to Partner
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMoreOpen(false);
                        if (typeof navigator !== "undefined" && navigator.clipboard) {
                          void navigator.clipboard.writeText(agent.dashboardUrl);
                          flash("Agent dashboard URL copied to clipboard.");
                        }
                      }}
                      className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left font-label text-label-md text-on-surface hover:bg-surface-subtle"
                    >
                      <span className="material-symbols-outlined text-[18px] text-on-surface-muted">content_copy</span>
                      Copy Dashboard Link
                    </button>
                    <Link
                      href="/admin/agents"
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className="flex w-full items-center gap-2.5 px-3.5 py-2 font-label text-label-md text-on-surface hover:bg-surface-subtle"
                    >
                      <span className="material-symbols-outlined text-[18px] text-on-surface-muted">arrow_back</span>
                      Back to All Agents
                    </Link>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {notice ? (
            <div className="rounded-lg border border-success/30 bg-success-bg px-4 py-2.5 font-label text-label-md text-on-success-bg">
              {notice}
            </div>
          ) : null}
          {error ? (
            <div className="rounded-lg border border-danger/30 bg-danger-bg px-4 py-2.5 font-label text-label-md text-on-danger-bg">
              {error}
            </div>
          ) : null}

          {/* Horizontal Identity Summary Strip */}
          <section className={`${cardClass} p-4`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-0 lg:divide-x lg:divide-border-subtle items-center">
              <div className="flex items-center gap-3 lg:pr-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-adpinz-yellow-tint bg-adpinz-yellow-soft text-on-adpinz-yellow">
                  <span className="material-symbols-outlined text-[22px]">person</span>
                </span>
                <div className="min-w-0">
                  <p className="font-title text-title-md text-on-surface truncate">{agent.name}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="font-label text-label-sm text-on-surface-muted tabular-nums">
                      {agent.agentCode || "—"}
                    </span>
                    <span className={statusChip(agent.status)}>{agent.status}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 lg:px-4 min-w-0">
                <span className="material-symbols-outlined text-[18px] text-on-surface-muted shrink-0">mail</span>
                <div className="min-w-0">
                  <p className="font-caption text-caption text-on-surface-muted">Email</p>
                  <p className="font-label text-label-md text-on-surface truncate">{agent.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 lg:px-4 min-w-0">
                <span className="material-symbols-outlined text-[18px] text-on-surface-muted shrink-0">call</span>
                <div className="min-w-0">
                  <p className="font-caption text-caption text-on-surface-muted">Mobile</p>
                  <p className="font-label text-label-md text-on-surface tabular-nums truncate">
                    {agent.phone || "—"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 lg:px-4 min-w-0">
                <span className="material-symbols-outlined text-[18px] text-on-surface-muted shrink-0">
                  calendar_today
                </span>
                <div className="min-w-0">
                  <p className="font-caption text-caption text-on-surface-muted">Created On</p>
                  <p className="font-label text-label-md text-on-surface tabular-nums">
                    {formatDate(agent.createdAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 lg:pl-4 min-w-0">
                <span className="material-symbols-outlined text-[18px] text-on-surface-muted shrink-0">event</span>
                <div className="min-w-0">
                  <p className="font-caption text-caption text-on-surface-muted">Last Login</p>
                  <p className="font-label text-label-md text-on-surface tabular-nums">
                    {formatDate(agent.lastLogin)}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Horizontal Secondary Navigation Tabs */}
          <SecondaryNav
            active={tab}
            onChange={(id) => setTab(id as TabKey)}
            items={[
              { id: "overview", label: "Overview", icon: "grid_view" },
              { id: "partners", label: `Partner Associations (${data.partners.filter((p) => p.status !== "REMOVED").length})`, icon: "groups" },
              { id: "bookings", label: `Booking History (${data.bookings.length})`, icon: "event_available" },
              { id: "activity", label: "Activity Log", icon: "description" },
            ]}
          />
        </div>

        {/* TAB 1: OVERVIEW (No Activity Log Card — already available in Activity Log tab) */}
        {tab === "overview" ? (
          <div className="space-y-6">
            {/* 3 KPI Cards */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <article className={`${cardClass} p-5 flex items-center gap-4`}>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-adpinz-yellow-tint bg-adpinz-yellow-soft text-on-adpinz-yellow">
                  <span className="material-symbols-outlined text-[24px]">event_available</span>
                </span>
                <div>
                  <p className="font-label text-label-sm text-on-surface-muted">Total Bookings</p>
                  <p className="font-display text-headline-lg text-on-surface tabular-nums mt-0.5">
                    {data.bookings.length}
                  </p>
                </div>
              </article>

              <article className={`${cardClass} p-5 flex items-center gap-4`}>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-info-bg text-on-info-bg">
                  <span className="material-symbols-outlined text-[24px]">layers</span>
                </span>
                <div>
                  <p className="font-label text-label-sm text-on-surface-muted">Active Partners</p>
                  <p className="font-display text-headline-lg text-on-surface tabular-nums mt-0.5">
                    {activePartnerCount}
                  </p>
                </div>
              </article>

              <article className={`${cardClass} p-5 flex items-center gap-4`}>
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                    agent.status === "ACTIVE"
                      ? "bg-success-bg text-on-success-bg"
                      : "bg-danger-bg text-on-danger-bg"
                  }`}
                >
                  <span className="material-symbols-outlined text-[24px]">
                    {agent.status === "ACTIVE" ? "check_circle" : "block"}
                  </span>
                </span>
                <div>
                  <p className="font-label text-label-sm text-on-surface-muted">Account Status</p>
                  <div className="mt-1">
                    <span className={statusChip(agent.status)}>{agent.status}</span>
                  </div>
                </div>
              </article>
            </section>

            {/* 2-Column Side-by-Side Summary Cards */}
            <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
              {/* Partner Associations Summary */}
              <article className={`${cardClass} overflow-hidden`}>
                <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-border">
                  <h3 className="font-title text-title-md text-on-surface">
                    Partner Associations ({data.partners.filter((p) => p.status !== "REMOVED").length})
                  </h3>
                  <button
                    type="button"
                    onClick={() => setTab("partners")}
                    className="inline-flex items-center gap-1 font-label text-label-sm text-info hover:underline"
                  >
                    View All
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-surface-subtle border-b border-border">
                        <th className={tableHeadClass}>Partner</th>
                        <th className={tableHeadClass}>Status</th>
                        <th className={tableHeadClass}>Joined On</th>
                        <th className={tableHeadClass}>Bookings</th>
                        <th className={`${tableHeadClass} text-right`}> </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {overviewPartners.length ? (
                        overviewPartners.map((item) => (
                          <tr key={item.id} className="hover:bg-surface-subtle/50">
                            <td className="px-4 py-3">
                              <Link
                                href={`/admin/providers/${item.partnerId}`}
                                className="inline-flex items-center gap-2.5 font-label text-label-md text-on-surface hover:text-info"
                              >
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-info-bg text-on-info-bg font-label text-caption">
                                  {initialsOf(item.partner)}
                                </span>
                                <span className="truncate max-w-[180px]">{item.partner}</span>
                              </Link>
                            </td>
                            <td className="px-4 py-3">
                              <span className={statusChip(item.status)}>{item.status}</span>
                            </td>
                            <td className="px-4 py-3 font-body text-body-sm text-on-surface-muted tabular-nums whitespace-nowrap">
                              {formatDate(item.joined)}
                            </td>
                            <td className="px-4 py-3 font-label text-label-md text-on-surface tabular-nums">
                              {item.bookings}
                            </td>
                            <td className="px-4 py-3 text-right relative" data-row-menu="1">
                              <button
                                type="button"
                                aria-label={`Actions for ${item.partner}`}
                                onClick={() => setOpenRowMenu(openRowMenu === item.id ? null : item.id)}
                                className="inline-flex h-8 w-8 items-center justify-center rounded hover:bg-surface-subtle text-on-surface-muted hover:text-on-surface"
                              >
                                <span className="material-symbols-outlined text-[18px]">more_vert</span>
                              </button>
                              {openRowMenu === item.id ? (
                                <div className="absolute right-4 top-11 z-30 w-44 rounded-lg border border-border bg-surface py-1 shadow-md text-left">
                                  <Link
                                    href={`/admin/providers/${item.partnerId}`}
                                    className="block px-3 py-1.5 font-label text-label-sm text-on-surface hover:bg-surface-subtle"
                                  >
                                    View Partner
                                  </Link>
                                  {item.status === "ACTIVE" ? (
                                    <button
                                      type="button"
                                      onClick={() => void updateRelationshipStatus(item.id, "SUSPENDED")}
                                      className="block w-full text-left px-3 py-1.5 font-label text-label-sm text-danger hover:bg-surface-subtle"
                                    >
                                      Suspend Access
                                    </button>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => void updateRelationshipStatus(item.id, "ACTIVE")}
                                      className="block w-full text-left px-3 py-1.5 font-label text-label-sm text-on-surface hover:bg-surface-subtle"
                                    >
                                      Restore Access
                                    </button>
                                  )}
                                </div>
                              ) : null}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="px-4 py-6 text-center font-body text-body-sm text-on-surface-muted">
                            No partner associations yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </article>

              {/* Booking History Summary */}
              <article className={`${cardClass} overflow-hidden`}>
                <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-border">
                  <h3 className="font-title text-title-md text-on-surface">Booking History</h3>
                  <button
                    type="button"
                    onClick={() => setTab("bookings")}
                    className="inline-flex items-center gap-1 font-label text-label-sm text-info hover:underline"
                  >
                    View All
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-surface-subtle border-b border-border">
                        <th className={tableHeadClass}>Campaign</th>
                        <th className={tableHeadClass}>Partner</th>
                        <th className={tableHeadClass}>Listing</th>
                        <th className={tableHeadClass}>Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {overviewBookings.length ? (
                        overviewBookings.map((booking) => (
                          <tr key={booking.id} className="hover:bg-surface-subtle/50">
                            <td className="px-4 py-3 font-label text-label-md text-on-surface">
                              {booking.campaignName}
                            </td>
                            <td className="px-4 py-3 font-body text-body-sm text-on-surface-muted">
                              {booking.partner}
                            </td>
                            <td className="px-4 py-3 font-body text-body-sm text-on-surface">
                              {booking.listingTitle}
                            </td>
                            <td className="px-4 py-3">
                              <span className={statusChip(booking.status)}>{booking.status}</span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4} className="px-4 py-6 text-center font-body text-body-sm text-on-surface-muted">
                            No bookings recorded yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </article>
            </section>
          </div>
        ) : null}

        {/* TAB 2: PARTNER ASSOCIATIONS */}
        {tab === "partners" ? (
          <div className="space-y-4">
            <div className={`${cardClass} p-4 flex flex-wrap items-end justify-between gap-3`}>
              <div className="flex flex-wrap items-end gap-3">
                <label className="space-y-1">
                  <span className="font-label text-label-sm text-on-surface-muted">Search Partner</span>
                  <input
                    value={partnerQuery}
                    onChange={(e) => setPartnerQuery(e.target.value)}
                    placeholder="Filter by partner name"
                    className={`${fieldClass} !w-auto min-w-[220px]`}
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-label text-label-sm text-on-surface-muted">Status</span>
                  <select
                    value={partnerStatus}
                    onChange={(e) => setPartnerStatus(e.target.value)}
                    className={`${fieldClass} !w-auto min-w-[150px]`}
                  >
                    <option value="all">All Statuses</option>
                    <option value="ACTIVE">Active</option>
                    <option value="INVITED">Invited</option>
                    <option value="SUSPENDED">Suspended</option>
                  </select>
                </label>
                {(partnerQuery || partnerStatus !== "all") ? (
                  <button
                    type="button"
                    onClick={() => {
                      setPartnerQuery("");
                      setPartnerStatus("all");
                    }}
                    className={btnSecondary}
                  >
                    Clear Filters
                  </button>
                ) : null}
              </div>
              <button type="button" onClick={() => setAssignOpen(true)} className={btnPrimary}>
                <span className="material-symbols-outlined text-[18px]">add</span>
                Assign Partner
              </button>
            </div>

            <div className={`${cardClass} overflow-hidden`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-surface-subtle border-b border-border">
                      <th className={tableHeadClass}>Partner</th>
                      <th className={tableHeadClass}>Status</th>
                      <th className={tableHeadClass}>Joined On</th>
                      <th className={tableHeadClass}>Bookings</th>
                      <th className={`${tableHeadClass} text-right`}>Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    {visiblePartners.length ? (
                      visiblePartners.map((item) => (
                        <tr key={item.id} className="hover:bg-surface-subtle/50">
                          <td className="px-4 py-3">
                            <Link
                              href={`/admin/providers/${item.partnerId}`}
                              className="inline-flex items-center gap-2.5 font-label text-label-md text-on-surface hover:text-info"
                            >
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-info-bg text-on-info-bg font-label text-caption">
                                {initialsOf(item.partner)}
                              </span>
                              <span>{item.partner}</span>
                            </Link>
                          </td>
                          <td className="px-4 py-3">
                            <span className={statusChip(item.status)}>{item.status}</span>
                          </td>
                          <td className="px-4 py-3 font-body text-body-sm text-on-surface-muted tabular-nums">
                            {formatDate(item.joined)}
                          </td>
                          <td className="px-4 py-3 font-label text-label-md text-on-surface tabular-nums">
                            {item.bookings}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="inline-flex items-center gap-2">
                              <Link href={`/admin/providers/${item.partnerId}`} className={btnTable}>
                                View Partner
                              </Link>
                              {item.status === "ACTIVE" ? (
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => void updateRelationshipStatus(item.id, "SUSPENDED")}
                                  className={btnTableDanger}
                                >
                                  Suspend
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => void updateRelationshipStatus(item.id, "ACTIVE")}
                                  className={btnTablePrimary}
                                >
                                  Restore
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="px-4 py-8 text-center font-body text-body-sm text-on-surface-muted">
                          No partner associations match the current filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : null}

        {/* TAB 3: BOOKING HISTORY */}
        {tab === "bookings" ? (
          <div className="space-y-4">
            <div className={`${cardClass} p-4 flex flex-wrap items-end gap-3`}>
              <label className="space-y-1">
                <span className="font-label text-label-sm text-on-surface-muted">Search Bookings</span>
                <input
                  value={bookingQuery}
                  onChange={(e) => setBookingQuery(e.target.value)}
                  placeholder="Campaign, partner, or listing"
                  className={`${fieldClass} !w-auto min-w-[240px]`}
                />
              </label>
              <label className="space-y-1">
                <span className="font-label text-label-sm text-on-surface-muted">Status</span>
                <select
                  value={bookingStatus}
                  onChange={(e) => setBookingStatus(e.target.value)}
                  className={`${fieldClass} !w-auto min-w-[160px]`}
                >
                  <option value="all">All Statuses</option>
                  {bookingStatuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              {(bookingQuery || bookingStatus !== "all") ? (
                <button
                  type="button"
                  onClick={() => {
                    setBookingQuery("");
                    setBookingStatus("all");
                  }}
                  className={btnSecondary}
                >
                  Clear Filters
                </button>
              ) : null}
            </div>

            <div className={`${cardClass} overflow-hidden`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-surface-subtle border-b border-border">
                      <th className={tableHeadClass}>Campaign</th>
                      <th className={tableHeadClass}>Partner</th>
                      <th className={tableHeadClass}>Listing</th>
                      <th className={tableHeadClass}>Schedule</th>
                      <th className={tableHeadClass}>Total</th>
                      <th className={tableHeadClass}>Status</th>
                      <th className={`${tableHeadClass} text-right`}>Invoice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    {visibleBookings.length ? (
                      visibleBookings.map((booking) => (
                        <tr key={booking.id} className="hover:bg-surface-subtle/50">
                          <td className="px-4 py-3 font-label text-label-md text-on-surface">
                            {booking.campaignName}
                          </td>
                          <td className="px-4 py-3 font-body text-body-sm text-on-surface-muted">
                            <Link href={`/admin/providers/${booking.partnerId}`} className="hover:text-info">
                              {booking.partner}
                            </Link>
                          </td>
                          <td className="px-4 py-3 font-body text-body-sm text-on-surface">
                            {booking.listingTitle}
                          </td>
                          <td className="px-4 py-3 font-body text-body-sm text-on-surface-muted tabular-nums whitespace-nowrap">
                            {formatDate(booking.startDate)} → {formatDate(booking.endDate)}
                          </td>
                          <td className="px-4 py-3 font-label text-label-md text-on-surface tabular-nums whitespace-nowrap">
                            {formatInr(booking.totalAmount)}
                          </td>
                          <td className="px-4 py-3">
                            <span className={statusChip(booking.status)}>{booking.status}</span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <a
                              href={`/api/invoices/${booking.id}`}
                              target="_blank"
                              rel="noreferrer"
                              className={btnTable}
                            >
                              <span className="material-symbols-outlined text-[16px]">description</span>
                              PDF
                            </a>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7} className="px-4 py-8 text-center font-body text-body-sm text-on-surface-muted">
                          No bookings match the current filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : null}

        {/* TAB 4: ACTIVITY LOG */}
        {tab === "activity" ? (
          <section className={`${cardClass} overflow-hidden`}>
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-border">
              <h3 className="font-title text-title-md text-on-surface">Activity Log</h3>
              <span className="font-label text-label-sm text-on-surface-muted tabular-nums">
                {data.activity.length} {data.activity.length === 1 ? "event" : "events"}
              </span>
            </div>
            <div className="p-5">
              {data.activity.length ? (
                <ol className="relative space-y-3 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-border">
                  {data.activity.map((item) => {
                    const ts = formatTimestamp(item.createdAt);
                    return (
                      <li key={item.id} className="relative pl-6">
                        <span className="absolute left-0 top-3.5 h-3.5 w-3.5 rounded-full border-2 border-surface bg-adpinz-yellow ring-1 ring-border" />
                        <div className="rounded-lg border border-border-subtle bg-surface-subtle/60 px-4 py-2.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                          <span className="font-label text-label-sm text-on-surface-muted tabular-nums whitespace-nowrap min-w-[160px]">
                            {ts.date} {ts.time ? `· ${ts.time}` : ""}
                          </span>
                          <p className="font-body text-body-sm text-on-surface flex-1 min-w-[200px]">
                            <span className="font-label text-label-md text-on-surface">
                              {formatActionLabel(item.action)}
                            </span>
                            {item.detail ? (
                              <span className="text-on-surface-muted"> — {item.detail}</span>
                            ) : null}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <p className="font-body text-body-sm text-on-surface-muted text-center py-6">
                  No activity recorded yet for this agent.
                </p>
              )}
            </div>
          </section>
        ) : null}

        {/* EDIT AGENT MODAL */}
        {editOpen ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-sidebar-bg/60 backdrop-blur-[1px] p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setEditOpen(false);
            }}
          >
            <form
              onSubmit={saveEditAgent}
              className="w-full max-w-lg rounded-xl border border-border bg-surface shadow-2xl max-h-[90vh] flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-subtle px-5 py-3.5">
                <h3 className="font-title text-title-md text-on-surface">Edit Agent Details</h3>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setEditOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded hover:bg-surface text-on-surface-muted"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>
              <div className="p-5 space-y-4 overflow-y-auto">
                <label className="block space-y-1">
                  <span className="font-label text-label-sm text-on-surface">Full Name</span>
                  <input
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className={fieldClass}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-label text-label-sm text-on-surface">Mobile Number</span>
                  <input
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className={fieldClass}
                  />
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <span className="font-label text-label-sm text-on-surface">Company</span>
                    <input
                      value={editCompany}
                      onChange={(e) => setEditCompany(e.target.value)}
                      className={fieldClass}
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="font-label text-label-sm text-on-surface">City</span>
                    <input
                      value={editCity}
                      onChange={(e) => setEditCity(e.target.value)}
                      className={fieldClass}
                    />
                  </label>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2.5 border-t border-border bg-surface-subtle px-5 py-3.5">
                <button type="button" onClick={() => setEditOpen(false)} className={btnSecondary}>
                  Cancel
                </button>
                <button type="submit" disabled={busy} className={btnPrimary}>
                  {busy ? "Saving…" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        ) : null}

        {/* ASSIGN PARTNER MODAL */}
        {assignOpen ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-sidebar-bg/60 backdrop-blur-[1px] p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setAssignOpen(false);
            }}
          >
            <form
              onSubmit={assignPartner}
              className="w-full max-w-md rounded-xl border border-border bg-surface shadow-2xl max-h-[90vh] flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-subtle px-5 py-3.5">
                <h3 className="font-title text-title-md text-on-surface">Assign Agent to Partner</h3>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setAssignOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded hover:bg-surface text-on-surface-muted"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>
              <div className="p-5 space-y-3 overflow-y-auto">
                <p className="font-body text-body-sm text-on-surface-muted">
                  Connect <strong>{agent.name}</strong> to an active Channel Partner so they can access and book that partner&apos;s approved inventory immediately.
                </p>
                <label className="block space-y-1">
                  <span className="font-label text-label-sm text-on-surface">Channel Partner</span>
                  <select
                    required
                    value={assignPartnerId}
                    onChange={(e) => setAssignPartnerId(e.target.value)}
                    className={fieldClass}
                  >
                    <option value="">Select a partner…</option>
                    {unassignedPartners.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.companyName}
                      </option>
                    ))}
                  </select>
                </label>
                {!unassignedPartners.length ? (
                  <p className="font-caption text-caption text-on-surface-muted">
                    This agent is already actively connected to all available partners.
                  </p>
                ) : null}
              </div>
              <div className="flex items-center justify-end gap-2.5 border-t border-border bg-surface-subtle px-5 py-3.5">
                <button type="button" onClick={() => setAssignOpen(false)} className={btnSecondary}>
                  Cancel
                </button>
                <button type="submit" disabled={busy || !assignPartnerId} className={btnPrimary}>
                  {busy ? "Assigning…" : "Assign Partner"}
                </button>
              </div>
            </form>
          </div>
        ) : null}
      </AdminChrome>
    </ScreenPage>
  );
}
