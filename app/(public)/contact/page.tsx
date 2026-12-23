import { ServiceCategoryNav } from "@/components/public/ServiceCategoryNav";
import { ContactForm } from "@/components/public/ContactForm";

export const metadata = {
  title: "Contact Us · Adpinz",
  description: "Contact the Adpinz media desk for inventory, bookings, and campaign support.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-canvas-bg font-body text-on-surface">
      <header className="border-b border-border bg-surface">
        <div className="site-width mx-auto flex h-[72px] max-w-[960px] items-center justify-between px-4 sm:px-6">
          <a href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded bg-adpinz-yellow text-on-adpinz-yellow">
              <span className="material-symbols-outlined text-[20px]">campaign</span>
            </span>
            <span className="font-display text-headline-md tracking-tight text-on-surface">
              adpinz
              <sup className="ml-0.5 text-caption font-bold">®</sup>
            </span>
          </a>
          <a href="/" className="font-label text-label-md text-info hover:underline">
            Back to marketplace
          </a>
        </div>
        <ServiceCategoryNav />
      </header>
      <main className="site-width mx-auto grid max-w-[960px] gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
        <section className="space-y-4">
          <p className="font-label text-label-sm text-on-surface-muted">Media desk</p>
          <h1 className="font-display text-headline-lg text-on-surface">Contact Us</h1>
          <p className="font-body text-body-md text-on-surface">
            Write to the Adpinz team for inventory availability, campaign planning, GST invoices, and booking support.
          </p>
          <div className="space-y-2 font-body text-body-sm text-on-surface">
            <p>+91 800-555-0192</p>
            <p>hello@adpinz.com</p>
            <p>Level 8, Trendz Orbit, Hitech City Main Road, Hyderabad, Telangana 500081</p>
          </div>
        </section>
        <ContactForm />
      </main>
    </div>
  );
}
