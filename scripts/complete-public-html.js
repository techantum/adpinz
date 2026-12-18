const fs = require("fs");
const path = require("path");

const dir = "d:/Projects/Adpinz/reference-ui/screens";
const cart = fs.readFileSync(path.join(dir, "cart.stripped.html"), "utf8");
const footerMatch = cart.match(/<footer[\s\S]*?<\/footer>/);
if (!footerMatch) throw new Error("footer missing");
const footer = footerMatch[0];

const remainingCards = `
          <article data-cat="outdoor" class="bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group">
            <div>
              <div class="relative h-40 bg-surface-subtle overflow-hidden">
                <img src="/images/service_led_dooh.jpg" alt="LED Billboards (DOOH)" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter" data-stitch-original-src="6f62baf74fdd3734===../../images/service_led_dooh.jpg">
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption">Outdoor</span>
              </div>
              <div class="p-5">
                <h3 class="font-headline text-headline-md text-on-surface">LED Billboards (DOOH)</h3>
                <p class="font-body text-body-sm text-on-surface-muted mt-1.5 text-balance">High-brightness digital landmark screens with day-parted loops.</p>
              </div>
            </div>
            <div class="px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3">
              <span class="font-label text-caption text-on-surface-muted">Live Inventory</span>
              <a href="../services-list/ServicesList.html?category=outdoor&amp;service=LED+Billboards+(DOOH)" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors">
                Explore more <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </article>
          <article data-cat="outdoor" class="bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group">
            <div>
              <div class="relative h-40 bg-surface-subtle overflow-hidden">
                <img src="/images/service_wall_branding.jpg" alt="Wall Branding" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter" data-stitch-original-src="fd1160375995f302===../../images/service_wall_branding.jpg">
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption">Outdoor</span>
              </div>
              <div class="p-5">
                <h3 class="font-headline text-headline-md text-on-surface">Wall Branding</h3>
                <p class="font-body text-body-sm text-on-surface-muted mt-1.5 text-balance">Building facades, flyover walls, and high-street wraps.</p>
              </div>
            </div>
            <div class="px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3">
              <span class="font-label text-caption text-on-surface-muted">Verified Spaces</span>
              <a href="../services-list/ServicesList.html?category=outdoor&amp;service=Wall+Branding" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors">
                Explore more <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </article>
          <article data-cat="digital" class="bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group">
            <div>
              <div class="relative h-40 bg-surface-subtle overflow-hidden">
                <img src="/images/service_social_media.jpg" alt="Social Media Ads" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter" data-stitch-original-src="1a398f9a135a243b===../../images/service_social_media.jpg">
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption">Digital</span>
              </div>
              <div class="p-5">
                <h3 class="font-headline text-headline-md text-on-surface">Social Media Ads</h3>
                <p class="font-body text-body-sm text-on-surface-muted mt-1.5 text-balance">Meta, LinkedIn, and Instagram performance campaigns.</p>
              </div>
            </div>
            <div class="px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3">
              <span class="font-label text-caption text-on-surface-muted">Always On</span>
              <a href="../services-list/ServicesList.html?category=digital&amp;service=Social+Media+Ads" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors">
                Explore more <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </article>
          <article data-cat="digital" class="bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group">
            <div>
              <div class="relative h-40 bg-surface-subtle overflow-hidden">
                <img src="/images/service_youtube_video.jpg" alt="YouTube Advertising" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter" data-stitch-original-src="13203bbea02764df===../../images/service_youtube_video.jpg">
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption">Digital</span>
              </div>
              <div class="p-5">
                <h3 class="font-headline text-headline-md text-on-surface">YouTube Advertising</h3>
                <p class="font-body text-body-sm text-on-surface-muted mt-1.5 text-balance">Skippable and bumper video across premium inventory.</p>
              </div>
            </div>
            <div class="px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3">
              <span class="font-label text-caption text-on-surface-muted">Always On</span>
              <a href="../services-list/ServicesList.html?category=digital&amp;service=YouTube+Advertising" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors">
                Explore more <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </article>
          <article data-cat="digital" class="bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group">
            <div>
              <div class="relative h-40 bg-surface-subtle overflow-hidden">
                <img src="/images/service_ott_ctv.jpg" alt="OTT Advertising" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter" data-stitch-original-src="b2dce35ca0ca1649===../../images/service_ott_ctv.jpg">
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption">Digital</span>
              </div>
              <div class="p-5">
                <h3 class="font-headline text-headline-md text-on-surface">OTT Advertising</h3>
                <p class="font-body text-body-sm text-on-surface-muted mt-1.5 text-balance">Connected TV and streaming takeover packages.</p>
              </div>
            </div>
            <div class="px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3">
              <span class="font-label text-caption text-on-surface-muted">Always On</span>
              <a href="../services-list/ServicesList.html?category=digital&amp;service=OTT+Advertising" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors">
                Explore more <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </article>
          <article data-cat="digital" class="bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group">
            <div>
              <div class="relative h-40 bg-surface-subtle overflow-hidden">
                <img src="/images/banner_media_planner.jpg" alt="Google Ads" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter" data-stitch-original-src="2d060f67dfeb25f1===../../images/banner_media_planner.jpg">
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption">Digital</span>
              </div>
              <div class="p-5">
                <h3 class="font-headline text-headline-md text-on-surface">Google Ads</h3>
                <p class="font-body text-body-sm text-on-surface-muted mt-1.5 text-balance">Search, display, and Performance Max intent capture.</p>
              </div>
            </div>
            <div class="px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3">
              <span class="font-label text-caption text-on-surface-muted">Always On</span>
              <a href="../services-list/ServicesList.html?category=digital&amp;service=Google+Ads" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors">
                Explore more <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </article>
          <article data-cat="digital" class="bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group">
            <div>
              <div class="relative h-40 bg-surface-subtle overflow-hidden">
                <img src="/images/service_social_media.jpg" alt="Influencer Marketing" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter">
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption">Digital</span>
              </div>
              <div class="p-5">
                <h3 class="font-headline text-headline-md text-on-surface">Influencer Marketing</h3>
                <p class="font-body text-body-sm text-on-surface-muted mt-1.5 text-balance">Creator reels, reviews, and city-level amplification.</p>
              </div>
            </div>
            <div class="px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3">
              <span class="font-label text-caption text-on-surface-muted">Always On</span>
              <a href="../services-list/ServicesList.html?category=digital&amp;service=Influencer+Marketing" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors">
                Explore more <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </article>
          <article data-cat="digital" class="bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group">
            <div>
              <div class="relative h-40 bg-surface-subtle overflow-hidden">
                <img src="/images/service_youtube_video.jpg" alt="Website Banner Ads" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter">
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption">Digital</span>
              </div>
              <div class="p-5">
                <h3 class="font-headline text-headline-md text-on-surface">Website Banner Ads</h3>
                <p class="font-body text-body-sm text-on-surface-muted mt-1.5 text-balance">Premium publisher display and contextual placements.</p>
              </div>
            </div>
            <div class="px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3">
              <span class="font-label text-caption text-on-surface-muted">Always On</span>
              <a href="../services-list/ServicesList.html?category=digital&amp;service=Website+Banner+Ads" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors">
                Explore more <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
    <section class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="bg-sidebar-bg text-sidebar-text rounded-xl p-8 border border-sidebar-border grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h2 class="font-headline text-headline-md text-surface">Why brands choose Adpinz</h2>
          <p class="font-body text-body-sm text-sidebar-muted mt-2">Verified inventory, transparent rate cards, GPS site proofs, and GST invoices.</p>
        </div>
        <div>
          <p class="font-title text-title-md text-adpinz-yellow">Indoor · Outdoor · Digital</p>
          <p class="font-body text-body-sm text-sidebar-muted mt-2">18 media formats across metro markets with live availability.</p>
        </div>
        <div>
          <p class="font-title text-title-md text-adpinz-yellow">Book and track live</p>
          <p class="font-body text-body-sm text-sidebar-muted mt-2">Campaign bag, escrow checkout, and execution proofs in one workspace.</p>
        </div>
      </div>
    </section>
  </main>
  ${footer}
</body></html>
`;

