/* eslint-disable */
export function BookingsScreen() {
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


              <button type={"button"} data-nav-group={"outdoor"} aria-expanded={"false"} className={"w-full flex items-center justify-between px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface transition-colors duration-state-change"}>


                <span className={"flex items-center gap-2.5"}>


                  <span className={"material-symbols-outlined text-[20px] text-adpinz-yellow"} aria-hidden={"true"}>
                    featured_video
                  </span>


                  <span className={"font-label text-label-lg"} data-design-text-token={"label-lg"}>
                    Outdoor
                  </span>


                </span>


                <span className={"material-symbols-outlined text-[18px] text-sidebar-muted transition-transform duration-state-change"} style={{"transform":"rotate(-90deg)"}} data-chevron={""} aria-hidden={"true"}>
                  expand_more
                </span>


              </button>


              <ul data-nav-list={"outdoor"} hidden className={"pl-8 pr-2 space-y-1"}>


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


              <a href={"/provider/bookings"} aria-current={"page"} className={"flex items-center gap-2.5 px-3 py-2 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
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


                <span className={"px-2 py-0.5 rounded-full bg-sidebar-surface text-sidebar-text font-label text-label-sm tabular-nums"} data-design-text-token={"label-sm"}>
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


              <h1 className={"font-headline text-headline-lg text-on-surface whitespace-nowrap"} data-design-text-token={"headline-lg"}>
                Bookings
              </h1>


            </div>


            <div className={"flex items-center gap-4"}>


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




            <section className={"rounded-xl border border-border bg-gradient-to-r from-adpinz-yellow-soft via-adpinz-yellow-soft to-surface p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm"} aria-label={"Unified Booking Pipeline"}>


              <div className={"space-y-1.5 max-w-2xl"}>


                <div className={"flex flex-wrap items-center gap-2"}>


                  <span className={"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>


                    <span className={"w-2 h-2 rounded-full bg-success"} />


                    <span>
                      Live Inventory Sync
                    </span>


                  </span>


                  <span className={"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>


                    <span>
                      All Channels Unified
                    </span>


                  </span>


                </div>


                <h2 className={"font-headline text-headline-md text-on-surface text-balance"} data-design-text-token={"headline-md"}>
                  Unified Bookings & Order Pipeline
                </h2>


              </div>


              <div className={"flex flex-wrap items-center gap-3 shrink-0"}>


                <a href={"/provider/calendar"} className={"inline-flex items-center justify-center gap-2 h-10 px-4 rounded bg-surface hover:bg-surface-subtle text-on-surface border border-border font-button text-button-md transition-colors duration-state-change whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    date_range
                  </span>


                  <span data-design-text-token={"button-md"}>
                    Availability Calendar
                  </span>


                </a>


                <a href={"/provider/bookings/new"} className={"inline-flex items-center justify-center gap-2 h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    add_box
                  </span>


                  <span data-design-text-token={"button-md"}>
                    Record Manual Booking
                  </span>


                </a>


              </div>


            </section>




            <section className={"grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"} aria-label={"Booking Metrics"}>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <p className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Total Active Bookings
                  </p>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    24
                  </p>


                  <p className={"font-body text-caption text-success"} data-design-text-token={"caption"}>
                    10 Adpinz · 8 Direct · 6 Partner
                  </p>


                </div>


                <div className={"w-11 h-11 rounded bg-info-bg text-on-info-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>
                    event_available
                  </span>


                </div>


              </article>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <p className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Confirmed Order Value
                  </p>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    ₹48.60L
                  </p>


                  <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                    Q1 2027 booked revenue
                  </p>


                </div>


                <div className={"w-11 h-11 rounded bg-success-bg text-on-success-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>
                    payments
                  </span>


                </div>


              </article>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <p className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Pending Payments
                  </p>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    ₹9.40L
                  </p>


                  <p className={"font-body text-caption text-on-warning-bg"} data-design-text-token={"caption"}>
                    5 invoices awaiting settlement
                  </p>


                </div>


                <div className={"w-11 h-11 rounded bg-warning-bg text-on-warning-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>
                    pending_actions
                  </span>


                </div>


              </article>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <p className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Upcoming Starts (7d)
                  </p>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    06
                  </p>


                  <p className={"font-body text-caption text-on-purple-bg"} data-design-text-token={"caption"}>
                    4 artworks approved · 2 pending
                  </p>


                </div>


                <div className={"w-11 h-11 rounded bg-purple-bg text-on-purple-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>
                    rocket_launch
                  </span>


                </div>


              </article>


            </section>




            <section className={"bg-surface border border-border rounded-md shadow-sm overflow-hidden"} aria-label={"Bookings Ledger"}>


              <div className={"px-5 py-4 border-b border-border flex flex-col xl:flex-row xl:items-center justify-between gap-4"}>


                <div className={"flex flex-wrap items-center gap-2"} role={"tablist"} aria-label={"Filter Bookings by Channel"}>


                  <button type={"button"} data-channel-filter={"all"} className={"px-3.5 py-1.5 rounded-full bg-sidebar-bg text-adpinz-yellow font-label text-label-sm transition-colors duration-state-change"}>
                    All Channels (06)
                  </button>


                  <button type={"button"} data-channel-filter={"adpinz"} className={"px-3.5 py-1.5 rounded-full bg-surface-subtle text-on-surface-muted hover:text-on-surface border border-border font-label text-label-sm transition-colors duration-state-change"}>
                    Adpinz Online (02)
                  </button>


                  <button type={"button"} data-channel-filter={"direct"} className={"px-3.5 py-1.5 rounded-full bg-surface-subtle text-on-surface-muted hover:text-on-surface border border-border font-label text-label-sm transition-colors duration-state-change"}>
                    Manual / Direct (02)
                  </button>


                  <button type={"button"} data-channel-filter={"partner"} className={"px-3.5 py-1.5 rounded-full bg-surface-subtle text-on-surface-muted hover:text-on-surface border border-border font-label text-label-sm transition-colors duration-state-change"}>
                    Partner Booking (02)
                  </button>


                </div>


                <div className={"flex flex-wrap items-center gap-3"}>


                  <div className={"relative"}>


                    <span className={"material-symbols-outlined text-[18px] text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2"} aria-hidden={"true"}>
                      search
                    </span>


                    <input id={"booking-search"} type={"search"} placeholder={"Search booking ID, client, or site"} className={"h-9 pl-9 pr-3 rounded border border-border bg-surface text-body-sm text-on-surface placeholder:text-on-surface-muted focus:border-on-surface focus:ring-0 w-64"} />


                  </div>


                  <select id={"status-filter"} aria-label={"Filter by booking status"} className={"h-9 px-3 rounded border border-border bg-surface text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                    <option value={"all"}>
                      All Statuses
                    </option>


                    <option value={"Active"}>
                      Active
                    </option>


                    <option value={"Confirmed"}>
                      Confirmed
                    </option>


                    <option value={"Upcoming"}>
                      Upcoming
                    </option>


                    <option value={"Completed"}>
                      Completed
                    </option>


                    <option value={"Draft"}>
                      Draft
                    </option>


                  </select>


                </div>


              </div>


              <div className={"overflow-x-auto"}>


                <table className={"w-full text-left border-collapse"}>


                  <thead>


                    <tr className={"bg-surface-subtle border-b border-border"}>


                      <th className={"pl-5 pr-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                        Booking & Client
                      </th>


                      <th className={"px-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                        Inventory Site
                      </th>


                      <th className={"px-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                        Channel
                      </th>


                      <th className={"px-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                        Campaign Dates
                      </th>


                      <th className={"px-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                        Amount & Payment
                      </th>


                      <th className={"px-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                        Status
                      </th>


                      <th className={"pl-3 pr-5 py-3 font-label text-label-sm text-on-surface-muted uppercase text-right"} data-design-text-token={"label-sm"}>
                        Action
                      </th>


                    </tr>


                  </thead>


                  <tbody id={"bookings-table-body"} className={"divide-y divide-border-subtle"}>


                    <tr data-channel={"adpinz"} data-status={"Active"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          BK-2027-0412
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          Zomato Hyperpure
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Necklace Road Junction Hoarding
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          Outdoor · 40×20 ft Backlit
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Adpinz Online
                        </span>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-body text-body-sm text-on-surface tabular-nums"} data-design-text-token={"body-sm"}>
                          Feb 01 – Feb 28, 2027
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                          28 Days
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          ₹4,20,000
                        </p>


                        <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-caption mt-0.5"} data-design-text-token={"caption"}>
                          Paid
                        </span>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Active
                        </span>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right"}>


                        <div className={"inline-flex items-center justify-end gap-3"}>


                          <a href={"/provider/bookings/1/edit"} className={"font-label text-label-sm text-on-surface hover:underline"}>
                            Edit
                          </a>


                          <button type={"button"} data-select-booking={"BK-2027-0412"} className={"font-label text-label-sm text-info hover:underline"}>
                            View Order
                          </button>


                        </div>


                      </td>


                    </tr>


                    <tr data-channel={"partner"} data-status={"Confirmed"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          BK-2027-0411
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          Malabar Gold & Diamonds
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          HITEC City Cyber Towers LED
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          DOOH · 30×15 ft Digital
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Partner Booking
                        </span>


                        <p className={"font-body text-caption text-on-surface-muted mt-0.5"} data-design-text-token={"caption"}>
                          Apex Outdoor Media
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-body text-body-sm text-on-surface tabular-nums"} data-design-text-token={"body-sm"}>
                          Feb 10 – Mar 09, 2027
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                          28 Days
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          ₹3,85,000
                        </p>


                        <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption mt-0.5"} data-design-text-token={"caption"}>
                          Partially Paid
                        </span>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Confirmed
                        </span>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right"}>


                        <div className={"inline-flex items-center justify-end gap-3"}>


                          <a href={"/provider/bookings/1/edit"} className={"font-label text-label-sm text-on-surface hover:underline"}>
                            Edit
                          </a>


                          <button type={"button"} data-select-booking={"BK-2027-0411"} className={"font-label text-label-sm text-info hover:underline"}>
                            View Order
                          </button>


                        </div>


                      </td>


                    </tr>


                    <tr data-channel={"direct"} data-status={"Active"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          BK-2027-0409
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          KIMS Hospitals
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Gachibowli ORR Unipole
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          Outdoor · 30×20 ft Unipole
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Manual / Direct
                        </span>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-body text-body-sm text-on-surface tabular-nums"} data-design-text-token={"body-sm"}>
                          Feb 01 – Feb 28, 2027
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                          28 Days
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          ₹2,90,000
                        </p>


                        <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-caption mt-0.5"} data-design-text-token={"caption"}>
                          Paid
                        </span>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Active
                        </span>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right"}>


                        <div className={"inline-flex items-center justify-end gap-3"}>


                          <a href={"/provider/bookings/1/edit"} className={"font-label text-label-sm text-on-surface hover:underline"}>
                            Edit
                          </a>


                          <button type={"button"} data-select-booking={"BK-2027-0409"} className={"font-label text-label-sm text-info hover:underline"}>
                            View Order
                          </button>


                        </div>


                      </td>


                    </tr>


                    <tr data-channel={"adpinz"} data-status={"Upcoming"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          BK-2027-0407
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          PVR INOX Cinemas
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Inorbit Mall Atrium Digital
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          Indoor · Mall Digital Screen
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Adpinz Online
                        </span>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-body text-body-sm text-on-surface tabular-nums"} data-design-text-token={"body-sm"}>
                          Feb 18 – Mar 17, 2027
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                          28 Days
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          ₹1,75,000
                        </p>


                        <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption mt-0.5"} data-design-text-token={"caption"}>
                          Pending
                        </span>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Upcoming
                        </span>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right"}>


                        <div className={"inline-flex items-center justify-end gap-3"}>


                          <a href={"/provider/bookings/1/edit"} className={"font-label text-label-sm text-on-surface hover:underline"}>
                            Edit
                          </a>


                          <button type={"button"} data-select-booking={"BK-2027-0407"} className={"font-label text-label-sm text-info hover:underline"}>
                            View Order
                          </button>


                        </div>


                      </td>


                    </tr>


                    <tr data-channel={"partner"} data-status={"Upcoming"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          BK-2027-0405
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          Swiggy Instamart
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Shamshabad Airport Approach
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          Outdoor · 50×25 ft Gantry
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Partner Booking
                        </span>


                        <p className={"font-body text-caption text-on-surface-muted mt-0.5"} data-design-text-token={"caption"}>
                          Deccan Transit Solutions
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-body text-body-sm text-on-surface tabular-nums"} data-design-text-token={"body-sm"}>
                          Feb 20 – Mar 20, 2027
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                          29 Days
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          ₹5,10,000
                        </p>


                        <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-caption mt-0.5"} data-design-text-token={"caption"}>
                          Paid
                        </span>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Upcoming
                        </span>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right"}>


                        <div className={"inline-flex items-center justify-end gap-3"}>


                          <a href={"/provider/bookings/1/edit"} className={"font-label text-label-sm text-on-surface hover:underline"}>
                            Edit
                          </a>


                          <button type={"button"} data-select-booking={"BK-2027-0405"} className={"font-label text-label-sm text-info hover:underline"}>
                            View Order
                          </button>


                        </div>


                      </td>


                    </tr>


                    <tr data-channel={"direct"} data-status={"Completed"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          BK-2027-0398
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          Apollo Diagnostics
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Jubilee Hills Checkpost Bus Shelter
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          Outdoor · Transit Shelter
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Manual / Direct
                        </span>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-body text-body-sm text-on-surface tabular-nums"} data-design-text-token={"body-sm"}>
                          Jan 05 – Jan 31, 2027
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                          27 Days
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          ₹1,45,000
                        </p>


                        <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-caption mt-0.5"} data-design-text-token={"caption"}>
                          Paid
                        </span>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-subtle text-on-surface-muted border border-border font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Completed
                        </span>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right"}>


                        <div className={"inline-flex items-center justify-end gap-3"}>


                          <a href={"/provider/bookings/1/edit"} className={"font-label text-label-sm text-on-surface hover:underline"}>
                            Edit
                          </a>


                          <button type={"button"} data-select-booking={"BK-2027-0398"} className={"font-label text-label-sm text-info hover:underline"}>
                            View Order
                          </button>


                        </div>


                      </td>


                    </tr>


                  </tbody>


                </table>


              </div>


            </section>




            <section className={"grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-start"} aria-label={"Selected Order Details"}>




              <div className={"xl:col-span-7 bg-surface border border-border rounded-md p-5 shadow-sm space-y-4"}>


                <div className={"flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border"}>


                  <div>


                    <p className={"font-label text-label-sm text-on-surface-muted"} data-design-text-token={"label-sm"}>
                      Selected Order Execution
                    </p>


                    <h3 id={"detail-title"} className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                      BK-2027-0412 — Zomato Hyperpure
                    </h3>


                  </div>


                  <span className={"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>


                    <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>
                      lock
                    </span>


                    <span>
                      Calendar Locked on Adpinz
                    </span>


                  </span>


                </div>


                <div className={"grid grid-cols-1 sm:grid-cols-2 gap-3"}>


                  <div className={"p-3.5 rounded bg-surface-subtle border border-border-subtle flex items-start gap-3"}>


                    <span className={"material-symbols-outlined text-[20px] text-success shrink-0 mt-0.5"} aria-hidden={"true"}>
                      check_circle
                    </span>


                    <div>


                      <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                        Creative Artwork Approved
                      </p>


                      <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                        High-res 40×20 ft print file verified Jan 28, 2027
                      </p>


                    </div>


                  </div>


                  <div className={"p-3.5 rounded bg-surface-subtle border border-border-subtle flex items-start gap-3"}>


                    <span className={"material-symbols-outlined text-[20px] text-success shrink-0 mt-0.5"} aria-hidden={"true"}>
                      check_circle
                    </span>


                    <div>


                      <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                        Flex Printing & Mounting
                      </p>


                      <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                        Installed by Operations Crew #2 on Feb 01, 2027
                      </p>


                    </div>


                  </div>


                  <div className={"p-3.5 rounded bg-surface-subtle border border-border-subtle flex items-start gap-3"}>


                    <span className={"material-symbols-outlined text-[20px] text-success shrink-0 mt-0.5"} aria-hidden={"true"}>
                      check_circle
                    </span>


                    <div>


                      <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                        Night Illumination Audit
                      </p>


                      <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                        8 LED floodlights operational (checked Feb 02, 2027)
                      </p>


                    </div>


                  </div>


                  <div className={"p-3.5 rounded bg-surface-subtle border border-border-subtle flex items-start gap-3"}>


                    <span className={"material-symbols-outlined text-[20px] text-info shrink-0 mt-0.5"} aria-hidden={"true"}>
                      photo_camera
                    </span>


                    <div>


                      <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                        Proof of Display Uploaded
                      </p>


                      <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                        Day & night geo-tagged photos shared with client
                      </p>


                    </div>


                  </div>


                </div>


              </div>




              <div className={"xl:col-span-5 bg-surface border border-border rounded-md p-5 shadow-sm space-y-4"}>


                <div className={"flex items-center justify-between pb-3 border-b border-border"}>


                  <h3 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                    Invoice & Settlement
                  </h3>


                  <span className={"font-label text-label-sm text-on-surface-muted tabular-nums"} data-design-text-token={"label-sm"}>
                    INV-2027-0842
                  </span>


                </div>


                <div className={"space-y-2.5 text-body-sm"}>


                  <div className={"flex items-center justify-between"}>


                    <span className={"text-on-surface-muted"}>
                      Media Rental (28 Days)
                    </span>


                    <span className={"font-label text-label-md text-on-surface tabular-nums"}>
                      ₹3,30,000
                    </span>


                  </div>


                  <div className={"flex items-center justify-between"}>


                    <span className={"text-on-surface-muted"}>
                      Printing & Mounting
                    </span>


                    <span className={"font-label text-label-md text-on-surface tabular-nums"}>
                      ₹25,932
                    </span>


                  </div>


                  <div className={"flex items-center justify-between"}>


                    <span className={"text-on-surface-muted"}>
                      GST (18%)
                    </span>


                    <span className={"font-label text-label-md text-on-surface tabular-nums"}>
                      ₹64,068
                    </span>


                  </div>


                  <div className={"pt-2.5 border-t border-border flex items-center justify-between"}>


                    <span className={"font-title text-title-md text-on-surface"}>
                      Total Order Value
                    </span>


                    <span className={"font-headline text-headline-md text-on-surface tabular-nums"}>
                      ₹4,20,000
                    </span>


                  </div>


                </div>


                <div className={"pt-2 flex flex-wrap items-center gap-3"}>


                  <a href={"/provider/calendar"} className={"flex-1 inline-flex items-center justify-center gap-2 h-10 px-4 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change whitespace-nowrap"}>


                    <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                      date_range
                    </span>


                    <span data-design-text-token={"button-md"}>
                      View Calendar Lock
                    </span>


                  </a>


                  <button type={"button"} className={"inline-flex items-center justify-center gap-2 h-10 px-4 rounded bg-surface hover:bg-surface-subtle text-on-surface border border-border font-button text-button-md transition-colors duration-state-change whitespace-nowrap"}>


                    <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                      receipt_long
                    </span>


                    <span data-design-text-token={"button-md"}>
                      Invoice Details
                    </span>


                  </button>


                </div>


              </div>


            </section>


          </main>


        </div>


      </div>


    </div>
  );
}
