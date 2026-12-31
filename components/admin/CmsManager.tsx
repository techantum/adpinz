"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminChrome, statusChip } from "@/components/portal/AdminChrome";
import { SecondaryNav } from "@/components/portal/SecondaryNav";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import {
  btnPrimary,
  btnSecondary,
  btnTableDanger,
  cardClass,
  fieldClass,
} from "@/components/portal/buttons";
import type { BrandingPayload, CmsPagePayload } from "@/lib/cms";
import {
  BRAND_COLOR_FIELDS,
  brandingCssBlock,
  brandingToCssVars,
  CLASSIC_YELLOW_PALETTE,
  extractBrandPalette,
  ORANGE_NAVY_PALETTE,
  type BrandPalette,
} from "@/lib/brand-theme";
import {
  collectDefinedKeys,
  getPageMeta,
  humanLabel,
  isIconKey,
  isImageKey,
  isLongTextKey,
  type SectionDef,
} from "@/components/admin/cms/cms-sections";
import {
  AccordionSection,
  AddPageModal,
  IconFieldCompact,
  MediaAssetCard,
  RepeatableItemsTable,
  type MasterOpt,
} from "@/components/admin/cms/CmsPrimitives";

const CORE_SLUGS = new Set(["global", "home", "services", "service-detail", "contact", "cart", "campaigns", "auth"]);

function buildSectionSummary(def: SectionDef, sections: Record<string, unknown>): string {
  if (def.kind === "array" && def.arrayKey) {
    const arr = Array.isArray(sections[def.arrayKey]) ? (sections[def.arrayKey] as unknown[]) : [];
    return `${arr.length} Item${arr.length === 1 ? "" : "s"}`;
  }
  if (def.kind === "media" && def.mediaGroups) {
    const filled = def.mediaGroups.filter((mg) => Boolean(sections[mg.imageKey])).length;
    return `${filled} / ${def.mediaGroups.length} Image${def.mediaGroups.length === 1 ? "" : "s"}`;
  }
  if (def.summaryKeys?.length) {
    const parts = def.summaryKeys
      .map((k) => {
        const val = typeof sections[k] === "string" ? String(sections[k]).trim() : "";
        if (!val) return "";
        const shortLabel = humanLabel(k)
          .replace(/^(Hero|Browse|Directory|Top Viewed|Planner|Page)\s+/i, "")
          .replace(/\s+(Placeholder|Label)$/i, "");
        return `${shortLabel}: ${val.length > 26 ? `${val.slice(0, 26)}…` : val}`;
      })
      .filter(Boolean);
    return parts.join("  |  ");
  }
  return "";
}

