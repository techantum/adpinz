import { z } from "zod";
import { Prisma } from "@prisma/client";
import { auth } from "@/auth";
import { hasAssignedRole } from "@/lib/guards";
import { prisma } from "@/lib/prisma";
import { logAuthActivity } from "@/lib/activity";
import { uniqueProviderSlug } from "@/lib/provider-slug";
import { nextPartnerCode } from "@/lib/codes";
import { partnerOrigin } from "@/lib/portal";
import { logAudit } from "@/lib/audit";

const schema = z.object({
  contactName: z.string().min(2),
  companyName: z.string().min(2),
  primaryCategory: z.union([z.string().min(2), z.array(z.string().min(2)).min(1)]),
  city: z.string().min(2),
  terms: z.literal(true),
});

function selectedCategories(value: string | string[]) {
  const names = Array.isArray(value) ? value : value.split(",");
  return [...new Set(names.map((name) => name.trim()).filter(Boolean))];
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (!(await hasAssignedRole(session.user.id, ["provider"]))) {
    return Response.json({ error: "Provider role required." }, { status: 403 });
  }
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return Response.json({ error: "Complete the business details and accept the terms to continue." }, { status: 400 });
  }

  const categories = selectedCategories(parsed.data.primaryCategory);
  const [allowedGenres, allowedCategories] = await Promise.all([
    prisma.genre.findMany({ where: { isActive: true, providerEnabled: true }, select: { name: true } }),
    prisma.serviceCategory.findMany({ where: { isActive: true }, select: { name: true } }),
  ]);
  const allowed = new Set([...allowedGenres, ...allowedCategories].map((item) => item.name));
  if (!categories.length || categories.some((name) => !allowed.has(name))) {
    return Response.json({ error: "Select at least one advertising category." }, { status: 400 });
  }
  const primaryCategory = categories.join(", ");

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

  const existing = await prisma.serviceProvider.findUnique({ where: { userId: user.id } });
  const slug = existing?.slug || (await uniqueProviderSlug(parsed.data.companyName, existing?.id));
  const provider = await prisma.serviceProvider.upsert({
    where: { userId: user.id },
    update: {
      contactName: parsed.data.contactName,
      companyName: parsed.data.companyName,
      primaryCategory,
      city: parsed.data.city,
      slug,
      partnerCode: existing?.partnerCode || (await nextPartnerCode()),
      onboardingStatus: "PROFILE_INCOMPLETE",
    },
    create: {
      userId: user.id,
      contactName: parsed.data.contactName,
      companyName: parsed.data.companyName,
      slug,
      partnerCode: existing?.partnerCode || (await nextPartnerCode()),
      primaryCategory,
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
  await logAudit({
    actorId: user.id,
    partnerId: provider.id,
    action: existing ? "PARTNER_UPDATED" : "PARTNER_CREATED",
    entityType: "ServiceProvider",
    entityId: provider.id,
    detail: provider.slug,
  });

  const host = request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") || (process.env.NODE_ENV === "production" ? "https" : "http");
  return Response.json({
    ok: true,
    href: `${partnerOrigin(provider.slug, host, proto)}/dashboard`,
    slug: provider.slug,
  });
}
