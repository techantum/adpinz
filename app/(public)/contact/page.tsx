import { PublicHeader } from "@/components/public/PublicHeader";
import { PublicFooter } from "@/components/public/PublicFooter";
import { ContactForm } from "@/components/public/ContactForm";
import { Icon } from "@/components/ui/Icon";
import { getPublicCms, resolveOgImage, sectionText } from "@/lib/cms";
import { MarketplaceHydrator } from "@/components/marketplace/MarketplaceHydrator";

export async function generateMetadata() {
  const cms = await getPublicCms(["contact"]);
  const page = cms.pages.contact;
  const ogImage = resolveOgImage(page?.ogImagePath, cms.branding.ogImagePath);
  return {
    title: page?.metaTitle || `Contact Us · ${cms.branding.config.wordmark || "Adpinz"}`,
    description: page?.metaDescription || sectionText(page, "subtitle"),
    openGraph: ogImage ? { images: [ogImage] } : undefined,
    twitter: ogImage ? { card: "summary_large_image" as const, images: [ogImage] } : undefined,
  };
}

export default async function ContactPage() {
  const cms = await getPublicCms(["contact"]);
  const page = cms.pages.contact;
  const branding = cms.branding;
  const bannerImage = sectionText(page, "bannerImage");

  return (
    <div className="min-h-screen flex flex-col bg-canvas-bg font-body text-on-surface">
      <PublicHeader showCategoryBar />
      <main className="site-width flex-1 mx-auto grid max-w-[1040px] gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
        <section className="space-y-5">
          <div>
            <p className="font-label text-label-sm text-on-surface-muted uppercase tracking-wider">
              {sectionText(page, "eyebrow", "Media Desk")}
            </p>
            <h1 className="font-display text-headline-lg text-on-surface mt-1">
              {sectionText(page, "heading", "Contact Us")}
            </h1>
            <p className="font-body text-body-md text-on-surface-muted mt-2">
              {sectionText(page, "description")}
            </p>
          </div>

          {bannerImage ? (
            <img src={bannerImage} alt={sectionText(page, "heading", "Contact")} className="w-full h-44 object-cover rounded-xl border border-border" />
          ) : null}

          <div className="rounded-xl border border-border bg-surface p-5 space-y-3 font-body text-body-sm text-on-surface">
            <p className="flex items-center gap-3">
              <span className="h-9 w-9 rounded-lg bg-adpinz-yellow-soft text-on-adpinz-yellow flex items-center justify-center shrink-0">
                <Icon name={sectionText(page, "phoneIcon", "call")} className="text-[18px]" />
              </span>
              <span>{branding.phone}</span>
            </p>
            <p className="flex items-center gap-3">
              <span className="h-9 w-9 rounded-lg bg-adpinz-yellow-soft text-on-adpinz-yellow flex items-center justify-center shrink-0">
                <Icon name={sectionText(page, "emailIcon", "mail")} className="text-[18px]" />
              </span>
              <span>{branding.email}</span>
            </p>
            <p className="flex items-start gap-3">
              <span className="h-9 w-9 rounded-lg bg-adpinz-yellow-soft text-on-adpinz-yellow flex items-center justify-center shrink-0">
                <Icon name={sectionText(page, "addressIcon", "location_on")} className="text-[18px]" />
              </span>
              <span>{branding.address}</span>
            </p>
          </div>
        </section>
        <ContactForm />
      </main>
      <PublicFooter />
      <MarketplaceHydrator />
    </div>
  );
}
