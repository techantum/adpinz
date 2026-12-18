/* eslint-disable */
export function CartScreen() {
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


            <input type={"text"} name={"q"} placeholder={"Search \"Inorbit Mall\" or \"Outdoor Hoardings\""} className={"w-full h-10 pl-10 pr-4 rounded-full border border-border bg-surface-subtle font-body text-body-sm text-on-surface placeholder:text-on-surface-muted focus:bg-surface focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"} />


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


            <a href={"/cart"} className={"relative inline-flex items-center gap-1.5 h-10 px-3.5 rounded border-2 border-adpinz-yellow bg-adpinz-yellow-soft font-label text-label-md text-on-adpinz-yellow transition-colors whitespace-nowrap"}>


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


      <main className={"flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6"}>




        <div className={"flex items-center gap-2.5"}>


          <span className={"material-symbols-outlined text-[26px] text-on-surface"}>
            shopping_cart
          </span>


          <h1 className={"font-display text-headline-lg text-on-surface"} data-design-text-token={"headline-lg"}>
            Campaign Cart
          </h1>


        </div>


        <div className={"grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"}>




          <div className={"lg:col-span-8 space-y-4"}>




            <div className={"bg-surface border border-border rounded-xl px-5 py-3.5 flex items-center justify-between shadow-sm"}>


              <label className={"flex items-center gap-3 cursor-pointer"}>


                <input id={"select-all-cb"} type={"checkbox"} defaultChecked className={"rounded text-adpinz-yellow focus:ring-adpinz-yellow border-border"} />


                <span className={"font-label text-label-md text-on-surface"}>
                  Select All
                </span>


              </label>


              <button id={"clear-selected-btn"} type={"button"} aria-label={"Remove selected items"} className={"text-on-surface-muted hover:text-danger transition-colors"}>


                <span className={"material-symbols-outlined text-[20px]"}>
                  delete_outline
                </span>


              </button>


            </div>




            <div id={"cart-items-list"} className={"space-y-4"} />




            <div className={"bg-surface border border-border rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"}>


              <p className={"font-title text-title-md text-on-surface"}>
                Missed something?
              </p>


              <a href={"/services"} className={"inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-border bg-surface hover:bg-surface-subtle font-button text-label-md text-on-surface transition-colors"}>


                <span className={"material-symbols-outlined text-[18px]"}>
                  add
                </span>
                
            Add More Items
          
              </a>


            </div>




            <section className={"bg-surface border border-border rounded-xl p-5 space-y-4 shadow-sm"}>


              <div className={"flex items-center gap-3 pb-3 border-b border-border-subtle"}>


                <span className={"w-10 h-10 rounded-lg bg-surface-subtle border border-border flex items-center justify-center text-on-surface-muted"}>


                  <span className={"material-symbols-outlined text-[20px]"}>
                    credit_card
                  </span>


                </span>


                <div>


                  <h2 className={"font-title text-title-md text-on-surface"}>
                    Payment Help
                  </h2>


                  <p className={"font-body text-caption text-on-surface-muted"}>
                    Learn more about payment terms and booking conditions
                  </p>


                </div>


              </div>


              <div className={"p-4 rounded-lg bg-surface-subtle border border-border-subtle flex flex-col sm:flex-row sm:items-center gap-4"}>


                <div className={"w-28 h-20 rounded-lg overflow-hidden bg-surface border border-border shrink-0"}>


                  <img src={"/images/illustration_payment_support.jpg"} alt={"Adpinz payment support specialist"} className={"w-full h-full object-cover"} data-stitch-original-src={"cd3acc96a8a743b0===../../images/illustration_payment_support.jpg"} />


                </div>


                <div className={"space-y-1.5"}>


                  <p className={"font-title text-title-md text-on-surface"}>
                    Need Assistance?
                  </p>


                  <ul className={"font-body text-body-sm text-on-surface-muted space-y-1"}>


                    <li>
                      • Email: 
                      <span className={"text-on-surface font-medium"}>
                        ad@adpinz.com
                      </span>
                    </li>


                    <li>
                      • Phone: 
                      <span className={"text-on-surface font-medium tabular-nums"}>
                        +91 800-555-0192
                      </span>
                    </li>


                    <li>
                      • Available: Mon–Sat, 9 AM – 6 PM IST
                    </li>


                  </ul>


                </div>


              </div>


              <div className={"space-y-3"}>


                <div className={"p-4 rounded-lg bg-surface-subtle border border-border-subtle"}>


                  <p className={"font-label text-label-md text-on-surface"}>
                    Q: Is my payment refundable?
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted mt-1"}>
                    A: Yes, if your campaign is not executed for any reason, the entire amount is refunded with zero deductions.
                  </p>


                </div>


                <div className={"p-4 rounded-lg bg-surface-subtle border border-border-subtle"}>


                  <p className={"font-label text-label-md text-on-surface"}>
                    Q: Can I pay after campaign execution?
                  </p>


                  <p className={"font-body text-body-sm text-on-surface-muted mt-1"}>
                    A: Advance booking confirmation is required to lock media dates; enterprise credit terms are available for verified agencies.
                  </p>


                </div>


              </div>


            </section>


          </div>




          <aside className={"lg:col-span-4 space-y-4"}>


            <div className={"bg-surface border border-border rounded-xl p-6 space-y-5 shadow-sm"}>


              <div className={"flex items-center gap-2 pb-3 border-b border-border-subtle"}>


                <span className={"material-symbols-outlined text-[20px] text-on-surface"}>
                  receipt_long
                </span>


                <h2 className={"font-headline text-headline-md text-on-surface"}>
                  Campaign Value
                </h2>


              </div>


              <div className={"space-y-3 font-body text-body-sm"}>


                <div className={"flex items-center justify-between"}>


                  <span className={"text-on-surface-muted"}>
                    Item Total
                  </span>


                  <span id={"summary-item-total"} className={"font-medium text-on-surface tabular-nums"}>
                    ₹1,65,000
                  </span>


                </div>


                <div className={"flex items-center justify-between"}>


                  <span className={"text-on-surface-muted"}>
                    Adpinz Partner Discount
                  </span>


                  <span id={"summary-discount"} className={"font-medium text-success tabular-nums"}>
                    - ₹15,000
                  </span>


                </div>


                <div className={"flex items-center justify-between"}>


                  <span className={"text-on-surface-muted"}>
                    Campaign Handling Charges
                  </span>


                  <span className={"font-medium text-on-surface tabular-nums"}>
                    ₹0
                  </span>


                </div>


                <div className={"pt-3 border-t border-border-subtle flex items-center justify-between"}>


                  <span className={"font-label text-label-md text-on-surface"}>
                    Subtotal
                  </span>


                  <span id={"summary-subtotal"} className={"font-label text-label-md text-on-surface tabular-nums"}>
                    ₹1,50,000
                  </span>


                </div>


                <div className={"flex items-center justify-between"}>


                  <span className={"text-on-surface-muted"}>
                    Total Tax (18% GST)
                  </span>


                  <span id={"summary-tax"} className={"font-medium text-on-surface tabular-nums"}>
                    ₹27,000
                  </span>


                </div>


                <div className={"pt-3 border-t border-border flex items-center justify-between"}>


                  <div>


                    <p className={"font-headline text-headline-md text-on-surface"}>
                      Final Price
                    </p>


                    <p className={"font-caption text-caption text-on-surface-muted"}>
                      Incl. all taxes and charges
                    </p>


                  </div>


                  <span id={"summary-final"} className={"font-headline text-headline-md text-on-surface tabular-nums"}>
                    ₹1,77,000
                  </span>


                </div>


              </div>


              <button id={"move-to-campaign-btn"} type={"button"} className={"w-full h-12 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow shadow-sm transition-colors flex items-center justify-center gap-2"}>


                <span className={"material-symbols-outlined text-[18px]"}>
                  campaign
                </span>


                <span>
                  Move to My Campaign
                </span>


              </button>


            </div>




            <div className={"bg-surface border border-border rounded-xl p-5 space-y-4 shadow-sm"}>


              <h3 className={"font-title text-title-md text-on-surface"}>
                Why brands trust Adpinz
              </h3>


              <div className={"space-y-3.5"}>


                <div className={"flex items-start gap-3"}>


                  <span className={"w-8 h-8 rounded-full bg-success-bg text-on-success-bg flex items-center justify-center shrink-0"}>


                    <span className={"material-symbols-outlined text-[18px]"}>
                      verified
                    </span>


                  </span>


                  <div>


                    <p className={"font-label text-label-md text-on-surface"}>
                      100% refundable before execution
                    </p>


                    <p className={"font-caption text-caption text-on-surface-muted"}>
                      Cancel anytime before mounting/playback starts for a full refund.
                    </p>


                  </div>


                </div>


                <div className={"flex items-start gap-3"}>


                  <span className={"w-8 h-8 rounded-full bg-warning-bg text-on-warning-bg flex items-center justify-center shrink-0"}>


                    <span className={"material-symbols-outlined text-[18px]"}>
                      fact_check
                    </span>


                  </span>


                  <div>


                    <p className={"font-label text-label-md text-on-surface"}>
                      Creative checked & approved
                    </p>


                    <p className={"font-caption text-caption text-on-surface-muted"}>
                      We validate dimensions and specs before print or LED upload.
                    </p>


                  </div>


                </div>


                <div className={"flex items-start gap-3"}>


                  <span className={"w-8 h-8 rounded-full bg-info-bg text-on-info-bg flex items-center justify-center shrink-0"}>


                    <span className={"material-symbols-outlined text-[18px]"}>
                      support_agent
                    </span>


                  </span>


                  <div>


                    <p className={"font-label text-label-md text-on-surface"}>
                      Dedicated Campaign Manager
                    </p>


                    <p className={"font-caption text-caption text-on-surface-muted"}>
                      Single point of contact for approvals, GPS proofs, and updates.
                    </p>


                  </div>


                </div>


              </div>


            </div>


          </aside>


        </div>


      </main>




      <div id={"mobile-gate-modal"} hidden className={"fixed inset-0 z-50 bg-sidebar-bg/70 flex items-center justify-center p-4"}>


        <div className={"bg-surface border border-border rounded-xl max-w-[460px] w-full p-6 space-y-5 shadow-lg"}>


          <div className={"flex items-start justify-between gap-3"}>


            <div className={"flex items-center gap-2.5"}>


              <span className={"w-10 h-10 rounded-lg bg-adpinz-yellow-soft flex items-center justify-center text-on-adpinz-yellow"}>


                <span className={"material-symbols-outlined text-[22px]"}>
                  smartphone
                </span>


              </span>


              <div>


                <h2 className={"font-headline text-headline-md text-on-surface"}>
                  Verify Mobile Number
                </h2>


                <p className={"font-caption text-caption text-on-surface-muted"}>
                  Mandatory for bookings & campaign execution
                </p>


              </div>


            </div>


            <button id={"close-mobile-gate"} type={"button"} className={"text-on-surface-muted hover:text-on-surface"}>


              <span className={"material-symbols-outlined text-[22px]"}>
                close
              </span>


            </button>


          </div>


          <p className={"font-body text-body-sm text-on-surface-muted"}>
            
        Required only at checkout to confirm media bookings and receive live execution updates.
      
          </p>


          <div className={"space-y-3"}>


            <div>


              <label htmlFor={"gate-mobile"} className={"block font-label text-label-md text-on-surface mb-1"}>
                Mobile Number
              </label>


              <div className={"flex gap-2"}>


                <input id={"gate-mobile"} type={"tel"} placeholder={"+91 98765 43210"} className={"flex-1 h-11 px-3.5 rounded-lg border border-border bg-surface font-body text-body-md text-on-surface focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"} />


                <button id={"send-gate-otp-btn"} type={"button"} className={"h-11 px-4 rounded-lg border border-border bg-surface-subtle hover:bg-surface font-button text-label-md text-on-surface"}>
                  Send OTP
                </button>


              </div>


            </div>


            <div id={"gate-otp-row"} hidden>


              <label htmlFor={"gate-otp"} className={"block font-label text-label-md text-on-surface mb-1"}>
                Enter 4-Digit OTP
              </label>


              <input id={"gate-otp"} type={"text"} maxLength={4} defaultValue={"4829"} className={"w-full h-11 px-3.5 rounded-lg border border-border bg-surface font-body text-body-md text-on-surface tabular-nums focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"} />


            </div>


          </div>


          <button id={"verify-gate-btn"} type={"button"} className={"w-full h-11 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow transition-colors"}>
            
        Verify & Continue to Campaign
      
          </button>


        </div>


      </div>




      <div id={"campaign-space-modal"} hidden className={"fixed inset-0 z-50 bg-sidebar-bg/70 flex items-center justify-center p-4"}>


        <div className={"bg-surface border border-border rounded-xl max-w-[820px] w-full overflow-hidden shadow-lg"}>


          <div className={"bg-sidebar-bg text-surface px-6 py-4 flex items-center justify-between"}>


            <h2 className={"font-headline text-headline-md text-surface"}>
              Add to your media space
            </h2>


            <button id={"close-space-modal"} type={"button"} className={"text-sidebar-muted hover:text-surface"}>


              <span className={"material-symbols-outlined text-[22px]"}>
                close
              </span>


            </button>


          </div>


          <div className={"p-6 space-y-5"}>




            <div className={"grid grid-cols-1 sm:grid-cols-3 gap-3"}>


              <div>


                <label className={"block font-label text-label-sm text-on-surface-muted mb-1"}>
                  Campaign Name
                </label>


                <input id={"filter-camp-name"} type={"text"} placeholder={"Filter Campaign Name"} className={"w-full h-10 px-3 rounded-lg border border-border bg-surface-subtle font-body text-body-sm text-on-surface"} />


              </div>


              <div>


                <label className={"block font-label text-label-sm text-on-surface-muted mb-1"}>
                  Brand Name
                </label>


                <input id={"filter-brand-name"} type={"text"} placeholder={"Filter Brand Name"} className={"w-full h-10 px-3 rounded-lg border border-border bg-surface-subtle font-body text-body-sm text-on-surface"} />


              </div>


              <div>


                <label className={"block font-label text-label-sm text-on-surface-muted mb-1"}>
                  Status
                </label>


                <select id={"filter-camp-status"} className={"w-full h-10 px-3 rounded-lg border border-border bg-surface-subtle font-body text-body-sm text-on-surface"}>


                  <option value={"all"}>
                    All
                  </option>


                  <option value={"New"}>
                    New
                  </option>


                  <option value={"Planning"}>
                    Planning
                  </option>


                  <option value={"Approved"}>
                    Approved
                  </option>


                  <option value={"Scheduled"}>
                    Scheduled
                  </option>


                  <option value={"In Execution"}>
                    In Execution
                  </option>


                  <option value={"Ended"}>
                    Ended
                  </option>


                  <option value={"Completed"}>
                    Completed
                  </option>


                  <option value={"Cancelled"}>
                    Cancelled
                  </option>


                </select>


              </div>


            </div>




            <div className={"p-4 rounded-xl bg-adpinz-yellow-soft/60 border border-adpinz-yellow/50 space-y-3"}>


              <p className={"font-title text-title-md text-on-surface"}>
                Launch New Campaign
              </p>


              <div className={"grid grid-cols-1 sm:grid-cols-2 gap-3"}>


                <input id={"new-camp-name"} type={"text"} defaultValue={"Q1 Hyderabad Brand Awareness"} placeholder={"Campaign Name"} className={"h-10 px-3 rounded-lg border border-border bg-surface font-body text-body-sm text-on-surface"} />


                <input id={"new-camp-brand"} type={"text"} defaultValue={"FinEdge Wealth"} placeholder={"Brand Name"} className={"h-10 px-3 rounded-lg border border-border bg-surface font-body text-body-sm text-on-surface"} />


              </div>


            </div>




            <div id={"campaign-created-banner"} hidden className={"p-4 rounded-lg bg-success-bg text-on-success-bg flex flex-col sm:flex-row sm:items-center justify-between gap-3"}>


              <p className={"font-label text-label-md"}>
                Campaign launched! Your active campaigns dashboard is now unlocked.
              </p>


              <a href={"/campaigns"} className={"inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow shrink-0"}>


                <span>
                  Open Your Campaigns
                </span>


                <span className={"material-symbols-outlined text-[16px]"}>
                  arrow_forward
                </span>


              </a>


            </div>


            <div className={"flex items-center justify-end gap-3 pt-2 border-t border-border-subtle"}>


              <button id={"cancel-space-btn"} type={"button"} className={"h-10 px-4 rounded-lg border border-border bg-surface hover:bg-surface-subtle font-button text-label-md text-on-surface"}>
                Cancel
              </button>


              <button id={"submit-campaign-btn"} type={"button"} className={"h-10 px-5 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow inline-flex items-center gap-1.5"}>


                <span>
                  Continue to Payment
                </span>


                <span className={"material-symbols-outlined text-[18px]"}>
                  arrow_forward
                </span>


              </button>


            </div>


          </div>


        </div>


      </div>




      <div id={"payment-gateway-modal"} hidden className={"fixed inset-0 z-50 bg-sidebar-bg/75 flex items-center justify-center p-4"}>


        <div className={"bg-surface border border-border rounded-xl max-w-[560px] w-full overflow-hidden shadow-xl"}>


          <div className={"bg-sidebar-bg text-surface px-6 py-4 flex items-center justify-between gap-4"}>


            <div className={"flex items-center gap-3"}>


              <span className={"w-9 h-9 rounded-lg bg-adpinz-yellow text-on-adpinz-yellow flex items-center justify-center shrink-0"}>


                <span className={"material-symbols-outlined text-[20px]"}>
                  lock
                </span>


              </span>


              <div>


                <h2 className={"font-headline text-headline-md text-surface"}>
                  Adpinz Secure Checkout
                </h2>


                <p id={"pg-campaign-meta"} className={"font-caption text-caption text-sidebar-muted"}>
                  Q1 Hyderabad Brand Awareness · FinEdge Wealth
                </p>


              </div>


            </div>


            <button id={"close-pg-modal"} type={"button"} className={"text-sidebar-muted hover:text-surface"}>


              <span className={"material-symbols-outlined text-[22px]"}>
                close
              </span>


            </button>


          </div>


          <div className={"p-6 space-y-5"}>




            <div className={"p-4 rounded-lg bg-adpinz-yellow-soft/60 border border-adpinz-yellow/50 flex items-center justify-between gap-4"}>


              <div>


                <p className={"font-caption text-caption text-on-surface-muted uppercase tracking-wider"}>
                  Payable Amount (Incl. 18% GST)
                </p>


                <p id={"pg-payable-amount"} className={"font-display text-headline-lg text-on-surface tabular-nums mt-0.5"}>
                  ₹1,77,000
                </p>


              </div>


              <span className={"inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>


                <span className={"material-symbols-outlined text-[14px]"}>
                  verified_user
                </span>
                
            100% Escrow Protected
          
              </span>


            </div>




            <div className={"grid grid-cols-4 gap-2"} role={"tablist"}>


              <button type={"button"} data-pg-tab={"upi"} className={"pg-tab-btn h-10 px-2 rounded-lg border-2 border-adpinz-yellow bg-adpinz-yellow-soft font-label text-label-sm text-on-adpinz-yellow flex items-center justify-center gap-1.5"}>


                <span className={"material-symbols-outlined text-[16px]"}>
                  qr_code_2
                </span>


                <span>
                  UPI
                </span>


              </button>


              <button type={"button"} data-pg-tab={"card"} className={"pg-tab-btn h-10 px-2 rounded-lg border border-border bg-surface-subtle hover:bg-surface font-label text-label-sm text-on-surface flex items-center justify-center gap-1.5"}>


                <span className={"material-symbols-outlined text-[16px]"}>
                  credit_card
                </span>


                <span>
                  Card
                </span>


              </button>


              <button type={"button"} data-pg-tab={"netbanking"} className={"pg-tab-btn h-10 px-2 rounded-lg border border-border bg-surface-subtle hover:bg-surface font-label text-label-sm text-on-surface flex items-center justify-center gap-1.5"}>


                <span className={"material-symbols-outlined text-[16px]"}>
                  account_balance
                </span>


                <span>
                  NetBanking
                </span>


              </button>


              <button type={"button"} data-pg-tab={"neft"} className={"pg-tab-btn h-10 px-2 rounded-lg border border-border bg-surface-subtle hover:bg-surface font-label text-label-sm text-on-surface flex items-center justify-center gap-1.5"}>


                <span className={"material-symbols-outlined text-[16px]"}>
                  receipt_long
                </span>


                <span>
                  PO / NEFT
                </span>


              </button>


            </div>




            <div id={"pg-panel-upi"} className={"pg-panel space-y-3"}>


              <div>


                <label htmlFor={"pg-upi-id"} className={"block font-label text-label-sm text-on-surface mb-1"}>
                  Enter UPI ID / VPA
                </label>


                <input id={"pg-upi-id"} type={"text"} defaultValue={"finance@okaxis"} placeholder={"yourname@okaxis"} className={"w-full h-11 px-3.5 rounded-lg border border-border bg-surface font-body text-body-sm text-on-surface"} />


              </div>


              <div className={"grid grid-cols-4 gap-2 pt-1"}>


                <button type={"button"} className={"pg-upi-app h-9 rounded-lg border border-border bg-surface-subtle hover:border-adpinz-yellow font-label text-caption text-on-surface"}>
                  GPay
                </button>


                <button type={"button"} className={"pg-upi-app h-9 rounded-lg border border-border bg-surface-subtle hover:border-adpinz-yellow font-label text-caption text-on-surface"}>
                  PhonePe
                </button>


                <button type={"button"} className={"pg-upi-app h-9 rounded-lg border border-border bg-surface-subtle hover:border-adpinz-yellow font-label text-caption text-on-surface"}>
                  Paytm
                </button>


                <button type={"button"} className={"pg-upi-app h-9 rounded-lg border border-border bg-surface-subtle hover:border-adpinz-yellow font-label text-caption text-on-surface"}>
                  BHIM
                </button>


              </div>


            </div>




            <div id={"pg-panel-card"} hidden className={"pg-panel space-y-3"}>


              <div>


                <label htmlFor={"pg-card-num"} className={"block font-label text-label-sm text-on-surface mb-1"}>
                  Card Number
                </label>


                <input id={"pg-card-num"} type={"text"} defaultValue={"4532 •••• •••• 8841"} className={"w-full h-11 px-3.5 rounded-lg border border-border bg-surface font-body text-body-sm text-on-surface tabular-nums"} />


              </div>


              <div className={"grid grid-cols-2 gap-3"}>


                <div>


                  <label htmlFor={"pg-card-exp"} className={"block font-label text-label-sm text-on-surface mb-1"}>
                    Expiry (MM/YY)
                  </label>


                  <input id={"pg-card-exp"} type={"text"} defaultValue={"08/29"} className={"w-full h-11 px-3.5 rounded-lg border border-border bg-surface font-body text-body-sm text-on-surface tabular-nums"} />


                </div>


                <div>


                  <label htmlFor={"pg-card-cvv"} className={"block font-label text-label-sm text-on-surface mb-1"}>
                    CVV
                  </label>


                  <input id={"pg-card-cvv"} type={"password"} defaultValue={"842"} maxLength={4} className={"w-full h-11 px-3.5 rounded-lg border border-border bg-surface font-body text-body-sm text-on-surface tabular-nums"} />


                </div>


              </div>


            </div>




            <div id={"pg-panel-netbanking"} hidden className={"pg-panel space-y-3"}>


              <label htmlFor={"pg-bank-select"} className={"block font-label text-label-sm text-on-surface mb-1"}>
                Select Corporate / Retail Bank
              </label>


              <select id={"pg-bank-select"} className={"w-full h-11 px-3.5 rounded-lg border border-border bg-surface font-body text-body-sm text-on-surface"}>


                <option value={"HDFC Bank"}>
                  HDFC Bank
                </option>


                <option value={"ICICI Bank"}>
                  ICICI Bank
                </option>


                <option value={"State Bank of India"}>
                  State Bank of India
                </option>


                <option value={"Axis Bank"}>
                  Axis Bank
                </option>


                <option value={"Kotak Mahindra Bank"}>
                  Kotak Mahindra Bank
                </option>


              </select>


            </div>




            <div id={"pg-panel-neft"} hidden className={"pg-panel space-y-3"}>


              <div className={"grid grid-cols-1 sm:grid-cols-2 gap-3"}>


                <div>


                  <label htmlFor={"pg-gstin"} className={"block font-label text-label-sm text-on-surface mb-1"}>
                    Company GSTIN
                  </label>


                  <input id={"pg-gstin"} type={"text"} defaultValue={"36AABCF4821M1Z9"} className={"w-full h-11 px-3.5 rounded-lg border border-border bg-surface font-body text-body-sm text-on-surface uppercase"} />


                </div>


                <div>


                  <label htmlFor={"pg-po-num"} className={"block font-label text-label-sm text-on-surface mb-1"}>
                    PO / UTR Reference
                  </label>


                  <input id={"pg-po-num"} type={"text"} defaultValue={"PO-2027-FIN-091"} className={"w-full h-11 px-3.5 rounded-lg border border-border bg-surface font-body text-body-sm text-on-surface"} />


                </div>


              </div>


            </div>


            <div className={"flex items-center justify-between gap-3 pt-2 border-t border-border-subtle"}>


              <button id={"back-to-space-btn"} type={"button"} className={"h-11 px-4 rounded-lg border border-border bg-surface hover:bg-surface-subtle font-button text-label-md text-on-surface"}>
                Back
              </button>


              <button id={"confirm-payment-btn"} type={"button"} className={"flex-1 h-11 px-5 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow shadow-sm transition-colors inline-flex items-center justify-center gap-2"}>


                <span className={"material-symbols-outlined text-[18px]"}>
                  verified_user
                </span>


                <span id={"confirm-payment-label"}>
                  Pay ₹1,77,000 Securely
                </span>


              </button>


            </div>


          </div>


        </div>


      </div>




      <div id={"payment-success-modal"} hidden className={"fixed inset-0 z-50 bg-sidebar-bg/75 flex items-center justify-center p-4"}>


        <div className={"bg-surface border border-border rounded-xl max-w-[500px] w-full p-6 space-y-5 shadow-xl text-center"}>


          <div className={"w-16 h-16 mx-auto rounded-full bg-success-bg text-on-success-bg flex items-center justify-center"}>


            <span className={"material-symbols-outlined text-[36px]"} style={{"fontVariationSettings":"'FILL' 1"}}>
              check_circle
            </span>


          </div>


          <div className={"space-y-1.5"}>


            <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-caption"}>
              Booking Confirmed
            </span>


            <h2 className={"font-display text-headline-lg text-on-surface"}>
              Payment Successful!
            </h2>


            <p className={"font-body text-body-sm text-on-surface-muted"}>
              Your media slots are locked and your campaign is now live in Your Campaigns.
            </p>


          </div>


          <div className={"bg-surface-subtle border border-border rounded-xl p-4 text-left space-y-2.5 font-body text-body-sm"}>


            <div className={"flex items-center justify-between"}>


              <span className={"text-on-surface-muted"}>
                Transaction ID
              </span>


              <span id={"ps-tx-id"} className={"font-mono font-medium text-on-surface tabular-nums"}>
                TXN-ADP-894210
              </span>


            </div>


            <div className={"flex items-center justify-between"}>


              <span className={"text-on-surface-muted"}>
                GST Invoice No.
              </span>


              <span id={"ps-inv-id"} className={"font-mono font-medium text-on-surface tabular-nums"}>
                INV-2027-4418
              </span>


            </div>


            <div className={"flex items-center justify-between"}>


              <span className={"text-on-surface-muted"}>
                Campaign
              </span>


              <span id={"ps-camp-name"} className={"font-medium text-on-surface"}>
                Q1 Hyderabad Brand Awareness
              </span>


            </div>


            <div className={"flex items-center justify-between"}>


              <span className={"text-on-surface-muted"}>
                Payment Method
              </span>


              <span id={"ps-method"} className={"font-medium text-on-surface"}>
                UPI Instant
              </span>


            </div>


            <div className={"pt-2 border-t border-border flex items-center justify-between"}>


              <span className={"font-label text-label-md text-on-surface"}>
                Amount Paid
              </span>


              <span id={"ps-amount"} className={"font-headline text-headline-md text-success tabular-nums"}>
                ₹1,77,000
              </span>


            </div>


          </div>


          <div className={"flex flex-col sm:flex-row gap-3 pt-1"}>


            <a href={"/campaigns"} className={"flex-1 h-11 px-5 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow inline-flex items-center justify-center gap-2 transition-colors"}>


              <span>
                Open Your Campaigns
              </span>


              <span className={"material-symbols-outlined text-[18px]"}>
                arrow_forward
              </span>


            </a>


            <a href={"/services"} className={"h-11 px-4 rounded-lg border border-border bg-surface hover:bg-surface-subtle font-button text-label-md text-on-surface inline-flex items-center justify-center transition-colors"}>
              
          Browse More Media
        
            </a>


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
