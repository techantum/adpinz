"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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
  ["/dashboard", "Dashboard"],
  ["/listings", "Browse Listings"],
  ["/listings?category=indoor", "Indoor"],
  ["/listings?category=outdoor", "Outdoor"],
  ["/listings?category=digital", "Digital"],
  ["/calendar", "Availability"],
  ["/bookings", "My Bookings"],
  ["/my-partners", "My Partners"],
  ["/notifications", "Notifications"],
  ["/profile", "Profile"],
];

export function AgentWorkspace({ view }: { view: "dashboard" | "bookings" | "partners" | "notifications" | "profile" | "availability" }) {
  const [data, setData] = useState<Portal | null>(null);
  const [error, setError] = useState("");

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
    <div className="min-h-screen flex bg-canvas-bg text-on-surface">
      <aside className="w-[248px] shrink-0 bg-sidebar-bg text-sidebar-text min-h-screen p-4 space-y-4">
        <div>
          <p className="font-display text-headline-md text-adpinz-yellow">adpinz</p>
          <p className="font-label text-caption text-sidebar-muted mt-1">Agent Workspace</p>
          <p className="font-label text-label-md mt-2">{data.partner.companyName}</p>
        </div>
        <nav className="space-y-1">
          {nav.map(([href, label]) => (
            <Link key={href} href={href} className="block px-3 py-2 rounded hover:bg-sidebar-surface font-label text-label-lg">
              {label}
            </Link>
          ))}
        </nav>
        {data.partners.length > 1 ? (
          <div className="pt-4 border-t border-sidebar-border space-y-2">
            <p className="font-label text-caption text-sidebar-muted">Switch Partner</p>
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
      <main className="flex-1 p-6 space-y-6">
        <div>
          <p className="font-label text-caption text-on-surface-muted">Current Partner</p>
          <h1 className="font-display text-headline-lg">{data.partner.companyName}</h1>
        </div>

        {view === "dashboard" ? (
          <>
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {[
                ["My Partners", data.stats.partners],
                ["Available Listings", data.stats.listings],
                ["Upcoming Bookings", data.stats.upcoming],
                ["Active Bookings", data.stats.active],
              ].map(([label, value]) => (
                <div key={String(label)} className="rounded-xl border border-border bg-surface p-4">
                  <p className="font-label text-caption text-on-surface-muted">{label}</p>
                  <p className="font-display text-headline-md mt-1">{value}</p>
                </div>
              ))}
            </div>
            <section className="space-y-3">
              <h2 className="font-title text-title-lg">Available listings</h2>
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {data.listings.slice(0, 6).map((listing) => (
                  <Link key={listing.id} href={`/listings/${listing.slug}`} className="rounded-xl border border-border bg-surface overflow-hidden">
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
          <div className="rounded-xl border border-border bg-surface overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-surface-subtle">
                <tr>
                  {["Booking", "Partner", "Listing", "Dates", "Amount", "Status"].map((heading) => (
                    <th key={heading} className="px-4 py-3 font-label text-label-sm">{heading}</th>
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
                    <td className="px-4 py-3">{booking.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {view === "partners" ? (
          <div className="grid md:grid-cols-2 gap-4">
            {data.partners.map((partner) => (
              <div key={partner.id} className="rounded-xl border border-border bg-surface p-5 space-y-2">
                <h2 className="font-title text-title-lg">{partner.companyName}</h2>
                <p className="font-body text-body-sm text-on-surface-muted">{partner.primaryCategory} · {partner.city}</p>
                <p className="font-label text-label-sm text-success">Active</p>
                <button type="button" onClick={() => switchPartner(partner.slug)} className="h-10 px-4 rounded bg-adpinz-yellow font-button text-on-adpinz-yellow">
                  Open Workspace
                </button>
              </div>
            ))}
          </div>
        ) : null}

        {view === "notifications" ? (
          <div className="space-y-3">
            {data.notifications.map((item) => (
              <div key={item.id} className="rounded-xl border border-border bg-surface p-4">
                <p className="font-title text-title-md">{item.title}</p>
                <p className="font-body text-body-sm text-on-surface-muted mt-1">{item.body}</p>
              </div>
            ))}
          </div>
        ) : null}

        {view === "profile" ? (
          <div className="rounded-xl border border-border bg-surface p-6 space-y-2">
            <p className="font-title text-title-lg">{data.user.name}</p>
            <p>{data.user.email}</p>
          </div>
        ) : null}

        {view === "availability" ? (
          <div className="grid md:grid-cols-2 gap-4">
            {data.listings.map((listing) => (
              <Link key={listing.id} href={`/listings/${listing.slug}`} className="rounded-xl border border-border bg-surface p-4">
                <p className="font-title text-title-md">{listing.title}</p>
                <p className="font-body text-body-sm text-on-surface-muted">Check live availability on the listing.</p>
              </Link>
            ))}
          </div>
        ) : null}
      </main>
    </div>
  );
}
