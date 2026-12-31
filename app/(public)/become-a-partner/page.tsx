import Link from "next/link";
import { PublicHeader } from "@/components/public/PublicHeader";
import { PublicFooter } from "@/components/public/PublicFooter";
import { btnPrimary, btnSecondary, cardClass } from "@/components/portal/buttons";

export default function BecomeAPartnerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas-bg font-body text-on-surface">
      <PublicHeader showCategoryBar />
      <main className="site-width mx-auto flex-1 px-4 py-10 sm:px-6">
        <section className={`${cardClass} mx-auto max-w-[880px] space-y-6 p-6 sm:p-8`}>
          <p className="font-label text-label-sm text-on-surface-muted">Service Provider / Partner</p>
          <h1 className="font-headline text-headline-lg">Become an Authorized Adpinz Partner</h1>
          <p className="font-body text-body-md text-on-surface-muted">
            Create your account with Email OTP, complete mandatory business onboarding, submit verification documents, and wait for Adpinz approval. Operational dashboard access is enabled only after your Partner account is approved and active.
          </p>
          <ol className="grid gap-3 sm:grid-cols-2">
            {[
              "Create your account and verify email",
              "Complete business onboarding",
              "Upload required documents",
              "Adpinz reviews and authorizes your Partner account",
            ].map((item, index) => (
              <li key={item} className="rounded-md border border-border bg-surface-subtle p-4">
                <p className="font-label text-label-sm text-on-surface-muted tabular-nums">Step {index + 1}</p>
                <p className="mt-1 font-title text-title-md">{item}</p>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-3">
            <Link href="/login?next=/onboarding" className={btnPrimary}>Start Partner registration</Link>
            <Link href="/login" className={btnSecondary}>Already have an account</Link>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
