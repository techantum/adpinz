import { prisma } from "@/lib/prisma";

export type Workspace = {
  id: string;
  label: string;
  subtitle: string;
  roleSlug: string;
  href: string;
};

export async function listWorkspaces(userId: string): Promise<Workspace[]> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      roles: { include: { role: true } },
      provider: true,
      memberships: { include: { provider: true }, where: { status: "ACTIVE" } },
    },
  });
  if (!user) return [];

  const slugs = new Set(user.roles.map((item) => item.role.slug));
  const workspaces: Workspace[] = [];

  if (slugs.has("advertiser") || slugs.has("agency")) {
    workspaces.push({
      id: "advertiser",
      label: user.companyName || user.name || "Advertiser",
      subtitle: slugs.has("agency") && !slugs.has("advertiser") ? "Agency" : "Advertiser",
      roleSlug: slugs.has("advertiser") ? "advertiser" : "agency",
      href: "/campaigns",
    });
  }

  const provider = user.provider || user.memberships[0]?.provider;
  if (provider || slugs.has("provider")) {
    workspaces.push({
      id: provider?.id || "provider",
      label: provider?.companyName || "Service Provider",
      subtitle: "Service Provider",
      roleSlug: "provider",
      href: "/provider/dashboard",
    });
  }

  if (slugs.has("superadmin")) {
    workspaces.push({
      id: "admin",
      label: "Adpinz Admin",
      subtitle: "Admin Dashboard",
      roleSlug: "superadmin",
      href: "/admin/dashboard",
    });
  }

  return workspaces;
}

export function dashboardForRole(roleSlug: string | null | undefined) {
  if (roleSlug === "provider") return "/provider/dashboard";
  if (roleSlug === "superadmin") return "/admin/dashboard";
  return "/campaigns";
}