let home = fs.readFileSync(path.join(dir, "_home-partial.html"), "utf8");
home = home.replace(/<img src="DATAURI\s*$/m, "");
if (!home.includes("LED Billboards (DOOH)")) {
  home = home.replace(/\s*$/, remainingCards);
}
fs.writeFileSync(path.join(dir, "home.stripped.html"), home);

let detail = fs.readFileSync(path.join(dir, "_detail-partial.html"), "utf8");
if (!detail.includes("Shamshabad Airport")) {
  detail = detail.replace(
    /<img src="DATAURI\s*$/m,
    `<img src="/images/hoarding_shamshabad.jpg" alt="Shamshabad Airport Digital Totem" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter" data-stitch-original-src="c4d368641ffef1eb===../../images/hoarding_shamshabad.jpg">
          </div>
          <div class="p-4">
            <p class="font-caption text-caption text-on-surface-muted">Indoor · Hyderabad</p>
            <h3 class="font-title text-title-md text-on-surface mt-0.5">Shamshabad Airport Digital Totem</h3>
            <p class="font-label text-label-sm text-on-surface mt-1.5 tabular-nums">From ₹1,35,000 / mo</p>
          </div>
        </a>
      </div>
    </section>
  </main>
  ${footer}
</body></html>`
  );
}
fs.writeFileSync(path.join(dir, "service-detail.stripped.html"), detail);
console.log("wrote home and detail stripped html");
