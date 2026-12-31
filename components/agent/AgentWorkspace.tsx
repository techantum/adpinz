"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { statusChip } from "@/components/portal/AdminChrome";
import { DashboardProfileSecurity } from "@/components/portal/DashboardProfileSecurity";
import { btnPrimary, btnSecondary, btnTable, btnTablePrimary, cardClass, fieldClass, tableHeadClass } from "@/components/portal/buttons";
import { inr } from "@/lib/format";

type AgentListing = {
  id: string;
  slug: string;
  title: string;
  partnerId: string;
  partnerName: string;
  partnerCode: string;
  partnerSlug: string;
  city: string;
  area: string;
  address: string;
  dimensions: string;
  illumination: string;
  price: number;
  category: string;
  categoryName: string;
  subcategoryName: string;
  genre: string;
  image: string;
  available: boolean;
  bookedRanges: { startDate: string; endDate: string; status: string }[];
};

type AgentBooking = {
  id: string;
  campaignName: string;
  brandName: string;
  partnerId: string;
  partner: string;
  partnerCode: string;
  partnerSlug: string;
  listingId: string;
  listingTitle: string;
  listingCity: string;
  listingArea: string;
  listingCategory: string;
  startDate: string;
  endDate: string;
  subtotal: number;
  gstAmount: number;
  totalAmount: number;
  invoiceNumber: string;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  transactionId: string;
  source: string;
  channel: string;
  createdAt: string;
};

type AgentPartner = {
  id: string;
  companyName: string;
  partnerCode: string;
  slug: string;
  logoPath?: string | null;
  city: string;
  primaryCategory: string;
  listingCount: number;
  bookingCount: number;
  href: string;
};

type Portal = {
  branding?: { logoPath: string; wordmark: string };
  user: { id: string; name: string; email: string; phone?: string | null; phoneVerified?: boolean };
  authActivities?: { id: string; action: string; detail: string | null; createdAt: string }[];
  partner: { id: string; companyName: string; slug: string; logoPath?: string | null; city: string; primaryCategory: string };
  gstRate: number;
  stats: { partners: number; listings: number; upcoming: number; active: number; completed: number; totalBookings: number };
  filters: {
    categories: { slug: string; name: string }[];
    cities: string[];
  };
  listings: AgentListing[];
  bookings: AgentBooking[];
  partners: AgentPartner[];
  notifications: { id: string; title: string; body: string; createdAt: string }[];
};

type BookingConfirmation = {
  bookingId: string;
  invoiceNumber: string;
  transactionId: string;
  status: string;
  paymentStatus: string;
  totalAmount: number;
  invoiceUrl: string;
  listingTitle: string;
  partnerName: string;
};

function fmtDate(iso?: string | null) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function defaultStartDate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

