import {
  type BrandingPanel,
  type SizeConfig,
  type SpecField,
  type SpecOption,
  type SubcategoryConfig,
  DEFAULT_QUANTITY_RANGES,
} from "@/lib/catalog-config";

function option(id: string, label: string, order: number, isDefault = false): SpecOption {
  return { id, label, value: label, displayOrder: order, isDefault, isActive: true };
}

function spec(partial: Partial<SpecField> & Pick<SpecField, "id" | "name" | "fieldKey" | "fieldType" | "displayOrder">): SpecField {
  return {
    placeholder: "",
    helpText: "",
    defaultValue: "",
    required: false,
    isActive: true,
    showInForm: true,
    showInDetails: true,
    availableAsFilter: true,
    filterControlType: "",
    filterDisplayOrder: null,
    filterExpanded: true,
    allowMultiple: true,
    searchWithinOptions: false,
    rangeGroups: [],
    minValue: null,
    maxValue: null,
    decimalPrecision: null,
    unit: "",
    panelId: null,
    options: [],
    ...partial,
  };
}

function size(partial: SizeConfig): SizeConfig {
  return partial;
}

export const DEFAULT_MATERIALS = [
  { name: "Vinyl Print", code: "VINYL", description: "Standard vinyl print for vehicle and surface branding." },
  { name: "Rexine Hood", code: "REXINE", description: "Rexine hood covering used for auto-rickshaw hood branding." },
  { name: "Flex Print", code: "FLEX", description: "Flex print media for large outdoor branding." },
  { name: "Self-Adhesive Vinyl", code: "SA-VINYL", description: "Self-adhesive vinyl for stickers and panels." },
  { name: "Reflective Vinyl", code: "REF-VINYL", description: "Reflective vinyl for night visibility." },
  { name: "Laminated Vinyl", code: "LAM-VINYL", description: "Laminated vinyl for longer outdoor life." },
  { name: "Fabric", code: "FABRIC", description: "Fabric media for stitched branding applications." },
];

export const DEFAULT_INCLUSIONS = [
  "Printing",
  "Cutting",
  "Stitching",
  "Pasting",
  "Transportation",
  "Installation",
  "Removal",
  "Data Sheet",
  "Photo File",
  "Campaign Report",
  "Advertisement Execution",
  "Media Space / Vehicle",
  "Auto Advertising Space",
].map((name, index) => ({
  name,
  code: name.toUpperCase().replace(/[^A-Z0-9]+/g, "-"),
  description: `${name} included with the advertising option.`,
  displayOrder: index + 1,
}));

