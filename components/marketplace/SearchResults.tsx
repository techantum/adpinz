"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { inr } from "@/lib/format";

type FilterOption = { id: string; value: string; label: string; count: number; disabled: boolean };
type SearchFilter = {
  id: string;
  key: string;
  name: string;
  group: string;
  subcategoryId: string | null;
  subcategoryName: string;
  control: string;
  unit: string;
  expanded: boolean;
  multiple: boolean;
  searchable: boolean;
  options: FilterOption[];
  min: number | null;
  max: number | null;
  rangeGroups: { id: string; label: string; min: number | null; max: number | null }[];
};
type SearchListing = {
  id: string;
  slug: string;
  title: string;
  city: string;
  area: string;
  price: number;
  priceUnit: string;
  dimensions: string;
  illumination: string;
  category: string;
  categoryName: string;
  genre: string;
  subcategoryName: string;
  image: string;
  available: boolean;
  cardSpecs: { label: string; value: string }[];
};
type SearchPayload = {
  suggested: { category: string; subcategory: string };
  categories: { id: string; slug: string; name: string; count: number }[];
  subcategories: { id: string; slug: string; name: string; categorySlug: string; count: number }[];
  locations: { cities: { value: string; label: string; count: number }[]; areas: { value: string; label: string; count: number }[] };
  price: { min: number; max: number; unit: string };
  filters: SearchFilter[];
  sortOptions: { id: string; label: string }[];
  listings: SearchListing[];
  total: number;
  page: number;
  pageCount: number;
};

type Draft = {
  q: string;
  category: string[];
  subcategory: string[];
  city: string[];
  area: string[];
  minPrice: string;
  maxPrice: string;
  available: boolean;
  availableFrom: string;
  availableTo: string;
  panel: string[];
  size: string[];
  material: string[];
  inclusion: string[];
  specs: Record<string, string[]>;
  ranges: Record<string, { min: string; max: string }>;
  sort: string;
  page: number;
};

function csv(value: string | null) {
  return (value || "").split(",").map((item) => item.trim()).filter(Boolean);
}

function listingHref(slug: string) {
  if (typeof window !== "undefined" && window.location.hostname !== "localhost" && !window.location.hostname.startsWith("www.") && !window.location.hostname.startsWith("app.") && !window.location.hostname.startsWith("admin.") && !window.location.hostname.startsWith("provider.")) {
    return `/listings/${slug}`;
  }
  return `/services/${slug}`;
}

function draftFromParams(params: URLSearchParams): Draft {
  const specs: Record<string, string[]> = {};
  const ranges: Record<string, { min: string; max: string }> = {};
  params.forEach((value, key) => {
    if (key.startsWith("spec_")) specs[key.slice(5)] = csv(value);
    if (key.startsWith("min_")) ranges[key.slice(4)] = { ...(ranges[key.slice(4)] || { min: "", max: "" }), min: value };
    if (key.startsWith("max_")) ranges[key.slice(4)] = { ...(ranges[key.slice(4)] || { min: "", max: "" }), max: value };
  });
  return {
    q: params.get("q") || "",
    category: csv(params.get("category")),
    subcategory: csv(params.get("subcategory")),
    city: csv(params.get("city")).filter((item) => item !== "all"),
    area: csv(params.get("area")),
    minPrice: params.get("minPrice") || "",
    maxPrice: params.get("maxPrice") || "",
    available: params.get("available") === "1",
    availableFrom: params.get("availableFrom") || "",
    availableTo: params.get("availableTo") || "",
    panel: csv(params.get("panel")),
    size: csv(params.get("size")),
    material: csv(params.get("material")),
    inclusion: csv(params.get("inclusion")),
    specs,
    ranges,
    sort: params.get("sort") || "relevant",
    page: Math.max(1, Number(params.get("page") || 1) || 1),
  };
}

