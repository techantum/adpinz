import { db } from "@/lib/db";
import { isReservedPartnerSlug, slugifyProviderName } from "@/lib/provider-slug";

export function slugifyAgentName(name: string) {
  return slugifyProviderName(name) || "agent";
}

export async function uniqueAgentSlug(name: string, excludeId?: string) {
  const base = slugifyAgentName(name);
  let candidate = isReservedPartnerSlug(base) ? `${base}-agent` : base;
  let suffix = 2;
  while (true) {
    const [partner, agent] = await Promise.all([
      db.serviceProvider.findFirst({
        where: { OR: [{ slug: candidate }, { previousSlug: candidate }] },
        select: { id: true },
      }),
      db.agent.findFirst({
        where: {
          OR: [{ slug: candidate }, { previousSlug: candidate }],
          ...(excludeId ? { id: { not: excludeId } } : {}),
        },
        select: { id: true },
      }),
    ]);
    if (!partner && !agent) return candidate;
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }
}

export async function findAgentBySlug(slug: string) {
  const normalized = slug.toLowerCase();
  return db.agent.findFirst({
    where: { OR: [{ slug: normalized }, { previousSlug: normalized }] },
  });
}
