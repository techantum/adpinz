import { db, type InputJsonValue } from "@/lib/db";

export type MasterOptionItem = {
  id: string;
  groupKey: string;
  groupLabel: string;
  moduleName: string;
  label: string;
  value: string;
  parentValue: string;
  displayOrder: number;
  metaJson: Record<string, unknown>;
  isActive: boolean;
};

type SeedGroup = {
  groupKey: string;
  groupLabel: string;
  moduleName: string;
  items: { label: string; value?: string; parentValue?: string; metaJson?: Record<string, unknown> }[];
};

const DEFAULT_MASTER_GROUPS: SeedGroup[] = [
  {
    groupKey: "state",
    groupLabel: "States",
    moduleName: "Geography",
    items: [
      { label: "Telangana" },
      { label: "Karnataka" },
      { label: "Maharashtra" },
      { label: "Tamil Nadu" },
      { label: "Delhi" },
      { label: "Gujarat" },
      { label: "Andhra Pradesh" },
      { label: "West Bengal" },
    ],
  },
  {
    groupKey: "city",
    groupLabel: "Cities",
    moduleName: "Geography",
    items: [
      { label: "Hyderabad", parentValue: "Telangana" },
      { label: "Warangal", parentValue: "Telangana" },
      { label: "Nizamabad", parentValue: "Telangana" },
      { label: "Bengaluru", parentValue: "Karnataka" },
      { label: "Mysuru", parentValue: "Karnataka" },
      { label: "Mangaluru", parentValue: "Karnataka" },
      { label: "Mumbai", parentValue: "Maharashtra" },
      { label: "Pune", parentValue: "Maharashtra" },
      { label: "Nagpur", parentValue: "Maharashtra" },
      { label: "Chennai", parentValue: "Tamil Nadu" },
      { label: "Coimbatore", parentValue: "Tamil Nadu" },
      { label: "Madurai", parentValue: "Tamil Nadu" },
      { label: "Delhi NCR", parentValue: "Delhi" },
      { label: "New Delhi", parentValue: "Delhi" },
      { label: "Ahmedabad", parentValue: "Gujarat" },
      { label: "Surat", parentValue: "Gujarat" },
      { label: "Vadodara", parentValue: "Gujarat" },
      { label: "Pan-India", parentValue: "" },
    ],
  },
  {
    groupKey: "partner_type",
    groupLabel: "Partner Types",
    moduleName: "Partners",
    items: [
      { label: "Agency" },
      { label: "Media Owner" },
      { label: "Reseller" },
      { label: "Aggregator" },
      { label: "Fleet Operator" },
      { label: "Vendor" },
    ],
  },
  {
    groupKey: "business_type",
    groupLabel: "Business Entity Types",
    moduleName: "Partners",
    items: [
      { label: "Individual / Sole Proprietorship" },
      { label: "Partnership Firm" },
      { label: "LLP" },
      { label: "Private Limited Company" },
      { label: "Public Limited Company" },
      { label: "Other Registered Organization" },
    ],
  },
  {
    groupKey: "gst_registration_status",
    groupLabel: "GST Registration Statuses",
    moduleName: "Partners",
    items: [
      { label: "GST Registered", value: "REGISTERED" },
      { label: "Not Registered (Below Threshold / Exempt)", value: "UNREGISTERED" },
      { label: "Composition Scheme", value: "COMPOSITION" },
      { label: "Registration In Progress", value: "APPLIED" },
    ],
  },
  {
    groupKey: "bank_account_type",
    groupLabel: "Bank Account Types",
    moduleName: "Partners",
    items: [
      { label: "Current Account", value: "CURRENT" },
      { label: "Savings Account", value: "SAVINGS" },
      { label: "Overdraft / Cash Credit", value: "OD_CC" },
    ],
  },
  {
    groupKey: "advertising_business_nature",
    groupLabel: "Nature of Advertising Business",
    moduleName: "Partners",
    items: [
      { label: "Direct Media Owner" },
      { label: "Authorized Media Concessionaire" },
      { label: "Full-Service Advertising Agency" },
      { label: "Digital / DOOH Network Operator" },
      { label: "Transit / Fleet Media Operator" },
      { label: "Authorized Reseller / Aggregator" },
    ],
  },
  {
    groupKey: "inventory_ownership_type",
    groupLabel: "Inventory Ownership Model",
    moduleName: "Partners",
    items: [
      { label: "100% Owned Inventory" },
      { label: "Leased / Municipal Concession Rights" },
      { label: "Authorized Representative / Exclusive Mandate" },
      { label: "Hybrid (Owned + Authorized Partner Inventory)" },
    ],
  },
  {
    groupKey: "partner_role",
    groupLabel: "Partner Team Roles",
    moduleName: "Partners",
    items: [
      { label: "Owner / Admin" },
      { label: "Sales Manager" },
      { label: "Operations Manager" },
      { label: "Site Manager" },
      { label: "Inventory Manager" },
      { label: "Finance / Billing" },
    ],
  },
  {
    groupKey: "partner_scope",
    groupLabel: "Partner Access Scopes",
    moduleName: "Partners",
    items: [
      { label: "All Inventory" },
      { label: "Assigned Cities Only" },
      { label: "Assigned Categories Only" },
      { label: "View Only" },
    ],
  },
  {
    groupKey: "commission_type",
    groupLabel: "Commission Types",
    moduleName: "Partners",
    items: [
      { label: "Percentage (%)", value: "PERCENTAGE" },
      { label: "Flat Fee (₹)", value: "FLAT" },
    ],
  },
  {
    groupKey: "agent_status",
    groupLabel: "Agent Statuses",
    moduleName: "Partners",
    items: [
      { label: "Active", value: "ACTIVE" },
      { label: "Invited", value: "INVITED" },
      { label: "Inactive", value: "INACTIVE" },
      { label: "Suspended", value: "SUSPENDED" },
    ],
  },
  {
    groupKey: "illumination",
    groupLabel: "Illumination Types",
    moduleName: "Inventory",
    items: [
      { label: "Backlit" },
      { label: "Frontlit" },
      { label: "Digital" },
      { label: "Digital LED" },
      { label: "Non-lit" },
      { label: "Static" },
      { label: "Branding" },
      { label: "Print" },
      { label: "On-ground" },
    ],
  },
  {
    groupKey: "facing",
    groupLabel: "Facing / Orientation",
    moduleName: "Inventory",
    items: [
      { label: "North" },
      { label: "South" },
      { label: "East" },
      { label: "West" },
      { label: "Incoming Traffic" },
      { label: "Outgoing Traffic" },
      { label: "Both Sides" },
    ],
  },
  {
    groupKey: "hoarding_size",
    groupLabel: "Standard Media Sizes",
    moduleName: "Inventory",
    items: [
      { label: "40 x 20 ft" },
      { label: "30 x 15 ft" },
      { label: "20 x 10 ft" },
      { label: "12 x 8 ft" },
      { label: "10 x 10 ft" },
      { label: "Custom" },
    ],
  },
  {
    groupKey: "availability_status",
    groupLabel: "Availability Statuses",
    moduleName: "Inventory",
    items: [
      { label: "Available", value: "AVAILABLE" },
      { label: "Booked", value: "BOOKED" },
      { label: "Blocked", value: "BLOCKED" },
    ],
  },
  {
    groupKey: "price_band",
    groupLabel: "Inventory Price Ranges",
    moduleName: "Inventory",
    items: [
      { label: "Under ₹50,000", value: "under-50k" },
      { label: "₹50,000 – ₹1,50,000", value: "50k-150k" },
      { label: "Above ₹1,50,000", value: "above-150k" },
    ],
  },
  {
    groupKey: "traffic_unit",
    groupLabel: "Traffic Measurement Units",
    moduleName: "Inventory",
    items: [
      { label: "Vehicles / Day" },
      { label: "Pedestrians / Day" },
      { label: "Footfall / Day" },
      { label: "Passengers / Day" },
    ],
  },
  {
    groupKey: "impressions_frequency",
    groupLabel: "Impression Frequencies",
    moduleName: "Inventory",
    items: [
      { label: "/ Day" },
      { label: "/ Week" },
      { label: "/ Month" },
    ],
  },
  {
    groupKey: "duration_months",
    groupLabel: "Campaign Durations",
    moduleName: "Bookings",
    items: [
      { label: "1 Month", value: "1" },
      { label: "3 Months", value: "3" },
      { label: "6 Months", value: "6" },
      { label: "12 Months", value: "12" },
    ],
  },
  {
    groupKey: "booking_status",
    groupLabel: "Booking & Campaign Statuses",
    moduleName: "Bookings",
    items: [
      { label: "Pending", value: "PENDING" },
      { label: "Confirmed", value: "CONFIRMED" },
      { label: "In Execution", value: "IN_EXECUTION" },
      { label: "Completed", value: "COMPLETED" },
      { label: "Cancelled", value: "CANCELLED" },
    ],
  },
  {
    groupKey: "payment_method",
    groupLabel: "Payment Methods",
    moduleName: "Billing & Proof",
    items: [
      { label: "UPI", value: "UPI" },
      { label: "Card", value: "CARD" },
      { label: "NetBanking", value: "NETBANKING" },
      { label: "PO / NEFT / RTGS", value: "PO_NEFT" },
      { label: "Cheque", value: "CHEQUE" },
    ],
  },
  {
    groupKey: "bank",
    groupLabel: "NetBanking Banks",
    moduleName: "Billing & Proof",
    items: [
      { label: "HDFC Bank" },
      { label: "ICICI Bank" },
      { label: "State Bank of India" },
      { label: "Axis Bank" },
      { label: "Kotak Mahindra Bank" },
    ],
  },
  {
    groupKey: "proof_type",
    groupLabel: "Site Proof Types",
    moduleName: "Billing & Proof",
    items: [
      { label: "Day Mounting Proof" },
      { label: "Night Illumination Proof" },
      { label: "Mid-Campaign Audit" },
      { label: "Removal / Closure Proof" },
    ],
  },
  {
    groupKey: "proof_condition",
    groupLabel: "Site Proof Conditions",
    moduleName: "Billing & Proof",
    items: [
      { label: "Excellent" },
      { label: "Good" },
      { label: "Needs Maintenance" },
      { label: "Damaged" },
    ],
  },
  {
    groupKey: "catalog_status",
    groupLabel: "Catalog Statuses",
    moduleName: "Catalog",
    items: [
      { label: "Active", value: "ACTIVE" },
      { label: "Inactive", value: "INACTIVE" },
      { label: "Draft", value: "DRAFT" },
      { label: "Archived", value: "ARCHIVED" },
    ],
  },
  {
    groupKey: "size_unit",
    groupLabel: "Measurement Units",
    moduleName: "Catalog",
    items: [
      { label: "Feet (ft)", value: "ft" },
      { label: "Inches (in)", value: "in" },
      { label: "Centimeters (cm)", value: "cm" },
      { label: "Meters (m)", value: "m" },
      { label: "Pixels (px)", value: "px" },
    ],
  },
  {
    groupKey: "sort_option",
    groupLabel: "Marketplace Sort Options",
    moduleName: "Marketplace",
    items: [
      { label: "Most Relevant", value: "relevant" },
      { label: "Price: Low to High", value: "price-asc" },
      { label: "Price: High to Low", value: "price-desc" },
      { label: "Recently Added", value: "recent" },
    ],
  },
  {
    groupKey: "icon",
    groupLabel: "UI & Category Icons",
    moduleName: "CMS & Design",
    items: [
      { label: "Campaign", value: "campaign" },
      { label: "Storefront", value: "storefront" },
      { label: "Signpost", value: "signpost" },
      { label: "TV / Digital", value: "tv" },
      { label: "Flight / Airport", value: "flight" },
      { label: "Movie / Cinema", value: "movie" },
      { label: "Bus / Transit", value: "directions_bus" },
      { label: "Auto / Commute", value: "commute" },
      { label: "Hoarding / Carousel", value: "view_carousel" },
      { label: "Billboard / Video", value: "featured_video" },
      { label: "Laptop / Digital", value: "laptop_mac" },
      { label: "Devices", value: "devices" },
      { label: "Apartment / Office", value: "apartment" },
      { label: "Elevator / Lift", value: "elevator" },
      { label: "Shopping Bag", value: "shopping_bag" },
      { label: "Local Mall", value: "local_mall" },
      { label: "Retail / Store", value: "store" },
      { label: "Wall / Format Paint", value: "format_paint" },
      { label: "Search", value: "search" },
      { label: "Bookmark Added", value: "bookmark_added" },
      { label: "Verified", value: "verified" },
      { label: "Add Business", value: "add_business" },
      { label: "Login", value: "login" },
      { label: "Person", value: "person" },
      { label: "Call / Phone", value: "call" },
      { label: "Mail", value: "mail" },
      { label: "Location Pin", value: "location_on" },
      { label: "Category", value: "category" },
      { label: "Layers", value: "layers" },
      { label: "Influencer / Voice", value: "record_voice_over" },
      { label: "Connected TV", value: "connected_tv" },
      { label: "YouTube / Play", value: "smart_display" },
      { label: "Public / Web", value: "public" },
      { label: "Newspaper", value: "newspaper" },
      { label: "Radio", value: "radio" },
      { label: "Sports", value: "sports_cricket" },
      { label: "Subway / Metro", value: "subway" },
      { label: "Article / PR", value: "article" },
      { label: "Support Agent", value: "support_agent" },
      { label: "Arrow Forward", value: "arrow_forward" },
      { label: "Shield / Trust", value: "verified_user" },
      { label: "Receipt / GST", value: "receipt_long" },
      { label: "Location Track", value: "my_location" },
      { label: "Share / Social", value: "share" },
    ],
  },
  {
    groupKey: "font_heading",
    groupLabel: "Heading Fonts",
    moduleName: "CMS & Design",
    items: [
      { label: "Plus Jakarta Sans" },
      { label: "Inter" },
      { label: "Manrope" },
      { label: "DM Sans" },
      { label: "Poppins" },
      { label: "Outfit" },
    ],
  },
  {
    groupKey: "font_body",
    groupLabel: "Body Fonts",
    moduleName: "CMS & Design",
    items: [
      { label: "Inter" },
      { label: "Plus Jakarta Sans" },
      { label: "DM Sans" },
      { label: "Roboto" },
      { label: "Work Sans" },
    ],
  },
  {
    groupKey: "seo_robots",
    groupLabel: "SEO Robots Directives",
    moduleName: "CMS & Design",
    items: [
      { label: "Index, Follow", value: "index, follow" },
      { label: "Noindex, Follow", value: "noindex, follow" },
      { label: "Noindex, Nofollow", value: "noindex, nofollow" },
    ],
  },
];

