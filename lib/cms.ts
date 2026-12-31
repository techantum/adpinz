import { db, type InputJsonValue } from "@/lib/db";

export type CmsSocialLinks = {
  linkedin?: string;
  instagram?: string;
  x?: string;
  youtube?: string;
  whatsapp?: string;
};

export type BrandingConfig = {
  wordmark: string;
  tagline: string;
  companyName: string;
  gstin: string;
  salesEmail: string;
  brandIcon: string;
  defaultListingImage: string;
  ogImagePath: string;
  primaryColor?: string;
  secondaryColor?: string;
  hoverColor: string;
  secondaryHoverColor: string;
  lightAccentBg: string;
  canvasColor: string;
  cardColor: string;
  primaryTextColor: string;
  secondaryTextColor: string;
  borderColor: string;
  successColor: string;
  warningColor: string;
  errorColor: string;
  infoColor: string;
};

export type BrandingPayload = {
  logoLightPath: string;
  logoDarkPath: string;
  faviconPath: string;
  ogImagePath: string;
  primaryColor: string;
  secondaryColor: string;
  fontHeading: string;
  fontBody: string;
  phone: string;
  email: string;
  address: string;
  socialLinks: CmsSocialLinks;
  config: BrandingConfig;
};

export type CmsPagePayload = {
  id: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  ogImagePath: string;
  footerScripts: string;
  isPublished: boolean;
  sections: Record<string, unknown>;
};

export const DEFAULT_BRANDING_CONFIG: BrandingConfig = {
  wordmark: "adpinz",
  tagline: "Indoor · Outdoor · Digital",
  companyName: "Adpinz Technologies Pvt. Ltd.",
  gstin: "36AABCA9042K1Z5",
  salesEmail: "enterprise@adpinz.com",
  brandIcon: "campaign",
  defaultListingImage: "/images/hoarding_necklace_road.jpg",
  ogImagePath: "",
  hoverColor: "#F2B900",
  secondaryHoverColor: "#1B1E24",
  lightAccentBg: "#FFF9E2",
  canvasColor: "#F7F8FA",
  cardColor: "#FFFFFF",
  primaryTextColor: "#171717",
  secondaryTextColor: "#667085",
  borderColor: "#E5E7EB",
  successColor: "#12883E",
  warningColor: "#D97706",
  errorColor: "#DC2626",
  infoColor: "#3473DB",
};

export type DefaultPageSpec = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  ogImagePath: string;
  sections: Record<string, unknown>;
};

