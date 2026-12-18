"use client";

import { useCallback, useEffect, useState } from "react";
import { inr } from "@/lib/format";
import { MobileGate } from "@/components/auth/MobileGate";

type CartItem = {
  id: string;
  title: string;
  city: string;
  durationMonths: number;
  price: number;
  image: string;
};

export function CartClient({ phone, gstRate = 18 }: { phone: string | null; gstRate?: number }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [campaignName, setCampaignName] = useState("Q1 Brand Awareness");
  const [brandName, setBrandName] = useState("FinEdge Wealth");
  const [method, setMethod] = useState<"UPI" | "CARD" | "NETBANKING" | "PO_NEFT">("UPI");
  const [result, setResult] = useState<Record<string, string | number> | null>(null);
  const [error, setError] = useState("");
  const [gateOpen, setGateOpen] = useState(false);

  async function load() {
    const response = await fetch("/api/cart");
    if (response.status === 401) {
      window.location.href = "/login?next=/cart";
      return;
    }
    setItems(await response.json());
  }

  useEffect(() => {
    load();
  }, []);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.durationMonths, 0);
  const gst = Math.round(subtotal * (gstRate / 100));

  const checkout = useCallback(async () => {
    setError("");
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ campaignName, brandName, paymentMethod: method }),
    });
    const payload = await response.json();
    if (payload.code === "STEP_UP_REQUIRED" || payload.code === "PHONE_REQUIRED") {
      setGateOpen(true);
      return;
    }
    if (!response.ok) {
      setError(payload.error || "Checkout failed.");
      return;
    }
    setResult(payload);
    setItems([]);
  }, [brandName, campaignName, method, phone]);

  return (
    <main className="mx-auto max-w-[1100px] space-y-6 px-4 py-8">
      <h1 className="font-headline text-headline-lg">Campaign Cart</h1>
      {items.map((item) => (
        <div key={item.id} className="flex gap-4 rounded-xl border border-border bg-surface p-4">
          <img src={item.image} alt={item.title} className="h-20 w-28 rounded object-cover" />
          <div className="flex-1">
            <p className="font-title text-title-md">{item.title}</p>
            <p className="font-body text-body-sm text-on-surface-muted">{item.city}</p>
            <label className="mt-2 block font-label text-label-sm">
              Duration
              <select
                value={item.durationMonths}
                onChange={async (event) => {
                  await fetch("/api/cart", {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ id: item.id, durationMonths: Number(event.target.value) }),
                  });
                  load();
                }}
                className="ml-2 h-9 rounded border border-border px-2"
              >
                {[1, 3, 6].map((months) => (
                  <option key={months} value={months}>
                    {months} month{months > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p className="font-title tabular-nums">{inr(item.price * item.durationMonths)}</p>
        </div>
      ))}

      <div className="rounded-xl border border-border bg-surface p-5">
        <p>Subtotal: {inr(subtotal)}</p>
        <p>
          GST {gstRate}%: {inr(gst)}
        </p>
        <p className="font-title text-title-md">Total: {inr(subtotal + gst)}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <input value={campaignName} onChange={(event) => setCampaignName(event.target.value)} className="h-11 rounded border border-border px-3" />
        <input value={brandName} onChange={(event) => setBrandName(event.target.value)} className="h-11 rounded border border-border px-3" />
      </div>
      <div className="flex flex-wrap gap-2">
        {(["UPI", "CARD", "NETBANKING", "PO_NEFT"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setMethod(value)}
            className={`h-10 rounded px-4 font-button ${method === value ? "bg-adpinz-yellow" : "border border-border bg-surface"}`}
          >
            {value}
          </button>
        ))}
      </div>
      {error ? <p className="text-danger">{error}</p> : null}
      <button onClick={checkout} className="h-11 rounded-lg bg-adpinz-yellow px-5 font-button text-on-adpinz-yellow">
        Confirm Booking
      </button>

      {result ? (
        <div className="rounded-xl border border-border bg-surface p-5">
          <h2 className="font-headline text-headline-md">Booking completed</h2>
          <p>Transaction ID: {result.transactionId}</p>
          <p>GST Invoice: {result.invoiceNumber}</p>
          <p>Campaign: {result.campaignName}</p>
          <p>Amount: {inr(Number(result.amount))}</p>
        </div>
      ) : null}

      <MobileGate open={gateOpen} onClose={() => setGateOpen(false)} onVerified={() => { setGateOpen(false); checkout(); }} />
    </main>
  );
}
