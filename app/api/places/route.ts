import { autocompletePlaces, placeDetails, placesConfigured } from "@/lib/places";
import { prisma } from "@/lib/prisma";

async function listingSuggestions(query: string) {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const listings = await prisma.mediaListing.findMany({
    where: { approvalStatus: "APPROVED", status: "ACTIVE" },
    orderBy: { createdAt: "desc" },
    take: 40,
  });
  const unique = new Map<string, { placeId: string; description: string; mainText: string; secondaryText: string }>();
  for (const listing of listings) {
    const hay = `${listing.title} ${listing.city} ${listing.area} ${listing.address}`.toLowerCase();
    if (!hay.includes(q)) continue;
    const key = `${listing.area}|${listing.city}`;
    if (unique.has(key)) continue;
    unique.set(key, {
      placeId: `listing:${listing.id}`,
      description: `${listing.area}, ${listing.city}`,
      mainText: listing.area,
      secondaryText: `${listing.city} · ${listing.title}`,
    });
    if (unique.size >= 8) break;
  }
  return [...unique.values()];
}

async function listingDetails(placeId: string) {
  const listing = await prisma.mediaListing.findUnique({ where: { id: placeId.slice("listing:".length) } });
  if (!listing) return null;
  return {
    placeId,
    city: listing.city,
    area: listing.area,
    address: listing.address,
    pin: "",
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const placeId = searchParams.get("placeId");
  if (placeId?.startsWith("listing:")) {
    const details = await listingDetails(placeId);
    if (!details) return Response.json({ error: "Place not found." }, { status: 404 });
    return Response.json(details);
  }
  if (placeId) {
    if (!placesConfigured()) return Response.json({ error: "Place not found." }, { status: 404 });
    const details = await placeDetails(placeId);
    if (!details) return Response.json({ error: "Place not found." }, { status: 404 });
    return Response.json(details);
  }
  const query = searchParams.get("q") || "";
  const google = placesConfigured() ? await autocompletePlaces(query) : [];
  const suggestions = google.length ? google : await listingSuggestions(query);
  return Response.json({ suggestions, configured: placesConfigured() || suggestions.length > 0 });
}
