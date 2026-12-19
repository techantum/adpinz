import { signIn } from "@/auth";
import { readGoogleHandoff, requestOrigin, safeAuthOrigin } from "@/lib/google-auth";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const currentOrigin = requestOrigin(request);
  const userId = await readGoogleHandoff(url.searchParams.get("token") || "");
  const next = url.searchParams.get("next") || "/";
  const destinationOrigin = safeAuthOrigin(next) || (next.startsWith("/") ? currentOrigin : null);

  if (!userId || destinationOrigin !== currentOrigin) {
    return Response.redirect(new URL("/login?error=OAuthCallback", currentOrigin));
  }

  await signIn("handoff", { token: url.searchParams.get("token") || "", redirectTo: next });
}
