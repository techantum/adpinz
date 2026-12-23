"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { statusChip } from "@/components/portal/AdminChrome";
import { btnPrimary, cardClass, tableHeadClass } from "@/components/portal/buttons";
import { inr } from "@/lib/format";

type Portal = {
  user: { name: string; email: string };
  partner: { companyName: string; slug: string; logoPath?: string | null; city: string };
  stats: { partners: number; listings: number; upcoming: number; active: number; completed: number };
  listings: { id: string; slug: string; title: string; city: string; area: string; price: number; image: string; category: string }[];
  bookings: { id: string; partner: string; listingTitle: string; listingCity: string; startDate: string; endDate: string; totalAmount: number; status: string; paymentStatus: string }[];
  partners: { id: string; companyName: string; slug: string; logoPath?: string | null; city: string; primaryCategory: string; href: string }[];
  notifications: { id: string; title: string; body: string; createdAt: string }[];
};

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/listings", label: "Browse Listings", icon: "layers" },
  { href: "/listings?category=indoor", label: "Indoor", icon: "apartment" },
  { href: "/listings?category=outdoor", label: "Outdoor", icon: "featured_video" },
  { href: "/listings?category=digital", label: "Digital", icon: "laptop_mac" },
  { href: "/calendar", label: "Availability", icon: "date_range" },
  { href: "/bookings", label: "My Bookings", icon: "event_available" },
  { href: "/my-partners", label: "My Partners", icon: "handshake" },
  { href: "/notifications", label: "Notifications", icon: "notifications" },
  { href: "/profile", label: "Profile", icon: "person" },
];

