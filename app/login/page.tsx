import { Suspense } from "react";
import { headers } from "next/headers";
import { LoginForm } from "@/components/auth/LoginForm";
import { partnerSlugFromHost } from "@/lib/portal";
import { findProviderBySlug } from "@/lib/provider-slug";

export default async function Page() {
  const host = (await headers()).get("host");
  const slug = partnerSlugFromHost(host);
  const partner = slug ? await findProviderBySlug(slug) : null;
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
