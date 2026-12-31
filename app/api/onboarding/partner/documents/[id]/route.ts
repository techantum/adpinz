import { readFile } from "node:fs/promises";
import { jsonError, requireOnboardingPartner, requireRole } from "@/lib/guards";
import { db } from "@/lib/db";
import { partnerDocumentAbsolutePath } from "@/lib/partner-onboarding-write";
import { hasAssignedRole } from "@/lib/guards";
import { auth } from "@/auth";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const { id } = await context.params;
    const doc = await db.partnerDocument.findUnique({ where: { id } });
    if (!doc) return Response.json({ error: "Document not found." }, { status: 404 });

    const isAdmin = await hasAssignedRole(session.user.id, ["superadmin"]);
    if (!isAdmin) {
      const { providerId } = await requireOnboardingPartner();
      if (doc.providerId !== providerId) {
        return Response.json({ error: "Document not found." }, { status: 404 });
      }
    } else {
      await requireRole(["superadmin"]);
    }

    const bytes = await readFile(partnerDocumentAbsolutePath(doc.storageKey));
    return new Response(bytes, {
      headers: {
        "Content-Type": doc.mimeType || "application/octet-stream",
        "Content-Disposition": `inline; filename="${doc.fileName.replace(/"/g, "")}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    return jsonError(error);
  }
}