let bootstrapped = false;

export async function ensureMasterData() {
  if (bootstrapped) return;
  const existing = await db.masterDropdown.findMany();
  const existingMap = new Map(existing.map((item) => [`${item.groupKey}::${item.value}`, item]));
  const existingGroups = new Set(existing.map((item) => item.groupKey));

  for (const group of DEFAULT_MASTER_GROUPS) {
    // Only seed a group's items if the group doesn't exist yet OR update missing metadata on legacy seeded rows
    if (!existingGroups.has(group.groupKey)) {
      await db.masterDropdown.createMany({
        data: group.items.map((item, index) => ({
          groupKey: group.groupKey,
          groupLabel: group.groupLabel,
          moduleName: group.moduleName,
          label: item.label,
          value: item.value ?? item.label,
          parentValue: item.parentValue ?? "",
          displayOrder: index + 1,
          metaJson: (item.metaJson ?? {}) as InputJsonValue,
          isActive: true,
        })),
      });
      continue;
    }

    // Backfill metadata on legacy rows (e.g., seeded city/illumination before migration) without overriding admin edits
    for (let index = 0; index < group.items.length; index += 1) {
      const item = group.items[index];
      const val = item.value ?? item.label;
      const found = existingMap.get(`${group.groupKey}::${val}`);
      if (found && (!found.groupLabel || (item.parentValue && !found.parentValue))) {
        await db.masterDropdown.update({
          where: { id: found.id },
          data: {
            groupLabel: found.groupLabel || group.groupLabel,
            moduleName: found.moduleName === "General" ? group.moduleName : found.moduleName,
            parentValue: found.parentValue || item.parentValue || "",
            displayOrder: found.displayOrder || index + 1,
          },
        });
      }
    }
  }
  bootstrapped = true;
}

