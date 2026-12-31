import { db, Decimal } from "@/lib/db";
import { decimal } from "@/lib/format";
import { nextPartnerCode } from "@/lib/codes";
import { isReservedPartnerSlug, uniqueProviderSlug } from "@/lib/provider-slug";
import { servicesFromValue } from "@/lib/partner-catalog";
import { isPartnerAuthorized, nextApplicationId, onboardingStatusLabel } from "@/lib/partner-onboarding";
import { logAudit } from "@/lib/audit";
import { sendNoticeEmail } from "@/lib/mail";
import { partnerPortalUrls } from "@/lib/partner-urls";

export type PartnerWriteInput = {
  partnerCode?: string;
  companyName?: string;
  partnerType?: string;
  contactName?: string;
  phone?: string;
  email?: string;
  gstNumber?: string;
  panNumber?: string;
  address?: string;
  state?: string;
  city?: string;
  pinCode?: string;
  services?: string[];
  slug?: string;
  commissionRate?: number;
  loginEnabled?: boolean;
  manageOrdersViewOnly?: boolean;
  sendLoginDetails?: boolean;
  draft?: boolean;
  host?: string;
};

function asServices(input?: string[]) {
  return (input || []).map((item) => item.trim()).filter(Boolean);
}

export function serializePartner(provider: {
  id: string;
  partnerCode: string | null;
  companyName: string;
  slug: string;
  partnerType: string;
  contactName: string;
  primaryCategory: string;
  servicesJson: unknown;
  gstNumber: string;
  panNumber: string;
  kycStatus: string;
  onboardingStatus?: string;
  accountStatus?: string;
  applicationId?: string | null;
  submittedAt?: Date | string | null;
  commissionRate: unknown;
  address: string;
  state: string;
  city: string;
  pinCode: string;
  loginEnabled: boolean;
  manageOrdersViewOnly: boolean;
  isDraft: boolean;
  user: { email: string; phone: string | null };
}) {
  const services = servicesFromValue(provider.servicesJson, provider.primaryCategory);
  return {
    id: provider.id,
    partnerCode: provider.partnerCode || "",
    companyName: provider.companyName,
    slug: provider.slug,
    partnerType: provider.partnerType,
    contactName: provider.contactName,
    email: provider.user.email,
    phone: provider.user.phone || "",
    gstNumber: provider.gstNumber,
    panNumber: provider.panNumber,
    address: provider.address,
    state: provider.state,
    city: provider.city,
    pinCode: provider.pinCode,
    services,
    primaryCategory: services.join(", ") || provider.primaryCategory,
    kycStatus: provider.kycStatus,
    onboardingStatus: provider.onboardingStatus || "",
    onboardingStatusLabel: onboardingStatusLabel(provider.onboardingStatus || ""),
    accountStatus: provider.accountStatus || "",
    applicationId: provider.applicationId || "",
    submittedAt: provider.submittedAt ? new Date(provider.submittedAt).toISOString() : "",
    commissionRate: decimal(provider.commissionRate),
    loginEnabled: provider.loginEnabled,
    manageOrdersViewOnly: provider.manageOrdersViewOnly,
    isDraft: provider.isDraft,
    enabled: isPartnerAuthorized({
      kycStatus: provider.kycStatus,
      onboardingStatus: provider.onboardingStatus || "",
      accountStatus: provider.accountStatus,
      loginEnabled: provider.loginEnabled,
      isDraft: provider.isDraft,
    }),
  };
}

