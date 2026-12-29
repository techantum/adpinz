import { Suspense } from "react";
import { headers } from "next/headers";
import { LoginForm } from "@/components/auth/LoginForm";
import { currentWorkspaceSlug, resolveWorkspaceSlug } from "@/lib/partner-context";
import { cookies } from "next/headers";
import { AGENT_ENTRY_COOKIE } from "@/lib/workspace";
import { findProviderBySlug } from "@/lib/provider-slug";
import { redirect } from "next/navigation";

export default async function Page() {
  const slug = await currentWorkspaceSlug();
  const workspace = await resolveWorkspaceSlug(slug);
  if (workspace.kind === "agent") {
    const entry = (await cookies()).get(AGENT_ENTRY_COOKIE)?.value;
    if (entry) {
      const partner = await findProviderBySlug(entry);
      if (partner) redirect(`/${partner.slug}/login`);
    }
    return (
      <Suspense>
        <LoginForm
          blockedMessage="Please access your Agent account through your Partner's login page."
        />
      </Suspense>
    );
  }

  const partner = workspace.kind === "partner" ? workspace.partner : null;
  const host = (await headers()).get("host");
  void host;
  return (
    <Suspense>
      <LoginForm
        brand={
          partner
            ? { name: partner.companyName, logo: partner.logoPath || undefined }
            : undefined
        }
      />
    </Suspense>
  );
}
