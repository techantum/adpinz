/* eslint-disable */
export function CalendarScreen() {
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


              <a href={"/provider/calendar"} aria-current={"page"} className={"flex items-center gap-2.5 px-3 py-2 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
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


              <h1 className={"font-headline text-headline-lg text-on-surface whitespace-nowrap"} data-design-text-token={"headline-lg"}>
                Availability Calendar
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




            <section className={"rounded-xl border border-border bg-gradient-to-r from-adpinz-yellow-soft via-adpinz-yellow-soft to-surface p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm"} aria-label={"Unified Availability Overview"}>


              <div className={"space-y-1.5 max-w-2xl"}>


                <div className={"flex flex-wrap items-center gap-2"}>


                  <span className={"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>


                    <span className={"w-2 h-2 rounded-full bg-success"} />


                    <span>
                      Live Marketplace Sync Active
                    </span>


                  </span>


                  <span className={"font-label text-label-sm text-on-surface-muted"} data-design-text-token={"label-sm"}>
                    One Inventory → One Calendar → All Channels
                  </span>


                </div>


                <h2 className={"font-headline text-headline-md text-on-surface text-balance"} data-design-text-token={"headline-md"}>
                  Combined Availability & Booking Calendar
                </h2>


              </div>


              <div className={"flex flex-wrap items-center gap-3 shrink-0"}>


                <button id={"open-block-modal"} type={"button"} className={"inline-flex items-center justify-center gap-2 h-10 px-4 rounded bg-surface hover:bg-surface-subtle text-on-surface border border-border font-button text-button-md transition-colors duration-state-change whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    block
                  </span>


                  <span data-design-text-token={"button-md"}>
                    Block Dates
                  </span>


                </button>


                <button id={"open-manual-booking"} type={"button"} className={"inline-flex items-center justify-center gap-2 h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    add_circle
                  </span>


                  <span data-design-text-token={"button-md"}>
                    Record Manual / Partner Booking
                  </span>


                </button>


              </div>


            </section>




            <section className={"grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"} aria-label={"Availability Summary"}>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Available Inventory
                  </span>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    34
                  </p>


                  <span className={"font-body text-body-sm text-success"} data-design-text-token={"body-sm"}>
                    Live on Adpinz Marketplace
                  </span>


                </div>


                <div className={"w-10 h-10 rounded bg-success-bg text-on-success-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    check_circle
                  </span>


                </div>


              </article>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Booked Slots (Feb)
                  </span>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    11
                  </p>


                  <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                    5 Adpinz · 4 Manual · 2 Partner
                  </span>


                </div>


                <div className={"w-10 h-10 rounded bg-info-bg text-on-info-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    event_available
                  </span>


                </div>


              </article>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Partner Bookings
                  </span>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    02
                  </p>


                  <span className={"font-body text-body-sm text-on-purple-bg"} data-design-text-token={"body-sm"}>
                    Booked on-platform
                  </span>


                </div>


                <div className={"w-10 h-10 rounded bg-purple-bg text-on-purple-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    handshake
                  </span>


                </div>


              </article>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Blocked / Conflicts
                  </span>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    03 / 00
                  </p>


                  <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                    Zero double-booking conflicts
                  </span>


                </div>


                <div className={"w-10 h-10 rounded bg-adpinz-yellow-soft text-on-warning-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    verified_user
                  </span>


                </div>


              </article>


            </section>




            <section className={"bg-surface border border-border rounded-md p-4 shadow-sm space-y-4"} aria-label={"Calendar Filters and Legend"}>


              <div className={"flex flex-wrap items-center justify-between gap-4"}>


                <div className={"flex flex-wrap items-center gap-3"}>


                  <select id={"cal-month"} aria-label={"Select month"} className={"h-10 rounded border-border bg-surface font-label text-label-md text-on-surface focus:border-on-surface focus:ring-0"}>


                    <option>
                      February 2027
                    </option>


                    <option>
                      March 2027
                    </option>


                    <option>
                      April 2027
                    </option>


                  </select>


                  <select id={"cal-category"} aria-label={"Filter by category"} className={"h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                    <option value={""}>
                      All Categories
                    </option>


                    <option value={"Outdoor"}>
                      Outdoor
                    </option>


                    <option value={"Indoor"}>
                      Indoor
                    </option>


                    <option value={"Digital"}>
                      Digital
                    </option>


                  </select>


                  <select id={"cal-source"} aria-label={"Filter by booking source"} className={"h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                    <option value={""}>
                      All Booking Sources
                    </option>


                    <option value={"Adpinz Online"}>
                      Adpinz Online
                    </option>


                    <option value={"Manual / Direct"}>
                      Manual / Direct
                    </option>


                    <option value={"Partner Booking"}>
                      Partner Booking
                    </option>


                    <option value={"API / External"}>
                      API / External
                    </option>


                    <option value={"Blocked"}>
                      Blocked
                    </option>


                  </select>


                </div>




                <div className={"flex flex-wrap items-center gap-2"}>


                  <span className={"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>


                    <span className={"w-2 h-2 rounded-full bg-success"} />
                    Available
              
                  </span>


                  <span className={"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>


                    <span className={"w-2 h-2 rounded-full bg-adpinz-yellow"} />
                    Adpinz Online
              
                  </span>


                  <span className={"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>


                    <span className={"w-2 h-2 rounded-full bg-info"} />
                    Manual / Direct
              
                  </span>


                  <span className={"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-bg text-on-purple-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>


                    <span className={"w-2 h-2 rounded-full bg-purple"} />
                    Partner Booking
              
                  </span>


                  <span className={"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-subtle border border-border text-on-surface-muted font-label text-label-sm"} data-design-text-token={"label-sm"}>


                    <span className={"w-2 h-2 rounded-full bg-on-surface-muted"} />
                    Blocked
              
                  </span>


                </div>


              </div>


            </section>




            <section className={"bg-surface border border-border rounded-md shadow-sm overflow-hidden"} aria-label={"Inventory Timeline Grid"}>


              <div className={"px-5 py-4 border-b border-border-subtle flex items-center justify-between gap-4"}>


                <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                  February 2027 — Unified Inventory Schedule
                </h2>


                <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                  Click any Available week to book or block dates
                </span>


              </div>


              <div className={"overflow-x-auto"}>


                <table className={"w-full text-left border-collapse min-w-[960px]"}>


                  <thead>


                    <tr className={"bg-surface-subtle border-b border-border"}>


                      <th scope={"col"} className={"py-3 pl-5 pr-3 w-[280px] font-label text-label-sm text-on-surface"}>
                        <span data-design-text-token={"label-sm"}>
                          Inventory Property
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-3 font-label text-label-sm text-on-surface-muted text-center"}>
                        <span data-design-text-token={"label-sm"}>
                          Week 1 (Feb 01–07)
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-3 font-label text-label-sm text-on-surface-muted text-center"}>
                        <span data-design-text-token={"label-sm"}>
                          Week 2 (Feb 08–14)
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-3 font-label text-label-sm text-on-surface-muted text-center"}>
                        <span data-design-text-token={"label-sm"}>
                          Week 3 (Feb 15–21)
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 pl-3 pr-5 font-label text-label-sm text-on-surface-muted text-center"}>
                        <span data-design-text-token={"label-sm"}>
                          Week 4 (Feb 22–28)
                        </span>
                      </th>


                    </tr>


                  </thead>


                  <tbody className={"divide-y divide-border-subtle"}>




                    <tr className={"hover:bg-surface-subtle/50 transition-colors duration-state-change"}>


                      <td className={"py-3.5 pl-5 pr-3"}>


                        <div className={"flex items-center gap-3"}>


                          <img src={"/images/hoarding_necklace_road.jpg"} alt={"Hoarding Necklace Road"} className={"w-12 h-9 rounded object-cover border border-border shrink-0"} data-stitch-original-src={"ee8e067f0a34e193===../../images/hoarding_necklace_road.jpg"} />


                          <div className={"min-w-0"}>


                            <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              Hoarding – Necklace Road
                            </p>


                            <div className={"flex items-center gap-2 mt-0.5"}>


                              <span className={"font-label text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                                HD-001 · 60×20 ft
                              </span>


                              <span className={"px-2 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption"} data-design-text-token={"caption"}>
                                Partially Booked
                              </span>


                            </div>


                          </div>


                        </div>


                      </td>


                      <td className={"py-3.5 px-2"} colSpan={2}>


                        <div className={"rounded bg-warning-bg border border-adpinz-yellow-tint px-3 py-2 flex items-center justify-between gap-2"}>


                          <div className={"min-w-0"}>


                            <p className={"font-label text-label-sm text-on-warning-bg"} data-design-text-token={"label-sm"}>
                              Adpinz Online · #BK-4102
                            </p>


                            <p className={"font-body text-caption text-on-warning-bg"} data-design-text-token={"caption"}>
                              FinEdge India · Feb 01–14
                            </p>


                          </div>


                          <span className={"material-symbols-outlined text-[16px] text-on-warning-bg shrink-0"} aria-hidden={"true"}>
                            lock
                          </span>


                        </div>


                      </td>


                      <td className={"py-3.5 px-2"}>


                        <button type={"button"} data-quick-book={"HD-001"} className={"w-full rounded bg-success-bg/70 hover:bg-success-bg border border-border px-3 py-2 text-left transition-colors duration-state-change"}>


                          <p className={"font-label text-label-sm text-on-success-bg"} data-design-text-token={"label-sm"}>
                            Available
                          </p>


                          <p className={"font-body text-caption text-on-success-bg"} data-design-text-token={"caption"}>
                            Click to Book / Block
                          </p>


                        </button>


                      </td>


                      <td className={"py-3.5 pl-2 pr-5"}>


                        <div className={"rounded bg-purple-bg border border-border px-3 py-2 flex items-center justify-between gap-2"}>


                          <div className={"min-w-0"}>


                            <p className={"font-label text-label-sm text-on-purple-bg"} data-design-text-token={"label-sm"}>
                              Partner · Apex Media
                            </p>


                            <p className={"font-body text-caption text-on-purple-bg"} data-design-text-token={"caption"}>
                              Platform Lock · Feb 22–28
                            </p>


                          </div>


                          <span className={"material-symbols-outlined text-[16px] text-on-purple-bg shrink-0"} aria-hidden={"true"}>
                            handshake
                          </span>


                        </div>


                      </td>


                    </tr>




                    <tr className={"hover:bg-surface-subtle/50 transition-colors duration-state-change"}>


                      <td className={"py-3.5 pl-5 pr-3"}>


                        <div className={"flex items-center gap-3"}>


                          <img src={"/images/hoarding_hitech_city.jpg"} alt={"Hoarding Hitech City"} className={"w-12 h-9 rounded object-cover border border-border shrink-0"} data-stitch-original-src={"7686a11bdaaeb9c1===../../images/hoarding_hitech_city.jpg"} />


                          <div className={"min-w-0"}>


                            <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              Hoarding – Hitech City
                            </p>


                            <div className={"flex items-center gap-2 mt-0.5"}>


                              <span className={"font-label text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                                HD-002 · 40×15 ft
                              </span>


                              <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                                Booked
                              </span>


                            </div>


                          </div>


                        </div>


                      </td>


                      <td className={"py-3.5 px-2"} colSpan={4}>


                        <div className={"rounded bg-info-bg border border-border px-3 py-2 flex items-center justify-between gap-2"}>


                          <div className={"min-w-0"}>


                            <p className={"font-label text-label-sm text-on-info-bg"} data-design-text-token={"label-sm"}>
                              Manual / Direct · #BK-4098
                            </p>


                            <p className={"font-body text-caption text-on-info-bg"} data-design-text-token={"caption"}>
                              MetroMart Retail (Direct Client) · Full Month Locked on Adpinz
                            </p>


                          </div>


                          <span className={"material-symbols-outlined text-[16px] text-on-info-bg shrink-0"} aria-hidden={"true"}>
                            lock
                          </span>


                        </div>


                      </td>


                    </tr>




                    <tr className={"hover:bg-surface-subtle/50 transition-colors duration-state-change"}>


                      <td className={"py-3.5 pl-5 pr-3"}>


                        <div className={"flex items-center gap-3"}>


                          <img src={"/images/hoarding_gachibowli.jpg"} alt={"Hoarding Gachibowli"} className={"w-12 h-9 rounded object-cover border border-border shrink-0"} data-stitch-original-src={"7cceb799611fb695===../../images/hoarding_gachibowli.jpg"} />


                          <div className={"min-w-0"}>


                            <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              Hoarding – Gachibowli
                            </p>


                            <div className={"flex items-center gap-2 mt-0.5"}>


                              <span className={"font-label text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                                HD-003 · 30×10 ft
                              </span>


                              <span className={"px-2 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-caption"} data-design-text-token={"caption"}>
                                Available
                              </span>


                            </div>


                          </div>


                        </div>


                      </td>


                      <td className={"py-3.5 px-2"} colSpan={3}>


                        <button type={"button"} data-quick-book={"HD-003"} className={"w-full rounded bg-success-bg/70 hover:bg-success-bg border border-border px-3 py-2 text-left transition-colors duration-state-change"}>


                          <p className={"font-label text-label-sm text-on-success-bg"} data-design-text-token={"label-sm"}>
                            Available on Adpinz & Partner Portal
                          </p>


                          <p className={"font-body text-caption text-on-success-bg"} data-design-text-token={"caption"}>
                            Feb 01–21 · Click to Record Manual Booking or Block Dates
                          </p>


                        </button>


                      </td>


                      <td className={"py-3.5 pl-2 pr-5"}>


                        <div className={"rounded bg-surface-subtle border border-border px-3 py-2 flex items-center justify-between gap-2"}>


                          <div className={"min-w-0"}>


                            <p className={"font-label text-label-sm text-on-surface-muted"} data-design-text-token={"label-sm"}>
                              Blocked · Maintenance
                            </p>


                            <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                              LED Lighting Upgrade
                            </p>


                          </div>


                          <span className={"material-symbols-outlined text-[16px] text-on-surface-muted shrink-0"} aria-hidden={"true"}>
                            block
                          </span>


                        </div>


                      </td>


                    </tr>




                    <tr className={"hover:bg-surface-subtle/50 transition-colors duration-state-change"}>


                      <td className={"py-3.5 pl-5 pr-3"}>


                        <div className={"flex items-center gap-3"}>


                          <img src={"/images/hoarding_shamshabad.jpg"} alt={"Hoarding Shamshabad"} className={"w-12 h-9 rounded object-cover border border-border shrink-0"} data-stitch-original-src={"c4d368641ffef1eb===../../images/hoarding_shamshabad.jpg"} />


                          <div className={"min-w-0"}>


                            <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              Hoarding – Shamshabad
                            </p>


                            <div className={"flex items-center gap-2 mt-0.5"}>


                              <span className={"font-label text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                                HD-005 · 50×20 ft
                              </span>


                              <span className={"px-2 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-caption"} data-design-text-token={"caption"}>
                                Partially Booked
                              </span>


                            </div>


                          </div>


                        </div>


                      </td>


                      <td className={"py-3.5 px-2"} colSpan={2}>


                        <div className={"rounded bg-purple-bg border border-border px-3 py-2 flex items-center justify-between gap-2"}>


                          <div className={"min-w-0"}>


                            <p className={"font-label text-label-sm text-on-purple-bg"} data-design-text-token={"label-sm"}>
                              Partner · Spark Digital Agency
                            </p>


                            <p className={"font-body text-caption text-on-purple-bg"} data-design-text-token={"caption"}>
                              SkylineGroup · Feb 01–14
                            </p>


                          </div>


                          <span className={"material-symbols-outlined text-[16px] text-on-purple-bg shrink-0"} aria-hidden={"true"}>
                            handshake
                          </span>


                        </div>


                      </td>


                      <td className={"py-3.5 px-2"} colSpan={2}>


                        <button type={"button"} data-quick-book={"HD-005"} className={"w-full rounded bg-success-bg/70 hover:bg-success-bg border border-border px-3 py-2 text-left transition-colors duration-state-change"}>


                          <p className={"font-label text-label-sm text-on-success-bg"} data-design-text-token={"label-sm"}>
                            Available (Feb 15–28)
                          </p>


                          <p className={"font-body text-caption text-on-success-bg"} data-design-text-token={"caption"}>
                            Click to Book / Block
                          </p>


                        </button>


                      </td>


                    </tr>


                  </tbody>


                </table>


              </div>


            </section>




            <section className={"grid grid-cols-1 xl:grid-cols-12 gap-gutter-md items-start"} aria-label={"Manual Booking and Live Channel Locks"}>




              <article id={"manual-booking-panel"} className={"xl:col-span-5 bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-4"}>


                <div className={"flex items-center justify-between pb-3 border-b border-border-subtle"}>


                  <div className={"flex items-center gap-2.5"}>


                    <span className={"w-8 h-8 rounded bg-adpinz-yellow-soft text-on-warning-bg inline-flex items-center justify-center"}>


                      <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                        event_note
                      </span>


                    </span>


                    <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                      Record Manual / Partner Booking
                    </h2>


                  </div>


                  <span className={"px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-caption"} data-design-text-token={"caption"}>
                    Live Lock
                  </span>


                </div>


                <form id={"manual-booking-form"} className={"space-y-3.5"}>


                  <div className={"grid grid-cols-1 sm:grid-cols-2 gap-3"}>


                    <div className={"space-y-1.5"}>


                      <label htmlFor={"mb-source"} className={"block font-label text-label-md text-on-surface"}>
                        Booking Source 
                        <span className={"text-danger"}>
                          *
                        </span>
                      </label>


                      <select id={"mb-source"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                        <option value={"Manual / Direct"}>
                          Manual / Direct
                        </option>


                        <option value={"Partner Booking"}>
                          Partner Booking (On-Platform)
                        </option>


                      </select>


                    </div>


                    <div className={"space-y-1.5"}>


                      <label htmlFor={"mb-property"} className={"block font-label text-label-md text-on-surface"}>
                        Inventory Property 
                        <span className={"text-danger"}>
                          *
                        </span>
                      </label>


                      <select id={"mb-property"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                        <option value={"HD-001"}>
                          HD-001 · Necklace Road
                        </option>


                        <option value={"HD-003"}>
                          HD-003 · Gachibowli
                        </option>


                        <option value={"HD-005"}>
                          HD-005 · Shamshabad
                        </option>


                      </select>


                    </div>


                  </div>


                  <div id={"partner-select-wrap"} hidden className={"space-y-1.5"}>


                    <label htmlFor={"mb-partner"} className={"block font-label text-label-md text-on-surface"}>
                      Authorized Partner 
                      <span className={"text-danger"}>
                        *
                      </span>
                    </label>


                    <select id={"mb-partner"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                      <option>
                        Apex Outdoor Media
                      </option>


                      <option>
                        Spark Digital Agency
                      </option>


                      <option>
                        Deccan Transit Planners
                      </option>


                    </select>


                  </div>


                  <div className={"grid grid-cols-1 sm:grid-cols-2 gap-3"}>


                    <div className={"space-y-1.5"}>


                      <label htmlFor={"mb-customer"} className={"block font-label text-label-md text-on-surface"}>
                        Customer / Brand 
                        <span className={"text-danger"}>
                          *
                        </span>
                      </label>


                      <input id={"mb-customer"} type={"text"} placeholder={"e.g., GreenDrive Motors"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"} />


                    </div>


                    <div className={"space-y-1.5"}>


                      <label htmlFor={"mb-value"} className={"block font-label text-label-md text-on-surface"}>
                        Booking Value (₹) 
                        <span className={"text-danger"}>
                          *
                        </span>
                      </label>


                      <input id={"mb-value"} type={"text"} defaultValue={"1,60,000"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface tabular-nums focus:border-on-surface focus:ring-0"} />


                    </div>


                  </div>


                  <div className={"grid grid-cols-1 sm:grid-cols-2 gap-3"}>


                    <div className={"space-y-1.5"}>


                      <label htmlFor={"mb-start"} className={"block font-label text-label-md text-on-surface"}>
                        Start Date 
                        <span className={"text-danger"}>
                          *
                        </span>
                      </label>


                      <input id={"mb-start"} type={"date"} defaultValue={"2027-02-15"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface tabular-nums focus:border-on-surface focus:ring-0"} />


                    </div>


                    <div className={"space-y-1.5"}>


                      <label htmlFor={"mb-end"} className={"block font-label text-label-md text-on-surface"}>
                        End Date 
                        <span className={"text-danger"}>
                          *
                        </span>
                      </label>


                      <input id={"mb-end"} type={"date"} defaultValue={"2027-02-21"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface tabular-nums focus:border-on-surface focus:ring-0"} />


                    </div>


                  </div>


                  <div className={"rounded bg-adpinz-yellow-soft border border-adpinz-yellow-tint p-3 flex items-start gap-2.5"}>


                    <span className={"material-symbols-outlined text-[18px] text-on-warning-bg shrink-0 mt-0.5"} aria-hidden={"true"}>
                      info
                    </span>


                    <p className={"font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                      Saving immediately marks these dates unavailable on Adpinz Marketplace and all authorized partner portals.
                    </p>


                  </div>


                  <button id={"save-lock-btn"} type={"submit"} className={"w-full h-10 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change"}>


                    <span data-design-text-token={"button-md"}>
                      Save Booking & Lock Availability
                    </span>


                  </button>


                  <p id={"lock-feedback"} hidden className={"font-label text-label-sm text-success text-center"} data-design-text-token={"label-sm"}>
                    Booking saved and locked live across Adpinz Marketplace.
                  </p>


                </form>


              </article>




              <article className={"xl:col-span-7 bg-surface border border-border rounded-md shadow-sm overflow-hidden"}>


                <header className={"px-5 py-4 border-b border-border-subtle flex items-center justify-between gap-4"}>


                  <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                    Active Channel Locks (Feb 2027)
                  </h2>


                  <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                    Real-time conflict protection
                  </span>


                </header>


                <div className={"overflow-x-auto"}>


                  <table className={"w-full text-left border-collapse"}>


                    <thead>


                      <tr className={"bg-surface-subtle border-b border-border"}>


                        <th scope={"col"} className={"py-3 pl-4 pr-2 font-label text-label-sm text-on-surface-muted"}>
                          <span data-design-text-token={"label-sm"}>
                            Booking / Block
                          </span>
                        </th>


                        <th scope={"col"} className={"py-3 px-2 font-label text-label-sm text-on-surface-muted"}>
                          <span data-design-text-token={"label-sm"}>
                            Property
                          </span>
                        </th>


                        <th scope={"col"} className={"py-3 px-2 font-label text-label-sm text-on-surface-muted"}>
                          <span data-design-text-token={"label-sm"}>
                            Dates
                          </span>
                        </th>


                        <th scope={"col"} className={"py-3 px-2 font-label text-label-sm text-on-surface-muted"}>
                          <span data-design-text-token={"label-sm"}>
                            Source
                          </span>
                        </th>


                        <th scope={"col"} className={"py-3 pl-2 pr-4 font-label text-label-sm text-on-surface-muted text-right"}>
                          <span data-design-text-token={"label-sm"}>
                            Status
                          </span>
                        </th>


                      </tr>


                    </thead>


                    <tbody id={"locks-table-body"} className={"divide-y divide-border-subtle"}>


                      <tr className={"h-14 hover:bg-surface-subtle transition-colors duration-state-change"}>


                        <td className={"pl-4 pr-2 py-3"}>


                          <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                            FinEdge India
                          </p>


                          <span className={"font-body text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                            #BK-4102
                          </span>


                        </td>


                        <td className={"px-2 py-3 font-body text-body-sm text-on-surface"}>
                          HD-001 · Necklace Rd
                        </td>


                        <td className={"px-2 py-3 font-body text-body-sm text-on-surface-muted tabular-nums whitespace-nowrap"}>
                          01–14 Feb
                        </td>


                        <td className={"px-2 py-3"}>


                          <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption whitespace-nowrap"} data-design-text-token={"caption"}>
                            Adpinz Online
                          </span>


                        </td>


                        <td className={"pl-2 pr-4 py-3 text-right"}>


                          <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-caption whitespace-nowrap"} data-design-text-token={"caption"}>
                            Confirmed
                          </span>


                        </td>


                      </tr>


                      <tr className={"h-14 hover:bg-surface-subtle transition-colors duration-state-change"}>


                        <td className={"pl-4 pr-2 py-3"}>


                          <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                            MetroMart Retail
                          </p>


                          <span className={"font-body text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                            #BK-4098
                          </span>


                        </td>


                        <td className={"px-2 py-3 font-body text-body-sm text-on-surface"}>
                          HD-002 · Hitech City
                        </td>


                        <td className={"px-2 py-3 font-body text-body-sm text-on-surface-muted tabular-nums whitespace-nowrap"}>
                          01–28 Feb
                        </td>


                        <td className={"px-2 py-3"}>


                          <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption whitespace-nowrap"} data-design-text-token={"caption"}>
                            Manual / Direct
                          </span>


                        </td>


                        <td className={"pl-2 pr-4 py-3 text-right"}>


                          <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-caption whitespace-nowrap"} data-design-text-token={"caption"}>
                            Active
                          </span>


                        </td>


                      </tr>


                      <tr className={"h-14 hover:bg-surface-subtle transition-colors duration-state-change"}>


                        <td className={"pl-4 pr-2 py-3"}>


                          <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                            SkylineGroup
                          </p>


                          <span className={"font-body text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                            #BK-4105 · Spark
                          </span>


                        </td>


                        <td className={"px-2 py-3 font-body text-body-sm text-on-surface"}>
                          HD-005 · Shamshabad
                        </td>


                        <td className={"px-2 py-3 font-body text-body-sm text-on-surface-muted tabular-nums whitespace-nowrap"}>
                          01–14 Feb
                        </td>


                        <td className={"px-2 py-3"}>


                          <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-caption whitespace-nowrap"} data-design-text-token={"caption"}>
                            Partner Booking
                          </span>


                        </td>


                        <td className={"pl-2 pr-4 py-3 text-right"}>


                          <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-caption whitespace-nowrap"} data-design-text-token={"caption"}>
                            Confirmed
                          </span>


                        </td>


                      </tr>


                      <tr className={"h-14 hover:bg-surface-subtle transition-colors duration-state-change"}>


                        <td className={"pl-4 pr-2 py-3"}>


                          <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                            LED Upgrade
                          </p>


                          <span className={"font-body text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                            #BLK-104
                          </span>


                        </td>


                        <td className={"px-2 py-3 font-body text-body-sm text-on-surface"}>
                          HD-003 · Gachibowli
                        </td>


                        <td className={"px-2 py-3 font-body text-body-sm text-on-surface-muted tabular-nums whitespace-nowrap"}>
                          22–28 Feb
                        </td>


                        <td className={"px-2 py-3"}>


                          <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted font-label text-caption whitespace-nowrap"} data-design-text-token={"caption"}>
                            Blocked
                          </span>


                        </td>


                        <td className={"pl-2 pr-4 py-3 text-right"}>


                          <button type={"button"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                            Release
                          </button>


                        </td>


                      </tr>


                    </tbody>


                  </table>


                </div>


              </article>


            </section>


          </main>


        </div>


      </div>


    </div>
  );
}
