import { db } from "@/lib/db";
import { decimal } from "@/lib/format";
import { jsonError, requireRole } from "@/lib/guards";
import { generateInvoicePdf } from "@/lib/invoice-pdf";
import { getInvoiceSetup } from "@/lib/invoice-settings";

export async function GET(request: Request) {
  try {
    await requireRole(["superadmin"]);
    const url = new URL(request.url);
    const asDownload = url.searchParams.get("download") === "1";

    const [invoiceSetup, settings] = await Promise.all([
      getInvoiceSetup(),
      db.platformSetting.findUnique({ where: { id: "default" } }),
    ]);

    const gstRate = decimal(settings?.gstRate ?? 18);
    const subtotal = 100000;
    const gstAmount = Math.round((subtotal * gstRate) / 100);
    const totalAmount = subtotal + gstAmount;
    const prefix = invoiceSetup.invoicePrefix || "INV";
    const sampleNumber = `${prefix}-${new Date().getFullYear()}-SAMPLE`;

    const pdfBytes = await generateInvoicePdf({
      logoPath: invoiceSetup.logoPath,
      companyName: invoiceSetup.companyName,
      invoiceTitle: invoiceSetup.invoiceTitle,
      companyGstin: invoiceSetup.gstin,
      companyPan: invoiceSetup.panNumber,
      officeAddress: invoiceSetup.address,
      supportEmail: invoiceSetup.email,
      supportPhone: invoiceSetup.phone,
      website: invoiceSetup.website,
      bankDetails: invoiceSetup.bankDetails,
      termsText: invoiceSetup.termsText,
      footerText: invoiceSetup.footerText,
      signatoryLabel: invoiceSetup.signatoryLabel,

      invoiceNumber: sampleNumber,
      issuedAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      orderCode: "SAMPLE01",
      orderStatus: "CONFIRMED",
      paymentStatus: "PAID",
      channel: "B2B Agent",
      source: "Agent Portal",
      campaignPeriod: "01 Jan 2027 - 31 Jan 2027",
      provider: {
        companyName: "Sample Channel Partner Media Pvt. Ltd.",
        partnerCode: "PRT-001",
        gstNumber: "36AABCS1234F1Z5",
        location: "Banjara Hills, Hyderabad",
      },
      advertiser: {
        name: "Sample Client / Advertiser",
        brandName: "Sample Brand",
        email: "client@example.com",
        phone: "+91 98765 43210",
        agentLine: "Agent: Sample Agent (AGT-001)",
      },
      item: {
        campaignName: "Sample Launch Campaign",
        listingTitle: "Prime Junction Backlit Hoarding",
        categoryLine: "Outdoor - Hoardings",
        specsLine: "40x20 ft - Frontlit / Backlit",
        locationLine: "Jubilee Hills, Hyderabad",
        addressLine: "Road No. 36, Main Junction",
        startDate: "01 Jan 2027",
        endDate: "31 Jan 2027",
      },
      gstRate,
      subtotal,
      gstAmount,
      totalAmount,
      paidAmount: totalAmount,
      balanceDue: 0,
      payments: [
        {
          transactionId: "TXN-SAMPLE-0001",
          method: "UPI",
          date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
          status: "PAID",
          amount: totalAmount,
        },
      ],
    });

    const disposition = asDownload ? "attachment" : "inline";
    return new Response(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${disposition}; filename="${sampleNumber}.pdf"`,
        "Content-Length": String(pdfBytes.byteLength),
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    return jsonError(error);
  }
}