export function resetMasterDataBootstrapCache() {
  bootstrapped = false;
}

export async function getMasterDropdowns(options?: { groups?: string[]; includeInactive?: boolean }) {
  await ensureMasterData();
  const rows = await db.masterDropdown.findMany({
    where: {
      ...(options?.includeInactive ? {} : { isActive: true }),
      ...(options?.groups?.length ? { groupKey: { in: options.groups } } : {}),
    },
    orderBy: [{ groupKey: "asc" }, { displayOrder: "asc" }, { label: "asc" }],
  });

  const normalized: MasterOptionItem[] = rows.map((row) => ({
    id: row.id,
    groupKey: row.groupKey,
    groupLabel: row.groupLabel || row.groupKey.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    moduleName: row.moduleName || "General",
    label: row.label,
    value: row.value,
    parentValue: row.parentValue || "",
    displayOrder: row.displayOrder || 0,
    metaJson: row.metaJson && typeof row.metaJson === "object" && !Array.isArray(row.metaJson) ? (row.metaJson as Record<string, unknown>) : {},
    isActive: row.isActive,
  }));

  const byGroup: Record<string, MasterOptionItem[]> = {};
  const citiesByState: Record<string, string[]> = {};

  for (const row of normalized) {
    if (!byGroup[row.groupKey]) byGroup[row.groupKey] = [];
    byGroup[row.groupKey].push(row);
    if (row.groupKey === "city" && row.isActive && row.parentValue) {
      if (!citiesByState[row.parentValue]) citiesByState[row.parentValue] = [];
      citiesByState[row.parentValue].push(row.value);
    }
  }

  return { items: normalized, byGroup, citiesByState };
}
