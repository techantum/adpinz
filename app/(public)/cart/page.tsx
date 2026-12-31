import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { decimal } from "@/lib/format";
import { getPublicCms, resolveOgImage, sectionText } from "@/lib/cms";
import { getMasterDropdowns } from "@/lib/master-data";
import { PublicHeader } from "@/components/public/PublicHeader";
import { PublicFooter } from "@/components/public/PublicFooter";
import { MarketplaceHydrator } from "@/components/marketplace/MarketplaceHydrator";
import { Icon } from "@/components/ui/Icon";

export async function generateMetadata() {
  const cms = await getPublicCms(["cart"]);
  const ogImage = resolveOgImage(cms.pages.cart?.ogImagePath, cms.branding.ogImagePath);
  return {
    title: cms.pages.cart?.metaTitle || `Campaign Cart · ${cms.branding.config.wordmark || "Adpinz"}`,
    openGraph: ogImage ? { images: [ogImage] } : undefined,
    twitter: ogImage ? { card: "summary_large_image" as const, images: [ogImage] } : undefined,
  };
}

export default async function CartPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/cart");

  const [settings, cms, masters] = await Promise.all([
    db.platformSetting.findUnique({ where: { id: "default" } }),
    getPublicCms(["cart", "global"]),
    getMasterDropdowns({ groups: ["bank", "payment_method"] }),
  ]);
  const gstRate = decimal(settings?.gstRate || 18);
  const page = cms.pages.cart;
  const supportImage = sectionText(page, "supportImage");
  const banks = masters.byGroup.bank || [];

  return (
    <div className="min-h-screen flex flex-col bg-canvas-bg font-body text-on-surface antialiased">
      <PublicHeader showCategoryBar />

      <main className="site-width flex-1 px-4 sm:px-6 lg:px-0 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-lg text-on-surface">
              {sectionText(page, "pageTitle", "Your Campaign Bag")}
            </h1>
            <p className="font-body text-body-sm text-on-surface-muted mt-1">
              {sectionText(page, "pageSubtitle")}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <label className="inline-flex items-center gap-2 font-label text-label-sm">
              <input id="select-all-cb" type="checkbox" defaultChecked className="rounded border-border" />
              Select All
            </label>
            <button id="clear-selected-btn" type="button" className="font-label text-label-sm text-danger hover:underline">
              Remove Selected
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div id="cart-items-list" className="lg:col-span-8 space-y-4">
            <div className="rounded-xl border border-border bg-surface p-8 text-center font-body text-body-sm text-on-surface-muted">
              Loading your campaign bag…
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            <div className="rounded-xl border border-border bg-surface p-6 shadow-sm space-y-4">
              <h2 className="font-title text-title-lg">Campaign Summary</h2>
              <div className="space-y-2 font-body text-body-sm">
                <div className="flex justify-between">
                  <span className="text-on-surface-muted">Media Item Total</span>
                  <span id="summary-item-total" className="tabular-nums font-medium">₹0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-muted">Volume Discount</span>
                  <span id="summary-discount" className="tabular-nums text-success">- ₹0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-muted">Subtotal</span>
                  <span id="summary-subtotal" className="tabular-nums">₹0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-muted">GST ({gstRate}%)</span>
                  <span id="summary-tax" className="tabular-nums">₹0</span>
                </div>
                <div className="flex justify-between border-t border-border pt-3 font-title text-title-md">
                  <span>Total Payable</span>
                  <span id="summary-final" className="tabular-nums">₹0</span>
                </div>
              </div>

              <button
                id="move-to-campaign-btn"
                type="button"
                className="h-11 w-full rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow disabled:opacity-50"
              >
                {sectionText(page, "checkoutButtonLabel", "Move to Campaign & Checkout")}
              </button>
            </div>

            <div className="rounded-xl border border-border bg-surface overflow-hidden shadow-sm">
              {supportImage ? <img src={supportImage} alt={sectionText(page, "supportImageAlt", "Payment support")} className="w-full h-36 object-cover" /> : null}
              <div className="p-4 space-y-1">
                <h3 className="font-title text-title-sm">{sectionText(page, "supportTitle", "Need Help with PO / GST Billing?")}</h3>
                <p className="font-body text-body-sm text-on-surface-muted">{sectionText(page, "supportDescription")}</p>
                <p className="font-label text-label-sm pt-1">{cms.branding.phone} · {cms.branding.email}</p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Mobile Verification Step-Up Modal */}
      <div id="mobile-gate-modal" hidden className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md">Verify Mobile Number</h2>
            <button id="close-mobile-gate" type="button" className="h-8 w-8 rounded hover:bg-surface-subtle inline-flex items-center justify-center">
              <Icon name="close" className="text-[20px]" />
            </button>
          </div>
          <p className="font-body text-body-sm text-on-surface-muted">Verify your phone number once before booking media slots.</p>
          <div className="flex gap-2">
            <input id="gate-mobile" placeholder="+91 9876543210" className="h-10 flex-1 rounded border border-border px-3 font-body text-body-sm" />
            <button id="send-gate-otp-btn" type="button" className="h-10 px-4 rounded bg-adpinz-yellow font-button text-label-md text-on-adpinz-yellow">Send OTP</button>
          </div>
          <div id="gate-otp-row" hidden className="space-y-3">
            <input id="gate-otp" placeholder="Enter verification code" className="h-10 w-full rounded border border-border px-3 font-body text-body-sm" />
            <button id="verify-gate-btn" type="button" className="h-10 w-full rounded bg-adpinz-yellow font-button text-label-md text-on-adpinz-yellow">Verify & Continue</button>
          </div>
        </div>
      </div>

      {/* Campaign Details Modal */}
      <div id="campaign-space-modal" hidden className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md">Campaign Details</h2>
            <button id="close-space-modal" type="button" className="h-8 w-8 rounded hover:bg-surface-subtle inline-flex items-center justify-center">
              <Icon name="close" className="text-[20px]" />
            </button>
          </div>
          <label className="block space-y-1">
            <span className="font-label text-label-sm">Campaign Name</span>
            <input id="new-camp-name" placeholder="e.g., Festive Citywide Launch" className="h-10 w-full rounded border border-border px-3 font-body text-body-sm" />
          </label>
          <label className="block space-y-1">
            <span className="font-label text-label-sm">Brand Name</span>
            <input id="new-camp-brand" placeholder="e.g., Acme Motors" className="h-10 w-full rounded border border-border px-3 font-body text-body-sm" />
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button id="cancel-space-btn" type="button" className="h-10 px-4 rounded border border-border font-button text-label-md">Cancel</button>
            <button id="submit-campaign-btn" type="button" className="h-10 px-4 rounded bg-adpinz-yellow font-button text-label-md text-on-adpinz-yellow">Continue to Payment</button>
          </div>
        </div>
      </div>

      {/* Payment Gateway Modal */}
      <div id="payment-gateway-modal" hidden className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="w-full max-w-lg rounded-xl border border-border bg-surface p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-headline text-headline-md">Complete Payment</h2>
              <p id="pg-campaign-meta" className="font-caption text-caption text-on-surface-muted" />
            </div>
            <button id="close-pg-modal" type="button" className="h-8 w-8 rounded hover:bg-surface-subtle inline-flex items-center justify-center">
              <Icon name="close" className="text-[20px]" />
            </button>
          </div>
          <div className="rounded-lg bg-surface-subtle p-3 flex items-center justify-between">
            <span className="font-label text-label-sm text-on-surface-muted">Amount Payable</span>
            <span id="pg-payable-amount" className="font-title text-title-lg tabular-nums">₹0</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { key: "upi", label: "UPI" },
              { key: "card", label: "Card" },
              { key: "netbanking", label: "NetBanking" },
              { key: "neft", label: "PO / NEFT" },
            ].map((tab) => (
              <button key={tab.key} type="button" data-pg-tab={tab.key} className="h-9 px-3 rounded border border-border bg-surface hover:bg-adpinz-yellow-soft font-label text-label-sm">
                {tab.label}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            <input id="pg-upi-id" placeholder="Enter UPI ID (optional)" className="h-10 w-full rounded border border-border px-3 font-body text-body-sm" />
            <select id="pg-bank-select" className="h-10 w-full rounded border border-border bg-surface px-3 font-body text-body-sm">
              <option value="">Select Bank (for NetBanking)</option>
              {banks.map((bank) => (
                <option key={bank.id} value={bank.value}>{bank.label}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-between gap-2 pt-2">
            <button id="back-to-space-btn" type="button" className="h-10 px-4 rounded border border-border font-button text-label-md">Back</button>
            <button id="confirm-payment-btn" type="button" className="h-10 px-5 rounded bg-adpinz-yellow font-button text-label-md text-on-adpinz-yellow">
              <span id="confirm-payment-label">Pay Securely</span>
            </button>
          </div>
        </div>
      </div>

      {/* Payment Success Modal */}
      <div id="payment-success-modal" hidden className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-xl space-y-4 text-center">
          <span className="mx-auto h-12 w-12 rounded-full bg-success-bg text-on-success-bg inline-flex items-center justify-center">
            <Icon name="check_circle" className="text-[28px]" />
          </span>
          <h2 className="font-headline text-headline-md">Campaign Confirmed</h2>
          <div className="rounded-lg bg-surface-subtle p-4 text-left space-y-1.5 font-body text-body-sm">
            <p>Campaign: <strong id="ps-camp-name" /></p>
            <p>Transaction ID: <strong id="ps-tx-id" /></p>
            <p>Invoice Number: <strong id="ps-inv-id" /></p>
            <p>Method: <strong id="ps-method" /></p>
            <p>Amount Paid: <strong id="ps-amount" /></p>
          </div>
          <a href="/campaigns" className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-adpinz-yellow font-button text-label-md text-on-adpinz-yellow">
            View My Campaigns
          </a>
        </div>
      </div>

      <PublicFooter />
      <MarketplaceHydrator gstRate={gstRate} />
    </div>
  );
}
