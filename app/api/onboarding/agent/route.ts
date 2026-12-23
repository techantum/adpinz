import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().optional(),
  company: z.string().optional(),
  city: z.string().optional(),
  address: z.string().optional(),
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: "Complete the minimum Agent profile to continue." }, { status: 400 });

  const user = await prisma.user.update({
    where: { id: session.user.id },
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone || undefined,
      companyName: parsed.data.company || undefined,
      city: parsed.data.city || undefined,
      onboardingStatus: "COMPLETE",
    },
  });

  await prisma.agent.upsert({
    where: { userId: user.id },
    update: {
      name: parsed.data.name,
      phone: parsed.data.phone || undefined,
      company: parsed.data.company || undefined,
      city: parsed.data.city || undefined,
      address: parsed.data.address || undefined,
    },
    create: {
      userId: user.id,
      name: parsed.data.name,
      email: user.email,
      phone: parsed.data.phone,
      company: parsed.data.company,
      city: parsed.data.city,
      address: parsed.data.address,
    },
  });

  return Response.json({ ok: true, href: "/invite" });
}
