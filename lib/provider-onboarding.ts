import { db } from "@/lib/db";
import { computeOnboardingEvaluation, isPartnerAuthorized, listDocumentRequirements } from "@/lib/partner-onboarding";

export async function getProviderChecklist(providerId: string, userId: string) {
  const [provider, user, listings, requirements, documents] = await Promise.all([
    db.serviceProvider.findUnique({ where: { id: providerId } }),
    db.user.findUnique({ where: { id: userId } }),
    db.mediaListing.count({ where: { providerId } }),
    listDocumentRequirements(false),
    db.partnerDocument.findMany({ where: { providerId, isCurrent: true } }),
  ]);
  if (!provider || !user) return { items: [], percent: 0, status: "PROFILE_INCOMPLETE", approved: false, listings: 0 };

  const evaluation = computeOnboardingEvaluation(provider, user, requirements, documents);
  const authorized = isPartnerAuthorized(provider);
  const items = [
    ...evaluation.checklist.map((item) => ({ label: item.label, done: item.done })),
    { label: "Adpinz Approval", done: authorized },
  ];
  const done = items.filter((item) => item.done).length;
  return {
    items,
    listings,
    percent: Math.round((done / items.length) * 100),
    status: provider.onboardingStatus,
    approved: authorized,
  };
}

export function canPublishInventory(provider: {
  kycStatus: string;
  onboardingStatus: string;
  accountStatus?: string | null;
  loginEnabled?: boolean;
  isDraft?: boolean;
}) {
  return isPartnerAuthorized(provider);
}
