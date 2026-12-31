import Link from "next/link";
import { auth, signOut } from "@/auth";

const nav = [
  ["/provider/dashboard", "Dashboard"],
  ["/provider/hoardings", "Hoardings & Billboards"],
  ["/provider/calendar", "Availability Calendar"],
  ["/provider/bookings", "Bookings"],
  ["/provider/partners", "Partners & Access"],
  ["/provider/enquiries-quotations", "Enquiries & Quotations"],
  ["/provider/customers", "Customers"],
  ["/provider/campaigns", "Campaigns & Proof"],
  ["/provider/payments", "Payments & Invoices"],
  ["/provider/reports", "Reports & Analytics"],
  ["/provider/integrations", "Integrations"],
  ["/provider/business-profile", "Business Profile"],
  ["/provider/master-data", "Master Data"],
  ["/provider/settings", "Settings"],
  ["/provider/profile", "My Profile"],
];

export async function ProviderShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const session = await auth();
  return (
    <div className="flex min-h-screen bg-canvas-bg">
      <aside className="fixed inset-y-0 left-0 z-40 flex h-screen w-[248px] flex-col overflow-y-auto border-r border-sidebar-border bg-sidebar-bg text-sidebar-text">
        <div className="border-b border-sidebar-border px-5 py-5">
          <Link href="/provider/dashboard" className="font-display text-headline-lg text-adpinz-yellow">
            adpinz
          </Link>
          <p className="mt-1 font-label text-label-sm text-sidebar-muted">Partner Dashboard</p>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          {nav.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="block rounded px-3 py-2 font-label text-label-lg text-sidebar-text hover:bg-sidebar-surface"
            >
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="ml-[248px] flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-20 flex min-h-[72px] items-center justify-between border-b border-border bg-surface px-6">
          <h1 className="font-headline text-headline-lg text-on-surface">{title}</h1>
          <div className="flex items-center gap-3">
            <span className="font-body text-body-sm text-on-surface-muted">{session?.user?.name}</span>
            <Link href="/provider/profile" className="h-9 rounded border border-border px-3 font-button text-button-md leading-9">
              My Profile
            </Link>
            <form
              action={async () => {
                "use server";
                const { clearStepUp } = await import("@/lib/step-up");
                if (session?.user?.id) await clearStepUp(session.user.id);
                await signOut({ redirectTo: "/login" });
              }}
            >
              <button className="h-9 rounded border border-border px-3 font-button text-button-md">Logout</button>
            </form>
          </div>
        </header>
        <main className="flex-1 space-y-6 p-6">{children}</main>
      </div>
    </div>
  );
}
