"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { inr } from "@/lib/format";
import { markAdpinzHydrated } from "@/components/stitch/hydration";
import { toInternalAdminPath } from "@/lib/portal-href";

type Portal = {
  user: { id: string; name: string; email: string };
  stats: {
    providers: number;
    pendingKyc: number;
    verifiedProviders: number;
    suspendedProviders: number;
    listings: number;
    pendingListings: number;
    liveListings: number;
    rejectedListings: number;
    bookings: number;
    gmv: number;
    commission: number;
    commissionRate: number;
    payoutsDue: number;
    unpaidBookings: number;
    cities: number;
    roles: number;
    genres: number;
    categories: number;
    templates: number;
    pages: number;
  };
  providers: Provider[];
  listings: Listing[];
  bookings: Booking[];
  genres: Genre[];
  categories: Category[];
  templates: Template[];
  roles: Role[];
  pages: CmsPage[];
  branding: Branding | null;
  settings: { gstRate: number; defaultCommission: number };
  categoryGmv: { name: string; amount: number; percent: number }[];
  cityStats: { city: string; units: number; agencies: number; gmv: number }[];
  analytics?: { activeUsers: number; sessions: number; pageViews: number } | null;
  integrations?: { resend: boolean; razorpay: boolean; places: boolean; recaptcha: boolean; recaptchaKeysPresent?: boolean; ga4: boolean; google: boolean };
};

type Provider = {
  id: string;
  companyName: string;
  partnerCode?: string;
  contactName: string;
  phone: string;
  email: string;
  gstNumber: string;
  city: string;
  primaryCategory: string;
  kycStatus: string;
  listings: number;
  bookings?: number;
  agents?: number;
  activeAgents?: number;
  slug?: string;
};

type Listing = {
  id: string;
  title: string;
  city: string;
  area: string;
  dimensions: string;
  illumination: string;
  price: number;
  approvalStatus: string;
  status: string;
  provider: string;
  genre: string;
  category: string;
  image: string;
};

type Booking = {
  id: string;
  campaignName: string;
  listingTitle: string;
  advertiser: string;
  city: string;
  provider: string;
  totalAmount: number;
  subtotal: number;
  commissionRate: number;
  paymentId: string;
  paymentStatus: string;
  payoutStatus: string;
  proofs: number;
  startDate: string;
  source?: string;
  channel?: string;
  agentName?: string;
  agentCode?: string;
};

type Genre = {
  id: string;
  name: string;
  slug: string;
  icon: string;
  category: string;
  categoryId: string;
  listings: number;
  webNav: boolean;
  providerEnabled: boolean;
  templateId: string;
};

type Category = {
  id: string;
  name: string;
  icon: string;
  isActive: boolean;
  listings: number;
  genres: { id: string; name: string; isActive: boolean }[];
};

type TemplateField = {
  key?: string;
  label?: string;
  type?: string;
  required?: boolean;
  filter?: boolean;
  options?: string | string[];
};

type Template = {
  id: string;
  name: string;
  genreId: string;
  genre: string;
  category: string;
  fields: TemplateField[];
};

type Permission = {
  id: string;
  moduleKey: string;
  canView: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canDelete: boolean;
};

type Role = {
  id: string;
  name: string;
  slug: string;
  description: string;
  accounts: number;
  isSystem: boolean;
  permissions: Permission[];
};

type CmsPage = {
  id: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  footerScripts: string | null;
  isPublished: boolean;
  sections: unknown;
};

type Branding = {
  phone: string;
  email: string;
  address: string;
  primaryColor: string;
  secondaryColor: string;
  fontHeading: string;
  fontBody: string;
  logoLightPath: string;
  logoDarkPath: string;
  faviconPath: string;
  socialLinks: unknown;
};

const MODULES: { id: string; group: string; name: string; desc: string }[] = [
  { id: "marketplace", group: "Discovery & Booking", name: "Explore Services & Rate Cards", desc: "Browse media genres, compare specs and reach" },
  { id: "cart_checkout", group: "Discovery & Booking", name: "Campaign Bag & Checkout", desc: "Add media slots, verify mobile at checkout and pay" },
  { id: "adv_dashboard", group: "Discovery & Booking", name: "Advertiser Campaigns Dashboard", desc: "Track campaigns, proof-of-play and invoices" },
  { id: "inventory_mgmt", group: "Provider Operations", name: "Inventory & Media Listings", desc: "Create hoardings, mall screens and digital packages" },
  { id: "calendar_avail", group: "Provider Operations", name: "Availability Calendar", desc: "Block dates, manage hold periods and slot conflicts" },
  { id: "enquiries_quotes", group: "Provider Operations", name: "Enquiries & Quotations", desc: "Respond to brand RFQs and issue formal quotes" },
  { id: "bookings_proof", group: "Provider Operations", name: "Bookings & Site Proof Upload", desc: "Confirm orders and upload geo-tagged mounting proofs" },
  { id: "partners_team", group: "Provider Operations", name: "Partner & Team Access", desc: "Invite sub-vendors and assign site managers" },
  { id: "kyc_moderation", group: "Super Admin Governance", name: "Provider KYC & Onboarding", desc: "Verify GST, PAN and approve new media agencies" },
  { id: "inventory_mod", group: "Super Admin Governance", name: "Inventory Moderation Queue", desc: "Audit submitted listings before marketplace publish" },
  { id: "escrow_payouts", group: "Super Admin Governance", name: "Escrow & Provider Payouts", desc: "Release vendor settlements and resolve disputes" },
  { id: "rbac_settings", group: "Super Admin Governance", name: "Roles, Features & Commission Rates", desc: "Manage RBAC permissions and category fee tiers" },
];

function esc(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function initials(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "AP"
  );
}

function compactInr(value: number) {
  if (value >= 100000) return `₹${(value / 100000).toFixed(2)}L`;
  return inr(value);
}

function setKpi(label: string, value: string) {
  const nodes = Array.from(document.querySelectorAll("main span, main p"));
  const lab = nodes.find((node) => node.textContent?.trim() === label);
  const host = lab?.closest("article") || lab?.parentElement?.parentElement;
  const display = host?.querySelector("[data-design-text-token='display-md']");
  if (display) display.textContent = value;
}

