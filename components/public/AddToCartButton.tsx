"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function AddToCartButton({ listingId }: { listingId: string }) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function add() {
    const response = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ listingId, durationMonths: 1 }),
    });
    if (response.status === 401) {
      router.push("/login?next=/cart");
      return;
    }
    setMessage(response.ok ? "Added to campaign bag." : "Unable to add.");
    router.refresh();
  }

  return (
    <div className="space-y-2">
      <button onClick={add} className="h-11 rounded-lg bg-adpinz-yellow px-5 font-button text-button-md text-on-adpinz-yellow">
        Add to Bag
      </button>
      {message ? <p className="font-body text-body-sm text-on-surface-muted">{message}</p> : null}
    </div>
  );
}
