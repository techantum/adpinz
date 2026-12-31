"use client";

import { FormEvent, useEffect, useState } from "react";
import { AdminChrome } from "@/components/portal/AdminChrome";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { CategoryBanner, StatusToggle } from "@/components/admin/category/CategoryBanner";
import { btnPrimary, btnSecondary, cardClass, fieldClass } from "@/components/portal/buttons";
import { slugify } from "@/lib/catalog-config";

type FormState = {
  name: string;
  code: string;
  slug: string;
  displayOrder: number;
  description: string;
  icon: string;
  imagePath: string;
  isFeatured: boolean;
  status: string;
};

const EMPTY: FormState = {
  name: "",
  code: "",
  slug: "",
  displayOrder: 1,
  description: "",
  icon: "category",
  imagePath: "",
  isFeatured: false,
  status: "ACTIVE",
};

export function CategoryForm({ categoryId, readOnly = false }: { categoryId?: string; readOnly?: boolean }) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [listingCount, setListingCount] = useState(0);
  const [subcategories, setSubcategories] = useState<{ id: string; name: string; listingCount: number }[]>([]);
  const [iconOptions, setIconOptions] = useState<{ id: string; label: string; value: string }[]>([]);
  const editing = Boolean(categoryId);

  useEffect(() => {
    void fetch("/api/public/master-data?groups=icon")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.byGroup?.icon) setIconOptions(data.byGroup.icon);
      })
      .catch(() => null);
  }, []);

  useEffect(() => {
    if (!categoryId) return;
    void fetch(`/api/admin/categories/${categoryId}`)
      .then((response) => response.json())
      .then((payload) => {
        if (payload.error) {
          setError(payload.error);
          return;
        }
        setForm({
          name: payload.name,
          code: payload.code,
          slug: payload.slug,
          displayOrder: payload.displayOrder,
          description: payload.description || "",
          icon: payload.icon || "category",
          imagePath: payload.imagePath || "",
          isFeatured: Boolean(payload.isFeatured),
          status: payload.status,
        });
        setListingCount(payload.listingCount || 0);
        setSubcategories(payload.subcategories || []);
      });
  }, [categoryId]);

  function patch<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => {
      const next = { ...current, [key]: value };
      if (key === "name" && !editing) next.slug = slugify(String(value));
      if (key === "name" && !current.code) next.code = String(value).replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase();
      return next;
    });
  }

  async function upload(file?: File) {
    if (!file) return;
    const data = new FormData();
    data.set("file", file);
    const response = await fetch("/api/upload", { method: "POST", body: data });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Upload failed.");
      return;
    }
    patch("imagePath", payload.path);
  }

  async function save(status: string) {
    if (readOnly) return;
    setBusy(true);
    setError("");
    if (form.name.trim().length < 2) {
      setError("Category name is required.");
      setBusy(false);
      return;
    }
    if (form.code.trim().length < 2) {
      setError("Category code is required.");
      setBusy(false);
      return;
    }
    const body = { ...form, status, displayOrder: Number(form.displayOrder) };
    const response = await fetch(editing ? `/api/admin/categories/${categoryId}` : "/api/admin/categories", {
      method: editing ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const payload = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(payload.error || "Unable to save category.");
      return;
    }
    window.location.href = "/admin/catalog";
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    await save(form.status === "DRAFT" ? "ACTIVE" : form.status);
  }

  return (
    <ScreenPage>
      <AdminChrome title={editing ? (readOnly ? "View Category" : "Edit Category") : "Add Category"}>
        <p className="font-body text-body-sm text-on-surface-muted">Categories › {editing ? form.name || "Category" : "Add Category"}</p>
        <CategoryBanner title={editing ? (readOnly ? "View Category" : "Edit Category") : "Add New Category"} subtitle="Create a new advertising category for listings." />
        <form onSubmit={(event) => void onSubmit(event)} className="space-y-6">
          <section className={`${cardClass} p-6 space-y-4`}>
            <h3 className="font-title text-title-md inline-flex items-center gap-2"><span className="material-symbols-outlined text-adpinz-yellow">layers</span>Category Details</h3>
            <label className="block space-y-1">
              <span className="font-label text-label-sm">Category Name *</span>
              <input disabled={readOnly} value={form.name} onChange={(event) => patch("name", event.target.value)} placeholder="Enter category name (e.g., Outdoor, Indoor, Digital)" className={fieldClass} />
            </label>
            <div className="grid md:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="font-label text-label-sm">Category Code *</span>
                <input disabled={readOnly} value={form.code} onChange={(event) => patch("code", event.target.value.toUpperCase())} placeholder="e.g., OUT, IN, DIG" className={fieldClass} />
              </label>
              <label className="block space-y-1">
                <span className="font-label text-label-sm">Display Order *</span>
                <input disabled={readOnly} type="number" min={0} value={form.displayOrder} onChange={(event) => patch("displayOrder", Number(event.target.value))} className={fieldClass} />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="font-label text-label-sm">Category Slug *</span>
              <input disabled={readOnly} value={form.slug} onChange={(event) => patch("slug", slugify(event.target.value))} className={fieldClass} />
            </label>
            <label className="block space-y-1">
              <span className="font-label text-label-sm">Description</span>
              <textarea disabled={readOnly} maxLength={300} value={form.description} onChange={(event) => patch("description", event.target.value)} placeholder="Enter category description..." className="w-full min-h-[96px] rounded border border-border bg-surface px-3 py-2 font-body text-body-sm" />
              <span className="font-label text-label-sm text-on-surface-muted">{form.description.length} / 300</span>
            </label>
            <div className="grid md:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="font-label text-label-sm">Category Icon (from Master Data)</span>
                <div className="flex items-center gap-2">
                  <span className="h-10 w-10 rounded border border-border bg-adpinz-yellow-soft text-on-adpinz-yellow inline-flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">{form.icon || "category"}</span>
                  </span>
                  <select disabled={readOnly} value={form.icon} onChange={(event) => patch("icon", event.target.value)} className={fieldClass}>
                    {!iconOptions.some((opt) => opt.value === form.icon) && form.icon ? (
                      <option value={form.icon}>{form.icon}</option>
                    ) : null}
                    {iconOptions.map((opt) => (
                      <option key={opt.id} value={opt.value}>
                        {opt.label} ({opt.value})
                      </option>
                    ))}
                  </select>
                </div>
              </label>
              <label className="block space-y-1">
                <span className="font-label text-label-sm">Category Image</span>
                <input disabled={readOnly} type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => void upload(event.target.files?.[0])} className={fieldClass} />
              </label>
            </div>
            {form.imagePath ? <img src={form.imagePath} alt="" className="h-20 rounded border border-border" /> : null}
          </section>
          <section className={`${cardClass} p-6 space-y-4`}>
            <h3 className="font-title text-title-md inline-flex items-center gap-2"><span className="material-symbols-outlined text-adpinz-yellow">settings</span>Category Settings</h3>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-label text-label-md">Active Category</p>
                <p className="font-body text-body-sm text-on-surface-muted">Category will be visible for listings and selection.</p>
              </div>
              <StatusToggle checked={form.status === "ACTIVE"} onChange={(checked) => patch("status", checked ? "ACTIVE" : "INACTIVE")} />
            </div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-label text-label-md">Featured Category</p>
                <p className="font-body text-body-sm text-on-surface-muted">Show this category as featured on the platform.</p>
              </div>
              <StatusToggle checked={form.isFeatured} onChange={(checked) => patch("isFeatured", checked)} />
            </div>
          </section>
          {editing ? (
            <section className={`${cardClass} p-6 space-y-3`}>
              <h3 className="font-title text-title-md">Associated Subcategories</h3>
              <p className="font-body text-body-sm text-on-surface-muted">{listingCount} listings across {subcategories.length} subcategories.</p>
              <ul className="space-y-2">
                {subcategories.map((item) => (
                  <li key={item.id} className="flex justify-between font-body text-body-sm">
                    <a href={`/admin/catalog/subcategories/${item.id}`} className="underline">{item.name}</a>
                    <span>{item.listingCount} listings</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {error ? <p className="font-body text-body-sm text-danger">{error}</p> : null}
          <div className="flex justify-end gap-3">
            <a href="/admin/catalog" className={btnSecondary}>Cancel</a>
            {!readOnly ? (
              <>
                <button type="button" disabled={busy} className={btnSecondary} onClick={() => void save("DRAFT")}>Save as Draft</button>
                <button type="submit" disabled={busy} className={btnPrimary}>{editing ? "Save Category" : "Create Category"}</button>
              </>
            ) : (
              <a href={`/admin/catalog/${categoryId}/edit`} className={btnPrimary}>Edit Category</a>
            )}
          </div>
        </form>
      </AdminChrome>
    </ScreenPage>
  );
}
