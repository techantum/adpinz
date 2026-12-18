import { prisma } from "@/lib/prisma";

export async function getProviderChecklist(providerId: string, userId: string) {
  const [provider, user, listings] = await Promise.all([
    prisma.serviceProvider.findUnique({ where: { id: providerId } }),
    prisma.user.findUnique({ where: { id: userId } }),
    prisma.mediaListing.count({ where: { providerId } }),
  ]);
  if (!provider || !user) return { items: [], percent: 0, status: "PROFILE_INCOMPLETE" };

  const items = [
    { label: "Email Verified", done: Boolean(user.emailVerified) },
    { label: "Mobile Verification", done: Boolean(user.phoneVerifiedAt) },
    { label: "Business Profile", done: Boolean(provider.companyName && provider.contactName) },
    { label: "GST / Tax Information", done: Boolean(provider.gstNumber) },
    { label: "Business Address", done: Boolean(provider.address) },
    { label: "Advertising Categories", done: Boolean(provider.primaryCategory) },
    { label: "Service Locations", done: Boolean(provider.city) },
    { label: "Required Documents", done: provider.kycStatus === "APPROVED" || provider.onboardingStatus === "UNDER_REVIEW" || provider.onboardingStatus === "SUBMITTED_FOR_APPROVAL" },
    { label: "Bank Details", done: Boolean(provider.bankAccount) },
    { label: "Adpinz Approval", done: provider.onboardingStatus === "APPROVED" || provider.kycStatus === "APPROVED" },
  ];
  const done = items.filter((item) => item.done).length;
  return {
    items,
    listings,
    percent: Math.round((done / items.length) * 100),
    status: provider.onboardingStatus,
    approved: provider.kycStatus === "APPROVED" && provider.onboardingStatus === "APPROVED",
  };
}

export function canPublishInventory(provider: { kycStatus: string; onboardingStatus: string }) {
  return provider.kycStatus === "APPROVED" || provider.onboardingStatus === "APPROVED";
}