export function AgentWorkspace({ view }: { view: "dashboard" | "bookings" | "partners" | "notifications" | "profile" | "availability" }) {
  const pathname = usePathname();
  const [data, setData] = useState<Portal | null>(null);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetch("/api/agent/portal")
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error || "Unable to load Agent workspace.");
        setData(payload);
      })
      .catch((err: Error) => setError(err.message));
  }, []);

  async function switchPartner(slug: string) {
    const response = await fetch("/api/session/partner-switch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    });
    const payload = await response.json();
    if (payload.href) window.location.href = payload.href;
  }

  if (error) return <p className="p-8 text-danger">{error}</p>;
  if (!data) return <p className="p-8">Loading Agent workspace...</p>;

  return (
    <div className="bg-canvas-bg text-on-surface font-body antialiased">
      <div className="min-h-screen flex relative">
        {open ? <button type="button" className="fixed inset-0 bg-sidebar-bg/50 z-30 lg:hidden" aria-label="Close navigation" onClick={() => setOpen(false)} /> : null}
        <aside className={`fixed lg:sticky inset-y-0 left-0 z-40 w-[248px] shrink-0 bg-sidebar-bg text-sidebar-text h-screen flex flex-col border-r border-sidebar-border lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`} aria-label="Agent Sidebar">
          <div className="px-5 pt-5 pb-4 border-b border-sidebar-border">
            <p className="font-headline text-headline-lg text-adpinz-yellow tracking-tight">adpinz</p>
            <p className="font-label text-label-sm text-sidebar-muted mt-1">Agent Workspace</p>
            <p className="font-label text-label-md mt-2">{data.partner.companyName}</p>
          </div>
          <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-1.5">
            {nav.map((item) => {
              const active = pathname === item.href.split("?")[0] || (item.href === "/dashboard" && (pathname === "/" || pathname === "/dashboard"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded font-label text-label-lg transition-colors duration-state-change ${
                    active ? "bg-adpinz-yellow text-on-adpinz-yellow" : "text-sidebar-text hover:bg-sidebar-surface"
                  }`}
                >
                  <span className={`material-symbols-outlined text-[20px] ${active ? "" : "text-sidebar-muted"}`}>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
          {data.partners.length > 1 ? (
            <div className="px-3 py-4 border-t border-sidebar-border space-y-2">
              <p className="px-3 font-label text-label-sm text-sidebar-muted">Switch Partner</p>
              {data.partners.map((partner) => (
                <button
                  key={partner.id}
                  type="button"
                  onClick={() => switchPartner(partner.slug)}
                  className="block w-full text-left px-3 py-2 rounded hover:bg-sidebar-surface font-label text-label-md"
                >
                  {partner.companyName}
                </button>
              ))}
            </div>
          ) : null}
        </aside>
        <div className="flex-1 flex flex-col min-w-0">
          <header className="min-h-[72px] bg-surface border-b border-border px-page-margin flex items-center justify-between gap-4 sticky top-0 z-20">
            <div className="flex items-center gap-3 min-w-0">
              <button type="button" aria-label="Toggle navigation" onClick={() => setOpen((value) => !value)} className="inline-flex items-center justify-center w-10 h-10 rounded hover:bg-surface-subtle text-on-surface">
                <span className="material-symbols-outlined text-[22px]">menu</span>
              </button>
              <div>
                <p className="font-label text-caption text-on-surface-muted">Current Partner</p>
                <h1 className="font-headline text-headline-lg text-on-surface">{data.partner.companyName}</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-sidebar-bg text-adpinz-yellow inline-flex items-center justify-center font-label text-label-sm">{data.user.name.slice(0, 2).toUpperCase()}</span>
              <span className="hidden md:flex flex-col">
                <span className="font-title text-title-md text-on-surface leading-tight">{data.user.name}</span>
                <span className="font-body text-body-sm text-on-surface-muted leading-tight">Agent</span>
              </span>
            </div>
          </header>
          <main className="flex-1 p-page-margin space-y-6">

        {view === "dashboard" ? (
          <>
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {[
                ["My Partners", data.stats.partners],
                ["Available Listings", data.stats.listings],
                ["Upcoming Bookings", data.stats.upcoming],
                ["Active Bookings", data.stats.active],
              ].map(([label, value]) => (
                <div key={String(label)} className={`${cardClass} p-4`}>
                  <p className="font-label text-caption text-on-surface-muted">{label}</p>
                  <p className="font-display text-headline-md mt-1">{value}</p>
                </div>
              ))}
            </div>
            <section className="space-y-3">
              <h2 className="font-title text-title-lg">Available listings</h2>
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {data.listings.slice(0, 6).map((listing) => (
                  <Link key={listing.id} href={`/listings/${listing.slug}`} className={`${cardClass} overflow-hidden`}>
                    <img src={listing.image} alt="" className="h-36 w-full object-cover" />
                    <div className="p-4">
                      <p className="font-title text-title-md">{listing.title}</p>
                      <p className="font-body text-body-sm text-on-surface-muted">{listing.area}, {listing.city}</p>
                      <p className="font-title text-title-md mt-1">{inr(listing.price)} / mo</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </>
        ) : null}

        {view === "bookings" ? (
          <div className={`${cardClass} overflow-hidden`}>
            <table className="w-full text-left">
              <thead className="bg-surface-subtle">
                <tr>
                  {["Booking", "Partner", "Listing", "Dates", "Amount", "Status"].map((heading) => (
                    <th key={heading} className={tableHeadClass}>{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.bookings.map((booking) => (
                  <tr key={booking.id} className="border-t border-border">
                    <td className="px-4 py-3 font-label text-label-md">{booking.id.slice(-8)}</td>
                    <td className="px-4 py-3">{booking.partner}</td>
                    <td className="px-4 py-3">{booking.listingTitle}</td>
                    <td className="px-4 py-3">{booking.startDate.slice(0, 10)} – {booking.endDate.slice(0, 10)}</td>
                    <td className="px-4 py-3">{inr(booking.totalAmount)}</td>
                    <td className="px-4 py-3"><span className={statusChip(booking.status)}>{booking.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {view === "partners" ? (
          <div className="grid md:grid-cols-2 gap-4">
            {data.partners.map((partner) => (
              <div key={partner.id} className={`${cardClass} p-5 space-y-2`}>
                <h2 className="font-title text-title-lg">{partner.companyName}</h2>
                <p className="font-body text-body-sm text-on-surface-muted">{partner.primaryCategory} · {partner.city}</p>
                <p><span className={statusChip("Active")}>Active</span></p>
                <button type="button" onClick={() => switchPartner(partner.slug)} className={btnPrimary}>
                  Open Workspace
                </button>
              </div>
            ))}
          </div>
        ) : null}

        {view === "notifications" ? (
          <div className="space-y-3">
            {data.notifications.map((item) => (
              <div key={item.id} className={`${cardClass} p-4`}>
                <p className="font-title text-title-md">{item.title}</p>
                <p className="font-body text-body-sm text-on-surface-muted mt-1">{item.body}</p>
              </div>
            ))}
          </div>
        ) : null}

        {view === "profile" ? (
          <div className={`${cardClass} p-6 space-y-2`}>
            <p className="font-title text-title-lg">{data.user.name}</p>
            <p>{data.user.email}</p>
          </div>
        ) : null}

        {view === "availability" ? (
          <div className="grid md:grid-cols-2 gap-4">
            {data.listings.map((listing) => (
              <Link key={listing.id} href={`/listings/${listing.slug}`} className={`${cardClass} p-4`}>
                <p className="font-title text-title-md">{listing.title}</p>
                <p className="font-body text-body-sm text-on-surface-muted">Check live availability on the listing.</p>
              </Link>
            ))}
          </div>
        ) : null}
          </main>
        </div>
      </div>
    </div>
  );
}
