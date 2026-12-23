import { z } from "zod";
import { auth } from "@/auth";
import { hasAssignedRole } from "@/lib/guards";
import { prisma } from "@/lib/prisma";
import { logAuthActivity } from "@/lib/activity";
import { portalBase } from "@/lib/portal";

const schema = z.object({
  name: z.string().min(2),
  companyName: z.string().optional(),
  city: z.string().min(2),
  terms: z.literal(true),
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (!(await hasAssignedRole(session.user.id, ["advertiser", "agency"]))) {
    return Response.json({ error: "Customer role required." }, { status: 403 });
  }
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return Response.json({ error: "Enter your name, city, and accept the terms to continue." }, { status: 400 });
  }

  const user = await prisma.user.update({
    where: { id: session.user.id },
    data: {
      name: parsed.data.name,
      companyName: parsed.data.companyName || null,
      city: parsed.data.city,
      termsAcceptedAt: new Date(),
      onboardingStatus: "COMPLETE",
    },
  });

  await prisma.customer.upsert({
    where: { userId: user.id },
    update: {
      name: parsed.data.name,
      company: parsed.data.companyName || null,
      city: parsed.data.city,
      email: user.email,
    },
    create: {
      userId: user.id,
      name: parsed.data.name,
      company: parsed.data.companyName || null,
      city: parsed.data.city,
      email: user.email,
    },
  });

  await logAuthActivity({
    userId: user.id,
    email: user.email,
    action: "CUSTOMER_ONBOARDING_COMPLETED",
  });

  const host = request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") || (process.env.NODE_ENV === "production" ? "https" : "http");
  return Response.json({ ok: true, href: `${portalBase("customer", host, proto)}/dashboard` });
}
