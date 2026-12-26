import { PrismaClient, Prisma } from "@prisma/client";

const prisma = new PrismaClient();

const modules = [
  "marketplace",
  "cart_checkout",
  "adv_dashboard",
  "inventory_mgmt",
  "calendar_avail",
  "enquiries_quotes",
  "bookings_proof",
  "partners_team",
  "kyc_moderation",
  "inventory_mod",
  "escrow_payouts",
  "rbac_settings",
];

const genres = [
  { name: "Outdoor", slug: "outdoor", category: "outdoor", icon: "signpost" },
  { name: "Indoor", slug: "indoor", category: "indoor", icon: "storefront" },
  { name: "Digital", slug: "digital", category: "digital", icon: "devices" },
  { name: "Airline/Airport", slug: "airline-airport", category: "indoor", icon: "flight" },
  { name: "Cinema", slug: "cinema", category: "indoor", icon: "movie" },
  { name: "Influencer", slug: "influencer", category: "digital", icon: "record_voice_over" },
  { name: "CTV", slug: "ctv", category: "digital", icon: "connected_tv" },
  { name: "Newspaper", slug: "newspaper", category: "outdoor", icon: "newspaper" },
  { name: "Hyperlocal", slug: "hyperlocal", category: "indoor", icon: "apartment" },
  { name: "BTL", slug: "btl", category: "outdoor", icon: "campaign" },
  { name: "Radio", slug: "radio", category: "digital", icon: "radio" },
  { name: "Sports", slug: "sports", category: "outdoor", icon: "sports_cricket" },
  { name: "Television", slug: "television", category: "digital", icon: "tv" },
  { name: "Impact Property", slug: "impact-property", category: "outdoor", icon: "subway" },
  { name: "Digital PR", slug: "digital-pr", category: "digital", icon: "article" },
];

const listings = [
  ["necklace-road-led", "Necklace Road Junction LED Hoarding", "outdoor", "outdoor", "Hyderabad", "Necklace Road", "40 x 20 ft", "Backlit", 185000, "/images/hoarding_necklace_road.jpg"],
  ["inorbit-mall", "Inorbit Mall Atrium Digital Screen", "indoor", "indoor", "Hyderabad", "Hitech City", "Atrium LED", "Digital", 110000, "/images/category_indoor_mall.jpg"],
  ["hitech-led", "HITEC City Cyber Towers LED", "outdoor", "outdoor", "Hyderabad", "Hitech City", "30 x 15 ft", "Digital LED", 185000, "/images/hoarding_hitech_city.jpg"],
  ["pvr-cinema", "PVR INOX Multiplex Cinema Network", "indoor", "cinema", "Bengaluru", "Orion Mall", "On-screen + lobby", "Digital", 92000, "/images/service_cinema_ads.jpg"],
  ["orr-unipole", "Outer Ring Road Expressway Unipole", "outdoor", "outdoor", "Bengaluru", "ORR", "40 x 20 ft", "Frontlit", 165000, "/images/service_unipole_highway.jpg"],
  ["bandra-shelters", "Bandra & Andheri Bus Shelter Corridor", "outdoor", "outdoor", "Mumbai", "Bandra", "5 shelters", "Backlit", 48000, "/images/home_transit_bus_shelter.jpg"],
  ["igi-t3", "IGI Terminal 3 Departure Digital Wall", "indoor", "airline-airport", "Delhi NCR", "IGI T3", "4K Digital Wall", "Digital", 240000, "/images/service_airport_ads.jpg"],
  ["rgia-lightbox", "RGIA Hyderabad Baggage Claim Lightbox", "indoor", "airline-airport", "Hyderabad", "Shamshabad", "Lightbox", "Backlit", 135000, "/images/hoarding_shamshabad.jpg"],
  ["social-leads", "Performance Social Media Lead Pack", "digital", "digital", "Pan-India", "National", "Meta + LinkedIn", "Digital", 42000, "/images/service_social_media.jpg"],
  ["google-intent", "Google Search & Display Intent Bundle", "digital", "digital", "Pan-India", "National", "Search + Display", "Digital", 38000, "/images/banner_media_planner.jpg"],
  ["creator-reels", "YouTube & Creator Reels Tech Bundle", "digital", "influencer", "Pan-India", "National", "10 creators", "Digital", 75000, "/images/service_youtube_video.jpg"],
  ["tech-park-lobby", "Corporate Tech Park Lobby & Lift Screens", "indoor", "indoor", "Bengaluru", "Whitefield", "20 towers", "Digital", 45000, "/images/service_office_branding.jpg"],
  ["ctv-pack", "JioCinema & Hotstar Connected TV Pack", "digital", "ctv", "Pan-India", "National", "15s non-skip", "Digital", 115000, "/images/service_ott_ctv.jpg"],
  ["times-jacket", "Times Metro Front Page Jacket Edition", "outdoor", "newspaper", "Mumbai", "Metro", "Full page", "Print", 195000, "/images/welcome_skyline_billboard.jpg"],
  ["rwa-pack", "Gated Community RWA & Gate Barrier Pack", "indoor", "hyperlocal", "Hyderabad", "Gachibowli", "25 societies", "Static", 34000, "/images/service_wall_branding.jpg"],
  ["mall-btl", "Mall Atrium Sampling Kiosk & Promoters", "outdoor", "btl", "Bengaluru", "Forum Mall", "10x10 ft", "On-ground", 58000, "/images/service_retail_branding.jpg"],
] as const;

