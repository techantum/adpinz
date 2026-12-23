import { prisma } from "@/lib/prisma";

function overlaps(startA: Date, endA: Date, startB: Date, endB: Date) {
  return startA < endB && startB < endA;
}

export async function listingHasConflict(listingId: string, startDate: Date, endDate: Date) {
  const [slots, bookings] = await Promise.all([
    prisma.listingAvailability.findMany({
      where: { listingId, status: { in: ["BOOKED", "BLOCKED"] } },
    }),
    prisma.booking.findMany({
      where: {
        listingId,
        status: { notIn: ["CANCELLED"] },
      },
      select: { startDate: true, endDate: true },
    }),
  ]);

  return (
    slots.some((slot) => overlaps(startDate, endDate, slot.startDate, slot.endDate)) ||
    bookings.some((booking) => overlaps(startDate, endDate, booking.startDate, booking.endDate))
  );
}

export async function assertListingAvailable(listingId: string, startDate: Date, endDate: Date) {
  if (await listingHasConflict(listingId, startDate, endDate)) {
    throw Object.assign(new Error("This inventory is no longer available for the selected dates."), { status: 409 });
  }
}
