const fs = require("fs");
const path = require("path");

const dir = "d:/Projects/Adpinz/reference-ui/screens";
const listings = [
  ["necklace-road-led", "Necklace Road Prime Arterial Hoarding", "outdoor", "Outdoor", "Hoardings & Billboards", "Hyderabad", 145000, "4.8L / wk", "40 × 20 ft • Backlit", "High-impact brand recall", true, "Available Now", "/images/hoarding_necklace_road.jpg"],
  ["inorbit-mall", "Inorbit Mall Atrium Digital Kiosk Pack", "indoor", "Indoor", "Mall Advertising", "Hyderabad", 68000, "2.1L / wk", "6 Screens • HD", "Weekend family shoppers", true, "Available Now", "/images/service_retail_branding.jpg"],
  ["hitech-led", "HITEC City LED DOOH Landmark Screen", "outdoor", "Outdoor", "LED DOOH", "Hyderabad", 185000, "6.2L / wk", "30 × 15 ft • Digital LED", "Tech & enterprise audience", true, "Top Rated", "/images/hoarding_hitech_city.jpg"],
  ["pvr-cinema", "PVR INOX Multiplex Cinema Network", "indoor", "Cinema", "Cinema Advertising", "Bengaluru", 92000, "1.8L / wk", "12 Screens • 20s AV", "Captive urban youth", true, "Available Now", "/images/service_cinema_ads.jpg"],
  ["orr-unipole", "Outer Ring Road Expressway Unipole", "outdoor", "Outdoor", "Unipoles", "Bengaluru", 165000, "5.4L / wk", "40 × 20 ft • Frontlit", "Daily IT corridor commuters", false, "Next Slot Mar 01", "/images/service_unipole_highway.jpg"],
  ["bandra-shelters", "Bandra & Andheri Bus Shelter Corridor", "outdoor", "Outdoor", "Bus Shelters", "Mumbai", 48000, "2.9L / wk", "5 Shelters • Backlit", "Hyperlocal retail footfall", true, "Available Now", "/images/service_metro_transit.jpg"],
  ["igi-t3", "IGI Terminal 3 Departure Digital Wall", "indoor", "Airline/Airport", "Airport Advertising", "Delhi NCR", 240000, "7.5L / wk", "4K Digital Wall", "Affluent & business flyers", true, "Premium", "/images/service_airport_ads.jpg"],
  ["rgia-lightbox", "RGIA Hyderabad Baggage Claim Lightbox", "indoor", "Airline/Airport", "Airport Advertising", "Hyderabad", 135000, "4.1L / wk", "Backlit Lightbox", "Arriving corporate travelers", true, "Available Now", "/images/hoarding_shamshabad.jpg"],
  ["social-leads", "Performance Social Media Lead Pack", "digital", "Digital", "Social Media Ads", "Pan-India", 42000, "8.5L / wk", "Meta + LinkedIn", "Direct leads & signups", true, "Instant Start", "/images/service_social_media.jpg"],
  ["google-intent", "Google Search & Display Intent Bundle", "digital", "Digital", "Google Ads", "Pan-India", 38000, "6.4L / wk", "Search + Display", "High-intent buyer capture", true, "Instant Start", "/images/banner_media_planner.jpg"],
  ["creator-reels", "YouTube & Creator Reels Tech Bundle", "digital", "Influencer", "Influencer Marketing", "Pan-India", 75000, "5.2L / wk", "10 Micro Creators", "Authentic product reviews", true, "Verified Creators", "/images/service_youtube_video.jpg"],
  ["tech-park-lobby", "Corporate Tech Park Lobby & Lift Screens", "indoor", "Indoor", "Office Branding", "Bengaluru", 45000, "1.4L / wk", "20 Towers • Digital", "B2B & SaaS decision makers", true, "Available Now", "/images/service_office_branding.jpg"],
  ["ctv-pack", "JioCinema & Hotstar Connected TV Pack", "digital", "CTV", "CTV Advertising", "Pan-India", 115000, "9.8L / wk", "Non-Skippable 15s", "Smart TV household reach", true, "Instant Start", "/images/service_ott_ctv.jpg"],
  ["times-jacket", "Times Metro Front Page Jacket Edition", "outdoor", "Newspaper", "Print Advertising", "Mumbai", 195000, "11L / day", "Full Page Jacket", "High-trust launch announcements", true, "Print Ready", "/images/welcome_skyline_billboard.jpg"],
  ["rwa-pack", "Gated Community RWA & Gate Barrier Pack", "outdoor", "Hyperlocal", "Hyperlocal Media", "Hyderabad", 34000, "95K / wk", "25 Societies • 3 km", "Neighbourhood retail & clinics", true, "Available Now", "/images/service_wall_branding.jpg"],
  ["mall-btl", "Mall Atrium Sampling Kiosk & Promoters", "indoor", "BTL", "BTL Activations", "Bengaluru", 58000, "65K / wk", "10×10 ft + 2 Promoters", "FMCG & EV test-drive leads", true, "Turnkey Setup", "/images/service_retail_branding.jpg"],
];

