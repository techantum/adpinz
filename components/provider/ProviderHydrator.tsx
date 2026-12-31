"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MobileGate } from "@/components/auth/MobileGate";
import { inr } from "@/lib/format";
import { markAdpinzHydrated } from "@/components/stitch/hydration";
import { bindPlacesAutocomplete } from "@/lib/places-client";
import { goToHref, toInternalProviderPath } from "@/lib/portal-href";
import {
  inferListingService,
  isCatalogService,
  listingMatchesService,
  PROVIDER_SERVICES,
  serviceCreateHref,
  serviceInventoryHref,
} from "@/lib/service-catalog";

type Portal = {
  user: { id: string; name: string; email: string; phone?: string | null };
  provider: {
    id: string;
    companyName: string;
    contactName: string;
    gstNumber: string;
    address: string;
    city: string;
    bankAccount: string;
    logoPath?: string | null;
    preferences?: Record<string, boolean> | null;
    kycStatus: string;
    onboardingStatus: string;
    primaryCategory: string;
  };
  checklist: { percent: number; status: string; approved: boolean };
  stats: {
    listings: number;
    activeListings: number;
    booked: number;
    enquiries: number;
    bookings: number;
    revenue: number;
    customers: number;
    partners: number;
    agents?: number;
    activeAgents?: number;
    agentBookings?: number;
    agentBookingValue?: number;
  };
  listings: Listing[];
  bookings: Booking[];
  customers: Customer[];
  partners: Partner[];
  enquiries: Enquiry[];
  quotations: Quotation[];
  payments: Payment[];
  masters: Master[];
  masterGroups?: Record<string, { id: string; label: string; value: string; parentValue?: string }[]>;
  citiesByState?: Record<string, string[]>;
  catalog?: {
    categories: { id: string; slug: string; name: string; icon: string; subcategories: { id: string; slug: string; name: string; icon: string }[] }[];
    subcategories: { id: string; slug: string; name: string; categorySlug: string; icon: string }[];
  };
  genres: Genre[];
  slots: Slot[];
  proofs: Proof[];
  integrations?: {
    resend: boolean;
    razorpay: boolean;
    places: boolean;
    recaptcha: boolean;
    ga4: boolean;
    google: boolean;
  };
};

type Listing = {
  id: string;
  title: string;
  slug: string;
  city: string;
  area: string;
  address: string;
  dimensions: string;
  illumination: string;
  price: number;
  status: string;
  approvalStatus: string;
  genreId: string;
  genre: string;
  genreSlug?: string;
  category: string;
  categorySlug: string;
  image: string;
  service?: string;
};

type Booking = {
  id: string;
  campaignName: string;
  status: string;
  startDate: string;
  endDate: string;
  subtotal: number;
  gstAmount: number;
  totalAmount: number;
  listingId: string;
  listingTitle: string;
  listingCity: string;
  listingArea: string;
  listingDimensions: string;
  customerName: string;
  paid: boolean;
  invoiceNumber: string;
  proofCount: number;
  source?: string;
  channel?: string;
  agentName?: string;
  agentCode?: string;
};

type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  city: string;
  address: string;
};

type Partner = {
  id: string;
  name: string;
  email: string;
  phone: string;
  roleTitle: string;
  status: string;
};

type Enquiry = {
  id: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
  customerName: string;
  listingTitle: string;
  listingId: string | null;
};

type Quotation = {
  id: string;
  title: string;
  status: string;
  subtotal: number;
  total: number;
  createdAt: string;
  enquiryId: string | null;
};

type Payment = {
  id: string;
  bookingId: string;
  transactionId: string;
  paymentMethod: string;
  amount: number;
  status: string;
  paidAt: string | null;
  campaignName: string;
  notes: string;
};

type Master = { id: string; groupKey: string; label: string; value: string; isActive: boolean };
type Genre = { id: string; name: string; slug: string; category: string; categorySlug: string };
type Slot = {
  id: string;
  listingId: string;
  listingTitle: string;
  listingArea: string;
  startDate: string;
  endDate: string;
  status: string;
};
type Proof = {
  id: string;
  bookingId: string;
  imagePath: string;
  gpsCoords: string;
  notes: string;
  uploadedAt: string;
  campaignName: string;
  listingTitle: string;
};

function esc(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] || char);
}

function val(id: string) {
  const el = document.getElementById(id) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null;
  return el?.value?.trim() || "";
}

function setVal(id: string, value: string) {
  const el = document.getElementById(id) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null;
  if (!el) return;
  if (el instanceof HTMLSelectElement && value && ![...el.options].some((option) => option.value === value || option.text === value)) {
    el.insertAdjacentHTML("beforeend", `<option value="${esc(value)}">${esc(value)}</option>`);
  }
  el.value = value;
}

function setText(id: string, value: string) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function formatDate(value: string | Date | null) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function parseMoney(value: string) {
  return Number(String(value).replace(/[^0-9.]/g, "")) || 0;
}

function parseDate(value: string) {
  if (!value) return new Date().toISOString().slice(0, 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const parsed = new Date(value);
  if (!Number.isNaN(parsed.getTime())) return parsed.toISOString().slice(0, 10);
  return new Date().toISOString().slice(0, 10);
}

function isoDay(value: string) {
  return value.slice(0, 10);
}

function bookingSource(booking: Booking) {
  if (booking.source === "AGENT") return "Agent";
  if (booking.source === "PARTNER_MANUAL") return "Partner Manual";
  if (booking.source === "PARTNER_ONLINE" || booking.source === "PARTNER_MICROSITE") return "Partner Direct";
  if (booking.source === "EXTERNAL_API") return "External/API";
  const hay = `${booking.campaignName} ${booking.customerName}`.toLowerCase();
  if (hay.includes("partner")) return "Partner Direct";
  if (hay.includes("manual") || hay.includes("direct")) return "Partner Manual";
  return "B2C – Adpinz";
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("") || "AP";
}

function statusLabel(status: string) {
  return status.replaceAll("_", " ");
}

function fillSelect(id: string, options: { value: string; label: string }[], selected?: string) {
  const select = document.getElementById(id) as HTMLSelectElement | null;
  if (!select) return;
  select.innerHTML = options
    .map((option) => `<option value="${esc(option.value)}">${esc(option.label)}</option>`)
    .join("");
  if (selected && options.some((option) => option.value === selected)) select.value = selected;
  else if (selected) {
    select.insertAdjacentHTML("beforeend", `<option value="${esc(selected)}">${esc(selected)}</option>`);
    select.value = selected;
  }
}

function compactMoney(value: number) {
  return value >= 100000 ? `₹${(value / 100000).toFixed(2)}L` : inr(value);
}

function setKpi(label: string, value: string) {
  const nodes = Array.from(document.querySelectorAll("main span, main p"));
  const lab = nodes.find((node) => node.textContent?.trim() === label);
  const host = lab?.closest("article") || lab?.parentElement?.parentElement;
  const display = host?.querySelector("[data-design-text-token='display-md']");
  if (display) display.textContent = value;
}

function setKpiHint(label: string, hint: string) {
  const nodes = Array.from(document.querySelectorAll("main p"));
  const lab = nodes.find((node) => node.textContent?.trim() === label);
  const host = lab?.closest("article");
  const caption = host?.querySelector("p.font-body, p[data-design-text-token='caption']");
  if (caption) caption.textContent = hint;
}

async function uploadFile(input: HTMLInputElement | null) {
  const file = input?.files?.[0];
  if (!file) return "";
  const form = new FormData();
  form.set("file", file);
  const response = await fetch("/api/upload", { method: "POST", body: form });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error || "Upload failed.");
  return String(payload.path || "");
}

