import Link from "next/link";

type PartnerBrand = {
  companyName: string;
  slug: string;
  logoPath?: string | null;
  city?: string;
  description?: string;
};

export function PartnerSiteShell({
  partner,
  categories = [],
  children,
}: {
  partner: PartnerBrand;
  categories?: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-canvas-bg text-on-surface font-body antialiased flex flex-col">
      <header className="sticky top-0 z-40 bg-surface border-b border-border">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          <Link href={`/${partner.slug}`} className="flex items-center gap-3 min-w-0">
            {partner.logoPath ? (
              <img src={partner.logoPath} alt="" className="h-10 w-10 rounded object-cover border border-border" />
            ) : (
              <span className="w-10 h-10 rounded bg-adpinz-yellow flex items-center justify-center text-on-adpinz-yellow font-label">
                {partner.companyName.slice(0, 2).toUpperCase()}
              </span>
            )}
            <span className="min-w-0">
              <span className="block font-display text-headline-md tracking-tight truncate">{partner.companyName}</span>
              <span className="block font-label text-caption text-on-surface-muted">Powered by Adpinz</span>
            </span>
          </Link>
          <nav className="flex items-center gap-2">
            <Link href={`/${partner.slug}`} className="hidden md:inline-flex h-10 items-center px-3 font-button text-button-md">
              Home
            </Link>
            <Link href={`/${partner.slug}/listings`} className="hidden sm:inline-flex h-10 items-center px-3 font-button text-button-md">
              Listings
            </Link>
            {categories.map((category) => (
              <Link
                key={category}
                href={`/${partner.slug}/listings?category=${encodeURIComponent(category.toLowerCase())}`}
                className="hidden lg:inline-flex h-10 items-center px-3 font-button text-button-md"
              >
                {category}
              </Link>
            ))}
            <Link href={`/${partner.slug}#about`} className="hidden md:inline-flex h-10 items-center px-3 font-button text-button-md">
              About
            </Link>
            <Link href={`/${partner.slug}/contact`} className="hidden md:inline-flex h-10 items-center px-3 font-button text-button-md">
              Contact
            </Link>
            <Link href={`/${partner.slug}/login`} className="inline-flex h-10 items-center px-4 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow">
              Login
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border bg-surface">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
          <p className="font-body text-body-sm text-on-surface-muted">{partner.companyName} advertising inventory on Adpinz.</p>
          <p className="font-label text-caption text-on-surface-muted">Adpinz marketplace · {partner.slug}</p>
        </div>
      </footer>
    </div>
  );
}

export function PartnerUnavailable({ title, message }: { title: string; message: string }) {
  return (
    <div className="min-h-screen bg-canvas-bg flex items-center justify-center px-4">
      <div className="max-w-lg w-full rounded-xl border border-border bg-surface p-8 text-center space-y-3">
        <p className="font-label text-caption text-on-surface-muted">Adpinz Partner Workspace</p>
        <h1 className="font-display text-headline-lg">{title}</h1>
        <p className="font-body text-body-md text-on-surface-muted">{message}</p>
        <a href="https://www.adpinz.com" className="inline-flex h-10 items-center px-4 rounded bg-adpinz-yellow font-button text-button-md text-on-adpinz-yellow">
          Go to Adpinz
        </a>
      </div>
    </div>
  );
}
