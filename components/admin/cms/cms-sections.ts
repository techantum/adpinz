export type MediaGroupDef = {
  id: string;
  label: string;
  imageKey: string;
  altKey?: string;
  captionKey?: string;
  badgeKey?: string;
};

export type SectionDef = {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  defaultOpen?: boolean;
  kind: "fields" | "media" | "array";
  keys?: string[];
  mediaGroups?: MediaGroupDef[];
  arrayKey?: string;
  summaryKeys?: string[];
  addItemTemplate?: Record<string, string | boolean>;
};

export type PageMeta = {
  icon: string;
  previewHref: string;
  subtitle: string;
  sections: SectionDef[];
};

export function humanLabel(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function isImageKey(key: string): boolean {
  return /(image|img|banner|logo|favicon|photo|thumbnail|illustration|path)$/i.test(key) && !/alt$/i.test(key);
}

export function isIconKey(key: string): boolean {
  return /icon$/i.test(key);
}

export function isLongTextKey(key: string, value: string): boolean {
  return value.length > 90 || /(subtitle|description|bio|script|address|terms|disclaimer)/i.test(key);
}

export const PAGE_BLUEPRINTS: Record<string, PageMeta> = {
  home: {
    icon: "home",
    previewHref: "/",
    subtitle: "Manage the hero content, value propositions, imagery, and discovery sections of your website home page.",
    sections: [
      {
        id: "hero-content",
        title: "Hero Content",
        subtitle: "Headline, badge, and introductory copy displayed above the fold.",
        icon: "auto_awesome",
        defaultOpen: true,
        kind: "fields",
        keys: ["heroBadge", "heroTitlePrefix", "heroTitleHighlight", "heroTitleSuffix", "heroSubtitle"],
        summaryKeys: ["heroTitlePrefix", "heroTitleHighlight"],
      },
      {
        id: "hero-search",
        title: "Hero Search & Actions",
        subtitle: "Search bar placeholders, CTA label, and campaign desk strip.",
        icon: "search",
        defaultOpen: false,
        kind: "fields",
        keys: [
          "heroCityPlaceholder",
          "heroCategoryPlaceholder",
          "heroCtaLabel",
          "heroCtaIcon",
          "campaignDeskLabel",
          "campaignDeskIcon",
        ],
        summaryKeys: ["heroCityPlaceholder", "heroCategoryPlaceholder", "heroCtaLabel"],
      },
      {
        id: "value-props",
        title: "Value Propositions",
        subtitle: "Key benefits shown below the hero (e.g., Search & Compare, Save Favourites, Book & Track Live).",
        icon: "workspace_premium",
        defaultOpen: true,
        kind: "array",
        arrayKey: "valueProps",
        addItemTemplate: { icon: "verified", title: "", subtitle: "", active: true },
      },
      {
        id: "hero-media",
        title: "Hero Media",
        subtitle: "Banner and supporting showcase imagery for the hero section.",
        icon: "photo_library",
        defaultOpen: true,
        kind: "media",
        mediaGroups: [
          {
            id: "primary",
            label: "Hero Primary Image",
            imageKey: "heroPrimaryImage",
            captionKey: "heroPrimaryCaption",
            altKey: "heroPrimaryImageAlt",
            badgeKey: "heroPrimaryBadge",
          },
          {
            id: "secondary",
            label: "Hero Secondary Image",
            imageKey: "heroSecondaryImage",
            captionKey: "heroSecondaryCaption",
            altKey: "heroSecondaryImageAlt",
          },
        ],
      },
      {
        id: "browse-media",
        title: "Browse Media",
        icon: "grid_view",
        defaultOpen: false,
        kind: "fields",
        keys: ["browseTitle", "browseSubtitle", "browseLinkLabel", "browseLinkIcon"],
        summaryKeys: ["browseTitle", "browseLinkLabel"],
      },
      {
        id: "service-directory",
        title: "Service Directory",
        icon: "folder_open",
        defaultOpen: false,
        kind: "fields",
        keys: [
          "directoryEyebrow",
          "directoryTitle",
          "directorySearchPlaceholder",
          "directorySearchIcon",
          "directoryCardCta",
          "directoryCardCtaIcon",
        ],
        summaryKeys: ["directoryTitle", "directorySearchPlaceholder"],
      },
      {
        id: "top-viewed",
        title: "Top Viewed Media",
        icon: "bar_chart",
        defaultOpen: false,
        kind: "fields",
        keys: ["topViewedTitle", "topViewedLinkLabel", "topViewedLinkIcon"],
        summaryKeys: ["topViewedTitle", "topViewedLinkLabel"],
      },
      {
        id: "why-choose",
        title: "Why Choose Adpinz",
        subtitle: "Trust and value pillar cards shown near the bottom of the home page.",
        icon: "diamond",
        defaultOpen: false,
        kind: "array",
        arrayKey: "whyChooseCards",
        addItemTemplate: { icon: "verified_user", title: "", description: "", active: true },
      },
    ],
  },

  global: {
    icon: "view_agenda",
    previewHref: "/",
    subtitle: "Configure shared header labels, search bar, navigation links, newsletter, and footer details.",
    sections: [
      {
        id: "header-nav",
        title: "Header Search & Navigation Labels",
        subtitle: "Primary navigation buttons and icons shown across all public pages.",
        icon: "web_asset",
        defaultOpen: true,
        kind: "fields",
        keys: [
          "searchPlaceholder",
          "searchIcon",
          "listInventoryLabel",
          "listInventoryIcon",
          "myCampaignsLabel",
          "myCampaignsIcon",
          "bagLabel",
          "bagIcon",
          "loginLabel",
          "loginIcon",
          "accountIcon",
        ],
        summaryKeys: ["listInventoryLabel", "bagLabel", "loginLabel"],
      },
      {
        id: "footer-brand",
        title: "Footer Bio & Column Headings",
        icon: "dock_to_bottom",
        defaultOpen: false,
        kind: "fields",
        keys: [
          "footerBio",
          "footerPlatformTitle",
          "footerGenresTitle",
          "footerServicesTitle",
          "footerDirectoryLinkLabel",
          "copyrightText",
        ],
        summaryKeys: ["footerPlatformTitle", "footerServicesTitle"],
      },
      {
        id: "newsletter",
        title: "Newsletter Subscription Strip",
        icon: "mark_email_read",
        defaultOpen: false,
        kind: "fields",
        keys: ["newsletterTitle", "newsletterSubtitle", "newsletterPlaceholder", "newsletterButton"],
        summaryKeys: ["newsletterTitle", "newsletterButton"],
      },
      {
        id: "contact-icons",
        title: "Footer Contact Icons",
        icon: "contact_phone",
        defaultOpen: false,
        kind: "fields",
        keys: ["phoneIcon", "emailIcon", "addressIcon"],
      },
      {
        id: "platform-links",
        title: "Platform Navigation Links",
        subtitle: "Quick links rendered in the footer Platform column.",
        icon: "link",
        defaultOpen: false,
        kind: "array",
        arrayKey: "platformLinks",
        addItemTemplate: { label: "", href: "/", active: true },
      },
      {
        id: "legal-links",
        title: "Legal & Support Links",
        subtitle: "Policy and contact links shown in the bottom footer bar.",
        icon: "gavel",
        defaultOpen: false,
        kind: "array",
        arrayKey: "legalLinks",
        addItemTemplate: { label: "", href: "/contact", active: true },
      },
    ],
  },

  services: {
    icon: "grid_view",
    previewHref: "/services",
    subtitle: "Manage the Explore Services catalog header, search copy, and empty state.",
    sections: [
      {
        id: "services-header",
        title: "Catalog Header & Controls",
        icon: "tune",
        defaultOpen: true,
        kind: "fields",
        keys: ["pageEyebrow", "pageTitle", "pageSubtitle", "searchPlaceholder", "filterIcon", "compareButtonLabel"],
        summaryKeys: ["pageTitle", "compareButtonLabel"],
      },
      {
        id: "services-empty-copy",
        title: "Empty Search State Copy",
        icon: "search_off",
        defaultOpen: false,
        kind: "fields",
        keys: ["emptyTitle", "emptyDescription"],
        summaryKeys: ["emptyTitle"],
      },
      {
        id: "services-media",
        title: "Empty State Illustration",
        icon: "image",
        defaultOpen: true,
        kind: "media",
        mediaGroups: [{ id: "empty", label: "Empty Results Illustration", imageKey: "emptyImage" }],
      },
    ],
  },

  "service-detail": {
    icon: "article",
    previewHref: "/services",
    subtitle: "Manage listing detail booking labels, media planner CTA banner, and trust badges.",
    sections: [
      {
        id: "planner-copy",
        title: "Enterprise Media Planner CTA",
        icon: "support_agent",
        defaultOpen: true,
        kind: "fields",
        keys: ["plannerTitle", "plannerDescription", "plannerCtaLabel", "plannerCtaHref", "plannerIcon"],
        summaryKeys: ["plannerTitle", "plannerCtaLabel"],
      },
      {
        id: "planner-media",
        title: "Media Planner Banner Image",
        icon: "photo_library",
        defaultOpen: true,
        kind: "media",
        mediaGroups: [
          {
            id: "planner",
            label: "Planner Banner Image",
            imageKey: "plannerBannerImage",
            altKey: "plannerBannerAlt",
          },
        ],
      },
      {
        id: "booking-labels",
        title: "Booking & Related Section Labels",
        icon: "shopping_bag",
        defaultOpen: false,
        kind: "fields",
        keys: ["packagesTitle", "addToCartLabel", "addToCartIcon", "relatedTitle"],
        summaryKeys: ["packagesTitle", "addToCartLabel"],
      },
      {
        id: "trust-badges",
        title: "Trust Badges",
        subtitle: "Verification assurances displayed next to the booking card.",
        icon: "verified_user",
        defaultOpen: true,
        kind: "array",
        arrayKey: "trustBadges",
        addItemTemplate: { icon: "verified", label: "", active: true },
      },
    ],
  },

  contact: {
    icon: "mail",
    previewHref: "/contact",
    subtitle: "Manage the Contact Us page intro, media desk banner, and contact icons.",
    sections: [
      {
        id: "contact-intro",
        title: "Page Heading & Intro",
        icon: "chat",
        defaultOpen: true,
        kind: "fields",
        keys: ["eyebrow", "heading", "description", "backLinkLabel"],
        summaryKeys: ["heading", "eyebrow"],
      },
      {
        id: "contact-media",
        title: "Media Desk Banner",
        icon: "image",
        defaultOpen: true,
        kind: "media",
        mediaGroups: [
          { id: "banner", label: "Contact Banner Image", imageKey: "bannerImage", altKey: "bannerImageAlt" },
        ],
      },
      {
        id: "contact-icons",
        title: "Contact Channel Icons",
        icon: "call",
        defaultOpen: false,
        kind: "fields",
        keys: ["phoneIcon", "emailIcon", "addressIcon"],
      },
    ],
  },

  cart: {
    icon: "shopping_cart",
    previewHref: "/cart",
    subtitle: "Manage Campaign Cart headings, empty bag messaging, and PO / GST finance support block.",
    sections: [
      {
        id: "cart-header",
        title: "Cart Header & Checkout CTA",
        icon: "shopping_bag",
        defaultOpen: true,
        kind: "fields",
        keys: ["pageTitle", "pageSubtitle", "checkoutButtonLabel"],
        summaryKeys: ["pageTitle", "checkoutButtonLabel"],
      },
      {
        id: "cart-support-copy",
        title: "PO & GST Support Copy",
        icon: "receipt_long",
        defaultOpen: false,
        kind: "fields",
        keys: ["supportTitle", "supportDescription"],
        summaryKeys: ["supportTitle"],
      },
      {
        id: "cart-media",
        title: "Support Illustration",
        icon: "image",
        defaultOpen: true,
        kind: "media",
        mediaGroups: [
          { id: "support", label: "Payment Support Image", imageKey: "supportImage", altKey: "supportImageAlt" },
        ],
      },
      {
        id: "cart-empty",
        title: "Empty Bag Messaging",
        icon: "remove_shopping_cart",
        defaultOpen: false,
        kind: "fields",
        keys: ["emptyTitle", "emptyDescription", "emptyCtaLabel"],
        summaryKeys: ["emptyTitle"],
      },
    ],
  },

  campaigns: {
    icon: "campaign",
    previewHref: "/campaigns",
    subtitle: "Manage the Advertiser My Campaigns page title and empty campaign state.",
    sections: [
      {
        id: "campaigns-header",
        title: "Page Header",
        icon: "campaign",
        defaultOpen: true,
        kind: "fields",
        keys: ["pageTitle", "pageSubtitle"],
        summaryKeys: ["pageTitle"],
      },
      {
        id: "campaigns-empty",
        title: "Empty State Copy",
        icon: "hourglass_empty",
        defaultOpen: false,
        kind: "fields",
        keys: ["emptyTitle", "emptyDescription", "emptyCtaLabel"],
        summaryKeys: ["emptyTitle"],
      },
      {
        id: "campaigns-media",
        title: "Empty State Illustration",
        icon: "image",
        defaultOpen: true,
        kind: "media",
        mediaGroups: [
          { id: "empty", label: "Empty Campaigns Image", imageKey: "emptyImage", altKey: "emptyImageAlt" },
        ],
      },
    ],
  },

  auth: {
    icon: "login",
    previewHref: "/login",
    subtitle: "Manage Login & Onboarding showcase copy and hero background imagery.",
    sections: [
      {
        id: "auth-copy",
        title: "Sign-In Welcome Content",
        icon: "badge",
        defaultOpen: true,
        kind: "fields",
        keys: ["badge", "headline", "subtitle"],
        summaryKeys: ["badge", "headline"],
      },
      {
        id: "auth-media",
        title: "Background & Banner Media",
        icon: "photo_library",
        defaultOpen: true,
        kind: "media",
        mediaGroups: [
          {
            id: "bg",
            label: "Login Background Image",
            imageKey: "backgroundImage",
            altKey: "backgroundImageAlt",
          },
          {
            id: "admin",
            label: "Admin Welcome Banner",
            imageKey: "adminBannerImage",
          },
        ],
      },
    ],
  },
};

export function getPageMeta(slug: string): PageMeta {
  return (
    PAGE_BLUEPRINTS[slug] || {
      icon: "description",
      previewHref: "/",
      subtitle: "Manage custom page content, images, and fields.",
      sections: [],
    }
  );
}

export function collectDefinedKeys(meta: PageMeta): Set<string> {
  const used = new Set<string>(["robots"]);
  for (const section of meta.sections) {
    if (section.keys) {
      for (const k of section.keys) used.add(k);
    }
    if (section.arrayKey) used.add(section.arrayKey);
    if (section.mediaGroups) {
      for (const mg of section.mediaGroups) {
        used.add(mg.imageKey);
        if (mg.altKey) used.add(mg.altKey);
        if (mg.captionKey) used.add(mg.captionKey);
        if (mg.badgeKey) used.add(mg.badgeKey);
      }
    }
  }
  return used;
}