export function ProviderHydrator({ recordId }: { recordId?: string }) {
  const pathname = toInternalProviderPath(usePathname());
  const router = useRouter();
  const go = (href: string) => goToHref(href, router.push);
  const [gateOpen, setGateOpen] = useState(false);
  const retryRef = useRef<null | (() => Promise<void>)>(null);
  const portalRef = useRef<Portal | null>(null);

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
      if (payload.code === "STEP_UP_REQUIRED") {
        retryRef.current = async () => {
          await requestJson(url, init);
          router.refresh();
        };
        setGateOpen(true);
        return null;
      }
      if (!response.ok) {
        window.alert(payload.error || "Unable to save this record.");
        return null;
      }
      return payload;
    }

    function hydrateChrome(data: Portal) {
      const company = data.provider.companyName || data.user.name;
      document.querySelectorAll("span, h2, p").forEach((node) => {
        const text = node.textContent?.trim();
        if (text === "ABC Media Solutions") node.textContent = company;
        if (text === "Welcome back, ABC Media Solutions!") node.textContent = `Welcome back, ${company}!`;
        if (text === "AP") node.textContent = initials(company);
      });
      document.querySelectorAll("#app-sidebar a").forEach((link) => {
        const text = link.textContent || "";
        const badge = link.querySelector("span.tabular-nums, span.rounded-full");
        if (!badge) return;
        if (text.includes("Partners") || text.includes("Team")) badge.textContent = String(data.stats.partners).padStart(2, "0");
        if (text.includes("Enquiries")) badge.textContent = String(data.stats.enquiries).padStart(2, "0");
        if (text.includes("Master Data")) badge.textContent = String(data.masters.length);
      });
      void fetch("/api/public/cms?slugs=global")
        .then((res) => (res.ok ? res.json() : null))
        .then((cms) => {
          const b = cms?.branding;
          if (!b) return;
          const raw = b.logoDarkPath || b.logoLightPath || "";
          const logoUrl = raw && !raw.startsWith("/images/welcome_skyline") ? raw : "";
          const wm = b.config?.wordmark || "adpinz";
          const brandAnchor = document.querySelector<HTMLAnchorElement>("#app-sidebar > div:first-child a");
          if (!brandAnchor) return;
          if (logoUrl) {
            brandAnchor.innerHTML = `<img src="${logoUrl}" alt="${wm}" style="min-height:60px;height:60px;max-height:68px;max-width:100%;width:auto;object-fit:contain;" />`;
          } else {
            const span = brandAnchor.querySelector("span");
            if (span) span.textContent = wm;
          }
        })
        .catch(() => undefined);
      const nav = document.querySelector("#app-sidebar nav");
      if (nav && !document.getElementById("partner-agents-nav")) {
        const agentsLink = document.createElement("a");
        agentsLink.id = "partner-agents-nav";
        agentsLink.href = "/provider/agents";
        agentsLink.className = "flex items-center justify-between px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change";
        agentsLink.innerHTML = `<span class="flex items-center gap-2.5"><span class="material-symbols-outlined text-[20px] text-sidebar-muted">groups</span><span>Agents</span></span><span class="tabular-nums font-label text-caption text-sidebar-muted">${String(data.stats.agents || 0).padStart(2, "0")}</span>`;
        const partnersLink = Array.from(nav.querySelectorAll("a")).find((link) => (link.textContent || "").includes("Partners"));
        if (partnersLink?.parentElement) partnersLink.parentElement.insertAdjacentElement("afterend", agentsLink);
        else nav.appendChild(agentsLink);
      }
    }

    function hydrateDashboard(data: Portal) {
      setKpi("Total Listings", String(data.stats.listings));
      setKpi("Active Enquiries", String(data.stats.enquiries));
      setKpi("Bookings", String(data.stats.bookings).padStart(2, "0"));
      setKpi("Total Revenue", data.stats.revenue >= 100000 ? `₹${(data.stats.revenue / 100000).toFixed(2)}L` : inr(data.stats.revenue));
      setKpi("Total Agents", String(data.stats.agents || 0));
      setKpi("Active Agents", String(data.stats.activeAgents || 0));
      setKpi("Agent Bookings", String(data.stats.agentBookings || 0));
      const kpiGrid = Array.from(document.querySelectorAll("main section")).find((node) => (node.textContent || "").includes("Total Listings"));
      if (kpiGrid && !document.getElementById("partner-agent-metrics")) {
        const metrics = document.createElement("section");
        metrics.id = "partner-agent-metrics";
        metrics.className = "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md";
        metrics.innerHTML = [
          ["Total Agents", String(data.stats.agents || 0)],
          ["Active Agents", String(data.stats.activeAgents || 0)],
          ["Agent Bookings", String(data.stats.agentBookings || 0)],
          ["Agent Booking Value", inr((data.stats as { agentBookingValue?: number }).agentBookingValue || 0)],
        ]
          .map(
            ([label, value]) =>
              `<article class="bg-surface border border-border rounded-md p-card-pad shadow-sm min-h-[132px]"><p class="font-label text-label-md text-on-surface-muted">${label}</p><p class="font-display text-display-md text-on-surface tabular-nums mt-2">${value}</p></article>`
          )
          .join("");
        kpiGrid.insertAdjacentElement("afterend", metrics);
      }
      document.querySelectorAll("main span").forEach((node) => {
        if (/↑ \+\d+%/.test(node.textContent || "")) node.textContent = "Live";
      });

      const counts: Record<string, number> = {};
      data.listings.forEach((listing) => {
        counts[listing.category] = (counts[listing.category] || 0) + 1;
      });
      document.querySelectorAll('[aria-label="Advertising Categories"] a').forEach((card) => {
        const heading = card.querySelector("h3")?.textContent?.trim() || "";
        const pill = Array.from(card.querySelectorAll("span")).find((span) => /Listings$/.test(span.textContent || ""));
        if (pill) pill.textContent = `${counts[heading] || 0} Listings`;
      });

      const enquiryBody = document.querySelector("main table tbody");
      if (enquiryBody) {
        enquiryBody.innerHTML = data.enquiries.length
          ? data.enquiries
              .slice(0, 6)
              .map(
                (enquiry) => `<tr class="h-14 hover:bg-surface-subtle transition-colors duration-state-change">
                  <td class="pl-5 pr-3 py-3"><div class="flex items-center gap-2.5"><span class="material-symbols-outlined text-[18px] text-on-surface-muted shrink-0">apartment</span><span class="font-label text-label-md text-on-surface">${esc(enquiry.subject)}</span></div></td>
                  <td class="px-3 py-3"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm whitespace-nowrap">${esc(enquiry.listingTitle || "Inventory")}</span></td>
                  <td class="px-3 py-3"><span class="font-body text-body-sm text-on-surface-muted">${esc(enquiry.customerName)}</span></td>
                  <td class="px-3 py-3"><span class="font-body text-body-sm text-on-surface-muted tabular-nums whitespace-nowrap">${esc(formatDate(enquiry.createdAt))}</span></td>
                  <td class="pl-3 pr-5 py-3"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm whitespace-nowrap">${esc(statusLabel(enquiry.status))}</span></td>
                </tr>`
              )
              .join("")
          : `<tr><td class="pl-5 pr-5 py-4 font-body text-body-sm text-on-surface-muted" colspan="5">No enquiries yet.</td></tr>`;
      }

      const listingsCard = document.querySelector('[data-component-id="card-listings"] .divide-y');
      if (listingsCard) {
        listingsCard.innerHTML = data.listings.length
          ? data.listings
              .slice(0, 4)
              .map(
                (listing) => `<a href="/provider/hoardings/${esc(listing.id)}/edit" class="p-4 px-5 flex items-center justify-between gap-3 hover:bg-surface-subtle transition-colors duration-state-change flex-1">
                  <div class="flex items-center gap-3.5 min-w-0">
                    <img src="${esc(listing.image)}" alt="${esc(listing.title)}" class="w-16 h-12 rounded object-cover border border-border shrink-0" />
                    <div class="min-w-0">
                      <h3 class="font-title text-title-md text-on-surface">${esc(listing.title)}</h3>
                      <div class="mt-1.5 flex flex-wrap items-center gap-2.5">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm">${esc(listing.category)}</span>
                        <span class="font-body text-body-sm text-on-surface-muted">${esc(listing.city)}</span>
                      </div>
                    </div>
                  </div>
                  <span class="font-label text-label-md text-on-surface tabular-nums whitespace-nowrap">${esc(inr(listing.price))}</span>
                </a>`
              )
              .join("")
          : `<p class="p-5 font-body text-body-sm text-on-surface-muted">No listings yet. Add inventory to get started.</p>`;
      }
    }

    function selectedService() {
      const value = new URLSearchParams(window.location.search).get("service") || "";
      return isCatalogService(value) ? value : "";
    }

    function ensureCatalogServiceNav() {
      document.querySelectorAll<HTMLUListElement>("#app-sidebar ul").forEach((list) => {
        const labels = Array.from(list.querySelectorAll("a")).map((link) => (link.textContent || "").replace(/\s+/g, " ").trim());
        const group = labels.includes("Wall Branding")
          ? "outdoor"
          : labels.includes("Airport Advertising")
            ? "indoor"
            : labels.includes("Website Banner Ads")
              ? "digital"
              : "";
        if (!group) return;
        const sample = list.querySelector("a");
        PROVIDER_SERVICES.filter((item) => item.category === group && !labels.includes(item.name)).forEach((item) => {
          const row = document.createElement("li");
          const link = document.createElement("a");
          link.href = serviceInventoryHref(item.name);
          link.className = sample?.className || "flex items-center gap-2 py-1.5 px-3 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface";
          const bullet = document.createElement("span");
          bullet.className = "w-1 h-1 rounded-full bg-sidebar-muted shrink-0";
          const text = document.createElement("span");
          text.textContent = item.name;
          link.append(bullet, text);
          row.appendChild(link);
          list.appendChild(row);
        });
      });
    }

    function alignInventoryNav() {
      const service = selectedService();
      const onInventory = pathname === "/provider/hoardings" || pathname.startsWith("/provider/hoardings/");
      document.querySelectorAll<HTMLAnchorElement>("#app-sidebar a").forEach((link) => {
        const label = (link.textContent || "").replace(/\s+/g, " ").trim();
        if (label === "My Inventory") {
          link.setAttribute("href", "/provider/hoardings");
          const active = onInventory && !service && pathname === "/provider/hoardings";
          link.classList.toggle("bg-adpinz-yellow", active);
          link.classList.toggle("text-on-adpinz-yellow", active);
          if (active) link.setAttribute("aria-current", "page");
          else link.removeAttribute("aria-current");
          return;
        }
        if (!isCatalogService(label) && !PROVIDER_SERVICES.some((item) => label.endsWith(item.name))) return;
        const serviceName = PROVIDER_SERVICES.find((item) => label === item.name || label.endsWith(item.name))?.name;
        if (!serviceName) return;
        link.setAttribute("href", serviceInventoryHref(serviceName));
        const active = onInventory && service === serviceName;
        link.classList.toggle("bg-adpinz-yellow", active);
        link.classList.toggle("text-on-adpinz-yellow", active);
        link.classList.toggle("text-sidebar-muted", !active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
      document.querySelectorAll<HTMLAnchorElement>('a[href="/provider/hoardings/new"], a[href^="/provider/hoardings/new"]').forEach((link) => {
        link.setAttribute("href", serviceCreateHref(service));
      });
    }

    function hydrateHoardings(data: Portal) {
      const service = selectedService();
      const category = new URLSearchParams(window.location.search).get("category") || "";
      const listings = data.listings.filter((listing) => {
        if (service && !listingMatchesService(listing, service)) return false;
        if (category && listing.categorySlug !== category) return false;
        return true;
      });
      const heading = service || (category ? `${category[0].toUpperCase()}${category.slice(1)} Inventory` : "My Inventory");
      setKpi("Total Listings", String(listings.length));
      document.querySelectorAll("main p, main span").forEach((node) => {
        if (node.textContent?.trim() === "Total Listings" || node.textContent?.trim() === "Total Hoardings") {
          node.textContent = service ? `${service} Listings` : "Total Listings";
        }
      });
      setKpi("Active Listings", String(listings.filter((listing) => listing.status === "ACTIVE").length));
      setKpi("Booked", String(data.stats.booked).padStart(2, "0"));
      setKpi("Total Views", String(data.stats.enquiries + data.stats.bookings));
      document.querySelectorAll("main span").forEach((node) => {
        if (/↑ \+\d+%/.test(node.textContent || "")) node.textContent = "Live";
      });
      document.querySelectorAll("h1, h2").forEach((node) => {
        const text = node.textContent?.trim() || "";
        if (text.includes("Hoarding Properties") || text === "Hoardings & Billboards" || text === "My Inventory" || text === "Hoardings" || text === "Inventory Listings") {
          node.textContent = text.includes("Properties") || text === "Inventory Listings" ? `${listings.length} ${heading} Listings` : heading;
        }
      });
      document.querySelectorAll("nav[aria-label='Breadcrumb'] span").forEach((node) => {
        if (node.textContent?.trim() === "Outdoor" || node.textContent?.trim() === "Inventory") {
          node.textContent = service ? "Services" : category ? "Inventory" : "Inventory";
        }
      });
      document.querySelectorAll("main p").forEach((node) => {
        if (node.textContent?.includes("Manage your hoarding properties") || node.textContent?.includes("Manage your inventory")) {
          node.textContent = service
            ? `Manage your ${service} inventory, availability, pricing and enquiries.`
            : "Manage your inventory, availability, pricing and enquiries.";
        }
      });
      document.querySelectorAll("a, span").forEach((node) => {
        if (node.textContent?.trim() === "Add New Hoarding" || node.textContent?.trim() === "Add Listing") {
          node.textContent = service ? `Add ${service}` : "Add Listing";
        }
      });
      const body = document.getElementById("hoarding-table-body");
      if (!body) return;
      body.innerHTML = listings.length
        ? listings
            .map((listing) => {
              const active = listing.status === "ACTIVE";
              return `<tr class="hover:bg-surface-subtle transition-colors duration-state-change" data-search="${esc(`${listing.title} ${listing.area} ${listing.city}`.toLowerCase())}" data-size="${esc(listing.dimensions)}" data-city="${esc(listing.city)}" data-id="${esc(listing.id)}">
                <td class="py-3 pl-4 pr-1.5"><input type="checkbox" aria-label="Select ${esc(listing.title)}" class="row-checkbox w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-on-surface" /></td>
                <td class="py-3 px-2"><div class="flex items-center gap-2.5"><img src="${esc(listing.image)}" alt="${esc(listing.title)}" class="w-12 h-9 rounded object-cover border border-border shrink-0" /><div><p class="font-label text-label-md text-on-surface whitespace-nowrap">${esc(listing.title)}</p><span class="inline-block mt-0.5 px-1.5 py-0.5 rounded bg-surface-subtle border border-border font-label text-caption text-on-surface-muted tabular-nums">ID: ${esc(listing.slug)}</span></div></div></td>
                <td class="py-3 px-2"><div class="flex items-start gap-1"><span class="material-symbols-outlined text-[15px] text-on-surface-muted mt-0.5 shrink-0">location_on</span><span class="font-body text-body-sm text-on-surface">${esc(listing.area)}, ${esc(listing.city)}</span></div></td>
                <td class="py-3 px-2"><span class="inline-flex items-center px-2 py-0.5 rounded-full bg-adpinz-yellow-soft text-on-warning-bg font-label text-label-sm tabular-nums whitespace-nowrap">${esc(listing.dimensions)}</span></td>
                <td class="py-3 px-2"><div class="space-y-0.5"><p class="flex items-center gap-1 font-label text-label-sm text-on-surface whitespace-nowrap"><span class="material-symbols-outlined text-[14px] text-on-surface-muted">directions_car</span><span>${esc(listing.genre)}</span></p><p class="flex items-center gap-1 font-body text-caption text-on-surface-muted whitespace-nowrap"><span class="material-symbols-outlined text-[14px]">visibility</span><span>${esc(listing.illumination)}</span></p></div></td>
                <td class="py-3 px-2"><p class="font-label text-label-md text-on-surface tabular-nums whitespace-nowrap">${esc(inr(listing.price))}</p><p class="font-body text-caption text-on-surface-muted">/ Month</p></td>
                <td class="py-3 px-2"><div class="font-body text-caption text-on-surface tabular-nums whitespace-nowrap"><p>${esc(listing.approvalStatus)}</p><p>${esc(listing.status)}</p></div></td>
                <td class="py-3 px-2"><button type="button" role="switch" aria-checked="${active}" data-toggle-listing="${esc(listing.id)}" class="status-toggle inline-flex items-center gap-1.5 px-2 py-1 rounded-full ${active ? "bg-success-bg text-on-success-bg" : "bg-surface-subtle text-on-surface"} font-label text-label-sm"><span class="w-3 h-3 rounded-full ${active ? "bg-success" : "bg-on-surface-muted"} inline-block shrink-0"></span><span>${active ? "Active" : statusLabel(listing.status)}</span></button></td>
                <td class="py-3 pl-2 pr-4"><div class="flex items-center justify-end gap-0.5"><a href="/provider/hoardings/${esc(listing.id)}/edit" aria-label="Edit ${esc(listing.title)}" class="w-7 h-7 rounded hover:bg-surface-subtle text-on-surface-muted hover:text-on-surface inline-flex items-center justify-center"><span class="material-symbols-outlined text-[16px]">edit</span></a></div></td>
              </tr>`;
            })
            .join("")
        : `<tr><td class="py-6 px-4 font-body text-body-sm text-on-surface-muted" colspan="9">${service ? `No ${service} listings yet.` : "No listings yet. Add inventory to publish it on the marketplace."}</td></tr>`;

      const applySearch = () => {
        const query = ((document.getElementById("search-properties") as HTMLInputElement | null)?.value || "").toLowerCase();
        const city = (document.getElementById("filter-location") as HTMLSelectElement | null)?.value || "";
        body.querySelectorAll<HTMLElement>("tr[data-search]").forEach((row) => {
          const hay = row.dataset.search || "";
          const rowCity = row.dataset.city || "";
          row.hidden = Boolean((query && !hay.includes(query)) || (city && city !== "All Locations" && !rowCity.toLowerCase().includes(city.toLowerCase()) && city !== ""));
        });
      };
      document.getElementById("search-properties")?.addEventListener("input", applySearch, { signal });
      document.getElementById("filter-location")?.addEventListener("change", applySearch, { signal });

      body.querySelectorAll<HTMLButtonElement>("[data-toggle-listing]").forEach((button) => {
        button.addEventListener(
          "click",
          async () => {
            const listing = data.listings.find((item) => item.id === button.dataset.toggleListing);
            if (!listing) return;
            const nextStatus = listing.status === "ACTIVE" ? "PAUSED" : "ACTIVE";
            const payload = await requestJson("/api/provider/listings", {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                id: listing.id,
                title: listing.title,
                city: listing.city,
                area: listing.area,
                address: listing.address,
                dimensions: listing.dimensions,
                illumination: listing.illumination,
                pricePerMonth: listing.price,
                genreId: listing.genreId,
                imagePath: listing.image,
                status: nextStatus,
              }),
            });
            if (payload) window.location.reload();
          },
          { signal }
        );
      });
    }

    function populateListingForm(data: Portal, listing?: Listing) {
      const serviceName = listing ? inferListingService(listing) : selectedService();
      const service = PROVIDER_SERVICES.find((item) => item.name === serviceName);
      const preferredGenre =
        listing?.genreId ||
        data.genres.find((genre) => genre.name === service?.genre)?.id ||
        data.genres.find((genre) => genre.categorySlug === service?.category)?.id;
      fillSelect(
        "media-genre",
        data.genres.map((genre) => ({ value: genre.id, label: genre.name })),
        preferredGenre
      );
      fillSelect(
        "ad-type",
        data.genres.map((genre) => ({ value: genre.id, label: genre.name })),
        preferredGenre
      );
      fillSelect(
        "service-category",
        [
          { value: "Outdoor", label: "Outdoor Advertising" },
          { value: "Indoor", label: "Indoor Advertising" },
          { value: "Digital", label: "Digital Advertising" },
        ],
        listing?.categorySlug === "indoor" || listing?.category === "Indoor" || listing?.category === "Indoor Advertising"
          ? "Indoor"
          : listing?.categorySlug === "digital" || listing?.category === "Digital" || listing?.category === "Digital Advertising"
            ? "Digital"
            : listing
              ? "Outdoor"
              : service?.category === "indoor"
                ? "Indoor"
                : service?.category === "digital"
                  ? "Digital"
                  : service
                    ? "Outdoor"
                    : undefined
      );
      document.querySelectorAll("h2").forEach((node) => {
        if (node.textContent?.trim() === "Edit Hoarding Listing" || node.textContent?.trim() === "Edit Listing") {
          node.textContent = listing ? `Edit ${inferListingService(listing)}` : "Edit Listing";
        }
        if (node.textContent?.trim() === "Add New Hoarding Listing" || node.textContent?.trim() === "Add Listing") {
          node.textContent = serviceName ? `Add ${serviceName}` : "Add Listing";
        }
      });
      document.querySelectorAll("a, span, p").forEach((node) => {
        if (node.textContent?.trim() === "Back to Hoardings" || node.textContent?.trim() === "Back to Inventory") {
          node.textContent = "Back to Inventory";
          const link = node.closest("a");
          const target = listing ? inferListingService(listing) : serviceName;
          if (link) link.setAttribute("href", serviceInventoryHref(isCatalogService(target) ? target : ""));
        }
        if (node.textContent?.includes("List your hoarding property")) {
          node.textContent = serviceName
            ? `List your ${serviceName} inventory with complete details, highlights, pricing and availability.`
            : "List your inventory with complete details, highlights, pricing and availability.";
        }
      });
      if (!listing) {
        const title = document.getElementById("listing-title") as HTMLInputElement | null;
        if (title && /hoarding/i.test(title.value)) title.value = "";
      }
      if (listing) {
        setVal("listing-title", listing.title);
        setVal("listing-description", `${listing.title} in ${listing.area}, ${listing.city}.`);
        setVal("loc-city", listing.city);
        setVal("loc-area", listing.area);
        setVal("spec-size", listing.dimensions);
        setVal("spec-illumination", listing.illumination);
        setVal("rental-price", listing.price.toLocaleString("en-IN"));
        const preview = document.querySelector<HTMLImageElement>("#add-hoarding-form img, #edit-hoarding-form img");
        if (preview) preview.src = listing.image;
      }
    }

    async function saveListing(data: Portal, status: "DRAFT" | "ACTIVE", listing?: Listing) {
      const title = val("listing-title");
      const city = val("loc-city") || listing?.city || "";
      const area = val("loc-area") || listing?.area || "";
      const pin = val("loc-pin");
      const dimensions = val("spec-size") || listing?.dimensions || "Standard";
      const illumination = val("spec-illumination") || listing?.illumination || "Backlit";
      const price = parseMoney(val("rental-price")) || listing?.price || 0;
      const genreValue = val("media-genre") || val("ad-type") || listing?.genreId || data.genres[0]?.id || "";
      const genre = data.genres.find((item) => item.id === genreValue || item.name === genreValue || item.slug === genreValue);
      const fileInput = document.querySelector<HTMLInputElement>('#add-hoarding-form input[type="file"], #edit-hoarding-form input[type="file"]');
      let imagePath = listing?.image || "";
      try {
        const uploaded = await uploadFile(fileInput);
        if (uploaded) imagePath = uploaded;
      } catch (error) {
        window.alert(error instanceof Error ? error.message : "Upload failed.");
        return;
      }
      const payload = await requestJson("/api/provider/listings", {
        method: listing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: listing?.id,
          title,
          city,
          area,
          address: [area, city, pin].filter(Boolean).join(", ") || listing?.address || area,
          dimensions,
          illumination,
          pricePerMonth: price,
          genreId: genre?.id || listing?.genreId,
          imagePath: imagePath || undefined,
          status,
        }),
      });
      if (payload) go(serviceInventoryHref(listing ? inferListingService(listing) : selectedService()));
    }

    function hydrateCustomers(data: Portal) {
      const spendByCustomer = new Map<string, number>();
      data.bookings.forEach((booking) => {
        spendByCustomer.set(booking.customerName, (spendByCustomer.get(booking.customerName) || 0) + booking.totalAmount);
      });
      const top = [...spendByCustomer.entries()].sort((left, right) => right[1] - left[1])[0];
      const repeat = data.customers.filter((customer) => data.bookings.filter((booking) => booking.customerName === (customer.company || customer.name) || booking.customerName === customer.name).length > 1).length;
      setKpi("Total Active Clients", String(data.customers.length));
      setKpiHint("Total Active Clients", `${data.customers.length} live customer records`);
      setKpi("Repeat Booking Rate", `${data.customers.length ? Math.round((repeat / data.customers.length) * 100) : 0}%`);
      setKpiHint("Repeat Booking Rate", `${repeat} clients booked more than once`);
      setKpi("Top Account Spend", top ? compactMoney(top[1]) : "₹0");
      setKpiHint("Top Account Spend", top ? top[0] : "No billed accounts yet");
      setKpi("GSTIN Pending", "00");
      setKpiHint("GSTIN Pending", data.provider.gstNumber ? "Provider GSTIN is on file" : "Add GSTIN in business profile");
      const body = document.getElementById("customers-tbody");
      if (!body) return;
      body.innerHTML = data.customers.length
        ? data.customers
            .map(
              (customer) => `<tr class="hover:bg-surface-subtle transition-colors duration-state-change">
                <td class="pl-5 pr-3 py-3.5"><p class="font-label text-label-md text-on-surface">${esc(customer.company || customer.name)}</p><p class="font-body text-caption text-on-surface-muted tabular-nums">${esc(customer.city || customer.address || "—")}</p></td>
                <td class="px-3 py-3.5"><p class="font-body text-body-sm text-on-surface">${esc(customer.name)}</p><p class="font-body text-caption text-on-surface-muted tabular-nums">${esc(customer.phone || customer.email)}</p></td>
                <td class="px-3 py-3.5"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption">Direct</span></td>
                <td class="px-3 py-3.5 font-label text-label-md text-on-surface tabular-nums">${esc(customer.email)}</td>
                <td class="px-3 py-3.5 text-right font-label text-label-md text-on-surface tabular-nums">${esc(customer.city || "—")}</td>
                <td class="pl-3 pr-5 py-3.5 text-right"><a href="/provider/customers/${esc(customer.id)}/edit" class="font-label text-label-sm text-info hover:underline">Edit</a></td>
              </tr>`
            )
            .join("")
        : `<tr><td class="pl-5 pr-5 py-4 font-body text-body-sm text-on-surface-muted" colspan="6">No customers yet.</td></tr>`;
    }

    function hydrateCustomerForm(customer?: Customer) {
      if (!customer) return;
      setVal("c-name", customer.company || customer.name);
      setVal("c-contact", customer.name);
      setVal("c-phone", customer.phone);
      setVal("c-email", customer.email);
      setVal("c-address", customer.address || customer.city);
    }

    function hydrateBookings(data: Portal) {
      const body = document.getElementById("bookings-table-body");
      if (!body) return;
      const render = () => {
        const query = ((document.getElementById("booking-search") as HTMLInputElement | null)?.value || "").toLowerCase();
        const status = (document.getElementById("status-filter") as HTMLSelectElement | null)?.value || "";
        const source = (document.getElementById("booking-source-filter") as HTMLSelectElement | null)?.value || "";
        const agent = (document.getElementById("booking-agent-filter") as HTMLSelectElement | null)?.value || "";
        const rows = data.bookings.filter((booking) => {
          const hay = `${booking.id} ${booking.campaignName} ${booking.customerName} ${booking.listingTitle} ${booking.agentName || ""} ${booking.agentCode || ""} ${bookingSource(booking)}`.toLowerCase();
          if (query && !hay.includes(query)) return false;
          if (status && !["all", "All", "All Statuses"].includes(status) && !statusLabel(booking.status).toLowerCase().includes(status.toLowerCase()) && booking.status !== status) return false;
          if (source && source !== "all" && bookingSource(booking) !== source) return false;
          if (agent && agent !== "all" && booking.agentCode !== agent && booking.agentName !== agent) return false;
          return true;
        });
        body.innerHTML = rows.length
          ? rows
              .map(
                (booking) => `<tr data-status="${esc(statusLabel(booking.status))}" class="hover:bg-surface-subtle transition-colors duration-state-change">
                  <td class="pl-5 pr-3 py-3.5"><p class="font-label text-label-md text-on-surface tabular-nums">${esc(booking.id.slice(-8).toUpperCase())}</p><p class="font-body text-caption text-on-surface-muted">${esc(booking.customerName)}</p></td>
                  <td class="px-3 py-3.5"><p class="font-label text-label-md text-on-surface">${esc(booking.listingTitle)}</p><p class="font-body text-caption text-on-surface-muted">${esc(booking.listingArea)} · ${esc(booking.listingDimensions)}</p></td>
                  <td class="px-3 py-3.5"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption">${esc(bookingSource(booking))}</span>${booking.agentName ? `<p class="font-body text-caption text-on-surface-muted mt-1">${esc(booking.agentName)} · ${esc(booking.agentCode || "")}</p>` : ""}</td>
                  <td class="px-3 py-3.5"><p class="font-body text-body-sm text-on-surface tabular-nums">${esc(formatDate(booking.startDate))} – ${esc(formatDate(booking.endDate))}</p></td>
                  <td class="px-3 py-3.5"><p class="font-label text-label-md text-on-surface tabular-nums">${esc(inr(booking.totalAmount))}</p><span class="inline-flex items-center px-2 py-0.5 rounded-full ${booking.paid ? "bg-success-bg text-on-success-bg" : "bg-warning-bg text-on-warning-bg"} font-label text-caption mt-0.5">${booking.paid ? "Paid" : "Unpaid"}</span></td>
                  <td class="px-3 py-3.5"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm">${esc(statusLabel(booking.status))}</span></td>
                  <td class="pl-3 pr-5 py-3.5 text-right"><a href="/provider/bookings/${esc(booking.id)}/edit" class="font-label text-label-sm text-on-surface hover:underline">Edit</a></td>
                </tr>`
              )
              .join("")
          : `<tr><td class="pl-5 pr-5 py-4 font-body text-body-sm text-on-surface-muted" colspan="7">No bookings match this filter.</td></tr>`;
      };
      render();
      const active = data.bookings.filter((booking) => booking.status !== "CANCELLED" && booking.status !== "COMPLETED");
      const confirmedValue = data.bookings.filter((booking) => booking.status !== "CANCELLED").reduce((sum, booking) => sum + booking.totalAmount, 0);
      const pendingValue = data.bookings.filter((booking) => !booking.paid && booking.status !== "CANCELLED").reduce((sum, booking) => sum + booking.totalAmount, 0);
      const week = Date.now() + 7 * 24 * 60 * 60 * 1000;
      const upcoming = data.bookings.filter((booking) => {
        const start = new Date(booking.startDate).getTime();
        return booking.status !== "CANCELLED" && start >= Date.now() && start <= week;
      });
      setKpi("Total Active Bookings", String(active.length));
      setKpi("Confirmed Order Value", confirmedValue >= 100000 ? `₹${(confirmedValue / 100000).toFixed(2)}L` : inr(confirmedValue));
      setKpi("Pending Payments", pendingValue >= 100000 ? `₹${(pendingValue / 100000).toFixed(2)}L` : inr(pendingValue));
      setKpi("Upcoming Starts (7d)", String(upcoming.length).padStart(2, "0"));
      const hints = Array.from(document.querySelectorAll("main p"));
      const activeHint = hints.find((node) => /Adpinz ·/.test(node.textContent || ""));
      if (activeHint) activeHint.textContent = `${active.length} live bookings across ${data.stats.listings} sites`;
      const revenueHint = hints.find((node) => /booked revenue/.test(node.textContent || ""));
      if (revenueHint) revenueHint.textContent = "Live booked revenue";
      const pendingHint = hints.find((node) => /invoices awaiting settlement/.test(node.textContent || ""));
      if (pendingHint) pendingHint.textContent = `${data.bookings.filter((booking) => !booking.paid && booking.status !== "CANCELLED").length} invoices awaiting settlement`;
      const artworkHint = hints.find((node) => /artworks approved/.test(node.textContent || ""));
      if (artworkHint) {
        const withProof = data.bookings.filter((booking) => booking.proofCount > 0).length;
        artworkHint.textContent = `${withProof} proofs uploaded · ${data.bookings.length - withProof} pending`;
      }
      const selected = data.bookings[0];
      const detailTitle = document.getElementById("detail-title");
      if (detailTitle) {
        detailTitle.textContent = selected
          ? `${selected.id.slice(-8).toUpperCase()} — ${selected.customerName}`
          : "No booking selected";
      }
      const detailCard = detailTitle?.closest("section, div.bg-surface, aside") || detailTitle?.parentElement?.parentElement?.parentElement;
      if (detailCard && selected) {
        const captions = Array.from(detailCard.querySelectorAll("p.font-body, p[data-design-text-token='caption']"));
        if (captions[0]) captions[0].textContent = `${selected.listingTitle} · ${selected.listingArea}`;
        if (captions[1]) captions[1].textContent = `${formatDate(selected.startDate)} – ${formatDate(selected.endDate)}`;
        if (captions[2]) captions[2].textContent = selected.proofCount ? `${selected.proofCount} geo-tagged proof file${selected.proofCount === 1 ? "" : "s"} uploaded` : "Proof pending upload";
        if (captions[3]) captions[3].textContent = selected.invoiceNumber ? `Invoice ${selected.invoiceNumber}` : "Invoice will be issued after confirmation";
      }
      const search = document.getElementById("booking-search");
      if (search && !document.getElementById("booking-source-filter")) {
        const source = document.createElement("select");
        source.id = "booking-source-filter";
        source.className = "h-9 rounded border border-border bg-surface px-3 text-body-sm";
        source.innerHTML = `<option value="all">All Booking Sources</option><option>B2C – Adpinz</option><option>Partner Direct</option><option>Partner Manual</option><option>Agent</option><option>External/API</option>`;
        search.parentElement?.appendChild(source);
        const agent = document.createElement("select");
        agent.id = "booking-agent-filter";
        agent.className = "h-9 rounded border border-border bg-surface px-3 text-body-sm";
        const agents = Array.from(new Set(data.bookings.map((booking) => booking.agentName).filter(Boolean)));
        agent.innerHTML = `<option value="all">All Agents</option>${agents.map((name) => `<option>${esc(name || "")}</option>`).join("")}`;
        search.parentElement?.appendChild(agent);
      }
      document.getElementById("booking-search")?.addEventListener("input", render, { signal });
      document.getElementById("status-filter")?.addEventListener("change", render, { signal });
      document.getElementById("booking-source-filter")?.addEventListener("change", render, { signal });
      document.getElementById("booking-agent-filter")?.addEventListener("change", render, { signal });
    }

    function populateBookingForm(data: Portal, booking?: Booking) {
      fillSelect(
        "bk-site",
        data.listings.map((listing) => ({ value: listing.id, label: listing.title })),
        booking?.listingId
      );
      if (data.customers[0]) setVal("bk-client", booking?.customerName || data.customers[0].company || data.customers[0].name);
      if (booking) {
        setVal("bk-client", booking.campaignName);
        setVal("bk-start", booking.startDate.slice(0, 10));
        setVal("bk-end", booking.endDate.slice(0, 10));
        setVal("bk-mount", String(booking.subtotal));
        fillSelect(
          "bk-status",
          ["PENDING", "CONFIRMED", "IN_EXECUTION", "COMPLETED", "CANCELLED"].map((status) => ({ value: status, label: statusLabel(status) })),
          booking.status
        );
        setText("bk-sub", inr(booking.subtotal));
        setText("bk-gst", inr(booking.gstAmount));
        setText("bk-total", inr(booking.totalAmount));
      }
    }

    function hydratePartners(data: Portal) {
      const active = data.partners.filter((partner) => partner.status === "ACTIVE" || partner.status === "Active").length;
      const partnerBookings = data.bookings.filter((booking) => ["Partner Direct", "Partner Manual", "Agent"].includes(bookingSource(booking)));
      setKpi("Active Partners", String(active).padStart(2, "0"));
      setKpi("Partner Bookings (MTD)", String(partnerBookings.length).padStart(2, "0"));
      const partnerRevenue = partnerBookings.reduce((sum, booking) => sum + booking.totalAmount, 0);
      setKpi("Partner Revenue", partnerRevenue >= 100000 ? `₹${(partnerRevenue / 100000).toFixed(2)}L` : inr(partnerRevenue));
      setKpi("Marketplace Live Sync", data.stats.listings ? "100%" : "0%");
      document.querySelectorAll("main span").forEach((node) => {
        if (/↑ \+\d+%/.test(node.textContent || "")) node.textContent = "Live";
      });
      const body = document.getElementById("partners-table-body");
      if (!body) return;
      body.innerHTML = data.partners.length
        ? data.partners
            .map(
              (partner) => `<tr class="hover:bg-surface-subtle transition-colors duration-state-change">
                <td class="pl-5 pr-3 py-3.5"><p class="font-label text-label-md text-on-surface">${esc(partner.name)}</p><p class="font-body text-caption text-on-surface-muted">${esc(partner.phone || "—")} · ${esc(partner.email)}</p></td>
                <td class="px-3 py-3.5 font-body text-body-sm text-on-surface">${esc(partner.roleTitle)}</td>
                <td class="px-3 py-3.5"><span class="px-2 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-caption">Team access</span></td>
                <td class="px-3 py-3.5 font-label text-label-md text-on-surface tabular-nums">${esc(String(data.stats.listings).padStart(2, "0"))}</td>
                <td class="px-3 py-3.5"><span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-caption">Live Lock</span></td>
                <td class="px-3 py-3.5"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm">${esc(statusLabel(partner.status))}</span></td>
                <td class="pl-3 pr-5 py-3.5 text-right"><a href="/provider/partners/${esc(partner.id)}/edit" class="font-label text-label-sm text-info hover:underline">Edit Access</a></td>
              </tr>`
            )
            .join("")
        : `<tr><td class="pl-5 pr-5 py-4 font-body text-body-sm text-on-surface-muted" colspan="7">No partners invited yet.</td></tr>`;
    }

    function hydratePartnerForm(partner?: Partner) {
      if (!partner) return;
      setVal("p-company", partner.name);
      setVal("p-contact", partner.name);
      setVal("p-phone", partner.phone);
      setVal("p-email", partner.email);
      setVal("p-type", partner.roleTitle);
      setVal("p-status", partner.status === "ACTIVE" ? "Active" : partner.status);
    }

    function hydrateEnquiries(data: Portal) {
      const enquiryBody = document.querySelector("#panel-enquiries tbody");
      if (enquiryBody) {
        enquiryBody.innerHTML = data.enquiries.length
          ? data.enquiries
              .map(
                (enquiry) => `<tr class="hover:bg-surface-subtle transition-colors duration-state-change">
                  <td class="pl-5 pr-3 py-3.5"><p class="font-label text-label-md text-on-surface">${esc(enquiry.customerName)}</p><p class="font-body text-caption text-info">${esc(enquiry.subject)}</p></td>
                  <td class="px-3 py-3.5"><p class="font-label text-label-md text-on-surface">${esc(enquiry.listingTitle || "Inventory")}</p>
                    <p class="whitespace-pre-line break-words font-body text-body-sm text-on-surface">${esc(enquiry.message)}</p>
                    <p class="font-body text-caption text-on-surface-muted tabular-nums">${esc(formatDate(enquiry.createdAt))} · Ref ${esc(enquiry.id.slice(-8).toUpperCase())}</p>
                  </td>
                  <td class="px-3 py-3.5 font-label text-label-md text-on-surface tabular-nums">—</td>
                  <td class="px-3 py-3.5"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm">${esc(statusLabel(enquiry.status))}</span></td>
                  <td class="pl-3 pr-5 py-3.5 text-right"><a href="/provider/enquiries-quotations/new?enquiry=${esc(enquiry.id)}" class="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm">Build Quote</a></td>
                </tr>`
              )
              .join("")
          : `<tr><td class="pl-5 pr-5 py-4 font-body text-body-sm text-on-surface-muted" colspan="5">No enquiries yet.</td></tr>`;
      }
      const newCount = data.enquiries.filter((enquiry) => enquiry.status === "NEW").length || data.enquiries.length;
      const quotedValue = data.quotations.reduce((sum, quotation) => sum + quotation.total, 0);
      const converted = data.enquiries.filter((enquiry) => enquiry.status === "CLOSED" || enquiry.status === "QUOTED").length;
      setKpi("New Enquiries", String(newCount).padStart(2, "0"));
      setKpiHint("New Enquiries", `${data.enquiries.length} enquiries in the pipeline`);
      setKpi("Quotations Sent", String(data.quotations.length).padStart(2, "0"));
      setKpiHint("Quotations Sent", `${compactMoney(quotedValue)} quoted value`);
      setKpi("Conversion Rate", `${data.enquiries.length ? Math.round((converted / data.enquiries.length) * 100) : 0}%`);
      setKpiHint("Conversion Rate", `${converted} quoted or closed`);
      setKpi("Converted This Month", String(data.bookings.length).padStart(2, "0"));
      setKpiHint("Converted This Month", "Live bookings from marketplace and desk");
      const quoteBody = document.querySelector("#panel-quotations tbody");
      if (quoteBody) {
        quoteBody.innerHTML = data.quotations.length
          ? data.quotations
              .map(
                (quotation) => `<tr class="hover:bg-surface-subtle transition-colors duration-state-change">
                  <td class="pl-5 pr-3 py-3.5"><p class="font-label text-label-md text-on-surface tabular-nums">${esc(quotation.id.slice(-8).toUpperCase())}</p><p class="font-body text-caption text-on-surface-muted">${esc(quotation.title)}</p></td>
                  <td class="px-3 py-3.5 font-body text-body-sm text-on-surface">${esc(quotation.title)}</td>
                  <td class="px-3 py-3.5 font-label text-label-md text-on-surface tabular-nums">${esc(inr(quotation.total))}</td>
                  <td class="px-3 py-3.5"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm">${esc(statusLabel(quotation.status))}</span></td>
                </tr>`
              )
              .join("")
          : `<tr><td class="pl-5 pr-5 py-4 font-body text-body-sm text-on-surface-muted" colspan="4">No quotations yet.</td></tr>`;
      }
      const showTab = (tab: "enquiries" | "quotations") => {
        const enquiries = document.getElementById("panel-enquiries");
        const quotations = document.getElementById("panel-quotations");
        if (enquiries) enquiries.hidden = tab !== "enquiries";
        if (quotations) quotations.hidden = tab !== "quotations";
        (["enquiries", "quotations"] as const).forEach((name) => {
          const btn = document.getElementById(`tab-${name}`);
          if (!btn) return;
          const active = name === tab;
          btn.setAttribute("aria-selected", String(active));
          btn.className =
            "inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg font-label text-label-md transition-colors duration-state-change whitespace-nowrap " +
            (active ? "bg-adpinz-yellow text-on-adpinz-yellow shadow-sm" : "text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle");
        });
      };
      document.getElementById("tab-enquiries")?.addEventListener("click", () => showTab("enquiries"), { signal });
      document.getElementById("tab-quotations")?.addEventListener("click", () => showTab("quotations"), { signal });
    }

    function populateQuoteForm(data: Portal) {
      fillSelect(
        "q-enquiry",
        data.enquiries.map((enquiry) => ({ value: enquiry.id, label: `${enquiry.customerName} · ${enquiry.subject}` }))
      );
      fillSelect(
        "q-site",
        data.listings.map((listing) => ({ value: listing.id, label: listing.title }))
      );
      const params = new URLSearchParams(window.location.search);
      const enquiryId = params.get("enquiry");
      const enquiry = data.enquiries.find((item) => item.id === enquiryId) || data.enquiries[0];
      if (enquiry) {
        setVal("q-enquiry", enquiry.id);
        setVal("q-client", enquiry.customerName);
        if (enquiry.listingId) setVal("q-site", enquiry.listingId);
      }
      const listing = data.listings.find((item) => item.id === val("q-site")) || data.listings[0];
      if (listing) {
        setVal("q-mount", String(listing.price));
        const gst = Math.round(listing.price * 0.18);
        setText("q-subtotal", inr(listing.price));
        setText("q-gst", inr(gst));
        setText("q-total", inr(listing.price + gst));
      }
    }

    function hydratePayments(data: Portal) {
      const collected = data.payments.filter((payment) => payment.status === "PAID").reduce((sum, payment) => sum + payment.amount, 0);
      const pendingValue = data.bookings.filter((booking) => !booking.paid && booking.status !== "CANCELLED").reduce((sum, booking) => sum + booking.totalAmount, 0);
      const pendingCount = data.bookings.filter((booking) => !booking.paid && booking.status !== "CANCELLED").length;
      const booked = data.bookings.filter((booking) => booking.status !== "CANCELLED").reduce((sum, booking) => sum + booking.totalAmount, 0);
      const gst = data.bookings.filter((booking) => booking.paid).reduce((sum, booking) => sum + booking.gstAmount, 0);
      setKpi("Total Collected (Q1)", compactMoney(collected));
      setKpiHint("Total Collected (Q1)", `${booked ? Math.round((collected / booked) * 100) : 0}% of booked value`);
      setKpi("Pending Receivables", compactMoney(pendingValue));
      setKpiHint("Pending Receivables", `${pendingCount} open invoices due`);
      setKpi("Adpinz Payouts", compactMoney(collected));
      setKpiHint("Adpinz Payouts", `${data.payments.filter((payment) => payment.status === "PAID").length} settled marketplace payments`);
      setKpi("GST Collected (18%)", compactMoney(gst));
      setKpiHint("GST Collected (18%)", `${data.bookings.filter((booking) => booking.invoiceNumber).length} GST invoices ready`);
      const body = document.getElementById("invoices-tbody");
      if (!body) return;
      body.innerHTML = data.payments.length
        ? data.payments
            .map(
              (payment) => `<tr data-pay-status="${esc(statusLabel(payment.status))}" class="hover:bg-surface-subtle transition-colors duration-state-change">
                <td class="pl-5 pr-3 py-3.5"><p class="font-label text-label-md text-on-surface tabular-nums">${esc(payment.transactionId)} · ${esc(payment.campaignName)}</p><p class="font-body text-caption text-on-surface-muted tabular-nums">${esc(payment.paidAt ? formatDate(payment.paidAt) : "Pending")}</p></td>
                <td class="px-3 py-3.5"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption">${esc(payment.paymentMethod.replaceAll("_", " / "))}</span></td>
                <td class="px-3 py-3.5 font-label text-label-md text-on-surface tabular-nums">${esc(inr(payment.amount))}</td>
                <td class="px-3 py-3.5"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm">${esc(statusLabel(payment.status))}</span></td>
                <td class="pl-3 pr-5 py-3.5 text-right"><span class="font-label text-label-sm text-on-surface-muted">${payment.status === "PAID" ? "Settled" : "Open"}</span></td>
              </tr>`
            )
            .join("")
        : `<tr><td class="pl-5 pr-5 py-4 font-body text-body-sm text-on-surface-muted" colspan="5">No payments recorded yet.</td></tr>`;
    }

    function populatePaymentForm(data: Portal) {
      fillSelect(
        "rp-inv",
        data.bookings.map((booking) => ({ value: booking.id, label: `${booking.campaignName} · ${inr(booking.totalAmount)}` }))
      );
      const booking = data.bookings.find((item) => item.id === val("rp-inv")) || data.bookings[0];
      if (booking) {
        setVal("rp-amt", String(booking.totalAmount));
        setText("rp-inv-total", inr(booking.totalAmount));
        setText("rp-this-amt", inr(booking.totalAmount));
        setText("rp-bal", inr(0));
      }
    }

    function monthRange(label?: string) {
      const parsed = label ? new Date(`${label} 1`) : new Date();
      const start = Number.isNaN(parsed.getTime()) ? new Date() : parsed;
      const year = start.getFullYear();
      const month = start.getMonth();
      const last = new Date(year, month + 1, 0).getDate();
      const weeks = [
        { start: 1, end: Math.min(7, last) },
        { start: 8, end: Math.min(14, last) },
        { start: 15, end: Math.min(21, last) },
        { start: 22, end: last },
      ].filter((week) => week.start <= last);
      return { year, month, last, weeks, title: start.toLocaleString("en-IN", { month: "long", year: "numeric" }) };
    }

    function ymd(year: number, month: number, day: number) {
      return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    }

    function overlaps(startIso: string, endIso: string, year: number, month: number, from: number, to: number) {
      return isoDay(startIso) <= ymd(year, month, to) && isoDay(endIso) >= ymd(year, month, from);
    }

    function inMonth(startIso: string, endIso: string, year: number, month: number, last: number) {
      return overlaps(startIso, endIso, year, month, 1, last);
    }

    function hydrateCalendar(data: Portal) {
      fillSelect(
        "mb-property",
        data.listings.map((listing) => ({ value: listing.id, label: `${listing.title} · ${listing.area}` }))
      );
      fillSelect(
        "mb-partner",
        data.partners.map((partner) => ({ value: partner.id, label: partner.name }))
      );

      const monthSelect = document.getElementById("cal-month") as HTMLSelectElement | null;
      if (monthSelect && monthSelect.dataset.liveMonths !== "1") {
        const now = new Date();
        const options = [0, 1, 2, 3].map((offset) => {
          const date = new Date(now.getFullYear(), now.getMonth() + offset, 1);
          return date.toLocaleString("en-IN", { month: "long", year: "numeric" });
        });
        monthSelect.innerHTML = options.map((option) => `<option value="${esc(option)}">${esc(option)}</option>`).join("");
        monthSelect.dataset.liveMonths = "1";
      }
      const categorySelect = document.getElementById("cal-category") as HTMLSelectElement | null;
      if (categorySelect && categorySelect.dataset.liveCats !== "1") {
        const cats = Array.from(new Set(data.listings.map((listing) => listing.category)));
        categorySelect.innerHTML = `<option value="">All Categories</option>${cats
          .map((cat) => `<option value="${esc(cat)}">${esc(cat)}</option>`)
          .join("")}`;
        categorySelect.dataset.liveCats = "1";
      }

      const range = monthRange(monthSelect?.value);
      const category = categorySelect?.value || "";
      const source = (document.getElementById("cal-source") as HTMLSelectElement | null)?.value || "";
      const listings = data.listings.filter((listing) => !category || listing.category === category || listing.genre === category);

      const booked = data.bookings.filter(
        (booking) => booking.status !== "CANCELLED" && inMonth(booking.startDate, booking.endDate, range.year, range.month, range.last)
      );
      const blocked = data.slots.filter(
        (slot) =>
          (slot.status === "BLOCKED" || slot.status === "BOOKED") && inMonth(slot.startDate, slot.endDate, range.year, range.month, range.last)
      );
      const adpinzCount = booked.filter((booking) => bookingSource(booking) === "B2C – Adpinz").length;
      const manualCount = booked.filter((booking) => bookingSource(booking) === "Partner Manual").length;
      const partnerCount = booked.filter((booking) => bookingSource(booking) === "Partner Direct" || bookingSource(booking) === "Agent").length;
      document.querySelectorAll("#source-filter option, select option").forEach((option) => {
        if (option.textContent?.trim() === "Adpinz Online") option.textContent = "B2C – Adpinz";
        if (option.getAttribute("value") === "Adpinz Online") option.setAttribute("value", "B2C – Adpinz");
        if (option.textContent?.trim() === "Manual / Direct") option.textContent = "Partner Manual";
        if (option.getAttribute("value") === "Manual / Direct") option.setAttribute("value", "Partner Manual");
        if (option.textContent?.trim() === "Partner Booking") option.textContent = "Partner Direct";
        if (option.getAttribute("value") === "Partner Booking") option.setAttribute("value", "Partner Direct");
        if (option.textContent?.trim() === "API / External") option.textContent = "External/API";
        if (option.getAttribute("value") === "API / External") option.setAttribute("value", "External/API");
      });
      const calSource = document.getElementById("cal-source");
      if (calSource && !calSource.querySelector('option[value="Agent"]')) {
        calSource.insertAdjacentHTML("beforeend", `<option value="Agent">Agent</option>`);
      }
      const blockedCount = blocked.filter((slot) => slot.status === "BLOCKED").length;
      setKpi("Available Inventory", String(data.stats.activeListings || data.stats.listings));
      const bookedLabel = Array.from(document.querySelectorAll("main span")).find((node) =>
        (node.textContent || "").startsWith("Booked Slots")
      );
      if (bookedLabel) bookedLabel.textContent = `Booked Slots (${range.title.split(" ")[0].slice(0, 3)})`;
      setKpi(`Booked Slots (${range.title.split(" ")[0].slice(0, 3)})`, String(booked.length).padStart(2, "0"));
      setKpi("Partner Bookings", String(partnerCount).padStart(2, "0"));
      setKpi("Blocked / Conflicts", `${String(blockedCount).padStart(2, "0")} / 00`);
      const bookedHint = bookedLabel?.parentElement?.querySelector("span.font-body");
      if (bookedHint) bookedHint.textContent = `${adpinzCount} Adpinz · ${manualCount} Manual · ${partnerCount} Partner`;
      const availableHint = Array.from(document.querySelectorAll("main span")).find((node) =>
        (node.textContent || "").includes("Live on Adpinz Marketplace")
      );
      if (availableHint) availableHint.textContent = `${data.stats.activeListings} live on Adpinz Marketplace`;
      const blockedHint = Array.from(document.querySelectorAll("main span")).find((node) =>
        (node.textContent || "").includes("double-booking")
      );
      if (blockedHint) blockedHint.textContent = "Zero double-booking conflicts";

      const startInput = document.getElementById("mb-start") as HTMLInputElement | null;
      const endInput = document.getElementById("mb-end") as HTMLInputElement | null;
      if (startInput && startInput.value === "2027-02-15") startInput.value = ymd(range.year, range.month, 1);
      if (endInput && endInput.value === "2027-02-21") endInput.value = ymd(range.year, range.month, Math.min(7, range.last));
      const valueInput = document.getElementById("mb-value") as HTMLInputElement | null;
      if (valueInput && data.listings[0] && (valueInput.value === "1,60,000" || !valueInput.value)) {
        valueInput.value = String(data.listings[0].price);
      }
      fillSelect(
        "mb-partner",
        data.partners.length
          ? data.partners.map((partner) => ({ value: partner.id, label: partner.name }))
          : [{ value: "", label: "No partners yet" }]
      );

      const heading = document.querySelector('[aria-label="Inventory Timeline Grid"] h2');
      if (heading) heading.textContent = `${range.title} — Unified Inventory Schedule`;
      const locksHeading = Array.from(document.querySelectorAll("h2")).find((node) =>
        (node.textContent || "").startsWith("Active Channel Locks")
      );
      if (locksHeading) locksHeading.textContent = `Active Channel Locks (${range.title.split(" ")[0].slice(0, 3)} ${range.year})`;
      const headerCells = document.querySelectorAll('[aria-label="Inventory Timeline Grid"] thead th span');
      range.weeks.forEach((week, index) => {
        const cell = headerCells[index + 1];
        if (cell) cell.textContent = `Week ${index + 1} (${range.title.split(" ")[0].slice(0, 3)} ${String(week.start).padStart(2, "0")}–${String(week.end).padStart(2, "0")})`;
      });

      const gridBody = document.querySelector('[aria-label="Inventory Timeline Grid"] tbody');
      if (gridBody) {
        gridBody.innerHTML = listings.length
          ? listings
              .map((listing) => {
                const listingBookings = booked.filter((booking) => {
                  if (booking.listingId !== listing.id) return false;
                  if (!source || source === "All Booking Sources") return true;
                  return bookingSource(booking) === source;
                });
                const listingBlocks = blocked.filter((slot) => {
                  if (slot.listingId !== listing.id) return false;
                  if (!source || source === "All Booking Sources") return true;
                  return source === "Blocked" && slot.status === "BLOCKED";
                });
                const weekCells = range.weeks
                  .map((week) => {
                    const booking = listingBookings.find((item) => overlaps(item.startDate, item.endDate, range.year, range.month, week.start, week.end));
                    const block = listingBlocks.find((item) => overlaps(item.startDate, item.endDate, range.year, range.month, week.start, week.end));
                    if (booking) {
                      const kind = bookingSource(booking);
                      return `<td class="py-3.5 px-2"><div class="rounded bg-warning-bg border border-adpinz-yellow-tint px-3 py-2"><p class="font-label text-label-sm text-on-warning-bg">${esc(kind)} · #${esc(booking.id.slice(-6).toUpperCase())}</p><p class="font-body text-caption text-on-warning-bg">${esc(booking.customerName)} · ${esc(formatDate(booking.startDate))}–${esc(formatDate(booking.endDate))}</p></div></td>`;
                    }
                    if (block) {
                      return `<td class="py-3.5 px-2"><div class="rounded bg-surface-subtle border border-border px-3 py-2"><p class="font-label text-label-sm text-on-surface-muted">${esc(block.status)}</p><p class="font-body text-caption text-on-surface-muted">${esc(formatDate(block.startDate))}–${esc(formatDate(block.endDate))}</p></div></td>`;
                    }
                    return `<td class="py-3.5 px-2"><button type="button" data-quick-book="${esc(listing.id)}" data-week-start="${range.year}-${String(range.month + 1).padStart(2, "0")}-${String(week.start).padStart(2, "0")}" data-week-end="${range.year}-${String(range.month + 1).padStart(2, "0")}-${String(week.end).padStart(2, "0")}" class="w-full rounded bg-success-bg/70 hover:bg-success-bg border border-border px-3 py-2 text-left"><p class="font-label text-label-sm text-on-success-bg">Available</p><p class="font-body text-caption text-on-success-bg">Book or block</p></button></td>`;
                  })
                  .join("");
                const occupied = listingBookings.length + listingBlocks.length;
                return `<tr class="hover:bg-surface-subtle/50 transition-colors duration-state-change">
                  <td class="py-3.5 pl-5 pr-3"><div class="flex items-center gap-3"><img src="${esc(listing.image)}" alt="${esc(listing.title)}" class="w-12 h-9 rounded object-cover border border-border shrink-0" /><div class="min-w-0"><p class="font-label text-label-md text-on-surface">${esc(listing.title)}</p><div class="flex items-center gap-2 mt-0.5"><span class="font-label text-caption text-on-surface-muted tabular-nums">${esc(listing.slug)} · ${esc(listing.dimensions)}</span><span class="px-2 py-0.5 rounded-full ${occupied ? "bg-warning-bg text-on-warning-bg" : "bg-success-bg text-on-success-bg"} font-label text-caption">${occupied ? "Partially Booked" : "Available"}</span></div></div></div></td>
                  ${weekCells}
                </tr>`;
              })
              .join("")
          : `<tr><td class="py-6 px-5 font-body text-body-sm text-on-surface-muted" colspan="5">No inventory matches this filter.</td></tr>`;
      }

      const body = document.getElementById("locks-table-body");
      if (!body) return;
      const rows = [
        ...booked
          .filter((booking) => !source || source === "All Booking Sources" || bookingSource(booking) === source)
          .map((booking) => ({
            title: booking.customerName,
            code: booking.id.slice(-6).toUpperCase(),
            site: `${booking.listingTitle}`,
            dates: `${formatDate(booking.startDate)} – ${formatDate(booking.endDate)}`,
            source: bookingSource(booking),
            status: statusLabel(booking.status),
          })),
        ...blocked
          .filter((slot) => !source || source === "All Booking Sources" || (source === "Blocked" && slot.status === "BLOCKED"))
          .map((slot) => ({
            title: slot.listingTitle,
            code: slot.id.slice(-6).toUpperCase(),
            site: slot.listingArea,
            dates: `${formatDate(slot.startDate)} – ${formatDate(slot.endDate)}`,
            source: slot.status,
            status: slot.status,
          })),
      ];
      body.innerHTML = rows.length
        ? rows
            .map(
              (row) => `<tr class="h-14 hover:bg-surface-subtle transition-colors duration-state-change">
                <td class="pl-4 pr-2 py-3"><p class="font-label text-label-md text-on-surface">${esc(row.title)}</p><span class="font-body text-caption text-on-surface-muted tabular-nums">#${esc(row.code)}</span></td>
                <td class="px-2 py-3 font-body text-body-sm text-on-surface">${esc(row.site)}</td>
                <td class="px-2 py-3 font-body text-body-sm text-on-surface-muted tabular-nums whitespace-nowrap">${esc(row.dates)}</td>
                <td class="px-2 py-3"><span class="inline-flex items-center px-2 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption whitespace-nowrap">${esc(row.source)}</span></td>
                <td class="pl-2 pr-4 py-3 text-right"><span class="inline-flex items-center px-2 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-caption whitespace-nowrap">${esc(row.status)}</span></td>
              </tr>`
            )
            .join("")
        : `<tr><td class="pl-4 pr-4 py-4 font-body text-body-sm text-on-surface-muted" colspan="5">No locked dates yet.</td></tr>`;
    }

    function hydrateCampaigns(data: Portal) {
      const proofs = data.bookings.reduce((sum, booking) => sum + booking.proofCount, 0);
      const pendingMounts = data.bookings.filter((booking) => booking.status !== "CANCELLED" && booking.proofCount === 0).length;
      setKpi("Live Campaigns", String(data.bookings.filter((booking) => booking.status !== "CANCELLED" && booking.status !== "COMPLETED").length));
      setKpiHint("Live Campaigns", `${data.stats.listings} sites in this workspace`);
      setKpi("Proofs Verified", String(proofs));
      setKpiHint("Proofs Verified", `${data.bookings.filter((booking) => booking.proofCount > 0).length} campaigns with proof`);
      setKpi("Pending Mounts", String(pendingMounts).padStart(2, "0"));
      setKpiHint("Pending Mounts", `${pendingMounts} bookings waiting for proof`);
      setKpi("Illumination Audits", `${data.bookings.length ? Math.round((data.bookings.filter((booking) => booking.proofCount > 0).length / data.bookings.length) * 100) : 0}%`);
      setKpiHint("Illumination Audits", "Based on uploaded proof files");
      const inspectTitle = Array.from(document.querySelectorAll("main h3, main p")).find((node) => (node.textContent || "").includes("Zomato Hyperpure"));
      if (inspectTitle && data.bookings[0]) inspectTitle.textContent = `${data.bookings[0].campaignName} · ${data.bookings[0].listingTitle}`;
      const body = document.querySelector("main table tbody");
      if (body) {
        body.innerHTML = data.bookings.length
          ? data.bookings
              .map(
                (booking) => `<tr class="hover:bg-surface-subtle transition-colors duration-state-change">
                  <td class="pl-5 pr-3 py-3.5"><p class="font-label text-label-md text-on-surface">${esc(booking.campaignName)}</p><p class="font-body text-caption text-on-surface-muted">${esc(booking.listingTitle)}</p></td>
                  <td class="px-3 py-3.5"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption">${esc(bookingSource(booking))}</span></td>
                  <td class="px-3 py-3.5"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full ${booking.proofCount ? "bg-success-bg text-on-success-bg" : "bg-warning-bg text-on-warning-bg"} font-label text-label-sm">${booking.proofCount ? "Mounted" : "Pending"}</span></td>
                  <td class="px-3 py-3.5 font-label text-label-md text-on-surface tabular-nums">${esc(String(booking.proofCount).padStart(2, "0"))} / 04</td>
                  <td class="pl-3 pr-5 py-3.5 text-right"><a href="/provider/campaigns/proof?booking=${esc(booking.id)}" class="font-label text-label-sm text-info hover:underline">Inspect</a></td>
                </tr>`
              )
              .join("")
          : `<tr><td class="pl-5 pr-5 py-4 font-body text-body-sm text-on-surface-muted" colspan="5">No campaigns yet.</td></tr>`;
      }
      const title = document.getElementById("proof-campaign-title");
      if (title && data.bookings[0]) title.textContent = data.bookings[0].campaignName;
    }

    function populateProofForm(data: Portal) {
      fillSelect(
        "pr-campaign",
        data.bookings.map((booking) => ({ value: booking.id, label: `${booking.campaignName} · ${booking.listingTitle}` }))
      );
      const params = new URLSearchParams(window.location.search);
      const bookingId = params.get("booking");
      if (bookingId) setVal("pr-campaign", bookingId);
    }

    function hydrateReports(data: Portal) {
      const occupancy = data.stats.listings ? Math.round((data.stats.booked / data.stats.listings) * 100) : 0;
      setKpi("Portfolio Occupancy", `${occupancy}%`);
      setKpi("Q1 Gross Revenue", data.stats.revenue >= 100000 ? `₹${(data.stats.revenue / 100000).toFixed(2)}L` : inr(data.stats.revenue));
      const yieldValue = data.stats.listings ? data.stats.revenue / data.stats.listings : 0;
      setKpi("Avg. Yield / Site", yieldValue >= 100000 ? `₹${(yieldValue / 100000).toFixed(2)}L` : inr(yieldValue));
      setKpi("Marketplace Share", `${data.stats.bookings ? 100 : 0}%`);
      const occupancyHint = Array.from(document.querySelectorAll("main p")).find((node) => /sites booked/.test(node.textContent || ""));
      if (occupancyHint) occupancyHint.textContent = `${data.stats.booked} of ${data.stats.listings} sites booked`;
      const period = new Date().toLocaleString("en-IN", { month: "short", year: "numeric" });
      document.querySelectorAll("main span, main p, main h3").forEach((node) => {
        if ((node.textContent || "").includes("Q1 2027")) node.textContent = (node.textContent || "").replaceAll("Q1 2027", period);
      });
      const channelTotal = Array.from(document.querySelectorAll("main span")).find((node) => /Q1 2027 ·|· ₹/.test(node.textContent || "") && (node.textContent || "").includes("₹"));
      if (channelTotal) {
        channelTotal.textContent = `${period} · ${data.stats.revenue >= 100000 ? `₹${(data.stats.revenue / 100000).toFixed(2)}L` : inr(data.stats.revenue)}`;
      }
      const compact = (value: number) => (value >= 100000 ? `₹${(value / 100000).toFixed(2)}L` : inr(value));
      const paidBookings = data.bookings.filter((booking) => booking.paid && booking.status !== "CANCELLED");
      const online = paidBookings.filter((booking) => !booking.source || booking.source === "ADPINZ_B2C");
      const direct = paidBookings.filter((booking) => booking.source === "PARTNER_MANUAL" || booking.source === "PARTNER_ONLINE" || booking.source === "PARTNER_MICROSITE");
      const agentBookings = paidBookings.filter((booking) => booking.source === "AGENT");
      const channels = [
        { label: "B2C – Adpinz", amount: online.reduce((sum, booking) => sum + booking.totalAmount, 0) },
        { label: "Partner Direct / Manual", amount: direct.reduce((sum, booking) => sum + booking.totalAmount, 0) },
        { label: "Agent Bookings", amount: agentBookings.reduce((sum, booking) => sum + booking.totalAmount, 0) },
      ];
      const channelSum = channels.reduce((sum, row) => sum + row.amount, 0) || 1;
      const channelCard = Array.from(document.querySelectorAll("main h3")).find((node) => node.textContent?.trim() === "Revenue by Booking Channel")?.closest("div.bg-surface");
      channelCard?.querySelectorAll(".space-y-3\\.5 > .space-y-1\\.5").forEach((block, index) => {
        const row = channels[index];
        if (!row) return;
        const percent = Math.round((row.amount / channelSum) * 100);
        const labels = block.querySelectorAll("span");
        if (labels[0]) labels[0].textContent = row.label;
        if (labels[1]) labels[1].textContent = `${compact(row.amount)} (${percent}%)`;
        const fill = block.querySelector<HTMLElement>(".h-full");
        if (fill) fill.style.width = `${row.amount ? Math.max(percent, 4) : 0}%`;
      });

      const categories = new Map<string, { sites: number; booked: number; revenue: number }>();
      data.listings.forEach((listing) => {
        const current = categories.get(listing.category) || { sites: 0, booked: 0, revenue: 0 };
        current.sites += 1;
        categories.set(listing.category, current);
      });
      paidBookings.forEach((booking) => {
        const listing = data.listings.find((item) => item.id === booking.listingId);
        const key = listing?.category || "Outdoor";
        const current = categories.get(key) || { sites: 0, booked: 0, revenue: 0 };
        current.booked += 1;
        current.revenue += booking.totalAmount;
        categories.set(key, current);
      });
      const categoryBody = Array.from(document.querySelectorAll("main h3")).find((node) => node.textContent?.trim() === "Category Performance")?.closest("div.bg-surface")?.querySelector("tbody");
      if (categoryBody) {
        const rows = Array.from(categories.entries());
        categoryBody.innerHTML = rows.length
          ? rows
              .map(([name, row]) => {
                const occupancy = row.sites ? Math.round((Math.min(row.booked, row.sites) / row.sites) * 100) : 0;
                return `<tr class="hover:bg-surface-subtle transition-colors duration-state-change">
                  <td class="pl-5 pr-3 py-3 font-label text-label-md text-on-surface">${esc(name)}</td>
                  <td class="px-3 py-3 font-body text-body-sm text-on-surface tabular-nums">${String(row.sites).padStart(2, "0")}</td>
                  <td class="px-3 py-3 font-label text-label-md ${occupancy >= 80 ? "text-success" : "text-info"} tabular-nums">${occupancy}%</td>
                  <td class="pl-3 pr-5 py-3 text-right font-label text-label-md text-on-surface tabular-nums">${esc(compact(row.revenue))}</td>
                </tr>`;
              })
              .join("")
          : `<tr><td class="pl-5 pr-5 py-4 font-body text-body-sm text-on-surface-muted" colspan="4">No category performance yet.</td></tr>`;
      }

      const siteCard = Array.from(document.querySelectorAll("main h3")).find((node) => node.textContent?.trim() === "Top Performing Sites")?.closest("div.bg-surface");
      const siteList = siteCard?.querySelector(".space-y-4");
      if (siteList) {
        const ranked = data.listings
          .map((listing) => {
            const listingBookings = paidBookings.filter((booking) => booking.listingId === listing.id);
            return {
              listing,
              bookings: listingBookings.length,
              yieldValue: listingBookings.reduce((sum, booking) => sum + booking.totalAmount, 0),
            };
          })
          .sort((a, b) => b.yieldValue - a.yieldValue || b.bookings - a.bookings)
          .slice(0, 4);
        siteList.innerHTML = ranked.length
          ? ranked
              .map((row) => {
                const occupancy = row.bookings ? Math.min(100, 60 + row.bookings * 12) : 0;
                return `<div class="p-3.5 rounded bg-surface-subtle border border-border-subtle space-y-2">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <p class="font-label text-label-md text-on-surface">${esc(row.listing.title)}</p>
                      <p class="font-body text-caption text-on-surface-muted">${esc(row.listing.genre)} · ${esc(row.listing.dimensions)}</p>
                    </div>
                    <span class="px-2 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm tabular-nums">${occupancy}%</span>
                  </div>
                  <div class="w-full h-2 rounded-full bg-surface overflow-hidden"><div class="h-full bg-success rounded-full" style="width:${occupancy}%"></div></div>
                  <p class="font-body text-caption text-on-surface-muted tabular-nums">Yield: ${esc(inr(row.yieldValue))} · ${row.bookings} Bookings</p>
                </div>`;
              })
              .join("")
          : `<p class="font-body text-body-sm text-on-surface-muted">No site yield recorded yet.</p>`;
      }
      const growth = Array.from(document.querySelectorAll("main p")).find((node) => /\+\d+% vs/.test(node.textContent || ""));
      if (growth) growth.textContent = `${data.stats.bookings} live bookings`;
    }

    function hydrateSettings(data: Portal) {
      const prefs = {
        autoLockMarketplace: true,
        partnerOnPlatform: true,
        requireProof: true,
        enquiryAlerts: true,
        crewNotify: true,
        twoFactor: false,
        ...(data.provider.preferences || {}),
      };
      const boxes = Array.from(document.querySelectorAll<HTMLInputElement>("main input[type='checkbox']"));
      const keys = ["autoLockMarketplace", "partnerOnPlatform", "requireProof", "enquiryAlerts", "crewNotify", "twoFactor"] as const;
      boxes.forEach((box, index) => {
        const key = keys[index];
        if (key) box.checked = Boolean(prefs[key]);
      });
    }

    function hydrateIntegrations(data: Portal) {
      const ledCount = data.listings.filter((listing) => /led|dooh|digital/i.test(`${listing.genre} ${listing.illumination}`)).length;
      const invoiceCount = data.bookings.filter((booking) => booking.invoiceNumber).length;
      const cards = [
        {
          title: "Adpinz Marketplace",
          connected: true,
          detail: `Last sync: just now · ${data.stats.activeListings} live listings`,
        },
        {
          title: "Partner Portal Webhook",
          connected: data.stats.partners > 0,
          detail: `${data.stats.partners} active partners`,
        },
        {
          title: "Zoho Books / Tally GST",
          connected: Boolean(data.provider.gstNumber),
          detail: data.provider.gstNumber ? `${invoiceCount} GST invoices ready` : "Add GSTIN to enable invoice export",
        },
        {
          title: "DOOH CMS Player API",
          connected: false,
          detail: `${ledCount} LED screens ready`,
        },
        {
          title: "WhatsApp Business API",
          connected: false,
          detail: data.user.phone || "Add a verified mobile number",
        },
        {
          title: "Custom ERP REST API",
          connected: true,
          detail: "Read/write availability endpoints",
        },
      ];
      cards.forEach((card) => {
        const heading = Array.from(document.querySelectorAll("main h3")).find((node) => node.textContent?.trim() === card.title);
        const article = heading?.closest("article");
        const badge = article?.querySelector("span.rounded-full");
        if (badge) {
          badge.textContent = card.connected ? (card.title === "Custom ERP REST API" ? "Active Key" : "Connected") : "Pending";
          badge.className = card.connected
            ? "px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"
            : "px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm";
        }
        const detail = article?.querySelector(".border-t span");
        if (detail) detail.textContent = card.detail;
      });
      void data.integrations;
    }

    function hydrateProfile(data: Portal) {
      setVal("bp-legal", data.provider.companyName);
      setVal("bp-gst", data.provider.gstNumber);
      setVal("bp-city", data.provider.city);
      setVal("bp-addr", data.provider.address);
      setVal("bp-acc", data.provider.bankAccount);
    }

    function hydrateMasters(data: Portal) {
      const body = document.getElementById("md-tbody");
      if (!body) return;
      body.innerHTML = data.masters.length
        ? data.masters
            .map(
              (row) => `<tr data-md-module="${esc(row.groupKey)}" class="hover:bg-surface-subtle transition-colors duration-state-change">
                <td class="pl-5 pr-3 py-3.5"><p class="font-label text-label-md text-on-surface">${esc(row.label)}</p><p class="font-body text-caption text-on-surface-muted">key: ${esc(row.groupKey)}</p></td>
                <td class="px-3 py-3.5"><span class="px-2.5 py-0.5 rounded-full bg-adpinz-yellow-soft text-on-warning-bg font-label text-caption">${esc(row.groupKey)}</span></td>
                <td class="px-3 py-3.5 font-body text-body-sm text-on-surface">${esc(row.value)}</td>
                <td class="px-3 py-3.5"><span class="px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption">${row.isActive ? "Active" : "Inactive"}</span></td>
                <td class="pl-3 pr-5 py-3.5 text-right whitespace-nowrap"><a href="/provider/master-data/${esc(row.id)}/edit" class="font-label text-label-sm text-info hover:underline">Edit</a></td>
              </tr>`
            )
            .join("")
        : `<tr><td class="pl-5 pr-5 py-4 font-body text-body-sm text-on-surface-muted" colspan="5">No master values yet.</td></tr>`;
    }

    function hydrateMasterForm(row?: Master) {
      if (!row) return;
      setVal("md-name", row.label);
      setVal("md-key", row.groupKey);
      setVal("md-module", row.value);
    }

    function bindForms(data: Portal) {
      document.getElementById("add-hoarding-form")?.addEventListener(
        "submit",
        (event) => {
          event.preventDefault();
          void saveListing(data, "ACTIVE");
        },
        { signal }
      );
      document.querySelectorAll<HTMLButtonElement>("#add-hoarding-form button").forEach((button) => {
        if (button.textContent?.includes("Save as Draft")) {
          button.addEventListener(
            "click",
            () => {
              void saveListing(data, "DRAFT");
            },
            { signal }
          );
        }
      });
      document.getElementById("btn-save-hoarding")?.addEventListener(
        "click",
        () => {
          const listing = data.listings.find((item) => item.id === recordId);
          void saveListing(data, listing?.status === "ACTIVE" ? "ACTIVE" : "DRAFT", listing);
        },
        { signal }
      );

      const saveCustomer = async (id?: string) => {
        const payload = await requestJson("/api/provider/records", {
          method: id ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            resource: "customer",
            id,
            name: val("c-contact") || val("c-name"),
            company: val("c-name"),
            email: val("c-email"),
            phone: val("c-phone"),
            city: val("c-address") || "Hyderabad",
            address: val("c-address"),
          }),
        });
        if (payload) go("/provider/customers");
      };
      document.getElementById("add-customer-form")?.addEventListener(
        "submit",
        (event) => {
          event.preventDefault();
          void saveCustomer();
        },
        { signal }
      );
      document.getElementById("edit-customer-form")?.addEventListener(
        "submit",
        (event) => {
          event.preventDefault();
          void saveCustomer(recordId);
        },
        { signal }
      );

      const savePartner = async (id?: string) => {
        const payload = await requestJson("/api/provider/records", {
          method: id ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            resource: "partner",
            id,
            name: val("p-company") || val("p-contact"),
            email: val("p-email"),
            phone: val("p-phone"),
            roleTitle: val("p-type") || val("p-contact") || "Sales User",
            status: val("p-status")?.toUpperCase().includes("INACT") ? "INACTIVE" : id ? val("p-status") || "ACTIVE" : undefined,
          }),
        });
        if (payload) go("/provider/partners");
      };
      document.getElementById("add-partner-form")?.addEventListener(
        "submit",
        (event) => {
          event.preventDefault();
          void savePartner();
        },
        { signal }
      );
      document.getElementById("edit-partner-form")?.addEventListener(
        "submit",
        (event) => {
          event.preventDefault();
          void savePartner(recordId);
        },
        { signal }
      );

      const saveBooking = async () => {
        const payload = await requestJson("/api/provider/records", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            resource: "booking",
            campaignName: val("bk-client") || "Manual booking",
            listingId: val("bk-site"),
            startDate: parseDate(val("bk-start")),
            endDate: parseDate(val("bk-end")),
          }),
        });
        if (payload) go("/provider/bookings");
      };
      document.getElementById("btn-save-booking")?.addEventListener(
        "click",
        () => {
          if (recordId && pathname.includes("/bookings/")) {
            void requestJson("/api/provider/records", {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                resource: "booking",
                id: recordId,
                campaignName: val("bk-client"),
                status: val("bk-status") || "CONFIRMED",
              }),
            }).then((payload) => {
              if (payload) go("/provider/bookings");
            });
            return;
          }
          void saveBooking();
        },
        { signal }
      );

      document.getElementById("manual-booking-form")?.addEventListener(
        "submit",
        async (event) => {
          event.preventDefault();
          const source = val("mb-source");
          const blocked = source.toLowerCase().includes("block");
          const payload = await requestJson("/api/provider/records", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(
              blocked
                ? {
                    resource: "availability",
                    listingId: val("mb-property"),
                    startDate: parseDate(val("mb-start")),
                    endDate: parseDate(val("mb-end")),
                    status: "BLOCKED",
                  }
                : {
                    resource: "booking",
                    campaignName:
                      source === "Partner Booking"
                        ? `Partner booking · ${val("mb-customer") || "Partner"}`
                        : val("mb-customer") || "Manual booking",
                    listingId: val("mb-property"),
                    startDate: parseDate(val("mb-start")),
                    endDate: parseDate(val("mb-end")),
                  }
            ),
          });
          if (payload) {
            const feedback = document.getElementById("lock-feedback");
            if (feedback) feedback.hidden = false;
            window.location.reload();
          }
        },
        { signal }
      );

      const rerenderCalendar = () => {
        const current = portalRef.current;
        if (current) hydrateCalendar(current);
      };
      document.getElementById("cal-month")?.addEventListener("change", rerenderCalendar, { signal });
      document.getElementById("cal-category")?.addEventListener("change", rerenderCalendar, { signal });
      document.getElementById("cal-source")?.addEventListener("change", rerenderCalendar, { signal });
      document.getElementById("open-manual-booking")?.addEventListener(
        "click",
        () => document.getElementById("manual-booking-panel")?.scrollIntoView({ behavior: "smooth" }),
        { signal }
      );
      document.getElementById("open-block-modal")?.addEventListener(
        "click",
        () => {
          const source = document.getElementById("mb-source") as HTMLSelectElement | null;
          if (source && !Array.from(source.options).some((option) => option.value === "Blocked")) {
            source.insertAdjacentHTML("beforeend", `<option value="Blocked">Blocked</option>`);
          }
          if (source) source.value = "Blocked";
          document.getElementById("manual-booking-panel")?.scrollIntoView({ behavior: "smooth" });
        },
        { signal }
      );
      document.querySelector('[aria-label="Inventory Timeline Grid"]')?.addEventListener(
        "click",
        (event) => {
          const btn = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-quick-book]");
          if (!btn) return;
          setVal("mb-property", btn.dataset.quickBook || "");
          setVal("mb-start", btn.dataset.weekStart || "");
          setVal("mb-end", btn.dataset.weekEnd || "");
          const listing = data.listings.find((item) => item.id === btn.dataset.quickBook);
          if (listing) setVal("mb-value", String(listing.price));
          document.getElementById("manual-booking-panel")?.scrollIntoView({ behavior: "smooth" });
        },
        { signal }
      );
      document.getElementById("mb-source")?.addEventListener(
        "change",
        () => {
          const wrap = document.getElementById("partner-select-wrap");
          if (wrap) wrap.hidden = val("mb-source") !== "Partner Booking";
        },
        { signal }
      );
      document.getElementById("mb-property")?.addEventListener(
        "change",
        () => {
          const listing = data.listings.find((item) => item.id === val("mb-property"));
          if (listing) setVal("mb-value", String(listing.price));
        },
        { signal }
      );

      const sendQuote = async () => {
        const listing = data.listings.find((item) => item.id === val("q-site"));
        const subtotal = parseMoney(val("q-mount")) || listing?.price || 0;
        const payload = await requestJson("/api/provider/records", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            resource: "quotation",
            title: `${val("q-client") || "Quotation"} · ${listing?.title || "Inventory"}`,
            subtotal,
            enquiryId: val("q-enquiry") || undefined,
          }),
        });
        if (payload) go("/provider/enquiries-quotations");
      };
      document.getElementById("btn-send-quote")?.addEventListener("click", () => void sendQuote(), { signal });
      document.getElementById("btn-convert-booking")?.addEventListener(
        "click",
        async () => {
          const quoted = await requestJson("/api/provider/records", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              resource: "quotation",
              title: `${val("q-client") || "Quotation"}`,
              subtotal: parseMoney(val("q-mount")),
              enquiryId: val("q-enquiry") || undefined,
            }),
          });
          if (!quoted) return;
          const booked = await requestJson("/api/provider/records", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              resource: "booking",
              campaignName: val("q-client") || "Converted booking",
              listingId: val("q-site"),
              startDate: new Date().toISOString().slice(0, 10),
              endDate: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
            }),
          });
          if (booked) go("/provider/bookings");
        },
        { signal }
      );

      document.getElementById("btn-save-payment")?.addEventListener(
        "click",
        async () => {
          const payload = await requestJson("/api/provider/records", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              resource: paymentResource(),
              bookingId: val("rp-inv"),
              amount: parseMoney(val("rp-amt")),
              notes: [val("rp-mode"), val("rp-utr"), val("rp-date")].filter(Boolean).join(" · "),
            }),
          });
          if (payload) go("/provider/payments");
        },
        { signal }
      );

      document.getElementById("btn-publish-proof")?.addEventListener(
        "click",
        async () => {
          const fileInput = document.querySelector<HTMLInputElement>('#proof-upload-form input[type="file"]');
          let imagePath = "";
          try {
            imagePath = (await uploadFile(fileInput)) || "";
          } catch (error) {
            window.alert(error instanceof Error ? error.message : "Upload failed.");
            return;
          }
          const payload = await requestJson("/api/provider/records", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              resource: "proof",
              bookingId: val("pr-campaign"),
              gpsCoords: val("pr-gps"),
              notes: [val("pr-type"), val("pr-cond")].filter(Boolean).join(" · "),
              imagePath,
            }),
          });
          if (payload) go("/provider/campaigns");
        },
        { signal }
      );

      document.getElementById("btn-save-profile")?.addEventListener(
        "click",
        async () => {
          const payload = await requestJson("/api/provider/records", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              resource: "profile",
              companyName: val("bp-legal"),
              gstNumber: val("bp-gst"),
              city: val("bp-city"),
              address: val("bp-addr"),
              notes: val("bp-acc") || val("bp-bank"),
            }),
          });
          if (payload) {
            router.refresh();
            window.alert("Business profile saved.");
          }
        },
        { signal }
      );

      document.getElementById("btn-save-settings")?.addEventListener(
        "click",
        async () => {
          const boxes = Array.from(document.querySelectorAll<HTMLInputElement>("main input[type='checkbox']"));
          const keys = ["autoLockMarketplace", "partnerOnPlatform", "requireProof", "enquiryAlerts", "crewNotify", "twoFactor"];
          const preferences: Record<string, boolean> = {};
          keys.forEach((key, index) => {
            preferences[key] = Boolean(boxes[index]?.checked);
          });
          const payload = await requestJson("/api/provider/records", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ resource: "settings", preferences }),
          });
          const msg = document.getElementById("settings-saved-msg");
          if (payload && msg) msg.hidden = false;
        },
        { signal }
      );

      document.querySelectorAll<HTMLButtonElement>("main button").forEach((button) => {
        if (!/Connect API|Configure/.test(button.textContent || "")) return;
        button.addEventListener(
          "click",
          () => window.alert("This channel is ready to configure from Adpinz support. Live marketplace, GST invoices, and partner locks are already connected."),
          { signal }
        );
      });

      bindPlacesAutocomplete(
        document.getElementById("loc-area") as HTMLInputElement | null,
        (details) => {
          setVal("loc-area", details.area || details.address);
          if (details.city) setVal("loc-city", details.city);
          if (details.pin) setVal("loc-pin", details.pin);
        },
        signal
      );

      const saveMaster = async (id?: string) => {
        const payload = await requestJson("/api/provider/records", {
          method: id ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            resource: "master",
            id,
            groupKey: val("md-key") || val("md-module") || "custom",
            label: val("md-name"),
            value: val("md-module") || val("md-name"),
          }),
        });
        if (payload) go("/provider/master-data");
      };
      document.getElementById("add-master-form")?.addEventListener(
        "submit",
        (event) => {
          event.preventDefault();
          void saveMaster();
        },
        { signal }
      );
      document.getElementById("edit-master-form")?.addEventListener(
        "submit",
        (event) => {
          event.preventDefault();
          void saveMaster(recordId);
        },
        { signal }
      );
    }

    function paymentResource() {
      return "payment";
    }

    function fillSelect(
      id: string,
      options: { value: string; label: string }[],
      placeholder?: string
    ) {
      const el = document.getElementById(id) as HTMLSelectElement | null;
      if (!el || !options.length) return;
      const current = el.value;
      el.innerHTML = [
        placeholder !== undefined ? `<option value="">${esc(placeholder)}</option>` : "",
        ...options.map((opt) => `<option value="${esc(opt.value)}">${esc(opt.label)}</option>`),
      ]
        .filter(Boolean)
        .join("");
      if (current && options.some((opt) => opt.value === current)) {
        el.value = current;
      }
    }

    function hydrateDynamicDropdowns(data: Portal) {
      const mg = data.masterGroups || {};
      const byState = data.citiesByState || {};
      const subcats = (data.catalog?.subcategories || []).map((s) => ({ value: s.name, label: s.name }));
      const states = (mg.state || []).map((m) => ({ value: m.value, label: m.label }));
      const cities = (mg.city || []).map((m) => ({ value: m.value, label: m.label }));

      fillSelect("filter-state", states, "All States");
      fillSelect("loc-state", states, "Select State");
      fillSelect("filter-location", cities, "All Cities");
      fillSelect("loc-city", cities, "Select City");
      fillSelect("filter-size", (mg.hoarding_size || []).map((m) => ({ value: m.value, label: m.label })), "All Sizes");
      fillSelect("spec-size", (mg.hoarding_size || []).map((m) => ({ value: m.value, label: m.label })));
      fillSelect("filter-type", subcats, "All Types");
      fillSelect("ad-type", subcats);
      fillSelect("spec-media", subcats);
      fillSelect("filter-availability", (mg.availability_status || []).map((m) => ({ value: m.value, label: m.label })), "All Availability");
      fillSelect("filter-price", (mg.price_band || []).map((m) => ({ value: m.value, label: m.label })), "All Prices");
      fillSelect("sort-properties", (mg.sort_option || []).map((m) => ({ value: m.value, label: m.label })));
      fillSelect("spec-facing", (mg.facing || []).map((m) => ({ value: m.value, label: m.label })));
      fillSelect("spec-illumination", (mg.illumination || []).map((m) => ({ value: m.value, label: m.label })));
      fillSelect("pr-type", (mg.proof_type || []).map((m) => ({ value: m.value, label: m.label })));
      fillSelect("pr-cond", (mg.proof_condition || []).map((m) => ({ value: m.value, label: m.label })));
      fillSelect("rp-mode", (mg.payment_method || []).map((m) => ({ value: m.value, label: m.label })));
      fillSelect("partner-filter", (mg.partner_role || []).map((m) => ({ value: m.value, label: m.label })), "All Partner Types");
      fillSelect("p-type", (mg.partner_role || []).map((m) => ({ value: m.value, label: m.label })));
      fillSelect("p-scope", (mg.partner_scope || []).map((m) => ({ value: m.value, label: m.label })));
      fillSelect("p-commission", (mg.commission_type || []).map((m) => ({ value: m.value, label: m.label })));

      const locState = document.getElementById("loc-state") as HTMLSelectElement | null;
      if (locState) {
        locState.addEventListener(
          "change",
          () => {
            const scoped = byState[locState.value] || cities.map((c) => c.value);
            fillSelect(
              "loc-city",
              scoped.map((c) => ({ value: c, label: c })),
              "Select City"
            );
          },
          { signal }
        );
      }
    }

    async function boot() {
      ensureCatalogServiceNav();
      alignInventoryNav();
      let response: Response;
      try {
        response = await fetch("/api/provider/portal", { signal });
      } catch (error) {
        if ((error as Error).name === "AbortError") return;
        throw error;
      }
      if (!response.ok || cancelled) return;
      const data = (await response.json()) as Portal;
      if (cancelled) return;
      portalRef.current = data;
      hydrateChrome(data);
      hydrateDynamicDropdowns(data);
      if (pathname === "/provider/dashboard") hydrateDashboard(data);
      if (pathname === "/provider/hoardings") hydrateHoardings(data);
      if (pathname === "/provider/hoardings/new") populateListingForm(data);
      if (pathname.startsWith("/provider/hoardings/") && pathname.endsWith("/edit")) {
        const listing = data.listings.find((item) => item.id === recordId);
        populateListingForm(data, listing);
        const serviceName = listing ? inferListingService(listing) : "";
        document.querySelectorAll("h3, a, span").forEach((node) => {
          if (node.textContent?.trim() === "Hoarding Specifications") node.textContent = "Listing Specifications";
          if (node.textContent?.trim() === "Hoardings") {
            node.textContent = serviceName || "Inventory";
            const link = node.closest("a");
            if (link) link.setAttribute("href", serviceInventoryHref(isCatalogService(serviceName) ? serviceName : ""));
          }
        });
      }
      if (pathname === "/provider/customers") hydrateCustomers(data);
      if (pathname.startsWith("/provider/customers/") && pathname.endsWith("/edit")) {
        hydrateCustomerForm(data.customers.find((item) => item.id === recordId));
      }
      if (pathname === "/provider/bookings") hydrateBookings(data);
      if (pathname === "/provider/bookings/new" || (pathname.startsWith("/provider/bookings/") && pathname.endsWith("/edit"))) {
        populateBookingForm(
          data,
          data.bookings.find((item) => item.id === recordId)
        );
      }
      if (pathname === "/provider/partners") hydratePartners(data);
      if (pathname.startsWith("/provider/partners/") && pathname.endsWith("/edit")) {
        hydratePartnerForm(data.partners.find((item) => item.id === recordId));
      }
      if (pathname === "/provider/enquiries-quotations") hydrateEnquiries(data);
      if (pathname === "/provider/enquiries-quotations/new") populateQuoteForm(data);
      if (pathname === "/provider/payments") hydratePayments(data);
      if (pathname === "/provider/payments/new") populatePaymentForm(data);
      if (pathname === "/provider/calendar") hydrateCalendar(data);
      if (pathname === "/provider/campaigns") hydrateCampaigns(data);
      if (pathname === "/provider/campaigns/proof") populateProofForm(data);
      if (pathname === "/provider/reports") hydrateReports(data);
      if (pathname === "/provider/settings") hydrateSettings(data);
      if (pathname === "/provider/integrations") hydrateIntegrations(data);
      if (pathname === "/provider/business-profile") hydrateProfile(data);
      if (pathname === "/provider/master-data") hydrateMasters(data);
      if (pathname.startsWith("/provider/master-data/") && pathname.endsWith("/edit")) {
        hydrateMasterForm(data.masters.find((item) => item.id === recordId));
      }
      bindForms(data);
      markAdpinzHydrated();
    }

    void boot();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [pathname, recordId, router]);

  return (
    <>
      <div data-adpinz-live="1" hidden />
      <MobileGate
        open={gateOpen}
        onClose={() => setGateOpen(false)}
        onVerified={() => {
          setGateOpen(false);
          void retryRef.current?.();
        }}
      />
    </>
  );
}
