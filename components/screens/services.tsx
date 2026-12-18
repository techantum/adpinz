/* eslint-disable */
export function ServicesScreen() {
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


          <a href={"/"} className={"block px-3 py-2 rounded font-label text-label-lg text-on-surface hover:bg-surface-subtle"}>
            Home
          </a>


          <a href={"/services"} className={"block px-3 py-2 rounded font-label text-label-lg text-on-surface bg-adpinz-yellow-soft"}>
            Explore our services
          </a>


          <a href={"/services?category=indoor"} className={"block px-3 py-2 rounded font-label text-label-lg text-on-surface-muted hover:bg-surface-subtle"}>
            Indoor Advertising
          </a>


          <a href={"/services?category=outdoor"} className={"block px-3 py-2 rounded font-label text-label-lg text-on-surface-muted hover:bg-surface-subtle"}>
            Outdoor Advertising
          </a>


          <a href={"/services?category=digital"} className={"block px-3 py-2 rounded font-label text-label-lg text-on-surface-muted hover:bg-surface-subtle"}>
            Digital Advertising
          </a>


          <a href={"/provider/hoardings/new"} className={"block px-3 py-2 rounded font-label text-label-lg text-on-surface hover:bg-surface-subtle"}>
            List Your Inventory
          </a>


          <a href={"/login"} className={"block px-3 py-2 rounded font-label text-label-lg text-on-adpinz-yellow bg-adpinz-yellow"}>
            Login
          </a>


        </div>


      </header>


      <main className={"flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6"}>




        <div className={"bg-surface border border-border rounded-xl p-6 shadow-sm space-y-5"}>


          <div className={"flex flex-col md:flex-row md:items-center justify-between gap-4"}>


            <div className={"space-y-1"}>


              <nav aria-label={"Breadcrumb"} className={"flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                <a href={"/"} className={"hover:text-on-surface"}>
                  Home
                </a>


                <span className={"material-symbols-outlined text-[14px]"}>
                  chevron_right
                </span>


                <span className={"text-on-surface"}>
                  Explore our services
                </span>


              </nav>


              <div className={"flex flex-wrap items-center gap-3"}>


                <h1 id={"cms-page-title"} className={"font-display text-display-md text-on-surface"} data-design-text-token={"display-md"}>
                  Explore our services
                </h1>


                <span id={"results-count-pill"} className={"px-3 py-1 rounded-full bg-adpinz-yellow-soft border border-adpinz-yellow/50 font-label text-label-sm text-on-adpinz-yellow tabular-nums"}>
                  12 Verified Options
                </span>


              </div>


            </div>


            <div className={"flex items-center gap-3"}>


              <label htmlFor={"sort-select"} className={"font-label text-label-md text-on-surface-muted whitespace-nowrap"}>
                Sort by
              </label>


              <select id={"sort-select"} className={"h-10 px-3 rounded-lg border border-border bg-surface-subtle font-body text-body-sm text-on-surface focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"}>


                <option value={"recommended"}>
                  Recommended
                </option>


                <option value={"price-asc"}>
                  Price: Low to High
                </option>


                <option value={"price-desc"}>
                  Price: High to Low
                </option>


                <option value={"reach-desc"}>
                  Highest Impressions
                </option>


              </select>


            </div>


          </div>




          <div className={"pt-4 border-t border-border-subtle space-y-3"}>


            <div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-2"}>


              <div className={"flex items-center gap-2 shrink-0"}>


                <span className={"material-symbols-outlined text-[18px] text-adpinz-yellow"} style={{"fontVariationSettings":"'FILL' 1"}}>
                  category
                </span>


                <span className={"font-label text-label-md text-on-surface"}>
                  Browse by Service Type & Genre (Independent Filters):
                </span>


              </div>


              <span id={"active-genre-note"} className={"font-caption text-caption text-on-surface-muted"}>
                Showing all genres · Select a genre for tailored filters
              </span>


            </div>


            <div className={"flex flex-wrap items-center gap-2"} id={"genre-pills"}>


              <button type={"button"} data-genre={"all"} className={"genre-pill px-3 py-1.5 rounded-full bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-sm transition-colors"}>
                All Media
              </button>


              <button type={"button"} data-genre={"Outdoor"} className={"genre-pill px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors"}>
                Outdoor
              </button>


              <button type={"button"} data-genre={"Indoor"} className={"genre-pill px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors"}>
                Indoor
              </button>


              <button type={"button"} data-genre={"Digital"} className={"genre-pill px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors"}>
                Digital
              </button>


              <button type={"button"} data-genre={"Airline/Airport"} className={"genre-pill px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors"}>
                Airline/Airport
              </button>


              <button type={"button"} data-genre={"Cinema"} className={"genre-pill px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors"}>
                Cinema
              </button>


              <button type={"button"} data-genre={"Influencer"} className={"genre-pill px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors"}>
                Influencer
              </button>


              <button type={"button"} data-genre={"CTV"} className={"genre-pill px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors"}>
                CTV
              </button>


              <button type={"button"} data-genre={"Newspaper"} className={"genre-pill px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors"}>
                Newspaper
              </button>


              <button type={"button"} data-genre={"Hyperlocal"} className={"genre-pill px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors"}>
                Hyperlocal
              </button>


              <button type={"button"} data-genre={"BTL"} className={"genre-pill px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors"}>
                BTL
              </button>


              <button type={"button"} data-genre={"Radio"} className={"genre-pill px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors"}>
                Radio
              </button>


              <button type={"button"} data-genre={"Sports"} className={"genre-pill px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors"}>
                Sports
              </button>


              <button type={"button"} data-genre={"Television"} className={"genre-pill px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors"}>
                Television
              </button>


              <button type={"button"} data-genre={"Impact Property"} className={"genre-pill px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors"}>
                Impact Property
              </button>


              <button type={"button"} data-genre={"Digital PR"} className={"genre-pill px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors"}>
                Digital PR
              </button>


            </div>


          </div>


        </div>




        <div className={"grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"}>




          <aside className={"lg:col-span-3 bg-surface border border-border rounded-xl p-5 shadow-sm space-y-5"}>


            <div className={"flex items-center justify-between pb-3 border-b border-border-subtle"}>


              <div className={"flex items-center gap-2"}>


                <span className={"material-symbols-outlined text-[20px] text-on-surface"}>
                  tune
                </span>


                <div>


                  <h2 id={"filter-panel-title"} className={"font-headline text-headline-md text-on-surface"}>
                    Filters
                  </h2>


                  <p id={"filter-panel-sub"} className={"font-caption text-caption text-on-surface-muted"}>
                    All Media Types
                  </p>


                </div>


              </div>


              <button id={"clear-filters-btn"} type={"button"} className={"font-label text-label-sm text-info hover:underline"}>
                Reset
              </button>


            </div>




            <div className={"space-y-2"}>


              <label htmlFor={"filter-search"} className={"block font-label text-label-md text-on-surface"}>
                Search Keyword
              </label>


              <div className={"relative"}>


                <span className={"material-symbols-outlined text-[18px] text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2"}>
                  search
                </span>


                <input id={"filter-search"} type={"text"} placeholder={"Search city, title, format..."} className={"w-full h-10 pl-9 pr-3 rounded-lg border border-border bg-surface-subtle font-body text-body-sm text-on-surface placeholder:text-on-surface-muted focus:bg-surface focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"} />


              </div>


            </div>




            <div id={"dynamic-genre-filters"} className={"space-y-5"} />




            <div className={"space-y-2 pt-3 border-t border-border-subtle"}>


              <label htmlFor={"filter-city"} className={"block font-label text-label-md text-on-surface"}>
                City / Market
              </label>


              <select id={"filter-city"} className={"w-full h-10 px-3 rounded-lg border border-border bg-surface-subtle font-body text-body-sm text-on-surface focus:bg-surface focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"}>


                <option value={"all"}>
                  All Markets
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


                <option value={"Pan-India"}>
                  Pan-India
                </option>


              </select>


            </div>




            <div className={"space-y-2.5"}>


              <p className={"font-label text-label-md text-on-surface"}>
                Campaign Budget
              </p>


              <div className={"space-y-2"}>


                <label className={"flex items-center gap-2.5 cursor-pointer"}>


                  <input type={"radio"} name={"filter-budget"} value={"all"} defaultChecked className={"text-adpinz-yellow focus:ring-adpinz-yellow border-border"} />


                  <span className={"font-body text-body-sm text-on-surface"}>
                    Any Budget
                  </span>


                </label>


                <label className={"flex items-center gap-2.5 cursor-pointer"}>


                  <input type={"radio"} name={"filter-budget"} value={"under-50k"} className={"text-adpinz-yellow focus:ring-adpinz-yellow border-border"} />


                  <span className={"font-body text-body-sm text-on-surface"}>
                    Under ₹50,000
                  </span>


                </label>


                <label className={"flex items-center gap-2.5 cursor-pointer"}>


                  <input type={"radio"} name={"filter-budget"} value={"50k-150k"} className={"text-adpinz-yellow focus:ring-adpinz-yellow border-border"} />


                  <span className={"font-body text-body-sm text-on-surface"}>
                    ₹50,000 – ₹1,50,000
                  </span>


                </label>


                <label className={"flex items-center gap-2.5 cursor-pointer"}>


                  <input type={"radio"} name={"filter-budget"} value={"above-150k"} className={"text-adpinz-yellow focus:ring-adpinz-yellow border-border"} />


                  <span className={"font-body text-body-sm text-on-surface"}>
                    Above ₹1,50,000
                  </span>


                </label>


              </div>


            </div>




            <div className={"pt-3 border-t border-border-subtle"}>


              <label className={"flex items-center gap-2.5 cursor-pointer"}>


                <input id={"filter-available"} type={"checkbox"} className={"rounded text-adpinz-yellow focus:ring-adpinz-yellow border-border"} />


                <span className={"font-label text-label-md text-on-surface"}>
                  Available Immediately Only
                </span>


              </label>


            </div>


          </aside>




          <div className={"lg:col-span-9 space-y-5"}>




            <div className={"bg-adpinz-yellow-soft border border-adpinz-yellow/60 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"}>


              <div className={"flex items-start sm:items-center gap-3.5"}>


                <div className={"w-16 h-12 rounded-lg overflow-hidden bg-surface border border-adpinz-yellow/40 shrink-0"}>


                  <img src={"/images/banner_media_planner.jpg"} alt={"Adpinz verified media planners"} className={"w-full h-full object-cover"} data-stitch-original-src={"2d060f67dfeb25f1===../../images/banner_media_planner.jpg"} />


                </div>


                <div>


                  <p className={"font-title text-title-md text-on-surface"}>
                    Verified Adpinz Inventory & Transparent Rate Cards
                  </p>


                  <p className={"font-caption text-caption text-on-surface-muted mt-0.5"}>
                    Compare real-time availability, monthly impressions, and book directly with zero middleman markup.
                  </p>


                </div>


              </div>


              <a href={"/cart"} className={"inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-lg bg-sidebar-bg text-surface hover:bg-sidebar-surface font-button text-label-md shrink-0 transition-colors"}>


                <span>
                  View Bag
                </span>


                <span className={"material-symbols-outlined text-[16px]"}>
                  arrow_forward
                </span>


              </a>


            </div>




            <div id={"compare-bar"} hidden className={"bg-adpinz-yellow-soft border border-adpinz-yellow rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"}>


              <div className={"flex items-center gap-2.5"}>


                <span className={"material-symbols-outlined text-[20px] text-on-adpinz-yellow"}>
                  compare_arrows
                </span>


                <p className={"font-title text-title-md text-on-adpinz-yellow"}>


                  <span id={"compare-count"}>
                    0
                  </span>
                   services selected to compare
            
                </p>


              </div>


              <div className={"flex items-center gap-2"}>


                <button id={"clear-compare-btn"} type={"button"} className={"px-3 py-1.5 rounded border border-on-adpinz-yellow/25 bg-surface font-label text-label-sm text-on-surface"}>
                  Clear
                </button>


                <button id={"open-compare-btn"} type={"button"} className={"px-4 py-1.5 rounded bg-sidebar-bg text-surface font-button text-label-md"}>
                  Compare Side-by-Side
                </button>


              </div>


            </div>




            <div id={"empty-results"} hidden className={"bg-surface border border-border rounded-xl p-10 text-center space-y-3"}>


              <span className={"w-12 h-12 rounded-full bg-surface-subtle text-on-surface-muted inline-flex items-center justify-center"}>


                <span className={"material-symbols-outlined text-[24px]"}>
                  search_off
                </span>


              </span>


              <h3 className={"font-headline text-headline-md text-on-surface"}>
                No matching advertising spaces found
              </h3>


              <p className={"font-body text-body-sm text-on-surface-muted max-w-md mx-auto"}>
                Try clearing one of your active filters or switching to All Categories to explore available options.
              </p>


              <button id={"empty-reset-btn"} type={"button"} className={"inline-flex items-center gap-1.5 h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow"}>
                
            Reset Filters
          
              </button>


            </div>




            <div id={"listings-grid"} className={"grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch"}>


              <article className={"listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col"} data-slug={"necklace-road-led"} data-title={"Necklace Road Prime Arterial Hoarding"} data-category={"outdoor"} data-genre={"Outdoor"} data-service={"Hoardings & Billboards"} data-city={"Hyderabad"} data-price={"145000"} data-available={"true"} data-img={"/images/hoarding_necklace_road.jpg"} data-meta={"Hyderabad · 40 × 20 ft • Backlit"}>


                <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                  <img src={"/images/hoarding_necklace_road.jpg"} alt={"Necklace Road Prime Arterial Hoarding"} className={"w-full h-full object-cover"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption"}>
                    Outdoor
                  </span>


                  <span className={"absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                    Available Now
                  </span>


                </div>


                <div className={"p-5 flex-1 flex flex-col gap-2"}>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    Hoardings & Billboards · Hyderabad
                  </p>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    Necklace Road Prime Arterial Hoarding
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    40 × 20 ft • Backlit · 4.8L / wk
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    High-impact brand recall
                  </p>


                  <div className={"mt-auto pt-3 flex items-center justify-between gap-3"}>


                    <p className={"font-title text-title-md tabular-nums"}>
                      ₹1,45,000 / mo
                    </p>


                    <label className={"inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                      <input type={"checkbox"} className={"compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} data-compare={"necklace-road-led"} />
                      
                  Compare
                
                    </label>


                  </div>


                  <div className={"flex items-center gap-2 pt-1"}>


                    <a href={"/services/necklace-road-led"} className={"flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md"}>
                      View Details
                    </a>


                    <button type={"button"} data-book={"necklace-road-led"} className={"flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>
                      Book Online
                    </button>


                  </div>


                </div>


              </article>


              <article className={"listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col"} data-slug={"inorbit-mall"} data-title={"Inorbit Mall Atrium Digital Kiosk Pack"} data-category={"indoor"} data-genre={"Indoor"} data-service={"Mall Advertising"} data-city={"Hyderabad"} data-price={"68000"} data-available={"true"} data-img={"/images/service_retail_branding.jpg"} data-meta={"Hyderabad · 6 Screens • HD"}>


                <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                  <img src={"/images/service_retail_branding.jpg"} alt={"Inorbit Mall Atrium Digital Kiosk Pack"} className={"w-full h-full object-cover"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption"}>
                    Indoor
                  </span>


                  <span className={"absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                    Available Now
                  </span>


                </div>


                <div className={"p-5 flex-1 flex flex-col gap-2"}>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    Mall Advertising · Hyderabad
                  </p>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    Inorbit Mall Atrium Digital Kiosk Pack
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    6 Screens • HD · 2.1L / wk
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Weekend family shoppers
                  </p>


                  <div className={"mt-auto pt-3 flex items-center justify-between gap-3"}>


                    <p className={"font-title text-title-md tabular-nums"}>
                      ₹68,000 / mo
                    </p>


                    <label className={"inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                      <input type={"checkbox"} className={"compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} data-compare={"inorbit-mall"} />
                      
                  Compare
                
                    </label>


                  </div>


                  <div className={"flex items-center gap-2 pt-1"}>


                    <a href={"/services/inorbit-mall"} className={"flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md"}>
                      View Details
                    </a>


                    <button type={"button"} data-book={"inorbit-mall"} className={"flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>
                      Book Online
                    </button>


                  </div>


                </div>


              </article>


              <article className={"listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col"} data-slug={"hitech-led"} data-title={"HITEC City LED DOOH Landmark Screen"} data-category={"outdoor"} data-genre={"Outdoor"} data-service={"LED DOOH"} data-city={"Hyderabad"} data-price={"185000"} data-available={"true"} data-img={"/images/hoarding_hitech_city.jpg"} data-meta={"Hyderabad · 30 × 15 ft • Digital LED"}>


                <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                  <img src={"/images/hoarding_hitech_city.jpg"} alt={"HITEC City LED DOOH Landmark Screen"} className={"w-full h-full object-cover"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption"}>
                    Outdoor
                  </span>


                  <span className={"absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                    Top Rated
                  </span>


                </div>


                <div className={"p-5 flex-1 flex flex-col gap-2"}>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    LED DOOH · Hyderabad
                  </p>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    HITEC City LED DOOH Landmark Screen
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    30 × 15 ft • Digital LED · 6.2L / wk
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Tech & enterprise audience
                  </p>


                  <div className={"mt-auto pt-3 flex items-center justify-between gap-3"}>


                    <p className={"font-title text-title-md tabular-nums"}>
                      ₹1,85,000 / mo
                    </p>


                    <label className={"inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                      <input type={"checkbox"} className={"compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} data-compare={"hitech-led"} />
                      
                  Compare
                
                    </label>


                  </div>


                  <div className={"flex items-center gap-2 pt-1"}>


                    <a href={"/services/hitech-led"} className={"flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md"}>
                      View Details
                    </a>


                    <button type={"button"} data-book={"hitech-led"} className={"flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>
                      Book Online
                    </button>


                  </div>


                </div>


              </article>


              <article className={"listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col"} data-slug={"pvr-cinema"} data-title={"PVR INOX Multiplex Cinema Network"} data-category={"indoor"} data-genre={"Cinema"} data-service={"Cinema Advertising"} data-city={"Bengaluru"} data-price={"92000"} data-available={"true"} data-img={"/images/service_cinema_ads.jpg"} data-meta={"Bengaluru · 12 Screens • 20s AV"}>


                <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                  <img src={"/images/service_cinema_ads.jpg"} alt={"PVR INOX Multiplex Cinema Network"} className={"w-full h-full object-cover"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption"}>
                    Cinema
                  </span>


                  <span className={"absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                    Available Now
                  </span>


                </div>


                <div className={"p-5 flex-1 flex flex-col gap-2"}>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    Cinema Advertising · Bengaluru
                  </p>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    PVR INOX Multiplex Cinema Network
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    12 Screens • 20s AV · 1.8L / wk
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Captive urban youth
                  </p>


                  <div className={"mt-auto pt-3 flex items-center justify-between gap-3"}>


                    <p className={"font-title text-title-md tabular-nums"}>
                      ₹92,000 / mo
                    </p>


                    <label className={"inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                      <input type={"checkbox"} className={"compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} data-compare={"pvr-cinema"} />
                      
                  Compare
                
                    </label>


                  </div>


                  <div className={"flex items-center gap-2 pt-1"}>


                    <a href={"/services/pvr-cinema"} className={"flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md"}>
                      View Details
                    </a>


                    <button type={"button"} data-book={"pvr-cinema"} className={"flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>
                      Book Online
                    </button>


                  </div>


                </div>


              </article>


              <article className={"listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col"} data-slug={"orr-unipole"} data-title={"Outer Ring Road Expressway Unipole"} data-category={"outdoor"} data-genre={"Outdoor"} data-service={"Unipoles"} data-city={"Bengaluru"} data-price={"165000"} data-available={"false"} data-img={"/images/service_unipole_highway.jpg"} data-meta={"Bengaluru · 40 × 20 ft • Frontlit"}>


                <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                  <img src={"/images/service_unipole_highway.jpg"} alt={"Outer Ring Road Expressway Unipole"} className={"w-full h-full object-cover"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption"}>
                    Outdoor
                  </span>


                  <span className={"absolute top-3 right-3 px-2.5 py-1 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption"}>
                    Next Slot Mar 01
                  </span>


                </div>


                <div className={"p-5 flex-1 flex flex-col gap-2"}>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    Unipoles · Bengaluru
                  </p>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    Outer Ring Road Expressway Unipole
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    40 × 20 ft • Frontlit · 5.4L / wk
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Daily IT corridor commuters
                  </p>


                  <div className={"mt-auto pt-3 flex items-center justify-between gap-3"}>


                    <p className={"font-title text-title-md tabular-nums"}>
                      ₹1,65,000 / mo
                    </p>


                    <label className={"inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                      <input type={"checkbox"} className={"compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} data-compare={"orr-unipole"} />
                      
                  Compare
                
                    </label>


                  </div>


                  <div className={"flex items-center gap-2 pt-1"}>


                    <a href={"/services/orr-unipole"} className={"flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md"}>
                      View Details
                    </a>


                    <button type={"button"} data-book={"orr-unipole"} className={"flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>
                      Book Online
                    </button>


                  </div>


                </div>


              </article>


              <article className={"listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col"} data-slug={"bandra-shelters"} data-title={"Bandra & Andheri Bus Shelter Corridor"} data-category={"outdoor"} data-genre={"Outdoor"} data-service={"Bus Shelters"} data-city={"Mumbai"} data-price={"48000"} data-available={"true"} data-img={"/images/service_metro_transit.jpg"} data-meta={"Mumbai · 5 Shelters • Backlit"}>


                <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                  <img src={"/images/service_metro_transit.jpg"} alt={"Bandra & Andheri Bus Shelter Corridor"} className={"w-full h-full object-cover"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption"}>
                    Outdoor
                  </span>


                  <span className={"absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                    Available Now
                  </span>


                </div>


                <div className={"p-5 flex-1 flex flex-col gap-2"}>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    Bus Shelters · Mumbai
                  </p>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    Bandra & Andheri Bus Shelter Corridor
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    5 Shelters • Backlit · 2.9L / wk
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Hyperlocal retail footfall
                  </p>


                  <div className={"mt-auto pt-3 flex items-center justify-between gap-3"}>


                    <p className={"font-title text-title-md tabular-nums"}>
                      ₹48,000 / mo
                    </p>


                    <label className={"inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                      <input type={"checkbox"} className={"compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} data-compare={"bandra-shelters"} />
                      
                  Compare
                
                    </label>


                  </div>


                  <div className={"flex items-center gap-2 pt-1"}>


                    <a href={"/services/bandra-shelters"} className={"flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md"}>
                      View Details
                    </a>


                    <button type={"button"} data-book={"bandra-shelters"} className={"flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>
                      Book Online
                    </button>


                  </div>


                </div>


              </article>


              <article className={"listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col"} data-slug={"igi-t3"} data-title={"IGI Terminal 3 Departure Digital Wall"} data-category={"indoor"} data-genre={"Airline/Airport"} data-service={"Airport Advertising"} data-city={"Delhi NCR"} data-price={"240000"} data-available={"true"} data-img={"/images/service_airport_ads.jpg"} data-meta={"Delhi NCR · 4K Digital Wall"}>


                <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                  <img src={"/images/service_airport_ads.jpg"} alt={"IGI Terminal 3 Departure Digital Wall"} className={"w-full h-full object-cover"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption"}>
                    Airline/Airport
                  </span>


                  <span className={"absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                    Premium
                  </span>


                </div>


                <div className={"p-5 flex-1 flex flex-col gap-2"}>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    Airport Advertising · Delhi NCR
                  </p>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    IGI Terminal 3 Departure Digital Wall
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    4K Digital Wall · 7.5L / wk
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Affluent & business flyers
                  </p>


                  <div className={"mt-auto pt-3 flex items-center justify-between gap-3"}>


                    <p className={"font-title text-title-md tabular-nums"}>
                      ₹2,40,000 / mo
                    </p>


                    <label className={"inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                      <input type={"checkbox"} className={"compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} data-compare={"igi-t3"} />
                      
                  Compare
                
                    </label>


                  </div>


                  <div className={"flex items-center gap-2 pt-1"}>


                    <a href={"/services/igi-t3"} className={"flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md"}>
                      View Details
                    </a>


                    <button type={"button"} data-book={"igi-t3"} className={"flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>
                      Book Online
                    </button>


                  </div>


                </div>


              </article>


              <article className={"listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col"} data-slug={"rgia-lightbox"} data-title={"RGIA Hyderabad Baggage Claim Lightbox"} data-category={"indoor"} data-genre={"Airline/Airport"} data-service={"Airport Advertising"} data-city={"Hyderabad"} data-price={"135000"} data-available={"true"} data-img={"/images/hoarding_shamshabad.jpg"} data-meta={"Hyderabad · Backlit Lightbox"}>


                <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                  <img src={"/images/hoarding_shamshabad.jpg"} alt={"RGIA Hyderabad Baggage Claim Lightbox"} className={"w-full h-full object-cover"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption"}>
                    Airline/Airport
                  </span>


                  <span className={"absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                    Available Now
                  </span>


                </div>


                <div className={"p-5 flex-1 flex flex-col gap-2"}>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    Airport Advertising · Hyderabad
                  </p>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    RGIA Hyderabad Baggage Claim Lightbox
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Backlit Lightbox · 4.1L / wk
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Arriving corporate travelers
                  </p>


                  <div className={"mt-auto pt-3 flex items-center justify-between gap-3"}>


                    <p className={"font-title text-title-md tabular-nums"}>
                      ₹1,35,000 / mo
                    </p>


                    <label className={"inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                      <input type={"checkbox"} className={"compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} data-compare={"rgia-lightbox"} />
                      
                  Compare
                
                    </label>


                  </div>


                  <div className={"flex items-center gap-2 pt-1"}>


                    <a href={"/services/rgia-lightbox"} className={"flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md"}>
                      View Details
                    </a>


                    <button type={"button"} data-book={"rgia-lightbox"} className={"flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>
                      Book Online
                    </button>


                  </div>


                </div>


              </article>


              <article className={"listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col"} data-slug={"social-leads"} data-title={"Performance Social Media Lead Pack"} data-category={"digital"} data-genre={"Digital"} data-service={"Social Media Ads"} data-city={"Pan-India"} data-price={"42000"} data-available={"true"} data-img={"/images/service_social_media.jpg"} data-meta={"Pan-India · Meta + LinkedIn"}>


                <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                  <img src={"/images/service_social_media.jpg"} alt={"Performance Social Media Lead Pack"} className={"w-full h-full object-cover"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption"}>
                    Digital
                  </span>


                  <span className={"absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                    Instant Start
                  </span>


                </div>


                <div className={"p-5 flex-1 flex flex-col gap-2"}>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    Social Media Ads · Pan-India
                  </p>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    Performance Social Media Lead Pack
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Meta + LinkedIn · 8.5L / wk
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Direct leads & signups
                  </p>


                  <div className={"mt-auto pt-3 flex items-center justify-between gap-3"}>


                    <p className={"font-title text-title-md tabular-nums"}>
                      ₹42,000 / mo
                    </p>


                    <label className={"inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                      <input type={"checkbox"} className={"compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} data-compare={"social-leads"} />
                      
                  Compare
                
                    </label>


                  </div>


                  <div className={"flex items-center gap-2 pt-1"}>


                    <a href={"/services/social-leads"} className={"flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md"}>
                      View Details
                    </a>


                    <button type={"button"} data-book={"social-leads"} className={"flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>
                      Book Online
                    </button>


                  </div>


                </div>


              </article>


              <article className={"listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col"} data-slug={"google-intent"} data-title={"Google Search & Display Intent Bundle"} data-category={"digital"} data-genre={"Digital"} data-service={"Google Ads"} data-city={"Pan-India"} data-price={"38000"} data-available={"true"} data-img={"/images/banner_media_planner.jpg"} data-meta={"Pan-India · Search + Display"}>


                <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                  <img src={"/images/banner_media_planner.jpg"} alt={"Google Search & Display Intent Bundle"} className={"w-full h-full object-cover"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption"}>
                    Digital
                  </span>


                  <span className={"absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                    Instant Start
                  </span>


                </div>


                <div className={"p-5 flex-1 flex flex-col gap-2"}>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    Google Ads · Pan-India
                  </p>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    Google Search & Display Intent Bundle
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Search + Display · 6.4L / wk
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    High-intent buyer capture
                  </p>


                  <div className={"mt-auto pt-3 flex items-center justify-between gap-3"}>


                    <p className={"font-title text-title-md tabular-nums"}>
                      ₹38,000 / mo
                    </p>


                    <label className={"inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                      <input type={"checkbox"} className={"compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} data-compare={"google-intent"} />
                      
                  Compare
                
                    </label>


                  </div>


                  <div className={"flex items-center gap-2 pt-1"}>


                    <a href={"/services/google-intent"} className={"flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md"}>
                      View Details
                    </a>


                    <button type={"button"} data-book={"google-intent"} className={"flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>
                      Book Online
                    </button>


                  </div>


                </div>


              </article>


              <article className={"listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col"} data-slug={"creator-reels"} data-title={"YouTube & Creator Reels Tech Bundle"} data-category={"digital"} data-genre={"Influencer"} data-service={"Influencer Marketing"} data-city={"Pan-India"} data-price={"75000"} data-available={"true"} data-img={"/images/service_youtube_video.jpg"} data-meta={"Pan-India · 10 Micro Creators"}>


                <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                  <img src={"/images/service_youtube_video.jpg"} alt={"YouTube & Creator Reels Tech Bundle"} className={"w-full h-full object-cover"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption"}>
                    Influencer
                  </span>


                  <span className={"absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                    Verified Creators
                  </span>


                </div>


                <div className={"p-5 flex-1 flex flex-col gap-2"}>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    Influencer Marketing · Pan-India
                  </p>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    YouTube & Creator Reels Tech Bundle
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    10 Micro Creators · 5.2L / wk
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Authentic product reviews
                  </p>


                  <div className={"mt-auto pt-3 flex items-center justify-between gap-3"}>


                    <p className={"font-title text-title-md tabular-nums"}>
                      ₹75,000 / mo
                    </p>


                    <label className={"inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                      <input type={"checkbox"} className={"compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} data-compare={"creator-reels"} />
                      
                  Compare
                
                    </label>


                  </div>


                  <div className={"flex items-center gap-2 pt-1"}>


                    <a href={"/services/creator-reels"} className={"flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md"}>
                      View Details
                    </a>


                    <button type={"button"} data-book={"creator-reels"} className={"flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>
                      Book Online
                    </button>


                  </div>


                </div>


              </article>


              <article className={"listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col"} data-slug={"tech-park-lobby"} data-title={"Corporate Tech Park Lobby & Lift Screens"} data-category={"indoor"} data-genre={"Indoor"} data-service={"Office Branding"} data-city={"Bengaluru"} data-price={"45000"} data-available={"true"} data-img={"/images/service_office_branding.jpg"} data-meta={"Bengaluru · 20 Towers • Digital"}>


                <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                  <img src={"/images/service_office_branding.jpg"} alt={"Corporate Tech Park Lobby & Lift Screens"} className={"w-full h-full object-cover"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption"}>
                    Indoor
                  </span>


                  <span className={"absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                    Available Now
                  </span>


                </div>


                <div className={"p-5 flex-1 flex flex-col gap-2"}>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    Office Branding · Bengaluru
                  </p>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    Corporate Tech Park Lobby & Lift Screens
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    20 Towers • Digital · 1.4L / wk
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    B2B & SaaS decision makers
                  </p>


                  <div className={"mt-auto pt-3 flex items-center justify-between gap-3"}>


                    <p className={"font-title text-title-md tabular-nums"}>
                      ₹45,000 / mo
                    </p>


                    <label className={"inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                      <input type={"checkbox"} className={"compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} data-compare={"tech-park-lobby"} />
                      
                  Compare
                
                    </label>


                  </div>


                  <div className={"flex items-center gap-2 pt-1"}>


                    <a href={"/services/tech-park-lobby"} className={"flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md"}>
                      View Details
                    </a>


                    <button type={"button"} data-book={"tech-park-lobby"} className={"flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>
                      Book Online
                    </button>


                  </div>


                </div>


              </article>


              <article className={"listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col"} data-slug={"ctv-pack"} data-title={"JioCinema & Hotstar Connected TV Pack"} data-category={"digital"} data-genre={"CTV"} data-service={"CTV Advertising"} data-city={"Pan-India"} data-price={"115000"} data-available={"true"} data-img={"/images/service_ott_ctv.jpg"} data-meta={"Pan-India · Non-Skippable 15s"}>


                <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                  <img src={"/images/service_ott_ctv.jpg"} alt={"JioCinema & Hotstar Connected TV Pack"} className={"w-full h-full object-cover"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption"}>
                    CTV
                  </span>


                  <span className={"absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                    Instant Start
                  </span>


                </div>


                <div className={"p-5 flex-1 flex flex-col gap-2"}>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    CTV Advertising · Pan-India
                  </p>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    JioCinema & Hotstar Connected TV Pack
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Non-Skippable 15s · 9.8L / wk
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Smart TV household reach
                  </p>


                  <div className={"mt-auto pt-3 flex items-center justify-between gap-3"}>


                    <p className={"font-title text-title-md tabular-nums"}>
                      ₹1,15,000 / mo
                    </p>


                    <label className={"inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                      <input type={"checkbox"} className={"compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} data-compare={"ctv-pack"} />
                      
                  Compare
                
                    </label>


                  </div>


                  <div className={"flex items-center gap-2 pt-1"}>


                    <a href={"/services/ctv-pack"} className={"flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md"}>
                      View Details
                    </a>


                    <button type={"button"} data-book={"ctv-pack"} className={"flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>
                      Book Online
                    </button>


                  </div>


                </div>


              </article>


              <article className={"listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col"} data-slug={"times-jacket"} data-title={"Times Metro Front Page Jacket Edition"} data-category={"outdoor"} data-genre={"Newspaper"} data-service={"Print Advertising"} data-city={"Mumbai"} data-price={"195000"} data-available={"true"} data-img={"/images/welcome_skyline_billboard.jpg"} data-meta={"Mumbai · Full Page Jacket"}>


                <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                  <img src={"/images/welcome_skyline_billboard.jpg"} alt={"Times Metro Front Page Jacket Edition"} className={"w-full h-full object-cover"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption"}>
                    Newspaper
                  </span>


                  <span className={"absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                    Print Ready
                  </span>


                </div>


                <div className={"p-5 flex-1 flex flex-col gap-2"}>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    Print Advertising · Mumbai
                  </p>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    Times Metro Front Page Jacket Edition
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Full Page Jacket · 11L / day
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    High-trust launch announcements
                  </p>


                  <div className={"mt-auto pt-3 flex items-center justify-between gap-3"}>


                    <p className={"font-title text-title-md tabular-nums"}>
                      ₹1,95,000 / mo
                    </p>


                    <label className={"inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                      <input type={"checkbox"} className={"compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} data-compare={"times-jacket"} />
                      
                  Compare
                
                    </label>


                  </div>


                  <div className={"flex items-center gap-2 pt-1"}>


                    <a href={"/services/times-jacket"} className={"flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md"}>
                      View Details
                    </a>


                    <button type={"button"} data-book={"times-jacket"} className={"flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>
                      Book Online
                    </button>


                  </div>


                </div>


              </article>


              <article className={"listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col"} data-slug={"rwa-pack"} data-title={"Gated Community RWA & Gate Barrier Pack"} data-category={"outdoor"} data-genre={"Hyperlocal"} data-service={"Hyperlocal Media"} data-city={"Hyderabad"} data-price={"34000"} data-available={"true"} data-img={"/images/service_wall_branding.jpg"} data-meta={"Hyderabad · 25 Societies • 3 km"}>


                <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                  <img src={"/images/service_wall_branding.jpg"} alt={"Gated Community RWA & Gate Barrier Pack"} className={"w-full h-full object-cover"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption"}>
                    Hyperlocal
                  </span>


                  <span className={"absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                    Available Now
                  </span>


                </div>


                <div className={"p-5 flex-1 flex flex-col gap-2"}>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    Hyperlocal Media · Hyderabad
                  </p>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    Gated Community RWA & Gate Barrier Pack
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    25 Societies • 3 km · 95K / wk
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Neighbourhood retail & clinics
                  </p>


                  <div className={"mt-auto pt-3 flex items-center justify-between gap-3"}>


                    <p className={"font-title text-title-md tabular-nums"}>
                      ₹34,000 / mo
                    </p>


                    <label className={"inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                      <input type={"checkbox"} className={"compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} data-compare={"rwa-pack"} />
                      
                  Compare
                
                    </label>


                  </div>


                  <div className={"flex items-center gap-2 pt-1"}>


                    <a href={"/services/rwa-pack"} className={"flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md"}>
                      View Details
                    </a>


                    <button type={"button"} data-book={"rwa-pack"} className={"flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>
                      Book Online
                    </button>


                  </div>


                </div>


              </article>


              <article className={"listing-card bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col"} data-slug={"mall-btl"} data-title={"Mall Atrium Sampling Kiosk & Promoters"} data-category={"indoor"} data-genre={"BTL"} data-service={"BTL Activations"} data-city={"Bengaluru"} data-price={"58000"} data-available={"true"} data-img={"/images/service_retail_branding.jpg"} data-meta={"Bengaluru · 10×10 ft + 2 Promoters"}>


                <div className={"relative h-44 bg-surface-subtle overflow-hidden"}>


                  <img src={"/images/service_retail_branding.jpg"} alt={"Mall Atrium Sampling Kiosk & Promoters"} className={"w-full h-full object-cover"} />


                  <span className={"absolute top-3 left-3 px-2.5 py-1 rounded-full bg-adpinz-yellow-soft text-on-adpinz-yellow font-label text-caption"}>
                    BTL
                  </span>


                  <span className={"absolute top-3 right-3 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                    Turnkey Setup
                  </span>


                </div>


                <div className={"p-5 flex-1 flex flex-col gap-2"}>


                  <p className={"font-caption text-caption text-on-surface-muted"}>
                    BTL Activations · Bengaluru
                  </p>


                  <h3 className={"font-headline text-headline-md text-on-surface"}>
                    Mall Atrium Sampling Kiosk & Promoters
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    10×10 ft + 2 Promoters · 65K / wk
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    FMCG & EV test-drive leads
                  </p>


                  <div className={"mt-auto pt-3 flex items-center justify-between gap-3"}>


                    <p className={"font-title text-title-md tabular-nums"}>
                      ₹58,000 / mo
                    </p>


                    <label className={"inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-muted"}>


                      <input type={"checkbox"} className={"compare-check rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} data-compare={"mall-btl"} />
                      
                  Compare
                
                    </label>


                  </div>


                  <div className={"flex items-center gap-2 pt-1"}>


                    <a href={"/services/mall-btl"} className={"flex-1 h-10 inline-flex items-center justify-center rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md"}>
                      View Details
                    </a>


                    <button type={"button"} data-book={"mall-btl"} className={"flex-1 h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>
                      Book Online
                    </button>


                  </div>


                </div>


              </article>


            </div>


          </div>


        </div>


      </main>




      <div id={"compare-modal"} hidden className={"fixed inset-0 z-50 bg-sidebar-bg/60 flex items-center justify-center p-4"}>


        <div className={"bg-surface border border-border rounded-xl max-w-4xl w-full p-6 shadow-xl space-y-5"}>


          <div className={"flex items-center justify-between border-b border-border-subtle pb-4"}>


            <div>


              <h2 className={"font-headline text-headline-md text-on-surface"}>
                Compare Advertising Options
              </h2>


              <p className={"font-body text-body-sm text-on-surface-muted"}>
                Side-by-side breakdown to help you pick the best ROI.
              </p>


            </div>


            <button id={"close-compare-btn"} type={"button"} aria-label={"Close comparison"} className={"w-9 h-9 rounded-lg border border-border hover:bg-surface-subtle flex items-center justify-center text-on-surface"}>


              <span className={"material-symbols-outlined text-[20px]"}>
                close
              </span>


            </button>


          </div>


          <div id={"compare-table-wrap"} className={"overflow-x-auto"} />


        </div>


      </div>




      <div id={"booking-modal"} hidden className={"fixed inset-0 z-50 bg-sidebar-bg/60 flex items-center justify-center p-4"}>


        <div className={"bg-surface border border-border rounded-xl max-w-2xl w-full p-6 shadow-xl space-y-5"}>


          <div className={"flex items-center justify-between border-b border-border-subtle pb-4"}>


            <div>


              <p className={"font-label text-caption uppercase tracking-wider text-on-surface-muted"}>
                Instant Online Booking
              </p>


              <h2 id={"book-modal-title"} className={"font-headline text-headline-md text-on-surface"}>
                Book Advertising Space
              </h2>


            </div>


            <button id={"close-booking-btn"} type={"button"} aria-label={"Close booking modal"} className={"w-9 h-9 rounded-lg border border-border hover:bg-surface-subtle flex items-center justify-center text-on-surface"}>


              <span className={"material-symbols-outlined text-[20px]"}>
                close
              </span>


            </button>


          </div>




          <form id={"online-booking-form"} className={"space-y-5"}>


            <div className={"bg-surface-subtle border border-border rounded-lg p-3.5 flex items-center gap-4"}>


              <img id={"book-img"} src={"/images/hoarding_necklace_road.jpg"} alt={""} className={"w-20 h-16 rounded object-cover shrink-0 border border-border"} data-stitch-original-src={"ee8e067f0a34e193===../../images/hoarding_necklace_road.jpg"} />


              <div className={"min-w-0 flex-1"}>


                <p id={"book-service-name"} className={"font-title text-title-md text-on-surface"} />


                <p id={"book-service-meta"} className={"font-body text-body-sm text-on-surface-muted"} />


              </div>


              <div className={"text-right shrink-0"}>


                <p id={"book-base-rate"} className={"font-title text-title-md text-on-surface tabular-nums"} />


                <p className={"font-caption text-caption text-on-surface-muted"}>
                  per month
                </p>


              </div>


            </div>


            <div className={"grid grid-cols-1 sm:grid-cols-2 gap-4"}>


              <div>


                <label htmlFor={"book-start-date"} className={"block font-label text-label-md text-on-surface mb-1"}>
                  Campaign Start Date
                </label>


                <input id={"book-start-date"} type={"date"} required defaultValue={"2025-02-15"} className={"w-full h-10 px-3 rounded-lg border border-border bg-surface font-body text-body-sm text-on-surface focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"} />


              </div>


              <div>


                <label htmlFor={"book-duration"} className={"block font-label text-label-md text-on-surface mb-1"}>
                  Campaign Duration
                </label>


                <select id={"book-duration"} className={"w-full h-10 px-3 rounded-lg border border-border bg-surface font-body text-body-sm text-on-surface focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"}>


                  <option value={"1"}>
                    1 Month (Standard)
                  </option>


                  <option value={"3"}>
                    3 Months (5% Multi-Month Savings)
                  </option>


                  <option value={"6"}>
                    6 Months (10% Multi-Month Savings)
                  </option>


                </select>


              </div>


            </div>


            <label className={"flex items-center gap-2.5 p-3 rounded-lg border border-border bg-surface-subtle cursor-pointer"}>


              <input id={"book-printing-addon"} type={"checkbox"} className={"rounded text-adpinz-yellow focus:ring-adpinz-yellow border-border"} />


              <span className={"font-body text-body-sm text-on-surface flex-1"}>
                Add Creative Printing & Site Mounting (+₹8,500 one-time)
              </span>


            </label>


            <div className={"grid grid-cols-1 sm:grid-cols-2 gap-4"}>


              <input id={"book-name"} type={"text"} required placeholder={"Full Name"} className={"w-full h-10 px-3 rounded-lg border border-border bg-surface font-body text-body-sm text-on-surface placeholder:text-on-surface-muted focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"} />


              <input id={"book-email"} type={"email"} required placeholder={"Work Email"} className={"w-full h-10 px-3 rounded-lg border border-border bg-surface font-body text-body-sm text-on-surface placeholder:text-on-surface-muted focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"} />


            </div>




            <div className={"bg-adpinz-yellow-soft/60 border border-adpinz-yellow/50 rounded-lg p-4 space-y-2"}>


              <div className={"flex justify-between font-body text-body-sm text-on-surface-muted"}>


                <span>
                  Media Rental Subtotal
                </span>


                <span id={"calc-subtotal"} className={"tabular-nums text-on-surface"}>
                  ₹0
                </span>


              </div>


              <div className={"flex justify-between font-body text-body-sm text-on-surface-muted"}>


                <span>
                  GST (18%)
                </span>


                <span id={"calc-gst"} className={"tabular-nums text-on-surface"}>
                  ₹0
                </span>


              </div>


              <div className={"pt-2 border-t border-adpinz-yellow/40 flex justify-between items-center"}>


                <span className={"font-title text-title-md text-on-surface"}>
                  Total Payable
                </span>


                <span id={"calc-total"} className={"font-display text-headline-md text-on-surface tabular-nums"}>
                  ₹0
                </span>


              </div>


            </div>


            <div className={"flex flex-wrap items-center justify-end gap-3 pt-2"}>


              <button id={"cancel-booking-btn"} type={"button"} className={"h-10 px-4 rounded-lg border border-border bg-surface hover:bg-surface-subtle font-button text-button-md text-on-surface"}>
                Cancel
              </button>


              <button id={"request-quote-btn"} type={"button"} className={"inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-border bg-surface hover:bg-surface-subtle font-button text-button-md text-on-surface"}>


                <span className={"material-symbols-outlined text-[18px] text-on-surface-muted"}>
                  request_quote
                </span>
                
            Request Quotation
          
              </button>


              <button type={"submit"} className={"inline-flex items-center gap-2 h-10 px-6 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow shadow-sm"}>
                
            Confirm & Book Online
            
                <span className={"material-symbols-outlined text-[18px]"}>
                  check_circle
                </span>


              </button>


            </div>


          </form>




          <div id={"booking-confirmed"} hidden className={"py-6 text-center space-y-4"}>


            <span className={"w-14 h-14 rounded-full bg-success-bg text-on-success-bg inline-flex items-center justify-center"}>


              <span className={"material-symbols-outlined text-[28px]"}>
                verified
              </span>


            </span>


            <div className={"space-y-1"}>


              <h3 id={"confirmed-heading"} className={"font-headline text-headline-lg text-on-surface"}>
                Booking Confirmed!
              </h3>


              <p id={"confirmed-desc"} className={"font-body text-body-md text-on-surface-muted"}>
                
            Reference 
                <strong id={"confirmed-ref"} className={"text-on-surface tabular-nums"}>
                  ADP-2025-8492
                </strong>
                 has been saved to the portal.
          
              </p>


            </div>


            <div className={"flex flex-wrap items-center justify-center gap-3 pt-2"}>


              <button id={"done-booking-btn"} type={"button"} className={"h-10 px-5 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow"}>
                Continue Exploring
              </button>


              <a id={"confirmed-portal-link"} href={"/provider/bookings"} className={"h-10 px-5 rounded-lg border border-border bg-surface hover:bg-surface-subtle inline-flex items-center font-button text-button-md text-on-surface"}>
                View in Bookings Portal
              </a>


            </div>


          </div>


        </div>


      </div>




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