function sparklinePath(values: number[]) {
  const series = values.length ? values : [0, 0, 0, 0, 0, 0];
  const max = Math.max(...series, 1);
  const points = series.map((value, index) => {
    const x = series.length === 1 ? 0 : (index / (series.length - 1)) * 120;
    const y = 42 - (value / max) * 30;
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  const line = `M${points.join(" L")}`;
  return { line, fill: `${line} L120 48 L0 48 Z` };
}

function monthlySeries(bookings: Booking[], pick: (booking: Booking) => number) {
  const now = new Date();
  return [5, 4, 3, 2, 1, 0].map((offset) => {
    const month = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    return bookings
      .filter((booking) => {
        const date = new Date(booking.startDate);
        return date.getFullYear() === month.getFullYear() && date.getMonth() === month.getMonth();
      })
      .reduce((sum, booking) => sum + pick(booking), 0);
  });
}

function setVal(id: string, value: string) {
  const el = document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
  if (el) el.value = value;
}

function toast(message: string) {
  const box = document.getElementById("admin-toast") || document.getElementById("catalog-toast");
  const text = document.getElementById("admin-toast-text") || document.getElementById("catalog-toast-msg");
  if (!box || !text) {
    window.alert(message);
    return;
  }
  text.textContent = message;
  box.classList.remove("hidden");
  box.classList.add("flex");
  box.removeAttribute("hidden");
  window.setTimeout(() => {
    box.classList.add("hidden");
    box.classList.remove("flex");
  }, 2500);
}

function kycLabel(status: string) {
  if (status === "APPROVED") return "Verified";
  if (status === "SUSPENDED") return "Suspended";
  if (status === "REJECTED") return "Rejected";
  return "Pending KYC";
}

function inventoryLabel(status: string) {
  if (status === "APPROVED") return "Live";
  if (status === "REJECTED") return "Rejected";
  return "Pending Review";
}

function badgeClass(kind: "ok" | "warn" | "bad") {
  if (kind === "ok") return "inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm";
  if (kind === "bad") return "inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-subtle text-danger font-label text-label-sm";
  return "inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm";
}

function sectionEntries(sections: unknown) {
  if (!sections || typeof sections !== "object" || Array.isArray(sections)) return [] as { key: string; value: string }[];
  return Object.entries(sections as Record<string, unknown>).map(([key, value]) => ({
    key,
    value: typeof value === "string" ? value : JSON.stringify(value ?? ""),
  }));
}

export function AdminHydrator() {
  const pathname = toInternalAdminPath(usePathname());
  const router = useRouter();
  const portalRef = useRef<Portal | null>(null);
  const activeRoleId = useRef("");
  const activeTemplateId = useRef("");
  const activePageId = useRef("");

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let cancelled = false;

    async function requestJson(url: string, init?: RequestInit) {
      let response: Response;
      try {
        response = await fetch(url, { ...init, signal });
      } catch (error) {
        if ((error as Error).name === "AbortError") return null;
        throw error;
      }
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        window.alert(payload.error || "Unable to save this admin action.");
        return null;
      }
      return payload;
    }

    async function adminAction(body: Record<string, unknown>) {
      return requestJson("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    }

    async function reload() {
      const data = await requestJson("/api/admin/portal");
      if (!data || cancelled) return;
      portalRef.current = data as Portal;
      hydrate(data as Portal);
    }

    function hydrateChrome(data: Portal) {
      document.querySelectorAll("header [data-design-text-token='title-md']").forEach((node) => {
        if ((node.textContent || "").includes("Vikram") || node.closest("a[href='/select-role']")) {
          node.textContent = data.user.name;
        }
      });
      document.querySelectorAll("header .rounded-full.bg-sidebar-bg").forEach((node) => {
        if ((node.textContent || "").trim() === "SA") node.textContent = initials(data.user.name);
      });
      document.querySelectorAll("#app-sidebar a").forEach((link) => {
        const text = link.textContent || "";
        if (text.includes("Providers & KYC") || text.includes("Partners")) {
          const label = link.querySelector("[data-design-text-token='label-lg']") || link.querySelector("span:last-child");
          if (label && (label.textContent || "").includes("Providers")) label.textContent = "Partners";
          const icon = link.querySelector(".material-symbols-outlined");
          if (icon) icon.textContent = "handshake";
        }
        if (text.includes("Genres & Services")) {
          const label = link.querySelector("[data-design-text-token='label-lg']") || link.querySelector("span:last-child");
          if (label) label.textContent = "Categories";
          link.setAttribute("href", "/admin/catalog");
        }
        const badge = link.querySelector("span.tabular-nums");
        if (!badge) return;
        if (text.includes("Providers") || text.includes("Partners")) badge.textContent = String(data.stats.pendingKyc).padStart(2, "0");
        if (text.includes("Inventory")) badge.textContent = String(data.stats.pendingListings).padStart(2, "0");
      });
      const nav = document.querySelector("#app-sidebar nav");
      if (nav && !document.getElementById("admin-agents-nav") && !Array.from(nav.querySelectorAll("a")).some((link) => (link.textContent || "").includes("Agents"))) {
        const agentsLink = document.createElement("a");
        agentsLink.id = "admin-agents-nav";
        agentsLink.href = "/admin/agents";
        agentsLink.className = "flex items-center justify-between px-3 py-2.5 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change";
        agentsLink.innerHTML = `<span class="flex items-center gap-2.5"><span class="material-symbols-outlined text-[20px] text-sidebar-muted">groups</span><span>Agents</span></span>`;
        const providersLink = Array.from(nav.querySelectorAll("a")).find((link) => (link.getAttribute("href") || "").includes("/providers"));
        if (providersLink) providersLink.insertAdjacentElement("afterend", agentsLink);
        else nav.appendChild(agentsLink);
      }
      const kycCount = document.getElementById("sidebar-kyc-count");
      if (kycCount) kycCount.textContent = String(data.stats.pendingKyc).padStart(2, "0");
      document.querySelectorAll<HTMLAnchorElement>("#app-sidebar nav a").forEach((link) => {
        const href = toInternalAdminPath(link.getAttribute("href") || "");
        if (!href.startsWith("/admin/")) return;
        const active = pathname === href || pathname.startsWith(`${href}/`);
        const hasBadge = Boolean(link.querySelector("span.tabular-nums, span.rounded-full"));
        link.className = `flex items-center ${hasBadge ? "justify-between" : "gap-2.5"} px-3 py-2.5 rounded font-label text-label-lg transition-colors duration-state-change ${
          active ? "bg-adpinz-yellow text-on-adpinz-yellow" : "text-sidebar-text hover:bg-sidebar-surface"
        }`;
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
        const icon = link.querySelector(".material-symbols-outlined");
        if (icon) icon.classList.toggle("text-sidebar-muted", !active);
      });
    }

    function hydrateDashboard(data: Portal) {
      setKpi("Platform GMV (MTD)", compactInr(data.stats.gmv));
      setKpi("Commission Earned", compactInr(data.stats.commission));
      setKpi("Pending Approvals", String(data.stats.pendingKyc + data.stats.pendingListings));
      setKpi("Escrow Payouts Due", compactInr(data.stats.payoutsDue));
      const pendingHint = Array.from(document.querySelectorAll("main span")).find((node) =>
        /\d+\s+KYC/.test(node.textContent || "")
      );
      if (pendingHint) pendingHint.textContent = `${data.stats.pendingKyc} KYC · ${data.stats.pendingListings} Media`;
      const cities = document.querySelector("main [data-design-text-token='caption'] + span, main span.font-caption");
      const cityLine = Array.from(document.querySelectorAll("main span")).find((node) =>
        (node.textContent || "").includes("Verified Agencies")
      );
      if (cityLine) {
        cityLine.textContent = data.analytics
          ? `${data.stats.cities} Cities · ${data.stats.verifiedProviders} Verified Agencies · ${data.stats.liveListings} Active Media Units · ${data.analytics.sessions} GA4 sessions`
          : `${data.stats.cities} Cities · ${data.stats.verifiedProviders} Verified Agencies · ${data.stats.liveListings} Active Media Units`;
      }
      void cities;
      const banner = Array.from(document.querySelectorAll("main p")).find((node) =>
        (node.textContent || "").includes("awaiting Super Admin review")
      );
      if (banner) {
        banner.textContent = `${data.stats.pendingKyc} agency KYC application${data.stats.pendingKyc === 1 ? "" : "s"} and ${data.stats.pendingListings} new media listing${data.stats.pendingListings === 1 ? "" : "s"} are awaiting Super Admin review today.`;
      }

      const body = document.getElementById("governance-tbody");
      if (!body) return;
      const kycRows = data.providers
        .filter((provider) => provider.kycStatus !== "APPROVED")
        .slice(0, 3)
        .map(
          (provider) => `<tr data-type="kyc" class="h-14">
            <td class="px-4 py-3"><div class="flex flex-col"><span class="font-label text-label-md text-on-surface">${esc(provider.companyName)}</span><span class="font-body text-body-sm text-on-surface-muted">GSTIN ${esc(provider.gstNumber || "pending")}</span></div></td>
            <td class="px-4 py-3"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm">Provider KYC</span></td>
            <td class="px-4 py-3"><span class="font-body text-body-sm text-on-surface-muted">${esc(provider.city)}</span></td>
            <td class="px-4 py-3"><span class="font-body text-body-sm text-on-surface-muted tabular-nums">${esc(kycLabel(provider.kycStatus))}</span></td>
            <td class="px-4 py-3 text-right"><a href="/admin/providers" class="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-label text-label-sm">Review KYC</a></td>
          </tr>`
        );
      const listingRows = data.listings
        .filter((listing) => listing.approvalStatus !== "APPROVED")
        .slice(0, 3)
        .map(
          (listing) => `<tr data-type="inventory" class="h-14">
            <td class="px-4 py-3"><div class="flex flex-col"><span class="font-label text-label-md text-on-surface">${esc(listing.title)}</span><span class="font-body text-body-sm text-on-surface-muted">${esc(listing.provider)} · ${esc(listing.genre)}</span></div></td>
            <td class="px-4 py-3"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-label-sm">Inventory</span></td>
            <td class="px-4 py-3"><span class="font-body text-body-sm text-on-surface-muted">${esc(listing.city)}</span></td>
            <td class="px-4 py-3"><span class="font-body text-body-sm text-on-surface-muted tabular-nums">${esc(inventoryLabel(listing.approvalStatus))}</span></td>
            <td class="px-4 py-3 text-right"><a href="/admin/inventory" class="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm">Moderate</a></td>
          </tr>`
        );
      const batches = Array.from(document.querySelectorAll("main span")).find((node) => /\d+\s+Batches/.test(node.textContent || ""));
      if (batches) batches.textContent = `${data.stats.unpaidBookings} Batches`;
      const allTab = Array.from(document.querySelectorAll("main button, main span")).find((node) => /^All \(\d+\)$/.test((node.textContent || "").trim()));
      if (allTab) {
        const pending = data.stats.pendingKyc + data.stats.pendingListings + data.stats.unpaidBookings;
        allTab.textContent = `All (${pending})`;
      }
      const payoutRows = data.bookings
        .filter((booking) => booking.payoutStatus !== "Settled")
        .slice(0, 3)
        .map(
          (booking) => `<tr data-type="payout" class="h-14">
            <td class="px-4 py-3"><div class="flex flex-col"><span class="font-label text-label-md text-on-surface">${esc(booking.campaignName)}</span><span class="font-body text-body-sm text-on-surface-muted">${esc(booking.provider)}</span></div></td>
            <td class="px-4 py-3"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm">Payout</span></td>
            <td class="px-4 py-3"><span class="font-body text-body-sm text-on-surface-muted">${esc(booking.city)}</span></td>
            <td class="px-4 py-3"><span class="font-body text-body-sm text-on-surface-muted tabular-nums">${compactInr(booking.totalAmount)}</span></td>
            <td class="px-4 py-3 text-right"><a href="/admin/bookings" class="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm">Review</a></td>
          </tr>`
        );
      const rows = [...kycRows, ...listingRows, ...payoutRows];
      body.innerHTML = rows.length
        ? rows.join("")
        : `<tr><td class="px-4 py-4 font-body text-body-sm text-on-surface-muted" colspan="5">No pending governance items.</td></tr>`;

      document.querySelectorAll("main span").forEach((node) => {
        if (/↑ \+\d+%/.test(node.textContent || "")) node.textContent = "Live";
      });

      const categoryLabels: Record<string, string> = {
        Outdoor: "Outdoor & DOOH",
        Indoor: "Indoor (Malls, Airports)",
        Digital: "Digital & Influencer",
      };
      const categoryCard = Array.from(document.querySelectorAll("main h3")).find((node) => node.textContent?.trim() === "GMV by Media Category")?.closest("article");
      const categoryRows = categoryCard?.querySelectorAll(".space-y-3\\.5 > div, .space-y-3\\.5 > .space-y-1\\.5");
      const bars = categoryCard ? Array.from(categoryCard.querySelectorAll(".space-y-1\\.5")) : [];
      (data.categoryGmv || []).forEach((row, index) => {
        const block = bars[index];
        if (!block) return;
        const labels = block.querySelectorAll("span");
        if (labels[0]) labels[0].textContent = categoryLabels[row.name] || row.name;
        if (labels[1]) labels[1].textContent = `${compactInr(row.amount)} (${row.percent}%)`;
        const fill = block.querySelector<HTMLElement>(".h-full");
        if (fill) fill.style.width = `${Math.max(row.percent, row.amount ? 4 : 0)}%`;
      });
      void categoryRows;

      const cityList = Array.from(document.querySelectorAll("main h3")).find((node) => node.textContent?.trim() === "Top Performing Cities")?.closest("article")?.querySelector("ul");
      if (cityList) {
        cityList.innerHTML = (data.cityStats || []).length
          ? data.cityStats
              .map(
                (city) => `<li class="py-2.5 flex items-center justify-between">
                  <div><p class="font-label text-label-md text-on-surface">${esc(city.city)}</p><p class="font-body text-body-sm text-on-surface-muted">${city.units} active units · ${city.agencies} agencies</p></div>
                  <span class="font-label text-label-md text-on-surface tabular-nums">${compactInr(city.gmv)}</span>
                </li>`
              )
              .join("")
          : `<li class="py-2.5 font-body text-body-sm text-on-surface-muted">No city performance yet.</li>`;
      }

      const seriesByLabel: Record<string, number[]> = {
        "Platform GMV (MTD)": monthlySeries(data.bookings, (booking) => (booking.paymentStatus === "PAID" ? booking.totalAmount : 0)),
        "Commission Earned": monthlySeries(data.bookings, (booking) =>
          booking.paymentStatus === "PAID" ? Math.round(booking.totalAmount * (data.stats.commissionRate / 100)) : 0
        ),
        "Pending Approvals": monthlySeries(data.bookings, () => 1),
        "Escrow Payouts Due": monthlySeries(data.bookings, (booking) => (booking.payoutStatus === "Settled" ? 0 : booking.totalAmount)),
      };
      Object.entries(seriesByLabel).forEach(([label, series]) => {
        const article = Array.from(document.querySelectorAll("main article")).find((node) =>
          Array.from(node.querySelectorAll("span")).some((span) => span.textContent?.trim() === label)
        );
        const svg = article?.querySelector("svg");
        const paths = svg?.querySelectorAll("path");
        if (!paths || paths.length < 2) return;
        const drawn = sparklinePath(series);
        paths[0].setAttribute("d", drawn.fill);
        paths[1].setAttribute("d", drawn.line);
      });
    }

    function renderProviders(data: Portal, status = "all", query = "") {
      const body = document.getElementById("providers-tbody");
      if (!body) return;
      const q = query.toLowerCase();
      const rows = data.providers.filter((provider) => {
        const label = kycLabel(provider.kycStatus);
        const matchesStatus = status === "all" || label === status;
        const hay = `${provider.companyName} ${provider.partnerCode || ""} ${provider.gstNumber} ${provider.city} ${provider.email} ${provider.phone} ${provider.slug || ""}`.toLowerCase();
        return matchesStatus && (!q || hay.includes(q));
      });
      body.innerHTML = rows.length
        ? rows
            .map((provider) => {
              const label = kycLabel(provider.kycStatus);
              const kind = provider.kycStatus === "APPROVED" ? "ok" : provider.kycStatus === "SUSPENDED" || provider.kycStatus === "REJECTED" ? "bad" : "warn";
              const action =
                provider.kycStatus === "APPROVED"
                  ? `<button type="button" data-kyc="${esc(provider.id)}" data-status="SUSPENDED" class="px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm">Suspend</button>`
                  : `<button type="button" data-kyc="${esc(provider.id)}" data-status="APPROVED" class="px-3 py-1.5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-label text-label-sm">Approve</button>
                     <button type="button" data-kyc="${esc(provider.id)}" data-status="REJECTED" class="px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm">Reject</button>`;
              return `<tr data-status="${esc(label)}" class="h-16">
                <td class="px-4 py-3"><div class="flex items-center gap-3"><span class="w-9 h-9 rounded-full bg-adpinz-yellow-soft border border-adpinz-yellow-tint text-on-warning-bg inline-flex items-center justify-center font-label text-label-sm shrink-0">${esc(initials(provider.companyName))}</span><div><p class="font-label text-label-md text-on-surface">${esc(provider.companyName)}</p><p class="font-body text-body-sm text-on-surface-muted">${esc(provider.partnerCode || "")} · ${esc(provider.contactName || provider.email)}${provider.phone ? ` · ${esc(provider.phone)}` : ""}</p><p class="font-body text-body-sm text-on-surface-muted">${esc(provider.slug || "")}.adpinz.com · ${provider.agents || 0} agents · ${provider.listings} listings</p></div></div></td>
                <td class="px-4 py-3"><p class="font-label text-label-md text-on-surface">${esc(provider.city)}</p><p class="font-body text-body-sm text-on-surface-muted">${esc(provider.primaryCategory || "Media agency")}</p></td>
                <td class="px-4 py-3"><span class="font-body text-body-sm text-on-surface tabular-nums">${esc(provider.gstNumber || "—")}</span></td>
                <td class="px-4 py-3"><span class="font-label text-label-md text-on-surface tabular-nums">${provider.listings}</span></td>
                <td class="px-4 py-3"><span class="${badgeClass(kind)}">${esc(label)}</span></td>
                <td class="px-4 py-3 text-right"><div class="inline-flex items-center gap-2"><a href="/admin/providers/${esc(provider.id)}" class="px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm">View</a><button type="button" data-slug="${esc(provider.id)}" data-current="${esc(provider.slug || "")}" class="px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm">Edit</button>${action}</div></td>
              </tr>`;
            })
            .join("")
        : `<tr><td class="px-4 py-4 font-body text-body-sm text-on-surface-muted" colspan="6">No agencies match this filter.</td></tr>`;
    }

    function hydrateProviders(data: Portal) {
      setKpi("Total Agencies", String(data.stats.providers));
      const pending = document.getElementById("kpi-pending-kyc");
      if (pending) pending.textContent = String(data.stats.pendingKyc).padStart(2, "0");
      const verified = document.getElementById("kpi-verified");
      if (verified) verified.textContent = String(data.stats.verifiedProviders);
      setKpi("Suspended / Hold", String(data.stats.suspendedProviders));
      const pendingTab = document.querySelector('[data-status-tab="Pending KYC"]');
      if (pendingTab) pendingTab.textContent = `Pending KYC (${data.stats.pendingKyc})`;
      renderProviders(data);
      const search = document.getElementById("provider-search") as HTMLInputElement | null;
      if (search) search.placeholder = "Search Partner name, code, email, mobile, or slug...";
      const header = document.querySelector("header .flex.items-center.gap-4");
      if (header && !document.getElementById("add-partner-btn")) {
        const add = document.createElement("a");
        add.id = "add-partner-btn";
        add.href = "/admin/providers/new";
        add.className = "inline-flex items-center justify-center gap-2 h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md";
        add.textContent = "Add New Partner";
        header.insertBefore(add, header.firstChild);
      }
    }

    function renderInventory(data: Portal, category = "all", query = "") {
      const body = document.getElementById("inventory-tbody");
      if (!body) return;
      const q = query.toLowerCase();
      const rows = data.listings.filter((listing) => {
        const matchesCat = category === "all" || listing.category === category || listing.genre === category;
        const hay = `${listing.title} ${listing.provider} ${listing.city}`.toLowerCase();
        return matchesCat && (!q || hay.includes(q));
      });
      body.innerHTML = rows.length
        ? rows
            .map((listing) => {
              const kind = listing.approvalStatus === "APPROVED" ? "ok" : listing.approvalStatus === "REJECTED" ? "bad" : "warn";
              const actions =
                listing.approvalStatus === "APPROVED"
                  ? `<button type="button" data-inv="${esc(listing.id)}" data-status="REJECTED" class="px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-danger font-label text-label-sm">Flag</button>`
                  : `<button type="button" data-inv="${esc(listing.id)}" data-status="APPROVED" class="px-3 py-1.5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-label text-label-sm">Publish</button>
                     <button type="button" data-inv="${esc(listing.id)}" data-status="REJECTED" class="px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-danger font-label text-label-sm">Flag</button>`;
              return `<tr data-cat="${esc(listing.category)}" class="h-20">
                <td class="px-4 py-3"><div class="flex items-center gap-3"><img src="${esc(listing.image)}" alt="${esc(listing.title)}" class="w-16 h-12 rounded object-cover border border-border shrink-0" /><div><p class="font-label text-label-md text-on-surface">${esc(listing.title)}</p><p class="font-body text-body-sm text-on-surface-muted">${esc(listing.city)} · ${esc(listing.dimensions)} · ${esc(listing.illumination)}</p></div></div></td>
                <td class="px-4 py-3"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-label-sm">${esc(listing.category)}</span></td>
                <td class="px-4 py-3"><span class="font-body text-body-sm text-on-surface">${esc(listing.provider)}</span></td>
                <td class="px-4 py-3"><span class="font-label text-label-md text-on-surface tabular-nums">${inr(listing.price)} / mo</span></td>
                <td class="px-4 py-3"><span class="${badgeClass(kind)}">${esc(inventoryLabel(listing.approvalStatus))}</span></td>
                <td class="px-4 py-3 text-right"><div class="inline-flex items-center gap-2">${actions}</div></td>
              </tr>`;
            })
            .join("")
        : `<tr><td class="px-4 py-4 font-body text-body-sm text-on-surface-muted" colspan="6">No listings match this filter.</td></tr>`;
    }

    function hydrateInventory(data: Portal) {
      setKpi("Total Platform Units", String(data.stats.listings));
      setKpi("Awaiting Moderation", String(data.stats.pendingListings));
      setKpi("Live & Verified", String(data.stats.liveListings));
      setKpi("Flagged / Rejected", String(data.stats.rejectedListings));
      const queueTab = Array.from(document.querySelectorAll("main button")).find((btn) => (btn.textContent || "").startsWith("All Queue"));
      if (queueTab) queueTab.textContent = `All Queue (${data.stats.listings})`;
      renderInventory(data);
    }

    function renderBookings(data: Portal, status = "all", query = "") {
      const body = document.getElementById("bookings-tbody");
      if (!body) return;
      const q = query.toLowerCase();
      const rows = data.bookings.filter((booking) => {
        const matches = status === "all" || booking.payoutStatus === status;
        const hay = `${booking.campaignName} ${booking.advertiser} ${booking.provider} ${booking.listingTitle} ${booking.agentName || ""} ${booking.agentCode || ""} ${booking.source || ""} ${booking.channel || ""}`.toLowerCase();
        return matches && (!q || hay.includes(q));
      });
      body.innerHTML = rows.length
        ? rows
            .map((booking) => {
              const fee = Math.round(booking.subtotal * (booking.commissionRate / 100));
              const net = Math.max(booking.totalAmount - fee, 0);
              const kind = booking.payoutStatus === "Settled" ? "ok" : booking.payoutStatus === "Ready for Payout" ? "warn" : "warn";
              const action =
                booking.payoutStatus === "Settled" || !booking.paymentId
                  ? `<span class="font-label text-label-sm text-on-surface-muted">${booking.payoutStatus === "Settled" ? "Settled" : "Awaiting payment"}</span>`
                  : `<button type="button" data-payout="${esc(booking.paymentId)}" class="px-3 py-1.5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-label text-label-sm">Release Payout</button>`;
              return `<tr data-pay-status="${esc(booking.payoutStatus)}" class="h-16">
                <td class="px-4 py-3"><p class="font-label text-label-md text-on-surface">${esc(booking.campaignName)} · ${esc(booking.listingTitle)}</p><p class="font-body text-body-sm text-on-surface-muted">${esc(booking.advertiser)} · ${esc(booking.city)}</p></td>
                <td class="px-4 py-3"><span class="font-body text-body-sm text-on-surface">${esc(booking.provider)}</span><p class="font-body text-caption text-on-surface-muted">${esc(booking.channel === "B2B_AGENT" ? "B2B – Agent" : booking.channel === "B2B_PARTNER" ? "B2B – Partner" : "B2C")}${booking.agentName ? ` · ${esc(booking.agentName)} ${esc(booking.agentCode || "")}` : ""}</p></td>
                <td class="px-4 py-3"><span class="font-label text-label-md text-on-surface tabular-nums">${inr(booking.totalAmount)}</span></td>
                <td class="px-4 py-3"><span class="font-body text-body-sm text-on-surface-muted tabular-nums">${inr(fee)} (${booking.commissionRate}%)</span></td>
                <td class="px-4 py-3"><span class="font-label text-label-md text-on-surface tabular-nums">${inr(net)}</span></td>
                <td class="px-4 py-3"><span class="${badgeClass(kind)}">${esc(booking.payoutStatus)}</span></td>
                <td class="px-4 py-3 text-right">${action}</td>
              </tr>`;
            })
            .join("")
        : `<tr><td class="px-4 py-4 font-body text-body-sm text-on-surface-muted" colspan="7">No bookings match this filter.</td></tr>`;
      const payoutTab = document.querySelector('[data-pay-tab="Ready for Payout"]');
      if (payoutTab) payoutTab.textContent = `Ready for Payout (${data.bookings.filter((item) => item.payoutStatus === "Ready for Payout").length})`;
    }

    function hydrateBookings(data: Portal) {
      const escrow = data.bookings.filter((item) => item.payoutStatus === "In Escrow").reduce((sum, item) => sum + item.totalAmount, 0);
      const ready = data.bookings.filter((item) => item.payoutStatus === "Ready for Payout").reduce((sum, item) => sum + item.totalAmount, 0);
      const settled = data.bookings.filter((item) => item.payoutStatus === "Settled").reduce((sum, item) => sum + item.totalAmount, 0);
      setKpi("Active Escrow Volume", compactInr(escrow));
      setKpi("Ready for Payout", compactInr(ready));
      setKpi("Settled This Month", compactInr(settled));
      setKpi("Platform Fee Retained", compactInr(data.stats.commission));
      renderBookings(data);
    }

    function renderRoles(data: Portal) {
      const list = document.getElementById("roles-list");
      const count = document.getElementById("kpi-role-count");
      if (count) count.textContent = String(data.roles.length).padStart(2, "0");
      setKpi("Assigned Accounts", String(data.roles.reduce((sum, role) => sum + role.accounts, 0)));
      setKpi("Feature Modules", "12");
      setKpi("RBAC Policy", "v2.4");
      if (!activeRoleId.current) activeRoleId.current = data.roles[0]?.id || "";
      const role = data.roles.find((item) => item.id === activeRoleId.current) || data.roles[0];
      if (list) {
        list.innerHTML = data.roles
          .map((item) => {
            const selected = item.id === role?.id;
            return `<button type="button" data-role-id="${esc(item.id)}" class="role-item w-full text-left p-3.5 rounded-lg border transition-colors ${selected ? "border-adpinz-yellow bg-adpinz-yellow-soft/60" : "border-border bg-surface hover:bg-surface-subtle"}">
              <div class="flex items-start justify-between gap-2"><div class="flex items-center gap-2.5"><span class="w-9 h-9 rounded-lg bg-adpinz-yellow-soft text-on-warning-bg flex items-center justify-center shrink-0"><span class="material-symbols-outlined text-[18px]">badge</span></span><div><p class="font-title text-title-md text-on-surface">${esc(item.name)}</p><p class="font-caption text-caption text-on-surface-muted">${item.accounts} accounts · ${item.permissions.filter((permission) => permission.canView).length}/12 modules</p></div></div></div>
            </button>`;
          })
          .join("");
      }
      if (!role) return;
      const title = document.getElementById("selected-role-title");
      const badge = document.getElementById("selected-role-badge");
      const desc = document.getElementById("selected-role-desc");
      if (title) title.textContent = role.name;
      if (badge) badge.textContent = `${role.accounts} Accounts`;
      if (desc) desc.textContent = role.description;
      const matrix = document.getElementById("feature-matrix-tbody");
      if (!matrix) return;
      let lastGroup = "";
      matrix.innerHTML = MODULES.map((mod) => {
        const permission = role.permissions.find((item) => item.moduleKey === mod.id);
        const groupRow =
          mod.group !== lastGroup
            ? `<tr class="bg-surface-subtle/70"><td colspan="4" class="py-2 px-5 font-label text-label-sm text-on-surface-muted uppercase">${esc(mod.group)}</td></tr>`
            : "";
        lastGroup = mod.group;
        const cols = [
          permission?.canView || false,
          Boolean(permission?.canCreate || permission?.canEdit),
          Boolean(permission?.canDelete),
        ];
        return `${groupRow}<tr>
          <td class="py-3.5 px-5"><p class="font-title text-title-md text-on-surface">${esc(mod.name)}</p><p class="font-caption text-caption text-on-surface-muted">${esc(mod.desc)}</p></td>
          ${cols
            .map(
              (checked, col) =>
                `<td class="py-3.5 px-4 text-center"><input type="checkbox" data-perm-id="${esc(permission?.id || "")}" data-col="${col}" ${checked ? "checked" : ""} class="perm-checkbox w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow cursor-pointer" /></td>`
            )
            .join("")}
        </tr>`;
      }).join("");
    }

    function renderCatalog(data: Portal, query = "") {
      const genresKpi = document.getElementById("kpi-genres");
      const categoriesKpi = document.getElementById("kpi-categories");
      const servicesKpi = document.getElementById("kpi-services");
      const templatesKpi = document.getElementById("kpi-templates");
      if (genresKpi) genresKpi.textContent = String(data.stats.genres).padStart(2, "0");
      if (categoriesKpi) categoriesKpi.textContent = String(data.stats.categories).padStart(2, "0");
      if (servicesKpi) servicesKpi.textContent = String(data.genres.length).padStart(2, "0");
      if (templatesKpi) templatesKpi.textContent = String(data.stats.templates).padStart(2, "0");
      document.querySelectorAll("main span, main p").forEach((node) => {
        const text = node.textContent || "";
        if (text.includes("Media Genres (14)")) node.textContent = text.replace("Media Genres (14)", `Media Genres (${data.stats.genres})`);
        if (text.includes("14 independent genre tabs")) {
          node.textContent = `Controls the ${data.stats.genres} independent genre tabs on the website and listing type options in the Provider Portal.`;
        }
      });

      const q = query.toLowerCase();
      const tbody = document.getElementById("genres-tbody");
      if (tbody) {
        const rows = data.genres.filter((genre) => !q || genre.name.toLowerCase().includes(q) || genre.category.toLowerCase().includes(q));
        tbody.innerHTML = rows
          .map(
            (genre) => `<tr>
              <td class="py-3 px-4"><div class="flex items-center gap-2.5"><span class="w-8 h-8 rounded bg-adpinz-yellow-soft text-on-warning-bg inline-flex items-center justify-center shrink-0"><span class="material-symbols-outlined text-[18px]">${esc(genre.icon || "category")}</span></span><span class="font-title text-title-md text-on-surface">${esc(genre.name)}</span></div></td>
              <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-surface-subtle border border-border font-label text-label-sm text-on-surface">${esc(genre.category)}</span></td>
              <td class="py-3 px-4 tabular-nums font-medium text-on-surface">${genre.listings}</td>
              <td class="py-3 px-4"><button type="button" data-toggle-web="${esc(genre.id)}" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-label-sm ${genre.webNav ? "bg-success-bg text-on-success-bg" : "bg-surface-subtle text-on-surface-muted border border-border"}">${genre.webNav ? "Visible" : "Hidden"}</button></td>
              <td class="py-3 px-4"><button type="button" data-toggle-provider="${esc(genre.id)}" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-label-sm ${genre.providerEnabled ? "bg-info-bg text-on-info-bg" : "bg-surface-subtle text-on-surface-muted border border-border"}">${genre.providerEnabled ? "Enabled" : "Disabled"}</button></td>
              <td class="py-3 px-4 text-right"><button type="button" data-open-template="${esc(genre.templateId || genre.id)}" class="inline-flex items-center gap-1 h-8 px-3 rounded border border-border bg-surface hover:bg-adpinz-yellow-soft font-label text-label-sm text-on-surface">Configure Fields</button></td>
            </tr>`
          )
          .join("");
      }

      const grid = document.getElementById("category-cards-grid");
      if (grid) {
        grid.innerHTML = data.categories
          .map(
            (category) => `<article class="bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col">
              <div class="flex items-center justify-between pb-3 border-b border-border-subtle"><div class="flex items-center gap-2.5"><span class="w-9 h-9 rounded border inline-flex items-center justify-center bg-adpinz-yellow-soft text-on-warning-bg border-adpinz-yellow-tint"><span class="material-symbols-outlined text-[20px]">${esc(category.icon || "category")}</span></span><div><h3 class="font-headline text-headline-md text-on-surface">${esc(category.name)} Advertising</h3><p class="font-caption text-caption text-on-surface-muted">${category.genres.length} Mapped Services · ${category.listings} listings</p></div></div></div>
              <ul class="flex-1 divide-y divide-border-subtle mt-2">${category.genres
                .map(
                  (genre) =>
                    `<li class="flex items-center justify-between py-2.5"><div><p class="font-label text-label-md text-on-surface">${esc(genre.name)}</p></div><span class="px-2.5 py-0.5 rounded-full font-label text-label-sm ${genre.isActive ? "bg-success-bg text-on-success-bg" : "bg-surface-subtle text-on-surface-muted border border-border"}">${genre.isActive ? "Active" : "Paused"}</span></li>`
                )
                .join("")}</ul>
            </article>`
          )
          .join("");
      }

      if (!activeTemplateId.current) activeTemplateId.current = data.templates[0]?.id || "";
      const template = data.templates.find((item) => item.id === activeTemplateId.current) || data.templates[0];
      const list = document.getElementById("template-selector-list");
      if (list) {
        list.innerHTML = data.templates
          .map((item) => {
            const active = item.id === template?.id;
            return `<button type="button" data-select-tpl="${esc(item.id)}" class="w-full flex items-center justify-between px-3 py-2.5 rounded border text-left transition-colors ${active ? "bg-adpinz-yellow-soft border-adpinz-yellow text-on-surface font-semibold" : "bg-surface border-border text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle"}"><span class="font-label text-label-md">${esc(item.genre)}</span><span class="px-2 py-0.5 rounded-full bg-surface border border-border font-caption text-caption tabular-nums text-on-surface">${item.fields.length}</span></button>`;
          })
          .join("");
      }
      const titleEl = document.getElementById("selected-template-title");
      const badgeEl = document.getElementById("selected-template-badge");
      if (titleEl && template) titleEl.textContent = `${template.genre} — Listing Creation Schema`;
      if (badgeEl && template) badgeEl.textContent = `${template.fields.length} Fields`;
      const fieldsBody = document.getElementById("template-fields-tbody");
      if (fieldsBody && template) {
        fieldsBody.innerHTML = template.fields.length
          ? template.fields
              .map((field, idx) => {
                const options = Array.isArray(field.options) ? field.options.join(", ") : field.options || "—";
                return `<tr>
                  <td class="py-3 px-4 font-label text-label-md text-on-surface">${esc(field.label || field.key || `Field ${idx + 1}`)}</td>
                  <td class="py-3 px-4"><span class="px-2 py-0.5 rounded bg-surface-subtle border border-border font-caption text-caption text-on-surface">${esc(field.type || "text")}</span></td>
                  <td class="py-3 px-4 font-body text-body-sm text-on-surface-muted">${esc(String(options))}</td>
                  <td class="py-3 px-4"><button type="button" data-toggle-req="${idx}" class="px-2.5 py-0.5 rounded-full font-label text-label-sm ${field.required ? "bg-adpinz-yellow-tint text-on-warning-bg" : "bg-surface-subtle text-on-surface-muted border border-border"}">${field.required ? "Required" : "Optional"}</button></td>
                  <td class="py-3 px-4"><button type="button" data-toggle-flt="${idx}" class="px-2.5 py-0.5 rounded-full font-label text-label-sm ${field.filter ? "bg-success-bg text-on-success-bg" : "bg-surface-subtle text-on-surface-muted border border-border"}">${field.filter ? "In Left Filter" : "Form Only"}</button></td>
                </tr>`;
              })
              .join("")
          : `<tr><td class="py-3 px-4 font-body text-body-sm text-on-surface-muted" colspan="5">No template fields configured.</td></tr>`;
      }
    }

    function switchCatalogTab(tabName: string) {
      document.querySelectorAll<HTMLButtonElement>(".catalog-tab").forEach((btn) => {
        const active = btn.getAttribute("data-tab") === tabName;
        btn.setAttribute("aria-selected", String(active));
        btn.className =
          "catalog-tab w-full inline-flex items-center justify-start gap-2 h-10 px-3 rounded font-label text-label-md transition-colors " +
          (active ? "bg-adpinz-yellow text-on-adpinz-yellow" : "text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle");
      });
      const genres = document.getElementById("panel-genres");
      const categories = document.getElementById("panel-categories");
      const templates = document.getElementById("panel-templates");
      if (genres) genres.hidden = tabName !== "genres";
      if (categories) categories.hidden = tabName !== "categories";
      if (templates) templates.hidden = tabName !== "templates";
    }

    function switchCmsTab(tabName: string) {
      document.querySelectorAll<HTMLButtonElement>(".cms-tab").forEach((btn) => {
        const active = btn.getAttribute("data-cms-tab") === tabName;
        btn.setAttribute("aria-selected", String(active));
        btn.className =
          "cms-tab w-full inline-flex items-center justify-start gap-2 h-10 px-3 rounded font-label text-label-md transition-colors " +
          (active ? "bg-adpinz-yellow text-on-adpinz-yellow" : "text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle");
      });
      ["pages", "branding", "header-footer", "seo", "scripts"].forEach((name) => {
        const panel = document.getElementById(`cms-panel-${name}`);
        if (panel) panel.hidden = name !== tabName;
      });
    }

    function renderCms(data: Portal) {
      if (!activePageId.current) activePageId.current = data.pages[0]?.id || "";
      const page = data.pages.find((item) => item.id === activePageId.current) || data.pages[0];
      const pagesKpi = document.getElementById("kpi-pages");
      if (pagesKpi) pagesKpi.textContent = String(data.pages.length).padStart(2, "0");
      const list = document.getElementById("cms-page-list");
      if (list) {
        list.innerHTML = data.pages
          .map((item) => {
            const active = item.id === page?.id;
            return `<button type="button" data-cms-page="${esc(item.id)}" class="w-full flex items-center justify-between px-3 py-2.5 rounded border text-left ${active ? "bg-adpinz-yellow-soft border-adpinz-yellow" : "bg-surface border-border hover:bg-surface-subtle"}"><span class="font-label text-label-md text-on-surface">${esc(item.title)}</span><span class="font-caption text-caption text-on-surface-muted">/${esc(item.slug)}</span></button>`;
          })
          .join("");
      }
      if (!page) return;
      const title = document.getElementById("cms-page-editor-title");
      const note = document.getElementById("cms-page-editor-note");
      if (title) title.textContent = page.title;
      if (note) note.textContent = page.isPublished ? "Published on the public marketplace." : "Draft — publish to go live.";
      const fields = sectionEntries(page.sections);
      const badge = document.getElementById("cms-total-sections-badge");
      if (badge) badge.textContent = `${fields.length} fields`;
      const pills = document.getElementById("cms-section-pills");
      if (pills) pills.innerHTML = `<span class="px-2.5 py-1 rounded-full bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-sm">Hero & Content</span>`;
      const container = document.getElementById("cms-section-fields");
      if (container) {
        container.innerHTML = fields.length
          ? fields
              .map(
                (field) => `<div class="space-y-1.5"><label class="block font-label text-label-md text-on-surface" for="cms-field-${esc(field.key)}">${esc(field.key)}</label>${
                  field.value.length > 80
                    ? `<textarea id="cms-field-${esc(field.key)}" data-cms-field-key="${esc(field.key)}" rows="2" class="w-full rounded border-border bg-surface font-body text-body-sm text-on-surface">${esc(field.value)}</textarea>`
                    : `<input id="cms-field-${esc(field.key)}" data-cms-field-key="${esc(field.key)}" type="text" value="${esc(field.value)}" class="w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface" />`
                }</div>`
              )
              .join("")
          : `<p class="font-body text-body-sm text-on-surface-muted">No section fields saved for this page yet.</p>`;
      }
      const seoSelect = document.getElementById("seo-page-select") as HTMLSelectElement | null;
      if (seoSelect) {
        seoSelect.innerHTML = data.pages.map((item) => `<option value="${esc(item.id)}">${esc(item.title)} (/${esc(item.slug)})</option>`).join("");
        seoSelect.value = page.id;
      }
      setVal("seo-title", page.metaTitle);
      setVal("seo-desc", page.metaDescription);
      setVal("seo-canonical", `/${page.slug === "home" ? "" : page.slug}`);
      setVal("custom-footer-script", page.footerScripts || "");
      const scriptsKpi = document.getElementById("kpi-scripts");
      if (scriptsKpi) scriptsKpi.textContent = page.footerScripts ? "01" : "00";
      const seoKpi = document.getElementById("kpi-seo");
      if (seoKpi) seoKpi.textContent = String(data.pages.filter((item) => item.metaTitle).length).padStart(2, "0");

      const branding = data.branding;
      if (!branding) return;
      setVal("brand-phone", branding.phone);
      setVal("brand-email", branding.email);
      setVal("brand-address", branding.address);
      setVal("ftr-phone", branding.phone);
      setVal("ftr-email", branding.email);
      setVal("brand-color-primary", branding.primaryColor);
      setVal("brand-color-primary-picker", branding.primaryColor);
      setVal("brand-font-headline", branding.fontHeading);
      setVal("brand-font-body", branding.fontBody);
      setVal("brand-logo-light", branding.logoLightPath);
      setVal("brand-logo-dark", branding.logoDarkPath);
      setVal("brand-favicon", branding.faviconPath);
    }

    function hydrateSettings(data: Portal) {
      setVal("rate-outdoor", String(data.settings.defaultCommission));
      setVal("rate-indoor", String(data.settings.defaultCommission));
      setVal("rate-digital", String(data.settings.defaultCommission));
      setVal("rate-gst", String(data.settings.gstRate));
      const status = data.integrations;
      if (!status) return;
      const note = Array.from(document.querySelectorAll("main p")).find((node) => (node.textContent || "").includes("Email OTP / Google login"));
      if (note) {
        const recaptchaLabel = status.recaptcha
          ? "live"
          : status.recaptchaKeysPresent
            ? "waiting for the distinct secret key"
            : "offline";
        note.textContent = `Email OTP uses ${status.resend ? "Resend" : "console mail"}. Razorpay ${status.razorpay ? "live" : "offline"}. Google Places ${status.places ? "live" : "offline"}. reCAPTCHA ${recaptchaLabel}. GA4 ${status.ga4 ? "live" : "waiting for a complete service account"}. Google login ${status.google ? "configured" : "awaiting OAuth client IDs"}.`;
      }
    }

    function hydrate(data: Portal) {
      hydrateChrome(data);
      if (pathname === "/admin/dashboard") hydrateDashboard(data);
      if (pathname === "/admin/providers") hydrateProviders(data);
      if (pathname === "/admin/inventory") hydrateInventory(data);
      if (pathname === "/admin/bookings") hydrateBookings(data);
      if (pathname === "/admin/roles") renderRoles(data);
      if (pathname === "/admin/catalog/genres") renderCatalog(data);
      if (pathname === "/admin/cms") {
        switchCmsTab("pages");
        renderCms(data);
      }
      if (pathname === "/admin/settings") hydrateSettings(data);
    }

    function bind(data: Portal) {
      document.getElementById("export-report-btn")?.addEventListener(
        "click",
        () => {
          const current = portalRef.current || data;
          const blob = new Blob([JSON.stringify(current.stats, null, 2)], { type: "application/json" });
          const href = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = href;
          link.download = "adpinz-admin-report.json";
          link.click();
          URL.revokeObjectURL(href);
        },
        { signal }
      );

      document.querySelectorAll<HTMLButtonElement>("[data-status-tab]").forEach((btn) => {
        btn.addEventListener(
          "click",
          () => {
            const current = portalRef.current;
            if (!current) return;
            renderProviders(current, btn.getAttribute("data-status-tab") || "all", (document.getElementById("provider-search") as HTMLInputElement | null)?.value || "");
          },
          { signal }
        );
      });
      document.getElementById("provider-search")?.addEventListener(
        "input",
        (event) => {
          const current = portalRef.current;
          if (!current) return;
          renderProviders(current, "all", (event.target as HTMLInputElement).value);
        },
        { signal }
      );
      document.getElementById("providers-tbody")?.addEventListener(
        "click",
        async (event) => {
          const slugBtn = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-slug]");
          if (slugBtn) {
            const next = window.prompt("Workspace slug", slugBtn.dataset.current || "");
            if (!next) return;
            const payload = await adminAction({ action: "provider-slug", id: slugBtn.dataset.slug, slug: next });
            if (payload) {
              toast("Workspace URL updated.");
              await reload();
            }
            return;
          }
          const btn = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-kyc]");
          if (!btn) return;
          const payload = await adminAction({ action: "kyc", id: btn.dataset.kyc, status: btn.dataset.status });
          if (payload) {
            toast(`KYC marked ${btn.dataset.status}.`);
            await reload();
          }
        },
        { signal }
      );

      document.querySelectorAll<HTMLButtonElement>("[data-cat-tab]").forEach((btn) => {
        btn.addEventListener(
          "click",
          () => {
            const current = portalRef.current;
            if (!current) return;
            renderInventory(current, btn.getAttribute("data-cat-tab") || "all", (document.getElementById("inventory-search") as HTMLInputElement | null)?.value || "");
          },
          { signal }
        );
      });
      document.getElementById("inventory-search")?.addEventListener(
        "input",
        (event) => {
          const current = portalRef.current;
          if (!current) return;
          renderInventory(current, "all", (event.target as HTMLInputElement).value);
        },
        { signal }
      );
      document.getElementById("inventory-tbody")?.addEventListener(
        "click",
        async (event) => {
          const btn = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-inv]");
          if (!btn) return;
          const payload = await adminAction({ action: "inventory", id: btn.dataset.inv, status: btn.dataset.status });
          if (payload) {
            toast(btn.dataset.status === "APPROVED" ? "Listing published." : "Listing flagged.");
            await reload();
          }
        },
        { signal }
      );

      document.querySelectorAll<HTMLButtonElement>("[data-pay-tab]").forEach((btn) => {
        btn.addEventListener(
          "click",
          () => {
            const current = portalRef.current;
            if (!current) return;
            renderBookings(current, btn.getAttribute("data-pay-tab") || "all", (document.getElementById("booking-search") as HTMLInputElement | null)?.value || "");
          },
          { signal }
        );
      });
      document.getElementById("booking-search")?.addEventListener(
        "input",
        (event) => {
          const current = portalRef.current;
          if (!current) return;
          renderBookings(current, "all", (event.target as HTMLInputElement).value);
        },
        { signal }
      );
      document.getElementById("bookings-tbody")?.addEventListener(
        "click",
        async (event) => {
          const btn = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-payout]");
          if (!btn?.dataset.payout) return;
          const payload = await adminAction({ action: "payout", id: btn.dataset.payout });
          if (payload) {
            toast("Payout released.");
            await reload();
          }
        },
        { signal }
      );

      document.getElementById("roles-list")?.addEventListener(
        "click",
        (event) => {
          const btn = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-role-id]");
          if (!btn?.dataset.roleId) return;
          activeRoleId.current = btn.dataset.roleId;
          const current = portalRef.current;
          if (current) renderRoles(current);
        },
        { signal }
      );
      document.getElementById("save-role-btn")?.addEventListener(
        "click",
        async () => {
          const current = portalRef.current;
          const role = current?.roles.find((item) => item.id === activeRoleId.current);
          if (!role) return;
          const permissions = role.permissions.map((permission) => {
            const boxes = Array.from(document.querySelectorAll<HTMLInputElement>(`[data-perm-id="${permission.id}"]`));
            return {
              id: permission.id,
              canView: boxes.find((box) => box.dataset.col === "0")?.checked || false,
              canCreate: boxes.find((box) => box.dataset.col === "1")?.checked || false,
              canEdit: boxes.find((box) => box.dataset.col === "1")?.checked || false,
              canDelete: boxes.find((box) => box.dataset.col === "2")?.checked || false,
            };
          });
          const payload = await adminAction({ action: "permissions", permissions });
          if (payload) {
            toast(`Saved feature permissions for ${role.name}.`);
            await reload();
          }
        },
        { signal }
      );
      document.getElementById("open-create-role-btn")?.addEventListener(
        "click",
        () => {
          const modal = document.getElementById("create-role-modal");
          if (modal) modal.hidden = false;
        },
        { signal }
      );
      document.getElementById("close-role-modal-btn")?.addEventListener("click", () => {
        const modal = document.getElementById("create-role-modal");
        if (modal) modal.hidden = true;
      }, { signal });
      document.getElementById("cancel-role-modal-btn")?.addEventListener("click", () => {
        const modal = document.getElementById("create-role-modal");
        if (modal) modal.hidden = true;
      }, { signal });
      document.getElementById("create-role-form")?.addEventListener(
        "submit",
        async (event) => {
          event.preventDefault();
          const name = (document.getElementById("new-role-name") as HTMLInputElement | null)?.value.trim() || "";
          const description = (document.getElementById("new-role-desc") as HTMLTextAreaElement | null)?.value.trim() || "";
          const payload = await adminAction({ action: "role-create", name, description });
          if (payload) {
            const modal = document.getElementById("create-role-modal");
            if (modal) modal.hidden = true;
            toast(`Created role ${name}.`);
            await reload();
          }
        },
        { signal }
      );

      document.querySelectorAll<HTMLButtonElement>(".catalog-tab").forEach((btn) => {
        btn.addEventListener("click", () => switchCatalogTab(btn.getAttribute("data-tab") || "genres"), { signal });
      });
      document.getElementById("genre-search")?.addEventListener(
        "input",
        (event) => {
          const current = portalRef.current;
          if (current) renderCatalog(current, (event.target as HTMLInputElement).value);
        },
        { signal }
      );
      document.getElementById("genres-tbody")?.addEventListener(
        "click",
        async (event) => {
          const target = event.target as HTMLElement;
          const current = portalRef.current;
          if (!current) return;
          const web = target.closest<HTMLButtonElement>("[data-toggle-web]");
          const provider = target.closest<HTMLButtonElement>("[data-toggle-provider]");
          const openTpl = target.closest<HTMLButtonElement>("[data-open-template]");
          if (web?.dataset.toggleWeb) {
            const genre = current.genres.find((item) => item.id === web.dataset.toggleWeb);
            if (!genre) return;
            const payload = await adminAction({ action: "genre", id: genre.id, webNav: !genre.webNav });
            if (payload) {
              toast(`${genre.name} website visibility updated.`);
              await reload();
            }
          }
          if (provider?.dataset.toggleProvider) {
            const genre = current.genres.find((item) => item.id === provider.dataset.toggleProvider);
            if (!genre) return;
            const payload = await adminAction({ action: "genre", id: genre.id, providerEnabled: !genre.providerEnabled });
            if (payload) {
              toast(`${genre.name} provider creation updated.`);
              await reload();
            }
          }
          if (openTpl) {
            activeTemplateId.current = openTpl.dataset.openTemplate || activeTemplateId.current;
            switchCatalogTab("templates");
            renderCatalog(portalRef.current || current);
          }
        },
        { signal }
      );
      document.getElementById("template-selector-list")?.addEventListener(
        "click",
        (event) => {
          const btn = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-select-tpl]");
          if (!btn?.dataset.selectTpl) return;
          activeTemplateId.current = btn.dataset.selectTpl;
          const current = portalRef.current;
          if (current) renderCatalog(current);
        },
        { signal }
      );
      document.getElementById("template-fields-tbody")?.addEventListener(
        "click",
        (event) => {
          const current = portalRef.current;
          const template = current?.templates.find((item) => item.id === activeTemplateId.current);
          if (!template) return;
          const req = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-toggle-req]");
          const flt = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-toggle-flt]");
          if (req) {
            const idx = Number(req.dataset.toggleReq);
            template.fields[idx] = { ...template.fields[idx], required: !template.fields[idx]?.required };
          }
          if (flt) {
            const idx = Number(flt.dataset.toggleFlt);
            template.fields[idx] = { ...template.fields[idx], filter: !template.fields[idx]?.filter };
          }
          if (current) renderCatalog(current);
        },
        { signal }
      );
      document.getElementById("save-template-btn")?.addEventListener(
        "click",
        async () => {
          const current = portalRef.current;
          const template = current?.templates.find((item) => item.id === activeTemplateId.current);
          if (!template) return;
          const payload = await adminAction({ action: "template", id: template.id, fieldsSchemaJson: template.fields });
          if (payload) toast("Listing template saved.");
        },
        { signal }
      );
      document.getElementById("add-genre-btn")?.addEventListener(
        "click",
        async () => {
          const name = window.prompt("New genre name");
          if (!name) return;
          const current = portalRef.current;
          const payload = await adminAction({
            action: "genre-create",
            name,
            categoryId: current?.categories[0]?.id,
          });
          if (payload) {
            toast(`Genre ${name} created.`);
            await reload();
          }
        },
        { signal }
      );

      document.querySelectorAll<HTMLButtonElement>(".cms-tab").forEach((btn) => {
        btn.addEventListener("click", () => switchCmsTab(btn.getAttribute("data-cms-tab") || "pages"), { signal });
      });
      document.getElementById("cms-page-list")?.addEventListener(
        "click",
        (event) => {
          const btn = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-cms-page]");
          if (!btn?.dataset.cmsPage) return;
          activePageId.current = btn.dataset.cmsPage;
          const current = portalRef.current;
          if (current) renderCms(current);
        },
        { signal }
      );
      document.getElementById("seo-page-select")?.addEventListener(
        "change",
        (event) => {
          activePageId.current = (event.target as HTMLSelectElement).value;
          const current = portalRef.current;
          if (current) renderCms(current);
        },
        { signal }
      );
      document.getElementById("publish-cms-btn")?.addEventListener(
        "click",
        async () => {
          const current = portalRef.current;
          const page = current?.pages.find((item) => item.id === activePageId.current) || current?.pages[0];
          if (!page) return;
          const sections: Record<string, string> = {};
          document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[data-cms-field-key]").forEach((field) => {
            const key = field.getAttribute("data-cms-field-key");
            if (key) sections[key] = field.value;
          });
          const cms = await adminAction({
            action: "cms",
            id: page.id,
            title: page.title,
            metaTitle: (document.getElementById("seo-title") as HTMLInputElement | null)?.value || page.metaTitle,
            metaDescription: (document.getElementById("seo-desc") as HTMLTextAreaElement | null)?.value || page.metaDescription,
            footerScripts: (document.getElementById("custom-footer-script") as HTMLTextAreaElement | null)?.value || "",
            sectionsJson: Object.keys(sections).length ? sections : page.sections,
            isPublished: true,
          });
          const branding = await adminAction({
            action: "branding",
            phone: (document.getElementById("brand-phone") as HTMLInputElement | null)?.value,
            email: (document.getElementById("brand-email") as HTMLInputElement | null)?.value,
            address: (document.getElementById("brand-address") as HTMLTextAreaElement | null)?.value,
            primaryColor: (document.getElementById("brand-color-primary") as HTMLInputElement | null)?.value,
            fontHeading: (document.getElementById("brand-font-headline") as HTMLSelectElement | null)?.value,
            fontBody: (document.getElementById("brand-font-body") as HTMLSelectElement | null)?.value,
            logoLightPath: (document.getElementById("brand-logo-light") as HTMLInputElement | null)?.value,
            logoDarkPath: (document.getElementById("brand-logo-dark") as HTMLInputElement | null)?.value,
            faviconPath: (document.getElementById("brand-favicon") as HTMLInputElement | null)?.value,
          });
          if (cms && branding) {
            toast("Website CMS published.");
            await reload();
          }
        },
        { signal }
      );

      document.querySelectorAll<HTMLButtonElement>("[data-save-settings]").forEach((btn) => {
        btn.addEventListener(
          "click",
          async () => {
            const commission = Number((document.getElementById("rate-outdoor") as HTMLInputElement | null)?.value || 12);
            const gstRate = Number((document.getElementById("rate-gst") as HTMLInputElement | null)?.value || 18);
            const payload = await adminAction({ action: "settings", gstRate, defaultCommission: commission });
            if (payload) toast("Settings saved.");
          },
          { signal }
        );
      });
    }

    async function boot() {
      let response: Response;
      try {
        response = await fetch("/api/admin/portal", { signal });
      } catch (error) {
        if ((error as Error).name === "AbortError") return;
        throw error;
      }
      if (!response.ok || cancelled) return;
      const data = (await response.json()) as Portal;
      if (cancelled) return;
      portalRef.current = data;
      hydrate(data);
      bind(data);
      markAdpinzHydrated();
    }

    void boot();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [pathname, router]);

  return <div data-adpinz-live="1" hidden />;
}
