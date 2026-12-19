import { auth } from "@/auth";
import { resolvePostAuthPath } from "@/lib/auth-routing";

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const next = new URL(request.url).searchParams.get("next");
  const href = await resolvePostAuthPath(session.user.id, next, request.headers.get("host"));
  return Response.json({ href });
}