export function CmsManager() {
  const [tab, setTab] = useState<"pages" | "branding" | "seo">("pages");
  const [pages, setPages] = useState<CmsPagePayload[]>([]);
  const [activeSlug, setActiveSlug] = useState("home");
  const [pageSearch, setPageSearch] = useState("");
  const [branding, setBranding] = useState<BrandingPayload | null>(null);
  const [icons, setIcons] = useState<MasterOpt[]>([]);
  const [headingFonts, setHeadingFonts] = useState<MasterOpt[]>([]);
  const [bodyFonts, setBodyFonts] = useState<MasterOpt[]>([]);
  const [robotsOptions, setRobotsOptions] = useState<MasterOpt[]>([]);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  // Add page modal
  const [addPageOpen, setAddPageOpen] = useState(false);
  const [newPageTitle, setNewPageTitle] = useState("");
  const [newPageSlug, setNewPageSlug] = useState("");

  // Custom field creation
  const [newFieldKey, setNewFieldKey] = useState("");
  const [newFieldKind, setNewFieldKind] = useState<"text" | "image" | "icon">("text");

  // Accordion open states per page/tab
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({});
  const [editingRowMap, setEditingRowMap] = useState<Record<string, number | null>>({});

  // Branding accordions
  const [brandOpen, setBrandOpen] = useState<Record<string, boolean>>({
    identity: true,
    logos: true,
    theme: true,
    contact: false,
  });
  const [copiedColorKey, setCopiedColorKey] = useState<string>("");

  // SEO accordions
  const [seoOpen, setSeoOpen] = useState<Record<string, boolean>>({
    meta: true,
    og: true,
    scripts: false,
  });

  async function load() {
    try {
      const response = await fetch("/api/admin/cms");
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error || "Unable to load CMS data.");
        return;
      }
      const list: CmsPagePayload[] = payload.pages || [];
      // Put "home" first, then alphabetical
      list.sort((a, b) => {
        if (a.slug === "home") return -1;
        if (b.slug === "home") return 1;
        return a.title.localeCompare(b.title);
      });
      setPages(list);
      setBranding(payload.branding || null);
      setIcons(payload.masters?.icon || []);
      setHeadingFonts(payload.masters?.font_heading || []);
      setBodyFonts(payload.masters?.font_body || []);
      setRobotsOptions(payload.masters?.seo_robots || []);
      if (list.length && !list.some((p) => p.slug === activeSlug)) {
        setActiveSlug(list[0].slug);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  const activePage = useMemo(
    () => pages.find((p) => p.slug === activeSlug) || pages[0] || null,
    [pages, activeSlug]
  );

  const activeMeta = useMemo(() => (activePage ? getPageMeta(activePage.slug) : null), [activePage]);

  // Reset default accordion states whenever switching pages
  useEffect(() => {
    if (!activePage || !activeMeta) return;
    const defaults: Record<string, boolean> = {
      general: true,
      custom: activeMeta.sections.length === 0,
    };
    for (const sec of activeMeta.sections) {
      defaults[sec.id] = Boolean(sec.defaultOpen);
    }
    setOpenMap(defaults);
    setEditingRowMap({});
  }, [activePage?.slug]);

  const filteredPages = useMemo(() => {
    const q = pageSearch.trim().toLowerCase();
    if (!q) return pages;
    return pages.filter(
      (p) => p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q)
    );
  }, [pages, pageSearch]);

  const customEntries = useMemo(() => {
    if (!activePage || !activeMeta) return [];
    const defined = collectDefinedKeys(activeMeta);
    return Object.entries(activePage.sections || {}).filter(([k]) => !defined.has(k));
  }, [activePage, activeMeta]);

  function flashNotice(msg: string) {
    setNotice(msg);
    setTimeout(() => setNotice(""), 4000);
  }

  function toggleSection(id: string) {
    setOpenMap((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function setAllSections(open: boolean) {
    if (!activeMeta) return;
    const next: Record<string, boolean> = { general: open, custom: open };
    for (const sec of activeMeta.sections) next[sec.id] = open;
    setOpenMap(next);
  }

  function updatePage(patch: Partial<CmsPagePayload>) {
    if (!activePage) return;
    setPages((current) => current.map((item) => (item.id === activePage.id ? { ...item, ...patch } : item)));
  }

  function updateSection(key: string, value: unknown) {
    if (!activePage) return;
    updatePage({ sections: { ...activePage.sections, [key]: value } });
  }

  function removeSectionKey(key: string) {
    if (!activePage) return;
    const next = { ...activePage.sections };
    delete next[key];
    updatePage({ sections: next });
  }

  function updateBranding(patch: Partial<BrandingPayload>) {
    setBranding((current) => (current ? { ...current, ...patch } : current));
  }

  function updateBrandingConfig(key: string, value: string) {
    setBranding((current) =>
      current ? { ...current, config: { ...current.config, [key]: value } } : current
    );
  }

  function updateSocial(key: string, value: string) {
    setBranding((current) =>
      current ? { ...current, socialLinks: { ...current.socialLinks, [key]: value } } : current
    );
  }

  function applyPaletteColor(key: keyof BrandPalette, value: string) {
    const clean = value.startsWith("#") ? value.toUpperCase() : value;
    setBranding((current) => {
      if (!current) return current;
      const cfg = { ...current.config };
      let primaryColor = current.primaryColor;
      let secondaryColor = current.secondaryColor;

      if (key === "primary") {
        primaryColor = clean;
        cfg.primaryColor = clean;
      } else if (key === "primaryHover") {
        cfg.hoverColor = clean;
      } else if (key === "secondary") {
        secondaryColor = clean;
        cfg.secondaryColor = clean;
      } else if (key === "secondaryHover") {
        cfg.secondaryHoverColor = clean;
      } else if (key === "lightAccentBg") {
        cfg.lightAccentBg = clean;
      } else if (key === "appBackground") {
        cfg.canvasColor = clean;
      } else if (key === "cardBackground") {
        cfg.cardColor = clean;
      } else if (key === "primaryText") {
        cfg.primaryTextColor = clean;
      } else if (key === "secondaryText") {
        cfg.secondaryTextColor = clean;
      } else if (key === "borderColor") {
        cfg.borderColor = clean;
      } else if (key === "success") {
        cfg.successColor = clean;
      } else if (key === "warning") {
        cfg.warningColor = clean;
      } else if (key === "error") {
        cfg.errorColor = clean;
      } else if (key === "info") {
        cfg.infoColor = clean;
      }
      return { ...current, primaryColor, secondaryColor, config: cfg };
    });
  }

  function applyPresetPalette(palette: BrandPalette) {
    setBranding((current) => {
      if (!current) return current;
      return {
        ...current,
        primaryColor: palette.primary,
        secondaryColor: palette.secondary,
        config: {
          ...current.config,
          primaryColor: palette.primary,
          hoverColor: palette.primaryHover,
          secondaryColor: palette.secondary,
          secondaryHoverColor: palette.secondaryHover,
          lightAccentBg: palette.lightAccentBg,
          canvasColor: palette.appBackground,
          cardColor: palette.cardBackground,
          primaryTextColor: palette.primaryText,
          secondaryTextColor: palette.secondaryText,
          borderColor: palette.borderColor,
          successColor: palette.success,
          warningColor: palette.warning,
          errorColor: palette.error,
          infoColor: palette.info,
        },
      };
    });
  }

  function injectLiveTheme(nextBranding: BrandingPayload) {
    if (typeof document === "undefined") return;
    const css = brandingCssBlock(nextBranding);
    let styleEl = document.getElementById("adpinz-brand-theme");
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "adpinz-brand-theme";
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = css;
    if (nextBranding.faviconPath) {
      let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.head.appendChild(link);
      }
      link.href = nextBranding.faviconPath;
    }
    window.dispatchEvent(new CustomEvent("adpinz:branding-updated", { detail: nextBranding }));
  }

  async function saveActivePage() {
    if (!activePage) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/cms", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "page",
          id: activePage.id,
          title: activePage.title,
          metaTitle: activePage.metaTitle,
          metaDescription: activePage.metaDescription,
          ogImagePath: activePage.ogImagePath,
          footerScripts: activePage.footerScripts,
          isPublished: activePage.isPublished,
          sections: activePage.sections,
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error || "Unable to save CMS page.");
        return;
      }
      flashNotice(`Saved "${activePage.title}" (${activePage.isPublished ? "Published" : "Draft"}).`);
      await load();
    } finally {
      setBusy(false);
    }
  }

  async function saveBranding() {
    if (!branding) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/cms", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "branding",
          ...branding,
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error || "Unable to save branding.");
        return;
      }
      if (payload.branding) {
        setBranding(payload.branding);
        injectLiveTheme(payload.branding);
      }
      flashNotice("Branding, theme colors, logos & contact details saved and applied live.");
      await load();
    } finally {
      setBusy(false);
    }
  }

  async function createCustomPage() {
    if (!newPageTitle.trim()) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newPageTitle.trim(),
          slug: newPageSlug.trim() || undefined,
          sections: { heading: newPageTitle.trim(), subtitle: "", bannerImage: "" },
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error || "Unable to create CMS page.");
        return;
      }
      setNewPageTitle("");
      setNewPageSlug("");
      setAddPageOpen(false);
      await load();
      if (payload.page?.slug) setActiveSlug(payload.page.slug);
      flashNotice("Created new custom CMS page.");
    } finally {
      setBusy(false);
    }
  }

  async function deletePage(page: CmsPagePayload) {
    if (CORE_SLUGS.has(page.slug)) return;
    if (!window.confirm(`Delete CMS page "${page.title}"?`)) return;
    const response = await fetch(`/api/admin/cms?id=${encodeURIComponent(page.id)}`, { method: "DELETE" });
    if (response.ok) {
      flashNotice(`Deleted "${page.title}".`);
      setActiveSlug("home");
      await load();
    }
  }

  function addCustomField() {
    const raw = newFieldKey.trim();
    if (!raw || !activePage) return;
    const base = raw.replace(/[^a-zA-Z0-9_]/g, "");
    const key =
      newFieldKind === "image" && !isImageKey(base)
        ? `${base}Image`
        : newFieldKind === "icon" && !isIconKey(base)
          ? `${base}Icon`
          : base;
    if (!key) return;
    updateSection(key, newFieldKind === "icon" ? "category" : "");
    setNewFieldKey("");
    setOpenMap((prev) => ({ ...prev, custom: true }));
  }

  function renderFieldInput(key: string, value: unknown) {
    const strVal = typeof value === "string" ? value : JSON.stringify(value ?? "");

    if (isImageKey(key)) {
      return (
        <div key={key} className="md:col-span-2">
          <MediaAssetCard
            label={humanLabel(key)}
            imageValue={strVal}
            onImageChange={(next) => updateSection(key, next)}
            onError={setError}
          />
        </div>
      );
    }

    if (isIconKey(key)) {
      return (
        <div key={key}>
          <IconFieldCompact
            label={humanLabel(key)}
            value={strVal}
            icons={icons}
            onChange={(next) => updateSection(key, next)}
          />
        </div>
      );
    }

    if (isLongTextKey(key, strVal)) {
      return (
        <label key={key} className="md:col-span-2 space-y-1 block">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-sm text-on-surface">{humanLabel(key)}</span>
            <span className="font-body text-caption text-on-surface-muted tabular-nums">
              {strVal.length} / 300
            </span>
          </div>
          <textarea
            rows={2}
            value={strVal}
            onChange={(e) => updateSection(key, e.target.value)}
            className="w-full rounded border border-border bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-adpinz-yellow/60"
          />
        </label>
      );
    }

    return (
      <label key={key} className="space-y-1 block">
        <span className="font-label text-label-sm text-on-surface">{humanLabel(key)}</span>
        <input
          value={strVal}
          onChange={(e) => updateSection(key, e.target.value)}
          className={fieldClass}
        />
      </label>
    );
  }

  function renderPagesSidebar() {
    return (
      <aside className={`${cardClass} p-3.5 space-y-3 lg:sticky lg:top-24`}>
        <div className="flex items-center justify-between px-1">
          <h2 className="font-title text-title-md text-on-surface">Website Pages</h2>
          <span className="rounded-full bg-surface-subtle px-2 py-0.5 font-label text-caption text-on-surface-muted tabular-nums">
            {pages.length}
          </span>
        </div>

        <div className="relative">
          <span className="material-symbols-outlined text-[18px] text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
            search
          </span>
          <input
            value={pageSearch}
            onChange={(e) => setPageSearch(e.target.value)}
            placeholder="Search pages..."
            className={`${fieldClass} !pl-9 !h-9`}
          />
        </div>

        <div className="space-y-1 max-h-[54vh] overflow-y-auto pr-0.5">
          {filteredPages.map((page) => {
            const selected = page.slug === activePage?.slug;
            const meta = getPageMeta(page.slug);
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => setActiveSlug(page.slug)}
                className={`w-full flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                  selected
                    ? "border-adpinz-yellow bg-adpinz-yellow-soft/80 text-on-surface"
                    : "border-transparent bg-surface hover:bg-surface-subtle text-on-surface"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`material-symbols-outlined text-[18px] shrink-0 ${
                      selected ? "text-on-adpinz-yellow" : "text-on-surface-muted"
                    }`}
                  >
                    {meta.icon}
                  </span>
                  <span className="font-label text-label-md truncate">{page.title}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 shrink-0">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      page.isPublished ? "bg-success" : "bg-on-surface-muted/40"
                    }`}
                  />
                  <span className="font-body text-caption text-on-surface-muted">
                    {page.isPublished ? "Published" : "Draft"}
                  </span>
                </span>
              </button>
            );
          })}
          {filteredPages.length === 0 ? (
            <p className="px-2 py-4 text-center font-body text-caption text-on-surface-muted">
              No pages match &ldquo;{pageSearch}&rdquo;
            </p>
          ) : null}
        </div>

        <div className="pt-2 border-t border-border-subtle">
          <button
            type="button"
            onClick={() => setAddPageOpen(true)}
            className="w-full h-10 rounded-lg border border-adpinz-yellow bg-surface hover:bg-adpinz-yellow-soft/60 text-on-surface font-label text-label-md inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Add Page
          </button>
        </div>
      </aside>
    );
  }

  return (
    <ScreenPage>
      <AdminChrome
        title="Website CMS"
        secondaryNav={
          <SecondaryNav
            title="Website CMS"
            active={tab}
            onChange={(id) => setTab(id as "pages" | "branding" | "seo")}
            items={[
              { id: "pages", label: "Pages, Images & Icons", icon: "web" },
              { id: "branding", label: "Branding, Logos & Contact", icon: "palette" },
              { id: "seo", label: "SEO & Scripts", icon: "code" },
            ]}
          />
        }
      >
        {error ? (
          <div className="rounded-lg border border-danger/40 bg-danger-bg px-4 py-3 font-body text-body-sm text-danger">
            {error}
          </div>
        ) : null}
        {notice ? (
          <div className="rounded-lg border border-success/40 bg-success-bg px-4 py-3 font-body text-body-sm text-on-success-bg">
            {notice}
          </div>
        ) : null}

        {loading ? (
          <div className={`${cardClass} p-8 text-on-surface-muted`}>Loading Website CMS…</div>
        ) : null}

        {/* TAB 1: PAGES, IMAGES & ICONS */}
        {!loading && tab === "pages" ? (
          <div className="grid lg:grid-cols-[276px_minmax(0,1fr)] gap-6 items-start">
            {renderPagesSidebar()}

            {activePage && activeMeta ? (
              <div className="space-y-4 min-w-0">
                {/* Page Header Bar */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-headline text-headline-md text-on-surface">{activePage.title}</h2>
                      <span className="rounded bg-surface-subtle border border-border px-2 py-0.5 font-mono text-caption text-on-surface-muted">
                        /{activePage.slug}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-on-surface-muted mt-1">{activeMeta.subtitle}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <span className={statusChip(activePage.isPublished ? "ACTIVE" : "DRAFT")}>
                      {activePage.isPublished ? "Published" : "Draft"}
                    </span>
                    <a
                      href={activeMeta.previewHref}
                      target="_blank"
                      rel="noreferrer"
                      className={btnSecondary}
                    >
                      <span className="material-symbols-outlined text-[17px]">open_in_new</span>
                      Preview
                    </a>
                    {!CORE_SLUGS.has(activePage.slug) ? (
                      <button
                        type="button"
                        onClick={() => void deletePage(activePage)}
                        className={btnTableDanger}
                      >
                        Delete
                      </button>
                    ) : null}
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void saveActivePage()}
                      className={btnPrimary}
                    >
                      <span className="material-symbols-outlined text-[18px]">cloud_upload</span>
                      {busy ? "Saving…" : activePage.isPublished ? "Publish Page" : "Save Draft"}
                    </button>
                  </div>
                </div>

                {/* Expand / Collapse all utility */}
                <div className="flex items-center justify-end gap-3 text-caption font-label text-on-surface-muted">
                  <button type="button" onClick={() => setAllSections(true)} className="hover:text-on-surface">
                    Expand all sections
                  </button>
                  <span>·</span>
                  <button type="button" onClick={() => setAllSections(false)} className="hover:text-on-surface">
                    Collapse all
                  </button>
                </div>

                {/* 1. General Settings Accordion */}
                <AccordionSection
                  icon="settings"
                  title="General Settings"
                  summary={`${activePage.title} · ${activePage.isPublished ? "Published" : "Draft"}`}
                  open={Boolean(openMap.general)}
                  onToggle={() => toggleSection("general")}
                >
                  <div className="grid md:grid-cols-2 gap-4">
                    <label className="space-y-1">
                      <span className="font-label text-label-sm">Page Title *</span>
                      <input
                        value={activePage.title}
                        onChange={(e) => updatePage({ title: e.target.value })}
                        className={fieldClass}
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="font-label text-label-sm">Page Status</span>
                      <select
                        value={activePage.isPublished ? "published" : "draft"}
                        onChange={(e) => updatePage({ isPublished: e.target.value === "published" })}
                        className={fieldClass}
                      >
                        <option value="published">Published (Visible on Website)</option>
                        <option value="draft">Draft (Hidden)</option>
                      </select>
                    </label>
                  </div>
                </AccordionSection>

                {/* 2. Blueprint Structured Sections */}
                {activeMeta.sections.map((sec) => {
                  const summary = buildSectionSummary(sec, activePage.sections || {});
                  const isOpen = Boolean(openMap[sec.id]);

                  if (sec.kind === "array" && sec.arrayKey) {
                    const arrKey = sec.arrayKey;
                    const items = Array.isArray(activePage.sections?.[arrKey])
                      ? (activePage.sections[arrKey] as Record<string, unknown>[])
                      : [];
                    const editingIdx = editingRowMap[arrKey] ?? null;

                    return (
                      <AccordionSection
                        key={sec.id}
                        icon={sec.icon}
                        title={sec.title}
                        subtitle={sec.subtitle}
                        summary={summary}
                        open={isOpen}
                        onToggle={() => toggleSection(sec.id)}
                        action={
                          <button
                            type="button"
                            onClick={() => {
                              const sampleKeys = items[0]
                                ? Object.keys(items[0])
                                : Object.keys(sec.addItemTemplate || { title: "", description: "", active: true });
                              const blank: Record<string, unknown> = sec.addItemTemplate
                                ? { ...sec.addItemTemplate }
                                : Object.fromEntries(
                                    sampleKeys.map((k) => [
                                      k,
                                      k === "active" ? true : isIconKey(k) ? "verified" : "",
                                    ])
                                  );
                              const nextItems = [...items, blank];
                              updateSection(arrKey, nextItems);
                              setOpenMap((prev) => ({ ...prev, [sec.id]: true }));
                              setEditingRowMap((prev) => ({ ...prev, [arrKey]: nextItems.length - 1 }));
                            }}
                            className={btnPrimary}
                          >
                            + Add Item
                          </button>
                        }
                      >
                        <RepeatableItemsTable
                          items={items}
                          icons={icons}
                          onChange={(next) => updateSection(arrKey, next)}
                          onError={setError}
                          editingIndex={editingIdx}
                          setEditingIndex={(idx) =>
                            setEditingRowMap((prev) => ({ ...prev, [arrKey]: idx }))
                          }
                        />
                      </AccordionSection>
                    );
                  }

                  if (sec.kind === "media" && sec.mediaGroups) {
                    return (
                      <AccordionSection
                        key={sec.id}
                        icon={sec.icon}
                        title={sec.title}
                        subtitle={sec.subtitle}
                        summary={summary}
                        open={isOpen}
                        onToggle={() => toggleSection(sec.id)}
                      >
                        <div
                          className={`grid gap-4 ${
                            sec.mediaGroups.length > 1 ? "xl:grid-cols-2" : "grid-cols-1"
                          }`}
                        >
                          {sec.mediaGroups.map((mg) => (
                            <MediaAssetCard
                              key={mg.id}
                              label={mg.label}
                              imageValue={String(activePage.sections?.[mg.imageKey] || "")}
                              onImageChange={(next) => updateSection(mg.imageKey, next)}
                              captionValue={
                                mg.captionKey ? String(activePage.sections?.[mg.captionKey] || "") : undefined
                              }
                              onCaptionChange={
                                mg.captionKey
                                  ? (next) => updateSection(mg.captionKey!, next)
                                  : undefined
                              }
                              altValue={mg.altKey ? String(activePage.sections?.[mg.altKey] || "") : undefined}
                              onAltChange={
                                mg.altKey ? (next) => updateSection(mg.altKey!, next) : undefined
                              }
                              badgeValue={
                                mg.badgeKey ? String(activePage.sections?.[mg.badgeKey] || "") : undefined
                              }
                              onBadgeChange={
                                mg.badgeKey ? (next) => updateSection(mg.badgeKey!, next) : undefined
                              }
                              onError={setError}
                            />
                          ))}
                        </div>
                      </AccordionSection>
                    );
                  }

                  const keys = sec.keys || [];
                  return (
                    <AccordionSection
                      key={sec.id}
                      icon={sec.icon}
                      title={sec.title}
                      subtitle={sec.subtitle}
                      summary={summary}
                      open={isOpen}
                      onToggle={() => toggleSection(sec.id)}
                    >
                      <div className="grid md:grid-cols-2 gap-4">
                        {keys.map((k) => renderFieldInput(k, activePage.sections?.[k] ?? ""))}
                      </div>
                    </AccordionSection>
                  );
                })}

                {/* 3. Custom Fields Accordion */}
                <AccordionSection
                  icon="tune"
                  title={activeMeta.sections.length === 0 ? "Page Content & Fields" : "Custom Fields"}
                  subtitle="Manage additional text, icon, or image fields for this page."
                  summary={`${customEntries.length} Field${customEntries.length === 1 ? "" : "s"}`}
                  open={Boolean(openMap.custom)}
                  onToggle={() => toggleSection("custom")}
                >
                  {customEntries.length > 0 ? (
                    <div className="grid md:grid-cols-2 gap-4">
                      {customEntries.map(([key, value]) => {
                        if (Array.isArray(value)) {
                          const items = value as Record<string, unknown>[];
                          return (
                            <div key={key} className="md:col-span-2 space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="font-label text-label-md">{humanLabel(key)}</span>
                                <button
                                  type="button"
                                  onClick={() => removeSectionKey(key)}
                                  className="font-label text-caption text-danger hover:underline"
                                >
                                  Remove Section
                                </button>
                              </div>
                              <RepeatableItemsTable
                                items={items}
                                icons={icons}
                                onChange={(next) => updateSection(key, next)}
                                onError={setError}
                                editingIndex={editingRowMap[key] ?? null}
                                setEditingIndex={(idx) =>
                                  setEditingRowMap((prev) => ({ ...prev, [key]: idx }))
                                }
                              />
                            </div>
                          );
                        }
                        return (
                          <div key={key} className={`space-y-1 ${isImageKey(key) ? "md:col-span-2" : ""}`}>
                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() => removeSectionKey(key)}
                                className="font-label text-caption text-danger hover:underline"
                              >
                                Remove
                              </button>
                            </div>
                            {renderFieldInput(key, value)}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="font-body text-body-sm text-on-surface-muted">
                      No custom fields added yet. Use the form below to append a custom text, image, or icon field.
                    </p>
                  )}

                  <div className="pt-3 border-t border-border-subtle flex flex-wrap items-end gap-2">
                    <label className="space-y-1 flex-1 min-w-[200px]">
                      <span className="font-label text-caption text-on-surface-muted">New Field Key</span>
                      <input
                        value={newFieldKey}
                        onChange={(e) => setNewFieldKey(e.target.value)}
                        placeholder="e.g., promoBannerImage or highlightIcon"
                        className={fieldClass}
                      />
                    </label>
                    <label className="space-y-1 w-36">
                      <span className="font-label text-caption text-on-surface-muted">Field Type</span>
                      <select
                        value={newFieldKind}
                        onChange={(e) => setNewFieldKind(e.target.value as "text" | "image" | "icon")}
                        className={fieldClass}
                      >
                        <option value="text">Text</option>
                        <option value="image">Image</option>
                        <option value="icon">Icon</option>
                      </select>
                    </label>
                    <button type="button" onClick={addCustomField} className={btnSecondary}>
                      + Add Field
                    </button>
                  </div>
                </AccordionSection>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* TAB 2: BRANDING, LOGOS & CONTACT */}
        {!loading && tab === "branding" && branding ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-headline text-headline-md">Branding, Logos &amp; Contact</h2>
                <p className="font-body text-body-sm text-on-surface-muted mt-0.5">
                  Manage global brand identity, logos, color palette, typography, and public contact channels.
                </p>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={() => void saveBranding()}
                className={btnPrimary}
              >
                <span className="material-symbols-outlined text-[18px]">save</span>
                {busy ? "Saving…" : "Save Branding"}
              </button>
            </div>

            <AccordionSection
              icon="badge"
              title="Brand Identity & Legal Details"
              summary={`${branding.config.wordmark} · ${branding.config.companyName}`}
              open={brandOpen.identity}
              onToggle={() => setBrandOpen((p) => ({ ...p, identity: !p.identity }))}
            >
              <div className="grid md:grid-cols-2 gap-4">
                <label className="space-y-1">
                  <span className="font-label text-label-sm">Brand Wordmark</span>
                  <input
                    value={branding.config.wordmark}
                    onChange={(e) => updateBrandingConfig("wordmark", e.target.value)}
                    className={fieldClass}
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-label text-label-sm">Brand Tagline</span>
                  <input
                    value={branding.config.tagline}
                    onChange={(e) => updateBrandingConfig("tagline", e.target.value)}
                    className={fieldClass}
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-label text-label-sm">Company Legal Name</span>
                  <input
                    value={branding.config.companyName}
                    onChange={(e) => updateBrandingConfig("companyName", e.target.value)}
                    className={fieldClass}
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-label text-label-sm">Company GSTIN</span>
                  <input
                    value={branding.config.gstin}
                    onChange={(e) => updateBrandingConfig("gstin", e.target.value)}
                    className={fieldClass}
                  />
                </label>
                <div className="md:col-span-2">
                  <IconFieldCompact
                    label="Brand Mark Icon (fallback when no header logo image is uploaded)"
                    value={branding.config.brandIcon}
                    icons={icons}
                    onChange={(next) => updateBrandingConfig("brandIcon", next)}
                  />
                </div>
              </div>
            </AccordionSection>

            <AccordionSection
              icon="photo_library"
              title="Logos, OG Image & Fallback Media Assets"
              subtitle="Upload light/dark logos, favicon, default Open Graph social share image, and fallback listing image."
              summary="5 Visual Assets"
              open={brandOpen.logos}
              onToggle={() => setBrandOpen((p) => ({ ...p, logos: !p.logos }))}
            >
              <div className="grid md:grid-cols-2 gap-4">
                <MediaAssetCard
                  label="Header Logo (Light Background)"
                  imageValue={branding.logoLightPath}
                  onImageChange={(next) => updateBranding({ logoLightPath: next })}
                  onError={setError}
                />
                <MediaAssetCard
                  label="Footer Logo (Dark Background)"
                  imageValue={branding.logoDarkPath}
                  onImageChange={(next) => updateBranding({ logoDarkPath: next })}
                  darkBackdrop
                  onError={setError}
                />
                <MediaAssetCard
                  label="Site Favicon"
                  imageValue={branding.faviconPath}
                  onImageChange={(next) => updateBranding({ faviconPath: next })}
                  onError={setError}
                />
                <MediaAssetCard
                  label="Default Fallback Listing Image"
                  imageValue={branding.config.defaultListingImage}
                  onImageChange={(next) => updateBrandingConfig("defaultListingImage", next)}
                  onError={setError}
                />
                <div className="md:col-span-2">
                  <MediaAssetCard
                    label="Default OG / Social Share Image (Recommended 1200×630)"
                    imageValue={branding.ogImagePath || branding.config.ogImagePath || ""}
                    onImageChange={(next) =>
                      setBranding((prev) =>
                        prev
                          ? {
                              ...prev,
                              ogImagePath: next,
                              config: { ...prev.config, ogImagePath: next },
                            }
                          : prev
                      )
                    }
                    onError={setError}
                  />
                </div>
              </div>
            </AccordionSection>

            <AccordionSection
              icon="palette"
              title="Theme Colors & Typography"
              subtitle="Customize all 14 brand, surface, text, border, and semantic status colors applied live across the website and portals."
              summary={`${branding.primaryColor} · ${branding.secondaryColor} · ${branding.fontHeading}`}
              open={brandOpen.theme}
              onToggle={() => setBrandOpen((p) => ({ ...p, theme: !p.theme }))}
              action={
                <div className="hidden sm:flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => applyPresetPalette(ORANGE_NAVY_PALETTE)}
                    className="h-8 px-2.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-caption text-on-surface inline-flex items-center gap-1.5"
                    title="Apply Orange & Navy palette"
                  >
                    <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: ORANGE_NAVY_PALETTE.primary }} />
                    Orange &amp; Navy
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPresetPalette(CLASSIC_YELLOW_PALETTE)}
                    className="h-8 px-2.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-caption text-on-surface inline-flex items-center gap-1.5"
                    title="Reset to Classic Yellow palette"
                  >
                    <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: CLASSIC_YELLOW_PALETTE.primary }} />
                    Classic Yellow
                  </button>
                </div>
              }
            >
              {(() => {
                const palette = extractBrandPalette(branding);
                const previewVars = brandingToCssVars(branding);
                const onPrimary = previewVars["--brand-on-primary"] || "#111317";
                return (
                  <div className="space-y-5">
                    {/* Live Palette Preview Strip */}
                    <div
                      className="rounded-lg border p-4 flex flex-wrap items-center justify-between gap-3"
                      style={{
                        backgroundColor: palette.appBackground,
                        borderColor: palette.borderColor,
                        color: palette.primaryText,
                      }}
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className="px-3.5 py-1.5 rounded-md font-button text-button-md"
                          style={{
                            backgroundColor: palette.primary,
                            color: onPrimary,
                          }}
                        >
                          Primary CTA
                        </span>
                        <span
                          className="px-3.5 py-1.5 rounded-md font-button text-button-md"
                          style={{
                            backgroundColor: palette.primaryHover,
                            color: onPrimary,
                          }}
                        >
                          Hover
                        </span>
                        <span
                          className="px-3.5 py-1.5 rounded-md font-label text-label-sm"
                          style={{
                            backgroundColor: palette.secondary,
                            color: "#FFFFFF",
                          }}
                        >
                          Sidebar / Dark
                        </span>
                        <span
                          className="px-3 py-1.5 rounded-md font-label text-label-sm border"
                          style={{
                            backgroundColor: palette.lightAccentBg,
                            borderColor: palette.borderColor,
                            color: palette.primaryText,
                          }}
                        >
                          Soft Accent
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {[
                          ["Success", palette.success],
                          ["Warning", palette.warning],
                          ["Error", palette.error],
                          ["Info", palette.info],
                        ].map(([lbl, hex]) => (
                          <span
                            key={lbl}
                            className="px-2.5 py-1 rounded-full text-caption font-label text-white"
                            style={{ backgroundColor: hex }}
                          >
                            {lbl}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* 14-Token Swatch List */}
                    <div className="rounded-lg border border-border overflow-hidden divide-y divide-border-subtle">
                      {BRAND_COLOR_FIELDS.map((item) => {
                        const hex = palette[item.key];
                        const isCopied = copiedColorKey === item.key;
                        return (
                          <div
                            key={item.key}
                            className="px-4 py-2.5 bg-surface hover:bg-surface-subtle/50 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 transition-colors"
                          >
                            <div className="flex items-center gap-3.5 min-w-0">
                              <label className="relative w-10 h-10 rounded-lg border border-border shadow-xs cursor-pointer overflow-hidden shrink-0">
                                <span
                                  className="block w-full h-full"
                                  style={{ backgroundColor: hex }}
                                />
                                <input
                                  type="color"
                                  value={hex}
                                  onChange={(e) => applyPaletteColor(item.key, e.target.value)}
                                  aria-label={`Pick ${item.label} color`}
                                  className="sr-only"
                                />
                              </label>
                              <div className="min-w-0">
                                <p className="font-label text-label-md text-on-surface">{item.label}</p>
                                <p className="font-body text-caption text-on-surface-muted truncate">
                                  {item.description}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0 ml-auto">
                              <input
                                value={hex}
                                onChange={(e) => applyPaletteColor(item.key, e.target.value)}
                                maxLength={7}
                                spellCheck={false}
                                aria-label={`${item.label} hex value`}
                                className={`${fieldClass} !w-28 !h-9 font-mono text-body-sm uppercase text-center`}
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  void navigator.clipboard?.writeText(hex);
                                  setCopiedColorKey(item.key);
                                  setTimeout(() => setCopiedColorKey(""), 1500);
                                }}
                                title={isCopied ? "Copied!" : `Copy ${hex}`}
                                className="w-9 h-9 rounded-md border border-border bg-surface hover:bg-surface-subtle inline-flex items-center justify-center text-on-surface-muted hover:text-on-surface transition-colors"
                              >
                                <span className="material-symbols-outlined text-[17px]">
                                  {isCopied ? "check" : "content_copy"}
                                </span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Typography */}
                    <div className="grid md:grid-cols-2 gap-4 pt-2 border-t border-border-subtle">
                      <label className="space-y-1">
                        <span className="font-label text-label-sm">Heading Font</span>
                        <select
                          value={branding.fontHeading}
                          onChange={(e) => updateBranding({ fontHeading: e.target.value })}
                          className={fieldClass}
                        >
                          {headingFonts.map((opt) => (
                            <option key={opt.id} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="space-y-1">
                        <span className="font-label text-label-sm">Body Font</span>
                        <select
                          value={branding.fontBody}
                          onChange={(e) => updateBranding({ fontBody: e.target.value })}
                          className={fieldClass}
                        >
                          {bodyFonts.map((opt) => (
                            <option key={opt.id} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                  </div>
                );
              })()}
            </AccordionSection>

            <AccordionSection
              icon="contact_mail"
              title="Contact Details & Social Links"
              summary={`${branding.phone || "No phone"} · ${branding.email || "No email"}`}
              open={brandOpen.contact}
              onToggle={() => setBrandOpen((p) => ({ ...p, contact: !p.contact }))}
            >
              <div className="grid md:grid-cols-3 gap-4">
                <label className="space-y-1">
                  <span className="font-label text-label-sm">Phone / Campaign Desk</span>
                  <input
                    value={branding.phone}
                    onChange={(e) => updateBranding({ phone: e.target.value })}
                    className={fieldClass}
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-label text-label-sm">Support Email</span>
                  <input
                    type="email"
                    value={branding.email}
                    onChange={(e) => updateBranding({ email: e.target.value })}
                    className={fieldClass}
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-label text-label-sm">Enterprise Sales Email</span>
                  <input
                    type="email"
                    value={branding.config.salesEmail}
                    onChange={(e) => updateBrandingConfig("salesEmail", e.target.value)}
                    className={fieldClass}
                  />
                </label>
                <label className="md:col-span-3 space-y-1">
                  <span className="font-label text-label-sm">Registered Office Address</span>
                  <textarea
                    rows={2}
                    value={branding.address}
                    onChange={(e) => updateBranding({ address: e.target.value })}
                    className="w-full rounded border border-border bg-surface px-3 py-2 font-body text-body-sm"
                  />
                </label>
              </div>

              <div className="pt-3 border-t border-border-subtle">
                <p className="font-label text-label-sm text-on-surface-muted mb-3">Social Media Profiles</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {(["linkedin", "instagram", "x", "youtube", "whatsapp"] as const).map((network) => (
                    <label key={network} className="space-y-1">
                      <span className="font-label text-caption uppercase text-on-surface-muted">{network}</span>
                      <input
                        value={branding.socialLinks[network] || ""}
                        onChange={(e) => updateSocial(network, e.target.value)}
                        placeholder={`https://${network}.com/...`}
                        className={fieldClass}
                      />
                    </label>
                  ))}
                </div>
              </div>
            </AccordionSection>
          </div>
        ) : null}

        {/* TAB 3: SEO & SCRIPTS */}
        {!loading && tab === "seo" ? (
          <div className="grid lg:grid-cols-[276px_minmax(0,1fr)] gap-6 items-start">
            {renderPagesSidebar()}

            {activePage && activeMeta ? (
              <div className="space-y-4 min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="font-headline text-headline-md">SEO &amp; Scripts — {activePage.title}</h2>
                    <p className="font-body text-body-sm text-on-surface-muted mt-0.5">
                      Control search snippet appearance, Open Graph image, robots directive, and custom footer scripts.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={activeMeta.previewHref}
                      target="_blank"
                      rel="noreferrer"
                      className={btnSecondary}
                    >
                      <span className="material-symbols-outlined text-[17px]">open_in_new</span>
                      Preview
                    </a>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void saveActivePage()}
                      className={btnPrimary}
                    >
                      <span className="material-symbols-outlined text-[18px]">cloud_upload</span>
                      {busy ? "Saving…" : "Save SEO"}
                    </button>
                  </div>
                </div>

                {/* Live Search Snippet Preview */}
                <div className={`${cardClass} p-4 bg-surface-subtle/40 space-y-1`}>
                  <p className="font-label text-caption uppercase tracking-wider text-on-surface-muted">
                    Search Engine Preview
                  </p>
                  <p className="font-body text-caption text-on-surface-muted">
                    https://adpinz.com{activeMeta.previewHref === "/" ? "" : activeMeta.previewHref}
                  </p>
                  <p className="font-title text-title-md text-on-surface">
                    {activePage.metaTitle || activePage.title}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-muted line-clamp-2">
                    {activePage.metaDescription || "Add a concise meta description to improve click-through rates."}
                  </p>
                </div>

                <AccordionSection
                  icon="travel_explore"
                  title="SEO Metadata"
                  summary={`${activePage.metaTitle.length} chars title · ${String(activePage.sections.robots || "index, follow")}`}
                  open={seoOpen.meta}
                  onToggle={() => setSeoOpen((p) => ({ ...p, meta: !p.meta }))}
                >
                  <div className="grid md:grid-cols-2 gap-4">
                    <label className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-label text-label-sm">Meta Title</span>
                        <span className="font-body text-caption text-on-surface-muted tabular-nums">
                          {activePage.metaTitle.length} / 60
                        </span>
                      </div>
                      <input
                        value={activePage.metaTitle}
                        onChange={(e) => updatePage({ metaTitle: e.target.value })}
                        className={fieldClass}
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="font-label text-label-sm">Robots Directive</span>
                      <select
                        value={String(activePage.sections.robots || "index, follow")}
                        onChange={(e) => updateSection("robots", e.target.value)}
                        className={fieldClass}
                      >
                        {robotsOptions.map((opt) => (
                          <option key={opt.id} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="md:col-span-2 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-label text-label-sm">Meta Description</span>
                        <span className="font-body text-caption text-on-surface-muted tabular-nums">
                          {activePage.metaDescription.length} / 160
                        </span>
                      </div>
                      <textarea
                        rows={2}
                        value={activePage.metaDescription}
                        onChange={(e) => updatePage({ metaDescription: e.target.value })}
                        className="w-full rounded border border-border bg-surface px-3 py-2 font-body text-body-sm"
                      />
                    </label>
                  </div>
                </AccordionSection>

                <AccordionSection
                  icon="share"
                  title="Open Graph / Social Share Media"
                  summary={activePage.ogImagePath ? "Image configured" : "No image"}
                  open={seoOpen.og}
                  onToggle={() => setSeoOpen((p) => ({ ...p, og: !p.og }))}
                >
                  <MediaAssetCard
                    label="Social Share Image (Recommended 1200×630)"
                    imageValue={activePage.ogImagePath}
                    onImageChange={(next) => updatePage({ ogImagePath: next })}
                    onError={setError}
                  />
                </AccordionSection>

                <AccordionSection
                  icon="code"
                  title="Custom Footer Scripts"
                  summary={activePage.footerScripts.trim() ? "Custom script configured" : "Empty"}
                  open={seoOpen.scripts}
                  onToggle={() => setSeoOpen((p) => ({ ...p, scripts: !p.scripts }))}
                >
                  <label className="block space-y-1">
                    <span className="font-label text-label-sm">Analytics / Tracking Embeds</span>
                    <textarea
                      rows={5}
                      value={activePage.footerScripts}
                      onChange={(e) => updatePage({ footerScripts: e.target.value })}
                      placeholder="<!-- Paste custom analytics or verification scripts here -->"
                      className="w-full rounded border border-border bg-surface px-3 py-2 font-mono text-body-sm"
                    />
                  </label>
                </AccordionSection>
              </div>
            ) : null}
          </div>
        ) : null}

        <AddPageModal
          open={addPageOpen}
          title={newPageTitle}
          slug={newPageSlug}
          busy={busy}
          onTitleChange={setNewPageTitle}
          onSlugChange={setNewPageSlug}
          onClose={() => setAddPageOpen(false)}
          onSubmit={() => void createCustomPage()}
        />
      </AdminChrome>
    </ScreenPage>
  );
}
