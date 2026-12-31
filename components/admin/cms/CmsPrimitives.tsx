"use client";

import { ReactNode, useRef, useState } from "react";
import { btnPrimary, btnSecondary, btnTable, cardClass, fieldClass } from "@/components/portal/buttons";
import { humanLabel, isIconKey, isImageKey } from "@/components/admin/cms/cms-sections";

export type MasterOpt = { id: string; label: string; value: string };

export async function uploadCmsImage(file: File): Promise<string> {
  const data = new FormData();
  data.set("file", file);
  const response = await fetch("/api/upload", { method: "POST", body: data });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error || "Image upload failed.");
  return String(payload.path || "");
}

export function AccordionSection({
  icon,
  title,
  subtitle,
  summary,
  open,
  onToggle,
  action,
  children,
}: {
  icon: string;
  title: string;
  subtitle?: string;
  summary?: string;
  open: boolean;
  onToggle: () => void;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className={`${cardClass} overflow-hidden transition-colors`}>
      <div className="px-5 py-3.5 flex items-center justify-between gap-3 bg-surface hover:bg-surface-subtle/40 transition-colors">
        <button
          type="button"
          onClick={onToggle}
          className="flex items-center gap-3 min-w-0 flex-1 text-left"
          aria-expanded={open}
        >
          <span className="w-8 h-8 rounded-lg bg-adpinz-yellow-soft border border-adpinz-yellow/40 text-on-adpinz-yellow inline-flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[18px]">{icon}</span>
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="font-title text-title-md text-on-surface leading-tight">{title}</h3>
            {subtitle && open ? (
              <p className="font-body text-caption text-on-surface-muted mt-0.5 truncate">{subtitle}</p>
            ) : null}
          </div>
          {!open && summary ? (
            <span className="hidden md:inline-block font-body text-caption text-on-surface-muted truncate max-w-[360px] mr-2">
              {summary}
            </span>
          ) : null}
        </button>

        <div className="flex items-center gap-2 shrink-0">
          {action}
          <button
            type="button"
            onClick={onToggle}
            aria-label={open ? `Collapse ${title}` : `Expand ${title}`}
            className="w-8 h-8 rounded-md hover:bg-surface-subtle inline-flex items-center justify-center text-on-surface-muted"
          >
            <span
              className={`material-symbols-outlined text-[20px] transition-transform duration-150 ${
                open ? "rotate-180" : ""
              }`}
            >
              keyboard_arrow_down
            </span>
          </button>
        </div>
      </div>

      {open ? <div className="px-5 pb-5 pt-4 border-t border-border-subtle space-y-4">{children}</div> : null}
    </section>
  );
}