function formatInr(value) {
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

function card(item) {
  const [slug, title, category, genre, service, city, price, reachLabel, specLabel, bestFor, available, badge, img] = item;
  return `
          <article class="listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col" data-slug="${slug}" data-title="${title}" data-category="${category}" data-genre="${genre}" data-service="${service}" data-city="${city}" data-price="${price}" data-available="${available}" data-img="${img}" data-meta="${city} · ${specLabel}">
            <div class="relative h-44 bg-surface-subtle overflow-hidden">
              <img src="${img}" alt="${title}" class="w-full h-full object-cover">
              <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption">${genre}</span>
              <span class="absolute top-3 right-3 px-2.5 py-1 rounded-full ${available ? "bg-success-bg text-on-success-bg" : "bg-warning-bg text-on-warning-bg"} font-label text-caption">${badge}</span>
            </div>
            <div class="p-5 flex-1 flex flex-col gap-2">
              <p class="font-caption text-caption text-on-surface-muted">${service} · ${city}</p>
              <h3 class="font-headline text-headline-md text-on-surface">${title}</h3>
              <p class="font-body text-body-sm text-on-surface-muted">${specLabel} · ${reachLabel}</p>
              <p class="font-body text-body-sm text-on-surface-muted">${bestFor}</p>
              <div class="mt-auto pt-3 flex items-center justify-between gap-3">
                <p class="font-title text-title-md tabular-nums">${formatInr(price)} / mo</p>
                <label class="inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted">
                  <input type="checkbox" class="compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow" data-compare="${slug}">
                  Compare
                </label>
              </div>
              <div class="flex items-center gap-2 pt-1">
                <a href="../service-detail/ServiceDetail.html?item=${slug}" class="flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md">View Details</a>
                <button type="button" data-book="${slug}" class="flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow">Book Online</button>
              </div>
            </div>
          </article>`;
}

let html = fs.readFileSync(path.join(dir, "_services-partial.html"), "utf8");
html = html.replace(/<img\b[^>]*>/gi, (tag) => {
  const original = (tag.match(/data-stitch-original-src=["']([^"']+)["']/) || [])[1] || "";
  if (original.includes("images/")) {
    const fileName = original.split("images/").pop();
    return tag.replace(/\ssrc=(["']).*?\1/, ` src="/images/${fileName}"`);
  }
  if (/src=["']DATAURI["']/.test(tag) || /src=["']data:/.test(tag)) {
    return tag.replace(/\ssrc=(["']).*?\1/, ` src="/images/service_led_dooh.jpg"`);
  }
  return tag;
});

html = html.replace(
  /<div id="listings-grid" class="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">[\s\S]*?<\/div>/,
  `<div id="listings-grid" class="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">${listings.map(card).join("\n")}\n        </div>`
);

if (!/<\/body>/i.test(html)) {
  const footerEnd = html.toLowerCase().lastIndexOf("</footer>");
  if (footerEnd >= 0) {
    html = html.slice(0, footerEnd + "</footer>".length);
  }
  html += "\n</body></html>\n";
}

fs.writeFileSync(path.join(dir, "services.stripped.html"), html);
console.log("wrote services.stripped.html", html.length, /<\/body>/i.test(html));
