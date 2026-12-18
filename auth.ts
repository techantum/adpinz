import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { prisma } from "@/lib/prisma";
import { consumeOtp } from "@/lib/otp";
import { logAuthActivity } from "@/lib/activity";
import { clearLoginTicket, readLoginTicket } from "@/lib/login-ticket";

async function loadUserContext(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      activeRole: true,
      provider: true,
      memberships: { where: { status: "ACTIVE" }, take: 1 },
    },
  });
  if (!user) return null;
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    image: user.avatarUrl,
    phone: user.phone,
    phoneVerified: Boolean(user.phoneVerifiedAt),
    roleSlug: user.activeRole?.slug ?? null,
    roleName: user.activeRole?.name ?? null,
    providerId: user.provider?.id ?? user.memberships[0]?.providerId ?? null,
    status: user.status,
    onboardingStatus: user.onboardingStatus,
  };
}

async function findOrCreateUser(email: string, extras?: { name?: string | null; image?: string | null; googleId?: string }) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    const data: Record<string, unknown> = {};
    if (!existing.emailVerified) data.emailVerified = new Date();
    if (extras?.googleId && !existing.googleId) data.googleId = extras.googleId;
    if (extras?.image && !existing.avatarUrl) data.avatarUrl = extras.image;
    if (Object.keys(data).length) {
      return prisma.user.update({ where: { id: existing.id }, data });
    }
    return existing;
  }

  const created = await prisma.user.create({
    data: {
      email,
      name: extras?.name || email.split("@")[0],
      avatarUrl: extras?.image,
      googleId: extras?.googleId,
      emailVerified: new Date(),
      onboardingStatus: "PENDING_ROLE",
    },
  });
  await logAuthActivity({
    userId: created.id,
    email,
    action: "FIRST_ACCOUNT_CREATION",
    detail: "Email verified for a first-time Adpinz account.",
  });
  return created;
}

const googleEnabled = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      id: "otp",
      name: "Email OTP",
      credentials: {
        email: { label: "Email", type: "email" },
        otp: { label: "OTP", type: "text" },
        remember: { label: "Remember", type: "text" },
      },
      async authorize(credentials) {
        const email = String(credentials?.email || "")
          .trim()
          .toLowerCase();
        const otp = String(credentials?.otp || "").trim();
        if (!email) return null;
        const ticketEmail = await readLoginTicket();
        if (ticketEmail === email) {
          await clearLoginTicket();
        } else {
          if (!otp) return null;
          const result = await consumeOtp(email, otp, "EMAIL_LOGIN");
          if (!result.ok) return null;
        }

        const user = await findOrCreateUser(email);
        await logAuthActivity({
          userId: user.id,
          email,
          action: "EMAIL_OTP_LOGIN",
          detail: "Signed in with email OTP.",
        });
        return loadUserContext(user.id);
      },
    }),
    ...(googleEnabled
      ? [
          Google({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          }),
        ]
      : []),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider !== "google" || !user.email) return true;
      await findOrCreateUser(user.email.toLowerCase(), {
        name: user.name,
        image: user.image,
        googleId: account.providerAccountId,
      });
      return true;
    },
    async jwt({ token, user, trigger }) {
      const userId = user?.email
        ? (await prisma.user.findUnique({ where: { email: user.email.toLowerCase() } }))?.id
        : token.id;
      if (userId) {
        const ctx = await loadUserContext(String(userId));
        if (ctx) Object.assign(token, ctx);
      }
      void trigger;
      return token;
    },
    async session({ session, token }) {
      session.user.id = String(token.id || "");
      session.user.phone = (token.phone as string | null) ?? null;
      session.user.phoneVerified = Boolean(token.phoneVerified);
      session.user.roleSlug = (token.roleSlug as string | null) ?? null;
      session.user.roleName = (token.roleName as string | null) ?? null;
      session.user.providerId = (token.providerId as string | null) ?? null;
      session.user.status = (token.status as string | null) ?? "ACTIVE";
      session.user.onboardingStatus = (token.onboardingStatus as string | null) ?? "COMPLETE";
      return session;
    },
  },
});
