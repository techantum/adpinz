import { ServiceCategoryNav } from "@/components/public/ServiceCategoryNav";

export function AuthShell({
  children,
  brand,
}: {
  children: React.ReactNode;
  brand?: { name: string; logo?: string };
}) {
  return (
    <div className="relative flex min-h-screen flex-col bg-sidebar-bg font-body text-on-surface antialiased">
      <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <img src="/images/service_led_dooh.jpg" alt="" className="h-full w-full scale-105 object-cover" />
        <div className="absolute inset-0 bg-sidebar-bg/65" />
      </div>

      <header className="border-b border-sidebar-border/50 bg-sidebar-bg/55 backdrop-blur-md">
        <div className="site-width flex h-[72px] items-center justify-between px-4 sm:px-6">
          <a href="/" className="flex shrink-0 items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded bg-adpinz-yellow text-on-adpinz-yellow">
              <span className="material-symbols-outlined text-[20px]">campaign</span>
            </span>
            <span className="font-display text-headline-md tracking-tight text-surface">
              {brand?.name || "adpinz"}
              {brand ? null : <sup className="ml-0.5 text-caption font-bold text-adpinz-yellow">®</sup>}
            </span>
          </a>
          <a
            href="/"
            className="inline-flex h-9 items-center gap-1.5 rounded border border-sidebar-border bg-sidebar-surface/70 px-3.5 font-label text-label-md text-surface transition-colors hover:bg-sidebar-surface"
          >
            <span className="material-symbols-outlined text-[18px] text-adpinz-yellow">arrow_back</span>
            Back to Website
          </a>
        </div>
        <ServiceCategoryNav />
      </header>

      <main className="site-width flex flex-1 items-center justify-center px-4 py-12">{children}</main>
    </div>
  );
}
