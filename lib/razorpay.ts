import { createHmac, timingSafeEqual } from "crypto";

export function razorpayConfigured() {
  return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}

export function razorpayPublicKey() {
  return process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID || "";
}

function authHeader() {
  const id = process.env.RAZORPAY_KEY_ID || "";
  const secret = process.env.RAZORPAY_KEY_SECRET || "";
  return `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`;
}

export async function createRazorpayOrder(amountInr: number, receipt: string, notes: Record<string, string>) {
  const amount = Math.round(amountInr * 100);
  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: authHeader(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount,
      currency: "INR",
      receipt: receipt.slice(0, 40),
      notes,
    }),
  });
  const payload = (await response.json()) as { id?: string; amount?: number; currency?: string; error?: { description?: string } };
  if (!response.ok || !payload.id) {
    throw Object.assign(new Error(payload.error?.description || "Unable to start Razorpay checkout."), { status: 502 });
  }
  return { orderId: payload.id, amountPaise: payload.amount || amount, currency: payload.currency || "INR" };
}

export async function fetchRazorpayPayment(paymentId: string) {
  const response = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: authHeader() },
  });
  const payload = (await response.json()) as { id?: string; status?: string; order_id?: string; amount?: number; method?: string };
  if (!response.ok || !payload.id) {
    throw Object.assign(new Error("Unable to confirm the Razorpay payment."), { status: 502 });
  }
  return payload;
}

export function verifyRazorpaySignature(orderId: string, paymentId: string, signature: string) {
  const secret = process.env.RAZORPAY_KEY_SECRET || "";
  const expected = createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");
  const left = Buffer.from(expected);
  const right = Buffer.from(signature);
  return left.length === right.length && timingSafeEqual(left, right);
}
