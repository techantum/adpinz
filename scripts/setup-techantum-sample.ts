import { db } from "../lib/db";
import { nextAgentCode } from "../lib/codes";
import { uniqueAgentSlug } from "../lib/agent-slug";

async function main() {
  const partner = await db.serviceProvider.findFirst({ where: { companyName: "Techantum Solutions" } });
  if (!partner) throw new Error("Techantum Solutions was not found.");

  const updated = await db.serviceProvider.update({
    where: { id: partner.id },
    data: {
      slug: "techantum",
      previousSlug: partner.slug === "techantum" ? partner.previousSlug : partner.slug,
      kycStatus: "APPROVED",
      onboardingStatus: "APPROVED",
      loginEnabled: true,
      isVerified: true,
      isDraft: false,
      description:
        partner.description ||
        "Techantum Solutions lists verified indoor, outdoor, and digital advertising inventory for Agents and business buyers.",
      logoPath: partner.logoPath || "/images/category_outdoor_hoarding.jpg",
      heroPath: partner.heroPath || "/images/home_hero_billboard.jpg",
      address: partner.address || "Hyderabad",
    },
  });

  const outdoor = await db.serviceCategory.findFirst({ where: { slug: "outdoor" } });
  const indoor = await db.serviceCategory.findFirst({ where: { slug: "indoor" } });
  const digital = await db.serviceCategory.findFirst({ where: { slug: "digital" } });
  const hoarding = await db.genre.findFirst({ where: { categoryId: outdoor?.id } });
  const mall = await db.genre.findFirst({ where: { categoryId: indoor?.id } });
  const led = await db.genre.findFirst({ where: { categoryId: digital?.id } });
  if (!outdoor || !indoor || !digital || !hoarding || !mall || !led) throw new Error("Catalog masters are missing.");

  const samples = [
    {
      title: "Techantum Hitech City LED Hoarding",
      slug: "techantum-hitech-led",
      categoryId: outdoor.id,
      genreId: hoarding.id,
      area: "Hitech City",
      dimensions: "40 x 20 ft",
      illumination: "LED",
      pricePerMonth: 165000,
      image: "/images/hoarding_necklace_road.jpg",
    },
    {
      title: "Techantum Inorbit Mall Facade",
      slug: "techantum-inorbit-mall",
      categoryId: indoor.id,
      genreId: mall.id,
      area: "Madhapur",
      dimensions: "Mall facade",
      illumination: "Backlit",
      pricePerMonth: 92000,
      image: "/images/category_indoor_mall.jpg",
    },
    {
      title: "Techantum Gachibowli DOOH Screen",
      slug: "techantum-gachibowli-dooh",
      categoryId: digital.id,
      genreId: led.id,
      area: "Gachibowli",
      dimensions: "12 x 8 ft",
      illumination: "Digital",
      pricePerMonth: 78000,
      image: "/images/service_led_dooh.jpg",
    },
  ];

  for (const sample of samples) {
    const existing = await db.mediaListing.findUnique({ where: { slug: sample.slug } });
    if (existing) continue;
    const listing = await db.mediaListing.create({
      data: {
        providerId: updated.id,
        categoryId: sample.categoryId,
        genreId: sample.genreId,
        title: sample.title,
        slug: sample.slug,
        city: "Hyderabad",
        area: sample.area,
        address: `${sample.area}, Hyderabad`,
        dimensions: sample.dimensions,
        illumination: sample.illumination,
        pricePerMonth: sample.pricePerMonth,
        status: "ACTIVE",
        approvalStatus: "APPROVED",
        imagesJson: [sample.image],
        attributesJson: {},
      },
    });
    await db.listingAvailability.create({
      data: {
        listingId: listing.id,
        startDate: new Date("2026-12-01"),
        endDate: new Date("2027-03-31"),
        status: "AVAILABLE",
      },
    });
  }

  const email = "sudheer.uppuluri@techantum.com";
  const user = await db.user.findUnique({ where: { email } });
  if (!user) throw new Error("Approved Agent mailbox was not found.");

  let agent = await db.agent.findUnique({ where: { email } });
  if (!agent) {
    agent = await db.agent.create({
      data: {
        userId: user.id,
        agentCode: await nextAgentCode(),
        slug: await uniqueAgentSlug("Techantum Demo Agent"),
        name: "Techantum Demo Agent",
        email,
        status: "ACTIVE",
      },
    });
  }

  const role = await db.role.findUnique({ where: { slug: "agent" } });
  if (role) {
    await db.userRole.upsert({
      where: { userId_roleId: { userId: user.id, roleId: role.id } },
      update: {},
      create: { userId: user.id, roleId: role.id },
    });
  }

  const relationship = await db.partnerAgentRelationship.findUnique({
    where: { partnerId_agentId: { partnerId: updated.id, agentId: agent.id } },
  });
  if (!relationship) {
    await db.partnerAgentRelationship.create({
      data: {
        partnerId: updated.id,
        agentId: agent.id,
        createdById: updated.userId,
        status: "ACTIVE",
        acceptedAt: new Date(),
        activatedAt: new Date(),
        loginEnabled: true,
      },
    });
  } else {
    await db.partnerAgentRelationship.update({
      where: { id: relationship.id },
      data: { status: "ACTIVE", loginEnabled: true, acceptedAt: relationship.acceptedAt || new Date(), activatedAt: new Date(), deactivatedAt: null },
    });
  }

  const listings = await db.mediaListing.findMany({
    where: { providerId: updated.id },
    select: { slug: true, title: true, status: true, approvalStatus: true },
  });
  console.log(
    JSON.stringify(
      {
        partner: {
          id: updated.id,
          slug: updated.slug,
          previousSlug: updated.previousSlug,
          kyc: updated.kycStatus,
          onboarding: updated.onboardingStatus,
        },
        agent: { name: agent.name, email: agent.email, code: agent.agentCode, slug: agent.slug },
        listings,
      },
      null,
      2
    )
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