function paramsFromDraft(draft: Draft) {
  const params = new URLSearchParams();
  if (draft.q) params.set("q", draft.q);
  if (draft.category.length) params.set("category", draft.category.join(","));
  if (draft.subcategory.length) params.set("subcategory", draft.subcategory.join(","));
  if (draft.city.length) params.set("city", draft.city.join(","));
  if (draft.area.length) params.set("area", draft.area.join(","));
  if (draft.minPrice) params.set("minPrice", draft.minPrice);
  if (draft.maxPrice) params.set("maxPrice", draft.maxPrice);
  if (draft.available) params.set("available", "1");
  if (draft.availableFrom) params.set("availableFrom", draft.availableFrom);
  if (draft.availableTo) params.set("availableTo", draft.availableTo);
  if (draft.panel.length) params.set("panel", draft.panel.join(","));
  if (draft.size.length) params.set("size", draft.size.join(","));
  if (draft.material.length) params.set("material", draft.material.join(","));
  if (draft.inclusion.length) params.set("inclusion", draft.inclusion.join(","));
  for (const [key, values] of Object.entries(draft.specs)) if (values.length) params.set(`spec_${key}`, values.join(","));
  for (const [key, range] of Object.entries(draft.ranges)) {
    if (range.min) params.set(`min_${key}`, range.min);
    if (range.max) params.set(`max_${key}`, range.max);
  }
  if (draft.sort && draft.sort !== "relevant") params.set("sort", draft.sort);
  if (draft.page > 1) params.set("page", String(draft.page));
  return params;
}

