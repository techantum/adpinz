import { db, type InputJsonValue } from "@/lib/db";
import { DEFAULT_BRANDING_CONFIG } from "@/lib/cms";

export type InvoiceSetupConfig = {
  logoPath: string;
  companyName: string;
  invoiceTitle: string;
  invoicePrefix: string;
  gstin: string;
  panNumber: string;
  address: string;
  email: string;
  phone: string;
  website: string;
  bankDetails: string;
  termsText: string;
  footerText: string;
  signatoryLabel: string;
};

export type GovernanceConfig = {
  mandatoryMobileCheckout: boolean;
  holdEscrowUntilProof: boolean;
  manualListingModeration: boolean;
  outdoorCommission: number;
  indoorCommission: number;
  digitalCommission: number;
};

export const DEFAULT_INVOICE_SETUP: InvoiceSetupConfig = {
  logoPath: "",
  companyName: DEFAULT_BRANDING_CONFIG.companyName,
  invoiceTitle: "TAX INVOICE",
  invoicePrefix: "INV",
  gstin: DEFAULT_BRANDING_CONFIG.gstin,
  panNumber: "",
  address: "Hyderabad, Telangana, India",
  email: "support@adpinz.com",
  phone: "",
  website: "https://adpinz.com",
  bankDetails: "",
  termsText: "Payment is due upon receipt unless otherwise agreed on PO/NEFT terms. All disputes are subject to local jurisdiction.",
  footerText: "This is a computer-generated GST tax invoice. No physical signature is required.",
  signatoryLabel: "Authorized Signatory",
};

export const DEFAULT_GOVERNANCE_CONFIG: GovernanceConfig = {
  mandatoryMobileCheckout: true,
  holdEscrowUntilProof: true,
  manualListingModeration: true,
  outdoorCommission: 12,
  indoorCommission: 10,
  digitalCommission: 14,
};

function asObject(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function str(value: unknown, fallback: string): string {
  return typeof value === "string" ? value : fallback;
}

export async function getInvoiceSetup(): Promise<InvoiceSetupConfig> {
  const branding = await db.siteBranding.findUnique({ where: { id: "default" } });
  const root = asObject(branding?.configJson);
  const raw = asObject(root.invoiceSetup);

  const fallbackCompany = str(root.companyName, DEFAULT_INVOICE_SETUP.companyName);
  const fallbackGstin = str(root.gstin, DEFAULT_INVOICE_SETUP.gstin);
  const fallbackAddress = branding?.address || DEFAULT_INVOICE_SETUP.address;
  const fallbackEmail = branding?.email || DEFAULT_INVOICE_SETUP.email;
  const fallbackPhone = branding?.phone || DEFAULT_INVOICE_SETUP.phone;

  return {
    logoPath: str(raw.logoPath, DEFAULT_INVOICE_SETUP.logoPath),
    companyName: str(raw.companyName, fallbackCompany),
    invoiceTitle: str(raw.invoiceTitle, DEFAULT_INVOICE_SETUP.invoiceTitle),
    invoicePrefix: str(raw.invoicePrefix, DEFAULT_INVOICE_SETUP.invoicePrefix),
    gstin: str(raw.gstin, fallbackGstin),
    panNumber: str(raw.panNumber, DEFAULT_INVOICE_SETUP.panNumber),
    address: str(raw.address, fallbackAddress),
    email: str(raw.email, fallbackEmail),
    phone: str(raw.phone, fallbackPhone),
    website: str(raw.website, DEFAULT_INVOICE_SETUP.website),
    bankDetails: str(raw.bankDetails, DEFAULT_INVOICE_SETUP.bankDetails),
    termsText: str(raw.termsText, DEFAULT_INVOICE_SETUP.termsText),
    footerText: str(raw.footerText, DEFAULT_INVOICE_SETUP.footerText),
    signatoryLabel: str(raw.signatoryLabel, DEFAULT_INVOICE_SETUP.signatoryLabel),
  };
}

export async function getGovernanceConfig(): Promise<GovernanceConfig> {
  const branding = await db.siteBranding.findUnique({ where: { id: "default" } });
  const root = asObject(branding?.configJson);
  const raw = asObject(root.governanceSettings);
  return {
    mandatoryMobileCheckout:
      typeof raw.mandatoryMobileCheckout === "boolean"
        ? raw.mandatoryMobileCheckout
        : DEFAULT_GOVERNANCE_CONFIG.mandatoryMobileCheckout,
    holdEscrowUntilProof:
      typeof raw.holdEscrowUntilProof === "boolean"
        ? raw.holdEscrowUntilProof
        : DEFAULT_GOVERNANCE_CONFIG.holdEscrowUntilProof,
    manualListingModeration:
      typeof raw.manualListingModeration === "boolean"
        ? raw.manualListingModeration
        : DEFAULT_GOVERNANCE_CONFIG.manualListingModeration,
    outdoorCommission:
      typeof raw.outdoorCommission === "number" ? raw.outdoorCommission : DEFAULT_GOVERNANCE_CONFIG.outdoorCommission,
    indoorCommission:
      typeof raw.indoorCommission === "number" ? raw.indoorCommission : DEFAULT_GOVERNANCE_CONFIG.indoorCommission,
    digitalCommission:
      typeof raw.digitalCommission === "number" ? raw.digitalCommission : DEFAULT_GOVERNANCE_CONFIG.digitalCommission,
  };
}

export async function saveInvoiceSetup(next: Partial<InvoiceSetupConfig>): Promise<InvoiceSetupConfig> {
  const branding = await db.siteBranding.findUnique({ where: { id: "default" } });
  const currentRoot = asObject(branding?.configJson);
  const currentSetup = await getInvoiceSetup();
  const merged: InvoiceSetupConfig = {
    ...currentSetup,
    ...next,
    invoicePrefix: (next.invoicePrefix ?? currentSetup.invoicePrefix).trim().toUpperCase().replace(/[^A-Z0-9-]/g, "") || "INV",
    invoiceTitle: (next.invoiceTitle ?? currentSetup.invoiceTitle).trim() || "TAX INVOICE",
  };

  await db.siteBranding.update({
    where: { id: "default" },
    data: {
      configJson: {
        ...currentRoot,
        invoiceSetup: merged,
      } as InputJsonValue,
    },
  });

  return merged;
}

export async function saveGovernanceConfig(next: Partial<GovernanceConfig>): Promise<GovernanceConfig> {
  const branding = await db.siteBranding.findUnique({ where: { id: "default" } });
  const currentRoot = asObject(branding?.configJson);
  const current = await getGovernanceConfig();
  const merged: GovernanceConfig = { ...current, ...next };

  await db.siteBranding.update({
    where: { id: "default" },
    data: {
      configJson: {
        ...currentRoot,
        governanceSettings: merged,
      } as InputJsonValue,
    },
  });

  return merged;
}
