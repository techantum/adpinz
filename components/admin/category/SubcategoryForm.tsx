"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { AdminChrome } from "@/components/portal/AdminChrome";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { CategoryBanner, StatusToggle } from "@/components/admin/category/CategoryBanner";
import { btnPrimary, btnSecondary, btnTable, cardClass, fieldClass, tableHeadClass } from "@/components/portal/buttons";
import {
  SPEC_FIELD_TYPES,
  FILTER_CONTROL_TYPES,
  SIZE_UNITS,
  areaLabel,
  calcArea,
  emptyConfig,
  emptyPanel,
  emptySize,
  emptySpec,
  fieldKeyFromName,
  newId,
  parseConfig,
  slugify,
  unitLabel,
  type BrandingPanel,
  type MediaItem,
  type SizeConfig,
  type SpecField,
  type SubcategoryConfig,
} from "@/lib/catalog-config";

type Master = { id: string; name: string; code: string };
type CategoryOption = { id: string; name: string };

const SECTION_LABELS: { key: keyof SubcategoryConfig["sections"]; label: string }[] = [
  { key: "specifications", label: "Specifications" },
  { key: "additionalSpecifications", label: "Additional Specifications" },
  { key: "brandingPanels", label: "Branding Panels" },
  { key: "sizeConfigurations", label: "Size Configurations" },
  { key: "materials", label: "Materials" },
  { key: "serviceInclusions", label: "Service Inclusions" },
  { key: "mediaReferences", label: "Media & References" },
  { key: "panelView", label: "Panel View & Examples" },
];

