/* eslint-disable */
export function HoardingEditScreen() {
  return (
    <div className="bg-canvas-bg text-on-surface font-body antialiased">


      <div className={"min-h-screen flex relative"}>




        <div id={"sidebar-backdrop"} className={"fixed inset-0 bg-sidebar-bg/50 z-30 lg:hidden hidden"} aria-hidden={"true"} />




        <aside id={"app-sidebar"} className={"fixed lg:sticky inset-y-0 left-0 z-40 w-[248px] shrink-0 bg-sidebar-bg text-sidebar-text h-screen flex flex-col border-r border-sidebar-border transition-transform duration-surface-enter -translate-x-full lg:translate-x-0 lg:top-0 max-h-screen overflow-hidden"} aria-label={"Primary Sidebar"}>


          <div className={"px-5 pt-5 pb-4 border-b border-sidebar-border"}>


            <a href={"/provider/dashboard"} className={"inline-flex items-center gap-1 group focus-visible:outline-none"}>


              <span className={"font-headline text-headline-lg text-adpinz-yellow tracking-tight"}>
                adpinz
              </span>


              <span className={"font-label text-caption text-adpinz-yellow"} aria-hidden={"true"}>
                ®
              </span>


            </a>


            <p className={"font-label text-label-sm text-sidebar-muted mt-1"} data-design-text-token={"label-sm"}>
              Service Provider Dashboard
            </p>


          </div>


          <nav className={"flex-1 px-3 py-4 overflow-y-auto space-y-2"} aria-label={"Main Navigation"}>


            <a href={"/provider/dashboard"} className={"flex items-center gap-2.5 px-3 py-2.5 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


              <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                home
              </span>


              <span data-design-text-token={"label-lg"}>
                Dashboard
              </span>


            </a>


            <div className={"pt-3 pb-1 px-3"}>


              <span className={"font-label text-label-sm text-sidebar-muted"} data-design-text-token={"label-sm"}>
                Advertising Services
              </span>


            </div>




            <div className={"space-y-1"}>


              <button type={"button"} data-nav-group={"indoor"} aria-expanded={"false"} className={"w-full flex items-center justify-between px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>


                <span className={"flex items-center gap-2.5"}>


                  <span className={"material-symbols-outlined text-[20px] text-adpinz-yellow"} aria-hidden={"true"}>
                    apartment
                  </span>


                  <span className={"font-label text-label-lg"} data-design-text-token={"label-lg"}>
                    Indoor
                  </span>


                </span>


                <span className={"material-symbols-outlined text-[18px] text-sidebar-muted transition-transform duration-state-change"} style={{"transform":"rotate(-90deg)"}} data-chevron={""} aria-hidden={"true"}>
                  expand_more
                </span>


              </button>


              <ul data-nav-list={"indoor"} hidden className={"pl-8 pr-2 space-y-1"}>


                <li>
                  <a href={"/provider/hoardings?service=Mall%20Advertising"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Mall Advertising
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=Cinema%20Advertising"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Cinema Advertising
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=Retail%20Branding"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Retail Branding
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=Lift%20Advertising"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Lift Advertising
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=Office%20Branding"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Office Branding
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=Airport%20Advertising"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Airport Advertising
                    </span>
                  </a>
                </li>


              </ul>


            </div>




            <div className={"space-y-1"}>


              <button type={"button"} data-nav-group={"outdoor"} aria-expanded={"true"} className={"w-full flex items-center justify-between px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>


                <span className={"flex items-center gap-2.5"}>


                  <span className={"material-symbols-outlined text-[20px] text-adpinz-yellow"} aria-hidden={"true"}>
                    featured_video
                  </span>


                  <span className={"font-label text-label-lg"} data-design-text-token={"label-lg"}>
                    Outdoor
                  </span>


                </span>


                <span className={"material-symbols-outlined text-[18px] text-sidebar-muted transition-transform duration-state-change"} data-chevron={""} aria-hidden={"true"}>
                  expand_more
                </span>


              </button>


              <ul data-nav-list={"outdoor"} className={"pl-5 pr-1 space-y-1"}>


                <li>


                  <a href={"/provider/hoardings?service=Hoardings%20%26%20Billboards"} className={"flex items-center gap-2 py-2 px-3 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-md transition-colors duration-state-change"}>


                    <span className={"w-1.5 h-1.5 rounded-full bg-on-adpinz-yellow shrink-0"} />


                    <span data-design-text-token={"label-md"}>
                      Hoardings & Billboards
                    </span>


                  </a>


                </li>


                <li>
                  <a href={"/provider/hoardings?service=Unipoles"} className={"flex items-center gap-2 py-1.5 px-3 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Unipoles
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=Bus%20Shelters"} className={"flex items-center gap-2 py-1.5 px-3 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Bus Shelters
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=Transit%20Media"} className={"flex items-center gap-2 py-1.5 px-3 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Transit Media
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=LED%20Billboards%20(DOOH)"} className={"flex items-center gap-2 py-1.5 px-3 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      LED Billboards (DOOH)
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=Wall%20Branding"} className={"flex items-center gap-2 py-1.5 px-3 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Wall Branding
                    </span>
                  </a>
                </li>


              </ul>


            </div>




            <div className={"space-y-1"}>


              <button type={"button"} data-nav-group={"digital"} aria-expanded={"false"} className={"w-full flex items-center justify-between px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>


                <span className={"flex items-center gap-2.5"}>


                  <span className={"material-symbols-outlined text-[20px] text-adpinz-yellow"} aria-hidden={"true"}>
                    laptop_mac
                  </span>


                  <span className={"font-label text-label-lg"} data-design-text-token={"label-lg"}>
                    Digital
                  </span>


                </span>


                <span className={"material-symbols-outlined text-[18px] text-sidebar-muted transition-transform duration-state-change"} style={{"transform":"rotate(-90deg)"}} data-chevron={""} aria-hidden={"true"}>
                  expand_more
                </span>


              </button>


              <ul data-nav-list={"digital"} hidden className={"pl-8 pr-2 space-y-1"}>


                <li>
                  <a href={"/provider/hoardings?service=Social%20Media%20Ads"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Social Media Ads
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=Google%20Ads"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Google Ads
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=YouTube%20Advertising"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      YouTube Advertising
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=Influencer%20Marketing"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Influencer Marketing
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=OTT%20Advertising"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      OTT Advertising
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=Website%20Banner%20Ads"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Website Banner Ads
                    </span>
                  </a>
                </li>


              </ul>


            </div>




            <div className={"pt-3 mt-3 border-t border-sidebar-border space-y-1.5"}>


              <div className={"px-3 pb-1"}>


                <span className={"font-label text-label-sm text-sidebar-muted"} data-design-text-token={"label-sm"}>
                  Operations & Channels
                </span>


              </div>


              <a href={"/provider/hoardings"} className={"flex items-center gap-2.5 px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                  layers
                </span>


                <span data-design-text-token={"label-lg"}>
                  My Inventory
                </span>


              </a>


              <a href={"/provider/calendar"} className={"flex items-center gap-2.5 px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                  date_range
                </span>


                <span data-design-text-token={"label-lg"}>
                  Availability Calendar
                </span>


              </a>


              <a href={"/provider/bookings"} className={"flex items-center gap-2.5 px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                  event_available
                </span>


                <span data-design-text-token={"label-lg"}>
                  Bookings
                </span>


              </a>


              <a href={"/provider/partners"} className={"flex items-center justify-between px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"flex items-center gap-2.5"}>


                  <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                    handshake
                  </span>


                  <span data-design-text-token={"label-lg"}>
                    Partners & Access
                  </span>


                </span>


                <span className={"px-2 py-0.5 rounded-full bg-sidebar-surface text-adpinz-yellow font-label text-label-sm tabular-nums"} data-design-text-token={"label-sm"}>
                  08
                </span>


              </a>


              <a href={"/provider/enquiries-quotations"} className={"flex items-center justify-between px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"flex items-center gap-2.5"}>


                  <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                    mail
                  </span>


                  <span data-design-text-token={"label-lg"}>
                    Enquiries
                  </span>


                </span>


                <span className={"px-2 py-0.5 rounded-full bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-sm tabular-nums"} data-design-text-token={"label-sm"}>
                  12
                </span>


              </a>


              <a href={"/provider/enquiries-quotations"} className={"flex items-center gap-2.5 px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                  description
                </span>


                <span data-design-text-token={"label-lg"}>
                  Quotations
                </span>


              </a>


              <a href={"/provider/customers"} className={"flex items-center gap-2.5 px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                  groups
                </span>


                <span data-design-text-token={"label-lg"}>
                  Customers
                </span>


              </a>


              <a href={"/provider/campaigns"} className={"flex items-center gap-2.5 px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                  campaign
                </span>


                <span data-design-text-token={"label-lg"}>
                  Campaigns & Proof
                </span>


              </a>


              <a href={"/provider/payments"} className={"flex items-center gap-2.5 px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                  receipt_long
                </span>


                <span data-design-text-token={"label-lg"}>
                  Payments & Invoices
                </span>


              </a>


              <a href={"/provider/reports"} className={"flex items-center gap-2.5 px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                  bar_chart
                </span>


                <span data-design-text-token={"label-lg"}>
                  Reports & Analytics
                </span>


              </a>


              <a href={"/provider/integrations"} className={"flex items-center gap-2.5 px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                  sync
                </span>


                <span data-design-text-token={"label-lg"}>
                  Integrations
                </span>


              </a>


              <a href={"/provider/business-profile"} className={"flex items-center gap-2.5 px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                  business
                </span>


                <span data-design-text-token={"label-lg"}>
                  Business Profile
                </span>


              </a>


              <a href={"/provider/master-data"} className={"flex items-center justify-between px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"flex items-center gap-2.5"}>


                  <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                    tune
                  </span>


                  <span data-design-text-token={"label-lg"}>
                    Master Data
                  </span>


                </span>


                <span className={"px-2 py-0.5 rounded-full bg-sidebar-surface text-sidebar-text font-label text-label-sm tabular-nums"} data-design-text-token={"label-sm"}>
                  16
                </span>


              </a>


              <a href={"/provider/settings"} className={"flex items-center gap-2.5 px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                  settings
                </span>


                <span data-design-text-token={"label-lg"}>
                  Settings
                </span>


              </a>


            </div>


          </nav>


        </aside>




        <div className={"flex-1 flex flex-col min-w-0"}>




          <header className={"min-h-[72px] bg-surface border-b border-border px-page-margin flex items-center justify-between gap-4 sticky top-0 z-20"}>


            <div className={"flex items-center gap-3 min-w-0"}>


              <button id={"sidebar-toggle"} type={"button"} aria-label={"Toggle navigation"} className={"inline-flex items-center justify-center w-10 h-10 rounded hover:bg-surface-subtle text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface shrink-0"}>


                <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>
                  menu
                </span>


              </button>


              <nav aria-label={"Breadcrumb"} className={"flex items-center gap-2 min-w-0"}>


                <a href={"/provider/hoardings"} className={"font-body text-title-md text-on-surface-muted hover:text-on-surface whitespace-nowrap transition-colors duration-state-change"} data-design-text-token={"title-md"}>
                  Hoardings
                </a>


                <span className={"material-symbols-outlined text-[18px] text-on-surface-muted shrink-0"} aria-hidden={"true"}>
                  chevron_right
                </span>


                <h1 className={"font-headline text-headline-md text-on-surface whitespace-nowrap truncate"} data-design-text-token={"headline-md"}>
                  Edit Listing
                </h1>


              </nav>


            </div>


            <div className={"flex items-center gap-4 shrink-0"}>


              <a href={"/provider/hoardings/new"} data-component-id={"button-with-icon"} data-component-type={"button"} data-component-variant={"with-icon"} className={"inline-flex items-center justify-center gap-2 h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface focus-visible:ring-offset-2 whitespace-nowrap"}>


                <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                  add
                </span>


                <span data-design-text-token={"button-md"}>
                  Add New Service
                </span>


              </a>


              <button data-component-id={"button-icon"} data-component-type={"button"} data-component-variant={"icon"} type={"button"} aria-label={"Notifications"} className={"relative inline-flex items-center justify-center w-10 h-10 rounded bg-surface hover:bg-surface-subtle text-on-surface border border-border transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface shrink-0"}>


                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                  notifications
                </span>


                <span className={"absolute top-2 right-2 w-2 h-2 rounded-full bg-danger ring-2 ring-surface"} aria-hidden={"true"} />


              </button>


              <div className={"hidden sm:block h-7 w-px bg-border"} aria-hidden={"true"} />


              <button type={"button"} className={"flex items-center gap-3 py-1 px-1.5 rounded hover:bg-surface-subtle transition-colors duration-state-change text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface shrink-0"}>


                <span className={"w-9 h-9 rounded-full bg-sidebar-bg text-adpinz-yellow inline-flex items-center justify-center font-label text-label-sm shrink-0"}>
                  AP
                </span>


                <span className={"hidden md:flex flex-col"}>


                  <span className={"font-title text-title-md text-on-surface leading-tight whitespace-nowrap"} data-design-text-token={"title-md"}>
                    ABC Media Solutions
                  </span>


                  <span className={"font-body text-body-sm text-on-surface-muted leading-tight whitespace-nowrap"} data-design-text-token={"body-sm"}>
                    Service Provider
                  </span>


                </span>


                <span className={"material-symbols-outlined text-[18px] text-on-surface-muted hidden md:inline-block"} aria-hidden={"true"}>
                  keyboard_arrow_down
                </span>


              </button>


            </div>


          </header>




          <main className={"flex-1 p-page-margin space-y-gutter-lg max-w-[1600px] w-full mx-auto"}>




            <section className={"rounded-xl border border-border bg-gradient-to-r from-adpinz-yellow-soft via-adpinz-yellow-soft to-surface px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"} aria-label={"Edit Hoarding Listing Header"}>


              <div className={"flex flex-wrap items-center gap-3"}>


                <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                  Edit Listing
                </h2>


                <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm tabular-nums"} data-design-text-token={"label-sm"}>
                  ID: HD-001
                </span>


                <span className={"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>


                  <span className={"w-1.5 h-1.5 rounded-full bg-success"} />


                  <span>
                    Live on Marketplace
                  </span>


                </span>


              </div>


              <div className={"flex flex-wrap items-center gap-3 shrink-0"}>


                <a href={"/provider/hoardings"} className={"inline-flex items-center justify-center gap-2 h-10 px-4 rounded bg-surface hover:bg-surface-subtle text-on-surface border border-border font-button text-button-md transition-colors duration-state-change whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    arrow_back
                  </span>


                  <span data-design-text-token={"button-md"}>
                    Back to Inventory
                  </span>


                </a>


              </div>


            </section>




            <form id={"edit-hoarding-form"} className={"space-y-gutter-lg"}>


              <div className={"grid grid-cols-1 xl:grid-cols-12 gap-gutter-md items-start"}>




                <div className={"xl:col-span-5 space-y-gutter-md"}>




                  <section className={"bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-4"}>


                    <div className={"flex items-center gap-2.5 pb-3 border-b border-border-subtle"}>


                      <span className={"w-8 h-8 rounded bg-adpinz-yellow-soft text-on-warning-bg inline-flex items-center justify-center"}>


                        <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                          description
                        </span>


                      </span>


                      <h3 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                        Listing Details
                      </h3>


                    </div>


                    <div className={"space-y-1.5"}>


                      <label htmlFor={"ad-type"} className={"block font-label text-label-md text-on-surface"}>
                        Ad Type 
                        <span className={"text-danger"}>
                          *
                        </span>
                      </label>


                      <select id={"ad-type"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-md text-on-surface focus:border-on-surface focus:ring-0"}>


                        <option>
                          Hoarding / Billboard
                        </option>


                        <option>
                          Unipole
                        </option>


                        <option>
                          LED Billboard (DOOH)
                        </option>


                      </select>


                    </div>


                    <div className={"space-y-1.5"}>


                      <label htmlFor={"listing-title"} className={"block font-label text-label-md text-on-surface"}>
                        Listing Title 
                        <span className={"text-danger"}>
                          *
                        </span>
                      </label>


                      <input id={"listing-title"} type={"text"} defaultValue={"Hoarding – Necklace Road"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-md text-on-surface focus:border-on-surface focus:ring-0"} />


                    </div>


                    <div className={"space-y-1.5"}>


                      <label htmlFor={"listing-description"} className={"block font-label text-label-md text-on-surface"}>
                        Description 
                        <span className={"text-danger"}>
                          *
                        </span>
                      </label>


                      <textarea id={"listing-description"} rows={4} maxLength={300} className={"w-full rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"} defaultValue={"Prime hoarding site on Necklace Road with high traffic, excellent visibility and strong brand exposure. Ideal for product launches, brand awareness and city-wide campaigns."} />


                      <p id={"desc-counter"} className={"text-right font-body text-body-sm text-on-surface-muted tabular-nums"} data-design-text-token={"body-sm"}>
                        175 / 300
                      </p>


                    </div>


                  </section>




                  <section className={"bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-4"}>


                    <div className={"flex items-center gap-2.5 pb-3 border-b border-border-subtle"}>


                      <span className={"w-8 h-8 rounded bg-adpinz-yellow-soft text-on-warning-bg inline-flex items-center justify-center"}>


                        <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                          location_on
                        </span>


                      </span>


                      <h3 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                        Location Details
                      </h3>


                    </div>


                    <div className={"grid grid-cols-1 sm:grid-cols-2 gap-4"}>


                      <div className={"space-y-1.5"}>


                        <label htmlFor={"loc-state"} className={"block font-label text-label-md text-on-surface"}>
                          State 
                          <span className={"text-danger"}>
                            *
                          </span>
                        </label>


                        <select id={"loc-state"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-md text-on-surface focus:border-on-surface focus:ring-0"}>


                          <option>
                            Telangana
                          </option>


                          <option>
                            Karnataka
                          </option>


                          <option>
                            Maharashtra
                          </option>


                          <option>
                            Tamil Nadu
                          </option>


                        </select>


                      </div>


                      <div className={"space-y-1.5"}>


                        <label htmlFor={"loc-city"} className={"block font-label text-label-md text-on-surface"}>
                          City 
                          <span className={"text-danger"}>
                            *
                          </span>
                        </label>


                        <select id={"loc-city"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-md text-on-surface focus:border-on-surface focus:ring-0"}>


                          <option>
                            Hyderabad
                          </option>


                          <option>
                            Warangal
                          </option>


                          <option>
                            Secunderabad
                          </option>


                        </select>


                      </div>


                      <div className={"space-y-1.5"}>


                        <label htmlFor={"loc-area"} className={"block font-label text-label-md text-on-surface"}>
                          Area / Landmark 
                          <span className={"text-danger"}>
                            *
                          </span>
                        </label>


                        <input id={"loc-area"} type={"text"} defaultValue={"Necklace Road"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-md text-on-surface focus:border-on-surface focus:ring-0"} />


                      </div>


                      <div className={"space-y-1.5"}>


                        <label htmlFor={"loc-pin"} className={"block font-label text-label-md text-on-surface"}>
                          Pin Code 
                          <span className={"text-danger"}>
                            *
                          </span>
                        </label>


                        <input id={"loc-pin"} type={"text"} defaultValue={"500004"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-md text-on-surface tabular-nums focus:border-on-surface focus:ring-0"} />


                      </div>


                    </div>


                  </section>




                  <section className={"bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-4"}>


                    <div className={"flex items-center gap-2.5 pb-3 border-b border-border-subtle"}>


                      <span className={"w-8 h-8 rounded bg-adpinz-yellow-soft text-on-warning-bg inline-flex items-center justify-center"}>


                        <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                          layers
                        </span>


                      </span>


                      <h3 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                        Hoarding Specifications
                      </h3>


                    </div>


                    <div className={"grid grid-cols-1 sm:grid-cols-2 gap-4"}>


                      <div className={"space-y-1.5"}>


                        <label htmlFor={"spec-size"} className={"block font-label text-label-md text-on-surface"}>
                          Size (W x H) 
                          <span className={"text-danger"}>
                            *
                          </span>
                        </label>


                        <select id={"spec-size"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-md text-on-surface focus:border-on-surface focus:ring-0"}>


                          <option>
                            60 ft x 20 ft
                          </option>


                          <option>
                            50 ft x 20 ft
                          </option>


                          <option>
                            40 ft x 15 ft
                          </option>


                          <option>
                            30 ft x 10 ft
                          </option>


                        </select>


                      </div>


                      <div className={"space-y-1.5"}>


                        <label htmlFor={"spec-media"} className={"block font-label text-label-md text-on-surface"}>
                          Media Type 
                          <span className={"text-danger"}>
                            *
                          </span>
                        </label>


                        <select id={"spec-media"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-md text-on-surface focus:border-on-surface focus:ring-0"}>


                          <option>
                            Static
                          </option>


                          <option>
                            Digital (DOOH)
                          </option>


                        </select>


                      </div>


                      <div className={"space-y-1.5"}>


                        <label htmlFor={"spec-facing"} className={"block font-label text-label-md text-on-surface"}>
                          Facing / Direction
                        </label>


                        <select id={"spec-facing"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-md text-on-surface focus:border-on-surface focus:ring-0"}>


                          <option>
                            Towards Tank Bund
                          </option>


                          <option>
                            Towards Khairatabad
                          </option>


                          <option>
                            Both Sides
                          </option>


                        </select>


                      </div>


                      <div className={"space-y-1.5"}>


                        <label htmlFor={"spec-illumination"} className={"block font-label text-label-md text-on-surface"}>
                          Illumination
                        </label>


                        <select id={"spec-illumination"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-md text-on-surface focus:border-on-surface focus:ring-0"}>


                          <option>
                            Backlit (Night Visibility)
                          </option>


                          <option>
                            Frontlit (Floodlights)
                          </option>


                          <option>
                            Non-lit
                          </option>


                        </select>


                      </div>


                    </div>


                  </section>


                </div>




                <div className={"xl:col-span-7 space-y-gutter-md"}>




                  <section className={"bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-4"}>


                    <div className={"flex items-center gap-3 pb-3 border-b border-border-subtle"}>


                      <span className={"w-8 h-8 rounded bg-adpinz-yellow-soft text-on-warning-bg inline-flex items-center justify-center shrink-0"}>


                        <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                          photo_library
                        </span>


                      </span>


                      <h3 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                        Site Media
                      </h3>


                    </div>


                    <div className={"grid grid-cols-2 sm:grid-cols-4 gap-3"}>


                      <div className={"relative rounded overflow-hidden border border-border h-32 group"}>


                        <img src={"/images/hoarding_necklace_road.jpg"} alt={"Daytime hoarding view"} className={"w-full h-full object-cover"} data-stitch-original-src={"ee8e067f0a34e193===../../images/hoarding_necklace_road.jpg"} />


                        <button type={"button"} aria-label={"Remove image 1"} className={"absolute top-2 right-2 w-7 h-7 rounded bg-surface/95 border border-border text-danger inline-flex items-center justify-center shadow-sm hover:bg-surface"}>


                          <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                            delete
                          </span>


                        </button>


                      </div>


                      <div className={"relative rounded overflow-hidden border border-border h-32 group"}>


                        <img src={"/images/hoarding_hitech_city.jpg"} alt={"Angle hoarding view"} className={"w-full h-full object-cover"} data-stitch-original-src={"7686a11bdaaeb9c1===../../images/hoarding_hitech_city.jpg"} />


                        <button type={"button"} aria-label={"Remove image 2"} className={"absolute top-2 right-2 w-7 h-7 rounded bg-surface/95 border border-border text-danger inline-flex items-center justify-center shadow-sm hover:bg-surface"}>


                          <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                            delete
                          </span>


                        </button>


                      </div>


                      <div className={"relative rounded overflow-hidden border border-border h-32 group"}>


                        <img src={"/images/hoarding_night_backlit.jpg"} alt={"Night backlit hoarding view"} className={"w-full h-full object-cover"} data-stitch-original-src={"39d4e1061198379d===../../images/hoarding_night_backlit.jpg"} />


                        <button type={"button"} aria-label={"Remove image 3"} className={"absolute top-2 right-2 w-7 h-7 rounded bg-surface/95 border border-border text-danger inline-flex items-center justify-center shadow-sm hover:bg-surface"}>


                          <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                            delete
                          </span>


                        </button>


                      </div>


                      <label className={"h-32 rounded border-2 border-dashed border-border bg-surface-subtle hover:border-on-surface-muted transition-colors duration-state-change flex flex-col items-center justify-center text-center p-3 cursor-pointer"}>


                        <span className={"material-symbols-outlined text-[24px] text-on-surface-muted mb-1"} aria-hidden={"true"}>
                          cloud_upload
                        </span>


                        <span className={"font-label text-label-sm text-on-surface"} data-design-text-token={"label-sm"}>
                          Add Photos / Videos
                        </span>


                        <span className={"font-body text-caption text-on-surface-muted mt-0.5"} data-design-text-token={"caption"}>
                          JPG, PNG, MP4 (Max 50 MB)
                        </span>


                        <input type={"file"} multiple accept={"image/*,video/mp4"} className={"sr-only"} />


                      </label>


                    </div>


                  </section>




                  <section className={"bg-surface border border-adpinz-yellow rounded-md p-card-pad shadow-sm space-y-4"}>


                    <div className={"flex items-center gap-3 pb-3 border-b border-border-subtle"}>


                      <span className={"w-8 h-8 rounded bg-adpinz-yellow-soft text-on-warning-bg inline-flex items-center justify-center shrink-0"}>


                        <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                          star
                        </span>


                      </span>


                      <h3 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                        Property Highlights / Key Metrics
                      </h3>


                    </div>


                    <div className={"grid grid-cols-1 sm:grid-cols-2 gap-3"}>


                      <div className={"rounded-md bg-adpinz-yellow-soft/60 border border-adpinz-yellow-tint p-3 space-y-2"}>


                        <label htmlFor={"metric-traffic"} className={"flex items-center gap-2 font-label text-label-md text-on-surface"}>


                          <span className={"material-symbols-outlined text-[18px] text-on-warning-bg"} aria-hidden={"true"}>
                            directions_car
                          </span>


                          <span>
                            Traffic 
                            <span className={"text-danger"}>
                              *
                            </span>
                          </span>


                        </label>


                        <div className={"flex items-center gap-1.5"}>


                          <input id={"metric-traffic"} type={"text"} defaultValue={"2,50,000"} className={"w-full min-w-0 h-9 px-2 rounded border-border bg-surface font-body text-body-sm text-on-surface tabular-nums focus:border-on-surface focus:ring-0"} />


                          <select aria-label={"Traffic unit"} className={"w-[96px] h-9 px-1.5 rounded border-border bg-surface font-body text-caption text-on-surface focus:border-on-surface focus:ring-0 shrink-0"}>


                            <option>
                              Vehicles/Day
                            </option>


                            <option>
                              Vehicles/Hr
                            </option>


                          </select>


                        </div>


                      </div>


                      <div className={"rounded-md bg-adpinz-yellow-soft/60 border border-adpinz-yellow-tint p-3 space-y-2"}>


                        <label htmlFor={"metric-views"} className={"flex items-center gap-2 font-label text-label-md text-on-surface"}>


                          <span className={"material-symbols-outlined text-[18px] text-on-warning-bg"} aria-hidden={"true"}>
                            visibility
                          </span>


                          <span>
                            Views / Impressions 
                            <span className={"text-danger"}>
                              *
                            </span>
                          </span>


                        </label>


                        <div className={"flex items-center gap-1.5"}>


                          <input id={"metric-views"} type={"text"} defaultValue={"5,00,000"} className={"w-full min-w-0 h-9 px-2 rounded border-border bg-surface font-body text-body-sm text-on-surface tabular-nums focus:border-on-surface focus:ring-0"} />


                          <select aria-label={"Impressions frequency"} className={"w-20 h-9 px-1.5 rounded border-border bg-surface font-body text-caption text-on-surface focus:border-on-surface focus:ring-0 shrink-0"}>


                            <option>
                              Daily
                            </option>


                            <option>
                              Weekly
                            </option>


                            <option>
                              Monthly
                            </option>


                          </select>


                        </div>


                      </div>


                      <div className={"rounded-md bg-adpinz-yellow-soft/60 border border-adpinz-yellow-tint p-3 space-y-2"}>


                        <label htmlFor={"metric-density"} className={"flex items-center gap-2 font-label text-label-md text-on-surface"}>


                          <span className={"material-symbols-outlined text-[18px] text-on-warning-bg"} aria-hidden={"true"}>
                            groups
                          </span>


                          <span>
                            Population Density 
                            <span className={"text-danger"}>
                              *
                            </span>
                          </span>


                        </label>


                        <select id={"metric-density"} className={"w-full h-9 px-2.5 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                          <option>
                            High
                          </option>


                          <option>
                            Very High
                          </option>


                          <option>
                            Medium
                          </option>


                        </select>


                      </div>


                      <div className={"rounded-md bg-adpinz-yellow-soft/60 border border-adpinz-yellow-tint p-3 space-y-2"}>


                        <label htmlFor={"metric-visibility"} className={"flex items-center gap-2 font-label text-label-md text-on-surface"}>


                          <span className={"material-symbols-outlined text-[18px] text-on-warning-bg"} aria-hidden={"true"}>
                            center_focus_strong
                          </span>


                          <span>
                            Visibility 
                            <span className={"text-danger"}>
                              *
                            </span>
                          </span>


                        </label>


                        <select id={"metric-visibility"} className={"w-full h-9 px-2.5 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                          <option>
                            Excellent
                          </option>


                          <option>
                            Prime (Unobstructed)
                          </option>


                          <option>
                            Good
                          </option>


                        </select>


                      </div>


                      <div className={"rounded-md bg-adpinz-yellow-soft/60 border border-adpinz-yellow-tint p-3 space-y-2"}>


                        <label htmlFor={"metric-surroundings"} className={"flex items-center gap-2 font-label text-label-md text-on-surface"}>


                          <span className={"material-symbols-outlined text-[18px] text-on-warning-bg"} aria-hidden={"true"}>
                            location_on
                          </span>


                          <span>
                            Surroundings 
                            <span className={"text-danger"}>
                              *
                            </span>
                          </span>


                        </label>


                        <input id={"metric-surroundings"} type={"text"} defaultValue={"Hotels, Malls"} className={"w-full h-9 px-2.5 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"} />


                      </div>


                      <div className={"rounded-md bg-adpinz-yellow-soft/60 border border-adpinz-yellow-tint p-3 space-y-2"}>


                        <label htmlFor={"metric-exposure"} className={"flex items-center gap-2 font-label text-label-md text-on-surface"}>


                          <span className={"material-symbols-outlined text-[18px] text-on-warning-bg"} aria-hidden={"true"}>
                            trending_up
                          </span>


                          <span>
                            Brand Exposure 
                            <span className={"text-danger"}>
                              *
                            </span>
                          </span>


                        </label>


                        <select id={"metric-exposure"} className={"w-full h-9 px-2.5 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                          <option>
                            High
                          </option>


                          <option>
                            City-Wide Reach
                          </option>


                          <option>
                            Premium
                          </option>


                        </select>


                      </div>


                    </div>


                    <div className={"space-y-1.5 pt-1"}>


                      <label htmlFor={"additional-highlights"} className={"block font-label text-label-md text-on-surface"}>
                        
                    Additional Highlights 
                        <span className={"font-body text-body-sm text-on-surface-muted"}>
                          (Optional)
                        </span>


                      </label>


                      <div className={"relative"}>


                        <input id={"additional-highlights"} type={"text"} maxLength={250} defaultValue={"Located on a prime arterial road, close to major commercial and tourist areas with long-distance visibility."} className={"w-full h-10 pl-3 pr-20 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"} />


                        <span id={"highlights-counter"} className={"absolute right-3 top-1/2 -translate-y-1/2 font-body text-caption text-on-surface-muted tabular-nums"}>
                          107 / 250
                        </span>


                      </div>


                    </div>


                    <div className={"space-y-2"}>


                      <span className={"block font-label text-label-md text-on-surface"}>
                        
                    Highlight Tags 
                        <span className={"font-body text-body-sm text-on-surface-muted"}>
                          (Optional)
                        </span>


                      </span>


                      <div id={"highlight-tags-list"} className={"flex flex-wrap items-center gap-2"}>


                        <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-subtle border border-border font-label text-label-sm text-on-surface"}>


                          <span>
                            High Traffic
                          </span>


                          <button type={"button"} data-remove-tag={""} aria-label={"Remove High Traffic"} className={"text-on-surface-muted hover:text-on-surface inline-flex items-center"}>


                            <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>
                              close
                            </span>


                          </button>


                        </span>


                        <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-subtle border border-border font-label text-label-sm text-on-surface"}>


                          <span>
                            Long Distance View
                          </span>


                          <button type={"button"} data-remove-tag={""} aria-label={"Remove Long Distance View"} className={"text-on-surface-muted hover:text-on-surface inline-flex items-center"}>


                            <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>
                              close
                            </span>


                          </button>


                        </span>


                        <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-subtle border border-border font-label text-label-sm text-on-surface"}>


                          <span>
                            Prime Location
                          </span>


                          <button type={"button"} data-remove-tag={""} aria-label={"Remove Prime Location"} className={"text-on-surface-muted hover:text-on-surface inline-flex items-center"}>


                            <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>
                              close
                            </span>


                          </button>


                        </span>


                        <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-subtle border border-border font-label text-label-sm text-on-surface"}>


                          <span>
                            24×7 Exposure
                          </span>


                          <button type={"button"} data-remove-tag={""} aria-label={"Remove 24x7 Exposure"} className={"text-on-surface-muted hover:text-on-surface inline-flex items-center"}>


                            <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>
                              close
                            </span>


                          </button>


                        </span>


                        <button id={"add-tag-btn"} type={"button"} className={"inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface border border-border hover:bg-surface-subtle font-label text-label-sm text-on-surface transition-colors duration-state-change"}>


                          <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>
                            add
                          </span>


                          <span>
                            Add Tag
                          </span>


                        </button>


                      </div>


                    </div>


                  </section>




                  <div className={"grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch"}>




                    <section className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col justify-between gap-4"}>


                      <div className={"flex items-center gap-2.5 pb-3 border-b border-border-subtle"}>


                        <span className={"w-8 h-8 rounded bg-adpinz-yellow-soft text-on-warning-bg inline-flex items-center justify-center"}>


                          <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                            map
                          </span>


                        </span>


                        <h3 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                          Location Map
                        </h3>


                      </div>


                      <div className={"rounded overflow-hidden border border-border h-36 bg-surface-subtle"}>


                        <img src={"/images/location_map_necklace_road.jpg"} alt={"Map pin at Necklace Road, Hyderabad"} className={"w-full h-full object-cover"} data-stitch-original-src={"19a351ecadc7754b===../../images/location_map_necklace_road.jpg"} />


                      </div>


                      <div className={"flex items-center justify-between gap-2"}>


                        <p className={"flex items-center gap-1.5 font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>


                          <span className={"material-symbols-outlined text-[16px] shrink-0"} aria-hidden={"true"}>
                            location_on
                          </span>


                          <span>
                            Necklace Road, Hyderabad – 500004
                          </span>


                        </p>


                        <a href={"/provider/calendar"} className={"inline-flex items-center gap-1 font-label text-label-sm text-info hover:underline whitespace-nowrap shrink-0"} data-design-text-token={"label-sm"}>


                          <span>
                            Calendar
                          </span>


                          <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>
                            open_in_new
                          </span>


                        </a>


                      </div>


                    </section>




                    <section className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col justify-between gap-4"}>


                      <div className={"flex items-center gap-2.5 pb-3 border-b border-border-subtle"}>


                        <span className={"w-8 h-8 rounded bg-adpinz-yellow-soft text-on-warning-bg inline-flex items-center justify-center"}>


                          <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                            currency_rupee
                          </span>


                        </span>


                        <h3 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                          Pricing & Availability
                        </h3>


                      </div>


                      <div className={"space-y-4"}>


                        <div className={"space-y-1.5"}>


                          <label htmlFor={"rental-price"} className={"block font-label text-label-md text-on-surface"}>
                            Rental Price 
                            <span className={"text-danger"}>
                              *
                            </span>
                          </label>


                          <div className={"flex items-center gap-2"}>


                            <div className={"flex-1 min-w-0 relative"}>


                              <span className={"absolute left-3 top-1/2 -translate-y-1/2 font-label text-label-md text-on-surface-muted"}>
                                ₹
                              </span>


                              <input id={"rental-price"} type={"text"} defaultValue={"3,00,000"} className={"w-full h-10 pl-7 pr-3 rounded border-border bg-surface font-body text-body-md text-on-surface tabular-nums focus:border-on-surface focus:ring-0"} />


                            </div>


                            <select aria-label={"Billing cycle"} className={"w-[112px] shrink-0 h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                              <option>
                                Per Month
                              </option>


                              <option>
                                Per Week
                              </option>


                              <option>
                                Per Campaign
                              </option>


                            </select>


                          </div>


                        </div>


                        <div className={"grid grid-cols-1 sm:grid-cols-2 gap-3 items-end"}>


                          <div className={"space-y-1.5"}>


                            <label htmlFor={"min-duration"} className={"block font-label text-label-md text-on-surface"}>
                              Min Duration 
                              <span className={"text-danger"}>
                                *
                              </span>
                            </label>


                            <select id={"min-duration"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                              <option>
                                1 Month
                              </option>


                              <option>
                                15 Days
                              </option>


                              <option>
                                3 Months
                              </option>


                            </select>


                          </div>


                          <div className={"space-y-1.5"}>


                            <span className={"block font-label text-label-md text-on-surface"}>
                              Status 
                              <span className={"text-danger"}>
                                *
                              </span>
                            </span>


                            <button id={"availability-toggle"} type={"button"} role={"switch"} aria-checked={"true"} className={"w-full h-10 px-3 rounded-full border border-border bg-success-bg text-on-success-bg inline-flex items-center justify-center font-label text-label-md transition-colors duration-state-change"}>


                              <span className={"flex items-center gap-2"}>


                                <span className={"w-6 h-3.5 rounded-full bg-success inline-flex items-center justify-end p-0.5 shrink-0"}>


                                  <span className={"w-2.5 h-2.5 rounded-full bg-surface block"} />


                                </span>


                                <span data-design-text-token={"label-md"}>
                                  Active
                                </span>


                              </span>


                            </button>


                          </div>


                        </div>


                      </div>


                    </section>


                  </div>


                </div>


              </div>




              <p id={"edit-hoarding-feedback"} hidden className={"font-body text-body-sm text-on-success-bg bg-success-bg px-4 py-2.5 rounded border border-border"} data-design-text-token={"body-sm"}>
                Changes to HD-001 saved and synced live to Adpinz Marketplace.
              </p>




              <div className={"pt-2 flex flex-wrap items-center justify-end gap-3"}>


                <a href={"/provider/hoardings"} className={"inline-flex items-center justify-center h-10 px-6 rounded bg-surface hover:bg-surface-subtle text-on-surface border border-border font-button text-button-md transition-colors duration-state-change"}>


                  <span data-design-text-token={"button-md"}>
                    Cancel
                  </span>


                </a>


                <button id={"btn-save-hoarding"} type={"button"} className={"inline-flex items-center justify-center gap-2 h-10 px-7 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    save
                  </span>


                  <span data-design-text-token={"button-md"}>
                    Save Changes
                  </span>


                </button>


              </div>


            </form>


          </main>


        </div>


      </div>


    </div>
  );
}
