"use client";

import { useId, useState } from "react";
import { Icon } from "./Icon";

export function ImageUpload({
  label,
  name,
  defaultPreview,
}: {
  label: string;
  name: string;
  defaultPreview?: string;
}) {
  const id = useId();
  const [preview, setPreview] = useState(defaultPreview || "");

  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer flex-col gap-2 rounded-md border border-dashed border-border bg-surface-subtle p-4"
    >
      <span className="font-label text-label-md text-on-surface">{label}</span>
      <span className="inline-flex items-center gap-2 font-body text-body-sm text-on-surface-muted">
        <Icon name="upload" className="text-[18px]" />
        Upload image
      </span>
      <input
        id={id}
        name={name}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (!file) return;
          setPreview(URL.createObjectURL(file));
        }}
      />
      {preview ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={preview}
          alt={`${label} preview`}
          className="h-28 w-full rounded object-cover border border-border"
        />
      ) : null}
    </label>
  );
}
