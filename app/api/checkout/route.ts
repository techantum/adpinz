import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { jsonError, requireUser } from "@/lib/guards";
import { hasValidStepUp } from "@/lib/step-up";
import { cartTotals, fulfillCheckout, resolveCheckoutContext } from "@/lib/checkout";
import { createRazorpayOrder, razorpayConfigured, razorpayPublicKey } from "@/lib/razorpay";

const schema = z.object({
  campaignName: z.string().min(2),
  brandName: z.string().min(2),
  paymentMethod: z.enum(["UPI", "CARD", "NETBANKING", "PO_NEFT"]),
  phone: z.string().nullable().optional(),
});

export async function POST(request: Request) {
  try {
    const sessionUser = await requireUser();
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Complete campaign and payment details." }, { status: 400 });

    const user = await prisma.user.findUnique({ where: { id: sessionUser.id } });
    if (!user) return Response.json({ error: "User not found" }, { status: 404 });

    if (!user.phoneVerifiedAt || !(await hasValidStepUp(user.id))) {
      return Response.json(
        { error: "Verify your mobile number to confirm this booking.", code: user.phoneVerifiedAt ? "STEP_UP_REQUIRED" : "PHONE_REQUIRED" },
        { status: 403 }
      );
    }

    const { items, grandTotal } = await cartTotals(user.id);
    if (!items.length) return Response.json({ error: "Your campaign bag is empty." }, { status: 400 });

    const host = request.headers.get("host");
    const bookingContext = await resolveCheckoutContext(user.id, host, items.map((item) => item.listing.providerId));

    if (parsed.data.paymentMethod === "PO_NEFT") {
      const result = await fulfillCheckout({
        userId: user.id,
        email: user.email,
        campaignName: parsed.data.campaignName,
        brandName: parsed.data.brandName,
        paymentMethod: "PO_NEFT",
        paid: false,
        ...bookingContext,
      });
      return Response.json(result);
    }

    if (!razorpayConfigured()) {
      return Response.json({ error: "Online payments are not configured." }, { status: 503 });
    }

    const order = await createRazorpayOrder(grandTotal, `adp${user.id.slice(-10)}${Date.now().toString().slice(-8)}`, {
      campaignName: parsed.data.campaignName,
      brandName: parsed.data.brandName,
      userId: user.id,
    });

    const intent = await prisma.checkoutIntent.create({
      data: {
        userId: user.id,
        razorpayOrderId: order.orderId,
        campaignName: parsed.data.campaignName,
        brandName: parsed.data.brandName,
        paymentMethod: parsed.data.paymentMethod,
        amount: grandTotal,
      },
    });

    return Response.json({
      razorpay: true,
      orderId: order.orderId,
      amount: grandTotal,
      amountPaise: order.amountPaise,
      currency: order.currency,
      keyId: razorpayPublicKey(),
      intentId: intent.id,
      campaignName: parsed.data.campaignName,
      brandName: parsed.data.brandName,
      email: user.email,
      phone: user.phone,
      name: user.name,
    });
  } catch (error) {
    return jsonError(error);
  }
}
