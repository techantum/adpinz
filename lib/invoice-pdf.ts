import { readFile } from "node:fs/promises";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFImage, type PDFPage } from "pdf-lib";

export type InvoicePdfInput = {
  // Static customizable invoice setup fields (from Super Admin Settings)
  logoPath?: string;
  companyName: string;
  invoiceTitle: string;
  companyGstin: string;
  companyPan?: string;
  officeAddress: string;
  supportEmail: string;
  supportPhone: string;
  website?: string;
  bankDetails?: string;
  termsText?: string;
  footerText: string;
  signatoryLabel?: string;

  // Dynamic per-order / client / partner fields
  invoiceNumber: string;
  issuedAt: string;
  orderCode: string;
  orderStatus: string;
  paymentStatus: string;
  channel: string;
  source: string;
  campaignPeriod: string;
  provider: {
    companyName: string;
    partnerCode: string;
    gstNumber: string;
    location: string;
  };
  advertiser: {
    name: string;
    brandName: string;
    email: string;
    phone: string;
    agentLine: string;
  };
  item: {
    campaignName: string;
    listingTitle: string;
    categoryLine: string;
    specsLine: string;
    locationLine: string;
    addressLine: string;
    startDate: string;
    endDate: string;
  };
  gstRate: number;
  subtotal: number;
  gstAmount: number;
  totalAmount: number;
  paidAmount: number;
  balanceDue: number;
  payments: {
    transactionId: string;
    method: string;
    date: string;
    status: string;
    amount: number;
  }[];
};

function sanitize(text: string | null | undefined): string {
  return String(text ?? "")
    .replace(/₹/g, "Rs. ")
    .replace(/[–—]/g, "-")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/•|·/g, "-")
    .replace(/→/g, "->")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeMultiline(text: string | null | undefined): string[] {
  return String(text ?? "")
    .split(/\r?\n/)
    .map((line) => sanitize(line))
    .filter(Boolean);
}

function money(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `INR ${safe.toLocaleString("en-IN")}`;
}

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const clean = sanitize(text);
  if (!clean) return [""];
  const words = clean.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      if (font.widthOfTextAtSize(word, size) <= maxWidth) {
        current = word;
      } else {
        let chunk = "";
        for (const ch of word) {
          if (font.widthOfTextAtSize(chunk + ch, size) <= maxWidth) {
            chunk += ch;
          } else {
            if (chunk) lines.push(chunk);
            chunk = ch;
          }
        }
        current = chunk;
      }
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [""];
}

function wrapMultiline(text: string | null | undefined, font: PDFFont, size: number, maxWidth: number): string[] {
  const paragraphs = sanitizeMultiline(text);
  const out: string[] = [];
  for (const p of paragraphs) {
    out.push(...wrapText(p, font, size, maxWidth));
  }
  return out;
}

function drawRight(
  page: PDFPage,
  text: string,
  rightX: number,
  y: number,
  font: PDFFont,
  size: number,
  color: ReturnType<typeof rgb>
) {
  const clean = sanitize(text);
  const w = font.widthOfTextAtSize(clean, size);
  page.drawText(clean, { x: rightX - w, y, size, font, color });
}

async function tryEmbedLogo(pdf: PDFDocument, logoPath?: string): Promise<PDFImage | null> {
  if (!logoPath || !logoPath.trim()) return null;
  const trimmed = logoPath.trim();
  try {
    let bytes: Uint8Array | null = null;
    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
      const response = await fetch(trimmed);
      if (!response.ok) return null;
      bytes = new Uint8Array(await response.arrayBuffer());
    } else {
      const relative = trimmed.replace(/^\/+/, "");
      const resolved = path.resolve(process.cwd(), "public", relative);
      const publicRoot = path.resolve(process.cwd(), "public");
      if (!resolved.startsWith(publicRoot)) return null;
      bytes = new Uint8Array(await readFile(resolved));
    }
    if (!bytes || bytes.length < 8) return null;
    // PNG magic bytes: 89 50 4E 47
    if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
      return await pdf.embedPng(bytes);
    }
    // JPEG magic bytes: FF D8 FF
    if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
      return await pdf.embedJpg(bytes);
    }
    return null;
  } catch {
    return null;
  }
}

