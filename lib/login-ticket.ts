import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE = "adpinz-login-ticket";

function secret() {
  return new TextEncoder().encode(process.env.AUTH_SECRET || "adpinz-dev-auth-secret-change-in-production-32b");
}

export async function issueLoginTicket(email: string) {
  const token = await new SignJWT({ email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("3m")
    .sign(secret());
  const store = await cookies();
  store.set(COOKIE, token, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 180 });
}

export async function readLoginTicket() {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return String(payload.email || "").toLowerCase() || null;
  } catch {
    return null;
  }
}

export async function clearLoginTicket() {
  const store = await cookies();
  store.delete(COOKIE);
}