export function IconFieldCompact({
  label,
  value,
  icons,
  onChange,
}: {
  label: string;
  value: string;
  icons: MasterOpt[];
  onChange: (next: string) => void;
}) {
  return (
    <div className="space-y-1">
      <span className="font-label text-label-sm text-on-surface">{label}</span>
      <div className="flex items-center gap-2">
        <span className="w-10 h-10 rounded-md border border-border bg-adpinz-yellow-soft text-on-adpinz-yellow inline-flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-[20px]">{value || "category"}</span>
        </span>
        <select
          value={icons.some((i) => i.value === value) ? value : ""}
          onChange={(e) => {
            if (e.target.value) onChange(e.target.value);
          }}
          className={`${fieldClass} flex-1 min-w-[140px]`}
        >
          <option value="">Pick icon…</option>
          {icons.map((opt) => (
            <option key={opt.id} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="symbol_name"
          className={`${fieldClass} w-32`}
        />
      </div>
    </div>
  );
}

export function MediaAssetCard({
  label,
  imageValue,
  onImageChange,
  captionValue,
  onCaptionChange,
  altValue,
  onAltChange,
  badgeValue,
  onBadgeChange,
  darkBackdrop,
  onError,
}: {
  label: string;
  imageValue: string;
  onImageChange: (next: string) => void;
  captionValue?: string;
  onCaptionChange?: (next: string) => void;
  altValue?: string;
  onAltChange?: (next: string) => void;
  badgeValue?: string;
  onBadgeChange?: (next: string) => void;
  darkBackdrop?: boolean;
  onError: (msg: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [editingUrl, setEditingUrl] = useState(false);

  async function handleFile(file?: File) {
    if (!file) return;
    setUploading(true);
    try {
      const path = await uploadCmsImage(file);
      onImageChange(path);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  }

  const hasSideFields = Boolean(onCaptionChange || onAltChange || onBadgeChange);

  return (
    <div className="rounded-lg border border-border bg-surface-subtle/30 p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-label text-label-sm text-on-surface">{label}</span>
        <button
          type="button"
          onClick={() => setEditingUrl((v) => !v)}
          className="font-label text-caption text-on-surface-muted hover:text-on-surface"
        >
          {editingUrl ? "Hide URL" : "Edit URL"}
        </button>
      </div>

      <div className={hasSideFields ? "grid sm:grid-cols-[190px_minmax(0,1fr)] gap-3.5 items-start" : "space-y-2.5"}>
        <div
          className={`relative h-32 rounded-lg border border-border overflow-hidden flex items-center justify-center ${
            darkBackdrop ? "bg-sidebar-bg" : "bg-surface"
          }`}
        >
          {imageValue ? (
            <img
              src={imageValue}
              alt={altValue || label}
              className={`h-full w-full ${darkBackdrop ? "object-contain p-3" : "object-cover"}`}
            />
          ) : (
            <div className="flex flex-col items-center gap-1 text-on-surface-muted">
              <span className="material-symbols-outlined text-[24px]">image</span>
              <span className="font-label text-caption">No image</span>
            </div>
          )}

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/svg+xml"
            disabled={uploading}
            onChange={(e) => {
              void handleFile(e.target.files?.[0]);
              e.target.value = "";
            }}
            className="sr-only"
          />

          <div className="absolute top-2 right-2 flex items-center gap-1">
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              title="Upload new image"
              className="w-7 h-7 rounded-md bg-surface/95 hover:bg-adpinz-yellow text-on-surface border border-border shadow-sm inline-flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-[15px]">
                {uploading ? "hourglass_top" : "edit"}
              </span>
            </button>
            {imageValue ? (
              <button
                type="button"
                onClick={() => onImageChange("")}
                title="Remove image"
                className="w-7 h-7 rounded-md bg-surface/95 hover:bg-danger hover:text-white text-on-surface border border-border shadow-sm inline-flex items-center justify-center transition-colors"
              >
                <span className="material-symbols-outlined text-[15px]">delete</span>
              </button>
            ) : null}
          </div>
        </div>

        {hasSideFields ? (
          <div className="space-y-2.5">
            {onCaptionChange ? (
              <label className="block space-y-1">
                <span className="font-label text-caption text-on-surface-muted">Caption</span>
                <input
                  value={captionValue || ""}
                  onChange={(e) => onCaptionChange(e.target.value)}
                  placeholder="Short overlay caption"
                  className={fieldClass}
                />
              </label>
            ) : null}
            {onAltChange ? (
              <label className="block space-y-1">
                <span className="font-label text-caption text-on-surface-muted">Alt Text</span>
                <input
                  value={altValue || ""}
                  onChange={(e) => onAltChange(e.target.value)}
                  placeholder="Accessible description for SEO"
                  className={fieldClass}
                />
              </label>
            ) : null}
            {onBadgeChange ? (
              <label className="block space-y-1">
                <span className="font-label text-caption text-on-surface-muted">Badge Label</span>
                <input
                  value={badgeValue || ""}
                  onChange={(e) => onBadgeChange(e.target.value)}
                  placeholder="e.g., DOOH · 3D LED"
                  className={fieldClass}
                />
              </label>
            ) : null}
          </div>
        ) : null}
      </div>

      {editingUrl ? (
        <input
          value={imageValue}
          onChange={(e) => onImageChange(e.target.value)}
          placeholder="/uploads/... or https://..."
          className={fieldClass}
        />
      ) : null}
    </div>
  );
}

type ItemRow = Record<string, unknown>;

export function RepeatableItemsTable({
  items,
  icons,
  onChange,
  onError,
  editingIndex,
  setEditingIndex,
}: {
  items: ItemRow[];
  icons: MasterOpt[];
  onChange: (next: ItemRow[]) => void;
  onError: (msg: string) => void;
  editingIndex: number | null;
  setEditingIndex: (idx: number | null) => void;
}) {
  const sampleKeys = items[0] ? Object.keys(items[0]).filter((k) => k !== "active") : ["title", "description"];
  const iconKey = sampleKeys.find((k) => isIconKey(k));
  const titleKey =
    sampleKeys.find((k) => /^(title|label|name|heading)$/i.test(k)) ||
    sampleKeys.find((k) => !isIconKey(k) && !isImageKey(k));
  const descKey = sampleKeys.find(
    (k) => k !== titleKey && k !== iconKey && /^(subtitle|description|href|url|text|summary)$/i.test(k)
  );

  function updateRow(idx: number, patch: ItemRow) {
    onChange(items.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  }

  function moveRow(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    onChange(copy);
    if (editingIndex === idx) setEditingIndex(target);
  }

  function removeRow(idx: number) {
    onChange(items.filter((_, i) => i !== idx));
    if (editingIndex === idx) setEditingIndex(null);
  }

  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border py-8 text-center text-on-surface-muted font-body text-body-sm">
        No items yet. Click <strong>+ Add Item</strong> to create one.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-surface-subtle border-b border-border text-caption font-label text-on-surface-muted">
            <th className="px-3 py-2.5 w-14">#</th>
            {iconKey ? <th className="px-3 py-2.5 w-16">Icon</th> : null}
            {titleKey ? <th className="px-3 py-2.5">{humanLabel(titleKey)}</th> : null}
            {descKey ? <th className="px-3 py-2.5">{humanLabel(descKey)}</th> : null}
            <th className="px-3 py-2.5 w-28">Status</th>
            <th className="px-3 py-2.5 w-32 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle">
          {items.map((row, idx) => {
            const isActive = row.active !== false;
            const isEditing = editingIndex === idx;
            const colCount = 3 + (iconKey ? 1 : 0) + (titleKey ? 1 : 0) + (descKey ? 1 : 0);

            return (
              <FragmentRow key={idx}>
                <tr className={`transition-colors ${isEditing ? "bg-adpinz-yellow-soft/35" : "hover:bg-surface-subtle/40"}`}>
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 text-on-surface-muted">
                      <div className="flex flex-col">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveRow(idx, -1)}
                          className="leading-none hover:text-on-surface disabled:opacity-25"
                          title="Move up"
                        >
                          <span className="material-symbols-outlined text-[14px]">keyboard_arrow_up</span>
                        </button>
                        <button
                          type="button"
                          disabled={idx === items.length - 1}
                          onClick={() => moveRow(idx, 1)}
                          className="leading-none hover:text-on-surface disabled:opacity-25"
                          title="Move down"
                        >
                          <span className="material-symbols-outlined text-[14px]">keyboard_arrow_down</span>
                        </button>
                      </div>
                      <span className="font-label text-label-sm tabular-nums">{idx + 1}</span>
                    </div>
                  </td>

                  {iconKey ? (
                    <td className="px-3 py-2.5">
                      <span className="w-8 h-8 rounded-md bg-adpinz-yellow-soft border border-adpinz-yellow/40 text-on-adpinz-yellow inline-flex items-center justify-center">
                        <span className="material-symbols-outlined text-[18px]">
                          {String(row[iconKey] || "verified")}
                        </span>
                      </span>
                    </td>
                  ) : null}

                  {titleKey ? (
                    <td className="px-3 py-2.5 font-label text-label-md text-on-surface">
                      {String(row[titleKey] || "Untitled")}
                    </td>
                  ) : null}

                  {descKey ? (
                    <td className="px-3 py-2.5 font-body text-body-sm text-on-surface-muted max-w-md truncate">
                      {String(row[descKey] || "—")}
                    </td>
                  ) : null}

                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={isActive}
                      onClick={() => updateRow(idx, { active: !isActive })}
                      className="inline-flex items-center gap-2"
                    >
                      <span
                        className={`w-9 h-5 rounded-full p-0.5 transition-colors inline-flex items-center ${
                          isActive ? "bg-success justify-end" : "bg-border justify-start"
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full bg-white shadow-sm" />
                      </span>
                      <span className="font-label text-caption text-on-surface-muted">
                        {isActive ? "Active" : "Hidden"}
                      </span>
                    </button>
                  </td>

                  <td className="px-3 py-2.5 whitespace-nowrap text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setEditingIndex(isEditing ? null : idx)}
                        className="w-8 h-8 rounded-md hover:bg-surface-subtle inline-flex items-center justify-center text-on-surface"
                        title={isEditing ? "Done editing" : "Edit item"}
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          {isEditing ? "check" : "edit"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => removeRow(idx)}
                        className="w-8 h-8 rounded-md hover:bg-danger/10 inline-flex items-center justify-center text-danger"
                        title="Delete item"
                      >
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>

                {isEditing ? (
                  <tr className="bg-surface-subtle/60">
                    <td colSpan={colCount} className="p-4">
                      <div className="grid md:grid-cols-2 gap-3">
                        {Object.entries(row)
                          .filter(([k]) => k !== "active")
                          .map(([subKey, subVal]) =>
                            isIconKey(subKey) ? (
                              <div key={subKey} className="md:col-span-2">
                                <IconFieldCompact
                                  label={humanLabel(subKey)}
                                  value={String(subVal || "")}
                                  icons={icons}
                                  onChange={(next) => updateRow(idx, { [subKey]: next })}
                                />
                              </div>
                            ) : isImageKey(subKey) ? (
                              <div key={subKey} className="md:col-span-2">
                                <MediaAssetCard
                                  label={humanLabel(subKey)}
                                  imageValue={String(subVal || "")}
                                  onImageChange={(next) => updateRow(idx, { [subKey]: next })}
                                  onError={onError}
                                />
                              </div>
                            ) : (
                              <label key={subKey} className="space-y-1">
                                <span className="font-label text-caption text-on-surface-muted">
                                  {humanLabel(subKey)}
                                </span>
                                <input
                                  value={String(subVal || "")}
                                  onChange={(e) => updateRow(idx, { [subKey]: e.target.value })}
                                  className={fieldClass}
                                />
                              </label>
                            )
                          )}
                      </div>
                      <div className="mt-3 flex justify-end">
                        <button type="button" onClick={() => setEditingIndex(null)} className={btnTable}>
                          Done Editing
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : null}
              </FragmentRow>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function FragmentRow({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function AddPageModal({
  open,
  title,
  slug,
  busy,
  onTitleChange,
  onSlugChange,
  onClose,
  onSubmit,
}: {
  open: boolean;
  title: string;
  slug: string;
  busy: boolean;
  onTitleChange: (val: string) => void;
  onSlugChange: (val: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-sidebar-bg/60 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Add custom CMS page"
      onClick={(e) => {
        if (e.target === e.currentTarget && !busy) onClose();
      }}
    >
      <div className="bg-surface border border-border rounded-xl shadow-2xl max-w-md w-full overflow-hidden">
        <div className="px-5 py-4 border-b border-border bg-surface-subtle flex items-center justify-between">
          <h2 className="font-headline text-headline-md">Add Custom Page</h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-md hover:bg-surface inline-flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        <div className="p-5 space-y-4">
          <label className="block space-y-1">
            <span className="font-label text-label-sm">Page Title *</span>
            <input
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="e.g., About Us"
              className={fieldClass}
              autoFocus
            />
          </label>
          <label className="block space-y-1">
            <span className="font-label text-label-sm">URL Slug (optional)</span>
            <input
              value={slug}
              onChange={(e) => onSlugChange(e.target.value)}
              placeholder="Auto-generated from title (e.g., about-us)"
              className={fieldClass}
            />
          </label>
        </div>
        <div className="px-5 py-3.5 border-t border-border bg-surface-subtle flex justify-end gap-2">
          <button type="button" onClick={onClose} disabled={busy} className={btnSecondary}>
            Cancel
          </button>
          <button
            type="button"
            onClick={onSubmit}
            disabled={busy || !title.trim()}
            className={btnPrimary}
          >
            {busy ? "Creating…" : "Create Page"}
          </button>
        </div>
      </div>
    </div>
  );
}
