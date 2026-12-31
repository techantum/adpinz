"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { AdminChrome, statusChip } from "@/components/portal/AdminChrome";
import { SecondaryNav } from "@/components/portal/SecondaryNav";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { btnPrimary, btnSecondary, btnTable, btnTableDanger, cardClass, fieldClass, tableHeadClass } from "@/components/portal/buttons";
import type { MasterOptionItem } from "@/lib/master-data";
import { DocumentRequirementsMaster } from "@/components/admin/DocumentRequirementsMaster";

type TabId = "dropdowns" | "genres" | "categories" | "templates" | "materials" | "inclusions" | "partner-documents";

type GroupSummary = {
  groupKey: string;
  groupLabel: string;
  moduleName: string;
  count: number;
  activeCount: number;
};

type CatalogMaterial = {
  id: string;
  name: string;
  code: string;
  description: string;
  imagePath: string | null;
  isActive: boolean;
};

type CatalogInclusion = {
  id: string;
  name: string;
  code: string;
  description: string;
  displayOrder: number;
  isActive: boolean;
};

type GenreItem = {
  id: string;
  name: string;
  slug: string;
  icon: string;
  category: string;
  categoryId: string;
  listings: number;
  webNav: boolean;
  providerEnabled: boolean;
  isActive: boolean;
  templateId: string;
};

type CategoryItem = {
  id: string;
  name: string;
  icon: string;
  isActive: boolean;
  listings: number;
  genres: Array<{ id: string; name: string; isActive: boolean }>;
};

type TemplateField = {
  key?: string;
  label?: string;
  type?: string;
  options?: string[] | string;
  required?: boolean;
  filter?: boolean;
};

type TemplateItem = {
  id: string;
  name: string;
  genreId: string;
  genre: string;
  category: string;
  fields: TemplateField[];
};

const MODULE_CHOICES = ["Geography", "Partners", "Inventory", "Bookings", "Billing & Proof", "Catalog", "Marketplace", "CMS & Design", "General"];
const FIELD_TYPES = ["text", "number", "select", "multiselect", "textarea", "boolean", "date"];
const VALID_TABS = new Set<TabId>(["dropdowns", "genres", "categories", "templates", "materials", "inclusions"]);

