/* eslint-disable */
export function AdvertiserCampaignsScreen() {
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


            <input type={"text"} name={"q"} placeholder={"Search \"Outdoor Hoardings\" or \"Mall Screens\""} className={"w-full h-10 pl-10 pr-4 rounded-full border border-border bg-surface-subtle font-body text-body-sm text-on-surface placeholder:text-on-surface-muted focus:bg-surface focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"} />


          </form>


          <div className={"flex items-center gap-3 shrink-0"}>


            <a href={"/provider/hoardings/new"} className={"hidden lg:inline-flex items-center gap-1.5 h-10 px-3.5 rounded border border-border bg-surface hover:bg-surface-subtle font-button text-label-md text-on-surface transition-colors whitespace-nowrap"}>


              <span className={"material-symbols-outlined text-[18px] text-on-surface-muted"}>
                add_business
              </span>
              
          List Your Inventory
        
            </a>


            <a href={"/cart"} className={"relative inline-flex items-center gap-1.5 h-10 px-3.5 rounded border border-border bg-surface hover:bg-surface-subtle font-label text-label-md text-on-surface transition-colors whitespace-nowrap"}>


              <span className={"material-symbols-outlined text-[19px]"}>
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
                person
              </span>
              
          Account
        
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


      <main className={"flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6"}>




        <div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-4"}>


          <div>


            <h1 className={"font-display text-headline-lg text-on-surface"} data-design-text-token={"headline-lg"}>
              Your Campaigns
            </h1>


            <p className={"font-body text-body-sm text-on-surface-muted mt-0.5"}>
              Dashboard view unlocks automatically when you have at least one active campaign.
            </p>


          </div>


          <div className={"inline-flex items-center gap-1.5 p-1 rounded-lg bg-surface border border-border shadow-sm"}>


            <button id={"view-empty-btn"} type={"button"} className={"h-8 px-3 rounded font-label text-label-sm bg-adpinz-yellow text-on-adpinz-yellow transition-colors"}>
              No Active Campaigns
            </button>


            <button id={"view-active-btn"} type={"button"} className={"h-8 px-3 rounded font-label text-label-sm text-on-surface-muted hover:text-on-surface transition-colors"}>
              With Active Campaigns
            </button>


          </div>


        </div>




        <section id={"empty-campaigns-state"} className={"bg-surface border border-border rounded-xl py-20 px-6 text-center shadow-sm"}>


          <div className={"max-w-md mx-auto space-y-5"}>


            <div className={"w-44 h-32 mx-auto rounded-xl overflow-hidden bg-surface"}>


              <img src={"/images/illustration_empty_campaigns.jpg"} alt={"No campaigns yet"} className={"w-full h-full object-contain"} data-stitch-original-src={"cbedaa91b2c094d9===../../images/illustration_empty_campaigns.jpg"} />


            </div>


            <div className={"space-y-2"}>


              <h2 className={"font-headline text-headline-md text-on-surface"}>
                Looks empty, you’ve no campaigns yet.
              </h2>


              <p className={"font-body text-body-md text-on-surface-muted text-pretty"}>
                Start exploring media options and launch your first campaign to unlock your live tracking dashboard.
              </p>


            </div>


            <div className={"pt-2"}>


              <a href={"/services"} className={"inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow shadow-sm transition-colors"}>


                <span>
                  Explore Media
                </span>


                <span className={"material-symbols-outlined text-[18px]"}>
                  arrow_forward
                </span>


              </a>


            </div>


          </div>


        </section>




        <section id={"active-campaigns-dashboard"} hidden className={"space-y-6"}>




          <div className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"}>


            <div className={"bg-surface border border-border rounded-xl p-5 shadow-sm"}>


              <p className={"font-label text-label-sm text-on-surface-muted"}>
                Active Campaigns
              </p>


              <p id={"kpi-active-count"} className={"font-display text-display-md text-on-surface tabular-nums mt-1"}>
                02
              </p>


              <p className={"font-caption text-caption text-success mt-1"}>
                Live across 2 cities
              </p>


            </div>


            <div className={"bg-surface border border-border rounded-xl p-5 shadow-sm"}>


              <p className={"font-label text-label-sm text-on-surface-muted"}>
                Booked Media Spots
              </p>


              <p className={"font-display text-display-md text-on-surface tabular-nums mt-1"}>
                05
              </p>


              <p className={"font-caption text-caption text-on-surface-muted mt-1"}>
                Outdoor LED & Mall Screens
              </p>


            </div>


            <div className={"bg-surface border border-border rounded-xl p-5 shadow-sm"}>


              <p className={"font-label text-label-sm text-on-surface-muted"}>
                Committed Spend
              </p>


              <p className={"font-display text-display-md text-on-surface tabular-nums mt-1"}>
                ₹3.27L
              </p>


              <p className={"font-caption text-caption text-on-surface-muted mt-1"}>
                Incl. GST & Partner Discount
              </p>


            </div>


            <div className={"bg-surface border border-border rounded-xl p-5 shadow-sm"}>


              <p className={"font-label text-label-sm text-on-surface-muted"}>
                Est. Impressions
              </p>


              <p className={"font-display text-display-md text-on-surface tabular-nums mt-1"}>
                2.9M
              </p>


              <p className={"font-caption text-caption text-info mt-1"}>
                GPS Proof Verified
              </p>


            </div>


          </div>




          <div className={"bg-surface border border-border rounded-xl overflow-hidden shadow-sm"}>


            <div className={"px-6 py-4 border-b border-border flex items-center justify-between"}>


              <h2 className={"font-headline text-headline-md text-on-surface"}>
                Active Campaigns
              </h2>


              <a href={"/services"} className={"inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>


                <span className={"material-symbols-outlined text-[16px]"}>
                  add
                </span>
                
            Book New Media
          
              </a>


            </div>


            <div className={"overflow-x-auto"}>


              <table className={"w-full text-left border-collapse"}>


                <thead>


                  <tr className={"bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-muted"}>


                    <th className={"px-6 py-3.5"}>
                      Campaign
                    </th>


                    <th className={"px-6 py-3.5"}>
                      Brand
                    </th>


                    <th className={"px-6 py-3.5"}>
                      Media Spots
                    </th>


                    <th className={"px-6 py-3.5"}>
                      Schedule
                    </th>


                    <th className={"px-6 py-3.5"}>
                      Total Value
                    </th>


                    <th className={"px-6 py-3.5"}>
                      Status
                    </th>


                  </tr>


                </thead>


                <tbody id={"active-campaigns-tbody"} className={"divide-y divide-border-subtle font-body text-body-sm"}>


                  <tr className={"hover:bg-surface-subtle/60"}>


                    <td className={"px-6 py-4 font-medium text-on-surface"}>
                      Q1 Hyderabad Brand Awareness
                    </td>


                    <td className={"px-6 py-4"}>
                      FinEdge Wealth
                    </td>


                    <td className={"px-6 py-4 tabular-nums"}>
                      3 Spots
                    </td>


                    <td className={"px-6 py-4 tabular-nums"}>
                      Jan 05 – Feb 04, 2027
                    </td>


                    <td className={"px-6 py-4 tabular-nums font-medium"}>
                      ₹1,77,000
                    </td>


                    <td className={"px-6 py-4"}>
                      <span className={"px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
                        In Execution
                      </span>
                    </td>


                  </tr>


                  <tr className={"hover:bg-surface-subtle/60"}>


                    <td className={"px-6 py-4 font-medium text-on-surface"}>
                      Weekend Mall Atrium Push
                    </td>


                    <td className={"px-6 py-4"}>
                      FinEdge Wealth
                    </td>


                    <td className={"px-6 py-4 tabular-nums"}>
                      2 Screens
                    </td>


                    <td className={"px-6 py-4 tabular-nums"}>
                      Jan 12 – Feb 11, 2027
                    </td>


                    <td className={"px-6 py-4 tabular-nums font-medium"}>
                      ₹1,50,000
                    </td>


                    <td className={"px-6 py-4"}>
                      <span className={"px-2.5 py-1 rounded-full bg-info-bg text-on-info-bg font-label text-caption"}>
                        Scheduled
                      </span>
                    </td>


                  </tr>


                </tbody>


              </table>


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
