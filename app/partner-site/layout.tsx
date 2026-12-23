import { resolvePublicPartner } from "@/lib/partner-context";
import { PartnerUnavailable } from "@/components/partner/PartnerSiteShell";

export default async function PartnerSiteLayout({ children }: { children: React.ReactNode }) {
  const scoped = await resolvePublicPartner();
  if (scoped.state === "missing") {
    return <PartnerUnavailable title="Partner workspace not found" message="This Partner subdomain is not registered on Adpinz." />;
  }
  return children;
}