export async function createManagedPartner(adminId: string, input: PartnerWriteInput) {
  const companyName = input.companyName?.trim() || "";
  const email = input.email?.trim().toLowerCase() || "";
  const contactName = input.contactName?.trim() || companyName;
  if (companyName.length < 2) throw Object.assign(new Error("Enter the Partner name."), { status: 400 });
  if (!email.includes("@")) throw Object.assign(new Error("Enter a valid Partner email."), { status: 400 });
  if (!input.draft) {
    if (!contactName) throw Object.assign(new Error("Enter the contact person."), { status: 400 });
    if (!input.phone?.trim()) throw Object.assign(new Error("Enter the mobile number."), { status: 400 });
    if (!input.address?.trim()) throw Object.assign(new Error("Enter the Partner address."), { status: 400 });
    if (!input.state?.trim() || !input.city?.trim()) throw Object.assign(new Error("Select state and city."), { status: 400 });
    if (!asServices(input.services).length) throw Object.assign(new Error("Select at least one service."), { status: 400 });
  }

  const slug = await uniqueProviderSlug(input.slug || companyName);
  if (isReservedPartnerSlug(slug)) {
    throw Object.assign(new Error("That slug is reserved and cannot be used as a Partner subdomain."), { status: 400 });
  }

  const requestedCode = input.partnerCode?.trim().toUpperCase();
  if (requestedCode) {
    const taken = await db.serviceProvider.findUnique({ where: { partnerCode: requestedCode } });
    if (taken) throw Object.assign(new Error("That Partner code is already in use."), { status: 409 });
  }

  const providerRole = await db.role.findUnique({ where: { slug: "provider" } });
  const user = await db.user.upsert({
    where: { email },
    update: {
      name: contactName,
      companyName,
      city: input.city || undefined,
      phone: input.phone || undefined,
      onboardingStatus: "COMPLETE",
    },
    create: {
      email,
      name: contactName,
      companyName,
      city: input.city,
      phone: input.phone,
      emailVerified: new Date(),
      onboardingStatus: "COMPLETE",
      status: "ACTIVE",
      activeRoleId: providerRole?.id,
    },
  });
  if (providerRole) {
    await db.userRole.upsert({
      where: { userId_roleId: { userId: user.id, roleId: providerRole.id } },
      update: {},
      create: { userId: user.id, roleId: providerRole.id },
    });
  }
  const existing = await db.serviceProvider.findUnique({ where: { userId: user.id } });
  if (existing) throw Object.assign(new Error("This email already owns a Partner account."), { status: 409 });

  const settings = await db.platformSetting.findUnique({ where: { id: "default" } });
  const services = asServices(input.services);
  const draft = Boolean(input.draft);
  const provider = await db.serviceProvider.create({
    data: {
      userId: user.id,
      companyName,
      slug,
      partnerCode: requestedCode || (await nextPartnerCode()),
      contactName,
      partnerType: input.partnerType || "Agency",
      primaryCategory: services.join(", "),
      servicesJson: services,
      gstNumber: input.gstNumber || "",
      panNumber: input.panNumber || "",
      address: input.address || "",
      state: input.state || "",
      city: input.city || "",
      pinCode: input.pinCode || "",
      commissionRate: new Decimal(input.commissionRate ?? Number(settings?.defaultCommission || 12)),
      loginEnabled: input.loginEnabled !== false,
      manageOrdersViewOnly: Boolean(input.manageOrdersViewOnly),
      isDraft: draft,
      kycStatus: draft ? "PENDING" : "APPROVED",
      onboardingStatus: draft ? "PROFILE_INCOMPLETE" : "APPROVED",
      accountStatus: draft ? "INACTIVE" : "ACTIVE",
      applicationId: await nextApplicationId(),
      approvedServicesJson: draft ? [] : services,
      approvedAt: draft ? null : new Date(),
      approvalWelcomeSeenAt: draft ? null : new Date(),
      isVerified: !draft,
    },
    include: { user: true },
  });
  await db.providerMembership.create({
    data: { providerId: provider.id, userId: user.id, roleTitle: "Owner / Admin" },
  });
  await logAudit({
    actorId: adminId,
    partnerId: provider.id,
    action: draft ? "PARTNER_DRAFT_SAVED" : "PARTNER_CREATED",
    entityType: "ServiceProvider",
    entityId: provider.id,
    detail: `${provider.partnerCode} ${provider.slug}`,
  });
  if (!draft && input.sendLoginDetails !== false) {
    const urls = partnerPortalUrls(provider.slug, input.host);
    try {
      await sendNoticeEmail(
        email,
        "Your Adpinz Partner login",
        `Your Partner workspace is ready.\n\nLogin with Email OTP at ${urls.publicLogin}\nLocal portal: ${urls.login}\nPartner code: ${provider.partnerCode}`
      );
    } catch {
      // Partner creation should succeed even if the login email cannot be delivered.
    }
  }
  return serializePartner(provider);
}