export const DEFAULT_CMS_PAGES: DefaultPageSpec[] = [
  {
    slug: "global",
    title: "Global Header & Footer",
    metaTitle: "Adpinz — Global Site Chrome",
    metaDescription: "Global header, navigation labels, icons, and footer settings managed from CMS.",
    ogImagePath: "/images/home_hero_billboard.jpg",
    sections: {
      searchPlaceholder: 'Search "Necklace Road Hoarding" or "Inorbit Mall"',
      searchIcon: "search",
      listInventoryLabel: "List Your Inventory",
      listInventoryIcon: "add_business",
      myCampaignsLabel: "My Campaigns",
      myCampaignsIcon: "campaign",
      bagLabel: "Your Bag",
      bagIcon: "shopping_bag",
      loginLabel: "Login",
      loginIcon: "login",
      accountIcon: "person",
      footerBio: "Enterprise advertising marketplace for Indoor, Outdoor, and Digital media.",
      footerPlatformTitle: "Platform",
      footerGenresTitle: "Popular Genres",
      footerServicesTitle: "All Advertising Services by Category",
      footerDirectoryLinkLabel: "View Full Directory →",
      newsletterTitle: "Media Alerts Newsletter",
      newsletterSubtitle: "Get weekly rate drops, seasonal inventory alerts, and city benchmarks.",
      newsletterPlaceholder: "Your Work Email",
      newsletterButton: "Subscribe",
      copyrightText: "© 2026 Adpinz Technologies Pvt. Ltd. All rights reserved.",
      phoneIcon: "call",
      emailIcon: "mail",
      addressIcon: "location_on",
      platformLinks: [
        { label: "Home", href: "/" },
        { label: "Explore All Media", href: "/services" },
        { label: "My Campaigns", href: "/campaigns" },
        { label: "Campaign Cart", href: "/cart" },
        { label: "Partner Portal", href: "/provider/dashboard" },
        { label: "List Your Media Space", href: "/provider/hoardings/new" },
      ],
      legalLinks: [
        { label: "Terms & Conditions", href: "/contact" },
        { label: "Privacy Policy", href: "/contact" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
  },
  {
    slug: "home",
    title: "Home",
    metaTitle: "Adpinz — Indoor, Outdoor & Digital Advertising Marketplace",
    metaDescription: "Discover and book verified media inventory across India.",
    ogImagePath: "/images/home_hero_billboard.jpg",
    sections: {
      heroBadge: "Enterprise Advertising Marketplace",
      heroTitlePrefix: "Find Media Rates Across",
      heroTitleHighlight: "Indoor, Outdoor",
      heroTitleSuffix: "& Digital",
      heroSubtitle: "Compare verified ad spaces, real-time availability, and transparent rate cards.",
      heroCtaLabel: "Find Media",
      heroCtaIcon: "search",
      heroCityPlaceholder: "All Cities",
      heroCategoryPlaceholder: "All Media Categories",
      heroPrimaryImage: "/images/service_led_dooh.jpg",
      heroPrimaryImageAlt: "3D Digital LED Billboard in city square",
      heroPrimaryBadge: "DOOH · 3D LED",
      heroPrimaryCaption: "Prime City Corners",
      heroSecondaryImage: "/images/service_airport_ads.jpg",
      heroSecondaryImageAlt: "International Airport Digital Concourse",
      heroSecondaryCaption: "Airport Terminals",
      campaignDeskLabel: "Campaign Desk",
      campaignDeskIcon: "call",
      valueProps: [
        { icon: "search", title: "Search & Compare", subtitle: "Ad rates across verified media formats" },
        { icon: "bookmark_added", title: "Save Favourites", subtitle: "Shortlist verified sites for quick access" },
        { icon: "shopping_bag", title: "Bag Your Options", subtitle: "Build & save multi-city campaigns" },
        { icon: "verified", title: "Book & Track Live", subtitle: "GPS site proof & GST invoices" },
      ],
      browseTitle: "Browse Media by Category & Genre",
      browseSubtitle: "All media genres & categories synced live from catalog settings",
      browseLinkLabel: "View all genres",
      browseLinkIcon: "arrow_forward",
      topViewedTitle: "Top Viewed Media",
      topViewedLinkLabel: "Explore all spaces",
      topViewedLinkIcon: "arrow_forward",
      directoryEyebrow: "Service Directory",
      directoryTitle: "Explore our services",
      directorySearchPlaceholder: "Search ad formats...",
      directorySearchIcon: "search",
      directoryCardCta: "Explore more",
      directoryCardCtaIcon: "arrow_forward",
      whyChooseCards: [
        {
          icon: "verified_user",
          title: "Why brands choose Adpinz",
          description: "Verified inventory, transparent rate cards, GPS site proofs, and GST invoices.",
        },
        {
          icon: "layers",
          title: "Indoor · Outdoor · Digital",
          description: "Verified advertising formats across metro markets with live availability.",
        },
        {
          icon: "my_location",
          title: "Book and track live",
          description: "Campaign bag, escrow checkout, and execution proofs in one workspace.",
        },
      ],
    },
  },
  {
    slug: "services",
    title: "Explore Services",
    metaTitle: "Explore Services · Adpinz",
    metaDescription: "Filter, compare, and book verified indoor, outdoor, and digital advertising spaces.",
    ogImagePath: "/images/welcome_skyline_billboard.jpg",
    sections: {
      pageEyebrow: "Verified Media Marketplace",
      pageTitle: "Explore Advertising Services",
      pageSubtitle: "Search by city, category, subcategory, and live format specifications.",
      searchPlaceholder: "Search hoardings, malls, bus branding, cities...",
      emptyTitle: "No matching advertising spaces found",
      emptyDescription: "Try adjusting your selected filters or clearing your search query.",
      emptyImage: "/images/illustration_empty_campaigns.jpg",
      filterIcon: "tune",
      compareButtonLabel: "Compare Selected",
    },
  },
  {
    slug: "service-detail",
    title: "Service Detail",
    metaTitle: "Media Listing Details · Adpinz",
    metaDescription: "Inspect dimensions, specifications, rate cards, and availability before booking.",
    ogImagePath: "/images/banner_media_planner.jpg",
    sections: {
      plannerBannerImage: "/images/banner_media_planner.jpg",
      plannerBannerAlt: "Adpinz media planner specialist",
      plannerTitle: "Need a Custom Multi-City Media Plan?",
      plannerDescription: "Speak with our enterprise media desk for custom rate cards, agency discounts, and availability holds.",
      plannerCtaLabel: "Contact Media Desk",
      plannerCtaHref: "/contact",
      plannerIcon: "support_agent",
      relatedTitle: "Related Media Opportunities",
      packagesTitle: "Booking Options & Packages",
      addToCartLabel: "Add to Cart",
      addToCartIcon: "shopping_bag",
      trustBadges: [
        { icon: "verified", label: "Verified Site & Rate Card" },
        { icon: "my_location", label: "GPS Mounting Proof Included" },
        { icon: "receipt_long", label: "100% GST Tax Invoice" },
      ],
    },
  },
  {
    slug: "contact",
    title: "Contact Us",
    metaTitle: "Contact Us · Adpinz",
    metaDescription: "Contact the Adpinz media desk for inventory, bookings, and campaign support.",
    ogImagePath: "/images/banner_media_planner.jpg",
    sections: {
      eyebrow: "Media desk",
      heading: "Contact Us",
      description: "Write to the Adpinz team for inventory availability, campaign planning, GST invoices, and booking support.",
      backLinkLabel: "Back to marketplace",
      bannerImage: "/images/banner_media_planner.jpg",
      bannerImageAlt: "Adpinz media desk support",
      phoneIcon: "call",
      emailIcon: "mail",
      addressIcon: "location_on",
    },
  },
  {
    slug: "cart",
    title: "Campaign Cart",
    metaTitle: "Campaign Cart · Adpinz",
    metaDescription: "Review selected media spots, durations, GST breakdown, and complete secure checkout.",
    ogImagePath: "/images/illustration_payment_support.jpg",
    sections: {
      pageTitle: "Your Campaign Bag",
      pageSubtitle: "Review selected media options, adjust durations, and proceed to secure escrow checkout.",
      emptyTitle: "Your campaign bag is empty.",
      emptyDescription: "Add verified media options to start a campaign.",
      emptyCtaLabel: "Explore Media",
      supportImage: "/images/illustration_payment_support.jpg",
      supportImageAlt: "Adpinz payment support specialist",
      supportTitle: "Need Help with PO / GST Billing?",
      supportDescription: "Our finance desk supports corporate PO, NEFT/RTGS, and instant GST tax invoicing.",
      checkoutButtonLabel: "Proceed to Checkout",
    },
  },
  {
    slug: "campaigns",
    title: "Your Campaigns",
    metaTitle: "Your Campaigns · Adpinz",
    metaDescription: "Track active media bookings, schedules, spend, and site proofs.",
    ogImagePath: "/images/illustration_empty_campaigns.jpg",
    sections: {
      pageTitle: "My Campaigns",
      pageSubtitle: "Track live bookings, campaign spend, and proof-of-execution reports.",
      emptyImage: "/images/illustration_empty_campaigns.jpg",
      emptyImageAlt: "No campaigns yet",
      emptyTitle: "No active campaigns yet",
      emptyDescription: "Explore verified indoor, outdoor, and digital advertising spaces to launch your first campaign.",
      emptyCtaLabel: "Explore Media",
    },
  },
  {
    slug: "auth",
    title: "Login & Onboarding",
    metaTitle: "Sign In · Adpinz",
    metaDescription: "Sign in to manage advertising campaigns, inventory, or partner workspaces.",
    ogImagePath: "/images/service_led_dooh.jpg",
    sections: {
      backgroundImage: "/images/service_led_dooh.jpg",
      backgroundImageAlt: "Adpinz digital billboard background",
      badge: "Verified Advertising Network",
      headline: "Discover, book, and manage media across India.",
      subtitle: "Unified workspace for advertisers, agencies, partners, and authorised agents.",
      adminBannerImage: "/images/welcome_skyline_billboard.jpg",
    },
  },
];

let cmsBootstrapped = false;

export async function ensureCmsPages() {
  if (cmsBootstrapped) return;

  const branding = await db.siteBranding.findUnique({ where: { id: "default" } });
  if (!branding) {
    await db.siteBranding.create({
      data: {
        id: "default",
        logoLightPath: "",
        logoDarkPath: "",
        faviconPath: "",
        primaryColor: "#FFC400",
        secondaryColor: "#111317",
        fontHeading: "Plus Jakarta Sans",
        fontBody: "Inter",
        phone: "+91 800-555-0192",
        email: "hello@adpinz.com",
        address: "Level 8, Trendz Orbit, Hitech City Main Road, Hyderabad, Telangana 500081",
        socialLinksJson: {
          linkedin: "https://linkedin.com/company/adpinz",
          instagram: "https://instagram.com/adpinz.india",
          x: "https://x.com/adpinz",
          youtube: "https://youtube.com/@adpinz",
          whatsapp: "",
        } as InputJsonValue,
        configJson: DEFAULT_BRANDING_CONFIG as unknown as InputJsonValue,
      },
    });
  } else {
    const rawConfig = branding.configJson && typeof branding.configJson === "object" && !Array.isArray(branding.configJson)
      ? (branding.configJson as Record<string, unknown>)
      : {};
    if (!Object.keys(rawConfig).length) {
      await db.siteBranding.update({
        where: { id: "default" },
        data: {
          configJson: DEFAULT_BRANDING_CONFIG as unknown as InputJsonValue,
        },
      });
    }
  }

  const existingPages = await db.cmsPage.findMany();
  const bySlug = new Map(existingPages.map((item) => [item.slug, item]));

  for (const spec of DEFAULT_CMS_PAGES) {
    const existing = bySlug.get(spec.slug);
    if (!existing) {
      await db.cmsPage.create({
        data: {
          slug: spec.slug,
          title: spec.title,
          metaTitle: spec.metaTitle,
          metaDescription: spec.metaDescription,
          ogImagePath: spec.ogImagePath,
          sectionsJson: spec.sections as InputJsonValue,
          isPublished: true,
        },
      });
      continue;
    }

    // Merge missing default keys into existing page sections without overwriting admin-edited values
    const currentSections =
      existing.sectionsJson && typeof existing.sectionsJson === "object" && !Array.isArray(existing.sectionsJson)
        ? (existing.sectionsJson as Record<string, unknown>)
        : {};
    const missingKeys = Object.keys(spec.sections).filter((key) => !(key in currentSections));
    if (missingKeys.length) {
      await db.cmsPage.update({
        where: { id: existing.id },
        data: {
          sectionsJson: { ...spec.sections, ...currentSections } as InputJsonValue,
          ogImagePath: existing.ogImagePath || spec.ogImagePath,
        },
      });
    }
  }

  cmsBootstrapped = true;
}

export function resetCmsBootstrapCache() {
  cmsBootstrapped = false;
}

export function serializeBranding(row: {
  logoLightPath: string;
  logoDarkPath: string;
  faviconPath: string;
  primaryColor: string;
  secondaryColor: string;
  fontHeading: string;
  fontBody: string;
  phone: string;
  email: string;
  address: string;
  socialLinksJson: unknown;
  configJson?: unknown;
} | null): BrandingPayload {
  const socialLinks =
    row?.socialLinksJson && typeof row.socialLinksJson === "object" && !Array.isArray(row.socialLinksJson)
      ? (row.socialLinksJson as CmsSocialLinks)
      : {};
  const rawConfig =
    row?.configJson && typeof row.configJson === "object" && !Array.isArray(row.configJson)
      ? (row.configJson as Partial<BrandingConfig>)
      : {};
  const mergedConfig: BrandingConfig = { ...DEFAULT_BRANDING_CONFIG, ...rawConfig };
  return {
    logoLightPath: row?.logoLightPath || "",
    logoDarkPath: row?.logoDarkPath || "",
    faviconPath: row?.faviconPath || "",
    ogImagePath: mergedConfig.ogImagePath || "",
    primaryColor: row?.primaryColor || "#FFC400",
    secondaryColor: row?.secondaryColor || "#111317",
    fontHeading: row?.fontHeading || "Plus Jakarta Sans",
    fontBody: row?.fontBody || "Inter",
    phone: row?.phone || "",
    email: row?.email || "",
    address: row?.address || "",
    socialLinks,
    config: mergedConfig,
  };
}

const DEFAULT_PAGE_OG_SEEDS = new Set(DEFAULT_CMS_PAGES.map((p) => p.ogImagePath).filter(Boolean));

/** Resolve effective OG image: custom per-page OG image overrides Branding OG image; Branding OG image overrides stock defaults. */
export function resolveOgImage(pageOgImage?: string | null, brandingOgImage?: string | null): string | undefined {
  const pageImg = (pageOgImage || "").trim();
  const brandImg = (brandingOgImage || "").trim();
  if (pageImg && !DEFAULT_PAGE_OG_SEEDS.has(pageImg)) return pageImg;
  if (brandImg) return brandImg;
  return pageImg || undefined;
}

export async function getPublicCms(slugs?: string[]) {
  await ensureCmsPages();
  const [brandingRow, pageRows] = await Promise.all([
    db.siteBranding.findUnique({ where: { id: "default" } }),
    db.cmsPage.findMany({
      where: slugs?.length ? { slug: { in: slugs } } : undefined,
      orderBy: { title: "asc" },
    }),
  ]);

  const pages: Record<string, CmsPagePayload> = {};
  for (const row of pageRows) {
    pages[row.slug] = {
      id: row.id,
      slug: row.slug,
      title: row.title,
      metaTitle: row.metaTitle,
      metaDescription: row.metaDescription,
      ogImagePath: row.ogImagePath || "",
      footerScripts: row.footerScripts || "",
      isPublished: row.isPublished,
      sections:
        row.sectionsJson && typeof row.sectionsJson === "object" && !Array.isArray(row.sectionsJson)
          ? (row.sectionsJson as Record<string, unknown>)
          : {},
    };
  }

  return {
    branding: serializeBranding(brandingRow),
    pages,
  };
}

export function sectionText(page: CmsPagePayload | undefined, key: string, fallback = ""): string {
  const val = page?.sections?.[key];
  return typeof val === "string" && val.length > 0 ? val : fallback;
}

export function sectionArray<T = Record<string, string>>(page: CmsPagePayload | undefined, key: string): T[] {
  const val = page?.sections?.[key];
  if (!Array.isArray(val)) return [];
  return (val as T[]).filter((item) => {
    if (item && typeof item === "object" && "active" in item) {
      return (item as { active?: boolean }).active !== false;
    }
    return true;
  });
}
