/* eslint-disable */
export function ReportsScreen() {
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


              <a href={"/provider/reports"} aria-current={"page"} className={"flex items-center gap-2.5 px-3 py-2 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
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
                Reports & Analytics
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




            <section className={"rounded-xl border border-border bg-gradient-to-r from-adpinz-yellow-soft via-adpinz-yellow-soft to-surface p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm"} aria-label={"Analytics Overview"}>


              <div className={"space-y-1.5 max-w-2xl"}>


                <div className={"flex flex-wrap items-center gap-2"}>


                  <span className={"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>


                    <span className={"w-2 h-2 rounded-full bg-success"} />


                    <span>
                      Live Channel Attribution
                    </span>


                  </span>


                  <span className={"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>


                    <span>
                      Q1 2027 Performance
                    </span>


                  </span>


                </div>


                <h2 className={"font-headline text-headline-md text-on-surface text-balance"} data-design-text-token={"headline-md"}>
                  Inventory Utilization & Channel Analytics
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


                <a href={"/provider/payments"} className={"inline-flex items-center justify-center gap-2 h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    receipt_long
                  </span>


                  <span data-design-text-token={"button-md"}>
                    View Financial Ledger
                  </span>


                </a>


              </div>


            </section>




            <section className={"grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"} aria-label={"Analytics Metrics"}>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <p className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Portfolio Occupancy
                  </p>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    78%
                  </p>


                  <p className={"font-body text-caption text-success"} data-design-text-token={"caption"}>
                    34 of 44 sites booked
                  </p>


                </div>


                <div className={"w-11 h-11 rounded bg-success-bg text-on-success-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>
                    donut_large
                  </span>


                </div>


              </article>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <p className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Q1 Gross Revenue
                  </p>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    ₹48.60L
                  </p>


                  <p className={"font-body text-caption text-success"} data-design-text-token={"caption"}>
                    +19% vs Q4 2026
                  </p>


                </div>


                <div className={"w-11 h-11 rounded bg-info-bg text-on-info-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>
                    trending_up
                  </span>


                </div>


              </article>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <p className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Avg. Yield / Site
                  </p>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    ₹1.42L
                  </p>


                  <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                    Monthly realized rate
                  </p>


                </div>


                <div className={"w-11 h-11 rounded bg-warning-bg text-on-warning-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>
                    monitoring
                  </span>


                </div>


              </article>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <p className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Marketplace Share
                  </p>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    42%
                  </p>


                  <p className={"font-body text-caption text-on-purple-bg"} data-design-text-token={"caption"}>
                    Adpinz + Partner pull
                  </p>


                </div>


                <div className={"w-11 h-11 rounded bg-purple-bg text-on-purple-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>
                    hub
                  </span>


                </div>


              </article>


            </section>




            <section className={"grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-start"} aria-label={"Channel and Category Analytics"}>




              <div className={"xl:col-span-7 space-y-gutter-lg"}>


                <div className={"bg-surface border border-border rounded-md p-5 shadow-sm space-y-4"}>


                  <div className={"flex items-center justify-between pb-3 border-b border-border"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                      Revenue by Booking Channel
                    </h3>


                    <span className={"font-label text-label-sm text-on-surface-muted tabular-nums"} data-design-text-token={"label-sm"}>
                      Q1 2027 · ₹48.60L
                    </span>


                  </div>


                  <div className={"space-y-3.5"}>


                    <div className={"space-y-1.5"}>


                      <div className={"flex items-center justify-between text-body-sm"}>


                        <span className={"font-label text-label-md text-on-surface"}>
                          Adpinz Online Marketplace
                        </span>


                        <span className={"font-label text-label-md text-on-surface tabular-nums"}>
                          ₹20.40L (42%)
                        </span>


                      </div>


                      <div className={"w-full h-2.5 rounded-full bg-surface-subtle overflow-hidden"}>


                        <div className={"h-full bg-info rounded-full"} style={{"width":"42%"}} />


                      </div>


                    </div>


                    <div className={"space-y-1.5"}>


                      <div className={"flex items-center justify-between text-body-sm"}>


                        <span className={"font-label text-label-md text-on-surface"}>
                          Manual / Direct Sales
                        </span>


                        <span className={"font-label text-label-md text-on-surface tabular-nums"}>
                          ₹17.50L (36%)
                        </span>


                      </div>


                      <div className={"w-full h-2.5 rounded-full bg-surface-subtle overflow-hidden"}>


                        <div className={"h-full bg-adpinz-yellow rounded-full"} style={{"width":"36%"}} />


                      </div>


                    </div>


                    <div className={"space-y-1.5"}>


                      <div className={"flex items-center justify-between text-body-sm"}>


                        <span className={"font-label text-label-md text-on-surface"}>
                          Authorized Partner Network
                        </span>


                        <span className={"font-label text-label-md text-on-surface tabular-nums"}>
                          ₹10.70L (22%)
                        </span>


                      </div>


                      <div className={"w-full h-2.5 rounded-full bg-surface-subtle overflow-hidden"}>


                        <div className={"h-full bg-purple rounded-full"} style={{"width":"22%"}} />


                      </div>


                    </div>


                  </div>


                </div>


                <div className={"bg-surface border border-border rounded-md shadow-sm overflow-hidden"}>


                  <div className={"px-5 py-4 border-b border-border"}>


                    <h3 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                      Category Performance
                    </h3>


                  </div>


                  <div className={"overflow-x-auto"}>


                    <table className={"w-full text-left border-collapse"}>


                      <thead>


                        <tr className={"bg-surface-subtle border-b border-border"}>


                          <th className={"pl-5 pr-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                            Category
                          </th>


                          <th className={"px-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                            Sites
                          </th>


                          <th className={"px-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                            Occupancy
                          </th>


                          <th className={"pl-3 pr-5 py-3 font-label text-label-sm text-on-surface-muted uppercase text-right"} data-design-text-token={"label-sm"}>
                            Q1 Revenue
                          </th>


                        </tr>


                      </thead>


                      <tbody className={"divide-y divide-border-subtle"}>


                        <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                          <td className={"pl-5 pr-3 py-3 font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                            Outdoor Hoardings & Unipoles
                          </td>


                          <td className={"px-3 py-3 font-body text-body-sm text-on-surface tabular-nums"} data-design-text-token={"body-sm"}>
                            22
                          </td>


                          <td className={"px-3 py-3 font-label text-label-md text-success tabular-nums"} data-design-text-token={"label-md"}>
                            86%
                          </td>


                          <td className={"pl-3 pr-5 py-3 text-right font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                            ₹26.80L
                          </td>


                        </tr>


                        <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                          <td className={"pl-5 pr-3 py-3 font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                            DOOH / LED Billboards
                          </td>


                          <td className={"px-3 py-3 font-body text-body-sm text-on-surface tabular-nums"} data-design-text-token={"body-sm"}>
                            08
                          </td>


                          <td className={"px-3 py-3 font-label text-label-md text-success tabular-nums"} data-design-text-token={"label-md"}>
                            82%
                          </td>


                          <td className={"pl-3 pr-5 py-3 text-right font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                            ₹11.40L
                          </td>


                        </tr>


                        <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                          <td className={"pl-5 pr-3 py-3 font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                            Mall & Cinema Indoor
                          </td>


                          <td className={"px-3 py-3 font-body text-body-sm text-on-surface tabular-nums"} data-design-text-token={"body-sm"}>
                            09
                          </td>


                          <td className={"px-3 py-3 font-label text-label-md text-info tabular-nums"} data-design-text-token={"label-md"}>
                            68%
                          </td>


                          <td className={"pl-3 pr-5 py-3 text-right font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                            ₹6.90L
                          </td>


                        </tr>


                        <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                          <td className={"pl-5 pr-3 py-3 font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                            Transit & Bus Shelters
                          </td>


                          <td className={"px-3 py-3 font-body text-body-sm text-on-surface tabular-nums"} data-design-text-token={"body-sm"}>
                            05
                          </td>


                          <td className={"px-3 py-3 font-label text-label-md text-on-warning-bg tabular-nums"} data-design-text-token={"label-md"}>
                            60%
                          </td>


                          <td className={"pl-3 pr-5 py-3 text-right font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                            ₹3.50L
                          </td>


                        </tr>


                      </tbody>


                    </table>


                  </div>


                </div>


              </div>




              <div className={"xl:col-span-5 bg-surface border border-border rounded-md p-5 shadow-sm space-y-4"}>


                <div className={"pb-3 border-b border-border"}>


                  <h3 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                    Top Performing Sites
                  </h3>


                  <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                    Highest occupancy & realized yield in Q1 2027
                  </p>


                </div>


                <div className={"space-y-4"}>


                  <div className={"p-3.5 rounded bg-surface-subtle border border-border-subtle space-y-2"}>


                    <div className={"flex items-start justify-between gap-2"}>


                      <div>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Necklace Road Junction Hoarding
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          Outdoor · 40×20 ft Backlit
                        </p>


                      </div>


                      <span className={"px-2 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm tabular-nums"}>
                        96%
                      </span>


                    </div>


                    <div className={"w-full h-2 rounded-full bg-surface overflow-hidden"}>


                      <div className={"h-full bg-success rounded-full"} style={{"width":"96%"}} />


                    </div>


                    <p className={"font-body text-caption text-on-surface-muted tabular-nums"}>
                      Q1 Yield: ₹8,40,000 · 2 Bookings
                    </p>


                  </div>


                  <div className={"p-3.5 rounded bg-surface-subtle border border-border-subtle space-y-2"}>


                    <div className={"flex items-start justify-between gap-2"}>


                      <div>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          HITEC City Cyber Towers LED
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          DOOH · 30×15 ft Digital
                        </p>


                      </div>


                      <span className={"px-2 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm tabular-nums"}>
                        92%
                      </span>


                    </div>


                    <div className={"w-full h-2 rounded-full bg-surface overflow-hidden"}>


                      <div className={"h-full bg-success rounded-full"} style={{"width":"92%"}} />


                    </div>


                    <p className={"font-body text-caption text-on-surface-muted tabular-nums"}>
                      Q1 Yield: ₹7,70,000 · Partner + Online
                    </p>


                  </div>


                  <div className={"p-3.5 rounded bg-surface-subtle border border-border-subtle space-y-2"}>


                    <div className={"flex items-start justify-between gap-2"}>


                      <div>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Shamshabad Airport Approach
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          Outdoor · 50×25 ft Gantry
                        </p>


                      </div>


                      <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm tabular-nums"}>
                        89%
                      </span>


                    </div>


                    <div className={"w-full h-2 rounded-full bg-surface overflow-hidden"}>


                      <div className={"h-full bg-info rounded-full"} style={{"width":"89%"}} />


                    </div>


                    <p className={"font-body text-caption text-on-surface-muted tabular-nums"}>
                      Q1 Yield: ₹10,20,000 · 2 Bookings
                    </p>


                  </div>


                  <div className={"p-3.5 rounded bg-surface-subtle border border-border-subtle space-y-2"}>


                    <div className={"flex items-start justify-between gap-2"}>


                      <div>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Gachibowli ORR Unipole
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          Outdoor · 30×20 ft Unipole
                        </p>


                      </div>


                      <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm tabular-nums"}>
                        85%
                      </span>


                    </div>


                    <div className={"w-full h-2 rounded-full bg-surface overflow-hidden"}>


                      <div className={"h-full bg-info rounded-full"} style={{"width":"85%"}} />


                    </div>


                    <p className={"font-body text-caption text-on-surface-muted tabular-nums"}>
                      Q1 Yield: ₹5,80,000 · Direct + Online
                    </p>


                  </div>


                </div>


              </div>


            </section>


          </main>


        </div>


      </div>


    </div>
  );
}