export async function updateManagedPartner(adminId: string, id: string, input: PartnerWriteInput & { enabled?: boolean }) {
  const provider = await db.serviceProvider.findUnique({ where: { id }, include: { user: true } });
  if (!provider) throw Object.assign(new Error("Partner not found."), { status: 404 });

  if (typeof input.enabled === "boolean") {
    const updated = await db.serviceProvider.update({
      where: { id },
      data: {
        loginEnabled: input.enabled,
        kycStatus: input.enabled ? "APPROVED" : "SUSPENDED",
        onboardingStatus: input.enabled ? "APPROVED" : "SUSPENDED",
        accountStatus: input.enabled ? "ACTIVE" : "SUSPENDED",
        isVerified: input.enabled,
        isDraft: input.enabled ? false : provider.isDraft,
      },
      include: { user: true },
    });
    await logAudit({
      actorId: adminId,
      partnerId: id,
      action: input.enabled ? "PARTNER_ENABLED" : "PARTNER_DISABLED",
      entityType: "ServiceProvider",
      entityId: id,
    });
    return serializePartner(updated);
  }

  const services = input.services ? asServices(input.services) : undefined;
  const requestedCode = input.partnerCode?.trim().toUpperCase();
  if (requestedCode && requestedCode !== provider.partnerCode) {
    const taken = await db.serviceProvider.findUnique({ where: { partnerCode: requestedCode } });
    if (taken) throw Object.assign(new Error("That Partner code is already in use."), { status: 409 });
  }

  if (input.email && input.email.trim().toLowerCase() !== provider.user.email) {
    const email = input.email.trim().toLowerCase();
    const taken = await db.user.findUnique({ where: { email } });
    if (taken && taken.id !== provider.userId) {
      throw Object.assign(new Error("That email is already used by another account."), { status: 409 });
    }
    await db.user.update({ where: { id: provider.userId }, data: { email } });
  }

  await db.user.update({
    where: { id: provider.userId },
    data: {
      name: input.contactName || provider.contactName,
      companyName: input.companyName || provider.companyName,
      city: input.city || provider.city,
      phone: input.phone ?? provider.user.phone,
    },
  });

  const draft = input.draft ?? provider.isDraft;
  const updated = await db.serviceProvider.update({
    where: { id },
    data: {
      partnerCode: requestedCode || provider.partnerCode,
      companyName: input.companyName?.trim() || provider.companyName,
      partnerType: input.partnerType || provider.partnerType,
      contactName: input.contactName?.trim() || provider.contactName,
      gstNumber: input.gstNumber ?? provider.gstNumber,
      panNumber: input.panNumber ?? provider.panNumber,
      address: input.address ?? provider.address,
      state: input.state ?? provider.state,
      city: input.city ?? provider.city,
      pinCode: input.pinCode ?? provider.pinCode,
      primaryCategory: services ? services.join(", ") : provider.primaryCategory,
      servicesJson: services ?? undefined,
      loginEnabled: input.loginEnabled ?? provider.loginEnabled,
      manageOrdersViewOnly: input.manageOrdersViewOnly ?? provider.manageOrdersViewOnly,
      isDraft: draft,
      kycStatus: draft ? provider.kycStatus : input.draft === false ? "APPROVED" : provider.kycStatus,
      onboardingStatus: draft ? provider.onboardingStatus : input.draft === false ? "APPROVED" : provider.onboardingStatus,
      accountStatus: draft ? provider.accountStatus : input.draft === false ? "ACTIVE" : provider.accountStatus,
      approvedServicesJson: services ?? undefined,
      isVerified: draft ? provider.isVerified : input.draft === false ? true : provider.isVerified,
      commissionRate:
        typeof input.commissionRate === "number" ? new Decimal(input.commissionRate) : provider.commissionRate,
    },
    include: { user: true },
  });
  await logAudit({
    actorId: adminId,
    partnerId: id,
    action: draft ? "PARTNER_DRAFT_SAVED" : "PARTNER_UPDATED",
    entityType: "ServiceProvider",
    entityId: id,
  });
  return serializePartner(updated);
}

export async function archiveOrDeletePartner(adminId: string, id: string) {
  const provider = await db.serviceProvider.findUnique({
    where: { id },
    include: { listings: { select: { id: true } }, bookings: { select: { id: true } }, agentLinks: { select: { id: true } } },
  });
  if (!provider) throw Object.assign(new Error("Partner not found."), { status: 404 });
  const hasHistory = provider.listings.length + provider.bookings.length + provider.agentLinks.length > 0;
  if (hasHistory) {
    await db.serviceProvider.update({
      where: { id },
      data: { loginEnabled: false, kycStatus: "SUSPENDED", onboardingStatus: "SUSPENDED", isVerified: false },
    });
    await logAudit({
      actorId: adminId,
      partnerId: id,
      action: "PARTNER_ARCHIVED",
      entityType: "ServiceProvider",
      entityId: id,
      detail: "Partner has history and was disabled instead of deleted.",
    });
    return { archived: true };
  }
  await db.providerMembership.deleteMany({ where: { providerId: id } });
  await db.serviceProvider.delete({ where: { id } });
  await logAudit({
    actorId: adminId,
    action: "PARTNER_DELETED",
    entityType: "ServiceProvider",
    entityId: id,
  });
  return { deleted: true };
}

export function serializeCommission(rule: {
  id: string;
  locationScope: string;
  state: string;
  city: string;
  mediumType: string;
  mediaType: string;
  partnerScope: string;
  partnerIdsJson: unknown;
  commissionType: string;
  commissionRate: unknown;
  validFrom: Date | null;
  validTo: Date | null;
  isActive: boolean;
}) {
  const partnerIds = Array.isArray(rule.partnerIdsJson) ? rule.partnerIdsJson.map(String) : [];
  const location =
    rule.locationScope === "ALL" ? "All Locations" : rule.city && rule.state ? `${rule.city}` : rule.state || rule.city || "Specific";
  return {
    id: rule.id,
    locationScope: rule.locationScope,
    state: rule.state,
    city: rule.city,
    location,
    mediumType: rule.mediumType || "All Medium Types",
    mediaType: rule.mediaType || "All Media Types",
    partnerScope: rule.partnerScope,
    partnerIds,
    applicablePartners: rule.partnerScope === "ALL" ? "All Partners" : `Selected (${partnerIds.length})`,
    commissionType: rule.commissionType,
    commissionRate: decimal(rule.commissionRate),
    validFrom: rule.validFrom?.toISOString() || "",
    validTo: rule.validTo?.toISOString() || "",
    isActive: rule.isActive,
  };
}