export async function generateInvoicePdf(input: InvoicePdfInput): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`${sanitize(input.invoiceTitle)} ${sanitize(input.invoiceNumber)}`);
  pdf.setAuthor(sanitize(input.companyName));
  pdf.setCreator(sanitize(input.companyName));

  const pageWidth = 595.28; // A4 pt
  const pageHeight = 841.89;
  const margin = 36;
  const contentWidth = pageWidth - margin * 2;
  const rightEdge = pageWidth - margin;

  const fontRegular = await pdf.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdf.embedFont(StandardFonts.HelveticaBold);

  const dark = rgb(0.08, 0.08, 0.09);
  const yellow = rgb(0.956, 0.827, 0);
  const ink = rgb(0.09, 0.11, 0.15);
  const muted = rgb(0.42, 0.45, 0.5);
  const lightMuted = rgb(0.82, 0.84, 0.87);
  const border = rgb(0.86, 0.88, 0.9);
  const subtleBg = rgb(0.97, 0.975, 0.98);
  const tableHeadBg = rgb(0.94, 0.95, 0.96);
  const white = rgb(1, 1, 1);

  const embeddedLogo = await tryEmbedLogo(pdf, input.logoPath);

  const page = pdf.addPage([pageWidth, pageHeight]);

  // 1. Header Banner (Customizable Logo, Company Name, Address, GSTIN, PAN, Contact)
  const addressLines = wrapMultiline(input.officeAddress, fontRegular, 8.5, 290).slice(0, 2);
  const taxParts = [
    input.companyGstin ? `GSTIN: ${sanitize(input.companyGstin)}` : "",
    input.companyPan ? `PAN: ${sanitize(input.companyPan)}` : "",
  ].filter(Boolean);
  const contactParts = [input.supportEmail, input.supportPhone, input.website].map(sanitize).filter(Boolean);

  const headerHeight = embeddedLogo ? 124 : 118;
  const headerY = pageHeight - headerHeight;
  page.drawRectangle({ x: 0, y: headerY, width: pageWidth, height: headerHeight, color: dark });
  page.drawRectangle({ x: 0, y: headerY, width: pageWidth, height: 3.5, color: yellow });

  let leftY = pageHeight - 24;
  if (embeddedLogo) {
    const maxLogoH = 34;
    const maxLogoW = 140;
    const scale = Math.min(maxLogoW / embeddedLogo.width, maxLogoH / embeddedLogo.height, 1);
    const drawW = embeddedLogo.width * scale;
    const drawH = embeddedLogo.height * scale;
    page.drawImage(embeddedLogo, {
      x: margin,
      y: pageHeight - 16 - drawH,
      width: drawW,
      height: drawH,
    });
    // Also print company legal name next to or below logo
    page.drawText(sanitize(input.companyName), {
      x: margin,
      y: pageHeight - 16 - drawH - 14,
      size: 10.5,
      font: fontBold,
      color: yellow,
    });
    leftY = pageHeight - 16 - drawH - 27;
  } else {
    page.drawText(wrapText(input.companyName, fontBold, 17, 300)[0], {
      x: margin,
      y: pageHeight - 36,
      size: 17,
      font: fontBold,
      color: yellow,
    });
    leftY = pageHeight - 53;
  }

  for (const line of addressLines) {
    page.drawText(line, { x: margin, y: leftY, size: 8.5, font: fontRegular, color: lightMuted });
    leftY -= 11.5;
  }
  if (taxParts.length) {
    page.drawText(taxParts.join("  |  "), { x: margin, y: leftY, size: 8.5, font: fontBold, color: white });
    leftY -= 11.5;
  }
  if (contactParts.length) {
    const contactLine = wrapText(contactParts.join("  |  "), fontRegular, 8.2, 310)[0];
    page.drawText(contactLine, { x: margin, y: leftY, size: 8.2, font: fontRegular, color: lightMuted });
  }

  // Right side of header: Invoice Heading, Invoice #, Issued Date, Order #, Status
  drawRight(page, (input.invoiceTitle || "TAX INVOICE").toUpperCase(), rightEdge, pageHeight - 28, fontBold, 9.5, yellow);
  drawRight(page, input.invoiceNumber, rightEdge, pageHeight - 47, fontBold, 15.5, white);
  drawRight(
    page,
    `Issued: ${input.issuedAt}  |  Order: #${input.orderCode}`,
    rightEdge,
    pageHeight - 64,
    fontRegular,
    8.5,
    lightMuted
  );
  drawRight(
    page,
    `Payment Status: ${input.paymentStatus.toUpperCase()}`,
    rightEdge,
    pageHeight - 80,
    fontBold,
    8.8,
    yellow
  );

  let y = headerY - 18;

  // 2. Dynamic Partner & Client Cards
  const cardGap = 12;
  const cardW = (contentWidth - cardGap) / 2;
  const cardH = 96;
  const cardY = y - cardH;

  // Provider Card
  page.drawRectangle({ x: margin, y: cardY, width: cardW, height: cardH, color: subtleBg, borderColor: border, borderWidth: 0.9 });
  page.drawText("SERVICE PROVIDER / CHANNEL PARTNER", { x: margin + 10, y: y - 15, size: 7.2, font: fontBold, color: muted });
  page.drawText(wrapText(input.provider.companyName, fontBold, 10.8, cardW - 20)[0], {
    x: margin + 10,
    y: y - 30,
    size: 10.8,
    font: fontBold,
    color: ink,
  });
  const providerLines = [
    `Partner Code: ${input.provider.partnerCode || "-"}`,
    `GSTIN: ${input.provider.gstNumber || "-"}`,
    ...wrapText(input.provider.location || "-", fontRegular, 8.5, cardW - 20).slice(0, 2),
  ];
  let py = y - 44;
  for (const line of providerLines) {
    page.drawText(sanitize(line), { x: margin + 10, y: py, size: 8.5, font: fontRegular, color: ink });
    py -= 12;
  }

  // Advertiser / Client Card
  const card2X = margin + cardW + cardGap;
  page.drawRectangle({ x: card2X, y: cardY, width: cardW, height: cardH, color: subtleBg, borderColor: border, borderWidth: 0.9 });
  page.drawText("BILLED TO / CLIENT", { x: card2X + 10, y: y - 15, size: 7.2, font: fontBold, color: muted });
  page.drawText(wrapText(input.advertiser.name, fontBold, 10.8, cardW - 20)[0], {
    x: card2X + 10,
    y: y - 30,
    size: 10.8,
    font: fontBold,
    color: ink,
  });
  const advLines = [
    ...(input.advertiser.brandName ? [`Brand: ${input.advertiser.brandName}`] : []),
    `Email: ${input.advertiser.email}`,
    `Phone: ${input.advertiser.phone || "-"}`,
    ...(input.advertiser.agentLine ? [input.advertiser.agentLine] : []),
  ];
  let ay = y - 44;
  for (const line of advLines.slice(0, 4)) {
    page.drawText(wrapText(line, fontRegular, 8.5, cardW - 20)[0], {
      x: card2X + 10,
      y: ay,
      size: 8.5,
      font: fontRegular,
      color: ink,
    });
    ay -= 12;
  }

  y = cardY - 12;

  // 3. Order Metadata Strip
  const metaH = 34;
  const metaY = y - metaH;
  const metaGap = 8;
  const metaW = (contentWidth - metaGap * 3) / 4;
  const metaItems: [string, string][] = [
    ["ORDER STATUS", input.orderStatus],
    ["CHANNEL", input.channel],
    ["SOURCE", input.source],
    ["CAMPAIGN PERIOD", input.campaignPeriod],
  ];
  metaItems.forEach(([label, val], i) => {
    const mx = margin + i * (metaW + metaGap);
    page.drawRectangle({ x: mx, y: metaY, width: metaW, height: metaH, color: white, borderColor: border, borderWidth: 0.8 });
    page.drawText(label, { x: mx + 8, y: y - 12, size: 6.8, font: fontBold, color: muted });
    page.drawText(wrapText(val, fontBold, 8.2, metaW - 14)[0], { x: mx + 8, y: y - 24, size: 8.2, font: fontBold, color: ink });
  });

  y = metaY - 18;

  // 4. Order Line Items Table
  page.drawText("CAMPAIGN & MEDIA INVENTORY LINE ITEMS", { x: margin, y, size: 8.2, font: fontBold, color: muted });
  y -= 8;

  const col1 = margin;
  const col2 = margin + 175;
  const col3 = margin + 305;
  const col4 = margin + 408;

  const headH = 22;
  page.drawRectangle({ x: margin, y: y - headH, width: contentWidth, height: headH, color: tableHeadBg, borderColor: border, borderWidth: 0.8 });
  page.drawText("CAMPAIGN & LISTING", { x: col1 + 8, y: y - 14, size: 7.3, font: fontBold, color: muted });
  page.drawText("CATEGORY / SPECS", { x: col2 + 6, y: y - 14, size: 7.3, font: fontBold, color: muted });
  page.drawText("LOCATION", { x: col3 + 6, y: y - 14, size: 7.3, font: fontBold, color: muted });
  page.drawText("DURATION", { x: col4 + 4, y: y - 14, size: 7.3, font: fontBold, color: muted });
  drawRight(page, "AMOUNT", rightEdge - 8, y - 14, fontBold, 7.3, muted);
  y -= headH;

  const c1Lines = [
    ...wrapText(input.item.campaignName, fontBold, 9, 160).map((t) => ({ t, bold: true })),
    ...wrapText(input.item.listingTitle, fontRegular, 8.3, 160).map((t) => ({ t, bold: false })),
  ];
  const c2Lines = [
    ...wrapText(input.item.categoryLine, fontRegular, 8.3, 120).map((t) => ({ t, bold: false })),
    ...wrapText(input.item.specsLine, fontRegular, 7.8, 120).map((t) => ({ t, bold: false })),
  ];
  const c3Lines = [
    ...wrapText(input.item.locationLine, fontRegular, 8.3, 95).map((t) => ({ t, bold: false })),
    ...wrapText(input.item.addressLine, fontRegular, 7.6, 95).map((t) => ({ t, bold: false })),
  ];
  const c4Lines = [
    { t: sanitize(input.item.startDate), bold: false },
    { t: `to ${sanitize(input.item.endDate)}`, bold: false },
  ];

  const maxLines = Math.max(c1Lines.length, c2Lines.length, c3Lines.length, c4Lines.length, 2);
  const rowH = Math.max(42, maxLines * 11.5 + 14);
  page.drawRectangle({ x: margin, y: y - rowH, width: contentWidth, height: rowH, color: white, borderColor: border, borderWidth: 0.8 });

  let ly = y - 14;
  for (const l of c1Lines) {
    page.drawText(l.t, { x: col1 + 8, y: ly, size: l.bold ? 9 : 8.2, font: l.bold ? fontBold : fontRegular, color: l.bold ? ink : muted });
    ly -= 11.5;
  }
  ly = y - 14;
  for (const l of c2Lines) {
    page.drawText(l.t, { x: col2 + 6, y: ly, size: 8.1, font: fontRegular, color: ink });
    ly -= 11.5;
  }
  ly = y - 14;
  for (const l of c3Lines) {
    page.drawText(l.t, { x: col3 + 6, y: ly, size: 8, font: fontRegular, color: ink });
    ly -= 11.5;
  }
  ly = y - 14;
  for (const l of c4Lines) {
    page.drawText(l.t, { x: col4 + 4, y: ly, size: 8, font: fontRegular, color: ink });
    ly -= 11.5;
  }
  drawRight(page, money(input.subtotal), rightEdge - 8, y - 15, fontBold, 9.2, ink);

  y -= rowH + 14;

  // 5. Left side: Bank / Payment Info (if configured) + Right side: Totals Box
  const totalsW = 235;
  const totalsX = rightEdge - totalsW;
  const leftBoxW = contentWidth - totalsW - 14;
  const summaryRows: { label: string; value: string; highlight?: boolean }[] = [
    { label: "Subtotal", value: money(input.subtotal) },
    { label: `GST (${input.gstRate}%)`, value: money(input.gstAmount) },
    { label: "Grand Total", value: money(input.totalAmount), highlight: true },
    { label: "Amount Paid", value: money(input.paidAmount) },
    { label: "Balance Due", value: money(input.balanceDue) },
  ];

  const totalsTopY = y;
  let totalsBottomY = y;
  for (const row of summaryRows) {
    const rh = row.highlight ? 26 : 20;
    page.drawRectangle({
      x: totalsX,
      y: totalsBottomY - rh,
      width: totalsW,
      height: rh,
      color: row.highlight ? dark : white,
      borderColor: row.highlight ? dark : border,
      borderWidth: 0.8,
    });
    const textY = totalsBottomY - (row.highlight ? 16.5 : 13.5);
    page.drawText(sanitize(row.label), {
      x: totalsX + 10,
      y: textY,
      size: row.highlight ? 10 : 8.6,
      font: row.highlight ? fontBold : fontRegular,
      color: row.highlight ? white : ink,
    });
    drawRight(
      page,
      row.value,
      totalsX + totalsW - 10,
      textY,
      fontBold,
      row.highlight ? 10.5 : 8.8,
      row.highlight ? yellow : ink
    );
    totalsBottomY -= rh;
  }

  const bankLines = wrapMultiline(input.bankDetails, fontRegular, 8.2, leftBoxW - 20).slice(0, 6);
  if (bankLines.length > 0) {
    const bankBoxH = totalsTopY - totalsBottomY;
    page.drawRectangle({
      x: margin,
      y: totalsBottomY,
      width: leftBoxW,
      height: bankBoxH,
      color: subtleBg,
      borderColor: border,
      borderWidth: 0.8,
    });
    page.drawText("BANK & PAYMENT DETAILS", { x: margin + 10, y: totalsTopY - 14, size: 7.3, font: fontBold, color: muted });
    let by = totalsTopY - 28;
    for (const line of bankLines) {
      page.drawText(line, { x: margin + 10, y: by, size: 8.2, font: fontRegular, color: ink });
      by -= 12;
    }
  }

  y = totalsBottomY - 18;

  // 6. Payment Transactions Table
  page.drawText("PAYMENT TRANSACTIONS", { x: margin, y, size: 8.2, font: fontBold, color: muted });
  y -= 8;

  const pCol1 = margin;
  const pCol2 = margin + 170;
  const pCol3 = margin + 275;
  const pCol4 = margin + 365;

  page.drawRectangle({ x: margin, y: y - headH, width: contentWidth, height: headH, color: tableHeadBg, borderColor: border, borderWidth: 0.8 });
  page.drawText("TRANSACTION ID", { x: pCol1 + 8, y: y - 14, size: 7.3, font: fontBold, color: muted });
  page.drawText("METHOD", { x: pCol2 + 6, y: y - 14, size: 7.3, font: fontBold, color: muted });
  page.drawText("DATE", { x: pCol3 + 6, y: y - 14, size: 7.3, font: fontBold, color: muted });
  page.drawText("STATUS", { x: pCol4 + 6, y: y - 14, size: 7.3, font: fontBold, color: muted });
  drawRight(page, "AMOUNT", rightEdge - 8, y - 14, fontBold, 7.3, muted);
  y -= headH;

  if (input.payments.length === 0) {
    const emptyH = 24;
    page.drawRectangle({ x: margin, y: y - emptyH, width: contentWidth, height: emptyH, color: white, borderColor: border, borderWidth: 0.8 });
    page.drawText("No payment transactions recorded yet.", { x: margin + 8, y: y - 15, size: 8.2, font: fontRegular, color: muted });
    y -= emptyH;
  } else {
    for (const p of input.payments.slice(0, 4)) {
      const prh = 22;
      page.drawRectangle({ x: margin, y: y - prh, width: contentWidth, height: prh, color: white, borderColor: border, borderWidth: 0.8 });
      page.drawText(wrapText(p.transactionId || "-", fontBold, 8.1, 155)[0], { x: pCol1 + 8, y: y - 14, size: 8.1, font: fontBold, color: ink });
      page.drawText(sanitize(p.method || "-"), { x: pCol2 + 6, y: y - 14, size: 8.1, font: fontRegular, color: ink });
      page.drawText(sanitize(p.date || "-"), { x: pCol3 + 6, y: y - 14, size: 8.1, font: fontRegular, color: ink });
      page.drawText(sanitize(p.status || "-"), { x: pCol4 + 6, y: y - 14, size: 8.1, font: fontBold, color: ink });
      drawRight(page, money(p.amount), rightEdge - 8, y - 14, fontBold, 8.3, ink);
      y -= prh;
    }
  }

  // 7. Terms & Conditions + Authorized Signatory (above footer)
  const termsLines = wrapMultiline(input.termsText, fontRegular, 7.8, contentWidth - 170).slice(0, 4);
  const termsStartY = Math.min(y - 18, 128);
  if (termsLines.length > 0 && termsStartY > 68) {
    page.drawText("TERMS & CONDITIONS", { x: margin, y: termsStartY, size: 7.3, font: fontBold, color: muted });
    let ty = termsStartY - 12;
    for (const line of termsLines) {
      if (ty < 56) break;
      page.drawText(line, { x: margin, y: ty, size: 7.8, font: fontRegular, color: muted });
      ty -= 10.5;
    }
  }

  if (input.signatoryLabel && termsStartY > 68) {
    const sigX = rightEdge - 145;
    page.drawLine({ start: { x: sigX, y: termsStartY - 26 }, end: { x: rightEdge, y: termsStartY - 26 }, thickness: 0.7, color: border });
    drawRight(page, input.signatoryLabel, rightEdge, termsStartY - 38, fontBold, 8, ink);
    drawRight(page, input.companyName, rightEdge, termsStartY - 49, fontRegular, 7.5, muted);
  }

  // 8. Customizable Footer
  const footerY = 26;
  page.drawLine({ start: { x: margin, y: footerY + 14 }, end: { x: rightEdge, y: footerY + 14 }, thickness: 0.8, color: border });
  const footerLine = wrapText(
    input.footerText || `Computer-generated GST tax invoice issued via ${input.companyName}.`,
    fontRegular,
    7.8,
    contentWidth - 175
  )[0];
  page.drawText(footerLine, { x: margin, y: footerY, size: 7.8, font: fontRegular, color: muted });
  drawRight(page, `Order #${input.orderCode}  |  ${input.invoiceNumber}`, rightEdge, footerY, fontRegular, 7.8, muted);

  return pdf.save();
}
