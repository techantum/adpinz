/* eslint-disable */
export function ProviderDashboardScreen() {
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




            <a href={"/provider/dashboard"} className={"flex items-center gap-2.5 px-3 py-2.5 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-lg transition-colors duration-state-change"} aria-current={"page"}>


              <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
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


              <button type={"button"} data-nav-group={"indoor"} aria-expanded={"true"} className={"w-full flex items-center justify-between px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>


                <span className={"flex items-center gap-2.5"}>


                  <span className={"material-symbols-outlined text-[20px] text-adpinz-yellow"} aria-hidden={"true"}>
                    apartment
                  </span>


                  <span className={"font-label text-label-lg"} data-design-text-token={"label-lg"}>
                    Indoor
                  </span>


                </span>


                <span className={"material-symbols-outlined text-[18px] text-sidebar-muted transition-transform duration-state-change"} data-chevron={""} aria-hidden={"true"}>
                  expand_more
                </span>


              </button>


              <ul data-nav-list={"indoor"} className={"pl-8 pr-2 space-y-1"}>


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


              <ul data-nav-list={"outdoor"} className={"pl-8 pr-2 space-y-1"}>


                <li>
                  <a href={"/provider/hoardings?service=Hoardings%20%26%20Billboards"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Hoardings & Billboards
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=Unipoles"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Unipoles
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=Bus%20Shelters"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Bus Shelters
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=Transit%20Media"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Transit Media
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=LED%20Billboards%20(DOOH)"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      LED Billboards (DOOH)
                    </span>
                  </a>
                </li>


                <li>
                  <a href={"/provider/hoardings?service=Wall%20Branding"} className={"flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>
                    <span className={"w-1 h-1 rounded-full bg-sidebar-muted shrink-0"} />
                    <span data-design-text-token={"body-sm"}>
                      Wall Branding
                    </span>
                  </a>
                </li>


              </ul>


            </div>




            <div className={"space-y-1"}>


              <button type={"button"} data-nav-group={"digital"} aria-expanded={"true"} className={"w-full flex items-center justify-between px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>


                <span className={"flex items-center gap-2.5"}>


                  <span className={"material-symbols-outlined text-[20px] text-adpinz-yellow"} aria-hidden={"true"}>
                    laptop_mac
                  </span>


                  <span className={"font-label text-label-lg"} data-design-text-token={"label-lg"}>
                    Digital
                  </span>


                </span>


                <span className={"material-symbols-outlined text-[18px] text-sidebar-muted transition-transform duration-state-change"} data-chevron={""} aria-hidden={"true"}>
                  expand_more
                </span>


              </button>


              <ul data-nav-list={"digital"} className={"pl-8 pr-2 space-y-1"}>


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


            <div className={"flex items-center gap-3"}>


              <button id={"sidebar-toggle"} type={"button"} aria-label={"Toggle navigation"} className={"inline-flex items-center justify-center w-10 h-10 rounded hover:bg-surface-subtle text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"}>


                <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>
                  menu
                </span>


              </button>


              <h1 className={"font-headline text-headline-lg text-on-surface"} data-design-text-token={"headline-lg"}>
                Dashboard
              </h1>


            </div>


            <div className={"flex items-center gap-4"}>






              <button data-component-id={"button-with-icon"} data-component-type={"button"} data-component-variant={"with-icon"} type={"button"} className={"inline-flex items-center justify-center gap-2 h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface focus-visible:ring-offset-2 whitespace-nowrap"}>


                <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                  add
                </span>


                <span data-design-text-token={"button-md"}>
                  Add New Service
                </span>


              </button>






              <button data-component-id={"button-icon"} data-component-type={"button"} data-component-variant={"icon"} type={"button"} aria-label={"Notifications"} className={"relative inline-flex items-center justify-center w-10 h-10 rounded bg-surface hover:bg-surface-subtle text-on-surface border border-border transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface shrink-0"}>


                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                  notifications
                </span>


                <span className={"absolute top-2 right-2 w-2 h-2 rounded-full bg-danger ring-2 ring-surface"} aria-hidden={"true"} />


              </button>


              <div className={"hidden sm:block h-7 w-px bg-border"} aria-hidden={"true"} />




              <button type={"button"} className={"flex items-center gap-3 py-1 px-1.5 rounded hover:bg-surface-subtle transition-colors duration-state-change text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"}>


                <span className={"w-9 h-9 rounded-full bg-sidebar-bg text-adpinz-yellow inline-flex items-center justify-center font-label text-label-sm shrink-0"}>
                  AP
                </span>


                <span className={"hidden md:flex flex-col"}>


                  <span className={"font-title text-title-md text-on-surface leading-tight"} data-design-text-token={"title-md"}>
                    ABC Media Solutions
                  </span>


                  <span className={"font-body text-body-sm text-on-surface-muted leading-tight"} data-design-text-token={"body-sm"}>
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




            <section className={"relative overflow-hidden rounded-xl border border-border bg-gradient-to-r from-adpinz-yellow-soft via-adpinz-yellow-soft to-surface md:h-[132px] flex flex-col md:flex-row items-stretch justify-between shadow-sm"} aria-label={"Welcome Banner"}>


              <div className={"p-6 flex flex-col justify-center gap-2 z-10 max-w-2xl min-w-0"}>


                <div className={"flex flex-wrap items-center gap-2.5"}>


                  <span className={"px-2.5 py-0.5 rounded-full bg-adpinz-yellow text-on-adpinz-yellow font-label text-caption"}>
                    Live Inventory
                  </span>


                  <span className={"font-caption text-caption text-on-surface-muted"}>
                    Hyderabad · Bengaluru · Mumbai
                  </span>


                </div>


                <h2 className={"font-headline text-headline-md text-on-surface text-balance"} data-design-text-token={"headline-md"}>
                  Welcome back, ABC Media Solutions!
                </h2>


                <p className={"font-body text-body-md text-on-surface-muted text-pretty"} data-design-text-token={"body-md"}>
                  Manage your advertising services, enquiries and bookings on Adpinz.
                </p>


              </div>


              <div className={"relative w-full md:w-[380px] lg:w-[440px] h-28 md:h-full shrink-0 overflow-hidden"}>


                <img src={"/images/welcome_skyline_billboard.jpg"} alt={"City skyline with Adpinz outdoor billboard"} className={"w-full h-full object-cover object-center"} data-stitch-original-src={"9d71f5beb985226b===../../images/welcome_skyline_billboard.jpg"} />


                <div className={"absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-adpinz-yellow-soft to-transparent pointer-events-none hidden md:block"} aria-hidden={"true"} />


              </div>


            </section>




            <section className={"grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"} aria-label={"Key Performance Indicators"}>




              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"relative overflow-hidden bg-surface border border-border rounded-md p-card-pad shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all flex flex-col justify-between min-h-[132px]"}>


                <div className={"flex items-start gap-3.5 z-10"}>


                  <div className={"w-10 h-10 rounded bg-adpinz-yellow-soft border border-adpinz-yellow-tint text-on-warning-bg flex items-center justify-center shrink-0"}>


                    <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                      layers
                    </span>


                  </div>


                  <div className={"flex flex-col gap-1"}>


                    <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                      Total Listings
                    </span>


                    <div className={"flex items-center gap-2.5"}>


                      <span className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                        48
                      </span>


                      <span className={"inline-flex items-center gap-0.5 font-label text-label-sm text-success tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                        ↑ +12%
                      </span>


                    </div>


                  </div>


                </div>


                <svg className={"absolute bottom-0 right-0 w-28 h-12 pointer-events-none opacity-60"} viewBox={"0 0 120 48"} fill={"none"} aria-hidden={"true"}>


                  <path d={"M0 42 C24 38, 38 26, 56 30 C74 34, 92 14, 120 10 L120 48 L0 48 Z"} fill={"#FEF3C7"} />


                  <path d={"M0 42 C24 38, 38 26, 56 30 C74 34, 92 14, 120 10"} stroke={"#FFC400"} strokeWidth={"2"} strokeLinecap={"round"} />


                </svg>


              </article>




              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"relative overflow-hidden bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col justify-between min-h-[132px]"}>


                <div className={"flex items-start gap-3.5 z-10"}>


                  <div className={"w-10 h-10 rounded bg-purple-bg text-on-purple-bg flex items-center justify-center shrink-0"}>


                    <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                      chat
                    </span>


                  </div>


                  <div className={"flex flex-col gap-1"}>


                    <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                      Active Enquiries
                    </span>


                    <div className={"flex items-center gap-2.5"}>


                      <span className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                        12
                      </span>


                      <span className={"inline-flex items-center gap-0.5 font-label text-label-sm text-success tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                        ↑ +33%
                      </span>


                    </div>


                  </div>


                </div>


                <svg className={"absolute bottom-0 right-0 w-28 h-12 pointer-events-none opacity-60"} viewBox={"0 0 120 48"} fill={"none"} aria-hidden={"true"}>


                  <path d={"M0 40 C22 42, 40 24, 62 28 C82 32, 98 12, 120 8 L120 48 L0 48 Z"} fill={"#EDE9FE"} />


                  <path d={"M0 40 C22 42, 40 24, 62 28 C82 32, 98 12, 120 8"} stroke={"#8B5CF6"} strokeWidth={"2"} strokeLinecap={"round"} />


                </svg>


              </article>




              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"relative overflow-hidden bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col justify-between min-h-[132px]"}>


                <div className={"flex items-start gap-3.5 z-10"}>


                  <div className={"w-10 h-10 rounded bg-info-bg text-on-info-bg flex items-center justify-center shrink-0"}>


                    <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                      event_available
                    </span>


                  </div>


                  <div className={"flex flex-col gap-1"}>


                    <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                      Bookings
                    </span>


                    <div className={"flex items-center gap-2.5"}>


                      <span className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                        08
                      </span>


                      <span className={"inline-flex items-center gap-0.5 font-label text-label-sm text-success tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                        ↑ +14%
                      </span>


                    </div>


                  </div>


                </div>


                <svg className={"absolute bottom-0 right-0 w-28 h-12 pointer-events-none opacity-60"} viewBox={"0 0 120 48"} fill={"none"} aria-hidden={"true"}>


                  <path d={"M0 44 C26 36, 44 38, 64 26 C84 14, 100 20, 120 12 L120 48 L0 48 Z"} fill={"#DBEAFE"} />


                  <path d={"M0 44 C26 36, 44 38, 64 26 C84 14, 100 20, 120 12"} stroke={"#3473DB"} strokeWidth={"2"} strokeLinecap={"round"} />


                </svg>


              </article>




              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"relative overflow-hidden bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col justify-between min-h-[132px]"}>


                <div className={"flex items-start gap-3.5 z-10"}>


                  <div className={"w-10 h-10 rounded bg-success-bg text-on-success-bg flex items-center justify-center shrink-0"}>


                    <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                      account_balance_wallet
                    </span>


                  </div>


                  <div className={"flex flex-col gap-1"}>


                    <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                      Total Revenue
                    </span>


                    <div className={"flex items-center gap-2.5"}>


                      <span className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                        ₹2.45L
                      </span>


                      <span className={"inline-flex items-center gap-0.5 font-label text-label-sm text-success tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                        ↑ +27%
                      </span>


                    </div>


                  </div>


                </div>


                <svg className={"absolute bottom-0 right-0 w-28 h-12 pointer-events-none opacity-60"} viewBox={"0 0 120 48"} fill={"none"} aria-hidden={"true"}>


                  <path d={"M0 42 C22 40, 42 30, 62 28 C82 26, 98 14, 120 6 L120 48 L0 48 Z"} fill={"#DCFCE7"} />


                  <path d={"M0 42 C22 40, 42 30, 62 28 C82 26, 98 14, 120 6"} stroke={"#12883E"} strokeWidth={"2"} strokeLinecap={"round"} />


                </svg>


              </article>


            </section>




            <section className={"space-y-gutter-md"} aria-label={"Advertising Categories"}>


              <div className={"flex flex-wrap items-baseline gap-3"}>


                <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                  Advertising Categories
                </h2>


                <p className={"font-body text-body-md text-on-surface-muted"} data-design-text-token={"body-md"}>
                  Manage your services by category
                </p>


              </div>


              <div className={"grid grid-cols-1 lg:grid-cols-3 gap-gutter-md items-stretch"}>




                <a href={"/provider/hoardings?category=indoor"} data-component-id={"card-interactive"} data-component-type={"card"} data-component-variant={"interactive"} className={"group flex items-stretch bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-on-surface-muted transition-colors duration-state-change min-h-[168px]"}>


                  <div className={"w-[46%] shrink-0 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_retail_branding.jpg"} alt={"Indoor mall and retail branding advertising"} className={"w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"} data-stitch-original-src={"2a87b1aea1b87319===../../images/service_retail_branding.jpg"} />


                  </div>


                  <div className={"flex-1 p-5 flex flex-col justify-between gap-4"}>


                    <div>


                      <div className={"flex items-center gap-2"}>


                        <span className={"material-symbols-outlined text-[20px] text-on-surface"} aria-hidden={"true"}>
                          apartment
                        </span>


                        <h3 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                          Indoor
                        </h3>


                      </div>


                      <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-pretty"} data-design-text-token={"body-sm"}>
                        Indoor advertising in high-traffic spaces.
                      </p>


                    </div>


                    <div className={"flex items-center justify-between gap-2"}>


                      <span className={"px-3 py-1 rounded-full bg-surface-subtle border border-border font-label text-label-sm text-on-surface tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                        16 Listings
                      </span>


                      <span className={"w-8 h-8 rounded-full bg-adpinz-yellow group-hover:bg-adpinz-yellow-hover text-on-adpinz-yellow inline-flex items-center justify-center transition-colors duration-state-change shrink-0"}>


                        <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                          arrow_forward
                        </span>


                      </span>


                    </div>


                  </div>


                </a>




                <a href={"/provider/hoardings?category=outdoor"} data-component-id={"card-interactive"} data-component-type={"card"} data-component-variant={"interactive"} className={"group flex items-stretch bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-on-surface-muted transition-colors duration-state-change min-h-[168px]"}>


                  <div className={"w-[46%] shrink-0 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_unipole_highway.jpg"} alt={"Outdoor roadside billboard hoarding"} className={"w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"} data-stitch-original-src={"6457d66b56ac4284===../../images/service_unipole_highway.jpg"} />


                  </div>


                  <div className={"flex-1 p-5 flex flex-col justify-between gap-4"}>


                    <div>


                      <div className={"flex items-center gap-2"}>


                        <span className={"material-symbols-outlined text-[20px] text-on-surface"} aria-hidden={"true"}>
                          featured_video
                        </span>


                        <h3 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                          Outdoor
                        </h3>


                      </div>


                      <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-pretty"} data-design-text-token={"body-sm"}>
                        High-visibility outdoor advertising across cities.
                      </p>


                    </div>


                    <div className={"flex items-center justify-between gap-2"}>


                      <span className={"px-3 py-1 rounded-full bg-surface-subtle border border-border font-label text-label-sm text-on-surface tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                        22 Listings
                      </span>


                      <span className={"w-8 h-8 rounded-full bg-adpinz-yellow group-hover:bg-adpinz-yellow-hover text-on-adpinz-yellow inline-flex items-center justify-center transition-colors duration-state-change shrink-0"}>


                        <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                          arrow_forward
                        </span>


                      </span>


                    </div>


                  </div>


                </a>




                <a href={"/provider/hoardings?category=digital"} data-component-id={"card-interactive"} data-component-type={"card"} data-component-variant={"interactive"} className={"group flex items-stretch bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-on-surface-muted transition-colors duration-state-change min-h-[168px]"}>


                  <div className={"w-[46%] shrink-0 bg-surface-subtle overflow-hidden"}>


                    <img src={"/images/service_social_media.jpg"} alt={"Digital advertising campaign analytics on laptop"} className={"w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"} data-stitch-original-src={"1a398f9a135a243b===../../images/service_social_media.jpg"} />


                  </div>


                  <div className={"flex-1 p-5 flex flex-col justify-between gap-4"}>


                    <div>


                      <div className={"flex items-center gap-2"}>


                        <span className={"material-symbols-outlined text-[20px] text-on-surface"} aria-hidden={"true"}>
                          laptop_mac
                        </span>


                        <h3 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                          Digital
                        </h3>


                      </div>


                      <p className={"font-body text-body-sm text-on-surface-muted mt-1.5 text-pretty"} data-design-text-token={"body-sm"}>
                        Online and digital advertising solutions.
                      </p>


                    </div>


                    <div className={"flex items-center justify-between gap-2"}>


                      <span className={"px-3 py-1 rounded-full bg-surface-subtle border border-border font-label text-label-sm text-on-surface tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                        10 Listings
                      </span>


                      <span className={"w-8 h-8 rounded-full bg-adpinz-yellow group-hover:bg-adpinz-yellow-hover text-on-adpinz-yellow inline-flex items-center justify-center transition-colors duration-state-change shrink-0"}>


                        <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                          arrow_forward
                        </span>


                      </span>


                    </div>


                  </div>


                </a>


              </div>


            </section>




            <section className={"grid grid-cols-1 xl:grid-cols-12 gap-gutter-md items-stretch"} aria-label={"Recent Activity"}>




              <article data-component-id={"card-enquiries"} data-component-type={"card"} data-component-variant={"action"} className={"xl:col-span-7 bg-surface border border-border rounded-md shadow-sm flex flex-col overflow-hidden"}>


                <header className={"px-5 py-4 border-b border-border-subtle flex items-center justify-between gap-4"}>


                  <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                    Recent Enquiries
                  </h2>


                  <a href={"/provider/enquiries-quotations"} className={"inline-flex items-center gap-1 font-label text-label-md text-on-surface hover:text-on-surface-muted transition-colors duration-state-change whitespace-nowrap"} data-design-text-token={"label-md"}>


                    <span>
                      View All
                    </span>


                    <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                      arrow_forward
                    </span>


                  </a>


                </header>


                <div data-component-id={"table-standard"} data-component-type={"table"} data-component-variant={"standard"} className={"overflow-x-auto flex-1"}>


                  <table className={"w-full text-left border-collapse"}>


                    <thead>


                      <tr className={"bg-surface-subtle border-b border-border"}>


                        <th scope={"col"} className={"py-3 pl-5 pr-3 font-label text-label-sm text-on-surface-muted"}>
                          <span data-design-text-token={"label-sm"}>
                            Enquiry
                          </span>
                        </th>


                        <th scope={"col"} className={"py-3 px-3 font-label text-label-sm text-on-surface-muted"}>
                          <span data-design-text-token={"label-sm"}>
                            Category
                          </span>
                        </th>


                        <th scope={"col"} className={"py-3 px-3 font-label text-label-sm text-on-surface-muted"}>
                          <span data-design-text-token={"label-sm"}>
                            Location
                          </span>
                        </th>


                        <th scope={"col"} className={"py-3 px-3 font-label text-label-sm text-on-surface-muted"}>
                          <span data-design-text-token={"label-sm"}>
                            Date
                          </span>
                        </th>


                        <th scope={"col"} className={"py-3 pl-3 pr-5 font-label text-label-sm text-on-surface-muted"}>
                          <span data-design-text-token={"label-sm"}>
                            Status
                          </span>
                        </th>


                      </tr>


                    </thead>


                    <tbody className={"divide-y divide-border-subtle"}>


                      <tr className={"h-14 hover:bg-surface-subtle transition-colors duration-state-change"}>


                        <td className={"pl-5 pr-3 py-3"}>


                          <div className={"flex items-center gap-2.5"}>


                            <span className={"material-symbols-outlined text-[18px] text-on-surface-muted shrink-0"} aria-hidden={"true"}>
                              apartment
                            </span>


                            <span className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              Mall Branding Campaign
                            </span>


                          </div>


                        </td>


                        <td className={"px-3 py-3"}>


                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm whitespace-nowrap"} data-design-text-token={"label-sm"}>
                            Indoor
                          </span>


                        </td>


                        <td className={"px-3 py-3"}>


                          <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                            Bengaluru
                          </span>


                        </td>


                        <td className={"px-3 py-3"}>


                          <span className={"font-body text-body-sm text-on-surface-muted tabular-nums whitespace-nowrap"} data-design-text-token={"body-sm"}>
                            Jan 26, 2025
                          </span>


                        </td>


                        <td className={"pl-3 pr-5 py-3"}>


                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm whitespace-nowrap"} data-design-text-token={"label-sm"}>
                            New Enquiry
                          </span>


                        </td>


                      </tr>


                      <tr className={"h-14 hover:bg-surface-subtle transition-colors duration-state-change"}>


                        <td className={"pl-5 pr-3 py-3"}>


                          <div className={"flex items-center gap-2.5"}>


                            <span className={"material-symbols-outlined text-[18px] text-on-surface-muted shrink-0"} aria-hidden={"true"}>
                              featured_video
                            </span>


                            <span className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              Outdoor Hoarding (30 × 10)
                            </span>


                          </div>


                        </td>


                        <td className={"px-3 py-3"}>


                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-label-sm whitespace-nowrap"} data-design-text-token={"label-sm"}>
                            Outdoor
                          </span>


                        </td>


                        <td className={"px-3 py-3"}>


                          <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                            Chennai
                          </span>


                        </td>


                        <td className={"px-3 py-3"}>


                          <span className={"font-body text-body-sm text-on-surface-muted tabular-nums whitespace-nowrap"} data-design-text-token={"body-sm"}>
                            Jan 25, 2025
                          </span>


                        </td>


                        <td className={"pl-3 pr-5 py-3"}>


                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm whitespace-nowrap"} data-design-text-token={"label-sm"}>
                            Quotation Sent
                          </span>


                        </td>


                      </tr>


                      <tr className={"h-14 hover:bg-surface-subtle transition-colors duration-state-change"}>


                        <td className={"pl-5 pr-3 py-3"}>


                          <div className={"flex items-center gap-2.5"}>


                            <span className={"material-symbols-outlined text-[18px] text-on-surface-muted shrink-0"} aria-hidden={"true"}>
                              smart_display
                            </span>


                            <span className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              Digital Campaign – YouTube
                            </span>


                          </div>


                        </td>


                        <td className={"px-3 py-3"}>


                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm whitespace-nowrap"} data-design-text-token={"label-sm"}>
                            Digital
                          </span>


                        </td>


                        <td className={"px-3 py-3"}>


                          <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                            Mumbai
                          </span>


                        </td>


                        <td className={"px-3 py-3"}>


                          <span className={"font-body text-body-sm text-on-surface-muted tabular-nums whitespace-nowrap"} data-design-text-token={"body-sm"}>
                            Jan 24, 2025
                          </span>


                        </td>


                        <td className={"pl-3 pr-5 py-3"}>


                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm whitespace-nowrap"} data-design-text-token={"label-sm"}>
                            Converted
                          </span>


                        </td>


                      </tr>


                      <tr className={"h-14 hover:bg-surface-subtle transition-colors duration-state-change"}>


                        <td className={"pl-5 pr-3 py-3"}>


                          <div className={"flex items-center gap-2.5"}>


                            <span className={"material-symbols-outlined text-[18px] text-on-surface-muted shrink-0"} aria-hidden={"true"}>
                              directions_bus
                            </span>


                            <span className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              Bus Shelter Advertising
                            </span>


                          </div>


                        </td>


                        <td className={"px-3 py-3"}>


                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-label-sm whitespace-nowrap"} data-design-text-token={"label-sm"}>
                            Outdoor
                          </span>


                        </td>


                        <td className={"px-3 py-3"}>


                          <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                            Hyderabad
                          </span>


                        </td>


                        <td className={"px-3 py-3"}>


                          <span className={"font-body text-body-sm text-on-surface-muted tabular-nums whitespace-nowrap"} data-design-text-token={"body-sm"}>
                            Jan 24, 2025
                          </span>


                        </td>


                        <td className={"pl-3 pr-5 py-3"}>


                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm whitespace-nowrap"} data-design-text-token={"label-sm"}>
                            New Enquiry
                          </span>


                        </td>


                      </tr>


                      <tr className={"h-14 hover:bg-surface-subtle transition-colors duration-state-change"}>


                        <td className={"pl-5 pr-3 py-3"}>


                          <div className={"flex items-center gap-2.5"}>


                            <span className={"material-symbols-outlined text-[18px] text-on-surface-muted shrink-0"} aria-hidden={"true"}>
                              movie
                            </span>


                            <span className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              Cinema Screen Branding
                            </span>


                          </div>


                        </td>


                        <td className={"px-3 py-3"}>


                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm whitespace-nowrap"} data-design-text-token={"label-sm"}>
                            Indoor
                          </span>


                        </td>


                        <td className={"px-3 py-3"}>


                          <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                            Pune
                          </span>


                        </td>


                        <td className={"px-3 py-3"}>


                          <span className={"font-body text-body-sm text-on-surface-muted tabular-nums whitespace-nowrap"} data-design-text-token={"body-sm"}>
                            Jan 23, 2025
                          </span>


                        </td>


                        <td className={"pl-3 pr-5 py-3"}>


                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm whitespace-nowrap"} data-design-text-token={"label-sm"}>
                            Quotation Sent
                          </span>


                        </td>


                      </tr>


                    </tbody>


                  </table>


                </div>


              </article>




              <article data-component-id={"card-listings"} data-component-type={"card"} data-component-variant={"action"} className={"xl:col-span-5 bg-surface border border-border rounded-md shadow-sm flex flex-col overflow-hidden"}>


                <header className={"px-5 py-4 border-b border-border-subtle flex items-center justify-between gap-4"}>


                  <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                    Recent Listings
                  </h2>


                  <a href={"/provider/hoardings"} className={"inline-flex items-center gap-1 font-label text-label-md text-on-surface hover:text-on-surface-muted transition-colors duration-state-change whitespace-nowrap"} data-design-text-token={"label-md"}>


                    <span>
                      View All
                    </span>


                    <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                      arrow_forward
                    </span>


                  </a>


                </header>


                <div className={"divide-y divide-border-subtle flex-1 flex flex-col justify-between"}>




                  <div className={"p-4 px-5 flex items-center justify-between gap-3 hover:bg-surface-subtle transition-colors duration-state-change flex-1"}>


                    <div className={"flex items-center gap-3.5 min-w-0"}>


                      <img src={"/images/service_airport_ads.jpg"} alt={"City Mall Atrium Branding"} className={"w-16 h-12 rounded object-cover border border-border shrink-0"} data-stitch-original-src={"5363e6dbdf1441e3===../../images/service_airport_ads.jpg"} />


                      <div className={"min-w-0"}>


                        <h3 className={"font-title text-title-md text-on-surface"} data-design-text-token={"title-md"}>
                          City Mall – Atrium Branding
                        </h3>


                        <div className={"mt-1.5 flex flex-wrap items-center gap-2.5"}>


                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                            Indoor
                          </span>


                          <span className={"font-label text-label-md text-on-surface tabular-nums whitespace-nowrap"} data-design-text-token={"label-md"}>
                            ₹1,50,000 / Month
                          </span>


                        </div>


                      </div>


                    </div>


                    <div className={"flex items-center gap-2 shrink-0"}>


                      <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                        Active
                      </span>


                      <button type={"button"} aria-label={"More options for City Mall Atrium Branding"} className={"w-8 h-8 rounded hover:bg-border-subtle inline-flex items-center justify-center text-on-surface-muted hover:text-on-surface transition-colors duration-state-change"}>


                        <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                          more_horiz
                        </span>


                      </button>


                    </div>


                  </div>




                  <div className={"p-4 px-5 flex items-center justify-between gap-3 hover:bg-surface-subtle transition-colors duration-state-change flex-1"}>


                    <div className={"flex items-center gap-3.5 min-w-0"}>


                      <img src={"/images/service_led_dooh.jpg"} alt={"Highway Hoarding 60 by 20"} className={"w-16 h-12 rounded object-cover border border-border shrink-0"} data-stitch-original-src={"6f62baf74fdd3734===../../images/service_led_dooh.jpg"} />


                      <div className={"min-w-0"}>


                        <h3 className={"font-title text-title-md text-on-surface"} data-design-text-token={"title-md"}>
                          Highway Hoarding (60 × 20)
                        </h3>


                        <div className={"mt-1.5 flex flex-wrap items-center gap-2.5"}>


                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                            Outdoor
                          </span>


                          <span className={"font-label text-label-md text-on-surface tabular-nums whitespace-nowrap"} data-design-text-token={"label-md"}>
                            ₹3,00,000 / Month
                          </span>


                        </div>


                      </div>


                    </div>


                    <div className={"flex items-center gap-2 shrink-0"}>


                      <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                        Active
                      </span>


                      <button type={"button"} aria-label={"More options for Highway Hoarding"} className={"w-8 h-8 rounded hover:bg-border-subtle inline-flex items-center justify-center text-on-surface-muted hover:text-on-surface transition-colors duration-state-change"}>


                        <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                          more_horiz
                        </span>


                      </button>


                    </div>


                  </div>




                  <div className={"p-4 px-5 flex items-center justify-between gap-3 hover:bg-surface-subtle transition-colors duration-state-change flex-1"}>


                    <div className={"flex items-center gap-3.5 min-w-0"}>


                      <img src={"/images/service_youtube_video.jpg"} alt={"Social Media Campaign"} className={"w-16 h-12 rounded object-cover border border-border shrink-0"} data-stitch-original-src={"13203bbea02764df===../../images/service_youtube_video.jpg"} />


                      <div className={"min-w-0"}>


                        <h3 className={"font-title text-title-md text-on-surface"} data-design-text-token={"title-md"}>
                          Social Media Campaign
                        </h3>


                        <div className={"mt-1.5 flex flex-wrap items-center gap-2.5"}>


                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                            Digital
                          </span>


                          <span className={"font-label text-label-md text-on-surface tabular-nums whitespace-nowrap"} data-design-text-token={"label-md"}>
                            ₹75,000 / Campaign
                          </span>


                        </div>


                      </div>


                    </div>


                    <div className={"flex items-center gap-2 shrink-0"}>


                      <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                        Active
                      </span>


                      <button type={"button"} aria-label={"More options for Social Media Campaign"} className={"w-8 h-8 rounded hover:bg-border-subtle inline-flex items-center justify-center text-on-surface-muted hover:text-on-surface transition-colors duration-state-change"}>


                        <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                          more_horiz
                        </span>


                      </button>


                    </div>


                  </div>


                </div>


              </article>


            </section>


          </main>


        </div>


      </div>


    </div>
  );
}