export const EXISTING_SUBCATEGORIES: {
  name: string;
  slug: string;
  code: string;
  category: "indoor" | "outdoor" | "digital";
  order: number;
  icon: string;
  coverImagePath: string;
  description: string;
}[] = [
  {
    name: "Mall Advertising",
    slug: "mall-advertising",
    code: "IN-MALL",
    category: "indoor",
    order: 1,
    icon: "local_mall",
    coverImagePath: "/images/category_indoor_mall.jpg",
    description: "Atrium banners, kiosks & food courts in high-footfall malls.",
  },
  {
    name: "Cinema Advertising",
    slug: "cinema-advertising",
    code: "IN-CIN",
    category: "indoor",
    order: 2,
    icon: "movie",
    coverImagePath: "/images/service_cinema_ads.jpg",
    description: "On-screen slides, lobby standees & multiplex seat branding.",
  },
  {
    name: "Retail Branding",
    slug: "retail-branding",
    code: "IN-RET",
    category: "indoor",
    order: 3,
    icon: "store",
    coverImagePath: "/images/service_retail_branding.jpg",
    description: "In-store POS displays, aisle branding & supermarket gates.",
  },
  {
    name: "Lift Advertising",
    slug: "lift-advertising",
    code: "IN-LIFT",
    category: "indoor",
    order: 4,
    icon: "elevator",
    coverImagePath: "/images/service_lift_ads.jpg",
    description: "Residential & commercial elevator digital & static panels.",
  },
  {
    name: "Office Branding",
    slug: "office-branding",
    code: "IN-OFF",
    category: "indoor",
    order: 5,
    icon: "apartment",
    coverImagePath: "/images/service_office_branding.jpg",
    description: "IT park lobbies, corporate cafeterias & digital screens.",
  },
  {
    name: "Airport Advertising",
    slug: "airport-advertising",
    code: "IN-AIR",
    category: "indoor",
    order: 6,
    icon: "flight",
    coverImagePath: "/images/service_airport_ads.jpg",
    description: "Terminal lounges, baggage belts & boarding gate displays.",
  },
  {
    name: "Hoardings & Billboards",
    slug: "hoardings-billboards",
    code: "OUT-HRD",
    category: "outdoor",
    order: 1,
    icon: "view_carousel",
    coverImagePath: "/images/hoarding_necklace_road.jpg",
    description: "Large-format roadside & prime highway billboard sites.",
  },
  {
    name: "Unipoles",
    slug: "unipoles",
    code: "OUT-UNI",
    category: "outdoor",
    order: 2,
    icon: "signpost",
    coverImagePath: "/images/service_unipole_highway.jpg",
    description: "Elevated expressway & arterial corridor unipole displays.",
  },
  {
    name: "Bus Shelters",
    slug: "bus-shelters",
    code: "OUT-SHL",
    category: "outdoor",
    order: 3,
    icon: "directions_bus",
    coverImagePath: "/images/home_transit_bus_shelter.jpg",
    description: "Backlit commuter bus queue shelters across urban corridors.",
  },
  {
    name: "Transit Media",
    slug: "transit-media",
    code: "OUT-TRN",
    category: "outdoor",
    order: 4,
    icon: "subway",
    coverImagePath: "/images/service_metro_transit.jpg",
    description: "Metro train wraps, station panels & commuter transit hubs.",
  },
  {
    name: "LED Billboards (DOOH)",
    slug: "led-billboards-dooh",
    code: "OUT-LED",
    category: "outdoor",
    order: 5,
    icon: "tv",
    coverImagePath: "/images/service_led_dooh.jpg",
    description: "High-brightness digital out-of-home LED screens at key junctions.",
  },
  {
    name: "Wall Branding",
    slug: "wall-branding",
    code: "OUT-WAL",
    category: "outdoor",
    order: 6,
    icon: "format_paint",
    coverImagePath: "/images/service_wall_branding.jpg",
    description: "Hyperlocal wall wraps & painted outdoor brand murals.",
  },
  {
    name: "Social Media Ads",
    slug: "social-media-ads",
    code: "DIG-SOC",
    category: "digital",
    order: 1,
    icon: "share",
    coverImagePath: "/images/service_social_media.jpg",
    description: "Performance campaigns across Meta, Instagram & LinkedIn.",
  },
  {
    name: "Google Ads",
    slug: "google-ads",
    code: "DIG-GOO",
    category: "digital",
    order: 2,
    icon: "search",
    coverImagePath: "/images/banner_media_planner.jpg",
    description: "High-intent search, display & Performance Max media bundles.",
  },
  {
    name: "YouTube Advertising",
    slug: "youtube-advertising",
    code: "DIG-YT",
    category: "digital",
    order: 3,
    icon: "smart_display",
    coverImagePath: "/images/service_youtube_video.jpg",
    description: "Skippable, bumper & masthead video ads across YouTube.",
  },
  {
    name: "Influencer Marketing",
    slug: "influencer-marketing",
    code: "DIG-INF",
    category: "digital",
    order: 4,
    icon: "record_voice_over",
    coverImagePath: "/images/service_youtube_video.jpg",
    description: "Verified regional & national creator reels and integrations.",
  },
  {
    name: "OTT Advertising",
    slug: "ott-advertising",
    code: "DIG-OTT",
    category: "digital",
    order: 5,
    icon: "connected_tv",
    coverImagePath: "/images/service_ott_ctv.jpg",
    description: "Connected TV & streaming video spots across leading OTT apps.",
  },
  {
    name: "Website Banner Ads",
    slug: "website-banner-ads",
    code: "DIG-WEB",
    category: "digital",
    order: 6,
    icon: "public",
    coverImagePath: "/images/service_social_media.jpg",
    description: "Premium publisher display and contextual placements.",
  },
];

