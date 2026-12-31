"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { PartnerChrome } from "@/components/portal/PartnerChrome";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { btnPrimary, btnSecondary, cardClass, fieldClass } from "@/components/portal/buttons";
import { parseConfig, unitLabel, type SpecField, type SubcategoryConfig } from "@/lib/catalog-config";
import { serviceInventoryHref } from "@/lib/service-catalog";

export function DynamicListingForm({ serviceName }: { serviceName: string }) {
  const [payload, setPayload] = useState<any>(null);
  const [genres, setGenres] = useState<{ id: string; name: string; slug?: string; categorySlug: string }[]>([]);
  const [cityOptions, setCityOptions] = useState<{ id: string; label: string; value: string }[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [address, setAddress] = useState("");
  const [price, setPrice] = useState("");
  const [imagePath, setImagePath] = useState("");
  const [panelId, setPanelId] = useState("");
  const [sizeId, setSizeId] = useState("");
  const [materialId, setMaterialId] = useState("");
  const [values, setValues] = useState<Record<string, string>>({});

  useEffect(() => {
    void Promise.all([
      fetch(`/api/catalog/subcategory?name=${encodeURIComponent(serviceName)}`).then((response) => response.json()),
      fetch("/api/provider/portal").then((response) => response.json()),
    ]).then(([sub, portal]) => {
      if (sub.error) setError(sub.error);
      setPayload(sub);
      setGenres((portal.genres || []).map((genre: any) => ({ id: genre.id, name: genre.name, slug: genre.slug, categorySlug: genre.categorySlug || genre.category?.slug })));
      const cities = portal.masterGroups?.city || [];
      setCityOptions(cities);
      if (cities.length) setCity((cur) => cur || cities[0].value);
      const config = parseConfig(sub.config);
      const defaults: Record<string, string> = {};
      [...config.specifications, ...config.additionalSpecifications].forEach((spec) => {
        defaults[spec.fieldKey] = spec.defaultValue || spec.options.find((option) => option.isDefault)?.value || "";
      });
      setValues(defaults);
      setPanelId(config.panels.find((panel) => panel.isDefault)?.id || config.panels[0]?.id || "");
      setSizeId(config.sizes.find((size) => size.isDefault)?.id || config.sizes[0]?.id || "");
      setMaterialId(config.materialIds[0] || "");
    });
  }, [serviceName]);

  const config: SubcategoryConfig = parseConfig(payload?.config);
  const specs = [...config.specifications, ...config.additionalSpecifications].filter((spec) => spec.isActive && spec.showInForm);
  const panel = config.panels.find((item) => item.id === panelId);
  const sizes = config.sizes.filter((size) => size.isActive && (!panel || panel.sizeIds.includes(size.id) || size.panelId === panel.id || !panel.sizeIds.length));
  const selectedSize = sizes.find((size) => size.id === sizeId) || sizes[0];
  const genreId = useMemo(
    () =>
      genres.find((genre) => genre.categorySlug === payload?.category?.slug && (genre as { slug?: string }).slug === payload?.category?.slug)?.id ||
      genres.find((genre) => genre.categorySlug === payload?.category?.slug)?.id ||
      genres[0]?.id ||
      "",
    [genres, payload]
  );

  async function upload(file?: File) {
    if (!file) return;
    const data = new FormData();
    data.set("file", file);
    const response = await fetch("/api/upload", { method: "POST", body: data });
    const body = await response.json();
    if (!response.ok) {
      setError(body.error || "Upload failed.");
      return;
    }
    setImagePath(body.path);
  }

  async function save(status: "DRAFT" | "ACTIVE") {
    setBusy(true);
    setError("");
    for (const spec of specs) {
      if (spec.required && !values[spec.fieldKey]) {
        setError(`${spec.name} is required.`);
        setBusy(false);
        return;
      }
    }
    const dimensions = selectedSize
      ? `${selectedSize.length ?? ""} x ${selectedSize.height ?? ""} ${unitLabel(selectedSize.unit)}`.trim()
      : "Standard";
    const snapshot = {
      subcategoryId: payload.id,
      subcategoryName: payload.name,
      service: payload.name,
      values: Object.fromEntries(specs.map((spec) => [spec.fieldKey, { specId: spec.id, name: spec.name, value: values[spec.fieldKey] || "" }])),
      panel: panel ? { id: panel.id, name: panel.name, description: panel.description } : null,
      size: selectedSize ? { id: selectedSize.id, name: selectedSize.name, length: selectedSize.length, height: selectedSize.height, unit: selectedSize.unit, area: selectedSize.area } : null,
      material: (payload.materials || []).find((item: any) => item.id === materialId) || null,
      inclusions: (payload.inclusions || []).filter((item: any) => (panel?.inclusionIds || config.inclusionIds).includes(item.id)).map((item: any) => ({ id: item.id, name: item.name })),
    };
    const response = await fetch("/api/provider/listings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        city,
        area: area || city,
        address: address || `${area || city}, ${city}`,
        dimensions,
        illumination: "Branding",
        pricePerMonth: Number(price),
        genreId,
        imagePath: imagePath || payload?.coverImagePath || payload?.category?.imagePath || "",
        status,
        subcategoryId: payload.id,
        attributesJson: snapshot,
      }),
    });
    const body = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(body.error || "Unable to save listing.");
      return;
    }
    window.location.href = serviceInventoryHref(serviceName);
  }

  function renderField(spec: SpecField) {
    const value = values[spec.fieldKey] || "";
    const onChange = (next: string) => setValues((current) => ({ ...current, [spec.fieldKey]: next }));
    if (spec.fieldType === "textarea") return <textarea value={value} onChange={(event) => onChange(event.target.value)} className="w-full min-h-[80px] rounded border border-border px-3 py-2" />;
    if (spec.fieldType === "dropdown" || spec.fieldType === "radio") {
      return (
        <select value={value} onChange={(event) => onChange(event.target.value)} className={fieldClass}>
          <option value="">Select</option>
          {spec.options.filter((option) => option.isActive).map((option) => <option key={option.id} value={option.value}>{option.label}</option>)}
        </select>
      );
    }
    if (spec.fieldType === "checkbox" || spec.fieldType === "toggle") {
      return <input type="checkbox" checked={value === "true"} onChange={(event) => onChange(event.target.checked ? "true" : "false")} />;
    }
    const type = spec.fieldType === "number" || spec.fieldType === "decimal" || spec.fieldType === "currency" || spec.fieldType === "measurement" ? "number" : spec.fieldType === "date" ? "date" : spec.fieldType === "url" ? "url" : "text";
    return <input type={type} value={value} min={spec.minValue ?? undefined} max={spec.maxValue ?? undefined} placeholder={spec.placeholder} onChange={(event) => onChange(event.target.value)} className={fieldClass} />;
  }

  return (
    <ScreenPage>
      <PartnerChrome title={`Add ${serviceName}`} subtitle="Enter actual inventory using the Super Admin subcategory configuration.">
        {!payload?.availableForListings && payload ? <p className="font-body text-body-sm text-danger">This subcategory is not available for new listings.</p> : null}
        <form className="space-y-6" onSubmit={(event: FormEvent) => { event.preventDefault(); void save("ACTIVE"); }}>
          <section className={`${cardClass} p-6 grid md:grid-cols-2 gap-4`}>
            <label className="space-y-1 md:col-span-2"><span className="font-label text-label-sm">Listing title *</span><input value={title} onChange={(event) => setTitle(event.target.value)} className={fieldClass} /></label>
            <label className="space-y-1"><span className="font-label text-label-sm">City *</span>
              <select required value={city} onChange={(event) => setCity(event.target.value)} className={fieldClass}>
                <option value="">Select City</option>
                {cityOptions.map((opt) => (
                  <option key={opt.id} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </label>
            <label className="space-y-1"><span className="font-label text-label-sm">Area *</span><input value={area} onChange={(event) => setArea(event.target.value)} className={fieldClass} /></label>
            <label className="space-y-1 md:col-span-2"><span className="font-label text-label-sm">Address</span><input value={address} onChange={(event) => setAddress(event.target.value)} className={fieldClass} /></label>
            <label className="space-y-1"><span className="font-label text-label-sm">Monthly rate *</span><input type="number" value={price} onChange={(event) => setPrice(event.target.value)} className={fieldClass} /></label>
            <label className="space-y-1"><span className="font-label text-label-sm">Listing image</span><input type="file" accept="image/*" className={fieldClass} onChange={(event) => void upload(event.target.files?.[0])} /></label>
          </section>
          <section className={`${cardClass} p-6 space-y-4`}>
            <h3 className="font-title text-title-md">Configured specifications</h3>
            {specs.map((spec) => (
              <label key={spec.id} className="block space-y-1">
                <span className="font-label text-label-sm">{spec.name}{spec.required ? " *" : ""}</span>
                {renderField(spec)}
                {spec.helpText ? <span className="font-body text-body-sm text-on-surface-muted">{spec.helpText}</span> : null}
              </label>
            ))}
          </section>
          {config.panels.length ? (
            <section className={`${cardClass} p-6 space-y-4`}>
              <h3 className="font-title text-title-md">Branding panel</h3>
              <div className="flex flex-wrap gap-2">
                {config.panels.filter((item) => item.isActive).map((item) => (
                  <button key={item.id} type="button" className={panelId === item.id ? btnPrimary : btnSecondary} onClick={() => { setPanelId(item.id); setSizeId(config.sizes.find((size) => item.sizeIds.includes(size.id))?.id || ""); }}>{item.name}</button>
                ))}
              </div>
              <label className="block space-y-1"><span className="font-label text-label-sm">Size option</span>
                <select value={sizeId} onChange={(event) => setSizeId(event.target.value)} className={fieldClass}>
                  {sizes.map((size) => <option key={size.id} value={size.id}>{size.name} ({size.length} × {size.height} {unitLabel(size.unit)})</option>)}
                </select>
              </label>
              <label className="block space-y-1"><span className="font-label text-label-sm">Material</span>
                <select value={materialId} onChange={(event) => setMaterialId(event.target.value)} className={fieldClass}>
                  {(payload?.materials || []).filter((item: any) => !panel?.materialIds.length || panel.materialIds.includes(item.id) || config.materialIds.includes(item.id)).map((item: any) => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
              </label>
              <p className="font-body text-body-sm text-on-surface-muted">Includes: {(payload?.inclusions || []).filter((item: any) => (panel?.inclusionIds || []).includes(item.id)).map((item: any) => item.name).join(", ") || "—"}</p>
            </section>
          ) : null}
          {error ? <p className="font-body text-body-sm text-danger">{error}</p> : null}
          <div className="flex justify-end gap-3">
            <a href={serviceInventoryHref(serviceName)} className={btnSecondary}>Cancel</a>
            <button type="button" disabled={busy} className={btnSecondary} onClick={() => void save("DRAFT")}>Save as Draft</button>
            <button type="submit" disabled={busy || payload?.availableForListings === false} className={btnPrimary}>Create Listing</button>
          </div>
        </form>
      </PartnerChrome>
    </ScreenPage>
  );
}
