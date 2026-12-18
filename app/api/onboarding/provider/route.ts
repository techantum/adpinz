import { z } from "zod";
import { Prisma } from "@prisma/client";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { logAuthActivity } from "@/lib/activity";

const schema = z.object({
  contactName: z.string().min(2),
  companyName: z.string().min(2),
  primaryCategory: z.string().min(2),
  city: z.string().min(2),
  terms: z.literal(true),
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return Response.json({ error: "Complete the business details and accept the terms to continue." }, { status: 400 });
  }

  const settings = await prisma.platformSetting.findUnique({ where: { id: "default" } });
  const user = await prisma.user.update({
    where: { id: session.user.id },
    data: {
      name: parsed.data.contactName,
      companyName: parsed.data.companyName,
      city: parsed.data.city,
      termsAcceptedAt: new Date(),
      onboardingStatus: "COMPLETE",
    },
  });

  const provider = await prisma.serviceProvider.upsert({
    where: { userId: user.id },
    update: {
      contactName: parsed.data.contactName,
      companyName: parsed.data.companyName,
      primaryCategory: parsed.data.primaryCategory,
      city: parsed.data.city,
      onboardingStatus: "PROFILE_INCOMPLETE",
    },
    create: {
      userId: user.id,
      contactName: parsed.data.contactName,
      companyName: parsed.data.companyName,
      primaryCategory: parsed.data.primaryCategory,
      gstNumber: "",
      address: "",
      city: parsed.data.city,
      commissionRate: settings?.defaultCommission || new Prisma.Decimal(12),
      kycStatus: "PENDING",
      onboardingStatus: "PROFILE_INCOMPLETE",
    },
  });

  await prisma.providerMembership.upsert({
    where: { providerId_userId: { providerId: provider.id, userId: user.id } },
    update: { roleTitle: "Owner / Admin", status: "ACTIVE" },
    create: { providerId: provider.id, userId: user.id, roleTitle: "Owner / Admin" },
  });

  await logAuthActivity({
    userId: user.id,
    email: user.email,
    action: "PROVIDER_ONBOARDING_STARTED",
    detail: parsed.data.companyName,
  });

  return Response.json({ ok: true, href: "/provider/dashboard" });
}
