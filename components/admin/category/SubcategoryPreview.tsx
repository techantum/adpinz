"use client";

import { useEffect, useState } from "react";
import { AdminChrome } from "@/components/portal/AdminChrome";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { CategoryBanner } from "@/components/admin/category/CategoryBanner";
import { btnPrimary, btnSecondary, cardClass } from "@/components/portal/buttons";
import { parseConfig, unitLabel, type SubcategoryConfig } from "@/lib/catalog-config";

export function SubcategoryPreview({ subcategoryId }: { subcategoryId: string }) {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    void fetch(`/api/admin/subcategories/${subcategoryId}`)
      .then((response) => response.json())
      .then((payload) => {
        if (payload.error) setError(payload.error);
        else setData(payload);
      });
  }, [subcategoryId]);

  const config: SubcategoryConfig = parseConfig(data?.config);
  const specs = [...config.specifications, ...config.additionalSpecifications].filter((item) => item.isActive);

  return (
    <ScreenPage>
      <AdminChrome title="Subcategory Preview">
        <CategoryBanner title="Configuration Preview" subtitle="Review the saved subcategory before partners create listings." icon="visibility" />
        {error ? <p className="text-danger font-body text-body-sm">{error}</p> : null}
        {!data ? <p className="font-body text-body-sm">Loading preview...</p> : (
          <div className="space-y-6">
            <section className={`${cardClass} p-6 space-y-2`}>
              <h3 className="font-title text-title-md">{data.name}</h3>
              <p className="font-body text-body-sm text-on-surface-muted">{data.categoryName} · {data.code} · {data.status}</p>
              <p className="font-body text-body-sm">{data.description}</p>
            </section>
            <section className={`${cardClass} p-6 space-y-3`}>
              <h3 className="font-title text-title-md">Expected Partner listing form</h3>
              {specs.map((spec) => (
                <div key={spec.id} className="border border-border rounded p-3">
                  <p className="font-label text-label-md">{spec.name}{spec.required ? " *" : ""} · {spec.fieldType}</p>
                  {spec.options.length ? <p className="font-body text-body-sm text-on-surface-muted">Options: {spec.options.filter((option) => option.isActive).map((option) => option.label).join(", ")}</p> : null}
                </div>
              ))}
            </section>
            <section className={`${cardClass} p-6 space-y-3`}>
              <h3 className="font-title text-title-md">Branding panels, sizes, materials, inclusions</h3>
              {config.panels.map((panel) => (
                <div key={panel.id} className="border border-border rounded p-3 space-y-1">
                  <p className="font-label text-label-md">{panel.name}</p>
                  <p className="font-body text-body-sm">{panel.description}</p>
                  <p className="font-body text-body-sm">Sizes: {config.sizes.filter((size) => panel.sizeIds.includes(size.id) || size.panelId === panel.id).map((size) => `${size.name} ${size.length ?? ""}×${size.height ?? ""} ${unitLabel(size.unit)}`).join(", ")}</p>
                </div>
              ))}
              <p className="font-body text-body-sm">Materials: {(data.materials || []).filter((item: any) => config.materialIds.includes(item.id)).map((item: any) => item.name).join(", ") || "—"}</p>
              <p className="font-body text-body-sm">Inclusions: {(data.inclusions || []).filter((item: any) => config.inclusionIds.includes(item.id)).map((item: any) => item.name).join(", ") || "—"}</p>
            </section>
            <section className={`${cardClass} p-6 space-y-3`}>
              <h3 className="font-title text-title-md">Reference media</h3>
              <div className="grid grid-cols-3 gap-3">
                {config.media.map((item) => item.kind === "IMAGE" ? <img key={item.id} src={item.path} alt={item.altText || item.title} className="h-28 w-full object-cover rounded" /> : <video key={item.id} src={item.path} className="h-28 w-full rounded" controls />)}
              </div>
            </section>
            <div className="flex justify-end gap-3">
              <a href="/admin/catalog" className={btnSecondary}>Back to Categories</a>
              <a href={`/admin/catalog/subcategories/${subcategoryId}/edit`} className={btnPrimary}>Edit Configuration</a>
            </div>
          </div>
        )}
      </AdminChrome>
    </ScreenPage>
  );
}
