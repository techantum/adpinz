import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/auth";
import { resolvePostAuthPath } from "@/lib/auth-routing";
import { detectPortal } from "@/lib/portal";
import { db } from "@/lib/db";
import { getPublicCms, resolveOgImage, sectionText } from "@/lib/cms";
import { getMasterDropdowns } from "@/lib/master-data";
import { PublicHeader } from "@/components/public/PublicHeader";
import { PublicFooter } from "@/components/public/PublicFooter";
import { MarketplaceHydrator } from "@/components/marketplace/MarketplaceHydrator";
import { SecondaryNav } from "@/components/portal/SecondaryNav";
import { DashboardProfileSecurity } from "@/components/portal/DashboardProfileSecurity";
import { Icon } from "@/components/ui/Icon";

export async function generateMetadata() {
  const cms = await getPublicCms(["campaigns"]);
  const ogImage = resolveOgImage(cms.pages.campaigns?.ogImagePath, cms.branding.ogImagePath);
  return {
    title: cms.pages.campaigns?.metaTitle || `Your Campaigns · ${cms.branding.config.wordmark || "Adpinz"}`,
    openGraph: ogImage ? { images: [ogImage] } : undefined,
    twitter: ogImage ? { card: "summary_large_image" as const, images: [ogImage] } : undefined,
  };
}

