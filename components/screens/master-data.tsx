/* eslint-disable */
export function MasterDataScreen() {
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


              <a href={"/provider/master-data"} aria-current={"page"} className={"flex items-center justify-between px-3 py-2 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"flex items-center gap-2.5"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    tune
                  </span>


                  <span data-design-text-token={"label-lg"}>
                    Master Data
                  </span>


                </span>


                <span className={"px-2 py-0.5 rounded-full bg-sidebar-bg text-adpinz-yellow font-label text-label-sm tabular-nums"} data-design-text-token={"label-sm"}>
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
                Master Data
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




            <section className={"rounded-xl border border-border bg-gradient-to-r from-adpinz-yellow-soft via-adpinz-yellow-soft to-surface p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm"} aria-label={"Master Data Header"}>


              <div className={"space-y-1.5"}>


                <div className={"flex flex-wrap items-center gap-2"}>


                  <span className={"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>


                    <span className={"w-2 h-2 rounded-full bg-success"} />


                    <span>
                      Synced Across Application
                    </span>


                  </span>


                  <span className={"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-label-sm tabular-nums"} data-design-text-token={"label-sm"}>


                    <span>
                      16 Master Dropdowns
                    </span>


                  </span>


                </div>


                <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                  Application Dropdowns & Reference Catalog
                </h2>


              </div>


              <div className={"flex flex-wrap items-center gap-3 shrink-0"}>


                <a href={"/provider/master-data/new"} className={"inline-flex items-center justify-center gap-2 h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    add
                  </span>


                  <span data-design-text-token={"button-md"}>
                    Add Master Dropdown
                  </span>


                </a>


              </div>


            </section>




            <section className={"grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"} aria-label={"Master Data Metrics"}>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Master Dropdowns
                  </span>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    16
                  </p>


                  <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                    Extracted from all forms
                  </span>


                </div>


                <div className={"w-10 h-10 rounded bg-adpinz-yellow-soft text-on-warning-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    tune
                  </span>


                </div>


              </article>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Total Active Values
                  </span>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    68
                  </p>


                  <span className={"font-body text-body-sm text-success"} data-design-text-token={"body-sm"}>
                    All options active
                  </span>


                </div>


                <div className={"w-10 h-10 rounded bg-success-bg text-on-success-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    checklist
                  </span>


                </div>


              </article>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Linked Screens
                  </span>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    14
                  </p>


                  <span className={"font-body text-body-sm text-info"} data-design-text-token={"body-sm"}>
                    Create, Edit & Filter views
                  </span>


                </div>


                <div className={"w-10 h-10 rounded bg-info-bg text-on-info-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    link
                  </span>


                </div>


              </article>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Propagation Mode
                  </span>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    Live
                  </p>


                  <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                    Instant form sync
                  </span>


                </div>


                <div className={"w-10 h-10 rounded bg-purple-bg text-on-purple-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    sync
                  </span>


                </div>


              </article>


            </section>




            <section className={"bg-surface border border-border rounded-md shadow-sm overflow-hidden"} aria-label={"Master Dropdowns Catalog"}>


              <div className={"px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-4"}>


                <div className={"flex flex-wrap items-center gap-2"}>


                  <button type={"button"} data-md-filter={"all"} className={"px-3 py-1.5 rounded-full bg-sidebar-bg text-adpinz-yellow font-label text-label-sm"}>
                    All (16)
                  </button>


                  <button type={"button"} data-md-filter={"Inventory"} className={"px-3 py-1.5 rounded-full bg-surface-subtle text-on-surface-muted border border-border font-label text-label-sm"}>
                    Inventory
                  </button>


                  <button type={"button"} data-md-filter={"Geography"} className={"px-3 py-1.5 rounded-full bg-surface-subtle text-on-surface-muted border border-border font-label text-label-sm"}>
                    Geography
                  </button>


                  <button type={"button"} data-md-filter={"Bookings"} className={"px-3 py-1.5 rounded-full bg-surface-subtle text-on-surface-muted border border-border font-label text-label-sm"}>
                    Bookings
                  </button>


                  <button type={"button"} data-md-filter={"Partners"} className={"px-3 py-1.5 rounded-full bg-surface-subtle text-on-surface-muted border border-border font-label text-label-sm"}>
                    Partners
                  </button>


                  <button type={"button"} data-md-filter={"Customers"} className={"px-3 py-1.5 rounded-full bg-surface-subtle text-on-surface-muted border border-border font-label text-label-sm"}>
                    Customers
                  </button>


                  <button type={"button"} data-md-filter={"Billing"} className={"px-3 py-1.5 rounded-full bg-surface-subtle text-on-surface-muted border border-border font-label text-label-sm"}>
                    Billing & Proof
                  </button>


                </div>


                <div className={"relative"}>


                  <span className={"material-symbols-outlined text-[18px] text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"} aria-hidden={"true"}>
                    search
                  </span>


                  <input id={"md-search"} type={"search"} placeholder={"Search dropdown or page..."} className={"h-10 pl-9 pr-3 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"} />


                </div>


              </div>


              <div className={"overflow-x-auto"}>


                <table className={"w-full text-left border-collapse"}>


                  <thead>


                    <tr className={"bg-surface-subtle border-b border-border"}>


                      <th scope={"col"} className={"py-3 pl-5 pr-3 font-label text-label-sm text-on-surface-muted"}>
                        <span data-design-text-token={"label-sm"}>
                          Dropdown Field
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-3 font-label text-label-sm text-on-surface-muted"}>
                        <span data-design-text-token={"label-sm"}>
                          Module
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-3 font-label text-label-sm text-on-surface-muted"}>
                        <span data-design-text-token={"label-sm"}>
                          Configured Options
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-3 font-label text-label-sm text-on-surface-muted"}>
                        <span data-design-text-token={"label-sm"}>
                          Used On Pages
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 pl-3 pr-5 font-label text-label-sm text-on-surface-muted text-right"}>
                        <span data-design-text-token={"label-sm"}>
                          Actions
                        </span>
                      </th>


                    </tr>


                  </thead>


                  <tbody id={"md-tbody"} className={"divide-y divide-border-subtle"}>


                    <tr data-md-module={"Inventory"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Ad Type / Media Format
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          key: ad_type · 3 options
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"px-2.5 py-0.5 rounded-full bg-adpinz-yellow-soft text-on-warning-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Inventory
                        </span>
                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"}>
                        Hoarding / Billboard, Unipole, LED Billboard (DOOH)
                      </td>


                      <td className={"px-3 py-3.5"}>


                        <div className={"flex flex-wrap gap-1.5"}>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Add Hoarding
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Edit Hoarding
                          </span>


                        </div>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right whitespace-nowrap"}>


                        <a href={"/provider/master-data/1/edit"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                          Edit
                        </a>


                      </td>


                    </tr>


                    <tr data-md-module={"Inventory"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Media Type
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          key: spec_media · 2 options
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"px-2.5 py-0.5 rounded-full bg-adpinz-yellow-soft text-on-warning-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Inventory
                        </span>
                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"}>
                        Static, Digital (DOOH)
                      </td>


                      <td className={"px-3 py-3.5"}>


                        <div className={"flex flex-wrap gap-1.5"}>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Add Hoarding
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Edit Hoarding
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-surface-subtle border border-border text-on-surface font-label text-caption"} data-design-text-token={"caption"}>
                            Hoardings List
                          </span>


                        </div>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right whitespace-nowrap"}>


                        <a href={"/provider/master-data/1/edit"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                          Edit
                        </a>


                      </td>


                    </tr>


                    <tr data-md-module={"Inventory"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Hoarding Size (W x H)
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          key: spec_size · 4 options
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"px-2.5 py-0.5 rounded-full bg-adpinz-yellow-soft text-on-warning-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Inventory
                        </span>
                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface tabular-nums"}>
                        60 ft x 20 ft, 50 ft x 20 ft, 40 ft x 15 ft, 30 ft x 10 ft
                      </td>


                      <td className={"px-3 py-3.5"}>


                        <div className={"flex flex-wrap gap-1.5"}>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Add Hoarding
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Edit Hoarding
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-surface-subtle border border-border text-on-surface font-label text-caption"} data-design-text-token={"caption"}>
                            Hoardings List
                          </span>


                        </div>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right whitespace-nowrap"}>


                        <a href={"/provider/master-data/1/edit"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                          Edit
                        </a>


                      </td>


                    </tr>


                    <tr data-md-module={"Inventory"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Illumination Type
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          key: spec_illumination · 3 options
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"px-2.5 py-0.5 rounded-full bg-adpinz-yellow-soft text-on-warning-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Inventory
                        </span>
                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"}>
                        Backlit (Night Visibility), Frontlit (Floodlights), Non-lit
                      </td>


                      <td className={"px-3 py-3.5"}>


                        <div className={"flex flex-wrap gap-1.5"}>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Add Hoarding
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Edit Hoarding
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-surface-subtle border border-border text-on-surface font-label text-caption"} data-design-text-token={"caption"}>
                            Hoardings List
                          </span>


                        </div>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right whitespace-nowrap"}>


                        <a href={"/provider/master-data/1/edit"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                          Edit
                        </a>


                      </td>


                    </tr>


                    <tr data-md-module={"Inventory"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Facing / Direction
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          key: spec_facing · 3 options
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"px-2.5 py-0.5 rounded-full bg-adpinz-yellow-soft text-on-warning-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Inventory
                        </span>
                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"}>
                        Towards Tank Bund, Towards Khairatabad, Both Sides
                      </td>


                      <td className={"px-3 py-3.5"}>


                        <div className={"flex flex-wrap gap-1.5"}>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Add Hoarding
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Edit Hoarding
                          </span>


                        </div>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right whitespace-nowrap"}>


                        <a href={"/provider/master-data/1/edit"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                          Edit
                        </a>


                      </td>


                    </tr>


                    <tr data-md-module={"Inventory"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Site Metrics (Density / Visibility / Exposure)
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          key: site_metrics · 9 options
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"px-2.5 py-0.5 rounded-full bg-adpinz-yellow-soft text-on-warning-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Inventory
                        </span>
                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"}>
                        High, Very High, Medium · Excellent, Prime, Good
                      </td>


                      <td className={"px-3 py-3.5"}>


                        <div className={"flex flex-wrap gap-1.5"}>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Add Hoarding
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Edit Hoarding
                          </span>


                        </div>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right whitespace-nowrap"}>


                        <a href={"/provider/master-data/1/edit"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                          Edit
                        </a>


                      </td>


                    </tr>


                    <tr data-md-module={"Inventory"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Billing Cycle & Min Duration
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          key: billing_duration · 6 options
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"px-2.5 py-0.5 rounded-full bg-adpinz-yellow-soft text-on-warning-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Inventory
                        </span>
                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"}>
                        Per Month, Per Week, Per Campaign · 15 Days, 1 Month, 3 Months
                      </td>


                      <td className={"px-3 py-3.5"}>


                        <div className={"flex flex-wrap gap-1.5"}>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Add Hoarding
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Edit Hoarding
                          </span>


                        </div>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right whitespace-nowrap"}>


                        <a href={"/provider/master-data/1/edit"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                          Edit
                        </a>


                      </td>


                    </tr>


                    <tr data-md-module={"Geography"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          States & Cities
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          key: geo_locations · 7 options
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Geography
                        </span>
                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"}>
                        Telangana (Hyderabad, Warangal, Secunderabad), Karnataka, Maharashtra, Tamil Nadu
                      </td>


                      <td className={"px-3 py-3.5"}>


                        <div className={"flex flex-wrap gap-1.5"}>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Add Hoarding
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Edit Hoarding
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-surface-subtle border border-border text-on-surface font-label text-caption"} data-design-text-token={"caption"}>
                            Hoardings List
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-surface-subtle border border-border text-on-surface font-label text-caption"} data-design-text-token={"caption"}>
                            Home Page
                          </span>


                        </div>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right whitespace-nowrap"}>


                        <a href={"/provider/master-data/1/edit"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                          Edit
                        </a>


                      </td>


                    </tr>


                    <tr data-md-module={"Bookings"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Booking Channel / Source
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          key: bk_channel · 4 options
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Bookings
                        </span>
                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"}>
                        Adpinz Online, Manual / Direct Client, Partner Offline Order, Agency Walk-In
                      </td>


                      <td className={"px-3 py-3.5"}>


                        <div className={"flex flex-wrap gap-1.5"}>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Create Booking
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Edit Booking
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-surface-subtle border border-border text-on-surface font-label text-caption"} data-design-text-token={"caption"}>
                            Calendar
                          </span>


                        </div>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right whitespace-nowrap"}>


                        <a href={"/provider/master-data/1/edit"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                          Edit
                        </a>


                      </td>


                    </tr>


                    <tr data-md-module={"Bookings"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Booking & Payment Status
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          key: bk_status · 8 options
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Bookings
                        </span>
                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"}>
                        Active, Confirmed, Upcoming, Completed, Cancelled · Paid, Partially Paid, Pending
                      </td>


                      <td className={"px-3 py-3.5"}>


                        <div className={"flex flex-wrap gap-1.5"}>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Edit Booking
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-surface-subtle border border-border text-on-surface font-label text-caption"} data-design-text-token={"caption"}>
                            Bookings List
                          </span>


                        </div>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right whitespace-nowrap"}>


                        <a href={"/provider/master-data/1/edit"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                          Edit
                        </a>


                      </td>


                    </tr>


                    <tr data-md-module={"Partners"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Partner Category
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          key: partner_type · 4 options
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Partners
                        </span>
                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"}>
                        Media Buying Agency, Regional Reseller, OOH Specialist Partner, Digital & Mall Network
                      </td>


                      <td className={"px-3 py-3.5"}>


                        <div className={"flex flex-wrap gap-1.5"}>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Add Partner
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Edit Partner
                          </span>


                        </div>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right whitespace-nowrap"}>


                        <a href={"/provider/master-data/1/edit"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                          Edit
                        </a>


                      </td>


                    </tr>


                    <tr data-md-module={"Partners"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Partner Access Scope & Margin
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          key: partner_scope · 7 options
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Partners
                        </span>
                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"}>
                        All Outdoor, All Indoor, All Digital, Full Portfolio · Net -10%, Net -15%, Standard 0%
                      </td>


                      <td className={"px-3 py-3.5"}>


                        <div className={"flex flex-wrap gap-1.5"}>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Add Partner
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Edit Partner
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-surface-subtle border border-border text-on-surface font-label text-caption"} data-design-text-token={"caption"}>
                            Partners List
                          </span>


                        </div>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right whitespace-nowrap"}>


                        <a href={"/provider/master-data/1/edit"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                          Edit
                        </a>


                      </td>


                    </tr>


                    <tr data-md-module={"Customers"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Customer Source & Tax Verification
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          key: cust_source_tax · 6 options
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Customers
                        </span>
                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"}>
                        Adpinz Buyer, Direct Client, Partner Account · Verified GSTIN, Pending, Unregistered
                      </td>


                      <td className={"px-3 py-3.5"}>


                        <div className={"flex flex-wrap gap-1.5"}>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Edit Customer
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-surface-subtle border border-border text-on-surface font-label text-caption"} data-design-text-token={"caption"}>
                            Customers List
                          </span>


                        </div>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right whitespace-nowrap"}>


                        <a href={"/provider/master-data/1/edit"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                          Edit
                        </a>


                      </td>


                    </tr>


                    <tr data-md-module={"Billing"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Payment Terms
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          key: payment_terms · 4 options
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Billing & Proof
                        </span>
                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"}>
                        100% Advance, 50% Advance · 50% on Proof, Net 15 Days, Net 30 Days
                      </td>


                      <td className={"px-3 py-3.5"}>


                        <div className={"flex flex-wrap gap-1.5"}>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Create Booking
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Edit Booking
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Add Customer
                          </span>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Edit Customer
                          </span>


                        </div>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right whitespace-nowrap"}>


                        <a href={"/provider/master-data/1/edit"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                          Edit
                        </a>


                      </td>


                    </tr>


                    <tr data-md-module={"Billing"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Site Proof Check Type & Condition
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          key: proof_checks · 7 options
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Billing & Proof
                        </span>
                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"}>
                        Daytime Geo-Tagged, Night Illumination, Mid-Campaign Audit · Intact & Illuminated
                      </td>


                      <td className={"px-3 py-3.5"}>


                        <div className={"flex flex-wrap gap-1.5"}>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Upload Site Proof
                          </span>


                        </div>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right whitespace-nowrap"}>


                        <a href={"/provider/master-data/1/edit"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                          Edit
                        </a>


                      </td>


                    </tr>


                    <tr data-md-module={"Billing"} className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Payment Mode
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          key: payment_mode · 4 options
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-caption"} data-design-text-token={"caption"}>
                          Billing & Proof
                        </span>
                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"}>
                        NEFT / RTGS Transfer, Adpinz Escrow Payout, UPI / Corporate Card, Cheque / DD
                      </td>


                      <td className={"px-3 py-3.5"}>


                        <div className={"flex flex-wrap gap-1.5"}>


                          <span className={"px-2 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                            Record Payment
                          </span>


                        </div>


                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right whitespace-nowrap"}>


                        <a href={"/provider/master-data/1/edit"} className={"font-label text-label-sm text-info hover:underline"} data-design-text-token={"label-sm"}>
                          Edit
                        </a>


                      </td>


                    </tr>


                  </tbody>


                </table>


              </div>


            </section>


          </main>


        </div>


      </div>


    </div>
  );
}
