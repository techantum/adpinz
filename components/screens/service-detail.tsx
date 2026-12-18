/* eslint-disable */
export function ServiceDetailScreen() {
  return (
    <div className="bg-canvas-bg text-on-surface font-body antialiased min-h-screen flex flex-col">




      <header className={"sticky top-0 z-40 bg-surface border-b border-border"}>


        <div className={"max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4"}>


          <a href={"/"} className={"flex items-center gap-2 shrink-0"}>


            <span className={"w-8 h-8 rounded bg-adpinz-yellow flex items-center justify-center text-on-adpinz-yellow"}>


              <span className={"material-symbols-outlined text-[20px]"}>
                campaign
              </span>


            </span>


            <span className={"font-display text-headline-md text-on-surface tracking-tight"}>
              adpinz
              <sup className={"text-caption text-on-surface-muted ml-0.5 font-bold"}>
                ®
              </sup>
            </span>


          </a>




          <form action={"/services"} method={"get"} className={"hidden md:flex flex-1 max-w-[440px] relative"}>


            <span className={"material-symbols-outlined text-[18px] text-on-surface-muted absolute left-3.5 top-1/2 -translate-y-1/2"}>
              search
            </span>


            <input type={"text"} name={"q"} placeholder={"Search \"Necklace Road Hoarding\" or \"Inorbit Mall\""} className={"w-full h-10 pl-10 pr-4 rounded-full border border-border bg-surface-subtle font-body text-body-sm text-on-surface placeholder:text-on-surface-muted focus:bg-surface focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"} />


          </form>




          <div className={"flex items-center gap-3 shrink-0"}>


            <a href={"/provider/hoardings/new"} className={"hidden lg:inline-flex items-center gap-1.5 h-10 px-3.5 rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md text-on-surface transition-colors whitespace-nowrap"}>


              <span className={"material-symbols-outlined text-[18px] text-on-surface-muted"}>
                add_business
              </span>
              
          List Your Inventory
        
            </a>


            <a href={"/campaigns"} className={"hidden sm:inline-flex items-center gap-1.5 h-10 px-3 rounded border border-border bg-surface hover:bg-surface-subtle font-label text-label-md text-on-surface transition-colors whitespace-nowrap"}>


              <span className={"material-symbols-outlined text-[18px] text-on-surface-muted"}>
                campaign
              </span>
              
          My Campaigns
        
            </a>


            <a href={"/cart"} className={"relative inline-flex items-center gap-1.5 h-10 px-3.5 rounded border border-border bg-surface hover:bg-surface-subtle font-label text-label-md text-on-surface transition-colors whitespace-nowrap"}>


              <span className={"material-symbols-outlined text-[19px] text-on-surface"}>
                shopping_bag
              </span>


              <span>
                Your Bag
              </span>


              <span id={"header-bag-count"} className={"px-1.5 py-0.5 rounded-full bg-adpinz-yellow text-on-adpinz-yellow font-label text-caption tabular-nums"}>
                1
              </span>


            </a>


            <a href={"/login"} className={"inline-flex items-center gap-1.5 h-10 px-4 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow transition-colors whitespace-nowrap"}>


              <span className={"material-symbols-outlined text-[18px]"}>
                login
              </span>
              
          Login
        
            </a>


          </div>


        </div>




        <nav aria-label={"Service categories"} className={"bg-adpinz-yellow border-t border-adpinz-yellow-hover text-on-adpinz-yellow"}>


          <div className={"max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center justify-center gap-6 overflow-x-auto"}>


            <a href={"/services?category=outdoor"} className={"inline-flex items-center gap-1.5 font-label text-label-sm font-semibold text-on-adpinz-yellow hover:underline whitespace-nowrap shrink-0"}>


              <span className={"material-symbols-outlined text-[16px]"}>
                signpost
              </span>
               Outdoor
        
            </a>


            <a href={"/services?category=indoor"} className={"inline-flex items-center gap-1.5 font-label text-label-sm font-semibold text-on-adpinz-yellow hover:underline whitespace-nowrap shrink-0"}>


              <span className={"material-symbols-outlined text-[16px]"}>
                storefront
              </span>
               Indoor
        
            </a>


            <a href={"/services?category=digital"} className={"inline-flex items-center gap-1.5 font-label text-label-sm font-semibold text-on-adpinz-yellow hover:underline whitespace-nowrap shrink-0"}>


              <span className={"material-symbols-outlined text-[16px]"}>
                tv
              </span>
               Digital
        
            </a>


            <a href={"/services?category=indoor&service=Mall+Advertising"} className={"inline-flex items-center gap-1.5 font-label text-label-sm font-semibold text-on-adpinz-yellow hover:underline whitespace-nowrap shrink-0"}>


              <span className={"material-symbols-outlined text-[16px]"}>
                shopping_bag
              </span>
               Mall Media
        
            </a>


            <a href={"/services?category=outdoor&service=Transit+Media"} className={"inline-flex items-center gap-1.5 font-label text-label-sm font-semibold text-on-adpinz-yellow hover:underline whitespace-nowrap shrink-0"}>


              <span className={"material-symbols-outlined text-[16px]"}>
                directions_bus
              </span>
               Transit
        
            </a>


            <a href={"/services?category=indoor&service=Cinema+Advertising"} className={"inline-flex items-center gap-1.5 font-label text-label-sm font-semibold text-on-adpinz-yellow hover:underline whitespace-nowrap shrink-0"}>


              <span className={"material-symbols-outlined text-[16px]"}>
                movie
              </span>
               Cinema
        
            </a>


            <a href={"/services?category=indoor&service=Airport+Advertising"} className={"inline-flex items-center gap-1.5 font-label text-label-sm font-semibold text-on-adpinz-yellow hover:underline whitespace-nowrap shrink-0"}>


              <span className={"material-symbols-outlined text-[16px]"}>
                flight
              </span>
               Airport
        
            </a>


            <a href={"/services?category=outdoor&service=Hoardings+%26+Billboards"} className={"inline-flex items-center gap-1.5 font-label text-label-sm font-semibold text-on-adpinz-yellow hover:underline whitespace-nowrap shrink-0"}>


              <span className={"material-symbols-outlined text-[16px]"}>
                view_carousel
              </span>
               Hoardings
        
            </a>


          </div>


        </nav>


      </header>


      <main className={"flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8"}>




        <div className={"space-y-2"}>


          <nav aria-label={"Breadcrumb"} className={"flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


            <a href={"/"} className={"hover:text-on-surface"}>
              Home
            </a>


            <span className={"material-symbols-outlined text-[14px]"}>
              chevron_right
            </span>


            <a href={"/services?category=outdoor"} className={"hover:text-on-surface"}>
              Outdoor
            </a>


            <span className={"material-symbols-outlined text-[14px]"}>
              chevron_right
            </span>


            <span id={"crumb-title"} className={"text-on-surface"}>
              Necklace Road Junction LED Hoarding
            </span>


          </nav>


          <div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-3"}>


            <h1 id={"media-title"} className={"font-display text-headline-lg text-on-surface"} data-design-text-token={"headline-lg"}>
              Necklace Road Junction LED Hoarding
            </h1>


            <div className={"flex items-center gap-2"}>


              <button id={"save-fav-btn"} type={"button"} className={"inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-on-surface transition-colors"}>


                <span className={"material-symbols-outlined text-[16px]"}>
                  bookmark_border
                </span>


                <span>
                  Save Option
                </span>


              </button>


              <a href={"/cart"} className={"inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-adpinz-yellow-soft border border-adpinz-yellow/60 font-label text-label-sm text-on-adpinz-yellow hover:bg-adpinz-yellow transition-colors"}>


                <span className={"material-symbols-outlined text-[16px]"}>
                  shopping_bag
                </span>


                <span>
                  Go to Bag
                </span>


              </a>


            </div>


          </div>


        </div>




        <section className={"bg-surface border border-border rounded-xl overflow-hidden shadow-sm"}>


          <div className={"bg-sidebar-bg text-sidebar-text grid grid-cols-1 lg:grid-cols-12 gap-0 border-b border-sidebar-border"}>




            <div className={"lg:col-span-4 relative min-h-[220px] bg-sidebar-surface"}>


              <img id={"media-hero-img"} src={"/images/service_led_dooh.jpg"} alt={"Necklace Road Junction LED Hoarding"} className={"w-full h-full object-cover"} data-stitch-original-src={"6f62baf74fdd3734===../../images/service_led_dooh.jpg"} />


              <div className={"absolute bottom-3 left-3 flex items-center gap-2"}>


                <span className={"px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                  Available Now
                </span>


                <span className={"px-2.5 py-1 rounded-full bg-adpinz-yellow text-on-adpinz-yellow font-label text-caption"}>
                  Verified Partner
                </span>


              </div>


            </div>




            <div className={"lg:col-span-8 p-6 sm:p-7 flex flex-col justify-between gap-5"}>


              <div className={"grid grid-cols-1 sm:grid-cols-3 gap-4"}>


                <div className={"flex items-center gap-3 p-3.5 rounded-lg bg-sidebar-surface border border-sidebar-border"}>


                  <span className={"w-10 h-10 rounded-lg bg-adpinz-yellow text-on-adpinz-yellow flex items-center justify-center shrink-0"}>


                    <span className={"material-symbols-outlined text-[20px]"}>
                      visibility
                    </span>


                  </span>


                  <div>


                    <p id={"stat-reach"} className={"font-headline text-headline-md text-surface tabular-nums"}>
                      1.8M
                    </p>


                    <p className={"font-caption text-caption text-sidebar-muted"}>
                      Monthly Impressions
                    </p>


                  </div>


                </div>


                <div className={"flex items-center gap-3 p-3.5 rounded-lg bg-sidebar-surface border border-sidebar-border"}>


                  <span className={"w-10 h-10 rounded-lg bg-adpinz-yellow/20 text-adpinz-yellow flex items-center justify-center shrink-0"}>


                    <span className={"material-symbols-outlined text-[20px]"}>
                      aspect_ratio
                    </span>


                  </span>


                  <div>


                    <p id={"stat-size"} className={"font-headline text-headline-md text-surface tabular-nums"}>
                      40 × 20 ft
                    </p>


                    <p className={"font-caption text-caption text-sidebar-muted"}>
                      Display Format & Size
                    </p>


                  </div>


                </div>


                <div className={"flex items-center gap-3 p-3.5 rounded-lg bg-sidebar-surface border border-sidebar-border"}>


                  <span className={"w-10 h-10 rounded-lg bg-adpinz-yellow/20 text-adpinz-yellow flex items-center justify-center shrink-0"}>


                    <span className={"material-symbols-outlined text-[20px]"}>
                      location_on
                    </span>


                  </span>


                  <div>


                    <p id={"stat-city"} className={"font-headline text-headline-md text-surface"}>
                      Hyderabad
                    </p>


                    <p className={"font-caption text-caption text-sidebar-muted"}>
                      Prime Arterial Junction
                    </p>


                  </div>


                </div>


              </div>


              <div className={"space-y-1.5"}>


                <h2 className={"font-title text-title-md text-adpinz-yellow"}>
                  About This Media Space
                </h2>


                <p id={"media-about"} className={"font-body text-body-sm text-sidebar-text/90 text-pretty"}>
                  
              High-visibility corner Digital LED & Backlit hoarding at Necklace Road Junction facing evening commuter traffic and lakeside retail visitors. Supports dynamic day-parting, high-brightness 10mm LED playback, and verified GPS proof-of-play photos.
            
                </p>


              </div>


            </div>


          </div>


          <div className={"px-6 py-4 bg-surface"}>


            <div className={"grid grid-cols-2 sm:grid-cols-4 gap-4"}>


              <div>


                <p className={"font-caption text-caption uppercase tracking-wider text-on-surface-muted"}>
                  Pricing Model
                </p>


                <p className={"font-label text-label-md text-on-surface mt-0.5"}>
                  Monthly / Per Spot
                </p>


              </div>


              <div>


                <p className={"font-caption text-caption uppercase tracking-wider text-on-surface-muted"}>
                  Media Type
                </p>


                <p className={"font-label text-label-md text-on-surface mt-0.5"}>
                  Outdoor Digital LED
                </p>


              </div>


              <div>


                <p className={"font-caption text-caption uppercase tracking-wider text-on-surface-muted"}>
                  Category
                </p>


                <p className={"font-label text-label-md text-on-surface mt-0.5"}>
                  Hoardings & Billboards
                </p>


              </div>


              <div>


                <p className={"font-caption text-caption uppercase tracking-wider text-on-surface-muted"}>
                  Service Provider
                </p>


                <p className={"font-label text-label-md text-on-surface mt-0.5"}>
                  Apex Outdoor Media
                </p>


              </div>


            </div>


          </div>


        </section>




        <div id={"bag-toast"} hidden className={"p-4 rounded-xl bg-success-bg border border-success/20 text-on-success-bg flex flex-col sm:flex-row sm:items-center justify-between gap-3"}>


          <div className={"flex items-center gap-2.5"}>


            <span className={"material-symbols-outlined text-[20px]"} style={{"fontVariationSettings":"'FILL' 1"}}>
              check_circle
            </span>


            <p id={"bag-toast-text"} className={"font-label text-label-md"}>
              Added to your Campaign Bag!
            </p>


          </div>


          <a href={"/cart"} className={"inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow shrink-0"}>


            <span>
              View Campaign Cart
            </span>


            <span className={"material-symbols-outlined text-[16px]"}>
              arrow_forward
            </span>


          </a>


        </div>




        <section className={"space-y-4"}>


          <div className={"flex items-center justify-between"}>


            <div>


              <h2 className={"font-headline text-headline-md text-on-surface"}>
                Top Choice Ad Options
              </h2>


              <p className={"font-body text-body-sm text-on-surface-muted"}>
                Compare formats and add your preferred option directly to your Campaign Bag.
              </p>


            </div>


          </div>


          <div className={"grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch"}>




            <article className={"bg-surface border border-border rounded-xl overflow-hidden shadow-sm flex flex-col justify-between h-full"}>


              <div>


                <div className={"relative h-44 bg-surface-subtle"}>


                  <img src={"/images/service_led_dooh.jpg"} alt={"Digital LED Loop 10-Sec Slot"} className={"w-full h-full object-cover"} data-stitch-original-src={"6f62baf74fdd3734===../../images/service_led_dooh.jpg"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow text-on-adpinz-yellow font-label text-caption"}>
                    POPULAR
                  </span>


                </div>


                <div className={"p-5 space-y-2"}>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    Digital LED Loop (10s Spot)
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    10-second animated or static creative played 360+ times daily in a 6-brand rotation loop.
                  </p>


                  <div className={"pt-2 flex flex-wrap gap-1.5"}>


                    <span className={"px-2 py-0.5 rounded bg-surface-subtle border border-border font-caption text-caption text-on-surface-muted"}>
                      360+ Plays/Day
                    </span>


                    <span className={"px-2 py-0.5 rounded bg-surface-subtle border border-border font-caption text-caption text-on-surface-muted"}>
                      GPS Proof
                    </span>


                  </div>


                </div>


              </div>


              <div className={"px-5 pb-5 pt-4 border-t border-border-subtle flex items-center justify-between gap-3"}>


                <div>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    Base Rate
                  </p>


                  <p className={"font-headline text-headline-md text-on-surface tabular-nums"}>
                    ₹1,50,000 
                    <span className={"font-body text-caption text-on-surface-muted"}>
                      / mo
                    </span>
                  </p>


                </div>


                <button type={"button"} data-add-option={"Digital LED Loop (10s Spot)"} data-add-price={"150000"} data-add-unit={"Month"} className={"add-to-bag-btn inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow transition-colors"}>


                  <span className={"material-symbols-outlined text-[18px]"}>
                    add_shopping_cart
                  </span>
                  
              Add to Bag
            
                </button>


              </div>


            </article>




            <article className={"bg-surface border border-border rounded-xl overflow-hidden shadow-sm flex flex-col justify-between h-full"}>


              <div>


                <div className={"relative h-44 bg-surface-subtle"}>


                  <img src={"/images/service_unipole_highway.jpg"} alt={"Exclusive Roadblock Takeover"} className={"w-full h-full object-cover"} data-stitch-original-src={"6457d66b56ac4284===../../images/service_unipole_highway.jpg"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-purple-bg text-on-purple-bg font-label text-caption"}>
                    PREMIUM
                  </span>


                </div>


                <div className={"p-5 space-y-2"}>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    Exclusive Roadblock Takeover
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    100% share of voice across all LED & backlit panels with zero competitor rotation.
                  </p>


                  <div className={"pt-2 flex flex-wrap gap-1.5"}>


                    <span className={"px-2 py-0.5 rounded bg-surface-subtle border border-border font-caption text-caption text-on-surface-muted"}>
                      100% Share of Voice
                    </span>


                    <span className={"px-2 py-0.5 rounded bg-surface-subtle border border-border font-caption text-caption text-on-surface-muted"}>
                      Priority Support
                    </span>


                  </div>


                </div>


              </div>


              <div className={"px-5 pb-5 pt-4 border-t border-border-subtle flex items-center justify-between gap-3"}>


                <div>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    Base Rate
                  </p>


                  <p className={"font-headline text-headline-md text-on-surface tabular-nums"}>
                    ₹3,40,000 
                    <span className={"font-body text-caption text-on-surface-muted"}>
                      / mo
                    </span>
                  </p>


                </div>


                <button type={"button"} data-add-option={"Exclusive Roadblock Takeover"} data-add-price={"340000"} data-add-unit={"Month"} className={"add-to-bag-btn inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow transition-colors"}>


                  <span className={"material-symbols-outlined text-[18px]"}>
                    add_shopping_cart
                  </span>
                  
              Add to Bag
            
                </button>


              </div>


            </article>




            <article className={"bg-surface border border-border rounded-xl overflow-hidden shadow-sm flex flex-col justify-between h-full"}>


              <div>


                <div className={"relative h-44 bg-surface-subtle"}>


                  <img src={"/images/service_wall_branding.jpg"} alt={"Evening Prime-Time Slot"} className={"w-full h-full object-cover"} data-stitch-original-src={"fd1160375995f302===../../images/service_wall_branding.jpg"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-info-bg text-on-info-bg font-label text-caption"}>
                    HIGH ROI
                  </span>


                </div>


                <div className={"p-5 space-y-2"}>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    Evening Prime-Time (5 PM – 11 PM)
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Concentrated playback during peak evening commute and lakeside leisure hours.
                  </p>


                  <div className={"pt-2 flex flex-wrap gap-1.5"}>


                    <span className={"px-2 py-0.5 rounded bg-surface-subtle border border-border font-caption text-caption text-on-surface-muted"}>
                      Peak Traffic
                    </span>


                    <span className={"px-2 py-0.5 rounded bg-surface-subtle border border-border font-caption text-caption text-on-surface-muted"}>
                      Day-Parted
                    </span>


                  </div>


                </div>


              </div>


              <div className={"px-5 pb-5 pt-4 border-t border-border-subtle flex items-center justify-between gap-3"}>


                <div>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    Base Rate
                  </p>


                  <p className={"font-headline text-headline-md text-on-surface tabular-nums"}>
                    ₹95,000 
                    <span className={"font-body text-caption text-on-surface-muted"}>
                      / mo
                    </span>
                  </p>


                </div>


                <button type={"button"} data-add-option={"Evening Prime-Time Slot"} data-add-price={"95000"} data-add-unit={"Month"} className={"add-to-bag-btn inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow transition-colors"}>


                  <span className={"material-symbols-outlined text-[18px]"}>
                    add_shopping_cart
                  </span>
                  
              Add to Bag
            
                </button>


              </div>


            </article>


          </div>


        </section>




        <section className={"bg-sidebar-bg text-sidebar-text rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-sidebar-border"}>


          <div className={"space-y-2 max-w-xl"}>


            <span className={"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-adpinz-yellow/15 text-adpinz-yellow font-label text-caption"}>
              Dedicated Media Desk
            </span>


            <h2 className={"font-headline text-headline-lg text-surface"}>
              Confused? We can help
            </h2>


            <p className={"font-body text-body-sm text-sidebar-muted"}>
              Work with Adpinz media planners to shortlist high-converting spots, negotiate bulk rates, and launch your campaign.
            </p>


            <div className={"pt-2"}>


              <a href={"/provider/enquiries-quotations"} className={"inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow transition-colors"}>


                <span className={"material-symbols-outlined text-[18px]"}>
                  support_agent
                </span>
                
            Request Media Plan
          
              </a>


            </div>


          </div>


          <div className={"w-full md:w-52 shrink-0 rounded-xl overflow-hidden bg-surface p-2 shadow-sm"}>


            <img src={"/images/banner_media_planner.jpg"} alt={"Adpinz media planner specialist"} className={"w-full h-36 object-cover rounded-lg"} data-stitch-original-src={"2d060f67dfeb25f1===../../images/banner_media_planner.jpg"} />


          </div>


        </section>




        <section className={"bg-surface border border-border rounded-xl p-6 space-y-6 shadow-sm"}>


          <div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-border-subtle"}>


            <div>


              <h2 className={"font-headline text-headline-md text-on-surface"}>
                Audience Demographics & Traffic Analytics
              </h2>


              <p className={"font-body text-body-sm text-on-surface-muted"}>
                Verified commuter and footfall profile for Necklace Road Junction, Hyderabad.
              </p>


            </div>


            <span className={"px-3 py-1 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm"}>
              Q4 Verified Audit
            </span>


          </div>


          <div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"}>




            <div className={"p-4 rounded-lg bg-surface-subtle border border-border-subtle space-y-3"}>


              <h3 className={"font-title text-title-md text-on-surface"}>
                Age Distribution
              </h3>


              <div className={"space-y-2.5 font-body text-body-sm"}>


                <div>


                  <div className={"flex justify-between mb-1"}>
                    <span>
                      18 – 24 yrs
                    </span>
                    <span className={"tabular-nums font-medium"}>
                      28%
                    </span>
                  </div>


                  <div className={"h-2 rounded-full bg-border overflow-hidden"}>
                    <div className={"h-full bg-info rounded-full w-[28%]"} />
                  </div>


                </div>


                <div>


                  <div className={"flex justify-between mb-1"}>
                    <span>
                      25 – 34 yrs
                    </span>
                    <span className={"tabular-nums font-medium"}>
                      41%
                    </span>
                  </div>


                  <div className={"h-2 rounded-full bg-border overflow-hidden"}>
                    <div className={"h-full bg-info rounded-full w-[41%]"} />
                  </div>


                </div>


                <div>


                  <div className={"flex justify-between mb-1"}>
                    <span>
                      35 – 44 yrs
                    </span>
                    <span className={"tabular-nums font-medium"}>
                      21%
                    </span>
                  </div>


                  <div className={"h-2 rounded-full bg-border overflow-hidden"}>
                    <div className={"h-full bg-info rounded-full w-[21%]"} />
                  </div>


                </div>


                <div>


                  <div className={"flex justify-between mb-1"}>
                    <span>
                      45+ yrs
                    </span>
                    <span className={"tabular-nums font-medium"}>
                      10%
                    </span>
                  </div>


                  <div className={"h-2 rounded-full bg-border overflow-hidden"}>
                    <div className={"h-full bg-info rounded-full w-[10%]"} />
                  </div>


                </div>


              </div>


            </div>




            <div className={"p-4 rounded-lg bg-surface-subtle border border-border-subtle space-y-3"}>


              <h3 className={"font-title text-title-md text-on-surface"}>
                Commuter Profile
              </h3>


              <div className={"space-y-2.5 font-body text-body-sm"}>


                <div>


                  <div className={"flex justify-between mb-1"}>
                    <span>
                      Private Cars & SUVs
                    </span>
                    <span className={"tabular-nums font-medium"}>
                      54%
                    </span>
                  </div>


                  <div className={"h-2 rounded-full bg-border overflow-hidden"}>
                    <div className={"h-full bg-success rounded-full w-[54%]"} />
                  </div>


                </div>


                <div>


                  <div className={"flex justify-between mb-1"}>
                    <span>
                      Two-Wheelers
                    </span>
                    <span className={"tabular-nums font-medium"}>
                      32%
                    </span>
                  </div>


                  <div className={"h-2 rounded-full bg-border overflow-hidden"}>
                    <div className={"h-full bg-success rounded-full w-[32%]"} />
                  </div>


                </div>


                <div>


                  <div className={"flex justify-between mb-1"}>
                    <span>
                      Cabs & Transit
                    </span>
                    <span className={"tabular-nums font-medium"}>
                      14%
                    </span>
                  </div>


                  <div className={"h-2 rounded-full bg-border overflow-hidden"}>
                    <div className={"h-full bg-success rounded-full w-[14%]"} />
                  </div>


                </div>


              </div>


            </div>




            <div className={"p-4 rounded-lg bg-surface-subtle border border-border-subtle space-y-3"}>


              <h3 className={"font-title text-title-md text-on-surface"}>
                Socio-Economic Tier
              </h3>


              <div className={"space-y-2.5 font-body text-body-sm"}>


                <div>


                  <div className={"flex justify-between mb-1"}>
                    <span>
                      High Income (NCCS A)
                    </span>
                    <span className={"tabular-nums font-medium"}>
                      48%
                    </span>
                  </div>


                  <div className={"h-2 rounded-full bg-border overflow-hidden"}>
                    <div className={"h-full bg-adpinz-yellow rounded-full w-[48%]"} />
                  </div>


                </div>


                <div>


                  <div className={"flex justify-between mb-1"}>
                    <span>
                      Upper Middle (NCCS B)
                    </span>
                    <span className={"tabular-nums font-medium"}>
                      39%
                    </span>
                  </div>


                  <div className={"h-2 rounded-full bg-border overflow-hidden"}>
                    <div className={"h-full bg-adpinz-yellow rounded-full w-[39%]"} />
                  </div>


                </div>


                <div>


                  <div className={"flex justify-between mb-1"}>
                    <span>
                      Mass Market
                    </span>
                    <span className={"tabular-nums font-medium"}>
                      13%
                    </span>
                  </div>


                  <div className={"h-2 rounded-full bg-border overflow-hidden"}>
                    <div className={"h-full bg-adpinz-yellow rounded-full w-[13%]"} />
                  </div>


                </div>


              </div>


            </div>


          </div>


        </section>




        <section className={"bg-surface border border-border rounded-xl overflow-hidden shadow-sm"}>


          <div className={"px-6 py-4 border-b border-border flex items-center justify-between"}>


            <h2 className={"font-headline text-headline-md text-on-surface"}>
              Advertising Cost & Rate Card
            </h2>


            <span className={"font-caption text-caption text-on-surface-muted"}>
              Excl. 18% GST
            </span>


          </div>


          <div className={"overflow-x-auto"}>


            <table className={"w-full text-left border-collapse"}>


              <thead>


                <tr className={"bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-muted"}>


                  <th className={"px-6 py-3.5"}>
                    Advertising Option
                  </th>


                  <th className={"px-6 py-3.5"}>
                    Adpinz Offer Rate
                  </th>


                  <th className={"px-6 py-3.5"}>
                    Min. Duration
                  </th>


                  <th className={"px-6 py-3.5 text-right"}>
                    Action
                  </th>


                </tr>


              </thead>


              <tbody className={"divide-y divide-border-subtle font-body text-body-sm"}>


                <tr className={"hover:bg-surface-subtle/60"}>


                  <td className={"px-6 py-4 font-medium text-on-surface"}>
                    Digital LED Loop (10s Spot)
                  </td>


                  <td className={"px-6 py-4 tabular-nums"}>
                    ₹1,50,000 / Month
                  </td>


                  <td className={"px-6 py-4"}>
                    1 Month
                  </td>


                  <td className={"px-6 py-4 text-right"}>


                    <button type={"button"} data-add-option={"Digital LED Loop (10s Spot)"} data-add-price={"150000"} data-add-unit={"Month"} className={"add-to-bag-btn font-label text-label-sm text-info hover:underline"}>
                      Add to Bag
                    </button>


                  </td>


                </tr>


                <tr className={"hover:bg-surface-subtle/60"}>


                  <td className={"px-6 py-4 font-medium text-on-surface"}>
                    Exclusive Roadblock Takeover
                  </td>


                  <td className={"px-6 py-4 tabular-nums"}>
                    ₹3,40,000 / Month
                  </td>


                  <td className={"px-6 py-4"}>
                    1 Month
                  </td>


                  <td className={"px-6 py-4 text-right"}>


                    <button type={"button"} data-add-option={"Exclusive Roadblock Takeover"} data-add-price={"340000"} data-add-unit={"Month"} className={"add-to-bag-btn font-label text-label-sm text-info hover:underline"}>
                      Add to Bag
                    </button>


                  </td>


                </tr>


                <tr className={"hover:bg-surface-subtle/60"}>


                  <td className={"px-6 py-4 font-medium text-on-surface"}>
                    Evening Prime-Time Slot
                  </td>


                  <td className={"px-6 py-4 tabular-nums"}>
                    ₹95,000 / Month
                  </td>


                  <td className={"px-6 py-4"}>
                    1 Month
                  </td>


                  <td className={"px-6 py-4 text-right"}>


                    <button type={"button"} data-add-option={"Evening Prime-Time Slot"} data-add-price={"95000"} data-add-unit={"Month"} className={"add-to-bag-btn font-label text-label-sm text-info hover:underline"}>
                      Add to Bag
                    </button>


                  </td>


                </tr>


              </tbody>


            </table>


          </div>


        </section>




        <section className={"space-y-4"}>


          <h2 className={"font-headline text-headline-md text-on-surface"}>
            Related Media Opportunities
          </h2>


          <div className={"grid grid-cols-1 sm:grid-cols-3 gap-5"}>


            <a href={"/services/hitech-led"} className={"bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow transition-colors group"}>


              <div className={"h-36 overflow-hidden bg-surface-subtle"}>


                <img src={"/images/hoarding_hitech_city.jpg"} alt={"HITEC City Cyber Towers Billboard"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"7686a11bdaaeb9c1===../../images/hoarding_hitech_city.jpg"} />


              </div>


              <div className={"p-4"}>


                <p className={"font-caption text-caption text-on-surface-muted"}>
                  Outdoor · Hyderabad
                </p>


                <h3 className={"font-title text-title-md text-on-surface mt-0.5"}>
                  HITEC City Cyber Towers LED
                </h3>


                <p className={"font-label text-label-sm text-on-surface mt-1.5 tabular-nums"}>
                  From ₹1,85,000 / mo
                </p>


              </div>


            </a>


            <a href={"/services/inorbit-mall"} className={"bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow transition-colors group"}>


              <div className={"h-36 overflow-hidden bg-surface-subtle"}>


                <img src={"/images/category_indoor_mall.jpg"} alt={"Inorbit Mall Atrium Screen"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"ffa52f108fccbaf5===../../images/category_indoor_mall.jpg"} />


              </div>


              <div className={"p-4"}>


                <p className={"font-caption text-caption text-on-surface-muted"}>
                  Indoor · Hyderabad
                </p>


                <h3 className={"font-title text-title-md text-on-surface mt-0.5"}>
                  Inorbit Mall Atrium Digital Screen
                </h3>


                <p className={"font-label text-label-sm text-on-surface mt-1.5 tabular-nums"}>
                  From ₹1,10,000 / mo
                </p>


              </div>


            </a>


            <a href={"/services/igi-t3"} className={"bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow transition-colors group"}>


              <div className={"h-36 overflow-hidden bg-surface-subtle"}>


                <img src={"/images/hoarding_shamshabad.jpg"} alt={"Shamshabad Airport Digital Totem"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"c4d368641ffef1eb===../../images/hoarding_shamshabad.jpg"} />


              </div>


              <div className={"p-4"}>


                <p className={"font-caption text-caption text-on-surface-muted"}>
                  Indoor · Hyderabad
                </p>


                <h3 className={"font-title text-title-md text-on-surface mt-0.5"}>
                  Shamshabad Airport Digital Totem
                </h3>


                <p className={"font-label text-label-sm text-on-surface mt-1.5 tabular-nums"}>
                  From ₹1,35,000 / mo
                </p>


              </div>


            </a>


          </div>


        </section>


      </main>


      <footer className={"bg-sidebar-bg text-sidebar-text border-t border-sidebar-border mt-12"}>


        <div className={"max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 space-y-10"}>




          <div className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-sidebar-border"}>


            <div className={"lg:col-span-4 space-y-3"}>


              <div className={"flex items-center gap-2"}>


                <span className={"w-8 h-8 rounded bg-adpinz-yellow flex items-center justify-center text-on-adpinz-yellow"}>


                  <span className={"material-symbols-outlined text-[20px]"}>
                    campaign
                  </span>


                </span>


                <span id={"cms-ftr-wordmark"} className={"font-display text-headline-md text-surface"}>
                  adpinz
                  <sup className={"text-caption text-adpinz-yellow ml-0.5"}>
                    ®
                  </sup>
                </span>


              </div>


              <p id={"cms-ftr-bio"} className={"font-body text-body-sm text-sidebar-muted text-balance"}>
                
            Enterprise advertising marketplace for Indoor, Outdoor, and Digital media.
          
              </p>


              <div className={"space-y-1.5 pt-1 font-body text-body-sm text-sidebar-text"}>


                <p className={"flex items-center gap-2"}>
                  <span className={"material-symbols-outlined text-[16px] text-adpinz-yellow"}>
                    call
                  </span>
 
                  <span id={"cms-ftr-phone"}>
                    +91 800-555-0192
                  </span>
                </p>


                <p className={"flex items-center gap-2"}>
                  <span className={"material-symbols-outlined text-[16px] text-adpinz-yellow"}>
                    mail
                  </span>
 
                  <span id={"cms-ftr-email"}>
                    hello@adpinz.com
                  </span>
                </p>


                <p className={"flex items-start gap-2 text-sidebar-muted"}>
                  <span className={"material-symbols-outlined text-[16px] text-adpinz-yellow mt-0.5"}>
                    location_on
                  </span>
 
                  <span id={"cms-ftr-address"}>
                    Level 8, Trendz Orbit, Hitech City Main Road, Hyderabad, Telangana 500081
                  </span>
                </p>


              </div>


              <div id={"cms-ftr-socials"} className={"flex flex-wrap items-center gap-2 pt-2"}>


                <a href={"https://linkedin.com/company/adpinz"} target={"_blank"} rel={"noopener"} className={"px-2.5 py-1 rounded bg-sidebar-surface border border-sidebar-border font-caption text-caption text-sidebar-text hover:border-adpinz-yellow transition-colors"}>
                  LinkedIn
                </a>


                <a href={"https://instagram.com/adpinz.india"} target={"_blank"} rel={"noopener"} className={"px-2.5 py-1 rounded bg-sidebar-surface border border-sidebar-border font-caption text-caption text-sidebar-text hover:border-adpinz-yellow transition-colors"}>
                  Instagram
                </a>


                <a href={"https://x.com/adpinz"} target={"_blank"} rel={"noopener"} className={"px-2.5 py-1 rounded bg-sidebar-surface border border-sidebar-border font-caption text-caption text-sidebar-text hover:border-adpinz-yellow transition-colors"}>
                  X
                </a>


                <a href={"https://youtube.com/@adpinz"} target={"_blank"} rel={"noopener"} className={"px-2.5 py-1 rounded bg-sidebar-surface border border-sidebar-border font-caption text-caption text-sidebar-text hover:border-adpinz-yellow transition-colors"}>
                  YouTube
                </a>


              </div>


            </div>


            <div className={"lg:col-span-2"}>


              <h3 className={"font-title text-title-md text-surface mb-4"}>
                Platform
              </h3>


              <ul className={"space-y-2.5 font-body text-body-sm text-sidebar-muted"}>


                <li>
                  <a href={"/"} className={"hover:text-surface transition-colors"}>
                    Home
                  </a>
                </li>


                <li>
                  <a href={"/services"} className={"hover:text-surface transition-colors"}>
                    Explore All Media
                  </a>
                </li>


                <li>
                  <a href={"/campaigns"} className={"hover:text-surface transition-colors"}>
                    My Campaigns
                  </a>
                </li>


                <li>
                  <a href={"/cart"} className={"hover:text-surface transition-colors"}>
                    Campaign Cart
                  </a>
                </li>


                <li>
                  <a href={"/provider/dashboard"} className={"hover:text-surface transition-colors"}>
                    Service Provider Portal
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings/new"} className={"hover:text-surface transition-colors"}>
                    List Your Media Space
                  </a>
                </li>


              </ul>


            </div>


            <div className={"lg:col-span-3"}>


              <h3 className={"font-title text-title-md text-surface mb-4"}>
                Popular Genres
              </h3>


              <ul id={"cms-ftr-genres"} className={"grid grid-cols-2 gap-x-4 gap-y-2 font-body text-body-sm text-sidebar-muted"}>


                <li>
                  <a href={"/services?genre=Outdoor"} className={"hover:text-surface transition-colors"}>
                    Outdoor
                  </a>
                </li>


                <li>
                  <a href={"/services?genre=Indoor"} className={"hover:text-surface transition-colors"}>
                    Indoor
                  </a>
                </li>


                <li>
                  <a href={"/services?genre=Digital"} className={"hover:text-surface transition-colors"}>
                    Digital
                  </a>
                </li>


                <li>
                  <a href={"/services?genre=Airline%2FAirport"} className={"hover:text-surface transition-colors"}>
                    Airline/Airport
                  </a>
                </li>


                <li>
                  <a href={"/services?genre=Cinema"} className={"hover:text-surface transition-colors"}>
                    Cinema
                  </a>
                </li>


                <li>
                  <a href={"/services?genre=Influencer"} className={"hover:text-surface transition-colors"}>
                    Influencer
                  </a>
                </li>


                <li>
                  <a href={"/services?genre=CTV"} className={"hover:text-surface transition-colors"}>
                    CTV
                  </a>
                </li>


                <li>
                  <a href={"/services?genre=Radio"} className={"hover:text-surface transition-colors"}>
                    Radio
                  </a>
                </li>


              </ul>


            </div>


            <div className={"lg:col-span-3 space-y-3"}>


              <h3 id={"cms-ftr-nl-title"} className={"font-title text-title-md text-surface"}>
                Media Alerts Newsletter
              </h3>


              <p id={"cms-ftr-nl-sub"} className={"font-body text-body-sm text-sidebar-muted"}>
                Get weekly rate drops, seasonal inventory alerts, and city benchmarks.
              </p>


              <form className={"space-y-2"}>


                <input id={"cms-ftr-nl-input"} type={"email"} placeholder={"Your Work Email"} className={"w-full h-10 px-3.5 rounded border border-sidebar-border bg-sidebar-surface font-body text-body-sm text-surface placeholder:text-sidebar-muted focus:border-adpinz-yellow focus:ring-0"} />


                <button id={"cms-ftr-nl-btn"} type={"submit"} className={"w-full h-10 px-4 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                  Subscribe
                </button>


              </form>


            </div>


          </div>




          <div className={"space-y-4 pb-8 border-b border-sidebar-border"}>


            <div className={"flex items-center justify-between gap-2"}>


              <h3 className={"font-title text-title-md text-surface"}>
                All Advertising Services by Category
              </h3>


              <a href={"/services"} className={"font-label text-label-sm text-adpinz-yellow hover:underline"}>
                View Full Directory →
              </a>


            </div>


            <div id={"cms-ftr-services-by-category"} className={"grid grid-cols-1 md:grid-cols-3 gap-6"}>


              <div>


                <p className={"font-label text-label-md text-adpinz-yellow mb-2.5"}>
                  Indoor Advertising
                </p>


                <ul className={"grid grid-cols-2 gap-x-4 gap-y-1.5 font-body text-body-sm text-sidebar-muted"}>


                  <li>
                    <a href={"/services?category=indoor&service=Mall+Advertising"} className={"hover:text-surface"}>
                      Mall Advertising
                    </a>
                  </li>


                  <li>
                    <a href={"/services?category=indoor&service=Cinema+Advertising"} className={"hover:text-surface"}>
                      Cinema Advertising
                    </a>
                  </li>


                  <li>
                    <a href={"/services?category=indoor&service=Retail+Branding"} className={"hover:text-surface"}>
                      Retail Branding
                    </a>
                  </li>


                  <li>
                    <a href={"/services?category=indoor&service=Lift+Advertising"} className={"hover:text-surface"}>
                      Lift Advertising
                    </a>
                  </li>


                  <li>
                    <a href={"/services?category=indoor&service=Office+Branding"} className={"hover:text-surface"}>
                      Office Branding
                    </a>
                  </li>


                  <li>
                    <a href={"/services?category=indoor&service=Airport+Advertising"} className={"hover:text-surface"}>
                      Airport Advertising
                    </a>
                  </li>


                </ul>


              </div>


              <div>


                <p className={"font-label text-label-md text-adpinz-yellow mb-2.5"}>
                  Outdoor Advertising
                </p>


                <ul className={"grid grid-cols-2 gap-x-4 gap-y-1.5 font-body text-body-sm text-sidebar-muted"}>


                  <li>
                    <a href={"/services?category=outdoor&service=Hoardings+%26+Billboards"} className={"hover:text-surface"}>
                      Hoardings & Billboards
                    </a>
                  </li>


                  <li>
                    <a href={"/services?category=outdoor&service=Unipoles"} className={"hover:text-surface"}>
                      Unipoles
                    </a>
                  </li>


                  <li>
                    <a href={"/services?category=outdoor&service=Bus+Shelters"} className={"hover:text-surface"}>
                      Bus Shelters
                    </a>
                  </li>


                  <li>
                    <a href={"/services?category=outdoor&service=Transit+Media"} className={"hover:text-surface"}>
                      Transit Media
                    </a>
                  </li>


                  <li>
                    <a href={"/services?category=outdoor&service=LED+Billboards+(DOOH)"} className={"hover:text-surface"}>
                      LED Billboards (DOOH)
                    </a>
                  </li>


                  <li>
                    <a href={"/services?category=outdoor&service=Wall+Branding"} className={"hover:text-surface"}>
                      Wall Branding
                    </a>
                  </li>


                </ul>


              </div>


              <div>


                <p className={"font-label text-label-md text-adpinz-yellow mb-2.5"}>
                  Digital Advertising
                </p>


                <ul className={"grid grid-cols-2 gap-x-4 gap-y-1.5 font-body text-body-sm text-sidebar-muted"}>


                  <li>
                    <a href={"/services?category=digital&service=Social+Media+Ads"} className={"hover:text-surface"}>
                      Social Media Ads
                    </a>
                  </li>


                  <li>
                    <a href={"/services?category=digital&service=Google+Ads"} className={"hover:text-surface"}>
                      Google Ads
                    </a>
                  </li>


                  <li>
                    <a href={"/services?category=digital&service=YouTube+Advertising"} className={"hover:text-surface"}>
                      YouTube Advertising
                    </a>
                  </li>


                  <li>
                    <a href={"/services?category=digital&service=Influencer+Marketing"} className={"hover:text-surface"}>
                      Influencer Marketing
                    </a>
                  </li>


                  <li>
                    <a href={"/services?category=digital&service=OTT+Advertising"} className={"hover:text-surface"}>
                      OTT Advertising
                    </a>
                  </li>


                  <li>
                    <a href={"/services?category=digital&service=Website+Banner+Ads"} className={"hover:text-surface"}>
                      Website Banner Ads
                    </a>
                  </li>


                </ul>


              </div>


            </div>


          </div>




          <div className={"flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-sm text-sidebar-muted"}>


            <p id={"cms-ftr-copy"}>
              © 2026 Adpinz Technologies Pvt. Ltd. All rights reserved.
            </p>


            <div className={"flex items-center gap-6"}>


              <a href={"/#contact"} className={"hover:text-surface transition-colors"}>
                Terms & Conditions
              </a>


              <a href={"/#contact"} className={"hover:text-surface transition-colors"}>
                Privacy Policy
              </a>


              <a href={"/#contact"} className={"hover:text-surface transition-colors"}>
                Contact Us
              </a>


            </div>


          </div>


        </div>


      </footer>


    </div>
  );
}