export function busBrandingConfig(materialIds: Record<string, string>, inclusionIds: Record<string, string>): SubcategoryConfig {
  const vinyl = materialIds.VINYL;
  const sizes: SizeConfig[] = [
    size({ id: "bus-size-full", name: "Full Bus Wrap", code: "BUS-FULL", length: 38, height: 10, unit: "ft", area: 380, isDefault: true, isActive: true, panelId: "bus-panel-full" }),
    size({ id: "bus-size-side", name: "Side Panel (Each Side)", code: "BUS-SIDE", length: 28, height: 7, unit: "ft", area: 196, isDefault: false, isActive: true, panelId: "bus-panel-side-l" }),
    size({ id: "bus-size-rear", name: "Rear Panel", code: "BUS-REAR", length: 8, height: 7, unit: "ft", area: 56, isDefault: false, isActive: true, panelId: "bus-panel-rear" }),
  ];
  const panels: BrandingPanel[] = [
    { id: "bus-panel-full", name: "Full Bus Wrap", code: "FULL", description: "Complete exterior wrap covering both sides, rear and remaining brandable surfaces.", images: ["/images/home_transit_bus_shelter.jpg"], videoPath: "", sizeIds: ["bus-size-full"], materialIds: vinyl ? [vinyl] : [], inclusionIds: [inclusionIds.PRINTING, inclusionIds.INSTALLATION, inclusionIds["MEDIA-SPACE-VEHICLE"]].filter(Boolean), displayOrder: 1, isDefault: true, isActive: true, previewImage: "/images/home_transit_bus_shelter.jpg", markers: [{ label: "Full Wrap", x: 50, y: 48 }] },
    { id: "bus-panel-side-l", name: "Side Panel – Left", code: "SIDE-L", description: "Left side panel branding for city and intercity buses.", images: ["/images/home_transit_bus_shelter.jpg"], videoPath: "", sizeIds: ["bus-size-side"], materialIds: vinyl ? [vinyl] : [], inclusionIds: [inclusionIds.PRINTING, inclusionIds.PASTING, inclusionIds.INSTALLATION].filter(Boolean), displayOrder: 2, isDefault: false, isActive: true, previewImage: "/images/home_transit_bus_shelter.jpg", markers: [{ label: "Side Panel (L)", x: 42, y: 50 }] },
    { id: "bus-panel-side-r", name: "Side Panel – Right", code: "SIDE-R", description: "Right side panel branding for city and intercity buses.", images: ["/images/home_transit_bus_shelter.jpg"], videoPath: "", sizeIds: ["bus-size-side"], materialIds: vinyl ? [vinyl] : [], inclusionIds: [inclusionIds.PRINTING, inclusionIds.PASTING, inclusionIds.INSTALLATION].filter(Boolean), displayOrder: 3, isDefault: false, isActive: true, previewImage: "/images/home_transit_bus_shelter.jpg", markers: [{ label: "Side Panel (R)", x: 58, y: 50 }] },
    { id: "bus-panel-rear", name: "Rear Panel", code: "REAR", description: "Rear panel branding for following traffic visibility.", images: ["/images/home_transit_bus_shelter.jpg"], videoPath: "", sizeIds: ["bus-size-rear"], materialIds: vinyl ? [vinyl] : [], inclusionIds: [inclusionIds.PRINTING, inclusionIds.PASTING, inclusionIds.INSTALLATION].filter(Boolean), displayOrder: 4, isDefault: false, isActive: true, previewImage: "/images/home_transit_bus_shelter.jpg", markers: [{ label: "Rear Panel", x: 78, y: 52 }] },
  ];
  return {
    sections: {
      specifications: true,
      additionalSpecifications: false,
      brandingPanels: true,
      sizeConfigurations: true,
      materials: true,
      serviceInclusions: true,
      mediaReferences: true,
      panelView: true,
    },
    specifications: [
      spec({
        id: "bus-spec-type",
        name: "Bus Type",
        fieldKey: "bus_type",
        fieldType: "dropdown",
        required: true,
        displayOrder: 1,
        availableAsFilter: true,
        options: [
          option("bus-type-city", "City Bus", 1, true),
          option("bus-type-intercity", "Intercity Bus", 2),
          option("bus-type-ac", "AC Bus", 3),
          option("bus-type-nonac", "Non-AC Bus", 4),
          option("bus-type-electric", "Electric Bus", 5),
          option("bus-type-luxury", "Luxury Bus", 6),
        ],
      }),
      spec({
        id: "bus-spec-area",
        name: "Branding Area",
        fieldKey: "branding_area",
        fieldType: "dropdown",
        required: true,
        displayOrder: 2,
        options: [
          option("bus-area-full", "Full Wrap", 1, true),
          option("bus-area-side", "Side Panel", 2),
          option("bus-area-rear", "Rear Panel", 3),
        ],
      }),
      spec({ id: "bus-spec-duration", name: "Duration (Days)", fieldKey: "duration_days", fieldType: "number", required: true, displayOrder: 3, minValue: 1, unit: "Days", availableAsFilter: true }),
      spec({ id: "bus-spec-qty", name: "Quantity (No. of Buses)", fieldKey: "quantity_buses", fieldType: "number", required: false, displayOrder: 4, minValue: 1, unit: "Buses", availableAsFilter: true, rangeGroups: DEFAULT_QUANTITY_RANGES }),
      spec({ id: "bus-spec-route", name: "Route Information", fieldKey: "route_information", fieldType: "text", required: false, displayOrder: 5, availableAsFilter: true, searchWithinOptions: true }),
      spec({
        id: "bus-spec-city",
        name: "Operating City",
        fieldKey: "operating_city",
        fieldType: "dropdown",
        required: false,
        displayOrder: 6,
        availableAsFilter: true,
        options: [
          option("city-hyd", "Hyderabad", 1, true),
          option("city-blr", "Bengaluru", 2),
          option("city-mum", "Mumbai", 3),
          option("city-del", "Delhi NCR", 4),
          option("city-chn", "Chennai", 5),
        ],
      }),
      spec({
        id: "bus-spec-material",
        name: "Material Type",
        fieldKey: "material_type",
        fieldType: "dropdown",
        required: false,
        displayOrder: 7,
        availableAsFilter: true,
        options: [option("mat-vinyl", "Vinyl Print", 1, true), option("mat-flex", "Flex Print", 2), option("mat-lam", "Laminated Vinyl", 3)],
      }),
    ],
    additionalSpecifications: [],
    panels,
    sizes,
    materialIds: Object.values(materialIds),
    inclusionIds: Object.values(inclusionIds),
    media: [
      { id: "bus-media-1", kind: "IMAGE", path: "/images/home_transit_bus_shelter.jpg", title: "Bus branding reference", caption: "Full wrap reference", altText: "Bus branding", thumbnail: "", description: "Reference image for bus branding.", displayOrder: 1, isPrimary: true, panelId: "bus-panel-full" },
    ],
  };
}

