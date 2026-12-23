import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { jsonError, requireUser } from "@/lib/guards";
import { cartTotals, fulfillCheckout, resolveCheckoutContext } from "@/lib/checkout";
import { fetchRazorpayPayment, verifyRazorpaySignature } from "@/lib/razorpay";
import { decimal } from "@/lib/format";

const schema = z.object({
  razorpay_order_id: z.string().min(4),
  razorpay_payment_id: z.string().min(4),
  razorpay_signature: z.string().min(8),
});

export async function POST(request: Request) {
  try {
    const sessionUser = await requireUser();
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Payment confirmation is incomplete." }, { status: 400 });

    const intent = await prisma.checkoutIntent.findUnique({ where: { razorpayOrderId: parsed.data.razorpay_order_id } });
    if (!intent || intent.userId !== sessionUser.id) {
      return Response.json({ error: "Checkout session not found." }, { status: 404 });
    }
    if (intent.status === "PAID" && intent.resultJson) {
      return Response.json(intent.resultJson);
    }

    if (!verifyRazorpaySignature(parsed.data.razorpay_order_id, parsed.data.razorpay_payment_id, parsed.data.razorpay_signature)) {
      return Response.json({ error: "Payment signature could not be verified." }, { status: 400 });
    }

    const payment = await fetchRazorpayPayment(parsed.data.razorpay_payment_id);
    if (payment.order_id !== intent.razorpayOrderId || !["captured", "authorized"].includes(payment.status || "")) {
      return Response.json({ error: "Razorpay has not captured this payment yet." }, { status: 400 });
    }
    if (Math.round(decimal(intent.amount) * 100) !== Number(payment.amount || 0)) {
      return Response.json({ error: "Paid amount does not match the campaign total." }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { id: sessionUser.id } });
    if (!user) return Response.json({ error: "User not found" }, { status: 404 });

    const { items } = await cartTotals(user.id);
    const bookingContext = await resolveCheckoutContext(
      user.id,
      request.headers.get("host"),
      items.map((item) => item.listing.providerId)
    );
    const result = await fulfillCheckout({
      userId: user.id,
      email: user.email,
      campaignName: intent.campaignName,
      brandName: intent.brandName,
      paymentMethod: intent.paymentMethod,
      paid: true,
      transactionPrefix: parsed.data.razorpay_payment_id,
      ...bookingContext,
    });

    await prisma.checkoutIntent.update({
      where: { id: intent.id },
      data: { status: "PAID", resultJson: result },
    });

    return Response.json(result);
  } catch (error) {
    return jsonError(error);
  }
}
