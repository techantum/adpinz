"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { MobileGate } from "@/components/auth/MobileGate";
import { goToHref } from "@/lib/portal-href";

export function ListingForm({
  genres,
  listing,
}: {
  genres: { id: string; name: string }[];
  listing?: {
    id: string;
    title: string;
    city: string;
    area: string;
    address: string;
    dimensions: string;
    illumination: string;
    pricePerMonth: number;
    genreId: string;
    image?: string;
    status?: string;
  };
}) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [gateOpen, setGateOpen] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const file = form.get("image");
    let imagePath = listing?.image;
    if (file instanceof File && file.size) {
      const upload = new FormData();
      upload.set("file", file);
      const uploaded = await fetch("/api/upload", { method: "POST", body: upload });
      const image = await uploaded.json();
      if (!uploaded.ok) {
        setError(image.error || "Upload failed.");
        return;
      }
      imagePath = image.path;
    }
    if (!imagePath) {
      setError("Upload a listing image.");
      return;
    }
    const response = await fetch("/api/provider/listings", {
      method: listing ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: listing?.id,
        title: form.get("title"),
        city: form.get("city"),
        area: form.get("area"),
        address: form.get("address"),
        dimensions: form.get("dimensions"),
        illumination: form.get("illumination"),
        pricePerMonth: Number(form.get("pricePerMonth")),
        genreId: form.get("genreId"),
        imagePath,
        status: form.get("status") || "ACTIVE",
      }),
    });
    if (!response.ok) {
      const payload = await response.json();
      if (payload.code === "STEP_UP_REQUIRED") {
        setGateOpen(true);
        return;
      }
      setError(payload.error || "Unable to save listing.");
      return;
    }
    goToHref("/provider/hoardings", router.push);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-md border border-border bg-surface p-5 md:grid-cols-2">
      <input name="title" required defaultValue={listing?.title} placeholder="Listing title" className="h-11 rounded border border-border px-3" />
      <select name="genreId" defaultValue={listing?.genreId} className="h-11 rounded border border-border px-3">
        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>
      <input name="city" required defaultValue={listing?.city} placeholder="City" className="h-11 rounded border border-border px-3" />
      <input name="area" required defaultValue={listing?.area} placeholder="Area" className="h-11 rounded border border-border px-3" />
      <input name="address" required defaultValue={listing?.address} placeholder="Address" className="h-11 rounded border border-border px-3 md:col-span-2" />
      <input name="dimensions" required defaultValue={listing?.dimensions} placeholder="Dimensions" className="h-11 rounded border border-border px-3" />
      <input name="illumination" required defaultValue={listing?.illumination} placeholder="Illumination" className="h-11 rounded border border-border px-3" />
      <input name="pricePerMonth" required type="number" defaultValue={listing?.pricePerMonth} placeholder="Monthly price" className="h-11 rounded border border-border px-3" />
      {listing ? (
        <select name="status" defaultValue={listing.status || "ACTIVE"} className="h-11 rounded border border-border px-3">
          <option value="ACTIVE">Active</option>
          <option value="PAUSED">Paused</option>
          <option value="DRAFT">Draft</option>
        </select>
      ) : null}
      <div className="md:col-span-2">
        <ImageUpload label="Listing image" name="image" defaultPreview={listing?.image} />
      </div>
      {error ? <p className="text-danger md:col-span-2">{error}</p> : null}
      <button className="h-11 rounded bg-adpinz-yellow font-button text-on-adpinz-yellow md:col-span-2">
        {listing ? "Save listing" : "Submit for approval"}
      </button>
      <MobileGate open={gateOpen} onClose={() => setGateOpen(false)} onVerified={() => setGateOpen(false)} />
    </form>
  );
}
