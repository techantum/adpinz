import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { currentWorkspaceSlug, resolvePublicPartner } from "@/lib/partner-context";
import { PartnerUnavailable } from "@/components/partner/PartnerSiteShell";

export default async function PartnerSiteLayout({ children }: { children: React.ReactNode }) {
  const scoped = await resolvePublicPartner();
  const requested = await currentWorkspaceSlug();
  if (scoped.partner && requested && scoped.partner.previousSlug === requested && scoped.partner.slug !== requested) {
    const publicPath = (await headers()).get("x-adpinz-public-path") || `/${requested}`;
    redirect(publicPath.replace(`/${requested}`, `/${scoped.partner.slug}`));
  }
  if (scoped.state === "agent") {
    return <PartnerUnavailable title="Agent workspace" message="Please access your Agent account through your Partner's login page." />;
  }
  if (scoped.state === "missing") {
    return <PartnerUnavailable title="Partner workspace not found" message="This Partner workspace is not registered on Adpinz." />;
  }
  if (scoped.state === "unavailable") {
    return <PartnerUnavailable title="Partner workspace unavailable" message="This Partner is not authorized for public booking yet." />;
  }
  return children;
}
