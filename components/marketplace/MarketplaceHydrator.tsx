"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { inr } from "@/lib/format";
import { categoryLabel, inferListingService, listingPackages } from "@/lib/service-catalog";
import { markAdpinzHydrated } from "@/components/stitch/hydration";
import { bindPlacesAutocomplete } from "@/lib/places-client";
import { getRecaptchaToken, preloadRecaptcha } from "@/lib/recaptcha-client";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

type Listing = {
  id: string;
  slug: string;
  title: string;
  city: string;
  area?: string;
  address?: string;
  price: number;
  dimensions?: string;
  illumination?: string;
  category: string;
  genre: string;
  genreSlug?: string;
  image: string;
  available: boolean;
};

type DetailListing = {
  id: string;
  slug: string;
  title: string;
  city: string;
  area: string;
  address: string;
  dimensions: string;
  illumination: string;
  price: number;
  image: string;
  genre: string;
  categorySlug: string;
  provider: string;
  available: boolean;
};

type CartItem = {
  id: string;
  listingId: string;
  durationMonths: number;
  startDate: string;
  title: string;
  slug: string;
  city: string;
  genre: string;
  price: number;
  image: string;
};

type Campaign = {
  id: string;
  name: string;
  brandName: string;
  status: string;
  startDate: string | null;
  endDate: string | null;
  bookings: { id: string; title: string; city: string; status: string; amount: number }[];
};

function listingHref(slug: string) {
  if (typeof window !== "undefined" && window.location.hostname !== "localhost" && !window.location.hostname.startsWith("www.") && !window.location.hostname.startsWith("app.") && !window.location.hostname.startsWith("admin.") && !window.location.hostname.startsWith("provider.")) {
    return `/listings/${slug}`;
  }
  return `/services/${slug}`;
}

function esc(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] || char);
}

function formatDate(value: string | Date | null) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function serviceAlias(listing: Listing) {
  const aliases: Record<string, string> = {
    outdoor: "Hoardings & Billboards Unipoles Bus Shelters Transit Media LED Billboards (DOOH) Wall Branding",
    indoor: "Mall Advertising Retail Branding Lift Advertising Office Branding",
    cinema: "Cinema Advertising",
    "airline-airport": "Airport Advertising",
    digital: "Social Media Ads Google Ads Website Banner Ads",
    influencer: "Influencer Marketing YouTube Advertising",
    ctv: "OTT Advertising",
  };
  return aliases[listing.genreSlug || ""] || aliases[listing.category] || listing.genre;
}

function listingCard(listing: Listing) {
  const meta = `${listing.city} · ${listing.dimensions || listing.area || ""} • ${listing.illumination || listing.genre}`;
  const service = `${listing.genre} ${serviceAlias(listing)}`;
  return `
    <article class="listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col" data-id="${esc(listing.id)}" data-slug="${esc(listing.slug)}" data-title="${esc(listing.title)}" data-category="${esc(listing.category)}" data-genre="${esc(listing.genre)}" data-service="${esc(service)}" data-city="${esc(listing.city)}" data-price="${listing.price}" data-available="${listing.available ? "true" : "false"}" data-img="${esc(listing.image)}" data-meta="${esc(meta)}">
      <div class="relative h-44 bg-surface-subtle overflow-hidden">
        <img src="${esc(listing.image)}" alt="${esc(listing.title)}" class="w-full h-full object-cover" />
        <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption">${esc(listing.genre)}</span>
        <span class="absolute top-3 right-3 px-2.5 py-1 rounded-full ${listing.available ? "bg-success-bg text-on-success-bg" : "bg-surface text-on-surface-muted"} font-label text-caption">${listing.available ? "Available Now" : "Booked"}</span>
      </div>
      <div class="p-5 flex-1 flex flex-col gap-2">
        <p class="font-caption text-caption text-on-surface-muted">${esc(listing.genre)} · ${esc(listing.city)}</p>
        <h3 class="font-headline text-headline-md text-on-surface">${esc(listing.title)}</h3>
        <p class="font-body text-body-sm text-on-surface-muted">${esc(listing.dimensions || "")} • ${esc(listing.illumination || "")}</p>
        <p class="font-body text-body-sm text-on-surface-muted">${esc(listing.area || listing.city)}</p>
        <div class="mt-auto pt-3 flex items-center justify-between gap-3">
          <p class="font-title text-title-md tabular-nums">${inr(listing.price)} / mo</p>
          <label class="inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted">
            <input type="checkbox" class="compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow" data-compare="${esc(listing.slug)}" />
            Compare
          </label>
        </div>
        <div class="flex items-center gap-2 pt-1">
          <a href="${listingHref(listing.slug)}" class="flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md">View Details</a>
          <button type="button" data-book="${esc(listing.slug)}" class="flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow">Book Online</button>
        </div>
      </div>
    </article>`;
}