function toggleValue(list: string[], value: string, multiple = true) {
  if (!multiple) return list.includes(value) ? [] : [value];
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function FilterGroup({
  title,
  expanded,
  onToggle,
  children,
}: {
  title: string;
  expanded: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-border-subtle pb-3">
      <button type="button" className="flex w-full items-center justify-between py-1 font-label text-label-md text-on-surface" onClick={onToggle}>
        <span>{title}</span>
        <span className="material-symbols-outlined text-[18px] text-on-surface-muted">{expanded ? "expand_less" : "expand_more"}</span>
      </button>
      {expanded ? <div className="mt-2 space-y-2">{children}</div> : null}
    </div>
  );
}

export function SearchResults() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [payload, setPayload] = useState<SearchPayload | null>(null);
  const [draft, setDraft] = useState<Draft>(() => draftFromParams(new URLSearchParams(searchParams.toString())));
  const [applied, setApplied] = useState<Draft>(() => draftFromParams(new URLSearchParams(searchParams.toString())));
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [more, setMore] = useState<Record<string, boolean>>({});
  const [optionQuery, setOptionQuery] = useState<Record<string, string>>({});
  const [view, setView] = useState<"grid" | "list">("grid");
  const [drawer, setDrawer] = useState(false);
  const [loading, setLoading] = useState(true);
  const requestId = useRef(0);
  const suggestedOnce = useRef(false);

  useLayoutEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;
    let mount = document.getElementById("adpinz-dynamic-search");
    if (!mount) {
      mount = document.createElement("div");
      mount.id = "adpinz-dynamic-search";
      main.appendChild(mount);
    }
    Array.from(main.children).forEach((child) => {
      if (child.id !== "adpinz-dynamic-search") (child as HTMLElement).hidden = true;
    });
    setHost(mount);
  }, []);

  useEffect(() => {
    const next = draftFromParams(new URLSearchParams(searchParams.toString()));
    setDraft(next);
    setApplied(next);
  }, [searchParams]);

  useEffect(() => {
    const params = paramsFromDraft(applied);
    const id = ++requestId.current;
    setLoading(true);
    void fetch(`/api/search?${params.toString()}`)
      .then((response) => response.json())
      .then((data: SearchPayload) => {
        if (id !== requestId.current) return;
        setPayload(data);
        setLoading(false);
        if (!suggestedOnce.current && data.suggested?.subcategory && !applied.subcategory.length && !applied.category.length) {
          suggestedOnce.current = true;
          const next = {
            ...applied,
            category: data.suggested.category ? [data.suggested.category] : applied.category,
            subcategory: [data.suggested.subcategory],
          };
          const nextParams = paramsFromDraft(next);
          router.replace(`${pathname}?${nextParams.toString()}`);
        }
      })
      .catch(() => {
        if (id === requestId.current) setLoading(false);
      });
  }, [applied, pathname, router]);

  const chips = useMemo(() => {
    const items: { key: string; label: string; clear: () => void }[] = [];
    const drop = (patch: Partial<Draft>) => commit({ ...applied, ...patch, page: 1 });
    applied.category.forEach((value) => items.push({ key: `category-${value}`, label: payload?.categories.find((item) => item.slug === value)?.name || value, clear: () => drop({ category: applied.category.filter((item) => item !== value), subcategory: [], panel: [], size: [], material: [], inclusion: [], specs: {}, ranges: {} }) }));
    applied.subcategory.forEach((value) => items.push({ key: `sub-${value}`, label: payload?.subcategories.find((item) => item.slug === value)?.name || value, clear: () => drop({ subcategory: applied.subcategory.filter((item) => item !== value), panel: [], size: [], material: [], inclusion: [], specs: {}, ranges: {} }) }));
    applied.city.forEach((value) => items.push({ key: `city-${value}`, label: value, clear: () => drop({ city: applied.city.filter((item) => item !== value) }) }));
    applied.area.forEach((value) => items.push({ key: `area-${value}`, label: value, clear: () => drop({ area: applied.area.filter((item) => item !== value) }) }));
    if (applied.minPrice || applied.maxPrice) items.push({ key: "price", label: `${applied.minPrice ? inr(applied.minPrice) : "Min"}–${applied.maxPrice ? inr(applied.maxPrice) : "Max"}`, clear: () => drop({ minPrice: "", maxPrice: "" }) });
    if (applied.available) items.push({ key: "available", label: "Available", clear: () => drop({ available: false }) });
    if (applied.availableFrom || applied.availableTo) items.push({ key: "dates", label: `${applied.availableFrom || "Start"} – ${applied.availableTo || "End"}`, clear: () => drop({ availableFrom: "", availableTo: "" }) });
    applied.panel.forEach((value) => items.push({ key: `panel-${value}`, label: payload?.filters.find((filter) => filter.key === "panel")?.options.find((option) => option.value === value)?.label || value, clear: () => drop({ panel: applied.panel.filter((item) => item !== value) }) }));
    applied.size.forEach((value) => items.push({ key: `size-${value}`, label: payload?.filters.find((filter) => filter.key === "size")?.options.find((option) => option.value === value)?.label || value, clear: () => drop({ size: applied.size.filter((item) => item !== value) }) }));
    applied.material.forEach((value) => items.push({ key: `material-${value}`, label: payload?.filters.find((filter) => filter.key === "material")?.options.find((option) => option.value === value)?.label || value, clear: () => drop({ material: applied.material.filter((item) => item !== value) }) }));
    applied.inclusion.forEach((value) => items.push({ key: `inc-${value}`, label: payload?.filters.find((filter) => filter.key === "inclusion")?.options.find((option) => option.value === value)?.label || value, clear: () => drop({ inclusion: applied.inclusion.filter((item) => item !== value) }) }));
    Object.entries(applied.specs).forEach(([key, values]) => {
      const filter = payload?.filters.find((item) => item.key === key || item.id === key);
      values.forEach((value) => items.push({ key: `${key}-${value}`, label: filter?.options.find((option) => option.value === value)?.label || value, clear: () => drop({ specs: { ...applied.specs, [key]: values.filter((item) => item !== value) } }) }));
    });
    return items;
  }, [applied, payload]);

  function commit(next: Draft) {
    const params = paramsFromDraft(next);
    router.push(`${pathname}?${params.toString()}`);
  }

  function applyDraft() {
    commit({ ...draft, page: 1 });
    setDrawer(false);
  }

  function resetDraft() {
    const next = { ...draftFromParams(new URLSearchParams()), q: applied.q, sort: applied.sort };
    setDraft(next);
    commit(next);
  }

  function clearAll() {
    const next = { ...draftFromParams(new URLSearchParams()), q: applied.q };
    setDraft(next);
    commit(next);
  }

  function updateCategory(slug: string) {
    const category = toggleValue(draft.category, slug);
    const allowed = new Set((payload?.subcategories || []).filter((item) => !category.length || category.includes(item.categorySlug)).map((item) => item.slug));
    const subcategory = draft.subcategory.filter((item) => allowed.has(item));
    const next = { ...draft, category, subcategory, panel: [], size: [], material: [], inclusion: [], specs: {}, ranges: {}, page: 1 };
    setDraft(next);
    commit(next);
  }

  function updateSubcategory(slug: string) {
    const subcategory = toggleValue(draft.subcategory, slug);
    const next = { ...draft, subcategory, panel: [], size: [], material: [], inclusion: [], specs: {}, ranges: {}, page: 1 };
    setDraft(next);
    commit(next);
  }

  const groupedFilters = useMemo(() => {
    const groups: { name: string; filters: SearchFilter[] }[] = [];
    for (const filter of payload?.filters || []) {
      const current = groups.find((item) => item.name === filter.group);
      if (current) current.filters.push(filter);
      else groups.push({ name: filter.group, filters: [filter] });
    }
    return groups;
  }, [payload]);

  function renderOptions(filterKey: string, options: FilterOption[], selected: string[], onChange: (value: string) => void, searchable: boolean) {
    const query = (optionQuery[filterKey] || "").toLowerCase();
    const visible = options.filter((option) => !query || option.label.toLowerCase().includes(query));
    const shown = more[filterKey] ? visible : visible.slice(0, 6);
    return (
      <>
        {searchable ? (
          <input
            value={optionQuery[filterKey] || ""}
            onChange={(event) => setOptionQuery((current) => ({ ...current, [filterKey]: event.target.value }))}
            placeholder="Search options"
            className="h-9 w-full rounded-lg border border-border bg-surface-subtle px-3 font-body text-body-sm"
          />
        ) : null}
        <div className="max-h-48 space-y-1.5 overflow-auto">
          {shown.map((option) => (
            <label key={option.id} className={`flex items-center gap-2 font-body text-body-sm ${option.disabled ? "text-on-surface-muted" : "text-on-surface"}`}>
              <input
                type="checkbox"
                disabled={option.disabled && !selected.includes(option.value)}
                checked={selected.includes(option.value)}
                onChange={() => onChange(option.value)}
                className="rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"
              />
              <span className="flex-1">{option.label}</span>
              <span className="tabular-nums text-on-surface-muted">({option.count})</span>
            </label>
          ))}
        </div>
        {visible.length > 6 ? (
          <button type="button" className="font-label text-label-sm text-info" onClick={() => setMore((current) => ({ ...current, [filterKey]: !current[filterKey] }))}>
            {more[filterKey] ? "Show Less" : "Show More"}
          </button>
        ) : null}
      </>
    );
  }

  const panel = (
    <aside className="space-y-4 rounded-xl border border-border bg-surface p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="font-title text-title-md text-on-surface">Filters</h2>
        <button type="button" className="font-label text-label-sm text-info" onClick={clearAll}>Clear All</button>
      </div>
      <FilterGroup title="Main Category" expanded={open.category !== false} onToggle={() => setOpen((current) => ({ ...current, category: current.category === false }))}>
        {(payload?.categories || []).map((item) => (
          <label key={item.id} className="flex items-center gap-2 font-body text-body-sm">
            <input type="checkbox" disabled={item.count === 0 && !draft.category.includes(item.slug)} checked={draft.category.includes(item.slug)} onChange={() => updateCategory(item.slug)} className="rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow" />
            <span className="flex-1">{item.name}</span>
            <span className="tabular-nums text-on-surface-muted">({item.count})</span>
          </label>
        ))}
      </FilterGroup>
      <FilterGroup title="Subcategory" expanded={open.subcategory !== false} onToggle={() => setOpen((current) => ({ ...current, subcategory: current.subcategory === false }))}>
        {(payload?.subcategories || []).map((item) => (
          <label key={item.id} className="flex items-center gap-2 font-body text-body-sm">
            <input type="checkbox" disabled={item.count === 0 && !draft.subcategory.includes(item.slug)} checked={draft.subcategory.includes(item.slug)} onChange={() => updateSubcategory(item.slug)} className="rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow" />
            <span className="flex-1">{item.name}</span>
            <span className="tabular-nums text-on-surface-muted">({item.count})</span>
          </label>
        ))}
      </FilterGroup>
      <FilterGroup title="Location" expanded={open.location !== false} onToggle={() => setOpen((current) => ({ ...current, location: current.location === false }))}>
        {renderOptions("city", (payload?.locations.cities || []).map((item) => ({ id: item.value, value: item.value, label: item.label, count: item.count, disabled: item.count === 0 })), draft.city, (value) => setDraft((current) => ({ ...current, city: toggleValue(current.city, value) })), (payload?.locations.cities.length || 0) > 8)}
        {(payload?.locations.areas || []).length ? (
          <div className="pt-2">
            <p className="mb-1 font-label text-label-sm text-on-surface-muted">Area</p>
            {renderOptions("area", (payload?.locations.areas || []).map((item) => ({ id: item.value, value: item.value, label: item.label, count: item.count, disabled: item.count === 0 })), draft.area, (value) => setDraft((current) => ({ ...current, area: toggleValue(current.area, value) })), true)}
          </div>
        ) : null}
      </FilterGroup>
      <FilterGroup title={`Price Range (${payload?.price.unit || "Per Month"})`} expanded={open.price !== false} onToggle={() => setOpen((current) => ({ ...current, price: current.price === false }))}>
        <input type="range" min={payload?.price.min || 0} max={payload?.price.max || 0} value={draft.maxPrice || payload?.price.max || 0} onChange={(event) => setDraft((current) => ({ ...current, maxPrice: event.target.value, minPrice: current.minPrice || String(payload?.price.min || 0) }))} className="w-full accent-adpinz-yellow" />
        <div className="grid grid-cols-2 gap-2">
          <input value={draft.minPrice} onChange={(event) => setDraft((current) => ({ ...current, minPrice: event.target.value }))} placeholder={String(payload?.price.min || "Min")} className="h-9 rounded-lg border border-border px-2 font-body text-body-sm" />
          <input value={draft.maxPrice} onChange={(event) => setDraft((current) => ({ ...current, maxPrice: event.target.value }))} placeholder={String(payload?.price.max || "Max")} className="h-9 rounded-lg border border-border px-2 font-body text-body-sm" />
        </div>
      </FilterGroup>
      <FilterGroup title="Availability" expanded={open.availability !== false} onToggle={() => setOpen((current) => ({ ...current, availability: current.availability === false }))}>
        <label className="flex items-center gap-2 font-body text-body-sm">
          <input type="checkbox" checked={draft.available} onChange={(event) => setDraft((current) => ({ ...current, available: event.target.checked }))} className="rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow" />
          Available immediately
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input type="date" value={draft.availableFrom} onChange={(event) => setDraft((current) => ({ ...current, availableFrom: event.target.value }))} className="h-9 rounded-lg border border-border px-2 font-body text-body-sm" />
          <input type="date" value={draft.availableTo} onChange={(event) => setDraft((current) => ({ ...current, availableTo: event.target.value }))} className="h-9 rounded-lg border border-border px-2 font-body text-body-sm" />
        </div>
      </FilterGroup>
      {groupedFilters.map((group) => (
        <div key={group.name} className="space-y-3">
          {groupedFilters.length > 1 || group.name !== "Advertising Options" ? <p className="font-label text-label-md text-on-surface">{group.name}</p> : null}
          {group.filters.map((filter) => (
            <FilterGroup key={filter.id} title={filter.unit && !filter.name.toLowerCase().includes(filter.unit.toLowerCase()) ? `${filter.name} (${filter.unit})` : filter.name} expanded={open[filter.id] ?? filter.expanded} onToggle={() => setOpen((current) => ({ ...current, [filter.id]: !(current[filter.id] ?? filter.expanded) }))}>
              {filter.control === "text" || filter.control === "date" || filter.control === "daterange" ? (
                filter.control === "text" ? (
                  <input
                    value={(draft.specs[filter.key] || [])[0] || ""}
                    onChange={(event) => setDraft((current) => ({ ...current, specs: { ...current.specs, [filter.key]: event.target.value ? [event.target.value] : [] } }))}
                    placeholder={`Search ${filter.name}`}
                    className="h-9 w-full rounded-lg border border-border px-3 font-body text-body-sm"
                  />
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <input type="date" value={draft.ranges[filter.key]?.min || ""} onChange={(event) => setDraft((current) => ({ ...current, ranges: { ...current.ranges, [filter.key]: { min: event.target.value, max: current.ranges[filter.key]?.max || "" } } }))} className="h-9 rounded-lg border border-border px-2 font-body text-body-sm" />
                    {filter.control === "daterange" ? <input type="date" value={draft.ranges[filter.key]?.max || ""} onChange={(event) => setDraft((current) => ({ ...current, ranges: { ...current.ranges, [filter.key]: { min: current.ranges[filter.key]?.min || "", max: event.target.value } } }))} className="h-9 rounded-lg border border-border px-2 font-body text-body-sm" /> : null}
                  </div>
                )
              ) : filter.options.length ? (
                renderOptions(
                  filter.id,
                  filter.options,
                  filter.key === "panel" ? draft.panel : filter.key === "size" ? draft.size : filter.key === "material" ? draft.material : filter.key === "inclusion" ? draft.inclusion : draft.specs[filter.key] || [],
                  (value) => {
                    if (filter.key === "panel") setDraft((current) => ({ ...current, panel: toggleValue(current.panel, value, filter.multiple), size: [], material: [] }));
                    else if (filter.key === "size") setDraft((current) => ({ ...current, size: toggleValue(current.size, value, filter.multiple) }));
                    else if (filter.key === "material") setDraft((current) => ({ ...current, material: toggleValue(current.material, value, filter.multiple) }));
                    else if (filter.key === "inclusion") setDraft((current) => ({ ...current, inclusion: toggleValue(current.inclusion, value, filter.multiple) }));
                    else setDraft((current) => ({ ...current, specs: { ...current.specs, [filter.key]: toggleValue(current.specs[filter.key] || [], value, filter.multiple) } }));
                  },
                  filter.searchable
                )
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <input value={draft.ranges[filter.key]?.min || ""} onChange={(event) => setDraft((current) => ({ ...current, ranges: { ...current.ranges, [filter.key]: { min: event.target.value, max: current.ranges[filter.key]?.max || "" } } }))} placeholder={filter.min != null ? String(filter.min) : "Min"} className="h-9 rounded-lg border border-border px-2 font-body text-body-sm" />
                  <input value={draft.ranges[filter.key]?.max || ""} onChange={(event) => setDraft((current) => ({ ...current, ranges: { ...current.ranges, [filter.key]: { min: current.ranges[filter.key]?.min || "", max: event.target.value } } }))} placeholder={filter.max != null ? String(filter.max) : "Max"} className="h-9 rounded-lg border border-border px-2 font-body text-body-sm" />
                </div>
              )}
            </FilterGroup>
          ))}
        </div>
      ))}
      <div className="flex gap-2 pt-2">
        <button type="button" onClick={applyDraft} className="h-10 flex-1 rounded bg-adpinz-yellow font-button text-label-md text-on-adpinz-yellow">Apply Filters</button>
        <button type="button" onClick={resetDraft} className="h-10 rounded border border-border px-4 font-button text-label-md">Reset</button>
      </div>
    </aside>
  );

  const ui = (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
        <div className="bg-sidebar-bg px-5 py-6 text-surface">
          <h1 className="font-display text-headline-lg text-adpinz-yellow">Search Advertising Options</h1>
          <p className="mt-1 font-body text-body-sm text-sidebar-muted">Find the right branding solution for your business.</p>
          <form
            className="mt-4 flex flex-col gap-2 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
              commit({ ...draft, q: draft.q, page: 1, category: [], subcategory: [] });
              suggestedOnce.current = false;
            }}
          >
            <input value={draft.q} onChange={(event) => setDraft((current) => ({ ...current, q: event.target.value }))} placeholder="Search advertising options" className="h-11 flex-1 rounded-lg border border-border bg-surface px-4 font-body text-body-sm text-on-surface" />
            <button type="submit" className="h-11 rounded bg-adpinz-yellow px-5 font-button text-label-md text-on-adpinz-yellow">Search</button>
          </form>
        </div>
      </section>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted">
        <a href="/" className="hover:text-on-surface">Home</a>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <span>Advertising Services</span>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <span className="text-on-surface">Search Results</span>
      </nav>
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="hidden lg:col-span-3 lg:block">{panel}</div>
        <div className="space-y-4 lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-headline-md text-on-surface">
                Results for <span className="text-adpinz-yellow">“{applied.q || applied.subcategory[0] || "Advertising"}”</span>
              </h2>
              <p className="font-body text-body-sm text-on-surface-muted">{payload?.total || 0} advertising options found{applied.city[0] ? ` in ${applied.city[0]}` : ""}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="h-10 rounded border border-border px-3 font-label text-label-md lg:hidden" onClick={() => setDrawer(true)}>
                Filters{chips.length ? ` (${chips.length})` : ""}
              </button>
              <label className="font-label text-label-md text-on-surface-muted">Sort By</label>
              <select
                value={applied.sort}
                onChange={(event) => commit({ ...applied, sort: event.target.value, page: 1 })}
                className="h-10 rounded-lg border border-border bg-surface-subtle px-3 font-body text-body-sm"
              >
                {(payload?.sortOptions || []).map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
              <button type="button" aria-label="Grid view" className={`h-10 w-10 rounded border ${view === "grid" ? "border-adpinz-yellow bg-adpinz-yellow-soft" : "border-border"}`} onClick={() => setView("grid")}>
                <span className="material-symbols-outlined text-[18px]">grid_view</span>
              </button>
              <button type="button" aria-label="List view" className={`h-10 w-10 rounded border ${view === "list" ? "border-adpinz-yellow bg-adpinz-yellow-soft" : "border-border"}`} onClick={() => setView("list")}>
                <span className="material-symbols-outlined text-[18px]">view_list</span>
              </button>
            </div>
          </div>
          {chips.length ? (
            <div className="flex flex-wrap items-center gap-2">
              {chips.map((chip) => (
                <button key={chip.key} type="button" onClick={chip.clear} className="inline-flex items-center gap-1 rounded-full border border-adpinz-yellow bg-adpinz-yellow-soft px-3 py-1 font-label text-label-sm">
                  {chip.label} <span aria-hidden="true">×</span>
                </button>
              ))}
              <button type="button" className="font-label text-label-sm text-info" onClick={clearAll}>Clear All</button>
            </div>
          ) : null}
          <div id="listings-grid" data-hydrated="1" className={view === "grid" ? "grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3" : "grid grid-cols-1 gap-5"}>
            {(payload?.listings || []).map((listing) => (
              <article
                key={listing.id}
                className="listing-card flex flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition-all hover:border-adpinz-yellow hover:shadow-md"
                data-id={listing.id}
                data-slug={listing.slug}
                data-title={listing.title}
                data-category={listing.category}
                data-genre={listing.genre}
                data-city={listing.city}
                data-price={listing.price}
                data-available={listing.available ? "true" : "false"}
                data-img={listing.image}
                data-meta={`${listing.city} · ${listing.cardSpecs.map((spec) => spec.value).slice(0, 2).join(" · ") || listing.dimensions}`}
              >
                <div className="relative h-44 overflow-hidden bg-surface-subtle">
                  <img src={listing.image} alt={listing.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-x-3 top-3 flex flex-wrap justify-between gap-1.5">
                    <span className="rounded-full bg-adpinz-yellow-soft px-2.5 py-1 font-label text-caption text-on-adpinz-yellow">{listing.subcategoryName || listing.genre}</span>
                    <span className={`rounded-full px-2.5 py-1 font-label text-caption ${listing.available ? "bg-success-bg text-on-success-bg" : "bg-surface text-on-surface-muted"}`}>{listing.available ? "Available Now" : "Booked"}</span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <p className="font-caption text-caption text-on-surface-muted">{listing.genre} · {listing.city}</p>
                  <h3 className="font-headline text-headline-md text-on-surface">{listing.title}</h3>
                  {listing.cardSpecs.length ? (
                    <dl className="grid grid-cols-2 gap-x-3 gap-y-1 font-body text-body-sm text-on-surface-muted">
                      {listing.cardSpecs.map((spec) => (
                        <div key={spec.label}>
                          <dt className="font-label text-caption">{spec.label}</dt>
                          <dd className="text-on-surface">{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <>
                      <p className="font-body text-body-sm text-on-surface-muted">{listing.dimensions} • {listing.illumination}</p>
                      <p className="font-body text-body-sm text-on-surface-muted">{listing.area || listing.city}</p>
                    </>
                  )}
                  <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                    <p className="font-title text-title-md tabular-nums">{inr(listing.price)} / mo</p>
                    <p className="font-caption text-caption text-on-surface-muted">{listing.priceUnit}</p>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <a href={listingHref(listing.slug)} className="inline-flex h-10 flex-1 items-center justify-center rounded border border-border bg-surface font-button text-label-md hover:bg-surface-subtle">View Details</a>
                    <button type="button" data-book={listing.slug} className="h-10 flex-1 rounded bg-adpinz-yellow font-button text-label-md text-on-adpinz-yellow hover:bg-adpinz-yellow-hover">Book Online</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {!loading && payload && payload.total === 0 ? (
            <div className="rounded-xl border border-border bg-surface p-8 text-center">
              <h3 className="font-title text-title-md">No advertising opportunities match your current filters.</h3>
              <p className="mt-2 font-body text-body-sm text-on-surface-muted">Try clearing a filter or exploring other advertising options.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button type="button" className="h-10 rounded bg-adpinz-yellow px-4 font-button text-label-md text-on-adpinz-yellow" onClick={clearAll}>Clear Filters</button>
                <button type="button" className="h-10 rounded border border-border px-4 font-button text-label-md" onClick={() => { setDraft((current) => ({ ...current, q: "" })); commit({ ...applied, q: "", page: 1 }); }}>Modify Search</button>
                <a href="/services" className="inline-flex h-10 items-center rounded border border-border px-4 font-button text-label-md">Explore Other Advertising Options</a>
              </div>
            </div>
          ) : null}
          {payload && payload.pageCount > 1 ? (
            <div className="flex items-center justify-center gap-2">
              <button type="button" disabled={payload.page <= 1} className="h-10 rounded border border-border px-3 font-label text-label-md disabled:opacity-50" onClick={() => commit({ ...applied, page: payload.page - 1 })}>Previous</button>
              <span className="font-body text-body-sm">Page {payload.page} of {payload.pageCount}</span>
              <button type="button" disabled={payload.page >= payload.pageCount} className="h-10 rounded border border-border px-3 font-label text-label-md disabled:opacity-50" onClick={() => commit({ ...applied, page: payload.page + 1 })}>Next</button>
            </div>
          ) : null}
        </div>
      </div>
      {drawer ? (
        <div className="fixed inset-0 z-50 bg-black/40 lg:hidden">
          <div className="absolute inset-y-0 left-0 w-[88%] max-w-sm overflow-auto bg-canvas-bg p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-title text-title-md">Filters{chips.length ? ` (${chips.length})` : ""}</p>
              <button type="button" onClick={() => setDrawer(false)} className="font-label text-label-md">Close</button>
            </div>
            {panel}
          </div>
        </div>
      ) : null}
    </div>
  );

  if (!host) return null;
  return createPortal(ui, host);
}
