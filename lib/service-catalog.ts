export type CatalogService = {
  name: string;
  category: "indoor" | "outdoor" | "digital";
  genre?: string;
  keywords?: string[];
};

export const PROVIDER_SERVICES: CatalogService[] = [
  { name: "Mall Advertising", category: "indoor", keywords: ["mall", "atrium"] },
  { name: "Cinema Advertising", category: "indoor", genre: "Cinema", keywords: ["cinema", "multiplex", "pvr", "inox"] },
  { name: "Retail Branding", category: "indoor", keywords: ["retail", "supermarket", "pos"] },
  { name: "Lift Advertising", category: "indoor", keywords: ["lift", "elevator"] },
  { name: "Office Branding", category: "indoor", keywords: ["office", "lobby", "tech park", "corporate"] },
  { name: "Airport Advertising", category: "indoor", genre: "Airline/Airport", keywords: ["airport", "terminal", "baggage"] },
  { name: "Hoardings & Billboards", category: "outdoor", keywords: ["hoarding", "billboard"] },
  { name: "Unipoles", category: "outdoor", keywords: ["unipole"] },
  { name: "Bus Shelters", category: "outdoor", keywords: ["shelter", "bus shelter"] },
  { name: "Transit Media", category: "outdoor", keywords: ["transit", "metro", "train", "wrap"] },
  { name: "LED Billboards (DOOH)", category: "outdoor", keywords: ["dooh", "led"] },
  { name: "Wall Branding", category: "outdoor", keywords: ["wall"] },
  { name: "Bus Branding", category: "outdoor", keywords: ["bus branding", "bus wrap", "city bus"] },
  { name: "Auto Branding", category: "outdoor", keywords: ["auto branding", "auto rickshaw", "auto hood"] },
  { name: "Social Media Ads", category: "digital", keywords: ["social", "meta", "linkedin"] },
  { name: "Google Ads", category: "digital", keywords: ["google", "search"] },
  { name: "YouTube Advertising", category: "digital", keywords: ["youtube"] },
  { name: "Influencer Marketing", category: "digital", genre: "Influencer", keywords: ["influencer", "creator"] },
  { name: "OTT Advertising", category: "digital", genre: "CTV", keywords: ["ott", "ctv", "hotstar", "jiocinema"] },
  { name: "Website Banner Ads", category: "digital", keywords: ["banner", "website"] },
];

const SERVICE_NAMES = new Set(PROVIDER_SERVICES.map((service) => service.name));

export function isCatalogService(name: string) {
  return SERVICE_NAMES.has(name);
}

export function serviceInventoryHref(service?: string | null) {
  if (!service) return "/provider/hoardings";
  return `/provider/hoardings?service=${encodeURIComponent(service)}`;
}

export function serviceCreateHref(service?: string | null) {
  if (!service) return "/provider/hoardings/new";
  return `/provider/hoardings/new?service=${encodeURIComponent(service)}`;
}

type ListingLike = {
  title: string;
  genre: string;
  category?: string;
  categorySlug?: string;
  dimensions?: string;
  area?: string;
  illumination?: string;
  service?: string;
};

function haystack(listing: ListingLike) {
  return `${listing.title} ${listing.genre} ${listing.category || ""} ${listing.dimensions || ""} ${listing.area || ""} ${listing.illumination || ""}`.toLowerCase();
}

function keywordHit(listing: ListingLike, service: CatalogService) {
  const hay = haystack(listing);
  return Boolean(service.keywords?.some((keyword) => hay.includes(keyword)));
}

export function inferListingService(listing: ListingLike) {
  if (listing.service && isCatalogService(listing.service)) return listing.service;
  const genreMatch = PROVIDER_SERVICES.find((service) => service.genre && service.genre === listing.genre);
  if (genreMatch) return genreMatch.name;

  const specific = [
    "Cinema Advertising",
    "Airport Advertising",
    "Unipoles",
    "Bus Shelters",
    "Transit Media",
    "Hoardings & Billboards",
    "Wall Branding",
    "Mall Advertising",
    "Office Branding",
    "Lift Advertising",
    "Retail Branding",
    "Google Ads",
    "Social Media Ads",
    "YouTube Advertising",
    "Influencer Marketing",
    "OTT Advertising",
    "Website Banner Ads",
    "LED Billboards (DOOH)",
    "Bus Branding",
    "Auto Branding",
  ];

  for (const name of specific) {
    const service = PROVIDER_SERVICES.find((item) => item.name === name);
    if (!service || !keywordHit(listing, service)) continue;
    if (name === "LED Billboards (DOOH)") {
      const hay = haystack(listing);
      const outdoor = listing.categorySlug === "outdoor" || listing.genre === "Outdoor" || listing.category === "Outdoor" || listing.category === "Outdoor Advertising";
      if (!outdoor && !hay.includes("dooh") && !hay.includes("billboard")) continue;
    }
    return service.name;
  }

  return listing.genre || "My Inventory";
}

export function listingMatchesService(listing: ListingLike, serviceName: string) {
  const service = PROVIDER_SERVICES.find((item) => item.name === serviceName);
  if (!service) return true;
  if (inferListingService(listing) === service.name) return true;
  return Boolean(service.genre && listing.genre === service.genre);
}

export function categoryLabel(categorySlug?: string) {
  if (categorySlug === "indoor") return "Indoor";
  if (categorySlug === "digital") return "Digital";
  return "Outdoor";
}

export function listingPackages(listing: { title: string; genre: string; price: number; dimensions?: string; illumination?: string }) {
  const service = inferListingService(listing);
  const base = Math.round(listing.price);
  const premium = Math.round(listing.price * 1.8);
  const shortFlight = Math.round(listing.price * 0.55);
  return [
    {
      name: `${service} Monthly Placement`,
      description: `Standard monthly booking for ${listing.title}. ${listing.dimensions || "Standard format"} • ${listing.illumination || listing.genre}.`,
      price: base,
      tag: "POPULAR",
    },
    {
      name: `${service} Exclusive Takeover`,
      description: `Priority share of voice for ${listing.title}, with dedicated campaign support and proof of execution.`,
      price: premium,
      tag: "PREMIUM",
    },
    {
      name: `${service} Short Flight`,
      description: `A shorter campaign window on ${listing.title} for launches, offers, and city-level bursts.`,
      price: shortFlight,
      tag: "FLEXIBLE",
    },
  ];
}