function homeCard(listing: Listing, index: number) {
  return `
    <a href="${listingHref(listing.slug)}" class="bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all group">
      <div class="relative h-44 bg-surface-subtle overflow-hidden">
        <img src="${esc(listing.image)}" alt="${esc(listing.title)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter" />
        <span class="absolute top-3 right-3 px-2.5 py-1 rounded bg-success text-surface font-label text-caption tabular-nums shadow-sm">#${index + 1}</span>
      </div>
      <div class="p-4 flex items-center justify-between gap-3">
        <div>
          <h3 class="font-title text-title-md text-on-surface">${esc(listing.title)}</h3>
          <p class="font-caption text-caption text-on-surface-muted mt-0.5">${esc(listing.genre)} · ${esc(listing.city)} · ${esc(listing.dimensions || listing.area || "")}</p>
        </div>
        <span class="font-title text-label-md text-on-surface tabular-nums shrink-0">${inr(listing.price)}</span>
      </div>
    </a>`;
}

function cartCard(item: CartItem) {
  const start = formatDate(item.startDate);
  return `
    <article class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col sm:flex-row gap-4" data-cart-id="${esc(item.id)}">
      <label class="flex items-start pt-1">
        <input type="checkbox" class="cart-select rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow" data-id="${esc(item.id)}" checked />
      </label>
      <img src="${esc(item.image || "/images/hoarding_necklace_road.jpg")}" alt="${esc(item.title)}" class="w-full sm:w-36 h-24 rounded object-cover border border-border" />
      <div class="flex-1 min-w-0 space-y-2">
        <div class="flex items-start justify-between gap-3">
          <div>
            <a href="${listingHref(item.slug)}" class="font-title text-title-md text-on-surface hover:underline">${esc(item.title)}</a>
            <p class="font-body text-body-sm text-on-surface-muted">${esc(item.genre)} · ${esc(item.city)}</p>
          </div>
          <p class="font-title text-title-md tabular-nums">${inr(item.price * item.durationMonths)}</p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <label class="font-label text-label-sm text-on-surface-muted">Duration
            <select class="cart-duration ml-2 h-9 rounded border border-border bg-surface-subtle px-2" data-id="${esc(item.id)}">
              <option value="1" ${item.durationMonths === 1 ? "selected" : ""}>1 Month</option>
              <option value="3" ${item.durationMonths === 3 ? "selected" : ""}>3 Months</option>
              <option value="6" ${item.durationMonths === 6 ? "selected" : ""}>6 Months</option>
            </select>
          </label>
          <span class="font-caption text-caption text-on-surface-muted">Start ${esc(start)}</span>
          <button type="button" class="cart-remove font-label text-label-sm text-danger hover:underline" data-id="${esc(item.id)}">Remove</button>
        </div>
      </div>
    </article>`;
}

