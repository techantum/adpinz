import Link from "next/link";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { Icon } from "@/components/ui/Icon";

export async function PublicHeader() {
  const session = await auth();
  const cartCount = session?.user?.id
    ? await prisma.cartItem.count({ where: { userId: session.user.id } })
    : 0;
  const workspaceHref =
    session?.user?.roleSlug === "superadmin"
      ? "/admin/dashboard"
      : session?.user?.roleSlug === "provider"
        ? "/provider/dashboard"
        : session?.user?.id
          ? "/campaigns"
          : "/login";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface">
      <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded bg-adpinz-yellow text-on-adpinz-yellow">
            <Icon name="campaign" />
          </span>
          <span className="font-display text-headline-md tracking-tight text-on-surface">
            adpinz
            <sup className="ml-0.5 text-caption font-bold text-on-surface-muted">®</sup>
          </span>
        </Link>
        <form action="/services" className="relative hidden max-w-[460px] flex-1 md:flex">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-muted">
            search
          </span>
          <input
            name="q"
            placeholder='Search "Necklace Road Hoarding" or "Inorbit Mall"'
            className="h-10 w-full rounded-full border border-border bg-surface-subtle pl-10 pr-4 font-body text-body-sm text-on-surface"
          />
        </form>
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href={session?.user?.roleSlug === "provider" ? "/provider/hoardings/new" : "/login?next=/provider/hoardings/new"}
            className="hidden h-10 items-center gap-1.5 rounded border border-border bg-surface px-4 font-button text-button-md text-on-surface sm:inline-flex"
          >
            <Icon name="add_business" className="text-[18px] text-on-surface-muted" />
            List Your Inventory
          </Link>
          <Link
            href="/campaigns"
            className="hidden h-10 items-center gap-1.5 rounded border border-border bg-surface px-3 font-label text-label-md text-on-surface md:inline-flex"
          >
            <Icon name="campaign" className="text-[18px] text-on-surface-muted" />
            My Campaigns
          </Link>
          <Link
            href="/cart"
            className="relative inline-flex h-10 items-center gap-1.5 rounded border border-border bg-surface px-3.5 font-label text-label-md text-on-surface"
          >
            <Icon name="shopping_bag" className="text-[19px]" />
            Your Bag
            <span className="rounded-full bg-adpinz-yellow px-1.5 py-0.5 font-label text-caption tabular-nums text-on-adpinz-yellow">
              {cartCount}
            </span>
          </Link>
          <Link
            href={workspaceHref}
            className="inline-flex h-10 items-center gap-1.5 rounded bg-adpinz-yellow px-4 font-button text-button-md text-on-adpinz-yellow"
          >
            <Icon name={session?.user ? "person" : "login"} className="text-[18px]" />
            {session?.user ? session.user.name?.split(" ")[0] || "Account" : "Login"}
          </Link>
          {session?.user ? (
            <Link href="/account" className="hidden h-10 items-center rounded border border-border px-3 font-label text-label-md md:inline-flex">
              Security
            </Link>
          ) : null}
        </div>
      </div>
    </header>
  );
}
