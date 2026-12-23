export const PARTNER_TYPES = ["Agency", "Media Owner", "Reseller", "Aggregator"] as const;

export const PARTNER_SERVICES = [
  "Hoardings",
  "Unipoles",
  "Bus Shelters",
  "Transit Media",
  "LED Billboards",
  "Wall Branding",
  "Mall Advertising",
  "Cinema Advertising",
  "Airport Advertising",
  "Other",
] as const;

export const MEDIUM_TYPES = ["Outdoor", "Indoor", "Digital"] as const;

export const MEDIA_TYPES = [
  "Hoarding",
  "Unipole",
  "Bus Shelter",
  "Transit Media",
  "LED Billboard (DOOH)",
  "Wall Branding",
  "Mall Advertising",
  "Cinema Advertising",
  "Website Banner",
  "Social Media Ads",
  "OTT Ads",
] as const;

export const STATE_CITIES: Record<string, string[]> = {
  Telangana: ["Hyderabad", "Warangal", "Nizamabad"],
  Karnataka: ["Bengaluru", "Mysuru", "Mangaluru"],
  Maharashtra: ["Mumbai", "Pune", "Nagpur"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai"],
  Delhi: ["Delhi", "New Delhi"],
  Gujarat: ["Ahmedabad", "Surat", "Vadodara"],
};

export const INDIAN_STATES = Object.keys(STATE_CITIES);

export function servicesFromValue(value: unknown, fallback = ""): string[] {
  if (Array.isArray(value)) return value.map(String).map((item) => item.trim()).filter(Boolean);
  if (typeof value === "string" && value.trim()) {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed.map(String).filter(Boolean);
    } catch {
      return value.split(",").map((item) => item.trim()).filter(Boolean);
    }
  }
  return fallback
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function partnerEnabled(kycStatus: string, loginEnabled: boolean, isDraft: boolean) {
  return kycStatus === "APPROVED" && loginEnabled && !isDraft;
}
