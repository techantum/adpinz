import { z } from "zod";
import { db, type InputJsonValue } from "@/lib/db";
import { jsonError, requireRole } from "@/lib/guards";
import { listDocumentRequirements, resetDocRequirementsBootstrapCache } from "@/lib/partner-onboarding";
import { logAudit } from "@/lib/audit";

const schema = z.object({
  id: z.string().optional(),
  name: z.string().min(2),
  code: z.string().min(2),
  description: z.string().optional(),
  businessTypes: z.array(z.string()).optional(),
  categories: z.array(z.string()).optional(),
  subcategories: z.array(z.string()).optional(),
  gstRequiredOnly: z.boolean().optional(),
  isMandatory: z.boolean().optional(),
  acceptedFormats: z.array(z.string()).optional(),
  maxFileSizeMb: z.number().int().min(1).max(25).optional(),
  expiryDateRequired: z.boolean().optional(),
  documentNumberRequired: z.boolean().optional(),
  acceptedAlternatives: z.string().optional(),
  displayOrder: z.number().int().optional(),
  isActive: z.boolean().optional(),
});

export async function GET() {
  try {
    await requireRole(["superadmin"]);
    return Response.json({ requirements: await listDocumentRequirements(true) });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    const admin = await requireRole(["superadmin"]);
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Enter the document requirement details." }, { status: 400 });
    const data = parsed.data;
    const created = await db.partnerDocumentRequirement.create({
      data: {
        name: data.name,
        code: data.code.trim().toUpperCase().replace(/[^A-Z0-9_]/g, "_"),
        description: data.description || "",
        businessTypesJson: (data.businessTypes || []) as InputJsonValue,
        categoriesJson: (data.categories || []) as InputJsonValue,
        subcategoriesJson: (data.subcategories || []) as InputJsonValue,
        gstRequiredOnly: Boolean(data.gstRequiredOnly),
        isMandatory: data.isMandatory !== false,
        acceptedFormatsJson: (data.acceptedFormats || ["pdf", "jpg", "jpeg", "png"]) as InputJsonValue,
        maxFileSizeMb: data.maxFileSizeMb || 10,
        expiryDateRequired: Boolean(data.expiryDateRequired),
        documentNumberRequired: Boolean(data.documentNumberRequired),
        acceptedAlternatives: data.acceptedAlternatives || "",
        displayOrder: data.displayOrder || 0,
        isActive: data.isActive !== false,
      },
    });
    resetDocRequirementsBootstrapCache();
    await logAudit({
      actorId: admin.id,
      action: "DOCUMENT_REQUIREMENT_CREATED",
      entityType: "PartnerDocumentRequirement",
      entityId: created.id,
      detail: created.code,
    });
    return Response.json({ requirement: created });
  } catch (error) {
    return jsonError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const admin = await requireRole(["superadmin"]);
    const parsed = schema.partial().extend({ id: z.string().min(1) }).safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Select a document requirement to update." }, { status: 400 });
    const data = parsed.data;
    const updated = await db.partnerDocumentRequirement.update({
      where: { id: data.id },
      data: {
        ...(data.name ? { name: data.name } : {}),
        ...(data.description !== undefined ? { description: data.description } : {}),
        ...(data.businessTypes ? { businessTypesJson: data.businessTypes as InputJsonValue } : {}),
        ...(data.categories ? { categoriesJson: data.categories as InputJsonValue } : {}),
        ...(data.subcategories ? { subcategoriesJson: data.subcategories as InputJsonValue } : {}),
        ...(typeof data.gstRequiredOnly === "boolean" ? { gstRequiredOnly: data.gstRequiredOnly } : {}),
        ...(typeof data.isMandatory === "boolean" ? { isMandatory: data.isMandatory } : {}),
        ...(data.acceptedFormats ? { acceptedFormatsJson: data.acceptedFormats as InputJsonValue } : {}),
        ...(typeof data.maxFileSizeMb === "number" ? { maxFileSizeMb: data.maxFileSizeMb } : {}),
        ...(typeof data.expiryDateRequired === "boolean" ? { expiryDateRequired: data.expiryDateRequired } : {}),
        ...(typeof data.documentNumberRequired === "boolean" ? { documentNumberRequired: data.documentNumberRequired } : {}),
        ...(data.acceptedAlternatives !== undefined ? { acceptedAlternatives: data.acceptedAlternatives } : {}),
        ...(typeof data.displayOrder === "number" ? { displayOrder: data.displayOrder } : {}),
        ...(typeof data.isActive === "boolean" ? { isActive: data.isActive } : {}),
      },
    });
    resetDocRequirementsBootstrapCache();
    await logAudit({
      actorId: admin.id,
      action: "DOCUMENT_REQUIREMENT_UPDATED",
      entityType: "PartnerDocumentRequirement",
      entityId: updated.id,
      detail: updated.code,
    });
    return Response.json({ requirement: updated });
  } catch (error) {
    return jsonError(error);
  }
}