function money(value: number) {
  return new Prisma.Decimal(value);
}

async function main() {
  await prisma.auditEvent.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.partnerAgentRelationship.deleteMany();
  await prisma.agent.deleteMany();
  await prisma.siteProof.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.campaign.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.quotationItem.deleteMany();
  await prisma.quotation.deleteMany();
  await prisma.enquiry.deleteMany();
  await prisma.listingAvailability.deleteMany();
  await prisma.mediaListing.deleteMany();
  await prisma.subcategory.deleteMany();
  await prisma.catalogMaterial.deleteMany();
  await prisma.catalogInclusion.deleteMany();
  await prisma.listingTemplate.deleteMany();
  await prisma.genre.deleteMany();
  await prisma.serviceCategory.deleteMany();
  await prisma.partner.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.serviceProvider.deleteMany();
  await prisma.featurePermission.deleteMany();
  await prisma.authActivity.deleteMany();
  await prisma.stepUpGrant.deleteMany();
  await prisma.invitation.deleteMany();
  await prisma.providerMembership.deleteMany();
  await prisma.otpThrottle.deleteMany();
  await prisma.userRole.deleteMany();
  await prisma.user.deleteMany();
  await prisma.role.deleteMany();
  await prisma.otpToken.deleteMany();
  await prisma.masterDropdown.deleteMany();
  await prisma.cmsPage.deleteMany();
  await prisma.newsletterSubscriber.deleteMany();
  await prisma.siteBranding.deleteMany();
  await prisma.platformSetting.deleteMany();

  const roleDefs = [
    { slug: "superadmin", name: "Super Admin", description: "Platform governance, KYC, catalog, CMS and payouts." },
    { slug: "provider", name: "Partner", description: "Advertising inventory Partners listing media and fulfilling campaigns." },
    { slug: "agent", name: "Agent", description: "Business users authorized by one or more Partners to browse and book inventory." },
    { slug: "advertiser", name: "Advertiser / Brand", description: "Brands discovering media, checking out and tracking campaigns." },
    { slug: "agency", name: "Agency Partner", description: "Agencies planning multi-client campaigns and quotations." },
  ];

  const roles = Object.fromEntries(
    await Promise.all(
      roleDefs.map(async (role) => {
        const created = await prisma.role.create({ data: { ...role, isSystem: true } });
        return [role.slug, created] as const;
      })
    )
  );

  const permissionMatrix: Record<string, string[]> = {
    superadmin: modules,
    provider: ["inventory_mgmt", "calendar_avail", "enquiries_quotes", "bookings_proof", "partners_team"],
    agent: ["marketplace", "cart_checkout", "calendar_avail", "bookings_proof"],
    advertiser: ["marketplace", "cart_checkout", "adv_dashboard"],
    agency: ["marketplace", "cart_checkout", "adv_dashboard", "enquiries_quotes"],
  };

  for (const [slug, keys] of Object.entries(permissionMatrix)) {
    await prisma.featurePermission.createMany({
      data: modules.map((moduleKey) => ({
        roleId: roles[slug].id,
        moduleKey,
        canView: keys.includes(moduleKey),
        canCreate: keys.includes(moduleKey),
        canEdit: keys.includes(moduleKey),
        canDelete: slug === "superadmin" && keys.includes(moduleKey),
      })),
    });
  }

  const admin = await prisma.user.create({
    data: {
      email: "zara.a@example.net",
      name: "Vikram Deshmukh",
      emailVerified: new Date(),
      onboardingStatus: "COMPLETE",
      status: "ACTIVE",
      activeRoleId: roles.superadmin.id,
      roles: { create: [{ roleId: roles.superadmin.id }] },
    },
  });

  const providerUser = await prisma.user.create({
    data: {
      email: "xena.w@example.org",
      name: "ABC Media Solutions",
      phone: "9876543210",
      phoneVerifiedAt: new Date(),
      emailVerified: new Date(),
      onboardingStatus: "COMPLETE",
      status: "ACTIVE",
      city: "Hyderabad",
      companyName: "ABC Media Solutions",
      activeRoleId: roles.provider.id,
      roles: { create: [{ roleId: roles.provider.id }] },
    },
  });

  const advertiser = await prisma.user.create({
    data: {
      email: "uma.s@example.org",
      name: "Ananya Rao",
      emailVerified: new Date(),
      onboardingStatus: "COMPLETE",
      status: "ACTIVE",
      city: "Hyderabad",
      activeRoleId: roles.advertiser.id,
      roles: { create: [{ roleId: roles.advertiser.id }, { roleId: roles.agency.id }] },
    },
  });

  const agency = await prisma.user.create({
    data: {
      email: "tina.r@example.net",
      name: "Northstar Media Agency",
      phone: "9988776655",
      phoneVerifiedAt: new Date(),
      emailVerified: new Date(),
      onboardingStatus: "COMPLETE",
      status: "ACTIVE",
      activeRoleId: roles.agency.id,
      roles: { create: [{ roleId: roles.agency.id }, { roleId: roles.advertiser.id }] },
    },
  });

  const pendingProviderUser = await prisma.user.create({
    data: {
      email: "ivan.p@example.net",
      name: "Deccan Outdoor Media",
      emailVerified: new Date(),
      onboardingStatus: "COMPLETE",
      status: "ACTIVE",
      city: "Hyderabad",
      companyName: "Deccan Outdoor Media Pvt Ltd",
      activeRoleId: roles.provider.id,
      roles: { create: [{ roleId: roles.provider.id }] },
    },
  });

  const provider = await prisma.serviceProvider.create({
    data: {
      userId: providerUser.id,
      companyName: "ABC Media Solutions",
      slug: "abc-media",
      partnerCode: "PT-0001",
      contactName: "ABC Media Solutions",
      partnerType: "Media Owner",
      primaryCategory: "Hoardings, Unipoles, Bus Shelters",
      servicesJson: ["Hoardings", "Unipoles", "Bus Shelters"],
      gstNumber: "36AABCA1234F1Z5",
      panNumber: "AABCA1234F",
      state: "Telangana",
      pinCode: "500033",
      kycStatus: "APPROVED",
      onboardingStatus: "APPROVED",
      commissionRate: money(12),
      address: "Road No. 12, Banjara Hills, Hyderabad",
      city: "Hyderabad",
      bankAccount: "HDFC 0011223344",
      logoPath: "/images/welcome_skyline_billboard.jpg",
      isVerified: true,
    },
  });

  const pendingProvider = await prisma.serviceProvider.create({
    data: {
      userId: pendingProviderUser.id,
      companyName: "Deccan Outdoor Media Pvt Ltd",
      slug: "deccan-outdoor",
      partnerCode: "PT-0002",
      contactName: "Deccan Outdoor Media",
      partnerType: "Agency",
      primaryCategory: "Hoardings, LED Billboards",
      servicesJson: ["Hoardings", "LED Billboards"],
      gstNumber: "36AABCD4812F1Z4",
      state: "Telangana",
      pinCode: "500082",
      kycStatus: "PENDING",
      onboardingStatus: "UNDER_REVIEW",
      commissionRate: money(12),
      address: "Somajiguda, Hyderabad",
      city: "Hyderabad",
      isVerified: false,
    },
  });

  await prisma.providerMembership.createMany({
    data: [
      { providerId: provider.id, userId: providerUser.id, roleTitle: "Owner / Admin" },
      { providerId: pendingProvider.id, userId: pendingProviderUser.id, roleTitle: "Owner / Admin" },
    ],
  });

  await prisma.invitation.create({
    data: {
      email: "karen.d@example.net",
      providerId: provider.id,
      roleTitle: "Inventory Manager",
      invitedById: providerUser.id,
      expiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    },
  });

  const xyzUser = await prisma.user.create({
    data: {
      email: "raj.g@example.com",
      name: "XYZ Media",
      emailVerified: new Date(),
      onboardingStatus: "COMPLETE",
      status: "ACTIVE",
      city: "Hyderabad",
      companyName: "XYZ Media",
      activeRoleId: roles.provider.id,
      roles: { create: [{ roleId: roles.provider.id }] },
    },
  });

  const xyzPartner = await prisma.serviceProvider.create({
    data: {
      userId: xyzUser.id,
      companyName: "XYZ Media",
      slug: "xyz",
      partnerCode: "PT-0003",
      contactName: "XYZ Media",
      partnerType: "Agency",
      primaryCategory: "Mall Advertising, Hoardings",
      servicesJson: ["Mall Advertising", "Hoardings"],
      gstNumber: "36AABCX1234F1Z5",
      state: "Telangana",
      pinCode: "500081",
      kycStatus: "APPROVED",
      onboardingStatus: "APPROVED",
      commissionRate: money(12),
      address: "Madhapur, Hyderabad",
      city: "Hyderabad",
      description: "XYZ Media offers indoor and outdoor advertising inventory for authorized Agents.",
      logoPath: "/images/category_indoor_mall.jpg",
      isVerified: true,
    },
  });

  await prisma.providerMembership.create({
    data: { providerId: xyzPartner.id, userId: xyzUser.id, roleTitle: "Owner / Admin" },
  });

  await prisma.partnerCommissionRule.createMany({
    data: [
      { locationScope: "SPECIFIC", state: "Telangana", city: "Hyderabad", mediumType: "Outdoor", mediaType: "Hoarding", partnerScope: "SELECTED", partnerIdsJson: [provider.id], commissionType: "PERCENTAGE", commissionRate: money(12), isActive: true },
      { locationScope: "SPECIFIC", state: "Telangana", city: "Hyderabad", mediumType: "Outdoor", mediaType: "Unipole", partnerScope: "SELECTED", partnerIdsJson: [provider.id], commissionType: "PERCENTAGE", commissionRate: money(11), isActive: true },
      { locationScope: "SPECIFIC", state: "Telangana", city: "Hyderabad", mediumType: "Outdoor", mediaType: "Hoarding", partnerScope: "SELECTED", partnerIdsJson: [pendingProvider.id], commissionType: "PERCENTAGE", commissionRate: money(10), isActive: true },
      { locationScope: "SPECIFIC", state: "Telangana", city: "Hyderabad", mediumType: "Digital", mediaType: "LED Billboard (DOOH)", partnerScope: "SELECTED", partnerIdsJson: [pendingProvider.id], commissionType: "PERCENTAGE", commissionRate: money(13), isActive: true },
      { locationScope: "SPECIFIC", state: "Telangana", city: "Hyderabad", mediumType: "Indoor", mediaType: "Mall Advertising", partnerScope: "SELECTED", partnerIdsJson: [xyzPartner.id], commissionType: "PERCENTAGE", commissionRate: money(14), isActive: true },
      { locationScope: "SPECIFIC", state: "Telangana", city: "Hyderabad", mediumType: "Outdoor", mediaType: "Hoarding", partnerScope: "SELECTED", partnerIdsJson: [xyzPartner.id], commissionType: "PERCENTAGE", commissionRate: money(9), isActive: true },
    ],
  });

  const agentUser = await prisma.user.create({
    data: {
      email: "raj@example.com",
      name: "Raj Kumar",
      phone: "9000011111",
      phoneVerifiedAt: new Date(),
      emailVerified: new Date(),
      onboardingStatus: "COMPLETE",
      status: "ACTIVE",
      city: "Hyderabad",
      companyName: "Kumar Media Buying",
      activeRoleId: roles.agent.id,
      roles: { create: [{ roleId: roles.agent.id }] },
    },
  });

  const agent = await prisma.agent.create({
    data: {
      userId: agentUser.id,
      agentCode: "AG-0001",
      name: "Raj Kumar",
      email: "raj@example.com",
      phone: "9000011111",
      company: "Kumar Media Buying",
      city: "Hyderabad",
      status: "ACTIVE",
    },
  });

  await prisma.partnerAgentRelationship.createMany({
    data: [
      {
        partnerId: provider.id,
        agentId: agent.id,
        createdById: providerUser.id,
        status: "ACTIVE",
        acceptedAt: new Date(),
        activatedAt: new Date(),
      },
      {
        partnerId: xyzPartner.id,
        agentId: agent.id,
        createdById: xyzUser.id,
        status: "ACTIVE",
        acceptedAt: new Date(),
        activatedAt: new Date(),
      },
    ],
  });

  const categories = {
    indoor: await prisma.serviceCategory.create({ data: { name: "Indoor", slug: "indoor", code: "IN", icon: "storefront", displayOrder: 1, description: "Indoor advertising opportunities across malls, cinema, retail and offices." } }),
    outdoor: await prisma.serviceCategory.create({ data: { name: "Outdoor", slug: "outdoor", code: "OUT", icon: "signpost", displayOrder: 2, description: "Outdoor advertising opportunities across multiple locations and formats." } }),
    digital: await prisma.serviceCategory.create({ data: { name: "Digital", slug: "digital", code: "DIG", icon: "tv", displayOrder: 3, description: "Digital advertising opportunities across social, search, video and web." } }),
  };

  const genreRecords = Object.fromEntries(
    await Promise.all(
      genres.map(async (genre) => {
        const created = await prisma.genre.create({
          data: {
            name: genre.name,
            slug: genre.slug,
            categoryId: categories[genre.category as keyof typeof categories].id,
            icon: genre.icon,
            filterSchemaJson: {
              city: true,
              budget: true,
              availability: true,
              formats: ["Standard", "Premium", "Roadblock"],
            },
          },
        });
        await prisma.listingTemplate.create({
          data: {
            genreId: created.id,
            categoryId: created.categoryId,
            name: `${genre.name} Listing Template`,
            fieldsSchemaJson: [
              { key: "dimensions", label: "Dimensions", type: "text", required: true },
              { key: "illumination", label: "Illumination", type: "select", required: false },
              { key: "pricePerMonth", label: "Monthly Rate", type: "number", required: true },
            ],
          },
        });
        return [genre.slug, created] as const;
      })
    )
  );

  const createdListings = [];
  for (const [slug, title, category, genre, city, area, dimensions, illumination, price, image] of listings) {
    const listing = await prisma.mediaListing.create({
      data: {
        providerId: slug === "inorbit-mall" || slug === "tech-park-lobby" ? xyzPartner.id : provider.id,
        categoryId: categories[category].id,
        genreId: genreRecords[genre].id,
        title,
        slug,
        city,
        area,
        address: `${area}, ${city}`,
        dimensions,
        illumination,
        pricePerMonth: money(price),
        status: "ACTIVE",
        approvalStatus: slug === "mall-btl" ? "PENDING" : "APPROVED",
        attributesJson: { reach: "Verified monthly impressions", bestFor: "Brand campaigns" },
        imagesJson: [image],
      },
    });
    await prisma.listingAvailability.create({
      data: {
        listingId: listing.id,
        startDate: new Date("2027-02-01"),
        endDate: new Date("2027-04-30"),
        status: slug === "orr-unipole" ? "BOOKED" : "AVAILABLE",
      },
    });
    createdListings.push(listing);
  }

  const customer = await prisma.customer.create({
    data: {
      providerId: provider.id,
      userId: advertiser.id,
      name: "FinEdge Wealth",
      email: advertiser.email,
      phone: "9000011111",
      company: "FinEdge Wealth",
      city: "Hyderabad",
      address: "Financial District, Hyderabad",
    },
  });

  await prisma.partner.create({
    data: {
      providerId: provider.id,
      name: "Ravi Teja",
      email: "peter.m@example.com",
      phone: "9000022222",
      roleTitle: "Site Manager",
    },
  });

  const enquiry = await prisma.enquiry.create({
    data: {
      providerId: provider.id,
      customerId: customer.id,
      listingId: createdListings[0].id,
      subject: "Q1 Hyderabad brand awareness",
      message: "Need Necklace Road LED for February 2027.",
      status: "QUOTED",
    },
  });

  const quotation = await prisma.quotation.create({
    data: {
      enquiryId: enquiry.id,
      providerId: provider.id,
      customerId: customer.id,
      title: "Necklace Road LED — February 2027",
      status: "SENT",
      subtotal: money(185000),
      gstAmount: money(33300),
      total: money(218300),
      items: {
        create: [
          {
            listingId: createdListings[0].id,
            description: createdListings[0].title,
            months: 1,
            unitPrice: money(185000),
            amount: money(185000),
          },
        ],
      },
    },
  });

  const campaign = await prisma.campaign.create({
    data: {
      name: "Q1 Hyderabad Brand Awareness",
      advertiserId: advertiser.id,
      brandName: "FinEdge Wealth",
      status: "ACTIVE",
    },
  });

  const booking = await prisma.booking.create({
    data: {
      campaignId: campaign.id,
      campaignName: campaign.name,
      advertiserId: advertiser.id,
      providerId: provider.id,
      listingId: createdListings[0].id,
      customerId: customer.id,
      startDate: new Date("2027-01-05"),
      endDate: new Date("2027-02-04"),
      subtotal: money(185000),
      discount: money(8000),
      gstAmount: money(31860),
      totalAmount: money(208860),
      status: "IN_EXECUTION",
    },
  });

  await prisma.payment.create({
    data: {
      bookingId: booking.id,
      providerId: provider.id,
      transactionId: "TXN-ADP-894210",
      paymentMethod: "UPI",
      amount: money(208860),
      status: "PAID",
      paidAt: new Date("2026-12-10"),
    },
  });

  await prisma.invoice.create({
    data: {
      bookingId: booking.id,
      invoiceNumber: "INV-2027-4418",
      amount: money(208860),
      gstAmount: money(31860),
    },
  });

  await prisma.siteProof.create({
    data: {
      bookingId: booking.id,
      imagePath: "/images/hoarding_night_backlit.jpg",
      gpsCoords: "17.4239,78.4738",
      notes: "Night mounting verified on Necklace Road.",
    },
  });

  await prisma.cartItem.create({
    data: {
      userId: advertiser.id,
      listingId: createdListings[1].id,
      durationMonths: 1,
      startDate: new Date("2027-02-15"),
    },
  });

  await prisma.masterDropdown.createMany({
    data: [
      { groupKey: "city", label: "Hyderabad", value: "Hyderabad" },
      { groupKey: "city", label: "Bengaluru", value: "Bengaluru" },
      { groupKey: "city", label: "Mumbai", value: "Mumbai" },
      { groupKey: "city", label: "Delhi NCR", value: "Delhi NCR" },
      { groupKey: "illumination", label: "Backlit", value: "Backlit" },
      { groupKey: "illumination", label: "Frontlit", value: "Frontlit" },
      { groupKey: "illumination", label: "Digital", value: "Digital" },
    ],
  });

  await prisma.siteBranding.create({
    data: {
      logoLightPath: "/images/welcome_skyline_billboard.jpg",
      logoDarkPath: "/images/welcome_skyline_billboard.jpg",
      faviconPath: "/images/welcome_skyline_billboard.jpg",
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
      },
    },
  });

  await prisma.cmsPage.create({
    data: {
      slug: "home",
      title: "Home",
      metaTitle: "Adpinz — Indoor, Outdoor & Digital Advertising Marketplace",
      metaDescription: "Discover and book verified media inventory across India.",
      ogImagePath: "/images/home_hero_billboard.jpg",
      sectionsJson: {
        heroTitle: "Find Media Rates Across Indoor, Outdoor & Digital",
        heroSubtitle: "Compare verified ad spaces, real-time availability, and transparent rate cards.",
      },
      isPublished: true,
    },
  });

  await prisma.platformSetting.create({
    data: {
      gstRate: money(18),
      defaultCommission: money(12),
      currency: "INR",
      otpExpiryMinutes: 10,
      otpMaxAttempts: 5,
      otpMaxResends: 5,
      resendCooldownSeconds: 30,
      stepUpMinutes: 15,
    },
  });

  console.log("Seeded users:");
  console.log("  Super Admin  zara.a@example.net");
  console.log("  Partner      xena.w@example.org  abc-media.localhost");
  console.log("  Partner      raj.g@example.com      xyz.localhost");
  console.log("  Agent        raj@example.com");
  console.log("  Advertiser   uma.s@example.org");
  console.log("  Agency       tina.r@example.net");
  const { ensureCatalogMasters } = await import("../lib/catalog-bootstrap");
  await ensureCatalogMasters();

  console.log("  Dev OTP      246810");
  console.log({ admin: admin.id, quotation: quotation.id, agency: agency.id });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