export function MasterDataManager() {
  const [tab, setTab] = useState<TabId>("dropdowns");
  const [items, setItems] = useState<MasterOptionItem[]>([]);
  const [groups, setGroups] = useState<GroupSummary[]>([]);
  const [materials, setMaterials] = useState<CatalogMaterial[]>([]);
  const [inclusions, setInclusions] = useState<CatalogInclusion[]>([]);
  const [genres, setGenres] = useState<GenreItem[]>([]);
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [templates, setTemplates] = useState<TemplateItem[]>([]);

  const [activeGroup, setActiveGroup] = useState("city");
  const [moduleFilter, setModuleFilter] = useState("");
  const [search, setSearch] = useState("");
  const [creatingGroup, setCreatingGroup] = useState(false);

  // Dropdown form state
  const [editingId, setEditingId] = useState("");
  const [groupKey, setGroupKey] = useState("city");
  const [groupLabel, setGroupLabel] = useState("");
  const [moduleName, setModuleName] = useState("Geography");
  const [label, setLabel] = useState("");
  const [value, setValue] = useState("");
  const [parentValue, setParentValue] = useState("");
  const [displayOrder, setDisplayOrder] = useState(1);
  const [isActive, setIsActive] = useState(true);

  // Genres & Categories state
  const [genreSearch, setGenreSearch] = useState("");
  const [newGenreName, setNewGenreName] = useState("");
  const [newGenreCategoryId, setNewGenreCategoryId] = useState("");
  const [newGenreIcon, setNewGenreIcon] = useState("category");

  // Listing Template state
  const [activeTemplateId, setActiveTemplateId] = useState("");
  const [tplFieldLabel, setTplFieldLabel] = useState("");
  const [tplFieldType, setTplFieldType] = useState("text");
  const [tplFieldOptions, setTplFieldOptions] = useState("");
  const [tplFieldRequired, setTplFieldRequired] = useState(true);
  const [tplFieldFilter, setTplFieldFilter] = useState(false);

  // Material / Inclusion form state
  const [matId, setMatId] = useState("");
  const [matName, setMatName] = useState("");
  const [matCode, setMatCode] = useState("");
  const [matDesc, setMatDesc] = useState("");
  const [matImage, setMatImage] = useState("");

  const [incId, setIncId] = useState("");
  const [incName, setIncName] = useState("");
  const [incCode, setIncCode] = useState("");
  const [incDesc, setIncDesc] = useState("");
  const [incOrder, setIncOrder] = useState(1);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function load() {
    const response = await fetch("/api/admin/master-data");
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to load master data.");
      return;
    }
    setItems(payload.items || []);
    setGroups(payload.groups || []);
    setMaterials(payload.materials || []);
    setInclusions(payload.inclusions || []);
    setGenres(payload.genres || []);
    setCategories(payload.categories || []);
    setTemplates(payload.templates || []);

    if (payload.categories?.length && !newGenreCategoryId) {
      setNewGenreCategoryId(payload.categories[0].id);
    }
    if (payload.templates?.length && !activeTemplateId) {
      setActiveTemplateId(payload.templates[0].id);
    }
    if (payload.groups?.length && !payload.groups.some((g: GroupSummary) => g.groupKey === activeGroup) && !creatingGroup) {
      const first = payload.groups[0];
      setActiveGroup(first.groupKey);
      setGroupKey(first.groupKey);
      setGroupLabel(first.groupLabel);
      setModuleName(first.moduleName);
    }
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("tab") as TabId | null;
    if (requested && VALID_TABS.has(requested)) {
      setTab(requested);
    }
    void load();
  }, []);

  const stateOptions = useMemo(
    () => items.filter((item) => item.groupKey === "state" && item.isActive),
    [items]
  );

  const iconOptions = useMemo(
    () => items.filter((item) => item.groupKey === "icon" && item.isActive),
    [items]
  );

  const filteredGroups = useMemo(
    () => groups.filter((g) => !moduleFilter || g.moduleName === moduleFilter),
    [groups, moduleFilter]
  );

  const currentGroupMeta = groups.find((g) => g.groupKey === activeGroup);

  const visibleItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items
      .filter((item) => item.groupKey === activeGroup)
      .filter((item) => !q || `${item.label} ${item.value} ${item.parentValue}`.toLowerCase().includes(q))
      .sort((a, b) => a.displayOrder - b.displayOrder || a.label.localeCompare(b.label));
  }, [items, activeGroup, search]);

  const visibleGenres = useMemo(() => {
    const q = genreSearch.trim().toLowerCase();
    return genres.filter((g) => !q || g.name.toLowerCase().includes(q) || g.category.toLowerCase().includes(q));
  }, [genres, genreSearch]);

  const activeTemplate = useMemo(
    () => templates.find((t) => t.id === activeTemplateId) || templates[0] || null,
    [templates, activeTemplateId]
  );

  function switchTab(next: TabId) {
    setTab(next);
    setError("");
    setNotice("");
    const url = new URL(window.location.href);
    if (next === "dropdowns") url.searchParams.delete("tab");
    else url.searchParams.set("tab", next);
    window.history.replaceState({}, "", url.toString());
  }

  function selectGroup(group: GroupSummary) {
    setCreatingGroup(false);
    setActiveGroup(group.groupKey);
    setEditingId("");
    setGroupKey(group.groupKey);
    setGroupLabel(group.groupLabel);
    setModuleName(group.moduleName);
    setLabel("");
    setValue("");
    setParentValue("");
    setDisplayOrder(group.count + 1);
    setIsActive(true);
  }

  function startNewGroup() {
    switchTab("dropdowns");
    setCreatingGroup(true);
    setEditingId("");
    setGroupKey("");
    setGroupLabel("");
    setModuleName("General");
    setLabel("");
    setValue("");
    setParentValue("");
    setDisplayOrder(1);
    setIsActive(true);
  }

  function startEditItem(item: MasterOptionItem) {
    setCreatingGroup(false);
    setEditingId(item.id);
    setGroupKey(item.groupKey);
    setGroupLabel(item.groupLabel);
    setModuleName(item.moduleName);
    setLabel(item.label);
    setValue(item.value);
    setParentValue(item.parentValue);
    setDisplayOrder(item.displayOrder);
    setIsActive(item.isActive);
  }

  async function saveDropdown(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    const targetGroupKey = creatingGroup ? groupKey : activeGroup;
    const response = await fetch("/api/admin/master-data", {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...(editingId ? { id: editingId } : {}),
        groupKey: targetGroupKey,
        groupLabel: groupLabel || currentGroupMeta?.groupLabel || targetGroupKey,
        moduleName: moduleName || currentGroupMeta?.moduleName || "General",
        label,
        value: value || label,
        parentValue,
        displayOrder: Number(displayOrder) || 0,
        isActive,
      }),
    });
    const payload = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(payload.error || "Unable to save dropdown option.");
      return;
    }
    const savedKey = payload.item?.groupKey || targetGroupKey;
    setCreatingGroup(false);
    setActiveGroup(savedKey);
    setEditingId("");
    setLabel("");
    setValue("");
    setParentValue("");
    setNotice(editingId ? "Dropdown option updated." : "Dropdown option added.");
    await load();
  }

  async function toggleItem(item: MasterOptionItem) {
    const response = await fetch("/api/admin/master-data", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, isActive: !item.isActive }),
    });
    if (response.ok) await load();
  }

  async function deleteItem(item: MasterOptionItem) {
    if (!window.confirm(`Delete "${item.label}" from ${item.groupLabel}?`)) return;
    const response = await fetch(`/api/admin/master-data?id=${encodeURIComponent(item.id)}`, { method: "DELETE" });
    if (response.ok) {
      setNotice(`Deleted "${item.label}".`);
      await load();
    }
  }

  async function postAdminAction(body: Record<string, unknown>) {
    const response = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to save changes.");
      return null;
    }
    return payload;
  }

  async function createGenre(event: FormEvent) {
    event.preventDefault();
    if (!newGenreName.trim()) return;
    setBusy(true);
    setError("");
    setNotice("");
    const result = await postAdminAction({
      action: "genre-create",
      name: newGenreName.trim(),
      categoryId: newGenreCategoryId || categories[0]?.id,
      icon: newGenreIcon || "category",
    });
    setBusy(false);
    if (result) {
      setNotice(`Added "${newGenreName.trim()}".`);
      setNewGenreName("");
      setNewGenreIcon("category");
      await load();
    }
  }

  async function updateGenreToggle(genreId: string, patch: { webNav?: boolean; providerEnabled?: boolean; isActive?: boolean }, message: string) {
    setError("");
    const result = await postAdminAction({ action: "genre", id: genreId, ...patch });
    if (result) {
      setNotice(message);
      await load();
    }
  }

  function openTemplateForGenre(templateId: string) {
    if (templateId) setActiveTemplateId(templateId);
    switchTab("templates");
  }

  function toggleTemplateField(index: number, key: "required" | "filter") {
    if (!activeTemplate) return;
    setTemplates((prev) =>
      prev.map((tpl) => {
        if (tpl.id !== activeTemplate.id) return tpl;
        const nextFields = tpl.fields.map((field, idx) =>
          idx === index ? { ...field, [key]: !field[key] } : field
        );
        return { ...tpl, fields: nextFields };
      })
    );
  }

  function removeTemplateField(index: number) {
    if (!activeTemplate) return;
    setTemplates((prev) =>
      prev.map((tpl) => {
        if (tpl.id !== activeTemplate.id) return tpl;
        return { ...tpl, fields: tpl.fields.filter((_, idx) => idx !== index) };
      })
    );
  }

  function addTemplateField(event: FormEvent) {
    event.preventDefault();
    if (!activeTemplate || !tplFieldLabel.trim()) return;
    const key = tplFieldLabel
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
    const parsedOptions = tplFieldOptions
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const nextField: TemplateField = {
      key: key || `field_${activeTemplate.fields.length + 1}`,
      label: tplFieldLabel.trim(),
      type: tplFieldType,
      ...(parsedOptions.length ? { options: parsedOptions } : {}),
      required: tplFieldRequired,
      filter: tplFieldFilter,
    };
    setTemplates((prev) =>
      prev.map((tpl) => (tpl.id === activeTemplate.id ? { ...tpl, fields: [...tpl.fields, nextField] } : tpl))
    );
    setTplFieldLabel("");
    setTplFieldType("text");
    setTplFieldOptions("");
    setTplFieldRequired(true);
    setTplFieldFilter(false);
  }

  async function saveActiveTemplate() {
    if (!activeTemplate) return;
    setBusy(true);
    setError("");
    setNotice("");
    const result = await postAdminAction({
      action: "template",
      id: activeTemplate.id,
      fieldsSchemaJson: activeTemplate.fields,
    });
    setBusy(false);
    if (result) {
      setNotice(`Saved listing template for ${activeTemplate.genre}.`);
      await load();
    }
  }

  async function uploadMaterialImage(file?: File) {
    if (!file) return;
    const data = new FormData();
    data.set("file", file);
    const response = await fetch("/api/upload", { method: "POST", body: data });
    const payload = await response.json();
    if (response.ok) setMatImage(payload.path);
  }

  async function saveMaterial(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const response = await fetch("/api/admin/catalog-masters", {
      method: matId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "material",
        ...(matId ? { id: matId } : {}),
        name: matName,
        code: matCode || undefined,
        description: matDesc,
        imagePath: matImage || undefined,
      }),
    });
    const payload = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(payload.error || "Unable to save material.");
      return;
    }
    setMatId("");
    setMatName("");
    setMatCode("");
    setMatDesc("");
    setMatImage("");
    setNotice(matId ? "Material updated." : "Material added.");
    await load();
  }

  async function saveInclusion(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const response = await fetch("/api/admin/catalog-masters", {
      method: incId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "inclusion",
        ...(incId ? { id: incId } : {}),
        name: incName,
        code: incCode || undefined,
        description: incDesc,
        displayOrder: Number(incOrder) || 1,
      }),
    });
    const payload = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(payload.error || "Unable to save inclusion.");
      return;
    }
    setIncId("");
    setIncName("");
    setIncCode("");
    setIncDesc("");
    setIncOrder(inclusions.length + 1);
    setNotice(incId ? "Service inclusion updated." : "Service inclusion added.");
    await load();
  }

  async function toggleCatalogMaster(kind: "material" | "inclusion", id: string, nextActive: boolean) {
    await fetch("/api/admin/catalog-masters", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, id, isActive: nextActive }),
    });
    await load();
  }

  async function deleteCatalogMaster(kind: "material" | "inclusion", id: string, name: string) {
    if (!window.confirm(`Delete "${name}"?`)) return;
    await fetch(`/api/admin/catalog-masters?kind=${kind}&id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await load();
  }

  return (
    <ScreenPage>
      <AdminChrome
        title="Master Data"
        secondaryNav={
          <SecondaryNav
            title="Master Data"
            active={tab}
            onChange={(id) => switchTab(id as TabId)}
            items={[
              { id: "dropdowns", label: `Dynamic Dropdowns (${groups.length})`, icon: "tune" },
              { id: "genres", label: `Media Genres (${genres.length})`, icon: "category" },
              { id: "categories", label: `Service Categories & Services (${categories.length})`, icon: "workspaces" },
              { id: "templates", label: `Service-Wise Listing Creation (${templates.length})`, icon: "dynamic_form" },
              { id: "materials", label: `Materials (${materials.length})`, icon: "texture" },
              { id: "inclusions", label: `Service Inclusions (${inclusions.length})`, icon: "checklist" },
              { id: "partner-documents", label: "Partner Document Requirements", icon: "folder_managed" },
            ]}
          />
        }
        action={
          <div className="flex items-center gap-2">
            {tab === "templates" ? (
              <button type="button" disabled={busy || !activeTemplate} onClick={() => void saveActiveTemplate()} className={btnPrimary}>
                <span className="material-symbols-outlined text-[18px]">save</span>
                {busy ? "Saving…" : "Save Listing Template"}
              </button>
            ) : (
              <button type="button" onClick={startNewGroup} className={btnPrimary}>
                + New Dropdown Group
              </button>
            )}
          </div>
        }
      >
        {error ? <div className="rounded border border-danger/40 bg-danger-bg px-4 py-3 font-body text-body-sm text-danger">{error}</div> : null}
        {notice ? <div className="rounded border border-success/40 bg-success-bg px-4 py-3 font-body text-body-sm text-on-success-bg">{notice}</div> : null}

        {tab === "dropdowns" ? (
          <div className="grid xl:grid-cols-[270px_minmax(0,1fr)_320px] gap-6 items-start">
            <aside className={`${cardClass} p-4 space-y-3`}>
              <select value={moduleFilter} onChange={(e) => setModuleFilter(e.target.value)} className={fieldClass}>
                <option value="">All Modules</option>
                {Array.from(new Set(groups.map((g) => g.moduleName))).map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <div className="space-y-1.5 max-h-[560px] overflow-y-auto pr-1">
                {filteredGroups.map((group) => {
                  const selected = !creatingGroup && group.groupKey === activeGroup;
                  return (
                    <button
                      key={group.groupKey}
                      type="button"
                      onClick={() => selectGroup(group)}
                      className={`w-full rounded border px-3 py-2 text-left transition-colors ${
                        selected ? "border-adpinz-yellow bg-adpinz-yellow-soft/70" : "border-border bg-surface hover:bg-surface-subtle"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-label-md text-on-surface truncate">{group.groupLabel}</span>
                        <span className="rounded-full bg-surface-subtle px-2 py-0.5 font-caption text-caption tabular-nums">
                          {group.activeCount}/{group.count}
                        </span>
                      </div>
                      <p className="font-caption text-caption text-on-surface-muted">
                        {group.moduleName} · <code>{group.groupKey}</code>
                      </p>
                    </button>
                  );
                })}
              </div>
            </aside>

            <section className={`${cardClass} overflow-hidden`}>
              <div className="p-4 border-b border-border flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-title text-title-md">{currentGroupMeta?.groupLabel || activeGroup}</h2>
                  <p className="font-caption text-caption text-on-surface-muted">
                    Key: <code>{activeGroup}</code> · Module: {currentGroupMeta?.moduleName || "General"}
                  </p>
                </div>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search options..."
                  className={`${fieldClass} !w-56`}
                />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-surface-subtle">
                      <th className={tableHeadClass}>Order</th>
                      <th className={tableHeadClass}>Label</th>
                      <th className={tableHeadClass}>Value</th>
                      <th className={tableHeadClass}>Parent</th>
                      <th className={tableHeadClass}>Status</th>
                      <th className={tableHeadClass}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleItems.length === 0 ? (
                      <tr><td colSpan={6} className="px-4 py-8 text-on-surface-muted font-body text-body-sm">No options in this group yet.</td></tr>
                    ) : (
                      visibleItems.map((item) => (
                        <tr key={item.id} className="border-t border-border">
                          <td className="px-3 py-3 tabular-nums">{item.displayOrder}</td>
                          <td className="px-3 py-3 font-label text-label-md">
                            {item.groupKey === "icon" ? (
                              <span className="inline-flex items-center gap-2">
                                <span className="material-symbols-outlined text-[18px] text-adpinz-yellow">{item.value}</span>
                                {item.label}
                              </span>
                            ) : (
                              item.label
                            )}
                          </td>
                          <td className="px-3 py-3 font-mono text-caption text-on-surface-muted">{item.value}</td>
                          <td className="px-3 py-3 font-body text-body-sm text-on-surface-muted">{item.parentValue || "—"}</td>
                          <td className="px-3 py-3">
                            <button type="button" onClick={() => void toggleItem(item)} className={statusChip(item.isActive ? "Active" : "Inactive")}>
                              {item.isActive ? "Active" : "Inactive"}
                            </button>
                          </td>
                          <td className="px-3 py-3">
                            <div className="inline-flex gap-2">
                              <button type="button" onClick={() => startEditItem(item)} className={btnTable}>Edit</button>
                              <button type="button" onClick={() => void deleteItem(item)} className={btnTableDanger}>Delete</button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <form onSubmit={(e) => void saveDropdown(e)} className={`${cardClass} p-5 space-y-3`}>
              <h3 className="font-title text-title-md">
                {creatingGroup ? "New Dropdown Group" : editingId ? "Edit Option" : "Add Option"}
              </h3>
              {creatingGroup ? (
                <>
                  <label className="block space-y-1">
                    <span className="font-label text-label-sm">Group Key *</span>
                    <input required value={groupKey} onChange={(e) => setGroupKey(e.target.value)} placeholder="e.g., campaign_objective" className={fieldClass} />
                  </label>
                  <label className="block space-y-1">
                    <span className="font-label text-label-sm">Group Display Name *</span>
                    <input required value={groupLabel} onChange={(e) => setGroupLabel(e.target.value)} placeholder="e.g., Campaign Objectives" className={fieldClass} />
                  </label>
                  <label className="block space-y-1">
                    <span className="font-label text-label-sm">Module</span>
                    <select value={moduleName} onChange={(e) => setModuleName(e.target.value)} className={fieldClass}>
                      {MODULE_CHOICES.map((m) => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </label>
                </>
              ) : null}
              <label className="block space-y-1">
                <span className="font-label text-label-sm">Option Label *</span>
                <input required value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Display label" className={fieldClass} />
              </label>
              <label className="block space-y-1">
                <span className="font-label text-label-sm">Stored Value</span>
                <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Defaults to label if empty" className={fieldClass} />
              </label>
              {(creatingGroup ? groupKey : activeGroup) === "city" ? (
                <label className="block space-y-1">
                  <span className="font-label text-label-sm">Parent State</span>
                  <select value={parentValue} onChange={(e) => setParentValue(e.target.value)} className={fieldClass}>
                    <option value="">None / Pan-India</option>
                    {stateOptions.map((st) => (
                      <option key={st.id} value={st.value}>{st.label}</option>
                    ))}
                  </select>
                </label>
              ) : (
                <label className="block space-y-1">
                  <span className="font-label text-label-sm">Parent Value (optional)</span>
                  <input value={parentValue} onChange={(e) => setParentValue(e.target.value)} placeholder="Optional parent link" className={fieldClass} />
                </label>
              )}
              <label className="block space-y-1">
                <span className="font-label text-label-sm">Display Order</span>
                <input type="number" min={0} value={displayOrder} onChange={(e) => setDisplayOrder(Number(e.target.value))} className={fieldClass} />
              </label>
              <label className="inline-flex items-center gap-2 font-body text-body-sm">
                <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
                Active in dropdowns
              </label>
              <div className="flex gap-2 pt-2">
                <button disabled={busy} className={`${btnPrimary} flex-1`}>{busy ? "Saving…" : editingId ? "Update Option" : "Save Option"}</button>
                {(editingId || creatingGroup) ? (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId("");
                      setCreatingGroup(false);
                      setLabel("");
                      setValue("");
                      setParentValue("");
                    }}
                    className={btnSecondary}
                  >
                    Cancel
                  </button>
                ) : null}
              </div>
            </form>
          </div>
        ) : null}

        {tab === "genres" ? (
          <div className="grid xl:grid-cols-[minmax(0,1fr)_320px] gap-6 items-start">
            <section className={`${cardClass} overflow-hidden`}>
              <div className="p-4 border-b border-border flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-title text-title-md">Marketplace Media Genres</h2>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    Controls the {genres.length} independent genre tabs on the website and listing type options in the Provider Portal.
                  </p>
                </div>
                <input
                  value={genreSearch}
                  onChange={(e) => setGenreSearch(e.target.value)}
                  placeholder="Filter genres..."
                  className={`${fieldClass} !w-56`}
                />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-surface-subtle">
                      <th className={tableHeadClass}>Genre</th>
                      <th className={tableHeadClass}>Parent Category</th>
                      <th className={tableHeadClass}>Listings</th>
                      <th className={tableHeadClass}>Website Nav</th>
                      <th className={tableHeadClass}>Provider Creation</th>
                      <th className={`${tableHeadClass} text-right`}>Listing Template</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleGenres.length === 0 ? (
                      <tr><td colSpan={6} className="px-4 py-8 text-on-surface-muted font-body text-body-sm">No media genres found.</td></tr>
                    ) : (
                      visibleGenres.map((genre) => (
                        <tr key={genre.id} className="border-t border-border">
                          <td className="px-3 py-3">
                            <div className="flex items-center gap-2.5">
                              <span className="w-8 h-8 rounded bg-adpinz-yellow-soft text-on-warning-bg inline-flex items-center justify-center shrink-0">
                                <span className="material-symbols-outlined text-[18px]">{genre.icon || "category"}</span>
                              </span>
                              <span className="font-title text-title-md text-on-surface">{genre.name}</span>
                            </div>
                          </td>
                          <td className="px-3 py-3">
                            <span className="px-2.5 py-0.5 rounded-full bg-surface-subtle border border-border font-label text-label-sm text-on-surface">
                              {genre.category}
                            </span>
                          </td>
                          <td className="px-3 py-3 tabular-nums font-medium text-on-surface">{genre.listings}</td>
                          <td className="px-3 py-3">
                            <button
                              type="button"
                              onClick={() => void updateGenreToggle(genre.id, { webNav: !genre.webNav }, `${genre.name} website visibility updated.`)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-label-sm ${
                                genre.webNav ? "bg-success-bg text-on-success-bg" : "bg-surface-subtle text-on-surface-muted border border-border"
                              }`}
                            >
                              {genre.webNav ? "Visible" : "Hidden"}
                            </button>
                          </td>
                          <td className="px-3 py-3">
                            <button
                              type="button"
                              onClick={() => void updateGenreToggle(genre.id, { providerEnabled: !genre.providerEnabled }, `${genre.name} provider creation updated.`)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-label-sm ${
                                genre.providerEnabled ? "bg-info-bg text-on-info-bg" : "bg-surface-subtle text-on-surface-muted border border-border"
                              }`}
                            >
                              {genre.providerEnabled ? "Enabled" : "Disabled"}
                            </button>
                          </td>
                          <td className="px-3 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => openTemplateForGenre(genre.templateId)}
                              className={btnTable}
                            >
                              Configure Fields
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <form onSubmit={(e) => void createGenre(e)} className={`${cardClass} p-5 space-y-3`}>
              <h3 className="font-title text-title-md">Add Media Genre</h3>
              <label className="block space-y-1">
                <span className="font-label text-label-sm">Genre Name *</span>
                <input required value={newGenreName} onChange={(e) => setNewGenreName(e.target.value)} placeholder="e.g., Transit Media" className={fieldClass} />
              </label>
              <label className="block space-y-1">
                <span className="font-label text-label-sm">Parent Service Category *</span>
                <select required value={newGenreCategoryId} onChange={(e) => setNewGenreCategoryId(e.target.value)} className={fieldClass}>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="font-label text-label-sm">Material Icon</span>
                <div className="flex items-center gap-2">
                  <span className="w-10 h-10 rounded border border-border bg-adpinz-yellow-soft text-on-adpinz-yellow inline-flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">{newGenreIcon || "category"}</span>
                  </span>
                  <select value={newGenreIcon} onChange={(e) => setNewGenreIcon(e.target.value)} className={fieldClass}>
                    {iconOptions.length ? (
                      iconOptions.map((opt) => (
                        <option key={opt.id} value={opt.value}>{opt.label} ({opt.value})</option>
                      ))
                    ) : (
                      <option value="category">category</option>
                    )}
                  </select>
                </div>
              </label>
              <button disabled={busy} className={`${btnPrimary} w-full`}>{busy ? "Adding…" : "+ Add Genre"}</button>
            </form>
          </div>
        ) : null}

        {tab === "categories" ? (
          <div className="grid xl:grid-cols-[minmax(0,1fr)_320px] gap-6 items-start">
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {categories.map((category) => (
                <article key={category.id} className={`${cardClass} p-5 flex flex-col`}>
                  <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded border inline-flex items-center justify-center bg-adpinz-yellow-soft text-on-warning-bg border-adpinz-yellow-tint">
                        <span className="material-symbols-outlined text-[20px]">{category.icon || "category"}</span>
                      </span>
                      <div>
                        <h3 className="font-headline text-headline-md text-on-surface">{category.name} Advertising</h3>
                        <p className="font-caption text-caption text-on-surface-muted">
                          {category.genres.length} Mapped Services · {category.listings} listings
                        </p>
                      </div>
                    </div>
                  </div>
                  <ul className="flex-1 divide-y divide-border-subtle mt-2">
                    {category.genres.length === 0 ? (
                      <li className="py-4 font-body text-body-sm text-on-surface-muted">No mapped services yet.</li>
                    ) : (
                      category.genres.map((genre) => (
                        <li key={genre.id} className="flex items-center justify-between py-2.5 gap-2">
                          <span className="font-label text-label-md text-on-surface">{genre.name}</span>
                          <button
                            type="button"
                            onClick={() => void updateGenreToggle(genre.id, { isActive: !genre.isActive }, `${genre.name} status updated.`)}
                            className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                              genre.isActive ? "bg-success-bg text-on-success-bg" : "bg-surface-subtle text-on-surface-muted border border-border"
                            }`}
                          >
                            {genre.isActive ? "Active" : "Paused"}
                          </button>
                        </li>
                      ))
                    )}
                  </ul>
                </article>
              ))}
            </section>

            <form onSubmit={(e) => void createGenre(e)} className={`${cardClass} p-5 space-y-3`}>
              <h3 className="font-title text-title-md">Add Service Mapping</h3>
              <label className="block space-y-1">
                <span className="font-label text-label-sm">Service / Genre Name *</span>
                <input required value={newGenreName} onChange={(e) => setNewGenreName(e.target.value)} placeholder="e.g., Airport Advertising" className={fieldClass} />
              </label>
              <label className="block space-y-1">
                <span className="font-label text-label-sm">Service Category *</span>
                <select required value={newGenreCategoryId} onChange={(e) => setNewGenreCategoryId(e.target.value)} className={fieldClass}>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </label>
              <button disabled={busy} className={`${btnPrimary} w-full`}>{busy ? "Adding…" : "+ Add Service"}</button>
              <a href="/admin/catalog" className={`${btnSecondary} w-full`}>
                Manage Categories & Subcategories
              </a>
            </form>
          </div>
        ) : null}

        {tab === "templates" ? (
          <div className="grid xl:grid-cols-[260px_minmax(0,1fr)_320px] gap-6 items-start">
            <aside className={`${cardClass} p-4 space-y-3`}>
              <div>
                <h2 className="font-title text-title-md">Select Genre / Service</h2>
                <p className="font-caption text-caption text-on-surface-muted">Listing creation fields per media type</p>
              </div>
              <div className="space-y-1.5 max-h-[560px] overflow-y-auto pr-1">
                {templates.map((tpl) => {
                  const selected = tpl.id === activeTemplate?.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setActiveTemplateId(tpl.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded border text-left transition-colors ${
                        selected
                          ? "bg-adpinz-yellow-soft border-adpinz-yellow text-on-surface font-semibold"
                          : "bg-surface border-border text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle"
                      }`}
                    >
                      <span className="font-label text-label-md truncate">{tpl.genre}</span>
                      <span className="px-2 py-0.5 rounded-full bg-surface border border-border font-caption text-caption tabular-nums text-on-surface">
                        {tpl.fields.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            <section className={`${cardClass} overflow-hidden`}>
              <div className="p-4 border-b border-border flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-title text-title-md">
                      {activeTemplate ? `${activeTemplate.genre} — Listing Creation Schema` : "Listing Creation Schema"}
                    </h2>
                    {activeTemplate ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-adpinz-yellow-soft border border-adpinz-yellow-tint font-label text-label-sm text-on-warning-bg">
                        {activeTemplate.fields.length} Fields
                      </span>
                    ) : null}
                  </div>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    Fields shown dynamically in the Provider Listing Form and Website Search Filters.
                  </p>
                </div>
                <button type="button" disabled={busy || !activeTemplate} onClick={() => void saveActiveTemplate()} className={btnPrimary}>
                  {busy ? "Saving…" : "Save Template"}
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-surface-subtle">
                      <th className={tableHeadClass}>Field Label</th>
                      <th className={tableHeadClass}>Input Type</th>
                      <th className={tableHeadClass}>Options / Hint</th>
                      <th className={tableHeadClass}>Required</th>
                      <th className={tableHeadClass}>Filterable</th>
                      <th className={tableHeadClass}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {!activeTemplate || activeTemplate.fields.length === 0 ? (
                      <tr><td colSpan={6} className="px-4 py-8 text-on-surface-muted font-body text-body-sm">No template fields configured yet.</td></tr>
                    ) : (
                      activeTemplate.fields.map((field, idx) => {
                        const options = Array.isArray(field.options) ? field.options.join(", ") : field.options || "—";
                        return (
                          <tr key={`${field.key || idx}-${idx}`} className="border-t border-border">
                            <td className="px-3 py-3 font-label text-label-md text-on-surface">{field.label || field.key || `Field ${idx + 1}`}</td>
                            <td className="px-3 py-3">
                              <span className="px-2 py-0.5 rounded bg-surface-subtle border border-border font-caption text-caption text-on-surface">
                                {field.type || "text"}
                              </span>
                            </td>
                            <td className="px-3 py-3 font-body text-body-sm text-on-surface-muted">{String(options)}</td>
                            <td className="px-3 py-3">
                              <button
                                type="button"
                                onClick={() => toggleTemplateField(idx, "required")}
                                className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                                  field.required ? "bg-adpinz-yellow-tint text-on-warning-bg" : "bg-surface-subtle text-on-surface-muted border border-border"
                                }`}
                              >
                                {field.required ? "Required" : "Optional"}
                              </button>
                            </td>
                            <td className="px-3 py-3">
                              <button
                                type="button"
                                onClick={() => toggleTemplateField(idx, "filter")}
                                className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                                  field.filter ? "bg-success-bg text-on-success-bg" : "bg-surface-subtle text-on-surface-muted border border-border"
                                }`}
                              >
                                {field.filter ? "In Left Filter" : "Form Only"}
                              </button>
                            </td>
                            <td className="px-3 py-3">
                              <button type="button" onClick={() => removeTemplateField(idx)} className={btnTableDanger}>Remove</button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <form onSubmit={addTemplateField} className={`${cardClass} p-5 space-y-3`}>
              <h3 className="font-title text-title-md">Add Custom Field</h3>
              <label className="block space-y-1">
                <span className="font-label text-label-sm">Field Label *</span>
                <input required value={tplFieldLabel} onChange={(e) => setTplFieldLabel(e.target.value)} placeholder="e.g., Traffic Direction" className={fieldClass} />
              </label>
              <label className="block space-y-1">
                <span className="font-label text-label-sm">Input Type</span>
                <select value={tplFieldType} onChange={(e) => setTplFieldType(e.target.value)} className={fieldClass}>
                  {FIELD_TYPES.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="font-label text-label-sm">Options (comma-separated)</span>
                <input value={tplFieldOptions} onChange={(e) => setTplFieldOptions(e.target.value)} placeholder="e.g., Northbound, Southbound" className={fieldClass} />
              </label>
              <label className="inline-flex items-center gap-2 font-body text-body-sm">
                <input type="checkbox" checked={tplFieldRequired} onChange={(e) => setTplFieldRequired(e.target.checked)} />
                Required field
              </label>
              <label className="inline-flex items-center gap-2 font-body text-body-sm">
                <input type="checkbox" checked={tplFieldFilter} onChange={(e) => setTplFieldFilter(e.target.checked)} />
                Show in Website Left Filter
              </label>
              <button type="submit" disabled={!activeTemplate} className={`${btnSecondary} w-full`}>
                + Add Field to Draft
              </button>
              <button type="button" disabled={busy || !activeTemplate} onClick={() => void saveActiveTemplate()} className={`${btnPrimary} w-full`}>
                {busy ? "Saving…" : "Save Listing Template"}
              </button>
            </form>
          </div>
        ) : null}

        {tab === "materials" ? (
          <div className="grid xl:grid-cols-[minmax(0,1fr)_340px] gap-6 items-start">
            <section className={`${cardClass} overflow-hidden`}>
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-subtle">
                    <th className={tableHeadClass}>Material</th>
                    <th className={tableHeadClass}>Code</th>
                    <th className={tableHeadClass}>Status</th>
                    <th className={tableHeadClass}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {materials.map((mat) => (
                    <tr key={mat.id} className="border-t border-border">
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-3">
                          {mat.imagePath ? <img src={mat.imagePath} alt="" className="h-9 w-12 rounded object-cover border border-border" /> : null}
                          <div>
                            <p className="font-label text-label-md">{mat.name}</p>
                            <p className="font-caption text-caption text-on-surface-muted">{mat.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 font-mono text-caption">{mat.code}</td>
                      <td className="px-3 py-3">
                        <button type="button" onClick={() => void toggleCatalogMaster("material", mat.id, !mat.isActive)} className={statusChip(mat.isActive ? "Active" : "Inactive")}>
                          {mat.isActive ? "Active" : "Inactive"}
                        </button>
                      </td>
                      <td className="px-3 py-3">
                        <div className="inline-flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setMatId(mat.id);
                              setMatName(mat.name);
                              setMatCode(mat.code);
                              setMatDesc(mat.description);
                              setMatImage(mat.imagePath || "");
                            }}
                            className={btnTable}
                          >
                            Edit
                          </button>
                          <button type="button" onClick={() => void deleteCatalogMaster("material", mat.id, mat.name)} className={btnTableDanger}>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
            <form onSubmit={(e) => void saveMaterial(e)} className={`${cardClass} p-5 space-y-3`}>
              <h3 className="font-title text-title-md">{matId ? "Edit Material" : "Add Material"}</h3>
              <input required value={matName} onChange={(e) => setMatName(e.target.value)} placeholder="Material Name *" className={fieldClass} />
              <input value={matCode} onChange={(e) => setMatCode(e.target.value.toUpperCase())} placeholder="Code (optional)" className={fieldClass} />
              <textarea value={matDesc} onChange={(e) => setMatDesc(e.target.value)} placeholder="Description" rows={2} className="w-full rounded border border-border bg-surface px-3 py-2 font-body text-body-sm" />
              <input type="file" accept="image/*" onChange={(e) => void uploadMaterialImage(e.target.files?.[0])} className={fieldClass} />
              {matImage ? <img src={matImage} alt="" className="h-16 rounded border border-border object-cover" /> : null}
              <div className="flex gap-2">
                <button disabled={busy} className={`${btnPrimary} flex-1`}>{matId ? "Update Material" : "Add Material"}</button>
                {matId ? <button type="button" onClick={() => { setMatId(""); setMatName(""); setMatCode(""); setMatDesc(""); setMatImage(""); }} className={btnSecondary}>Cancel</button> : null}
              </div>
            </form>
          </div>
        ) : null}

        {tab === "partner-documents" ? <DocumentRequirementsMaster /> : null}

        {tab === "inclusions" ? (
          <div className="grid xl:grid-cols-[minmax(0,1fr)_340px] gap-6 items-start">
            <section className={`${cardClass} overflow-hidden`}>
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-subtle">
                    <th className={tableHeadClass}>Order</th>
                    <th className={tableHeadClass}>Inclusion</th>
                    <th className={tableHeadClass}>Code</th>
                    <th className={tableHeadClass}>Status</th>
                    <th className={tableHeadClass}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inclusions.map((inc) => (
                    <tr key={inc.id} className="border-t border-border">
                      <td className="px-3 py-3 tabular-nums">{inc.displayOrder}</td>
                      <td className="px-3 py-3">
                        <p className="font-label text-label-md">{inc.name}</p>
                        <p className="font-caption text-caption text-on-surface-muted">{inc.description}</p>
                      </td>
                      <td className="px-3 py-3 font-mono text-caption">{inc.code}</td>
                      <td className="px-3 py-3">
                        <button type="button" onClick={() => void toggleCatalogMaster("inclusion", inc.id, !inc.isActive)} className={statusChip(inc.isActive ? "Active" : "Inactive")}>
                          {inc.isActive ? "Active" : "Inactive"}
                        </button>
                      </td>
                      <td className="px-3 py-3">
                        <div className="inline-flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setIncId(inc.id);
                              setIncName(inc.name);
                              setIncCode(inc.code);
                              setIncDesc(inc.description);
                              setIncOrder(inc.displayOrder);
                            }}
                            className={btnTable}
                          >
                            Edit
                          </button>
                          <button type="button" onClick={() => void deleteCatalogMaster("inclusion", inc.id, inc.name)} className={btnTableDanger}>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
            <form onSubmit={(e) => void saveInclusion(e)} className={`${cardClass} p-5 space-y-3`}>
              <h3 className="font-title text-title-md">{incId ? "Edit Service Inclusion" : "Add Service Inclusion"}</h3>
              <input required value={incName} onChange={(e) => setIncName(e.target.value)} placeholder="Inclusion Name *" className={fieldClass} />
              <input value={incCode} onChange={(e) => setIncCode(e.target.value.toUpperCase())} placeholder="Code (optional)" className={fieldClass} />
              <input type="number" value={incOrder} onChange={(e) => setIncOrder(Number(e.target.value))} placeholder="Display Order" className={fieldClass} />
              <textarea value={incDesc} onChange={(e) => setIncDesc(e.target.value)} placeholder="Description" rows={2} className="w-full rounded border border-border bg-surface px-3 py-2 font-body text-body-sm" />
              <div className="flex gap-2">
                <button disabled={busy} className={`${btnPrimary} flex-1`}>{incId ? "Update Inclusion" : "Add Inclusion"}</button>
                {incId ? <button type="button" onClick={() => { setIncId(""); setIncName(""); setIncCode(""); setIncDesc(""); }} className={btnSecondary}>Cancel</button> : null}
              </div>
            </form>
          </div>
        ) : null}
      </AdminChrome>
    </ScreenPage>
  );
}
