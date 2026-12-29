import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { db } from "@/lib/db";
import { consumeOtp } from "@/lib/otp";
import { logAuthActivity } from "@/lib/activity";
import { clearLoginTicket, readLoginTicket } from "@/lib/login-ticket";
import { googleOAuthConfigured, googleOAuthCredentials, readGoogleHandoff, readGoogleReturn, safeAuthOrigin } from "@/lib/google-auth";
import { detectPortal } from "@/lib/portal";

async function loadUserContext(userId: string) {
  const user = await db.user.findUnique({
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
  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    const data: Record<string, unknown> = {};
    if (!existing.emailVerified) data.emailVerified = new Date();
    if (extras?.googleId && !existing.googleId) data.googleId = extras.googleId;
    if (extras?.image && !existing.avatarUrl) data.avatarUrl = extras.image;
    if (Object.keys(data).length) {
      return db.user.update({ where: { id: existing.id }, data });
    }
    return existing;
  }

  const created = await db.user.create({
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

const googleCredentials = googleOAuthCredentials();
const googleEnabled = googleOAuthConfigured();

const cookieDomain = process.env.AUTH_COOKIE_DOMAIN || undefined;

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  pages: { signIn: "/login" },
  cookies: cookieDomain
    ? {
        sessionToken: {
          name: process.env.NODE_ENV === "production" ? "__Secure-authjs.session-token" : "authjs.session-token",
          options: { httpOnly: true, sameSite: "lax", path: "/", secure: process.env.NODE_ENV === "production", domain: cookieDomain },
        },
      }
    : undefined,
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

        const existing = await db.user.findUnique({ where: { email } });
        if (!existing) {
          const { headers } = await import("next/headers");
          const host = (await headers()).get("host");
          const { detectPortal } = await import("@/lib/portal");
          const portal = detectPortal(host);
          if (portal === "admin" || portal === "partner") return null;
        }
        const user = existing || (await findOrCreateUser(email));
        await logAuthActivity({
          userId: user.id,
          email,
          action: "EMAIL_OTP_LOGIN",
          detail: "Signed in with email OTP.",
        });
        return loadUserContext(user.id);
      },
    }),
    Credentials({
      id: "handoff",
      name: "Google handoff",
      credentials: { token: { label: "Token", type: "text" } },
      async authorize(credentials) {
        const userId = await readGoogleHandoff(String(credentials?.token || ""));
        if (!userId) return null;
        return loadUserContext(userId);
      },
    }),
    ...(googleEnabled
      ? [
          Google({
            clientId: googleCredentials.clientId,
            clientSecret: googleCredentials.clientSecret,
          }),
        ]
      : []),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider !== "google") return true;
      const email = user.email?.trim().toLowerCase();
      if (!email) return false;
      if (profile && "email_verified" in profile && profile.email_verified === false) return false;

      const stored = await readGoogleReturn();
      const { headers } = await import("next/headers");
      const host = stored ? new URL(stored.origin).host : (await headers()).get("host");
      const existing = await db.user.findUnique({ where: { email } });
      if (!existing && (detectPortal(host) === "admin" || detectPortal(host) === "partner")) return false;

      const googleId = account.providerAccountId;
      if (existing?.googleId && existing.googleId !== googleId) return false;
      const linked = await db.user.findUnique({ where: { googleId } });
      if (linked && linked.email !== email) return false;

      const saved = await findOrCreateUser(email, {
        name: user.name,
        image: user.image,
        googleId,
      });
      await logAuthActivity({
        userId: saved.id,
        email,
        action: "GOOGLE_LOGIN",
        detail: "Signed in with Google.",
      });
      return true;
    },
    async jwt({ token, user, trigger }) {
      const userId = user?.email
        ? (await db.user.findUnique({ where: { email: user.email.toLowerCase() } }))?.id
        : token.id;
      if (userId) {
        const ctx = await loadUserContext(String(userId));
        if (ctx) Object.assign(token, ctx);
      }
      void trigger;
      return token;
    },
    async redirect({ url, baseUrl }) {
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      if (safeAuthOrigin(url)) return url;
      return baseUrl;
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
