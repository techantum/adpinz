import { auth } from "@/auth";
import { resolvePostAuthPath } from "@/lib/auth-routing";
import { clearGoogleReturn, issueGoogleHandoff, readGoogleReturn, requestOrigin } from "@/lib/google-auth";

export async function GET(request: Request) {
  const currentOrigin = requestOrigin(request);
  const session = await auth();
  if (!session?.user?.id) {
    return Response.redirect(new URL("/login?error=OAuthCallback", currentOrigin));
  }

  const stored = await readGoogleReturn();
  await clearGoogleReturn();
  const returnOrigin = stored?.origin || currentOrigin;
  const returnHost = new URL(returnOrigin).host;
  const href = await resolvePostAuthPath(session.user.id, stored?.next || "", returnHost);
  const destination = href.startsWith("http") ? href : new URL(href, returnOrigin).toString();
  const destinationOrigin = new URL(destination).origin;

  if (destinationOrigin === currentOrigin) {
    return Response.redirect(destination);
  }

  const token = await issueGoogleHandoff(session.user.id);
  const handoff = new URL("/api/auth/google-handoff", destinationOrigin);
  handoff.searchParams.set("token", token);
  handoff.searchParams.set("next", destination);
  return Response.redirect(handoff);
}