export function SubcategoryForm({ subcategoryId, presetCategoryId, readOnly = false }: { subcategoryId?: string; presetCategoryId?: string; readOnly?: boolean }) {
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [materials, setMaterials] = useState<Master[]>([]);
  const [inclusions, setInclusions] = useState<Master[]>([]);
  const [iconOptions, setIconOptions] = useState<{ id: string; label: string; value: string }[]>([]);
  const [categoryId, setCategoryId] = useState(presetCategoryId || "");
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [slug, setSlug] = useState("");
  const [displayOrder, setDisplayOrder] = useState(1);
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("category");
  const [coverImagePath, setCoverImagePath] = useState("");
  const [status, setStatus] = useState("ACTIVE");
  const [config, setConfig] = useState<SubcategoryConfig>(emptyConfig());
  const [mediaTab, setMediaTab] = useState<"IMAGE" | "VIDEO" | "FOOTAGE">("IMAGE");
  const [activePanelId, setActivePanelId] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [listingCount, setListingCount] = useState(0);
  const editing = Boolean(subcategoryId);

  useEffect(() => {
    void fetch("/api/admin/subcategories")
      .then((response) => response.json())
      .then((payload) => {
        setCategories(payload.categories || []);
        setMaterials(payload.materials || []);
        setInclusions(payload.inclusions || []);
        if (!subcategoryId) {
          setCategoryId((current) => current || presetCategoryId || payload.categories?.[0]?.id || "");
        }
      });
    void fetch("/api/public/master-data?groups=icon")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.byGroup?.icon) setIconOptions(data.byGroup.icon);
      })
      .catch(() => null);
  }, []);

  useEffect(() => {
    if (!subcategoryId) return;
    void fetch(`/api/admin/subcategories/${subcategoryId}`)
      .then((response) => response.json())
      .then((payload) => {
        if (payload.error) {
          setError(payload.error);
          return;
        }
        setCategoryId(payload.categoryId);
        setName(payload.name);
        setCode(payload.code);
        setSlug(payload.slug);
        setDisplayOrder(payload.displayOrder);
        setDescription(payload.description || "");
        setIcon(payload.icon || "category");
        setCoverImagePath(payload.coverImagePath || "");
        setStatus(payload.status);
        setListingCount(payload.listingCount || 0);
        const next = parseConfig(payload.config);
        setConfig(next);
        setMaterials(payload.materials || []);
        setInclusions(payload.inclusions || []);
        setActivePanelId(next.panels[0]?.id || "");
      });
  }, [subcategoryId]);

  const activePanel = config.panels.find((panel) => panel.id === activePanelId) || config.panels[0];
  const mediaItems = config.media.filter((item) => item.kind === mediaTab).sort((a, b) => a.displayOrder - b.displayOrder);
  const selectedMaterials = materials.filter((item) => config.materialIds.includes(item.id));
  const selectedInclusions = inclusions.filter((item) => config.inclusionIds.includes(item.id));

  function updateConfig(patch: Partial<SubcategoryConfig> | ((current: SubcategoryConfig) => SubcategoryConfig)) {
    setConfig((current) => (typeof patch === "function" ? patch(current) : { ...current, ...patch }));
  }

  async function uploadFile(file: File) {
    const data = new FormData();
    data.set("file", file);
    const response = await fetch("/api/upload", { method: "POST", body: data });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || "Upload failed.");
    return payload.path as string;
  }

  async function addMaster(kind: "material" | "inclusion") {
    const label = window.prompt(kind === "material" ? "Material name" : "Inclusion name");
    if (!label) return;
    const response = await fetch("/api/admin/catalog-masters", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, name: label }),
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to add master.");
      return;
    }
    if (kind === "material") {
      setMaterials((current) => [...current, payload]);
      updateConfig({ materialIds: [...config.materialIds, payload.id] });
    } else {
      setInclusions((current) => [...current, payload]);
      updateConfig({ inclusionIds: [...config.inclusionIds, payload.id] });
    }
  }

  async function save(nextStatus: string) {
    if (readOnly) return;
    setBusy(true);
    setError("");
    if (!categoryId || name.trim().length < 2 || code.trim().length < 2) {
      setError("Parent category, subcategory name, and code are required.");
      setBusy(false);
      return;
    }
    const body = {
      categoryId,
      name,
      code,
      slug: slug || slugify(name),
      displayOrder: Number(displayOrder),
      description,
      icon,
      coverImagePath,
      status: nextStatus,
      usesDynamicListingForm: true,
      config,
    };
    const response = await fetch(editing ? `/api/admin/subcategories/${subcategoryId}` : "/api/admin/subcategories", {
      method: editing ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const payload = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(payload.error || "Unable to save subcategory.");
      return;
    }
    window.location.href = "/admin/catalog";
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    await save(status === "DRAFT" ? "ACTIVE" : status);
  }

  const previewSizes = useMemo(() => {
    if (!activePanel) return config.sizes.filter((size) => size.isActive);
    return config.sizes.filter((size) => size.isActive && (activePanel.sizeIds.includes(size.id) || size.panelId === activePanel.id));
  }, [activePanel, config.sizes]);

  return (
    <ScreenPage>
      <AdminChrome title={editing ? (readOnly ? "View Subcategory" : "Edit Subcategory") : "Add Subcategory"}>
        <p className="font-body text-body-sm text-on-surface-muted">Categories › Subcategories › {editing ? name || "Subcategory" : "Add Subcategory"}</p>
        <CategoryBanner title={editing ? (readOnly ? "View Subcategory" : "Edit Subcategory") : "Add New Subcategory"} subtitle="Create a subcategory under a category with specifications, media and size configurations." icon="account_tree" />
        <form onSubmit={(event) => void onSubmit(event)} className="grid xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.8fr)] gap-6">
          <div className="space-y-6">
            <section className={`${cardClass} p-6 space-y-4`}>
              <h3 className="font-title text-title-md">Basic Details</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <label className="space-y-1"><span className="font-label text-label-sm">Category *</span>
                  <select disabled={readOnly} value={categoryId} onChange={(event) => setCategoryId(event.target.value)} className={fieldClass}>
                    {categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                  </select>
                </label>
                <label className="space-y-1"><span className="font-label text-label-sm">Subcategory Name *</span>
                  <input disabled={readOnly} value={name} onChange={(event) => { setName(event.target.value); if (!editing) setSlug(slugify(event.target.value)); }} className={fieldClass} />
                </label>
                <label className="space-y-1"><span className="font-label text-label-sm">Subcategory Code *</span>
                  <input disabled={readOnly} value={code} onChange={(event) => setCode(event.target.value.toUpperCase())} className={fieldClass} />
                </label>
                <label className="space-y-1"><span className="font-label text-label-sm">Display Order</span>
                  <input disabled={readOnly} type="number" value={displayOrder} onChange={(event) => setDisplayOrder(Number(event.target.value))} className={fieldClass} />
                </label>
              </div>
              <label className="block space-y-1"><span className="font-label text-label-sm">Subcategory Slug *</span>
                <input disabled={readOnly} value={slug} onChange={(event) => setSlug(slugify(event.target.value))} className={fieldClass} />
              </label>
              <label className="block space-y-1"><span className="font-label text-label-sm">Description</span>
                <textarea disabled={readOnly} maxLength={300} value={description} onChange={(event) => setDescription(event.target.value)} className="w-full min-h-[80px] rounded border border-border bg-surface px-3 py-2 font-body text-body-sm" />
                <span className="font-label text-label-sm text-on-surface-muted">{description.length} / 300</span>
              </label>
              <div className="grid md:grid-cols-2 gap-4">
                <label className="space-y-1"><span className="font-label text-label-sm">Icon (from Master Data)</span>
                  <div className="flex items-center gap-2">
                    <span className="h-10 w-10 rounded border border-border bg-adpinz-yellow-soft text-on-adpinz-yellow inline-flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">{icon || "category"}</span>
                    </span>
                    <select disabled={readOnly} value={icon} onChange={(event) => setIcon(event.target.value)} className={fieldClass}>
                      {!iconOptions.some((opt) => opt.value === icon) && icon ? <option value={icon}>{icon}</option> : null}
                      {iconOptions.map((opt) => (
                        <option key={opt.id} value={opt.value}>{opt.label} ({opt.value})</option>
                      ))}
                    </select>
                  </div>
                </label>
                <label className="space-y-1"><span className="font-label text-label-sm">Cover Image</span>
                  <input disabled={readOnly} type="file" accept="image/*" className={fieldClass} onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) void uploadFile(file).then(setCoverImagePath).catch((err) => setError(err.message));
                  }} />
                </label>
              </div>
              {coverImagePath ? <img src={coverImagePath} alt="" className="h-20 rounded border border-border object-cover" /> : null}
              <div className="flex flex-wrap gap-3">
                {SECTION_LABELS.map((section) => (
                  <label key={section.key} className="inline-flex items-center gap-2 font-body text-body-sm">
                    <input type="checkbox" disabled={readOnly} checked={config.sections[section.key]} onChange={(event) => updateConfig({ sections: { ...config.sections, [section.key]: event.target.checked } })} />
                    {section.label}
                  </label>
                ))}
              </div>
            </section>

            {config.sections.specifications ? (
              <SpecSection title="Specifications" specs={config.specifications} readOnly={readOnly} listingCount={listingCount} onChange={(specifications) => updateConfig({ specifications })} />
            ) : null}
            {config.sections.additionalSpecifications ? (
              <SpecSection title="Additional Specifications" specs={config.additionalSpecifications} readOnly={readOnly} listingCount={listingCount} onChange={(additionalSpecifications) => updateConfig({ additionalSpecifications })} />
            ) : null}

            {config.sections.brandingPanels ? (
              <section className={`${cardClass} p-6 space-y-4`}>
                <div className="flex items-center justify-between">
                  <h3 className="font-title text-title-md">Branding Panels (Options)</h3>
                  {!readOnly ? <button type="button" className={btnPrimary} onClick={() => updateConfig({ panels: [...config.panels, emptyPanel(config.panels.length + 1)] })}>+ Add Branding Panel</button> : null}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead><tr>{["S.No.", "Panel / Option Name", "Available Sizes", "Material", "Includes", "Status", "Actions"].map((head) => <th key={head} className={tableHeadClass}>{head}</th>)}</tr></thead>
                    <tbody>
                      {config.panels.map((panel, index) => (
                        <tr key={panel.id} className="border-t border-border align-top">
                          <td className="py-2 px-3">{index + 1}</td>
                          <td className="py-2 px-3">
                            <input disabled={readOnly} value={panel.name} onChange={(event) => updateConfig({ panels: config.panels.map((item) => item.id === panel.id ? { ...item, name: event.target.value } : item) })} className={fieldClass} />
                            <input disabled={readOnly} value={panel.description} onChange={(event) => updateConfig({ panels: config.panels.map((item) => item.id === panel.id ? { ...item, description: event.target.value } : item) })} className={`${fieldClass} mt-2`} placeholder="Description" />
                          </td>
                          <td className="py-2 px-3 font-body text-body-sm">{config.sizes.filter((size) => panel.sizeIds.includes(size.id) || size.panelId === panel.id).map((size) => size.name).join(", ") || "—"}</td>
                          <td className="py-2 px-3">
                            <select disabled={readOnly} className={fieldClass} value={panel.materialIds[0] || ""} onChange={(event) => updateConfig({ panels: config.panels.map((item) => item.id === panel.id ? { ...item, materialIds: event.target.value ? [event.target.value] : [] } : item) })}>
                              <option value="">Select material</option>
                              {materials.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                            </select>
                          </td>
                          <td className="py-2 px-3 font-body text-body-sm">{inclusions.filter((item) => panel.inclusionIds.includes(item.id)).map((item) => item.name).join(", ") || "—"}</td>
                          <td className="py-2 px-3"><StatusToggle checked={panel.isActive} onChange={(checked) => updateConfig({ panels: config.panels.map((item) => item.id === panel.id ? { ...item, isActive: checked } : item) })} /></td>
                          <td className="py-2 px-3">
                            {!readOnly ? (
                              <div className="flex gap-1">
                                <button type="button" className={btnTable} onClick={() => updateConfig({ panels: [...config.panels, { ...panel, id: newId("panel"), name: `${panel.name} Copy`, displayOrder: config.panels.length + 1 }] })}>Duplicate</button>
                                <button type="button" className={btnTable} onClick={() => {
                                  if (listingCount > 0) {
                                    if (!window.confirm("This subcategory already has listings. Deactivate the branding panel instead of deleting it?")) return;
                                    updateConfig({ panels: config.panels.map((item) => item.id === panel.id ? { ...item, isActive: false } : item) });
                                    return;
                                  }
                                  if (!window.confirm("Remove this unused branding panel?")) return;
                                  updateConfig({ panels: config.panels.filter((item) => item.id !== panel.id) });
                                }}>Remove</button>
                              </div>
                            ) : null}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {config.panels.map((panel) => (
                  <div key={`${panel.id}-includes`} className="space-y-2">
                    <p className="font-label text-label-sm">{panel.name || "Panel"} inclusions and sizes</p>
                    <div className="flex flex-wrap gap-2">
                      {inclusions.map((item) => (
                        <label key={item.id} className="inline-flex items-center gap-1 font-body text-body-sm">
                          <input type="checkbox" disabled={readOnly} checked={panel.inclusionIds.includes(item.id)} onChange={(event) => updateConfig({ panels: config.panels.map((current) => current.id === panel.id ? { ...current, inclusionIds: event.target.checked ? [...current.inclusionIds, item.id] : current.inclusionIds.filter((id) => id !== item.id) } : current) })} />
                          {item.name}
                        </label>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {config.sizes.map((size) => (
                        <label key={size.id} className="inline-flex items-center gap-1 font-body text-body-sm">
                          <input type="checkbox" disabled={readOnly} checked={panel.sizeIds.includes(size.id)} onChange={(event) => updateConfig({ panels: config.panels.map((current) => current.id === panel.id ? { ...current, sizeIds: event.target.checked ? [...current.sizeIds, size.id] : current.sizeIds.filter((id) => id !== size.id) } : current) })} />
                          {size.name || size.code}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </section>
            ) : null}

            {config.sections.sizeConfigurations ? (
              <SizeSection sizes={config.sizes} readOnly={readOnly} listingCount={listingCount} onChange={(sizes) => updateConfig({ sizes })} />
            ) : null}

            {config.sections.materials ? (
              <section className={`${cardClass} p-6 space-y-3`}>
                <div className="flex justify-between items-center">
                  <h3 className="font-title text-title-md">Materials</h3>
                  {!readOnly ? <button type="button" className={btnSecondary} onClick={() => void addMaster("material")}>Add Material</button> : null}
                </div>
                <div className="flex flex-wrap gap-3">
                  {materials.map((item) => (
                    <label key={item.id} className="inline-flex items-center gap-2 font-body text-body-sm">
                      <input type="checkbox" disabled={readOnly} checked={config.materialIds.includes(item.id)} onChange={(event) => updateConfig({ materialIds: event.target.checked ? [...config.materialIds, item.id] : config.materialIds.filter((id) => id !== item.id) })} />
                      {item.name}
                    </label>
                  ))}
                </div>
              </section>
            ) : null}

            {config.sections.serviceInclusions ? (
              <section className={`${cardClass} p-6 space-y-3`}>
                <div className="flex justify-between items-center">
                  <h3 className="font-title text-title-md">Service Inclusions</h3>
                  {!readOnly ? <button type="button" className={btnSecondary} onClick={() => void addMaster("inclusion")}>Add Inclusion</button> : null}
                </div>
                <div className="flex flex-wrap gap-3">
                  {inclusions.map((item) => (
                    <label key={item.id} className="inline-flex items-center gap-2 font-body text-body-sm">
                      <input type="checkbox" disabled={readOnly} checked={config.inclusionIds.includes(item.id)} onChange={(event) => updateConfig({ inclusionIds: event.target.checked ? [...config.inclusionIds, item.id] : config.inclusionIds.filter((id) => id !== item.id) })} />
                      {item.name}
                    </label>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <div className="space-y-6">
            {config.sections.mediaReferences ? (
              <section className={`${cardClass} p-5 space-y-4`}>
                <h3 className="font-title text-title-md">Media & Reference</h3>
                <div className="flex gap-2">
                  {(["IMAGE", "VIDEO", "FOOTAGE"] as const).map((tab) => (
                    <button key={tab} type="button" className={mediaTab === tab ? btnPrimary : btnSecondary} onClick={() => setMediaTab(tab)}>{tab === "IMAGE" ? `Images (${config.media.filter((item) => item.kind === "IMAGE").length})` : tab === "VIDEO" ? `Video (${config.media.filter((item) => item.kind === "VIDEO").length})` : `Footage (${config.media.filter((item) => item.kind === "FOOTAGE").length})`}</button>
                  ))}
                </div>
                {!readOnly ? (
                  <label className="block border border-dashed border-border rounded p-4 text-center font-body text-body-sm">
                    Upload {mediaTab.toLowerCase()}
                    <input type="file" className="hidden" accept={mediaTab === "IMAGE" ? "image/jpeg,image/png,image/webp" : "video/mp4,video/webm"} multiple={mediaTab === "IMAGE"} onChange={(event) => {
                      const files = Array.from(event.target.files || []);
                      void Promise.all(files.map(uploadFile)).then((paths) => {
                        updateConfig({
                          media: [
                            ...config.media,
                            ...paths.map((path, index) => ({
                              id: newId("media"),
                              kind: mediaTab,
                              path,
                              title: files[index]?.name || "Reference",
                              caption: "",
                              altText: "",
                              thumbnail: "",
                              description: "",
                              displayOrder: config.media.length + index + 1,
                              isPrimary: config.media.length === 0 && index === 0,
                              panelId: activePanel?.id || null,
                            } satisfies MediaItem)),
                          ],
                        });
                      }).catch((err) => setError(err.message));
                    }} />
                  </label>
                ) : null}
                <div className="grid grid-cols-2 gap-3">
                  {mediaItems.map((item) => (
                    <div key={item.id} className="border border-border rounded p-2 space-y-2">
                      {item.kind === "IMAGE" ? <img src={item.path} alt={item.altText || item.title} className="h-24 w-full object-cover rounded" /> : <video src={item.path} className="h-24 w-full rounded" controls />}
                      <input disabled={readOnly} value={item.title} onChange={(event) => updateConfig({ media: config.media.map((current) => current.id === item.id ? { ...current, title: event.target.value } : current) })} className={fieldClass} />
                      <input disabled={readOnly} value={item.caption} placeholder="Caption" onChange={(event) => updateConfig({ media: config.media.map((current) => current.id === item.id ? { ...current, caption: event.target.value } : current) })} className={fieldClass} />
                      {!readOnly ? (
                        <div className="flex gap-1">
                          <button type="button" className={btnTable} onClick={() => updateConfig({ media: config.media.map((current) => ({ ...current, isPrimary: current.id === item.id })) })}>Primary</button>
                          <button type="button" className={btnTable} onClick={() => {
                            const same = config.media.filter((current) => current.kind === item.kind).sort((a, b) => a.displayOrder - b.displayOrder);
                            const index = same.findIndex((current) => current.id === item.id);
                            if (index <= 0) return;
                            const swap = same[index - 1];
                            updateConfig({ media: config.media.map((current) => current.id === item.id ? { ...current, displayOrder: swap.displayOrder } : current.id === swap.id ? { ...current, displayOrder: item.displayOrder } : current) });
                          }}>Up</button>
                          <button type="button" className={btnTable} onClick={() => updateConfig({ media: config.media.filter((current) => current.id !== item.id) })}>Delete</button>
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {config.sections.panelView ? (
              <section className={`${cardClass} p-5 space-y-3`}>
                <h3 className="font-title text-title-md">Panel View & Examples</h3>
                <div className="flex flex-wrap gap-2">
                  {config.panels.filter((panel) => panel.isActive).map((panel) => (
                    <button key={panel.id} type="button" className={activePanel?.id === panel.id ? btnPrimary : btnSecondary} onClick={() => setActivePanelId(panel.id)}>{panel.name}</button>
                  ))}
                </div>
                {activePanel ? (
                  <div className="space-y-2">
                    {activePanel.previewImage || activePanel.images[0] || coverImagePath ? (
                      <img src={activePanel.previewImage || activePanel.images[0] || coverImagePath} alt={activePanel.name} className="w-full h-48 object-cover rounded" />
                    ) : (
                      <div className="w-full h-48 rounded border border-dashed border-border bg-surface-subtle flex items-center justify-center text-on-surface-muted font-body text-body-sm">
                        Upload a panel preview or cover image
                      </div>
                    )}
                    <p className="font-label text-label-md">{activePanel.name}</p>
                    <p className="font-body text-body-sm text-on-surface-muted">{activePanel.description}</p>
                    <p className="font-body text-body-sm">Sizes: {previewSizes.map((size) => `${size.name} (${size.length ?? "—"} × ${size.height ?? "—"} ${unitLabel(size.unit)})`).join(", ") || "—"}</p>
                    <p className="font-body text-body-sm">Material: {materials.filter((item) => activePanel.materialIds.includes(item.id)).map((item) => item.name).join(", ") || selectedMaterials.map((item) => item.name).join(", ") || "—"}</p>
                    <p className="font-body text-body-sm">Includes: {inclusions.filter((item) => activePanel.inclusionIds.includes(item.id)).map((item) => item.name).join(", ") || selectedInclusions.map((item) => item.name).join(", ") || "—"}</p>
                    {!readOnly ? (
                      <input type="file" accept="image/*" className={fieldClass} onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (!file || !activePanel) return;
                        void uploadFile(file).then((path) => updateConfig({ panels: config.panels.map((panel) => panel.id === activePanel.id ? { ...panel, previewImage: path, images: [path, ...panel.images] } : panel) }));
                      }} />
                    ) : null}
                  </div>
                ) : <p className="font-body text-body-sm text-on-surface-muted">Add a branding panel to preview it here.</p>}
              </section>
            ) : null}

            <section className={`${cardClass} p-5 space-y-3`}>
              <h3 className="font-title text-title-md">Status</h3>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-label text-label-md">Active</p>
                  <p className="font-body text-body-sm text-on-surface-muted">Subcategory will be available for listings.</p>
                </div>
                <StatusToggle checked={status === "ACTIVE"} onChange={(checked) => setStatus(checked ? "ACTIVE" : "INACTIVE")} />
              </div>
              {editing ? <a href={`/admin/catalog/subcategories/${subcategoryId}/preview`} className={btnSecondary}>Preview Configuration</a> : null}
            </section>
            {error ? <p className="font-body text-body-sm text-danger">{error}</p> : null}
            <div className="flex flex-wrap justify-end gap-3">
              <a href="/admin/catalog" className={btnSecondary}>Cancel</a>
              {!readOnly ? (
                <>
                  <button type="button" disabled={busy} className={btnSecondary} onClick={() => void save("DRAFT")}>Save as Draft</button>
                  <button type="submit" disabled={busy} className={btnPrimary}>{editing ? "Save Subcategory" : "Create Subcategory"}</button>
                </>
              ) : (
                <a href={`/admin/catalog/subcategories/${subcategoryId}/edit`} className={btnPrimary}>Edit Subcategory</a>
              )}
            </div>
          </div>
        </form>
      </AdminChrome>
    </ScreenPage>
  );
}

function SpecSection({ title, specs, readOnly, listingCount, onChange }: { title: string; specs: SpecField[]; readOnly: boolean; listingCount: number; onChange: (specs: SpecField[]) => void }) {
  return (
    <section className={`${cardClass} p-6 space-y-4`}>
      <div className="flex items-center justify-between">
        <h3 className="font-title text-title-md">{title}</h3>
        {!readOnly ? <button type="button" className={btnPrimary} onClick={() => onChange([...specs, emptySpec(specs.length + 1)])}>+ Add Specification</button> : null}
      </div>
      <div className="overflow-x-auto space-y-4">
        {specs.map((spec, index) => (
          <div key={spec.id} className="border border-border rounded p-3 space-y-3">
            <div className="grid md:grid-cols-4 gap-3">
              <input disabled={readOnly} value={spec.name} placeholder="Specification Name" onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, name: event.target.value, fieldKey: item.fieldKey || fieldKeyFromName(event.target.value) } : item))} className={fieldClass} />
              <input disabled={readOnly} value={spec.fieldKey} placeholder="Field key" onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, fieldKey: event.target.value } : item))} className={fieldClass} />
              <select disabled={readOnly} value={spec.fieldType} onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, fieldType: event.target.value as SpecField["fieldType"] } : item))} className={fieldClass}>
                {SPEC_FIELD_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
              <div className="flex items-center gap-2">
                <span className="font-label text-label-sm">Required</span>
                <StatusToggle checked={spec.required} onChange={(checked) => onChange(specs.map((item) => item.id === spec.id ? { ...item, required: checked } : item))} />
              </div>
            </div>
            <div className="grid md:grid-cols-4 gap-3">
              <input disabled={readOnly} value={spec.placeholder} placeholder="Placeholder" onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, placeholder: event.target.value } : item))} className={fieldClass} />
              <input disabled={readOnly} value={spec.helpText} placeholder="Help text" onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, helpText: event.target.value } : item))} className={fieldClass} />
              <input disabled={readOnly} value={spec.defaultValue} placeholder="Default value" onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, defaultValue: event.target.value } : item))} className={fieldClass} />
              <input disabled={readOnly} value={spec.unit} placeholder="Unit" onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, unit: event.target.value } : item))} className={fieldClass} />
            </div>
            {["number", "decimal", "measurement", "currency"].includes(spec.fieldType) ? (
              <div className="grid md:grid-cols-3 gap-3">
                <input disabled={readOnly} type="number" value={spec.minValue ?? ""} placeholder="Minimum" onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, minValue: event.target.value === "" ? null : Number(event.target.value) } : item))} className={fieldClass} />
                <input disabled={readOnly} type="number" value={spec.maxValue ?? ""} placeholder="Maximum" onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, maxValue: event.target.value === "" ? null : Number(event.target.value) } : item))} className={fieldClass} />
                <input disabled={readOnly} type="number" value={spec.decimalPrecision ?? ""} placeholder="Decimal precision" onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, decimalPrecision: event.target.value === "" ? null : Number(event.target.value) } : item))} className={fieldClass} />
              </div>
            ) : null}
            {["dropdown", "radio", "multiselect"].includes(spec.fieldType) ? (
              <div className="space-y-2">
                {spec.options.map((option) => (
                  <div key={option.id} className="grid md:grid-cols-4 gap-2">
                    <input disabled={readOnly} value={option.label} onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, options: item.options.map((current) => current.id === option.id ? { ...current, label: event.target.value, value: event.target.value } : current) } : item))} className={fieldClass} />
                    <input disabled={readOnly} value={option.value} onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, options: item.options.map((current) => current.id === option.id ? { ...current, value: event.target.value } : current) } : item))} className={fieldClass} />
                    <label className="inline-flex items-center gap-2 font-body text-body-sm"><input type="checkbox" disabled={readOnly} checked={option.isDefault} onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, options: item.options.map((current) => ({ ...current, isDefault: current.id === option.id ? event.target.checked : false })) } : item))} /> Default</label>
                    {!readOnly ? <button type="button" className={btnTable} onClick={() => onChange(specs.map((item) => item.id === spec.id ? { ...item, options: item.options.filter((current) => current.id !== option.id) } : item))}>Remove option</button> : null}
                  </div>
                ))}
                {!readOnly ? <button type="button" className={btnSecondary} onClick={() => onChange(specs.map((item) => item.id === spec.id ? { ...item, options: [...item.options, { id: newId("opt"), label: "", value: "", displayOrder: item.options.length + 1, isDefault: item.options.length === 0, isActive: true }] } : item))}>Add Option</button> : null}
              </div>
            ) : null}
            <div className="grid md:grid-cols-4 gap-3">
              <label className="space-y-1"><span className="font-label text-label-sm">Filter Control Type</span>
                <select disabled={readOnly} value={spec.filterControlType || ""} onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, filterControlType: event.target.value as SpecField["filterControlType"] } : item))} className={fieldClass}>
                  {FILTER_CONTROL_TYPES.map((type) => <option key={type || "default"} value={type}>{type || "Default from field type"}</option>)}
                </select>
              </label>
              <label className="space-y-1"><span className="font-label text-label-sm">Filter Display Order</span>
                <input disabled={readOnly} type="number" value={spec.filterDisplayOrder ?? spec.displayOrder} onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, filterDisplayOrder: event.target.value === "" ? null : Number(event.target.value) } : item))} className={fieldClass} />
              </label>
              <label className="inline-flex items-center gap-2 pt-6 font-body text-body-sm"><input type="checkbox" disabled={readOnly} checked={spec.filterExpanded} onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, filterExpanded: event.target.checked } : item))} /> Show Expanded by Default</label>
              <label className="inline-flex items-center gap-2 pt-6 font-body text-body-sm"><input type="checkbox" disabled={readOnly} checked={spec.allowMultiple} onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, allowMultiple: event.target.checked } : item))} /> Allow Multiple Selections</label>
            </div>
            <div className="flex flex-wrap gap-3 font-body text-body-sm">
              <label className="inline-flex items-center gap-1"><input type="checkbox" disabled={readOnly} checked={spec.searchWithinOptions} onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, searchWithinOptions: event.target.checked } : item))} /> Search Within Filter Options</label>
            </div>
            {["number", "decimal", "measurement", "currency"].includes(spec.fieldType) ? (
              <label className="block space-y-1">
                <span className="font-label text-label-sm">Custom Range Groups (label|min|max per line)</span>
                <textarea
                  disabled={readOnly}
                  value={(spec.rangeGroups || []).map((group) => `${group.label}|${group.min ?? ""}|${group.max ?? ""}`).join("\n")}
                  onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, rangeGroups: event.target.value.split("\n").map((line, index) => { const [label, min, max] = line.split("|"); return { id: item.rangeGroups[index]?.id || `range-${index + 1}`, label: (label || "").trim(), min: min?.trim() ? Number(min) : null, max: max?.trim() ? Number(max) : null }; }).filter((group) => group.label) } : item))}
                  className="w-full min-h-[72px] rounded border border-border bg-surface px-3 py-2 font-body text-body-sm"
                />
              </label>
            ) : null}
            <div className="flex flex-wrap gap-3 font-body text-body-sm">
              <label className="inline-flex items-center gap-1"><input type="checkbox" disabled={readOnly} checked={spec.showInForm} onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, showInForm: event.target.checked } : item))} /> Show in listing form</label>
              <label className="inline-flex items-center gap-1"><input type="checkbox" disabled={readOnly} checked={spec.showInDetails} onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, showInDetails: event.target.checked } : item))} /> Show in listing details</label>
              <label className="inline-flex items-center gap-1"><input type="checkbox" disabled={readOnly} checked={spec.availableAsFilter} onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, availableAsFilter: event.target.checked } : item))} /> Show as Public Filter</label>
              <label className="inline-flex items-center gap-1"><input type="checkbox" disabled={readOnly} checked={spec.isActive} onChange={(event) => onChange(specs.map((item) => item.id === spec.id ? { ...item, isActive: event.target.checked } : item))} /> Active</label>
              {!readOnly ? (
                <>
                  <button type="button" className={btnTable} disabled={index === 0} onClick={() => {
                    const next = [...specs];
                    [next[index - 1], next[index]] = [next[index], next[index - 1]];
                    onChange(next.map((item, order) => ({ ...item, displayOrder: order + 1 })));
                  }}>Up</button>
                  <button type="button" className={btnTable} onClick={() => onChange([...specs, { ...spec, id: newId("spec"), name: `${spec.name} Copy`, displayOrder: specs.length + 1 }])}>Duplicate</button>
                  <button type="button" className={btnTable} onClick={() => {
                    if (listingCount > 0) {
                      if (!window.confirm("This specification may already be saved on listings. Deactivate it instead of deleting it?")) return;
                      onChange(specs.map((item) => item.id === spec.id ? { ...item, isActive: false } : item));
                      return;
                    }
                    if (!window.confirm("Remove this unused specification?")) return;
                    onChange(specs.filter((item) => item.id !== spec.id));
                  }}>Remove</button>
                </>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SizeSection({ sizes, readOnly, listingCount, onChange }: { sizes: SizeConfig[]; readOnly: boolean; listingCount: number; onChange: (sizes: SizeConfig[]) => void }) {
  function patch(id: string, partial: Partial<SizeConfig>) {
    onChange(sizes.map((size) => {
      if (size.id !== id) return partial.isDefault ? { ...size, isDefault: false } : size;
      const next = { ...size, ...partial };
      next.area = calcArea(next.length, next.height, next.unit);
      return next;
    }));
  }
  return (
    <section className={`${cardClass} p-6 space-y-4`}>
      <div className="flex items-center justify-between">
        <h3 className="font-title text-title-md">Size Configuration (Branding Dimensions)</h3>
        {!readOnly ? <button type="button" className={btnPrimary} onClick={() => onChange([...sizes, emptySize(sizes.length + 1)])}>+ Add Size</button> : null}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead><tr>{["Size Name", "Length", "Height", "Unit", "Area", "Default", "Actions"].map((head) => <th key={head} className={tableHeadClass}>{head}</th>)}</tr></thead>
          <tbody>
            {sizes.map((size) => (
              <tr key={size.id} className="border-t border-border">
                <td className="py-2 px-2"><input disabled={readOnly} value={size.name} onChange={(event) => patch(size.id, { name: event.target.value })} className={fieldClass} /></td>
                <td className="py-2 px-2"><input disabled={readOnly} type="number" value={size.length ?? ""} onChange={(event) => patch(size.id, { length: event.target.value === "" ? null : Number(event.target.value) })} className={fieldClass} /></td>
                <td className="py-2 px-2"><input disabled={readOnly} type="number" value={size.height ?? ""} onChange={(event) => patch(size.id, { height: event.target.value === "" ? null : Number(event.target.value) })} className={fieldClass} /></td>
                <td className="py-2 px-2">
                  <select disabled={readOnly} value={size.unit} onChange={(event) => patch(size.id, { unit: event.target.value as SizeConfig["unit"] })} className={fieldClass}>
                    {SIZE_UNITS.map((unit) => <option key={unit} value={unit}>{unit}</option>)}
                  </select>
                </td>
                <td className="py-2 px-2 font-body text-body-sm">{size.area ?? "—"} {areaLabel(size.unit)}</td>
                <td className="py-2 px-2"><input type="radio" disabled={readOnly} checked={size.isDefault} onChange={() => patch(size.id, { isDefault: true })} /></td>
                <td className="py-2 px-2">
                  {!readOnly ? (
                    <div className="flex gap-1">
                      <button type="button" className={btnTable} onClick={() => onChange([...sizes, { ...size, id: newId("size"), name: `${size.name} Copy`, isDefault: false }])}>Duplicate</button>
                      <button type="button" className={btnTable} onClick={() => patch(size.id, { isActive: !size.isActive })}>{size.isActive ? "Deactivate" : "Activate"}</button>
                      <button type="button" className={btnTable} onClick={() => {
                        if (listingCount > 0) {
                          if (!window.confirm("This size may already be saved on listings. Deactivate it instead of deleting it?")) return;
                          onChange(sizes.map((item) => item.id === size.id ? { ...item, isActive: false } : item));
                          return;
                        }
                        if (!window.confirm("Remove this unused size?")) return;
                        onChange(sizes.filter((item) => item.id !== size.id));
                      }}>Remove</button>
                    </div>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
