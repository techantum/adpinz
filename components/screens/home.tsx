/* eslint-disable */
export function HomeScreen() {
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




          <form action={"/services"} method={"get"} className={"hidden md:flex flex-1 max-w-[460px] relative"}>


            <span className={"material-symbols-outlined text-[18px] text-on-surface-muted absolute left-3.5 top-1/2 -translate-y-1/2"}>
              search
            </span>


            <input id={"cms-hdr-search"} type={"text"} name={"q"} placeholder={"Search \"Necklace Road Hoarding\" or \"Inorbit Mall\""} className={"w-full h-10 pl-10 pr-4 rounded-full border border-border bg-surface-subtle font-body text-body-sm text-on-surface placeholder:text-on-surface-muted focus:bg-surface focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"} />


          </form>




          <div className={"flex items-center gap-3 shrink-0"}>


            <a href={"/provider/hoardings/new"} className={"hidden sm:inline-flex items-center gap-1.5 h-10 px-4 rounded border border-border bg-surface hover:bg-surface-subtle font-button text-button-md text-on-surface transition-colors duration-state-change whitespace-nowrap"}>


              <span className={"material-symbols-outlined text-[18px] text-on-surface-muted"}>
                add_business
              </span>


              <span id={"cms-hdr-inventory"}>
                List Your Inventory
              </span>


            </a>


            <a href={"/campaigns"} className={"hidden md:inline-flex items-center gap-1.5 h-10 px-3 rounded border border-border bg-surface hover:bg-surface-subtle font-label text-label-md text-on-surface transition-colors duration-state-change whitespace-nowrap"}>


              <span className={"material-symbols-outlined text-[18px] text-on-surface-muted"}>
                campaign
              </span>


              <span id={"cms-hdr-campaigns"}>
                My Campaigns
              </span>


            </a>


            <a href={"/cart"} className={"relative inline-flex items-center gap-1.5 h-10 px-3.5 rounded border border-border bg-surface hover:bg-surface-subtle font-label text-label-md text-on-surface transition-colors duration-state-change whitespace-nowrap"}>


              <span className={"material-symbols-outlined text-[19px]"}>
                shopping_bag
              </span>


              <span id={"cms-hdr-bag"} className={"hidden sm:inline"}>
                Your Bag
              </span>


              <span className={"px-1.5 py-0.5 rounded-full bg-adpinz-yellow text-on-adpinz-yellow font-label text-caption tabular-nums"}>
                1
              </span>


            </a>


            <a href={"/login"} className={"inline-flex items-center gap-1.5 h-10 px-4 sm:px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow transition-colors duration-state-change whitespace-nowrap"}>


              <span className={"material-symbols-outlined text-[18px]"}>
                login
              </span>


              <span id={"cms-hdr-login"}>
                Login
              </span>


            </a>


            <button id={"mobile-menu-btn"} type={"button"} aria-label={"Toggle navigation menu"} className={"lg:hidden w-10 h-10 rounded border border-border bg-surface hover:bg-surface-subtle flex items-center justify-center text-on-surface"}>


              <span className={"material-symbols-outlined text-[22px]"}>
                menu
              </span>


            </button>


          </div>


        </div>




        <div id={"mobile-menu"} hidden className={"lg:hidden border-t border-border bg-surface px-4 py-4 space-y-2"}>


          <a href={"#services"} className={"block px-3 py-2 rounded font-label text-label-lg text-on-surface hover:bg-surface-subtle"}>
            Explore our services
          </a>


          <a href={"#indoor-services"} className={"block px-3 py-2 rounded font-label text-label-lg text-on-surface-muted hover:bg-surface-subtle"}>
            Indoor Advertising
          </a>


          <a href={"#outdoor-services"} className={"block px-3 py-2 rounded font-label text-label-lg text-on-surface-muted hover:bg-surface-subtle"}>
            Outdoor Advertising
          </a>


          <a href={"#digital-services"} className={"block px-3 py-2 rounded font-label text-label-lg text-on-surface-muted hover:bg-surface-subtle"}>
            Digital Advertising
          </a>


          <a href={"/campaigns"} className={"block px-3 py-2 rounded font-label text-label-lg text-on-surface hover:bg-surface-subtle"}>
            My Campaigns
          </a>


          <a href={"/cart"} className={"block px-3 py-2 rounded font-label text-label-lg text-on-surface hover:bg-surface-subtle"}>
            Your Bag
          </a>


          <a href={"/provider/hoardings/new"} className={"block px-3 py-2 rounded font-label text-label-lg text-on-surface hover:bg-surface-subtle"}>
            List Your Inventory
          </a>


          <a href={"/login"} className={"block px-3 py-2 rounded font-label text-label-lg text-on-adpinz-yellow bg-adpinz-yellow"}>
            Login
          </a>


        </div>


      </header>


      <main className={"flex-1"}>




        <section className={"max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4"}>


          <div className={"bg-gradient-to-br from-surface via-surface to-adpinz-yellow-soft rounded-xl border border-border shadow-sm overflow-hidden"}>


            <div className={"grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-12"}>




              <div className={"lg:col-span-7 space-y-6"}>


                <div className={"inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-adpinz-yellow-soft border border-adpinz-yellow/60"}>


                  <span className={"w-2 h-2 rounded-full bg-adpinz-yellow"} />


                  <span id={"cms-hero-badge"} className={"font-label text-label-sm text-on-surface"}>
                    Enterprise Advertising Marketplace
                  </span>


                </div>


                <h1 id={"cms-hero-title"} className={"font-display text-display-md text-on-surface"}>
                  
              Find Media Rates Across
              
                  <span className={"relative inline-block text-on-surface"}>
                    
                Indoor, Outdoor
                
                    <span className={"block h-1.5 w-full bg-adpinz-yellow rounded-full mt-0.5"} />


                  </span>
                  
              & Digital
            
                </h1>




                <div className={"grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1"}>


                  <div className={"flex items-start gap-3 p-3 rounded-lg bg-surface/90 border border-border-subtle"}>


                    <span className={"w-9 h-9 rounded-lg bg-adpinz-yellow-soft text-on-adpinz-yellow flex items-center justify-center shrink-0"}>


                      <span className={"material-symbols-outlined text-[18px]"}>
                        search
                      </span>


                    </span>


                    <div>


                      <p className={"font-title text-label-lg text-on-surface"}>
                        Search & Compare
                      </p>


                      <p className={"font-caption text-caption text-on-surface-muted"}>
                        Ad rates across 18 media formats
                      </p>


                    </div>


                  </div>


                  <div className={"flex items-start gap-3 p-3 rounded-lg bg-surface/90 border border-border-subtle"}>


                    <span className={"w-9 h-9 rounded-lg bg-adpinz-yellow-soft text-on-adpinz-yellow flex items-center justify-center shrink-0"}>


                      <span className={"material-symbols-outlined text-[18px]"}>
                        bookmark_added
                      </span>


                    </span>


                    <div>


                      <p className={"font-title text-label-lg text-on-surface"}>
                        Save Favourites
                      </p>


                      <p className={"font-caption text-caption text-on-surface-muted"}>
                        Shortlist verified sites for quick access
                      </p>


                    </div>


                  </div>


                  <div className={"flex items-start gap-3 p-3 rounded-lg bg-surface/90 border border-border-subtle"}>


                    <span className={"w-9 h-9 rounded-lg bg-adpinz-yellow-soft text-on-adpinz-yellow flex items-center justify-center shrink-0"}>


                      <span className={"material-symbols-outlined text-[18px]"}>
                        shopping_bag
                      </span>


                    </span>


                    <div>


                      <p className={"font-title text-label-lg text-on-surface"}>
                        Bag Your Options
                      </p>


                      <p className={"font-caption text-caption text-on-surface-muted"}>
                        Build & save multi-city campaigns
                      </p>


                    </div>


                  </div>


                  <div className={"flex items-start gap-3 p-3 rounded-lg bg-surface/90 border border-border-subtle"}>


                    <span className={"w-9 h-9 rounded-lg bg-adpinz-yellow-soft text-on-adpinz-yellow flex items-center justify-center shrink-0"}>


                      <span className={"material-symbols-outlined text-[18px]"}>
                        verified
                      </span>


                    </span>


                    <div>


                      <p className={"font-title text-label-lg text-on-surface"}>
                        Book & Track Live
                      </p>


                      <p className={"font-caption text-caption text-on-surface-muted"}>
                        GPS site proof & GST invoices
                      </p>


                    </div>


                  </div>


                </div>




                <form action={"/services"} method={"get"} className={"bg-surface border-2 border-adpinz-yellow rounded-xl p-2 shadow-md flex flex-col sm:flex-row gap-2"}>


                  <select name={"city"} aria-label={"Select city"} className={"h-11 px-3.5 rounded-lg border border-border bg-surface-subtle font-body text-body-md text-on-surface sm:w-40"}>


                    <option value={""}>
                      All Cities
                    </option>


                    <option value={"Hyderabad"}>
                      Hyderabad
                    </option>


                    <option value={"Bengaluru"}>
                      Bengaluru
                    </option>


                    <option value={"Mumbai"}>
                      Mumbai
                    </option>


                    <option value={"Delhi NCR"}>
                      Delhi NCR
                    </option>


                    <option value={"Chennai"}>
                      Chennai
                    </option>


                  </select>


                  <select id={"home-category-select"} name={"category"} aria-label={"Select category"} className={"h-11 px-3.5 rounded-lg border border-border bg-surface-subtle font-body text-body-md text-on-surface flex-1"}>


                    <option value={""}>
                      All Media Categories (18 Formats)
                    </option>


                    <option value={"indoor"}>
                      Indoor Advertising (6 Formats)
                    </option>


                    <option value={"outdoor"}>
                      Outdoor Advertising (6 Formats)
                    </option>


                    <option value={"digital"}>
                      Digital Advertising (6 Formats)
                    </option>


                  </select>


                  <button type={"submit"} className={"inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow shadow-sm transition-colors shrink-0"}>


                    <span id={"cms-hero-cta"}>
                      Find Media
                    </span>


                    <span className={"material-symbols-outlined text-[18px]"}>
                      search
                    </span>


                  </button>


                </form>


              </div>




              <div className={"lg:col-span-5"}>


                <div className={"grid grid-cols-2 gap-3 relative"}>


                  <div className={"relative rounded-xl overflow-hidden border border-border bg-surface shadow-sm h-[320px] sm:h-[380px]"}>


                    <img src={"/images/service_led_dooh.jpg"} alt={"3D Digital LED Billboard in city square"} className={"w-full h-full object-cover"} data-stitch-original-src={"6f62baf74fdd3734===../../images/service_led_dooh.jpg"} />


                    <div className={"pointer-events-none absolute inset-0 bg-gradient-to-t from-sidebar-bg/70 via-transparent to-transparent"} />


                    <div className={"absolute bottom-3 left-3 right-3"}>


                      <span className={"px-2 py-0.5 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-caption"}>
                        DOOH · 3D LED
                      </span>


                      <p className={"font-title text-label-md text-surface mt-1"}>
                        Prime City Corners
                      </p>


                    </div>


                  </div>


                  <div className={"flex flex-col gap-3 h-[320px] sm:h-[380px]"}>


                    <div className={"relative rounded-xl overflow-hidden border border-border bg-surface shadow-sm flex-1"}>


                      <img src={"/images/service_airport_ads.jpg"} alt={"International Airport Digital Concourse"} className={"w-full h-full object-cover"} data-stitch-original-src={"5363e6dbdf1441e3===../../images/service_airport_ads.jpg"} />


                      <div className={"pointer-events-none absolute inset-0 bg-gradient-to-t from-sidebar-bg/70 via-transparent to-transparent"} />


                      <p className={"absolute bottom-2.5 left-3 font-label text-label-sm text-surface"}>
                        Airport Terminals
                      </p>


                    </div>


                    <div className={"bg-adpinz-yellow text-on-adpinz-yellow rounded-xl p-3.5 flex items-center gap-3 shadow-md border border-adpinz-yellow-hover"}>


                      <div className={"w-9 h-9 rounded-full bg-surface flex items-center justify-center shrink-0 text-on-surface"}>


                        <span className={"material-symbols-outlined text-[18px]"}>
                          call
                        </span>


                      </div>


                      <div className={"min-w-0"}>


                        <p className={"font-label text-caption text-on-adpinz-yellow"}>
                          Campaign Desk
                        </p>


                        <p className={"font-title text-title-md text-on-adpinz-yellow tabular-nums truncate"}>
                          +91 800-555-0192
                        </p>


                      </div>


                    </div>


                  </div>


                </div>


              </div>


            </div>


          </div>


        </section>




        <section className={"max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6"}>


          <div className={"flex items-center justify-between mb-4"}>


            <div>


              <h2 className={"font-headline text-headline-md text-on-surface"}>
                Browse Media by Category & Genre
              </h2>


              <p className={"font-caption text-caption text-on-surface-muted mt-0.5"}>
                All media genres & categories synced from Super Admin
              </p>


            </div>


            <a href={"/services"} className={"inline-flex items-center gap-1 font-label text-label-md text-on-surface hover:underline"}>
              
          View all genres 
              <span className={"material-symbols-outlined text-[16px]"}>
                arrow_forward
              </span>


            </a>


          </div>


          <div id={"home-genre-grid"} className={"grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3"}>


            <a href={"/services?category=indoor&service=Airport+Advertising"} className={"bg-surface border border-border rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-adpinz-yellow hover:bg-adpinz-yellow-soft/40 hover:shadow-md transition-all group"}>


              <span className={"material-symbols-outlined text-[24px] text-on-surface group-hover:text-on-adpinz-yellow"}>
                flight
              </span>


              <span className={"font-label text-caption uppercase tracking-wider text-on-surface"}>
                Airport
              </span>


            </a>


            <a href={"/services?category=indoor&service=Cinema+Advertising"} className={"bg-surface border border-border rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-adpinz-yellow hover:bg-adpinz-yellow-soft/40 hover:shadow-md transition-all group"}>


              <span className={"material-symbols-outlined text-[24px] text-on-surface group-hover:text-on-adpinz-yellow"}>
                movie
              </span>


              <span className={"font-label text-caption uppercase tracking-wider text-on-surface"}>
                Cinema
              </span>


            </a>


            <a href={"/services?category=digital"} className={"bg-surface border border-border rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-adpinz-yellow hover:bg-adpinz-yellow-soft/40 hover:shadow-md transition-all group"}>


              <span className={"material-symbols-outlined text-[24px] text-on-surface group-hover:text-on-adpinz-yellow"}>
                laptop_mac
              </span>


              <span className={"font-label text-caption uppercase tracking-wider text-on-surface"}>
                Digital
              </span>


            </a>


            <a href={"/services?category=indoor&service=Mall+Advertising"} className={"bg-surface border border-border rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-adpinz-yellow hover:bg-adpinz-yellow-soft/40 hover:shadow-md transition-all group"}>


              <span className={"material-symbols-outlined text-[24px] text-on-surface group-hover:text-on-adpinz-yellow"}>
                storefront
              </span>


              <span className={"font-label text-caption uppercase tracking-wider text-on-surface"}>
                Mall Media
              </span>


            </a>


            <a href={"/services?category=outdoor&service=Hoardings+%26+Billboards"} className={"bg-surface border border-border rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-adpinz-yellow hover:bg-adpinz-yellow-soft/40 hover:shadow-md transition-all group"}>


              <span className={"material-symbols-outlined text-[24px] text-on-surface group-hover:text-on-adpinz-yellow"}>
                view_carousel
              </span>


              <span className={"font-label text-caption uppercase tracking-wider text-on-surface"}>
                Hoardings
              </span>


            </a>


            <a href={"/services?category=outdoor&service=Transit+Media"} className={"bg-surface border border-border rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-adpinz-yellow hover:bg-adpinz-yellow-soft/40 hover:shadow-md transition-all group"}>


              <span className={"material-symbols-outlined text-[24px] text-on-surface group-hover:text-on-adpinz-yellow"}>
                directions_bus
              </span>


              <span className={"font-label text-caption uppercase tracking-wider text-on-surface"}>
                Transit
              </span>


            </a>


            <a href={"/services?category=outdoor&service=LED+Billboards+(DOOH)"} className={"bg-surface border border-border rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-adpinz-yellow hover:bg-adpinz-yellow-soft/40 hover:shadow-md transition-all group"}>


              <span className={"material-symbols-outlined text-[24px] text-on-surface group-hover:text-on-adpinz-yellow"}>
                tv
              </span>


              <span className={"font-label text-caption uppercase tracking-wider text-on-surface"}>
                LED DOOH
              </span>


            </a>


          </div>


        </section>




        <section className={"max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-4"}>


          <div className={"flex items-center justify-between mb-4"}>


            <h2 className={"font-headline text-headline-md text-on-surface"}>
              Top Viewed Media
            </h2>


            <a href={"/services"} className={"inline-flex items-center gap-1 font-label text-label-md text-on-surface hover:underline"}>
              
          Explore all spaces 
              <span className={"material-symbols-outlined text-[16px]"}>
                arrow_forward
              </span>


            </a>


          </div>


          <div className={"grid grid-cols-1 md:grid-cols-3 gap-5"}>


            <a href={"/services/necklace-road-led"} className={"bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all group"}>


              <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                <img src={"/images/service_led_dooh.jpg"} alt={"Necklace Road Junction 3D LED Hoarding"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"6f62baf74fdd3734===../../images/service_led_dooh.jpg"} />


                <span className={"absolute top-3 right-3 px-2.5 py-1 rounded bg-success text-surface font-label text-caption tabular-nums shadow-sm"}>
                  #1
                </span>


              </div>


              <div className={"p-4 flex items-center justify-between gap-3"}>


                <div>


                  <h3 className={"font-title text-title-md text-on-surface"}>
                    Necklace Road LED Hoarding
                  </h3>


                  <p className={"font-caption text-caption text-on-surface-muted mt-0.5"}>
                    Outdoor · Hyderabad · 1.8M Impressions
                  </p>


                </div>


                <span className={"font-title text-label-md text-on-surface tabular-nums shrink-0"}>
                  ₹1,85,000
                </span>


              </div>


            </a>


            <a href={"/services/necklace-road-led"} className={"bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all group"}>


              <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                <img src={"/images/category_indoor_mall.jpg"} alt={"Inorbit Mall Atrium Digital Screen"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"ffa52f108fccbaf5===../../images/category_indoor_mall.jpg"} />


                <span className={"absolute top-3 right-3 px-2.5 py-1 rounded bg-success text-surface font-label text-caption tabular-nums shadow-sm"}>
                  #2
                </span>


              </div>


              <div className={"p-4 flex items-center justify-between gap-3"}>


                <div>


                  <h3 className={"font-title text-title-md text-on-surface"}>
                    Inorbit Mall Atrium Screen
                  </h3>


                  <p className={"font-caption text-caption text-on-surface-muted mt-0.5"}>
                    Indoor · Hitech City · 920K Footfall
                  </p>


                </div>


                <span className={"font-title text-label-md text-on-surface tabular-nums shrink-0"}>
                  ₹95,000
                </span>


              </div>


            </a>


            <a href={"/services/necklace-road-led"} className={"bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all group"}>


              <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                <img src={"/images/service_metro_transit.jpg"} alt={"Metro Corridor Train Wrap & Station Screen"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"859d8afd163bd340===../../images/service_metro_transit.jpg"} />


                <span className={"absolute top-3 right-3 px-2.5 py-1 rounded bg-success text-surface font-label text-caption tabular-nums shadow-sm"}>
                  #3
                </span>


              </div>


              <div className={"p-4 flex items-center justify-between gap-3"}>


                <div>


                  <h3 className={"font-title text-title-md text-on-surface"}>
                    Metro Corridor Train Wrap
                  </h3>


                  <p className={"font-caption text-caption text-on-surface-muted mt-0.5"}>
                    Transit · Bengaluru · 1.2M Reach
                  </p>


                </div>


                <span className={"font-title text-label-md text-on-surface tabular-nums shrink-0"}>
                  ₹68,000
                </span>


              </div>


            </a>


          </div>


        </section>




        <section id={"services"} className={"max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10"}>


          <div className={"bg-surface border border-border rounded-xl p-6 sm:p-8 shadow-sm"}>


            <div className={"flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-border-subtle"}>


              <div>


                <p className={"font-label text-label-sm uppercase tracking-wider text-on-surface-muted mb-1"}>
                  Service Directory
                </p>


                <h2 className={"font-headline text-headline-lg text-on-surface"}>
                  Explore our services
                </h2>


              </div>


            </div>




            <div className={"mt-6 bg-adpinz-yellow-soft/60 border-2 border-adpinz-yellow/60 rounded-xl p-3 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 shadow-sm"}>


              <div className={"flex flex-wrap items-center gap-2"} role={"tablist"} aria-label={"Filter services by category"}>


                <button type={"button"} data-filter-cat={"all"} className={"filter-tab px-4 py-2 rounded-lg bg-adpinz-yellow text-on-adpinz-yellow border border-adpinz-yellow-hover font-button text-button-md shadow-sm transition-colors"}>
                  All (18)
                </button>


                <button type={"button"} data-filter-cat={"indoor"} className={"filter-tab px-4 py-2 rounded-lg bg-surface border border-border text-on-surface hover:border-adpinz-yellow font-label text-label-md transition-colors"}>
                  Indoor (6)
                </button>


                <button type={"button"} data-filter-cat={"outdoor"} className={"filter-tab px-4 py-2 rounded-lg bg-surface border border-border text-on-surface hover:border-adpinz-yellow font-label text-label-md transition-colors"}>
                  Outdoor (6)
                </button>


                <button type={"button"} data-filter-cat={"digital"} className={"filter-tab px-4 py-2 rounded-lg bg-surface border border-border text-on-surface hover:border-adpinz-yellow font-label text-label-md transition-colors"}>
                  Digital (6)
                </button>


              </div>


              <div className={"relative md:w-72"}>


                <span className={"material-symbols-outlined text-[18px] text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2"}>
                  search
                </span>


                <input id={"directory-search"} type={"text"} placeholder={"Search ad formats..."} className={"w-full h-10 pl-9 pr-3 rounded-lg border border-border bg-surface font-body text-body-sm text-on-surface placeholder:text-on-surface-muted focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"} />


              </div>


            </div>


            <div id={"directory-grid"} className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-6"}>




              <article data-cat={"indoor"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/category_indoor_mall.jpg"} alt={"Mall Advertising"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"ffa52f108fccbaf5===../../images/category_indoor_mall.jpg"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-info-bg text-on-info-bg font-label text-caption"}>
                      Indoor
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      Mall Advertising
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      Atrium banners, kiosks & food courts in high-footfall malls.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Verified Spaces
                  </span>


                  <a href={"/services?category=indoor&service=Mall+Advertising"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


              <article data-cat={"indoor"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_cinema_ads.jpg"} alt={"Cinema Advertising"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"fc6432c617f4fd05===../../images/service_cinema_ads.jpg"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-info-bg text-on-info-bg font-label text-caption"}>
                      Indoor
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      Cinema Advertising
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      On-screen slides, lobby standees & multiplex seat branding.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Verified Spaces
                  </span>


                  <a href={"/services?category=indoor&service=Cinema+Advertising"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


              <article data-cat={"indoor"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_retail_branding.jpg"} alt={"Retail Branding"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"cf33ea1dac3140ea===../../images/service_retail_branding.jpg"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-info-bg text-on-info-bg font-label text-caption"}>
                      Indoor
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      Retail Branding
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      In-store POS displays, aisle branding & supermarket gates.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Verified Spaces
                  </span>


                  <a href={"/services?category=indoor&service=Retail+Branding"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


              <article data-cat={"indoor"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_lift_ads.jpg"} alt={"Lift Advertising"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"6b108ab7fc5fe89b===../../images/service_lift_ads.jpg"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-info-bg text-on-info-bg font-label text-caption"}>
                      Indoor
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      Lift Advertising
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      Residential & commercial elevator digital & static panels.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Verified Spaces
                  </span>


                  <a href={"/services?category=indoor&service=Lift+Advertising"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


              <article data-cat={"indoor"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_office_branding.jpg"} alt={"Office Branding"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"94b79e3e85868b15===../../images/service_office_branding.jpg"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-info-bg text-on-info-bg font-label text-caption"}>
                      Indoor
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      Office Branding
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      IT park lobbies, corporate cafeterias & digital screens.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Verified Spaces
                  </span>


                  <a href={"/services?category=indoor&service=Office+Branding"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


              <article data-cat={"indoor"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_airport_ads.jpg"} alt={"Airport Advertising"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"5363e6dbdf1441e3===../../images/service_airport_ads.jpg"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-info-bg text-on-info-bg font-label text-caption"}>
                      Indoor
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      Airport Advertising
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      Terminal lounges, baggage belts & boarding gate displays.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Verified Spaces
                  </span>


                  <a href={"/services?category=indoor&service=Airport+Advertising"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>




              <article data-cat={"outdoor"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/hoarding_necklace_road.jpg"} alt={"Hoardings & Billboards"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"30ca71df1e8871da===../../images/hoarding_necklace_road.jpg"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption"}>
                      Outdoor
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      Hoardings & Billboards
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      Large-format roadside & prime highway billboard sites.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Live Inventory
                  </span>


                  <a href={"/services?category=outdoor&service=Hoardings+%26+Billboards"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


              <article data-cat={"outdoor"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_unipole_highway.jpg"} alt={"Unipoles"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"cdb6c3e1d0efebe5===../../images/service_unipole_highway.jpg"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption"}>
                      Outdoor
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      Unipoles
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      Elevated double-sided highway & expressway structures.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Verified Spaces
                  </span>


                  <a href={"/services?category=outdoor&service=Unipoles"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


              <article data-cat={"outdoor"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/home_transit_bus_shelter.jpg"} alt={"Bus Shelters"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"1f751bd291c184b2===../../images/home_transit_bus_shelter.jpg"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption"}>
                      Outdoor
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      Bus Shelters
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      Illuminated commuter street furniture along city routes.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Verified Spaces
                  </span>


                  <a href={"/services?category=outdoor&service=Bus+Shelters"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


              <article data-cat={"outdoor"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_metro_transit.jpg"} alt={"Transit Media"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"859d8afd163bd340===../../images/service_metro_transit.jpg"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption"}>
                      Outdoor
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      Transit Media
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      Metro trains, fleet cabs, city buses & auto wraps.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Verified Spaces
                  </span>


                  <a href={"/services?category=outdoor&service=Transit+Media"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


              <article data-cat={"outdoor"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_led_dooh.jpg"} alt={"LED Billboards (DOOH)"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"6f62baf74fdd3734===../../images/service_led_dooh.jpg"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption"}>
                      Outdoor
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      LED Billboards (DOOH)
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      High-brightness digital landmark screens with day-parted loops.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Live Inventory
                  </span>


                  <a href={"/services?category=outdoor&service=LED+Billboards+(DOOH)"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


              <article data-cat={"outdoor"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_wall_branding.jpg"} alt={"Wall Branding"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"fd1160375995f302===../../images/service_wall_branding.jpg"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption"}>
                      Outdoor
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      Wall Branding
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      Building facades, flyover walls, and high-street wraps.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Verified Spaces
                  </span>


                  <a href={"/services?category=outdoor&service=Wall+Branding"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


              <article data-cat={"digital"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_social_media.jpg"} alt={"Social Media Ads"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"1a398f9a135a243b===../../images/service_social_media.jpg"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                      Digital
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      Social Media Ads
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      Meta, LinkedIn, and Instagram performance campaigns.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Always On
                  </span>


                  <a href={"/services?category=digital&service=Social+Media+Ads"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


              <article data-cat={"digital"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_youtube_video.jpg"} alt={"YouTube Advertising"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"13203bbea02764df===../../images/service_youtube_video.jpg"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                      Digital
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      YouTube Advertising
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      Skippable and bumper video across premium inventory.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Always On
                  </span>


                  <a href={"/services?category=digital&service=YouTube+Advertising"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


              <article data-cat={"digital"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_ott_ctv.jpg"} alt={"OTT Advertising"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"b2dce35ca0ca1649===../../images/service_ott_ctv.jpg"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                      Digital
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      OTT Advertising
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      Connected TV and streaming takeover packages.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Always On
                  </span>


                  <a href={"/services?category=digital&service=OTT+Advertising"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


              <article data-cat={"digital"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/banner_media_planner.jpg"} alt={"Google Ads"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} data-stitch-original-src={"2d060f67dfeb25f1===../../images/banner_media_planner.jpg"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                      Digital
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      Google Ads
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      Search, display, and Performance Max intent capture.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Always On
                  </span>


                  <a href={"/services?category=digital&service=Google+Ads"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


              <article data-cat={"digital"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_social_media.jpg"} alt={"Influencer Marketing"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                      Digital
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      Influencer Marketing
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      Creator reels, reviews, and city-level amplification.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Always On
                  </span>


                  <a href={"/services?category=digital&service=Influencer+Marketing"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


              <article data-cat={"digital"} className={"bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"}>


                <div>


                  <div className={"relative h-40 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_youtube_video.jpg"} alt={"Website Banner Ads"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"} />


                    <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                      Digital
                    </span>


                  </div>


                  <div className={"p-5"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"}>
                      Website Banner Ads
                    </h3>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-balance"}>
                      Premium publisher display and contextual placements.
                    </p>


                  </div>


                </div>


                <div className={"px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3"}>


                  <span className={"font-label text-caption text-on-surface-muted"}>
                    Always On
                  </span>


                  <a href={"/services?category=digital&service=Website+Banner+Ads"} className={"inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"}>
                    
                Explore more 
                    <span className={"material-symbols-outlined text-[16px]"}>
                      arrow_forward
                    </span>


                  </a>


                </div>


              </article>


            </div>


          </div>


        </section>


        <section className={"max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10"}>


          <div className={"bg-sidebar-bg text-sidebar-text rounded-xl p-8 border border-sidebar-border grid grid-cols-1 md:grid-cols-3 gap-6"}>


            <div>


              <h2 className={"font-headline text-headline-md text-surface"}>
                Why brands choose Adpinz
              </h2>


              <p className={"font-body text-body-sm text-sidebar-muted mt-2"}>
                Verified inventory, transparent rate cards, GPS site proofs, and GST invoices.
              </p>


            </div>


            <div>


              <p className={"font-title text-title-md text-adpinz-yellow"}>
                Indoor · Outdoor · Digital
              </p>


              <p className={"font-body text-body-sm text-sidebar-muted mt-2"}>
                18 media formats across metro markets with live availability.
              </p>


            </div>


            <div>


              <p className={"font-title text-title-md text-adpinz-yellow"}>
                Book and track live
              </p>


              <p className={"font-body text-body-sm text-sidebar-muted mt-2"}>
                Campaign bag, escrow checkout, and execution proofs in one workspace.
              </p>


            </div>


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
