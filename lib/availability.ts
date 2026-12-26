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

export async function unavailableListingIds(listingIds: string[], startDate: Date, endDate: Date) {
  if (!listingIds.length) return new Set<string>();
  const [slots, bookings] = await Promise.all([
    prisma.listingAvailability.findMany({
      where: { listingId: { in: listingIds }, status: { in: ["BOOKED", "BLOCKED"] } },
    }),
    prisma.booking.findMany({
      where: {
        listingId: { in: listingIds },
        status: { notIn: ["CANCELLED"] },
      },
      select: { listingId: true, startDate: true, endDate: true },
    }),
  ]);
  const blocked = new Set<string>();
  for (const slot of slots) {
    if (overlaps(startDate, endDate, slot.startDate, slot.endDate)) blocked.add(slot.listingId);
  }
  for (const booking of bookings) {
    if (overlaps(startDate, endDate, booking.startDate, booking.endDate)) blocked.add(booking.listingId);
  }
  return blocked;
}
