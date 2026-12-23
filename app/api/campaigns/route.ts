import { prisma } from "@/lib/prisma";
import { jsonError, requireRole } from "@/lib/guards";
import { decimal } from "@/lib/format";

export async function GET() {
  try {
    const user = await requireRole(["advertiser", "agency"]);
    const campaigns = await prisma.campaign.findMany({
      where: { advertiserId: user.id },
      include: { bookings: { include: { listing: true, invoice: true, proofs: true } } },
      orderBy: { createdAt: "desc" },
    });
    return Response.json(
      campaigns.map((campaign) => {
        const start = campaign.bookings.reduce<Date | null>((min, booking) => {
          if (!min || booking.startDate < min) return booking.startDate;
          return min;
        }, null);
        const end = campaign.bookings.reduce<Date | null>((max, booking) => {
          if (!max || booking.endDate > max) return booking.endDate;
          return max;
        }, null);
        return {
          id: campaign.id,
          name: campaign.name,
          brandName: campaign.brandName,
          status: campaign.status,
          startDate: start,
          endDate: end,
          bookings: campaign.bookings.map((booking) => ({
            id: booking.id,
            title: booking.listing.title,
            city: booking.listing.city,
            status: booking.status,
            amount: decimal(booking.totalAmount),
            invoice: booking.invoice?.invoiceNumber || null,
            proofs: booking.proofs.map((proof) => proof.imagePath),
          })),
        };
      })
    );
  } catch (error) {
    return jsonError(error);
  }
}
