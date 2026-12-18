import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { NewsletterForm } from "@/components/public/NewsletterForm";

type Branding = {
  phone: string;
  email: string;
  address: string;
} | null;

export function PublicFooter({
  categories = [],
  branding,
}: {
  categories?: { name: string; services: string[] }[];
  branding?: Branding;
}) {
  return (
    <footer className="mt-12 border-t border-sidebar-border bg-sidebar-bg text-sidebar-text">
      <div className="mx-auto max-w-[1360px] space-y-10 px-4 pb-8 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-sidebar-border pb-8 sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded bg-adpinz-yellow text-on-adpinz-yellow">
                <Icon name="campaign" />
              </span>
              <span className="font-display text-headline-md text-surface">
                adpinz<sup className="ml-0.5 text-caption text-adpinz-yellow">®</sup>
              </span>
            </div>
            <p className="font-body text-body-sm text-sidebar-muted">
              Enterprise advertising marketplace for Indoor, Outdoor, and Digital media.
            </p>
            <div className="space-y-1.5 pt-1 font-body text-body-sm">
              <p>{branding?.phone || "+91 800-555-0192"}</p>
              <p>{branding?.email || "hello@adpinz.com"}</p>
              <p className="text-sidebar-muted">{branding?.address}</p>
            </div>
          </div>
          <div className="lg:col-span-2">
            <h3 className="mb-4 font-title text-title-md text-surface">Platform</h3>
            <ul className="space-y-2.5 font-body text-body-sm text-sidebar-muted">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/services">Explore All Media</Link></li>
              <li><Link href="/campaigns">My Campaigns</Link></li>
              <li><Link href="/cart">Campaign Cart</Link></li>
              <li><Link href="/provider/dashboard">Service Provider Portal</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h3 className="mb-4 font-title text-title-md text-surface">Popular Genres</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 font-body text-body-sm text-sidebar-muted">
              {categories.flatMap((category) => category.services).slice(0, 8).map((genre) => (
                <li key={genre}>
                  <Link href={`/services?q=${encodeURIComponent(genre)}`}>{genre}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3 lg:col-span-3">
            <h3 className="font-title text-title-md text-surface">Media Alerts Newsletter</h3>
            <NewsletterForm />
          </div>
        </div>
        <div className="space-y-4 border-b border-sidebar-border pb-8">
          <h3 className="font-title text-title-md text-surface">All Advertising Services by Category</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {categories.map((category) => (
              <div key={category.name}>
                <p className="mb-2.5 font-label text-label-md text-adpinz-yellow">{category.name} Advertising</p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 font-body text-body-sm text-sidebar-muted">
                  {category.services.map((item) => (
                    <li key={item}>
                      <Link href={`/services?category=${category.name.toLowerCase()}&q=${encodeURIComponent(item)}`}>
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className="font-body text-body-sm text-sidebar-muted">© 2026 Adpinz Technologies Pvt. Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
}
