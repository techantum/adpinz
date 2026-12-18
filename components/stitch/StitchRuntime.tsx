"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function StitchRuntime() {
  const router = useRouter();

  useEffect(() => {
    const liveMarketplace = Boolean(document.querySelector("[data-adpinz-live]"));
    const sidebar = document.getElementById("app-sidebar");
    const backdrop = document.getElementById("sidebar-backdrop");
    const toggleBtn = document.getElementById("sidebar-toggle");
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    const setMobileSidebar = (open: boolean) => {
      if (!sidebar || !backdrop) return;
      sidebar.classList.toggle("-translate-x-full", !open);
      backdrop.classList.toggle("hidden", !open);
    };

    const onToggle = () => {
      if (!sidebar) return;
      if (window.innerWidth < 1024) {
        setMobileSidebar(sidebar.classList.contains("-translate-x-full"));
      } else {
        sidebar.classList.toggle("hidden");
      }
    };

    toggleBtn?.addEventListener("click", onToggle);
    backdrop?.addEventListener("click", () => setMobileSidebar(false));
    mobileBtn?.addEventListener("click", () => {
      if (mobileMenu) mobileMenu.hidden = !mobileMenu.hidden;
    });

    document.querySelectorAll<HTMLFormElement>("form").forEach((form) => {
      form.addEventListener("submit", (event) => {
        if (liveMarketplace) {
          event.preventDefault();
          return;
        }
        if ((form.getAttribute("method") || "get").toLowerCase() === "get") return;
        event.preventDefault();
      });
    });

    document.querySelectorAll<HTMLButtonElement>("[data-nav-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.getAttribute("data-nav-group");
        const list = document.querySelector<HTMLElement>(`[data-nav-list="${group}"]`);
        const chevron = btn.querySelector<HTMLElement>("[data-chevron]");
        if (!list) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        list.hidden = expanded;
        if (chevron) chevron.style.transform = expanded ? "rotate(-90deg)" : "rotate(0deg)";
      });
    });

    document.querySelectorAll<HTMLInputElement>('input[type="file"]').forEach((input) => {
      input.addEventListener("change", () => {
        const file = input.files?.[0];
        if (!file) return;
        const preview =
          input.closest("label")?.querySelector("img") ||
          input.parentElement?.querySelector("img");
        if (preview) {
          preview.src = URL.createObjectURL(file);
          preview.classList.remove("hidden");
        }
      });
    });

    const sendOtpBtn = document.getElementById("send-otp-btn");
    const verifyOtpBtn = document.getElementById("verify-otp-btn");
    const otpSection = document.getElementById("email-otp-section");
    const emailEl = document.getElementById("login-email") as HTMLInputElement | null;
    const googleBtn = document.getElementById("google-login-btn");
    const loginForm = document.getElementById("login-form");

    sendOtpBtn?.addEventListener("click", () => {
      if (!emailEl?.value.trim()) {
        emailEl?.focus();
        return;
      }
      const preview = document.getElementById("otp-email-preview");
      if (preview) preview.textContent = emailEl.value.trim();
      if (otpSection) otpSection.hidden = false;
      sendOtpBtn.hidden = true;
      if (verifyOtpBtn) verifyOtpBtn.hidden = false;
    });
    loginForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      router.push("/select-role");
    });
    googleBtn?.addEventListener("click", () => router.push("/select-role"));

    const continueLink = document.getElementById("continue-dashboard-link") as HTMLAnchorElement | null;
    document.querySelectorAll<HTMLElement>("[data-role]").forEach((card) => {
      card.addEventListener("click", () => {
        const role = card.getAttribute("data-role");
        const href =
          role === "provider"
            ? "/provider/dashboard"
            : role === "superadmin"
              ? "/admin/dashboard"
              : "/campaigns";
        if (continueLink) continueLink.href = href;
        router.push(href);
      });
    });

    if (!liveMarketplace) {
      const mobileModal = document.getElementById("mobile-gate-modal");
      const spaceModal = document.getElementById("campaign-space-modal");
      const pgModal = document.getElementById("payment-gateway-modal");
      const successModal = document.getElementById("payment-success-modal");

      document.getElementById("move-to-campaign-btn")?.addEventListener("click", () => {
        if (mobileModal) mobileModal.hidden = false;
      });
      document.getElementById("close-mobile-gate")?.addEventListener("click", () => {
        if (mobileModal) mobileModal.hidden = true;
      });
      document.getElementById("send-gate-otp-btn")?.addEventListener("click", () => {
        const row = document.getElementById("gate-otp-row");
        if (row) row.hidden = false;
      });
      document.getElementById("verify-gate-btn")?.addEventListener("click", () => {
        if (mobileModal) mobileModal.hidden = true;
        if (spaceModal) spaceModal.hidden = false;
      });
      document.getElementById("close-space-modal")?.addEventListener("click", () => {
        if (spaceModal) spaceModal.hidden = true;
      });
      document.getElementById("cancel-space-btn")?.addEventListener("click", () => {
        if (spaceModal) spaceModal.hidden = true;
      });
      document.getElementById("submit-campaign-btn")?.addEventListener("click", () => {
        if (spaceModal) spaceModal.hidden = true;
        if (pgModal) pgModal.hidden = false;
      });
      document.getElementById("close-pg-modal")?.addEventListener("click", () => {
        if (pgModal) pgModal.hidden = true;
      });
      document.getElementById("back-to-space-btn")?.addEventListener("click", () => {
        if (pgModal) pgModal.hidden = true;
        if (spaceModal) spaceModal.hidden = false;
      });
      document.querySelectorAll<HTMLButtonElement>("[data-pg-tab]").forEach((tab) => {
        tab.addEventListener("click", () => {
          const key = tab.getAttribute("data-pg-tab");
          document.querySelectorAll<HTMLElement>(".pg-panel").forEach((panel) => {
            panel.hidden = panel.id !== `pg-panel-${key}`;
          });
        });
      });
      document.getElementById("confirm-payment-btn")?.addEventListener("click", () => {
        if (pgModal) pgModal.hidden = true;
        if (successModal) successModal.hidden = false;
      });

      document.querySelectorAll<HTMLButtonElement>(".add-to-bag-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const toast = document.getElementById("bag-toast");
          if (toast) toast.hidden = false;
        });
      });

      const emptyCampaignsBtn = document.getElementById("view-empty-btn");
      const activeCampaignsBtn = document.getElementById("view-active-btn");
      const emptyCampaignsSec = document.getElementById("empty-campaigns-state");
      const activeCampaignsSec = document.getElementById("active-campaigns-dashboard");
      if (emptyCampaignsBtn && activeCampaignsBtn && emptyCampaignsSec && activeCampaignsSec) {
        const setCampaignMode = (hasActive: boolean) => {
          emptyCampaignsSec.hidden = hasActive;
          activeCampaignsSec.hidden = !hasActive;
          emptyCampaignsBtn.className = !hasActive
            ? "h-8 px-3 rounded font-label text-label-sm bg-adpinz-yellow text-on-adpinz-yellow transition-colors"
            : "h-8 px-3 rounded font-label text-label-sm text-on-surface-muted hover:text-on-surface transition-colors";
          activeCampaignsBtn.className = hasActive
            ? "h-8 px-3 rounded font-label text-label-sm bg-adpinz-yellow text-on-adpinz-yellow transition-colors"
            : "h-8 px-3 rounded font-label text-label-sm text-on-surface-muted hover:text-on-surface transition-colors";
        };
        emptyCampaignsBtn.addEventListener("click", () => setCampaignMode(false));
        activeCampaignsBtn.addEventListener("click", () => setCampaignMode(true));
      }
    } else {
      document.querySelectorAll<HTMLButtonElement>("[data-pg-tab]").forEach((tab) => {
        tab.addEventListener("click", () => {
          const key = tab.getAttribute("data-pg-tab");
          document.querySelectorAll<HTMLElement>(".pg-panel").forEach((panel) => {
            panel.hidden = panel.id !== `pg-panel-${key}`;
          });
        });
      });
    }

    document.querySelectorAll<HTMLButtonElement>(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const cat = tab.getAttribute("data-filter-cat");
        document.querySelectorAll<HTMLElement>("[data-cat]").forEach((card) => {
          card.hidden = Boolean(cat && cat !== "all" && card.getAttribute("data-cat") !== cat);
        });
      });
    });

    const listingsGrid = document.getElementById("listings-grid");
    const initListings = () => {
      if (!listingsGrid) return;
      const cards = Array.from(listingsGrid.querySelectorAll<HTMLElement>(".listing-card"));
      const searchInput = document.getElementById("filter-search") as HTMLInputElement | null;
      const citySelect = document.getElementById("filter-city") as HTMLSelectElement | null;
      const availableOnly = document.getElementById("filter-available") as HTMLInputElement | null;
      const sortSelect = document.getElementById("sort-select") as HTMLSelectElement | null;
      const resultsPill = document.getElementById("results-count-pill");
      const emptyResults = document.getElementById("empty-results");
      const genreNote = document.getElementById("active-genre-note");
      const filterTitle = document.getElementById("filter-panel-title");
      const filterSub = document.getElementById("filter-panel-sub");
      const dynamicFilters = document.getElementById("dynamic-genre-filters");
      const compareBar = document.getElementById("compare-bar");
      const compareCount = document.getElementById("compare-count");
      const bookingModal = document.getElementById("booking-modal");
      let activeGenre = "all";
      const selected = new Set<string>();

      const genreSchemas: Record<string, string[]> = {
        Outdoor: ["Hoardings & Billboards", "Unipoles", "Bus Shelters", "LED DOOH", "Transit Media"],
        Indoor: ["Shopping Mall", "Corporate Tech Park", "Retail Store", "Residential Lift"],
        Digital: ["Meta + LinkedIn", "Google Search", "YouTube Video", "Programmatic Display"],
        "Airline/Airport": ["Metro International", "Domestic Terminal"],
        Cinema: ["PVR INOX", "Cinepolis", "Miraj Cinemas"],
        Influencer: ["Instagram Reels", "YouTube Shorts", "LinkedIn Creators"],
        CTV: ["JioCinema", "Disney+ Hotstar", "SonyLIV"],
        Newspaper: ["National English Daily", "Regional Vernacular"],
        Hyperlocal: ["RWA Notice Boards", "Gate Boom Barriers"],
        BTL: ["Mall Kiosk & Sampling", "Tech Park Roadshow"],
        Radio: ["Radio Mirchi", "Red FM", "Fever FM"],
        Sports: ["Cricket League Perimeter", "Stadium LED Ribbon"],
        Television: ["Hindi GEC", "National News"],
        "Impact Property": ["Metro Station Naming", "Skywalk Full Wrap"],
        "Digital PR": ["Tier-1 Press Release", "Founder Interview"],
      };

      const renderGenreFilters = () => {
        if (!dynamicFilters) return;
        const options = genreSchemas[activeGenre] || [];
        if (!options.length) {
          dynamicFilters.innerHTML = "";
          return;
        }
        dynamicFilters.innerHTML = `
          <div class="space-y-2">
            <label class="block font-label text-label-md text-on-surface">${activeGenre} Filters</label>
            <select id="genre-format-filter" class="w-full h-10 px-3 rounded-lg border border-border bg-surface-subtle font-body text-body-sm text-on-surface">
              <option value="all">All ${activeGenre} options</option>
              ${options.map((option) => `<option value="${option}">${option}</option>`).join("")}
            </select>
          </div>`;
        document.getElementById("genre-format-filter")?.addEventListener("change", applyFilters);
      };

      const applyFilters = () => {
        const query = (searchInput?.value || "").toLowerCase();
        const city = citySelect?.value || "all";
        const budget = (document.querySelector<HTMLInputElement>('input[name="filter-budget"]:checked') || {}).value || "all";
        const format = (document.getElementById("genre-format-filter") as HTMLSelectElement | null)?.value || "all";
        const onlyAvailable = Boolean(availableOnly?.checked);
        let visible = cards.filter((card) => {
          const hay = `${card.dataset.title} ${card.dataset.city} ${card.dataset.service} ${card.dataset.genre}`.toLowerCase();
          if (activeGenre !== "all" && card.dataset.genre !== activeGenre && card.dataset.category !== activeGenre.toLowerCase()) return false;
          if (city !== "all" && card.dataset.city !== city) return false;
          if (onlyAvailable && card.dataset.available !== "true") return false;
          if (query && !hay.includes(query)) return false;
          const price = Number(card.dataset.price || 0);
          if (budget === "under-50k" && price >= 50000) return false;
          if (budget === "50k-150k" && (price < 50000 || price > 150000)) return false;
          if (budget === "above-150k" && price <= 150000) return false;
          if (format !== "all" && !hay.includes(format.toLowerCase())) return false;
          return true;
        });
        const sort = sortSelect?.value || "recommended";
        visible = [...visible].sort((a, b) => {
          const pa = Number(a.dataset.price || 0);
          const pb = Number(b.dataset.price || 0);
          if (sort === "price-asc") return pa - pb;
          if (sort === "price-desc") return pb - pa;
          return 0;
        });
        cards.forEach((card) => {
          card.hidden = !visible.includes(card);
        });
        visible.forEach((card) => listingsGrid.appendChild(card));
        if (resultsPill) resultsPill.textContent = `${visible.length} Verified Options`;
        if (emptyResults) emptyResults.hidden = visible.length > 0;
      };

      document.querySelectorAll<HTMLButtonElement>(".genre-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          activeGenre = pill.getAttribute("data-genre") || "all";
          document.querySelectorAll<HTMLButtonElement>(".genre-pill").forEach((item) => {
            const active = item === pill;
            item.className = active
              ? "genre-pill px-3 py-1.5 rounded-full bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-sm transition-colors"
              : "genre-pill px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors";
          });
          if (genreNote) {
            genreNote.textContent =
              activeGenre === "all"
                ? "Showing all genres · Select a genre for tailored filters"
                : `Showing ${activeGenre} inventory with independent filters`;
          }
          if (filterTitle) filterTitle.textContent = activeGenre === "all" ? "Filters" : `${activeGenre} Filters`;
          if (filterSub) filterSub.textContent = activeGenre === "all" ? "All Media Types" : activeGenre;
          renderGenreFilters();
          applyFilters();
        });
      });

      searchInput?.addEventListener("input", applyFilters);
      citySelect?.addEventListener("change", applyFilters);
      availableOnly?.addEventListener("change", applyFilters);
      sortSelect?.addEventListener("change", applyFilters);
      document.querySelectorAll<HTMLInputElement>('input[name="filter-budget"]').forEach((input) => {
        input.addEventListener("change", applyFilters);
      });
      document.getElementById("clear-filters-btn")?.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        if (citySelect) citySelect.value = "all";
        if (availableOnly) availableOnly.checked = false;
        const anyBudget = document.querySelector<HTMLInputElement>('input[name="filter-budget"][value="all"]');
        if (anyBudget) anyBudget.checked = true;
        document.querySelector<HTMLButtonElement>('.genre-pill[data-genre="all"]')?.click();
      });
      document.getElementById("empty-reset-btn")?.addEventListener("click", () => {
        document.getElementById("clear-filters-btn")?.dispatchEvent(new Event("click"));
      });

      listingsGrid.querySelectorAll<HTMLInputElement>(".compare-check").forEach((input) => {
        input.addEventListener("change", () => {
          const slug = input.getAttribute("data-compare") || "";
          if (input.checked) selected.add(slug);
          else selected.delete(slug);
          if (compareCount) compareCount.textContent = String(selected.size);
          if (compareBar) compareBar.hidden = selected.size === 0;
        });
      });
      document.getElementById("clear-compare-btn")?.addEventListener("click", () => {
        selected.clear();
        listingsGrid.querySelectorAll<HTMLInputElement>(".compare-check").forEach((input) => {
          input.checked = false;
        });
        if (compareBar) compareBar.hidden = true;
      });

      const openBooking = (card: HTMLElement) => {
        const name = document.getElementById("book-service-name");
        const meta = document.getElementById("book-service-meta");
        const rate = document.getElementById("book-base-rate");
        const img = document.getElementById("book-img") as HTMLImageElement | null;
        if (name) name.textContent = card.dataset.title || "";
        if (meta) meta.textContent = card.dataset.meta || "";
        if (rate) rate.textContent = `₹${Number(card.dataset.price || 0).toLocaleString("en-IN")}`;
        if (img && card.dataset.img) img.src = card.dataset.img;
        if (bookingModal) bookingModal.hidden = false;
      };
      listingsGrid.querySelectorAll<HTMLButtonElement>("[data-book]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const card = btn.closest<HTMLElement>(".listing-card");
          if (card) openBooking(card);
        });
      });
      document.getElementById("close-booking-btn")?.addEventListener("click", () => {
        if (bookingModal) bookingModal.hidden = true;
      });
      document.getElementById("cancel-booking-btn")?.addEventListener("click", () => {
        if (bookingModal) bookingModal.hidden = true;
      });
      if (!liveMarketplace) {
        document.getElementById("online-booking-form")?.addEventListener("submit", (event) => {
          event.preventDefault();
          const form = document.getElementById("online-booking-form");
          const confirmed = document.getElementById("booking-confirmed");
          if (form) form.hidden = true;
          if (confirmed) confirmed.hidden = false;
        });
        document.getElementById("done-booking-btn")?.addEventListener("click", () => {
          if (bookingModal) bookingModal.hidden = true;
          const form = document.getElementById("online-booking-form");
          const confirmed = document.getElementById("booking-confirmed");
          if (form) form.hidden = false;
          if (confirmed) confirmed.hidden = true;
        });
      }

      const params = new URLSearchParams(window.location.search);
      const category = params.get("category");
      const service = params.get("service");
      const q = params.get("q");
      if (q && searchInput) searchInput.value = q;
      if (service && searchInput) searchInput.value = service;
      if (category) {
        const mapped = category === "indoor" ? "Indoor" : category === "outdoor" ? "Outdoor" : category === "digital" ? "Digital" : category;
        document.querySelector<HTMLButtonElement>(`.genre-pill[data-genre="${mapped}"]`)?.click();
      } else {
        applyFilters();
      }
    };

    if (listingsGrid) {
      if (liveMarketplace && listingsGrid.dataset.hydrated !== "1") {
        window.addEventListener("adpinz:listings-ready", initListings, { once: true });
      } else {
        initListings();
      }
    }
  }, [router]);

  return null;
}
