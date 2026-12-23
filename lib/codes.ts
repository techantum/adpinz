import { prisma } from "@/lib/prisma";

async function nextCode(prefix: "PT" | "AG") {
  const codes =
    prefix === "PT"
      ? (await prisma.serviceProvider.findMany({ where: { partnerCode: { not: null } }, select: { partnerCode: true } })).map(
          (row) => row.partnerCode
        )
      : (await prisma.agent.findMany({ where: { agentCode: { not: null } }, select: { agentCode: true } })).map((row) => row.agentCode);
  const used = new Set(codes.filter(Boolean) as string[]);
  let number = used.size + 1;
  while (used.has(`${prefix}-${String(number).padStart(4, "0")}`)) number += 1;
  return `${prefix}-${String(number).padStart(4, "0")}`;
}

export function nextPartnerCode() {
  return nextCode("PT");
}

export function nextAgentCode() {
  return nextCode("AG");
}

export function sourceLabel(source?: string | null) {
  if (source === "AGENT") return "Agent";
  if (source === "PARTNER_MANUAL") return "Partner Manual";
  if (source === "PARTNER_ONLINE") return "Partner Direct";
  if (source === "EXTERNAL_API") return "External/API";
  if (source === "PARTNER_MICROSITE") return "Partner Direct";
  return "B2C – Adpinz";
}

export function channelLabel(channel?: string | null) {
  if (channel === "B2B_AGENT") return "B2B – Agent";
  if (channel === "B2B_PARTNER") return "B2B – Partner";
  return "B2C";
}
