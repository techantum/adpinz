"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ImageUpload } from "@/components/ui/ImageUpload";

export function CmsEditor({
  page,
  branding,
}: {
  page: { id: string; title: string; metaTitle: string; metaDescription: string; footerScripts: string | null; sectionsJson: unknown };
  branding: { phone: string; email: string; address: string; primaryColor: string } | null;
}) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function savePage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "cms",
        id: page.id,
        title: form.get("title"),
        metaTitle: form.get("metaTitle"),
        metaDescription: form.get("metaDescription"),
        footerScripts: form.get("footerScripts"),
        sectionsJson: { heroTitle: form.get("heroTitle"), heroSubtitle: form.get("heroSubtitle") },
        isPublished: true,
      }),
    });
    setMessage("CMS page saved.");
    router.refresh();
  }

  async function saveBranding(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    let logoLightPath: string | undefined;
    const file = form.get("logo");
    if (file instanceof File && file.size) {
      const upload = new FormData();
      upload.set("file", file);
      const response = await fetch("/api/upload", { method: "POST", body: upload });
      const data = await response.json();
      logoLightPath = data.path;
    }
    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "branding",
        phone: form.get("phone"),
        email: form.get("email"),
        address: form.get("address"),
        primaryColor: form.get("primaryColor"),
        logoLightPath,
      }),
    });
    setMessage("Branding saved.");
    router.refresh();
  }

  const sections = (page.sectionsJson || {}) as { heroTitle?: string; heroSubtitle?: string };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={savePage} className="space-y-3 rounded-md border border-border bg-surface p-5">
        <h2 className="font-headline text-headline-md">Home page CMS</h2>
        <input name="title" defaultValue={page.title} className="h-11 w-full rounded border border-border px-3" />
        <input name="metaTitle" defaultValue={page.metaTitle} className="h-11 w-full rounded border border-border px-3" />
        <textarea name="metaDescription" defaultValue={page.metaDescription} className="w-full rounded border border-border px-3 py-2" />
        <input name="heroTitle" defaultValue={sections.heroTitle} className="h-11 w-full rounded border border-border px-3" />
        <textarea name="heroSubtitle" defaultValue={sections.heroSubtitle} className="w-full rounded border border-border px-3 py-2" />
        <textarea name="footerScripts" defaultValue={page.footerScripts || ""} className="w-full rounded border border-border px-3 py-2 font-mono text-body-sm" />
        <button className="h-10 rounded bg-adpinz-yellow px-4 font-button">Save page</button>
      </form>
      <form onSubmit={saveBranding} className="space-y-3 rounded-md border border-border bg-surface p-5">
        <h2 className="font-headline text-headline-md">Branding</h2>
        <input name="phone" defaultValue={branding?.phone} className="h-11 w-full rounded border border-border px-3" />
        <input name="email" defaultValue={branding?.email} className="h-11 w-full rounded border border-border px-3" />
        <input name="address" defaultValue={branding?.address} className="h-11 w-full rounded border border-border px-3" />
        <input name="primaryColor" defaultValue={branding?.primaryColor} className="h-11 w-full rounded border border-border px-3" />
        <ImageUpload label="Header logo" name="logo" />
        <button className="h-10 rounded bg-adpinz-yellow px-4 font-button">Save branding</button>
      </form>
      {message ? <p>{message}</p> : null}
    </div>
  );
}
