import { z } from "zod";
import { db } from "@/lib/db";
import { decimal } from "@/lib/format";
import { jsonError, requireRole } from "@/lib/guards";
import { logAudit } from "@/lib/audit";
import {
  getGovernanceConfig,
  getInvoiceSetup,
  saveGovernanceConfig,
  saveInvoiceSetup,
} from "@/lib/invoice-settings";

const invoiceSetupSchema = z.object({
  logoPath: z.string().optional(),
  companyName: z.string().min(1, "Company name is required."),
  invoiceTitle: z.string().min(1, "Invoice heading is required."),
  invoicePrefix: z.string().min(1).max(16),
  gstin: z.string().optional(),
  panNumber: z.string().optional(),
  address: z.string().optional(),
  email: z.string().optional(),
  phone: z.string().optional(),
  website: z.string().optional(),
  bankDetails: z.string().optional(),
  termsText: z.string().optional(),
  footerText: z.string().optional(),
  signatoryLabel: z.string().optional(),
});

const putSchema = z.object({
  section: z.enum(["invoice", "commissions", "governance"]),
  invoiceSetup: invoiceSetupSchema.optional(),
  gstRate: z.number().min(0).max(50).optional(),
  defaultCommission: z.number().min(0).max(50).optional(),
  outdoorCommission: z.number().min(0).max(50).optional(),
  indoorCommission: z.number().min(0).max(50).optional(),
  digitalCommission: z.number().min(0).max(50).optional(),
  mandatoryMobileCheckout: z.boolean().optional(),
  holdEscrowUntilProof: z.boolean().optional(),
  manualListingModeration: z.boolean().optional(),
});

export async function GET() {
  try {
    await requireRole(["superadmin"]);
    const [platform, invoiceSetup, governance] = await Promise.all([
      db.platformSetting.findUnique({ where: { id: "default" } }),
      getInvoiceSetup(),
      getGovernanceConfig(),
    ]);

    return Response.json({
      gstRate: decimal(platform?.gstRate ?? 18),
      defaultCommission: decimal(platform?.defaultCommission ?? 10),
      governance,
      invoiceSetup,
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function PUT(request: Request) {
  try {
    const admin = await requireRole(["superadmin"]);
    const parsed = putSchema.safeParse(await request.json());
    if (!parsed.success) {
      return Response.json(
        { error: parsed.error.issues[0]?.message || "Invalid settings payload." },
        { status: 400 }
      );
    }

    const body = parsed.data;

    if (body.section === "invoice") {
      if (!body.invoiceSetup) {
        return Response.json({ error: "Invoice setup data is required." }, { status: 400 });
      }
      const saved = await saveInvoiceSetup(body.invoiceSetup);
      await logAudit({
        actorId: admin.id,
        action: "INVOICE_SETUP_UPDATED",
        entityType: "SiteBranding",
        entityId: "default",
        detail: `${saved.companyName} (${saved.invoicePrefix})`,
      });
      return Response.json({ invoiceSetup: saved });
    }

    if (body.section === "commissions") {
      const platform = await db.platformSetting.update({
        where: { id: "default" },
        data: {
          ...(typeof body.gstRate === "number" ? { gstRate: body.gstRate } : {}),
          ...(typeof body.defaultCommission === "number" ? { defaultCommission: body.defaultCommission } : {}),
        },
      });
      const governance = await saveGovernanceConfig({
        ...(typeof body.outdoorCommission === "number" ? { outdoorCommission: body.outdoorCommission } : {}),
        ...(typeof body.indoorCommission === "number" ? { indoorCommission: body.indoorCommission } : {}),
        ...(typeof body.digitalCommission === "number" ? { digitalCommission: body.digitalCommission } : {}),
      });
      await logAudit({
        actorId: admin.id,
        action: "COMMISSION_SETTINGS_UPDATED",
        entityType: "PlatformSetting",
        entityId: "default",
        detail: `GST ${decimal(platform.gstRate)}%, Default Commission ${decimal(platform.defaultCommission)}%`,
      });
      return Response.json({
        gstRate: decimal(platform.gstRate),
        defaultCommission: decimal(platform.defaultCommission),
        governance,
      });
    }

    const governance = await saveGovernanceConfig({
      ...(typeof body.mandatoryMobileCheckout === "boolean"
        ? { mandatoryMobileCheckout: body.mandatoryMobileCheckout }
        : {}),
      ...(typeof body.holdEscrowUntilProof === "boolean"
        ? { holdEscrowUntilProof: body.holdEscrowUntilProof }
        : {}),
      ...(typeof body.manualListingModeration === "boolean"
        ? { manualListingModeration: body.manualListingModeration }
        : {}),
    });

    await logAudit({
      actorId: admin.id,
      action: "GOVERNANCE_SETTINGS_UPDATED",
      entityType: "SiteBranding",
      entityId: "default",
      detail: "Governance & escrow controls updated",
    });

    return Response.json({ governance });
  } catch (error) {
    return jsonError(error);
  }
}
