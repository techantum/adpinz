import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { logAuthActivity } from "@/lib/activity";

const schema = z.object({
  role: z.enum(["advertiser", "provider"]),
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: "Select how you would like to use Adpinz." }, { status: 400 });

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) return Response.json({ error: "Account not found." }, { status: 404 });
  if (user.onboardingStatus === "COMPLETE" && user.activeRoleId) {
    return Response.json({ error: "Your role is already assigned." }, { status: 400 });
  }

  const role = await prisma.role.findUnique({ where: { slug: parsed.data.role } });
  if (!role) return Response.json({ error: "Role is not available." }, { status: 400 });

  await prisma.userRole.deleteMany({ where: { userId: user.id } });
  await prisma.userRole.create({ data: { userId: user.id, roleId: role.id } });
  await prisma.user.update({
    where: { id: user.id },
    data: { activeRoleId: role.id, onboardingStatus: "PENDING_PROFILE" },
  });
  await logAuthActivity({
    userId: user.id,
    email: user.email,
    action: "ROLE_SELECTED",
    detail: parsed.data.role === "provider" ? "Service Provider / Vendor" : "Advertiser / Customer",
  });

  return Response.json({
    ok: true,
    href: parsed.data.role === "provider" ? "/onboarding/provider" : "/onboarding/customer",
  });
}