function computeEndDate(startIso: string, months: number) {
  if (!startIso) return "—";
  const d = new Date(startIso);
  if (Number.isNaN(d.getTime())) return "—";
  d.setMonth(d.getMonth() + months);
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export function AgentWorkspace({
  view,
}: {
  view: "dashboard" | "bookings" | "partners" | "notifications" | "profile" | "availability";
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const basePrefix = pathname.startsWith("/provider") ? "/provider" : "";

  const [data, setData] = useState<Portal | null>(null);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  // Listings filters
  const [search, setSearch] = useState("");
  const [partnerFilter, setPartnerFilter] = useState(searchParams.get("partner") || "");
  const [categoryFilter, setCategoryFilter] = useState(searchParams.get("category") || "");
  const [cityFilter, setCityFilter] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState<"all" | "available">("all");

  // Bookings filters
  const [bookingSearch, setBookingSearch] = useState("");
  const [bookingPartnerFilter, setBookingPartnerFilter] = useState("");
  const [bookingStatusFilter, setBookingStatusFilter] = useState("ALL");
  const [selectedBooking, setSelectedBooking] = useState<AgentBooking | null>(null);

  // Booking modal state
  const [bookingListing, setBookingListing] = useState<AgentListing | null>(null);
  const [campaignName, setCampaignName] = useState("");
  const [brandName, setBrandName] = useState("");
  const [startDate, setStartDate] = useState(defaultStartDate);
  const [durationMonths, setDurationMonths] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<"PO_NEFT" | "UPI" | "CARD" | "NETBANKING">("PO_NEFT");
  const [bookingNotes, setBookingNotes] = useState("");
  const [bookingBusy, setBookingBusy] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState<BookingConfirmation | null>(null);

  const loadPortal = useCallback(async () => {
    try {
      const response = await fetch("/api/agent/portal");
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Unable to load Agent workspace.");
      setData(payload);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load Agent workspace.");
    }
  }, []);

  useEffect(() => {
    void loadPortal();
  }, [loadPortal]);

  useEffect(() => {
    const paramPartner = searchParams.get("partner");
    const paramCategory = searchParams.get("category");
    if (paramPartner !== null) setPartnerFilter(paramPartner);
    if (paramCategory !== null) setCategoryFilter(paramCategory);
  }, [searchParams]);

  async function switchPartner(slug: string) {
    const response = await fetch("/api/session/partner-switch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    });
    const payload = await response.json();
    if (payload.href) window.location.href = payload.href;
  }

  function openBookModal(listing: AgentListing) {
    setBookingListing(listing);
    setCampaignName(`${listing.title} Campaign`);
    setBrandName("");
    setStartDate(defaultStartDate());
    setDurationMonths(1);
    setPaymentMethod("PO_NEFT");
    setBookingNotes("");
    setBookingError("");
    setBookingSuccess(null);
  }

  async function submitBooking(event: FormEvent) {
    event.preventDefault();
    if (!bookingListing) return;
    setBookingBusy(true);
    setBookingError("");
    try {
      const response = await fetch("/api/agent/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          listingId: bookingListing.id,
          campaignName: campaignName.trim(),
          brandName: brandName.trim(),
          startDate,
          durationMonths,
          paymentMethod,
          notes: bookingNotes.trim() || undefined,
        }),
      });
      const payload = await response.json();
      setBookingBusy(false);
      if (!response.ok) {
        setBookingError(payload.error || "Unable to complete booking.");
        return;
      }
      setBookingSuccess({
        bookingId: payload.bookingId,
        invoiceNumber: payload.invoiceNumber,
        transactionId: payload.transactionId,
        status: payload.status,
        paymentStatus: payload.paymentStatus,
        totalAmount: payload.totalAmount,
        invoiceUrl: payload.invoiceUrl,
        listingTitle: bookingListing.title,
        partnerName: bookingListing.partnerName,
      });
      await loadPortal();
    } catch {
      setBookingBusy(false);
      setBookingError("Unable to complete booking right now.");
    }
  }

  const nav = useMemo(
    () => [
      { href: `${basePrefix}/dashboard`, label: "Dashboard & Listings", icon: "dashboard", match: "dashboard" },
      { href: `${basePrefix}/my-partners`, label: "My Partners", icon: "handshake", match: "partners" },
      { href: `${basePrefix}/bookings`, label: "My Bookings", icon: "event_available", match: "bookings" },
      { href: `${basePrefix}/calendar`, label: "Availability", icon: "date_range", match: "availability" },
      { href: `${basePrefix}/notifications`, label: "Notifications", icon: "notifications", match: "notifications" },
      { href: `${basePrefix}/profile`, label: "My Profile", icon: "person", match: "profile" },
    ],
    [basePrefix]
  );

  const filteredListings = useMemo(() => {
    if (!data) return [];
    const q = search.trim().toLowerCase();
    return data.listings.filter((listing) => {
      if (partnerFilter && listing.partnerId !== partnerFilter) return false;
      if (categoryFilter && listing.category !== categoryFilter) return false;
      if (cityFilter && listing.city !== cityFilter) return false;
      if (availabilityFilter === "available" && !listing.available) return false;
      if (!q) return true;
      const hay = `${listing.title} ${listing.partnerName} ${listing.partnerCode} ${listing.city} ${listing.area} ${listing.categoryName} ${listing.subcategoryName} ${listing.genre}`.toLowerCase();
      return hay.includes(q);
    });
  }, [data, search, partnerFilter, categoryFilter, cityFilter, availabilityFilter]);

  const filteredBookings = useMemo(() => {
    if (!data) return [];
    const q = bookingSearch.trim().toLowerCase();
    return data.bookings.filter((booking) => {
      if (bookingPartnerFilter && booking.partnerId !== bookingPartnerFilter) return false;
      if (bookingStatusFilter !== "ALL" && booking.status !== bookingStatusFilter) return false;
      if (!q) return true;
      const hay = `${booking.id} ${booking.campaignName} ${booking.brandName} ${booking.partner} ${booking.listingTitle} ${booking.listingCity} ${booking.invoiceNumber}`.toLowerCase();
      return hay.includes(q);
    });
  }, [data, bookingSearch, bookingPartnerFilter, bookingStatusFilter]);

  const modalPricing = useMemo(() => {
    if (!bookingListing || !data) return { subtotal: 0, gstAmount: 0, totalAmount: 0 };
    const subtotal = Math.round(bookingListing.price * durationMonths);
    const gstAmount = Math.round((subtotal * (data.gstRate || 18)) / 100);
    return { subtotal, gstAmount, totalAmount: subtotal + gstAmount };
  }, [bookingListing, durationMonths, data]);

  const hasListingFilters = Boolean(search.trim() || partnerFilter || categoryFilter || cityFilter || availabilityFilter !== "all");

  if (error) return <p className="p-8 text-danger">{error}</p>;
  if (!data) return <p className="p-8">Loading Agent workspace…</p>;

  return (
    <div className="bg-canvas-bg text-on-surface font-body antialiased">
      <div className="min-h-screen flex relative">
        {open ? (
          <button
            type="button"
            className="fixed inset-0 bg-sidebar-bg/50 z-30 lg:hidden"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
          />
        ) : null}

        <aside
          className={`fixed lg:sticky inset-y-0 left-0 z-40 w-[248px] shrink-0 bg-sidebar-bg text-sidebar-text h-screen flex flex-col border-r border-sidebar-border lg:translate-x-0 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
          aria-label="Agent Sidebar"
        >
          <div className="px-5 pt-4 pb-4 border-b border-sidebar-border">
            {data.branding?.logoPath ? (
              <img
                src={data.branding.logoPath}
                alt={data.branding.wordmark || "adpinz"}
                className="min-h-[60px] h-[60px] max-h-[68px] max-w-full w-auto object-contain"
              />
            ) : (
              <p className="font-headline text-headline-lg text-adpinz-yellow tracking-tight">
                {data.branding?.wordmark || "adpinz"}
              </p>
            )}
            <p className="font-label text-label-sm text-sidebar-muted mt-1.5">Agent Workspace</p>
            <p className="font-label text-label-md mt-1">
              {data.partners.length} Assigned Partner{data.partners.length === 1 ? "" : "s"}
            </p>
          </div>

          <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-1.5">
            {nav.map((item) => {
              const active = view === item.match;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded font-label text-label-lg transition-colors duration-state-change ${
                    active ? "bg-adpinz-yellow text-on-adpinz-yellow" : "text-sidebar-text hover:bg-sidebar-surface"
                  }`}
                >
                  <span className={`material-symbols-outlined text-[20px] ${active ? "" : "text-sidebar-muted"}`}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {data.partners.length > 0 ? (
            <div className="px-3 py-4 border-t border-sidebar-border space-y-1.5 max-h-56 overflow-y-auto">
              <p className="px-3 font-label text-caption uppercase tracking-wider text-sidebar-muted">
                Assigned Partners
              </p>
              {data.partners.map((partner) => (
                <button
                  key={partner.id}
                  type="button"
                  onClick={() => {
                    setPartnerFilter(partnerFilter === partner.id ? "" : partner.id);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded font-label text-label-sm flex items-center justify-between gap-2 transition-colors ${
                    partnerFilter === partner.id
                      ? "bg-adpinz-yellow/20 text-adpinz-yellow"
                      : "text-sidebar-text hover:bg-sidebar-surface"
                  }`}
                >
                  <span className="truncate">{partner.companyName}</span>
                  <span className="text-[11px] px-1.5 py-0.5 rounded bg-sidebar-surface text-sidebar-muted shrink-0">
                    {partner.listingCount}
                  </span>
                </button>
              ))}
            </div>
          ) : null}
        </aside>

        <div className="flex-1 flex flex-col min-w-0">
          <header className="min-h-[72px] bg-surface border-b border-border px-page-margin flex items-center justify-between gap-4 sticky top-0 z-20">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                aria-label="Toggle navigation"
                onClick={() => setOpen((value) => !value)}
                className="inline-flex items-center justify-center w-10 h-10 rounded hover:bg-surface-subtle text-on-surface lg:hidden"
              >
                <span className="material-symbols-outlined text-[22px]">menu</span>
              </button>
              <div className="min-w-0">
                <p className="font-label text-caption text-on-surface-muted">
                  Multi-Partner Agent Portal · {data.partners.length} Partner{data.partners.length === 1 ? "" : "s"} Connected
                </p>
                <h1 className="font-headline text-headline-lg text-on-surface truncate">
                  {view === "dashboard"
                    ? "Partners & Media Listings"
                    : view === "bookings"
                      ? "My Bookings"
                      : view === "partners"
                        ? "My Assigned Partners"
                        : view === "availability"
                          ? "Inventory Availability"
                          : view === "notifications"
                            ? "Notifications"
                            : "Agent Profile"}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={`${basePrefix}/profile`}
                className="flex items-center gap-2.5 py-1 px-1.5 rounded hover:bg-surface-subtle transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-sidebar-bg text-adpinz-yellow inline-flex items-center justify-center font-label text-label-sm">
                  {data.user.name.slice(0, 2).toUpperCase()}
                </span>
                <span className="hidden md:flex flex-col text-left">
                  <span className="font-title text-title-md text-on-surface leading-tight">{data.user.name}</span>
                  <span className="font-body text-body-sm text-on-surface-muted leading-tight">Agent</span>
                </span>
                <span className="material-symbols-outlined text-[18px] text-on-surface-muted hidden md:inline-block">
                  keyboard_arrow_down
                </span>
              </a>
            </div>
          </header>

          <main className="flex-1 p-page-margin space-y-6">
            {view === "dashboard" ? (
              <>
                <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {[
                    ["Assigned Partners", data.stats.partners],
                    ["Approved Listings", data.stats.listings],
                    ["Active Bookings", data.stats.active],
                    ["Total Bookings", data.stats.totalBookings],
                  ].map(([label, value]) => (
                    <div key={String(label)} className={`${cardClass} p-4`}>
                      <p className="font-label text-caption text-on-surface-muted">{label}</p>
                      <p className="font-display text-headline-md mt-1 tabular-nums">{value}</p>
                    </div>
                  ))}
                </div>

                <section className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="font-title text-title-lg">My Assigned Partners</h2>
                      <p className="font-body text-body-sm text-on-surface-muted">
                        Select any partner to filter their listings, or view all partners together.
                      </p>
                    </div>
                    {partnerFilter ? (
                      <button
                        type="button"
                        onClick={() => setPartnerFilter("")}
                        className={btnSecondary}
                      >
                        Show All Partners ({data.partners.length})
                      </button>
                    ) : null}
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                    <button
                      type="button"
                      onClick={() => setPartnerFilter("")}
                      className={`text-left rounded-lg border p-4 transition-all ${
                        !partnerFilter
                          ? "border-adpinz-yellow bg-adpinz-yellow-soft/60 ring-1 ring-adpinz-yellow"
                          : "border-border bg-surface hover:border-adpinz-yellow/60"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-title text-title-md">All Assigned Partners</span>
                        <span className="px-2 py-0.5 rounded-full text-caption font-label bg-sidebar-bg text-adpinz-yellow">
                          {data.listings.length}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-on-surface-muted mt-1">
                        {data.partners.length} connected partner{data.partners.length === 1 ? "" : "s"}
                      </p>
                    </button>

                    {data.partners.map((partner) => {
                      const active = partnerFilter === partner.id;
                      return (
                        <button
                          key={partner.id}
                          type="button"
                          onClick={() => setPartnerFilter(active ? "" : partner.id)}
                          className={`text-left rounded-lg border p-4 transition-all ${
                            active
                              ? "border-adpinz-yellow bg-adpinz-yellow-soft/60 ring-1 ring-adpinz-yellow"
                              : "border-border bg-surface hover:border-adpinz-yellow/60"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-title text-title-md truncate">{partner.companyName}</span>
                            <span className="px-2 py-0.5 rounded-full text-caption font-label bg-surface-subtle text-on-surface shrink-0">
                              {partner.listingCount} listing{partner.listingCount === 1 ? "" : "s"}
                            </span>
                          </div>
                          <p className="font-body text-body-sm text-on-surface-muted mt-1 truncate">
                            {partner.primaryCategory} · {partner.city}
                          </p>
                          <p className="font-body text-caption text-on-surface-muted mt-1">
                            {partner.partnerCode ? `${partner.partnerCode} · ` : ""}
                            {partner.bookingCount} booking{partner.bookingCount === 1 ? "" : "s"}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </section>

                <section className={`${cardClass} p-4 space-y-3`}>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
                    <label className="space-y-1 lg:col-span-2">
                      <span className="font-label text-label-sm text-on-surface-muted">Search Listings</span>
                      <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by title, area, city, partner, category..."
                        className={fieldClass}
                      />
                    </label>

                    <label className="space-y-1">
                      <span className="font-label text-label-sm text-on-surface-muted">Partner</span>
                      <select
                        value={partnerFilter}
                        onChange={(e) => setPartnerFilter(e.target.value)}
                        className={fieldClass}
                      >
                        <option value="">All Partners ({data.partners.length})</option>
                        {data.partners.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.companyName} ({p.listingCount})
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="space-y-1">
                      <span className="font-label text-label-sm text-on-surface-muted">Category</span>
                      <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className={fieldClass}
                      >
                        <option value="">All Categories</option>
                        {data.filters.categories.map((cat) => (
                          <option key={cat.slug} value={cat.slug}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="space-y-1">
                      <span className="font-label text-label-sm text-on-surface-muted">City</span>
                      <select
                        value={cityFilter}
                        onChange={(e) => setCityFilter(e.target.value)}
                        className={fieldClass}
                      >
                        <option value="">All Cities</option>
                        {data.filters.cities.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border-subtle">
                    <div className="flex flex-wrap items-center gap-3">
                      <label className="inline-flex items-center gap-2 font-body text-body-sm cursor-pointer">
                        <input
                          type="checkbox"
                          checked={availabilityFilter === "available"}
                          onChange={(e) => setAvailabilityFilter(e.target.checked ? "available" : "all")}
                        />
                        <span>Available now only</span>
                      </label>
                      {hasListingFilters ? (
                        <button
                          type="button"
                          onClick={() => {
                            setSearch("");
                            setPartnerFilter("");
                            setCategoryFilter("");
                            setCityFilter("");
                            setAvailabilityFilter("all");
                          }}
                          className={btnTable}
                        >
                          Clear Filters
                        </button>
                      ) : null}
                    </div>
                    <p className="font-body text-body-sm text-on-surface-muted">
                      Showing <strong>{filteredListings.length}</strong> of {data.listings.length} approved listings
                    </p>
                  </div>
                </section>

                <section className="space-y-3">
                  {filteredListings.length === 0 ? (
                    <div className={`${cardClass} p-10 text-center space-y-2`}>
                      <p className="font-title text-title-md">No matching partner listings</p>
                      <p className="font-body text-body-sm text-on-surface-muted">
                        Try adjusting your partner, category, or city filters.
                      </p>
                    </div>
                  ) : (
                    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                      {filteredListings.map((listing) => (
                        <article key={listing.id} className={`${cardClass} overflow-hidden flex flex-col`}>
                          <div className="relative h-44 bg-surface-subtle">
                            {listing.image ? (
                              <img
                                src={listing.image}
                                alt={listing.title}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="h-full w-full flex items-center justify-center text-on-surface-muted font-label text-label-sm">
                                No image
                              </div>
                            )}
                            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-sidebar-bg/90 text-adpinz-yellow font-label text-caption">
                              {listing.partnerName}
                            </span>
                            <span
                              className={`absolute top-3 right-3 ${statusChip(
                                listing.available ? "AVAILABLE" : "BOOKED"
                              )}`}
                            >
                              {listing.available ? "Available" : "Booked"}
                            </span>
                          </div>

                          <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                            <div className="space-y-1.5">
                              <div className="flex flex-wrap items-center gap-1.5 text-caption text-on-surface-muted font-label">
                                <span>{listing.categoryName}</span>
                                {listing.subcategoryName ? <span>· {listing.subcategoryName}</span> : null}
                                <span>· {listing.genre}</span>
                              </div>
                              <h3 className="font-title text-title-md leading-snug">{listing.title}</h3>
                              <p className="font-body text-body-sm text-on-surface-muted">
                                {listing.area}, {listing.city}
                              </p>
                              <p className="font-body text-caption text-on-surface-muted">
                                {listing.dimensions} · {listing.illumination}
                              </p>
                            </div>

                            <div className="pt-3 border-t border-border-subtle flex items-center justify-between gap-3">
                              <div>
                                <p className="font-label text-caption text-on-surface-muted">Monthly Rate</p>
                                <p className="font-title text-title-md tabular-nums">{inr(listing.price)} / mo</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <a
                                  href={`/services/${listing.slug}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className={btnTable}
                                >
                                  Preview
                                </a>
                                <button
                                  type="button"
                                  onClick={() => openBookModal(listing)}
                                  className={btnPrimary}
                                >
                                  Book Listing
                                </button>
                              </div>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              </>
            ) : null}

            {view === "bookings" ? (
              <div className="space-y-4">
                <section className={`${cardClass} p-4 flex flex-wrap items-end gap-3`}>
                  <label className="space-y-1 min-w-[220px] flex-1">
                    <span className="font-label text-label-sm text-on-surface-muted">Search Bookings</span>
                    <input
                      value={bookingSearch}
                      onChange={(e) => setBookingSearch(e.target.value)}
                      placeholder="Search campaign, brand, listing, partner or invoice..."
                      className={fieldClass}
                    />
                  </label>
                  <label className="space-y-1 min-w-[190px]">
                    <span className="font-label text-label-sm text-on-surface-muted">Partner</span>
                    <select
                      value={bookingPartnerFilter}
                      onChange={(e) => setBookingPartnerFilter(e.target.value)}
                      className={fieldClass}
                    >
                      <option value="">All Partners</option>
                      {data.partners.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.companyName}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="space-y-1 min-w-[160px]">
                    <span className="font-label text-label-sm text-on-surface-muted">Status</span>
                    <select
                      value={bookingStatusFilter}
                      onChange={(e) => setBookingStatusFilter(e.target.value)}
                      className={fieldClass}
                    >
                      <option value="ALL">All Statuses</option>
                      {["PENDING", "CONFIRMED", "IN_EXECUTION", "COMPLETED", "CANCELLED"].map((st) => (
                        <option key={st} value={st}>
                          {st.replace(/_/g, " ")}
                        </option>
                      ))}
                    </select>
                  </label>
                  {(bookingSearch || bookingPartnerFilter || bookingStatusFilter !== "ALL") ? (
                    <button
                      type="button"
                      onClick={() => {
                        setBookingSearch("");
                        setBookingPartnerFilter("");
                        setBookingStatusFilter("ALL");
                      }}
                      className={btnSecondary}
                    >
                      Clear Filters
                    </button>
                  ) : null}
                </section>

                <div className={`${cardClass} overflow-hidden`}>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-surface-subtle border-b border-border">
                        <tr>
                          {["Campaign & Invoice", "Partner", "Listing", "Dates", "Amount", "Status", "Actions"].map((heading) => (
                            <th key={heading} className={tableHeadClass}>{heading}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-subtle">
                        {filteredBookings.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="px-4 py-8 text-on-surface-muted">
                              No bookings found. Go to Dashboard &amp; Listings to book inventory for your clients.
                            </td>
                          </tr>
                        ) : (
                          filteredBookings.map((booking) => (
                            <tr key={booking.id} className="hover:bg-surface-subtle/40">
                              <td className="px-4 py-3">
                                <p className="font-label text-label-md">{booking.campaignName}</p>
                                <p className="font-body text-caption text-on-surface-muted">
                                  {booking.invoiceNumber}{booking.brandName ? ` · ${booking.brandName}` : ""}
                                </p>
                              </td>
                              <td className="px-4 py-3">
                                <p className="font-label text-label-sm">{booking.partner}</p>
                                {booking.partnerCode ? (
                                  <p className="font-body text-caption text-on-surface-muted">{booking.partnerCode}</p>
                                ) : null}
                              </td>
                              <td className="px-4 py-3">
                                <p className="font-body text-body-sm">{booking.listingTitle}</p>
                                <p className="font-body text-caption text-on-surface-muted">
                                  {booking.listingArea}, {booking.listingCity}
                                </p>
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap font-body text-body-sm">
                                {fmtDate(booking.startDate)} – {fmtDate(booking.endDate)}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap tabular-nums">
                                <p className="font-label text-label-md">{inr(booking.totalAmount)}</p>
                                <p className="font-body text-caption text-on-surface-muted">{booking.paymentStatus}</p>
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap">
                                <span className={statusChip(booking.status)}>{booking.status}</span>
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap">
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedBooking(booking)}
                                    className={btnTablePrimary}
                                  >
                                    Details
                                  </button>
                                  <a
                                    href={`/api/invoices/${booking.id}?download=1`}
                                    className={btnTable}
                                  >
                                    Invoice
                                  </a>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : null}

            {view === "partners" ? (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {data.partners.map((partner) => (
                  <div key={partner.id} className={`${cardClass} p-5 flex flex-col justify-between gap-4`}>
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="font-title text-title-lg">{partner.companyName}</h2>
                        <span className={statusChip("ACTIVE")}>Active</span>
                      </div>
                      <p className="font-body text-body-sm text-on-surface-muted">
                        {partner.primaryCategory} · {partner.city}
                      </p>
                      {partner.partnerCode ? (
                        <p className="font-body text-caption text-on-surface-muted">Code: {partner.partnerCode}</p>
                      ) : null}
                      <div className="grid grid-cols-2 gap-2 pt-2">
                        <div className="rounded bg-surface-subtle p-2.5">
                          <p className="font-label text-caption text-on-surface-muted">Listings</p>
                          <p className="font-title text-title-md tabular-nums">{partner.listingCount}</p>
                        </div>
                        <div className="rounded bg-surface-subtle p-2.5">
                          <p className="font-label text-caption text-on-surface-muted">Your Bookings</p>
                          <p className="font-title text-title-md tabular-nums">{partner.bookingCount}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={`${basePrefix}/dashboard?partner=${partner.id}`}
                        className={btnPrimary}
                      >
                        View &amp; Book Listings
                      </Link>
                      <button
                        type="button"
                        onClick={() => switchPartner(partner.slug)}
                        className={btnSecondary}
                      >
                        Switch Workspace
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            {view === "notifications" ? (
              <div className="space-y-3">
                {data.notifications.length === 0 ? (
                  <div className={`${cardClass} p-6 text-on-surface-muted`}>No notifications yet.</div>
                ) : (
                  data.notifications.map((item) => (
                    <div key={item.id} className={`${cardClass} p-4`}>
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-title text-title-md">{item.title}</p>
                        <span className="font-body text-caption text-on-surface-muted">{fmtDate(item.createdAt)}</span>
                      </div>
                      <p className="font-body text-body-sm text-on-surface-muted mt-1">{item.body}</p>
                    </div>
                  ))
                )}
              </div>
            ) : null}

            {view === "profile" ? (
              <DashboardProfileSecurity
                name={data.user.name}
                email={data.user.email}
                phone={data.user.phone || null}
                phoneVerified={Boolean(data.user.phoneVerified)}
                roleLabel="Agent"
                extraInfo={
                  data.partners.length
                    ? `Connected Partners (${data.partners.length}): ${data.partners.map((p) => p.companyName).join(", ")}`
                    : undefined
                }
                activities={data.authActivities || []}
              />
            ) : null}

            {view === "availability" ? (
              <div className="grid md:grid-cols-2 gap-4">
                {data.listings.map((listing) => (
                  <div key={listing.id} className={`${cardClass} p-4 flex flex-col justify-between gap-3`}>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-caption text-on-surface-muted">{listing.partnerName}</span>
                        <span className={statusChip(listing.available ? "AVAILABLE" : "BOOKED")}>
                          {listing.available ? "Available" : "Booked"}
                        </span>
                      </div>
                      <p className="font-title text-title-md">{listing.title}</p>
                      <p className="font-body text-body-sm text-on-surface-muted">
                        {listing.area}, {listing.city} · {inr(listing.price)} / mo
                      </p>
                      {listing.bookedRanges.length > 0 ? (
                        <div className="pt-1 space-y-0.5">
                          <p className="font-label text-caption text-on-surface-muted">Booked / Blocked Windows:</p>
                          {listing.bookedRanges.slice(0, 3).map((range, idx) => (
                            <p key={idx} className="font-body text-caption text-on-surface-muted">
                              • {fmtDate(range.startDate)} – {fmtDate(range.endDate)} ({range.status})
                            </p>
                          ))}
                        </div>
                      ) : (
                        <p className="font-body text-caption text-on-surface-muted">Open for upcoming dates.</p>
                      )}
                    </div>
                    <div className="flex justify-end">
                      <button type="button" onClick={() => openBookModal(listing)} className={btnPrimary}>
                        Book Listing
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </main>
        </div>
      </div>

      {bookingListing ? (
        <div
          className="fixed inset-0 z-50 bg-sidebar-bg/60 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Book partner listing"
          onClick={(e) => {
            if (e.target === e.currentTarget && !bookingBusy) setBookingListing(null);
          }}
        >
          <div className="bg-surface border border-border rounded-xl shadow-2xl max-w-xl w-full max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-border bg-surface-subtle flex items-start justify-between gap-4">
              <div>
                <p className="font-label text-caption uppercase tracking-wider text-on-surface-muted">
                  Agent Direct Booking · {bookingListing.partnerName}
                </p>
                <h2 className="font-headline text-headline-md mt-0.5">{bookingListing.title}</h2>
                <p className="font-body text-body-sm text-on-surface-muted">
                  {bookingListing.area}, {bookingListing.city} · {inr(bookingListing.price)} / mo
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBookingListing(null)}
                className="w-9 h-9 rounded-lg hover:bg-surface inline-flex items-center justify-center"
                aria-label="Close modal"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {bookingSuccess ? (
              <div className="p-6 space-y-4">
                <div className="rounded-lg bg-adpinz-yellow-soft/60 border border-adpinz-yellow p-4 space-y-1">
                  <p className="font-title text-title-md">Booking Created Successfully</p>
                  <p className="font-body text-body-sm">
                    <strong>{bookingSuccess.listingTitle}</strong> ({bookingSuccess.partnerName})
                  </p>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    Invoice: <strong>{bookingSuccess.invoiceNumber}</strong> · Total:{" "}
                    <strong>{inr(bookingSuccess.totalAmount)}</strong> · Status: {bookingSuccess.status}
                  </p>
                </div>
                <div className="flex flex-wrap justify-end gap-2">
                  <a
                    href={`/api/invoices/${bookingSuccess.bookingId}`}
                    target="_blank"
                    rel="noreferrer"
                    className={btnSecondary}
                  >
                    View PDF
                  </a>
                  <a href={bookingSuccess.invoiceUrl} className={btnPrimary}>
                    Download Invoice (PDF)
                  </a>
                  <Link
                    href={`${basePrefix}/bookings`}
                    onClick={() => setBookingListing(null)}
                    className={btnSecondary}
                  >
                    View My Bookings
                  </Link>
                  <button type="button" onClick={() => setBookingListing(null)} className={btnSecondary}>
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submitBooking} className="flex-1 overflow-y-auto p-6 space-y-4">
                {bookingListing.bookedRanges.length > 0 ? (
                  <div className="rounded-lg border border-border bg-surface-subtle p-3 space-y-1">
                    <p className="font-label text-caption text-on-surface-muted">Existing Booked / Blocked Dates:</p>
                    <p className="font-body text-caption text-on-surface-muted">
                      {bookingListing.bookedRanges
                        .slice(0, 4)
                        .map((r) => `${fmtDate(r.startDate)} – ${fmtDate(r.endDate)}`)
                        .join(" · ")}
                    </p>
                  </div>
                ) : null}

                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="space-y-1 sm:col-span-2">
                    <span className="font-label text-label-sm">Campaign Name</span>
                    <input
                      required
                      value={campaignName}
                      onChange={(e) => setCampaignName(e.target.value)}
                      placeholder="e.g., Festive Launch Hoarding Campaign"
                      className={fieldClass}
                    />
                  </label>
                  <label className="space-y-1 sm:col-span-2">
                    <span className="font-label text-label-sm">Client / Brand Name</span>
                    <input
                      required
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="e.g., Apex Retail Pvt Ltd"
                      className={fieldClass}
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-label text-label-sm">Start Date</span>
                    <input
                      required
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className={fieldClass}
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-label text-label-sm">Duration (Months)</span>
                    <select
                      value={durationMonths}
                      onChange={(e) => setDurationMonths(Number(e.target.value))}
                      className={fieldClass}
                    >
                      {[1, 2, 3, 4, 6, 9, 12].map((m) => (
                        <option key={m} value={m}>
                          {m} Month{m === 1 ? "" : "s"} (ends {computeEndDate(startDate, m)})
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="space-y-1 sm:col-span-2">
                    <span className="font-label text-label-sm">Payment Mode</span>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value as typeof paymentMethod)}
                      className={fieldClass}
                    >
                      <option value="PO_NEFT">PO / NEFT (Pending Settlement)</option>
                      <option value="UPI">UPI (Instant Confirmation)</option>
                      <option value="CARD">Card (Instant Confirmation)</option>
                      <option value="NETBANKING">Net Banking (Instant Confirmation)</option>
                    </select>
                  </label>
                  <label className="space-y-1 sm:col-span-2">
                    <span className="font-label text-label-sm">Booking Notes (Optional)</span>
                    <textarea
                      value={bookingNotes}
                      onChange={(e) => setBookingNotes(e.target.value)}
                      rows={2}
                      placeholder="Client contact, PO reference, or mounting instructions..."
                      className="w-full rounded border border-border bg-surface px-3 py-2 font-body text-body-sm"
                    />
                  </label>
                </div>

                <div className="rounded-lg border border-border bg-surface-subtle p-4 space-y-1.5">
                  <div className="flex justify-between font-body text-body-sm">
                    <span>
                      Subtotal ({inr(bookingListing.price)} × {durationMonths} mo)
                    </span>
                    <span className="tabular-nums">{inr(modalPricing.subtotal)}</span>
                  </div>
                  <div className="flex justify-between font-body text-body-sm text-on-surface-muted">
                    <span>GST ({data.gstRate}%)</span>
                    <span className="tabular-nums">{inr(modalPricing.gstAmount)}</span>
                  </div>
                  <div className="flex justify-between font-title text-title-md pt-2 border-t border-border">
                    <span>Grand Total</span>
                    <span className="tabular-nums">{inr(modalPricing.totalAmount)}</span>
                  </div>
                </div>

                {bookingError ? <p className="text-danger font-body text-body-sm">{bookingError}</p> : null}

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    disabled={bookingBusy}
                    onClick={() => setBookingListing(null)}
                    className={btnSecondary}
                  >
                    Cancel
                  </button>
                  <button type="submit" disabled={bookingBusy} className={btnPrimary}>
                    {bookingBusy ? "Booking…" : "Confirm Booking"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      ) : null}

      {selectedBooking ? (
        <div
          className="fixed inset-0 z-50 bg-sidebar-bg/60 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Booking details"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedBooking(null);
          }}
        >
          <div className="bg-surface border border-border rounded-xl shadow-2xl max-w-2xl w-full overflow-hidden">
            <div className="px-6 py-4 border-b border-border bg-surface-subtle flex items-start justify-between gap-4">
              <div>
                <p className="font-label text-caption text-on-surface-muted">
                  Booking #{selectedBooking.id.slice(-8).toUpperCase()} · {selectedBooking.invoiceNumber}
                </p>
                <h2 className="font-headline text-headline-md mt-0.5">{selectedBooking.campaignName}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="w-9 h-9 rounded-lg hover:bg-surface inline-flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-3 text-body-sm">
                <div className="border border-border rounded-lg p-3 space-y-1">
                  <p className="font-label text-caption text-on-surface-muted">Channel Partner</p>
                  <p className="font-title text-title-md">{selectedBooking.partner}</p>
                  <p className="text-on-surface-muted">{selectedBooking.partnerCode || "Partner"}</p>
                </div>
                <div className="border border-border rounded-lg p-3 space-y-1">
                  <p className="font-label text-caption text-on-surface-muted">Media Listing</p>
                  <p className="font-title text-title-md">{selectedBooking.listingTitle}</p>
                  <p className="text-on-surface-muted">
                    {selectedBooking.listingArea}, {selectedBooking.listingCity}
                  </p>
                </div>
                <div className="border border-border rounded-lg p-3 space-y-1">
                  <p className="font-label text-caption text-on-surface-muted">Campaign Dates</p>
                  <p className="font-label text-label-md">
                    {fmtDate(selectedBooking.startDate)} – {fmtDate(selectedBooking.endDate)}
                  </p>
                  {selectedBooking.brandName ? (
                    <p className="text-on-surface-muted">Client / Brand: {selectedBooking.brandName}</p>
                  ) : null}
                </div>
                <div className="border border-border rounded-lg p-3 space-y-1">
                  <p className="font-label text-caption text-on-surface-muted">Status &amp; Payment</p>
                  <div className="flex flex-wrap gap-1.5">
                    <span className={statusChip(selectedBooking.status)}>{selectedBooking.status}</span>
                    <span className={statusChip(selectedBooking.paymentStatus)}>{selectedBooking.paymentStatus}</span>
                  </div>
                  <p className="text-on-surface-muted">
                    Method: {selectedBooking.paymentMethod}
                    {selectedBooking.transactionId ? ` · ${selectedBooking.transactionId}` : ""}
                  </p>
                </div>
              </div>

              <div className="border border-border rounded-lg p-4 grid grid-cols-3 gap-3 bg-surface-subtle/50">
                <div>
                  <p className="font-label text-caption text-on-surface-muted">Subtotal</p>
                  <p className="font-title text-title-md tabular-nums">{inr(selectedBooking.subtotal)}</p>
                </div>
                <div>
                  <p className="font-label text-caption text-on-surface-muted">GST</p>
                  <p className="font-title text-title-md tabular-nums">{inr(selectedBooking.gstAmount)}</p>
                </div>
                <div>
                  <p className="font-label text-caption text-on-surface-muted">Grand Total</p>
                  <p className="font-title text-title-md tabular-nums">{inr(selectedBooking.totalAmount)}</p>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-border bg-surface-subtle flex justify-end gap-2">
              <a
                href={`/api/invoices/${selectedBooking.id}`}
                target="_blank"
                rel="noreferrer"
                className={btnSecondary}
              >
                View PDF
              </a>
              <a href={`/api/invoices/${selectedBooking.id}?download=1`} className={btnPrimary}>
                Download Invoice (PDF)
              </a>
              <button type="button" onClick={() => setSelectedBooking(null)} className={btnSecondary}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
