import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { portalOrigin } from "@/lib/portal";

const RETURN_COOKIE = "adpinz-google-return";

function secret() {
  return new TextEncoder().encode(process.env.AUTH_SECRET || "adpinz-dev-auth-secret-change-in-production-32b");
}

function firstEnv(...names: string[]) {
  for (const name of names) {
    const value = process.env[name]?.trim();
    if (value) return value;
  }
  return "";
}

export function googleOAuthCredentials() {
  return {
    clientId: firstEnv("GOOGLE_CLIENT_ID", "GOOGLE_OAUTH_CLIENT_ID", "AUTH_GOOGLE_ID", "NEXT_PUBLIC_GOOGLE_CLIENT_ID"),
    clientSecret: firstEnv("GOOGLE_CLIENT_SECRET", "GOOGLE_OAUTH_CLIENT_SECRET", "AUTH_GOOGLE_SECRET"),
  };
}

export function googleOAuthConfigured() {
  const { clientId, clientSecret } = googleOAuthCredentials();
  return Boolean(clientId && clientSecret);
}

export function canonicalAuthOrigin() {
  const raw = process.env.AUTH_URL?.trim() || "http://localhost:3000";
  return new URL(raw).origin;
}

export function requestOrigin(request: Request) {
  const host = request.headers.get("host") || "localhost:3000";
  const proto = request.headers.get("x-forwarded-proto") || (process.env.NODE_ENV === "production" ? "https" : "http");
  return `${proto}://${host}`;
}

export function safeAuthOrigin(value?: string | null) {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (process.env.AUTH_COOKIE_DOMAIN && process.env.AUTH_URL) {
      const canonical = new URL(canonicalAuthOrigin());
      const portals = ["public", "admin", "provider", "customer"] as const;
      return portals.some((kind) => portalOrigin(kind, canonical.host, canonical.protocol.slice(0, -1)) === url.origin)
        ? url.origin
        : null;
    }
    const host = url.hostname.toLowerCase();
    const allowed =
      host === "localhost" ||
      host.endsWith(".localhost") ||
      host === "adpinz.com" ||
      host.endsWith(".adpinz.com");
    if (!allowed) return null;
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.origin;
  } catch {
    return null;
  }
}

export function safeNextPath(value?: string | null) {
  if (!value) return "";
  if (value.startsWith("/") && !value.startsWith("//") && !value.startsWith("/login")) return value;
  return "";
}

export async function setGoogleReturn(origin: string, next: string) {
  const token = await new SignJWT({ origin, next })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("10m")
    .sign(secret());
  const store = await cookies();
  store.set(RETURN_COOKIE, token, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 600 });
}

export async function readGoogleReturn() {
  const store = await cookies();
  const token = store.get(RETURN_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    const origin = safeAuthOrigin(String(payload.origin || ""));
    if (!origin) return null;
    return { origin, next: safeNextPath(String(payload.next || "")) };
  } catch {
    return null;
  }
}

export async function clearGoogleReturn() {
  const store = await cookies();
  store.delete(RETURN_COOKIE);
}

export async function issueGoogleHandoff(userId: string) {
  return new SignJWT({ userId, purpose: "google-handoff" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("2m")
    .sign(secret());
}

export async function readGoogleHandoff(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret());
    if (payload.purpose !== "google-handoff") return null;
    const userId = String(payload.userId || "");
    return userId || null;
  } catch {
    return null;
  }
}