export function MarketplaceHydrator({ listing, gstRate = 18 }: { listing?: DetailListing; gstRate?: number }) {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const { signal } = controller;
    const on = (target: EventTarget | null | undefined, type: string, listener: EventListener) => {
      target?.addEventListener(type, listener, { signal });
    };
    const paymentMethod = { current: "UPI" as "UPI" | "CARD" | "NETBANKING" | "PO_NEFT" };

    const setText = (id: string, value: string) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };

    const show = (id: string, visible: boolean) => {
      const el = document.getElementById(id);
      if (el) el.hidden = !visible;
    };

    async function addToBag(listingId: string, durationMonths = 1) {
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ listingId, durationMonths }),
      });
      if (response.status === 401) {
        window.location.href = `/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`;
        return false;
      }
      return response.ok;
    }

    async function refreshBagCount() {
      const session = await fetch("/api/auth/session").then((response) => response.json()).catch(() => null);
      const login = document.getElementById("cms-hdr-login");
      const loginLink = login?.closest("a") || document.querySelector<HTMLAnchorElement>('a[href="/login"]');
      if (session?.user?.email && loginLink) {
        const firstName = String(session.user.name || session.user.email).split(" ")[0];
        if (login) login.textContent = firstName;
        else loginLink.childNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) node.textContent = firstName;
        });
        const icon = loginLink.querySelector(".material-symbols-outlined");
        if (icon) icon.textContent = "person";
        const href = session.user.onboardingStatus === "COMPLETE" ? "/account" : "/onboarding/role";
        loginLink.setAttribute("href", href);
        document.querySelectorAll<HTMLAnchorElement>('#mobile-menu a[href="/login"]').forEach((link) => {
          link.setAttribute("href", href);
          link.textContent = firstName;
        });
      }

      let count = 0;
      if (session?.user?.id) {
        const cart = await fetch("/api/cart");
        if (cart.ok) {
          const items = (await cart.json()) as CartItem[];
          count = items.length;
        }
      }
      document.querySelectorAll<HTMLElement>("#header-bag-count, a[href='/cart'] span.tabular-nums").forEach((el) => {
        el.textContent = String(count);
      });
      return count;
    }

    async function hydrateHome() {
      const heading = Array.from(document.querySelectorAll("h2")).find((node) => node.textContent?.trim() === "Top Viewed Media");
      const grid = heading?.parentElement?.nextElementSibling;
      if (!grid) return;
      const listings = (await fetch("/api/listings").then((response) => response.json())) as Listing[];
      if (cancelled || !Array.isArray(listings) || !listings.length) return;
      grid.innerHTML = listings.slice(0, 3).map((item, index) => homeCard(item, index)).join("");
    }

    async function hydrateListings() {
      const grid = document.getElementById("listings-grid");
      if (!grid) return;
      const params = new URLSearchParams(window.location.search);
      const query = new URLSearchParams();
      if (params.get("q")) query.set("q", params.get("q") || "");
      if (params.get("category")) query.set("category", params.get("category") || "");
      if (params.get("city")) query.set("city", params.get("city") || "");
      const keyword = document.getElementById("filter-search") as HTMLInputElement | null;
      const city = document.getElementById("filter-city") as HTMLSelectElement | null;
      if (keyword && params.get("q")) keyword.value = params.get("q") || "";
      if (city && params.get("city")) city.value = params.get("city") || "all";
      const listings = (await fetch(`/api/listings?${query.toString()}`).then((response) => response.json())) as Listing[];
      if (cancelled) return;
      grid.innerHTML = Array.isArray(listings) && listings.length ? listings.map(listingCard).join("") : "";
      const empty = document.getElementById("listings-empty") || Array.from(document.querySelectorAll("h3")).find((node) => node.textContent?.trim() === "No matching advertising spaces found")?.parentElement;
      if (empty) {
        empty.hidden = Boolean(listings.length);
        empty.classList.toggle("hidden", Boolean(listings.length));
      }
      grid.dataset.hydrated = "1";
      window.dispatchEvent(new Event("adpinz:listings-ready"));
    }

    function hydrateDetail() {
      if (!listing) return;
      const service = inferListingService(listing);
      const packages = listingPackages(listing);
      setText("media-title", listing.title);
      setText("crumb-title", listing.title);
      setText("crumb-category", categoryLabel(listing.categorySlug));
      const crumb = document.getElementById("crumb-category") as HTMLAnchorElement | null;
      if (crumb) crumb.href = `/services?category=${listing.categorySlug}`;
      setText("stat-size", listing.dimensions);
      setText("stat-city", listing.city);
      setText("stat-area", listing.area);
      setText("media-about", `${listing.title} at ${listing.address}. ${listing.dimensions} • ${listing.illumination}. Partner: ${listing.provider}.`);
      setText("media-type", `${listing.genre} · ${listing.illumination}`);
      setText("media-category", service);
      setText("media-provider", listing.provider);
      const hero = document.getElementById("media-hero-img") as HTMLImageElement | null;
      if (hero) {
        hero.src = listing.image;
        hero.alt = listing.title;
      }
      document.title = `${listing.title} · Adpinz`;
      document.querySelectorAll("article h3").forEach((heading, index) => {
        const pack = packages[index];
        if (!pack || index > 2) return;
        heading.textContent = pack.name;
        const description = heading.nextElementSibling;
        if (description) description.textContent = pack.description;
        const article = heading.closest("article");
        const image = article?.querySelector("img");
        if (image) {
          image.src = listing.image;
          image.alt = pack.name;
        }
        const priceNode = article?.querySelector(".tabular-nums");
        if (priceNode) priceNode.childNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE && node.textContent?.includes("₹")) node.textContent = `${inr(pack.price)} `;
        });
        article?.querySelectorAll<HTMLElement>(".add-to-bag-btn").forEach((button) => {
          button.dataset.addOption = pack.name;
          button.dataset.addPrice = String(pack.price);
        });
      });
      document.querySelectorAll("table tbody tr").forEach((row, index) => {
        const pack = packages[index];
        if (!pack) return;
        const cells = row.querySelectorAll("td");
        if (cells[0]) cells[0].textContent = pack.name;
        if (cells[1]) cells[1].textContent = `${inr(pack.price)} / Month`;
        const button = row.querySelector<HTMLElement>(".add-to-bag-btn");
        if (button) {
          button.dataset.addOption = pack.name;
          button.dataset.addPrice = String(pack.price);
        }
      });
    }

    async function hydrateRelated() {
      if (!listing) return;
      const heading = Array.from(document.querySelectorAll("h2")).find((node) => node.textContent?.trim() === "Related Media Opportunities");
      const grid = heading?.nextElementSibling;
      if (!grid) return;
      const listings = (await fetch(`/api/listings?city=${encodeURIComponent(listing.city)}`).then((response) => response.json())) as Listing[];
      if (cancelled || !Array.isArray(listings)) return;
      const related = listings.filter((item) => item.slug !== listing.slug).slice(0, 3);
      grid.innerHTML = related.length
        ? related
            .map(
              (item) => `<a href="${listingHref(item.slug)}" class="bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow transition-colors group">
                <div class="h-36 overflow-hidden bg-surface-subtle"><img src="${esc(item.image)}" alt="${esc(item.title)}" class="w-full h-full object-cover" /></div>
                <div class="p-4"><p class="font-caption text-caption text-on-surface-muted">${esc(item.genre)} · ${esc(item.city)}</p><h3 class="font-title text-title-md text-on-surface mt-0.5">${esc(item.title)}</h3><p class="font-label text-label-sm text-on-surface mt-1.5 tabular-nums">From ${esc(inr(item.price))} / mo</p></div>
              </a>`
            )
            .join("")
        : `<p class="font-body text-body-sm text-on-surface-muted">No related media in this city yet.</p>`;
    }

    async function hydrateCart() {
      const list = document.getElementById("cart-items-list");
      if (!list) return [] as CartItem[];
      const response = await fetch("/api/cart");
      if (response.status === 401) {
        window.location.href = "/login?next=/cart";
        return [];
      }
      const items = (await response.json()) as CartItem[];
      if (cancelled) return items;
      list.innerHTML = items.length
        ? items.map(cartCard).join("")
        : `<div class="bg-surface border border-border rounded-xl p-8 text-center shadow-sm"><p class="font-headline text-headline-md text-on-surface">Your campaign bag is empty.</p><p class="font-body text-body-sm text-on-surface-muted mt-2">Add verified media options to start a campaign.</p><a href="/services" class="inline-flex mt-4 h-10 px-4 items-center rounded-lg bg-adpinz-yellow font-button text-label-md text-on-adpinz-yellow">Explore Media</a></div>`;
      const subtotal = items.reduce((sum, item) => sum + item.price * item.durationMonths, 0);
      const tax = Math.round(subtotal * (gstRate / 100));
      setText("summary-item-total", inr(subtotal));
      setText("summary-discount", "- ₹0");
      setText("summary-subtotal", inr(subtotal));
      setText("summary-tax", inr(tax));
      setText("summary-final", inr(subtotal + tax));
      setText("pg-payable-amount", inr(subtotal + tax));
      setText("confirm-payment-label", `Pay ${inr(subtotal + tax)} Securely`);
      const move = document.getElementById("move-to-campaign-btn") as HTMLButtonElement | null;
      if (move) move.disabled = items.length === 0;
      return items;
    }

    async function hydrateCampaigns() {
      const empty = document.getElementById("empty-campaigns-state");
      const active = document.getElementById("active-campaigns-dashboard");
      if (!empty || !active) return;
      const toggle = document.getElementById("view-empty-btn")?.parentElement;
      if (toggle) {
        toggle.hidden = true;
        toggle.classList.add("hidden");
      }
      const response = await fetch("/api/campaigns");
      if (response.status === 401) {
        window.location.href = `/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`;
        return;
      }
      const campaigns = (await response.json()) as Campaign[];
      if (cancelled || !Array.isArray(campaigns)) return;
      const hasActive = campaigns.length > 0;
      empty.hidden = hasActive;
      active.hidden = !hasActive;
      if (!hasActive) return;
      const bookings = campaigns.flatMap((campaign) => campaign.bookings);
      const spend = bookings.reduce((sum, booking) => sum + booking.amount, 0);
      const cities = new Set(bookings.map((booking) => booking.city));
      setText("kpi-active-count", String(campaigns.length).padStart(2, "0"));
      const kpiValues = active.querySelectorAll<HTMLElement>(".font-display");
      if (kpiValues[1]) kpiValues[1].textContent = String(bookings.length).padStart(2, "0");
      if (kpiValues[2]) kpiValues[2].textContent = inr(spend);
      if (kpiValues[3]) kpiValues[3].textContent = String(bookings.length).padStart(2, "0");
      const cityNote = active.querySelector("#kpi-active-count")?.parentElement?.querySelector("p:last-child");
      if (cityNote) cityNote.textContent = `Live across ${cities.size} ${cities.size === 1 ? "city" : "cities"}`;
      const tbody = document.getElementById("active-campaigns-tbody");
      if (tbody) {
        tbody.innerHTML = campaigns
          .map((campaign) => {
            const total = campaign.bookings.reduce((sum, booking) => sum + booking.amount, 0);
            const status = campaign.bookings[0]?.status || campaign.status;
            const label = status.replaceAll("_", " ");
            return `<tr class="hover:bg-surface-subtle/60">
              <td class="px-6 py-4 font-medium text-on-surface">${esc(campaign.name)}</td>
              <td class="px-6 py-4">${esc(campaign.brandName)}</td>
              <td class="px-6 py-4 tabular-nums">${campaign.bookings.length} Spots</td>
              <td class="px-6 py-4 tabular-nums">${esc(formatDate(campaign.startDate))} – ${esc(formatDate(campaign.endDate))}</td>
              <td class="px-6 py-4 tabular-nums font-medium">${inr(total)}</td>
              <td class="px-6 py-4"><span class="px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption">${esc(label)}</span></td>
            </tr>`;
          })
          .join("");
      }
    }

    function bindNewsletter() {
      const input = document.getElementById("cms-ftr-nl-input") as HTMLInputElement | null;
      const form = input?.closest("form");
      on(form, "submit", async (event) => {
        event.preventDefault();
        const email = input?.value.trim() || "";
        const recaptchaToken = await getRecaptchaToken("newsletter");
        const response = await fetch("/api/newsletter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, recaptchaToken }),
        });
        const button = document.getElementById("cms-ftr-nl-btn");
        if (button) button.textContent = response.ok ? "Subscribed" : "Enter a valid email";
      });
    }

    function bindSearch() {
      document.querySelectorAll<HTMLFormElement>('form[action="/services"]').forEach((form) => {
        on(form, "submit", (event) => {
          event.preventDefault();
          const data = new FormData(form);
          const query = new URLSearchParams();
          const q = String(data.get("q") || "").trim();
          const city = String(data.get("city") || "").trim();
          if (q) query.set("q", q);
          if (city) query.set("city", city);
          router.push(`/services${query.toString() ? `?${query.toString()}` : ""}`);
        });
      });
      const headerSearch = document.getElementById("cms-hdr-search") as HTMLInputElement | null;
      bindPlacesAutocomplete(
        headerSearch,
        (details) => {
          if (headerSearch) headerSearch.value = details.area || details.city || details.address;
          const city = document.querySelector<HTMLSelectElement>('select[name="city"]');
          if (city && details.city) {
            if (![...city.options].some((option) => option.value === details.city)) {
              city.insertAdjacentHTML("beforeend", `<option value="${details.city}">${details.city}</option>`);
            }
            city.value = details.city;
          }
        },
        signal
      );
      document.querySelectorAll<HTMLInputElement>('form[action="/services"] input[name="q"]').forEach((input) => {
        if (input.id === "cms-hdr-search") return;
        bindPlacesAutocomplete(
          input,
          (details) => {
            input.value = details.area || details.address || details.city;
            const city = input.form?.querySelector<HTMLSelectElement>('select[name="city"]');
            if (city && details.city) city.value = details.city;
          },
          signal
        );
      });
    }

    async function loadRazorpay() {
      if (window.Razorpay) return;
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve();
        script.onerror = () => reject(new Error("Unable to load Razorpay checkout."));
        document.body.appendChild(script);
      });
    }

    function showSuccess(payload: Record<string, unknown>, campaignName: string) {
      setText("ps-tx-id", String(payload.transactionId || ""));
      setText("ps-inv-id", String(payload.invoiceNumber || ""));
      setText("ps-camp-name", String(payload.campaignName || campaignName));
      setText("ps-method", paymentMethod.current === "PO_NEFT" ? "PO / NEFT" : paymentMethod.current);
      setText("ps-amount", inr(Number(payload.amount || 0)));
      show("payment-gateway-modal", false);
      show("payment-success-modal", true);
    }

    function bindLiveActions() {
      bindSearch();
      const upi = document.getElementById("pg-upi-id") as HTMLInputElement | null;
      if (upi && upi.value === "finance@okaxis") upi.value = "";
      document.querySelectorAll<HTMLButtonElement>(".add-to-bag-btn").forEach((button) => {
        on(button, "click", async () => {
          if (!listing?.id) return;
          const ok = await addToBag(listing.id);
          if (!ok) return;
          await refreshBagCount();
          const toast = document.getElementById("bag-toast");
          const toastText = document.getElementById("bag-toast-text");
          if (toastText) toastText.textContent = `${listing.title} added to your campaign bag.`;
          if (toast) toast.hidden = false;
        });
      });

      let bookingListingId = listing?.id || "";
      on(document.getElementById("listings-grid"), "click", (event) => {
        const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-book]");
        if (!button) return;
        const card = button.closest<HTMLElement>(".listing-card");
        bookingListingId = card?.dataset.id || "";
      });

      on(document.getElementById("online-booking-form"), "submit", async (event) => {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (!bookingListingId) return;
        const ok = await addToBag(bookingListingId);
        if (!ok) return;
        const form = document.getElementById("online-booking-form");
        const confirmed = document.getElementById("booking-confirmed");
        if (form) form.hidden = true;
        if (confirmed) confirmed.hidden = false;
        await refreshBagCount();
      });

      on(document.getElementById("done-booking-btn"), "click", () => {
        router.push("/cart");
      });

      on(document.getElementById("cart-items-list"), "change", async (event) => {
        const target = event.target as HTMLSelectElement;
        if (!target.classList.contains("cart-duration")) return;
        await fetch("/api/cart", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: target.dataset.id, durationMonths: Number(target.value) }),
        });
        await hydrateCart();
        await refreshBagCount();
      });

      on(document.getElementById("cart-items-list"), "click", async (event) => {
        const button = (event.target as HTMLElement).closest<HTMLButtonElement>(".cart-remove");
        if (!button?.dataset.id) return;
        await fetch(`/api/cart?id=${button.dataset.id}`, { method: "DELETE" });
        await hydrateCart();
        await refreshBagCount();
      });

      on(document.getElementById("clear-selected-btn"), "click", async () => {
        const ids = Array.from(document.querySelectorAll<HTMLInputElement>(".cart-select:checked")).map((input) => input.dataset.id);
        for (const id of ids) {
          if (id) await fetch(`/api/cart?id=${id}`, { method: "DELETE" });
        }
        await hydrateCart();
        await refreshBagCount();
      });

      on(document.getElementById("select-all-cb"), "change", (event) => {
        const checked = (event.target as HTMLInputElement).checked;
        document.querySelectorAll<HTMLInputElement>(".cart-select").forEach((input) => {
          input.checked = checked;
        });
      });

      const mobileModal = document.getElementById("mobile-gate-modal");
      const spaceModal = document.getElementById("campaign-space-modal");
      const pgModal = document.getElementById("payment-gateway-modal");
      const successModal = document.getElementById("payment-success-modal");
      const gateOtp = document.getElementById("gate-otp") as HTMLInputElement | null;
      if (gateOtp) {
        gateOtp.maxLength = 8;
        gateOtp.value = "";
      }

      const openCheckout = async () => {
        const items = await hydrateCart();
        if (!items.length) return;
        const status = await fetch("/api/step-up/status").then((response) => response.json());
        const mobile = document.getElementById("gate-mobile") as HTMLInputElement | null;
        if (mobile && status.phone) mobile.value = status.phone;
        if (status.stepUpValid) {
          show("mobile-gate-modal", false);
          show("campaign-space-modal", true);
          return;
        }
        show("mobile-gate-modal", true);
      };

      on(document.getElementById("move-to-campaign-btn"), "click", () => {
        void openCheckout();
      });
      on(document.getElementById("close-mobile-gate"), "click", () => show("mobile-gate-modal", false));
      on(document.getElementById("send-gate-otp-btn"), "click", async () => {
        const phone = (document.getElementById("gate-mobile") as HTMLInputElement | null)?.value || "";
        const status = await fetch("/api/step-up/status").then((response) => response.json());
        const purpose = status.phoneVerified ? "STEP_UP" : "MOBILE_VERIFY";
        const response = await fetch("/api/mobile/otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone, purpose }),
        });
        const payload = await response.json();
        if (!response.ok) {
          window.alert(payload.error || "Unable to send the mobile OTP.");
          return;
        }
        show("gate-otp-row", true);
        if (payload.devOtp && gateOtp) gateOtp.value = payload.devOtp;
      });
      on(document.getElementById("verify-gate-btn"), "click", async () => {
        const phone = (document.getElementById("gate-mobile") as HTMLInputElement | null)?.value || "";
        const otp = gateOtp?.value.trim() || "";
        const status = await fetch("/api/step-up/status").then((response) => response.json());
        const purpose = status.phoneVerified ? "STEP_UP" : "MOBILE_VERIFY";
        const response = await fetch("/api/mobile/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone, otp, purpose }),
        });
        const payload = await response.json();
        if (!response.ok) {
          window.alert(payload.error || "The verification code is incorrect. Please try again.");
          return;
        }
        show("mobile-gate-modal", false);
        show("campaign-space-modal", true);
      });

      on(document.getElementById("close-space-modal"), "click", () => show("campaign-space-modal", false));
      on(document.getElementById("cancel-space-btn"), "click", () => show("campaign-space-modal", false));
      on(document.getElementById("submit-campaign-btn"), "click", () => {
        const name = (document.getElementById("new-camp-name") as HTMLInputElement | null)?.value.trim() || "";
        const brand = (document.getElementById("new-camp-brand") as HTMLInputElement | null)?.value.trim() || "";
        if (name.length < 2 || brand.length < 2) {
          window.alert("Enter a campaign name and brand name.");
          return;
        }
        setText("pg-campaign-meta", `${name} · ${brand}`);
        const upiField = document.getElementById("pg-upi-id") as HTMLInputElement | null;
        if (upiField && (upiField.value === "finance@okaxis" || !upiField.value)) upiField.value = "";
        show("campaign-space-modal", false);
        show("payment-gateway-modal", true);
      });

      document.querySelectorAll<HTMLButtonElement>("[data-pg-tab]").forEach((tab) => {
        on(tab, "click", () => {
          const key = tab.getAttribute("data-pg-tab");
          paymentMethod.current = key === "card" ? "CARD" : key === "netbanking" ? "NETBANKING" : key === "neft" ? "PO_NEFT" : "UPI";
        });
      });

      on(document.getElementById("close-pg-modal"), "click", () => show("payment-gateway-modal", false));
      on(document.getElementById("back-to-space-btn"), "click", () => {
        show("payment-gateway-modal", false);
        show("campaign-space-modal", true);
      });

      on(document.getElementById("confirm-payment-btn"), "click", async () => {
        const campaignName = (document.getElementById("new-camp-name") as HTMLInputElement | null)?.value.trim() || "Campaign";
        const brandName = (document.getElementById("new-camp-brand") as HTMLInputElement | null)?.value.trim() || "Brand";
        const response = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ campaignName, brandName, paymentMethod: paymentMethod.current }),
        });
        const payload = await response.json();
        if (payload.code === "STEP_UP_REQUIRED" || payload.code === "PHONE_REQUIRED") {
          show("payment-gateway-modal", false);
          show("mobile-gate-modal", true);
          return;
        }
        if (!response.ok) {
          window.alert(payload.error || "Checkout failed.");
          return;
        }
        if (payload.razorpay) {
          try {
            await loadRazorpay();
          } catch (error) {
            window.alert(error instanceof Error ? error.message : "Unable to load Razorpay checkout.");
            return;
          }
          const checkout = new window.Razorpay!({
            key: payload.keyId,
            amount: payload.amountPaise,
            currency: payload.currency || "INR",
            name: "Adpinz",
            description: `${campaignName} · ${brandName}`,
            order_id: payload.orderId,
            prefill: {
              name: payload.name || "",
              email: payload.email || "",
              contact: payload.phone || "",
            },
            theme: { color: "#F5C518" },
            handler: async (razorpayResponse: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
              const verified = await fetch("/api/checkout/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(razorpayResponse),
              });
              const result = await verified.json();
              if (!verified.ok) {
                window.alert(result.error || "Payment verification failed.");
                return;
              }
              showSuccess(result, campaignName);
              await hydrateCart();
              await refreshBagCount();
            },
          });
          checkout.open();
          return;
        }
        showSuccess(payload, campaignName);
        await hydrateCart();
        await refreshBagCount();
      });

      void mobileModal;
      void spaceModal;
      void pgModal;
      void successModal;
    }

    async function boot() {
      void preloadRecaptcha();
      bindNewsletter();
      bindLiveActions();
      await refreshBagCount();
      await hydrateHome();
      if (document.getElementById("listings-grid")) await hydrateListings();
      else {
        const grid = document.getElementById("listings-grid");
        if (grid) grid.dataset.hydrated = "1";
      }
      hydrateDetail();
      await hydrateRelated();
      if (document.getElementById("cart-items-list")) await hydrateCart();
      if (document.getElementById("empty-campaigns-state")) await hydrateCampaigns();
      markAdpinzHydrated();
    }

    void boot();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [gstRate, listing, router]);

  return <div data-adpinz-live="1" hidden />;
}