export function autoBrandingConfig(materialIds: Record<string, string>, inclusionIds: Record<string, string>): SubcategoryConfig {
  const rexine = materialIds.REXINE;
  const vinyl = materialIds.VINYL;
  const sizes: SizeConfig[] = [
    size({ id: "auto-size-hood-40", name: "40 in × 17 in", code: "HOOD-40", length: 40, height: 17, unit: "in", area: 680, isDefault: true, isActive: true, panelId: "auto-panel-hood" }),
    size({ id: "auto-size-hood-20", name: "20 in × 17 in", code: "HOOD-20", length: 20, height: 17, unit: "in", area: 340, isDefault: false, isActive: true, panelId: "auto-panel-hood" }),
    size({ id: "auto-size-hood-28", name: "28 in × 7 in", code: "HOOD-28", length: 28, height: 7, unit: "in", area: 196, isDefault: false, isActive: true, panelId: "auto-panel-hood" }),
    size({ id: "auto-size-sticker", name: "2 ft × 2 ft", code: "STICKER-2", length: 2, height: 2, unit: "ft", area: 4, isDefault: true, isActive: true, panelId: "auto-panel-sticker" }),
    size({ id: "auto-size-strip", name: "27 in × 7 in", code: "STRIP-27", length: 27, height: 7, unit: "in", area: 189, isDefault: true, isActive: true, panelId: "auto-panel-strip" }),
  ];
  const hoodIncludes = ["PRINTING", "CUTTING", "STITCHING", "TRANSPORTATION", "INSTALLATION", "DATA-SHEET", "PHOTO-FILE", "AUTO-ADVERTISING-SPACE"].map((code) => inclusionIds[code]).filter(Boolean);
  const stickerIncludes = ["PRINTING", "CUTTING", "PASTING", "TRANSPORTATION", "PHOTO-FILE", "AUTO-ADVERTISING-SPACE"].map((code) => inclusionIds[code]).filter(Boolean);
  const panels: BrandingPanel[] = [
    { id: "auto-panel-hood", name: "Auto Hood Marketing", code: "HOOD", description: "Rexine hood branding on auto-rickshaws.", images: ["/images/service_metro_transit.jpg"], videoPath: "", sizeIds: ["auto-size-hood-40", "auto-size-hood-20", "auto-size-hood-28"], materialIds: rexine ? [rexine] : [], inclusionIds: hoodIncludes, displayOrder: 1, isDefault: true, isActive: true, previewImage: "/images/service_metro_transit.jpg", markers: [] },
    { id: "auto-panel-sticker", name: "Auto Sticker Marketing", code: "STICKER", description: "Vinyl sticker branding on auto body panels.", images: ["/images/service_metro_transit.jpg"], videoPath: "", sizeIds: ["auto-size-sticker"], materialIds: vinyl ? [vinyl] : [], inclusionIds: stickerIncludes, displayOrder: 2, isDefault: false, isActive: true, previewImage: "/images/service_metro_transit.jpg", markers: [] },
    { id: "auto-panel-strip", name: "Auto Mini Strip", code: "STRIP", description: "Mini strip branding on auto rear or side.", images: ["/images/service_metro_transit.jpg"], videoPath: "", sizeIds: ["auto-size-strip"], materialIds: vinyl ? [vinyl] : [], inclusionIds: stickerIncludes, displayOrder: 3, isDefault: false, isActive: true, previewImage: "/images/service_metro_transit.jpg", markers: [] },
  ];
  return {
    sections: {
      specifications: false,
      additionalSpecifications: true,
      brandingPanels: true,
      sizeConfigurations: true,
      materials: true,
      serviceInclusions: true,
      mediaReferences: true,
      panelView: true,
    },
    specifications: [],
    additionalSpecifications: [
      spec({
        id: "auto-spec-type",
        name: "Auto Type",
        fieldKey: "auto_type",
        fieldType: "dropdown",
        required: true,
        displayOrder: 1,
        availableAsFilter: true,
        options: [
          option("auto-type-all", "All", 1, true),
          option("auto-type-3", "3-Seater Auto", 2),
          option("auto-type-ev", "Electric Auto", 3),
          option("auto-type-other", "Other", 4),
        ],
      }),
      spec({
        id: "auto-spec-duration",
        name: "Duration (Days)",
        fieldKey: "duration_days",
        fieldType: "dropdown",
        required: true,
        displayOrder: 2,
        availableAsFilter: true,
        options: [option("dur-30", "30", 1, true), option("dur-60", "60", 2), option("dur-90", "90", 3)],
      }),
      spec({ id: "auto-spec-qty", name: "Quantity (No. of Autos)", fieldKey: "quantity_autos", fieldType: "number", required: false, displayOrder: 3, minValue: 1, unit: "Autos", availableAsFilter: true, rangeGroups: DEFAULT_QUANTITY_RANGES }),
      spec({
        id: "auto-spec-material",
        name: "Material Type",
        fieldKey: "material_type",
        fieldType: "dropdown",
        required: false,
        displayOrder: 4,
        availableAsFilter: true,
        options: [option("auto-mat-rexine", "Rexine Hood", 1, true), option("auto-mat-vinyl", "Vinyl Print", 2)],
      }),
      spec({
        id: "auto-spec-city",
        name: "Operating City",
        fieldKey: "operating_city",
        fieldType: "dropdown",
        required: false,
        displayOrder: 5,
        options: [
          option("auto-city-hyd", "Hyderabad", 1, true),
          option("auto-city-blr", "Bengaluru", 2),
          option("auto-city-mum", "Mumbai", 3),
        ],
      }),
      spec({ id: "auto-spec-area", name: "Branding Area", fieldKey: "branding_area", fieldType: "text", required: false, displayOrder: 6, availableAsFilter: true, searchWithinOptions: true }),
      spec({ id: "auto-spec-route", name: "Route / Operating Area", fieldKey: "route_area", fieldType: "text", required: false, displayOrder: 7, availableAsFilter: true, searchWithinOptions: true }),
    ],
    panels,
    sizes,
    materialIds: [rexine, vinyl].filter(Boolean) as string[],
    inclusionIds: Array.from(new Set([...hoodIncludes, ...stickerIncludes])),
    media: [
      { id: "auto-media-1", kind: "IMAGE", path: "/images/service_metro_transit.jpg", title: "Auto branding reference", caption: "Hood marketing reference", altText: "Auto branding", thumbnail: "", description: "Reference image for auto branding.", displayOrder: 1, isPrimary: true, panelId: "auto-panel-hood" },
    ],
  };
}
