import { prisma } from "@/lib/prisma";

const RESERVED = new Set([
  "login",
  "dashboard",
  "admin",
  "provider",
  "api",
  "www",
  "app",
  "support",
  "help",
  "mail",
  "static",
  "assets",
  "select-workspace",
  "onboarding",
  "listings",
  "agents",
]);

export function slugifyProviderName(name: string) {
  const slug = name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return slug || "partner";
}

export function isReservedPartnerSlug(slug: string) {
  return RESERVED.has(slug.toLowerCase());
}

export function normalizeProviderSlug(value: string) {
  return slugifyProviderName(value);
}

export async function uniqueProviderSlug(name: string, excludeId?: string) {
  const base = slugifyProviderName(name);
  let candidate = RESERVED.has(base) ? `${base}-workspace` : base;
  let suffix = 2;
  while (true) {
    const existing = await prisma.serviceProvider.findFirst({
      where: {
        OR: [{ slug: candidate }, { previousSlug: candidate }],
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });
    if (!existing) return candidate;
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }
}

export async function findProviderBySlug(slug: string) {
  const normalized = slug.toLowerCase();
  return prisma.serviceProvider.findFirst({
    where: { OR: [{ slug: normalized }, { previousSlug: normalized }] },
  });
}