export default async function CampaignsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const session = await auth();
  const host = (await headers()).get("host");
  if (!session?.user?.id) redirect(`/login?next=${detectPortal(host) === "customer" ? "/dashboard" : "/campaigns"}`);
  if (session.user.status !== "ACTIVE") redirect("/account/status");
  if (session.user.onboardingStatus !== "COMPLETE") redirect(await resolvePostAuthPath(session.user.id, null, host));
  const customerRole = await db.userRole.findFirst({
    where: { userId: session.user.id, role: { slug: { in: ["advertiser", "agency"] } } },
    select: { role: { select: { slug: true } } },
  });
  if (!customerRole) redirect("/access-denied");

  const resolvedParams = await searchParams;
  const activeTab = resolvedParams?.tab === "profile" ? "profile" : "campaigns";

  const [cms, masters, user, activities] = await Promise.all([
    getPublicCms(["campaigns", "global"]),
    getMasterDropdowns({ groups: ["booking_status"] }),
    activeTab === "profile" ? db.user.findUnique({ where: { id: session.user.id } }) : Promise.resolve(null),
    activeTab === "profile"
      ? db.authActivity.findMany({
          where: { userId: session.user.id },
          orderBy: { createdAt: "desc" },
          take: 12,
        })
      : Promise.resolve([]),
  ]);
  const page = cms.pages.campaigns;
  const emptyImage = sectionText(page, "emptyImage");
  const statuses = masters.byGroup.booking_status || [];

  return (
    <div className="min-h-screen flex flex-col bg-canvas-bg font-body text-on-surface antialiased">
      <PublicHeader showCategoryBar />

      <main className="site-width flex-1 px-4 sm:px-6 lg:px-0 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-lg text-on-surface">
              {activeTab === "profile"
                ? "My Profile"
                : sectionText(page, "pageTitle", "My Campaigns")}
            </h1>
            <p className="font-body text-body-sm text-on-surface-muted mt-1">
              {activeTab === "profile"
                ? "Manage your login email, mobile verification, and account security."
                : sectionText(page, "pageSubtitle")}
            </p>
          </div>
          <a href="/services" className="inline-flex h-10 items-center gap-2 rounded-lg bg-adpinz-yellow px-4 font-button text-label-md text-on-adpinz-yellow">
            <Icon name="add" className="text-[18px]" />
            Plan New Campaign
          </a>
        </div>

        <SecondaryNav
          active={activeTab}
          items={[
            { id: "campaigns", href: "/campaigns", label: "My Campaigns", icon: "campaign" },
            { id: "profile", href: "/campaigns?tab=profile", label: "My Profile", icon: "person" },
          ]}
        />

        {activeTab === "profile" && user ? (
          <DashboardProfileSecurity
            name={user.name || "Customer"}
            email={user.email}
            phone={user.phone || null}
            phoneVerified={Boolean(user.phoneVerifiedAt)}
            roleLabel={customerRole.role.slug === "agency" ? "Agency" : "Advertiser"}
            activities={activities.map((a) => ({
              id: a.id,
              action: a.action,
              detail: a.detail,
              createdAt: a.createdAt.toISOString(),
            }))}
          />
        ) : (
          <>
            {/* Empty State */}
            <section id="empty-campaigns-state" className="rounded-2xl border border-border bg-surface p-10 text-center space-y-4 shadow-sm">
              {emptyImage ? (
                <img src={emptyImage} alt={sectionText(page, "emptyImageAlt", "No campaigns")} className="mx-auto h-44 w-72 rounded-xl object-cover border border-border" />
              ) : null}
              <h2 className="font-headline text-headline-md text-on-surface">
                {sectionText(page, "emptyTitle", "No active campaigns yet")}
              </h2>
              <p className="font-body text-body-sm text-on-surface-muted max-w-md mx-auto">
                {sectionText(page, "emptyDescription")}
              </p>
              <a href="/services" className="inline-flex h-10 items-center gap-2 rounded-lg bg-adpinz-yellow px-5 font-button text-label-md text-on-adpinz-yellow">
                {sectionText(page, "emptyCtaLabel", "Explore Advertising Media")}
              </a>
            </section>

            {/* Active Campaigns Dashboard */}
            <section id="active-campaigns-dashboard" hidden className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-xl border border-border bg-surface p-5 shadow-sm">
                  <p className="font-label text-label-sm text-on-surface-muted">Active Campaigns</p>
                  <p id="kpi-active-count" className="font-display text-headline-lg mt-1 tabular-nums">00</p>
                  <p className="font-caption text-caption text-on-surface-muted mt-1">Live across cities</p>
                </div>
                <div className="rounded-xl border border-border bg-surface p-5 shadow-sm">
                  <p className="font-label text-label-sm text-on-surface-muted">Booked Media Spots</p>
                  <p className="font-display text-headline-lg mt-1 tabular-nums">00</p>
                  <p className="font-caption text-caption text-on-surface-muted mt-1">Verified partner inventory</p>
                </div>
                <div className="rounded-xl border border-border bg-surface p-5 shadow-sm">
                  <p className="font-label text-label-sm text-on-surface-muted">Total Media Spend</p>
                  <p className="font-display text-headline-lg mt-1 tabular-nums">₹0</p>
                  <p className="font-caption text-caption text-on-surface-muted mt-1">GST invoices ready</p>
                </div>
                <div className="rounded-xl border border-border bg-surface p-5 shadow-sm">
                  <p className="font-label text-label-sm text-on-surface-muted">Proofs & Tracking</p>
                  <p className="font-display text-headline-lg mt-1 tabular-nums">00</p>
                  <p className="font-caption text-caption text-on-surface-muted mt-1">Geo-tagged execution updates</p>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-surface overflow-hidden shadow-sm">
                <div className="p-4 border-b border-border flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-title text-title-md">Campaign Bookings</h2>
                  <select id="filter-camp-status" className="h-9 rounded border border-border bg-surface-subtle px-3 font-body text-body-sm">
                    <option value="">All Statuses</option>
                    {statuses.map((st) => (
                      <option key={st.id} value={st.value}>{st.label}</option>
                    ))}
                  </select>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-surface-subtle font-label text-caption uppercase text-on-surface-muted">
                        <th className="px-6 py-3">Campaign</th>
                        <th className="px-6 py-3">Brand</th>
                        <th className="px-6 py-3">Spots</th>
                        <th className="px-6 py-3">Schedule</th>
                        <th className="px-6 py-3">Total Spend</th>
                        <th className="px-6 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody id="active-campaigns-tbody" className="divide-y divide-border font-body text-body-sm" />
                  </table>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <PublicFooter />
      {activeTab === "campaigns" ? <MarketplaceHydrator /> : null}
    </div>
  );
}
