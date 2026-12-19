import { signIn } from "@/auth";
import {
  canonicalAuthOrigin,
  googleOAuthConfigured,
  requestOrigin,
  safeAuthOrigin,
  safeNextPath,
  setGoogleReturn,
} from "@/lib/google-auth";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const next = safeNextPath(url.searchParams.get("next"));
  const currentOrigin = requestOrigin(request);
  const canonical = canonicalAuthOrigin();

  if (!googleOAuthConfigured()) {
    return Response.redirect(new URL("/login?error=Configuration", currentOrigin));
  }

  if (currentOrigin !== canonical) {
    const bounce = new URL("/api/auth/google-start", canonical);
    bounce.searchParams.set("return", currentOrigin);
    if (next) bounce.searchParams.set("next", next);
    return Response.redirect(bounce);
  }

  const returnOrigin = safeAuthOrigin(url.searchParams.get("return")) || canonical;
  await setGoogleReturn(returnOrigin, next);
  await signIn("google", { redirectTo: "/api/auth/complete" });
}
