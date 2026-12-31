/* eslint-disable */
export function EnquiriesScreen() {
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
              Partner Dashboard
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


              <a href={"/provider/enquiries-quotations"} aria-current={"page"} className={"flex items-center justify-between px-3 py-2 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"flex items-center gap-2.5"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    mail
                  </span>


                  <span data-design-text-token={"label-lg"}>
                    Enquiries
                  </span>


                </span>


                <span className={"px-2 py-0.5 rounded-full bg-sidebar-bg text-adpinz-yellow font-label text-label-sm tabular-nums"} data-design-text-token={"label-sm"}>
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
                Enquiries & Quotations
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
                    Partner
                  </span>


                </span>


                <span className={"material-symbols-outlined text-[18px] text-on-surface-muted hidden md:inline-block"} aria-hidden={"true"}>
                  keyboard_arrow_down
                </span>


              </button>


            </div>


          </header>




          <main className={"flex-1 p-page-margin space-y-gutter-lg max-w-[1600px] w-full mx-auto"}>




            <section className={"rounded-xl border border-border bg-gradient-to-r from-adpinz-yellow-soft via-adpinz-yellow-soft to-surface p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm"} aria-label={"Sales Pipeline Overview"}>


              <div className={"space-y-1.5 max-w-2xl"}>


                <div className={"flex flex-wrap items-center gap-2"}>


                  <span className={"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>


                    <span>
                      12 Open Enquiries
                    </span>


                  </span>


                  <span className={"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>


                    <span className={"w-2 h-2 rounded-full bg-success"} />


                    <span>
                      One-Click Convert to Booking
                    </span>


                  </span>


                </div>


                <h2 className={"font-headline text-headline-md text-on-surface text-balance"} data-design-text-token={"headline-md"}>
                  Enquiries & Quotation Pipeline
                </h2>


              </div>


              <div className={"flex flex-wrap items-center gap-3 shrink-0"}>


                <a href={"/provider/bookings"} className={"inline-flex items-center justify-center gap-2 h-10 px-4 rounded bg-surface hover:bg-surface-subtle text-on-surface border border-border font-button text-button-md transition-colors duration-state-change whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    event_available
                  </span>


                  <span data-design-text-token={"button-md"}>
                    View Bookings
                  </span>


                </a>


                <a href={"/provider/enquiries-quotations/new"} className={"inline-flex items-center justify-center gap-2 h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    note_add
                  </span>


                  <span data-design-text-token={"button-md"}>
                    Create Quotation
                  </span>


                </a>


              </div>


            </section>




            <section className={"grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"} aria-label={"Pipeline Metrics"}>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <p className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    New Enquiries
                  </p>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    12
                  </p>


                  <p className={"font-body text-caption text-info"} data-design-text-token={"caption"}>
                    7 Adpinz · 5 Direct
                  </p>


                </div>


                <div className={"w-11 h-11 rounded bg-info-bg text-on-info-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>
                    mail
                  </span>


                </div>


              </article>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <p className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Quotations Sent
                  </p>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    09
                  </p>


                  <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                    ₹26.40L active quoted value
                  </p>


                </div>


                <div className={"w-11 h-11 rounded bg-warning-bg text-on-warning-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>
                    description
                  </span>


                </div>


              </article>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <p className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Conversion Rate
                  </p>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    38%
                  </p>


                  <p className={"font-body text-caption text-success"} data-design-text-token={"caption"}>
                    +6% vs last month
                  </p>


                </div>


                <div className={"w-11 h-11 rounded bg-success-bg text-on-success-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>
                    trending_up
                  </span>


                </div>


              </article>


              <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-center justify-between gap-3"}>


                <div className={"space-y-1"}>


                  <p className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Converted This Month
                  </p>


                  <p className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    14
                  </p>


                  <p className={"font-body text-caption text-on-purple-bg"} data-design-text-token={"caption"}>
                    Auto-locked on calendar
                  </p>


                </div>


                <div className={"w-11 h-11 rounded bg-purple-bg text-on-purple-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>
                    verified
                  </span>


                </div>


              </article>


            </section>




            <div className={"space-y-5"}>


              <div className={"bg-surface border border-border rounded-xl p-1.5 shadow-sm flex flex-wrap items-center justify-between gap-2"}>


                <div className={"flex items-center gap-1 overflow-x-auto"} role={"tablist"} aria-label={"Pipeline Views"}>


                  <button type={"button"} id={"tab-enquiries"} data-tab={"enquiries"} role={"tab"} aria-selected={"true"} className={"inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-md shadow-sm transition-colors duration-state-change whitespace-nowrap"}>
                    Enquiries (05)
                  </button>


                  <button type={"button"} id={"tab-quotations"} data-tab={"quotations"} role={"tab"} aria-selected={"false"} className={"inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change whitespace-nowrap"}>
                    Quotations (04)
                  </button>


                </div>


                <div className={"flex items-center gap-2 shrink-0 px-1"}>


                  <a href={"/provider/enquiries-quotations/new"} className={"inline-flex items-center justify-center gap-2 h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md whitespace-nowrap"}>
                    + New Quotation
                  </a>


                </div>


              </div>


            <section className={"min-w-0 w-full bg-surface border border-border rounded-md shadow-sm overflow-hidden"} aria-label={"Enquiries and Quotation Workspace"}>


              <div id={"panel-enquiries"} className={"overflow-x-auto"}>


                <table className={"w-full text-left border-collapse"}>


                  <thead>


                    <tr className={"bg-surface-subtle border-b border-border"}>


                      <th className={"pl-5 pr-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                        Client & Source
                      </th>


                      <th className={"px-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                        Requested Site & Dates
                      </th>


                      <th className={"px-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                        Budget
                      </th>


                      <th className={"px-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                        Status
                      </th>


                      <th className={"pl-3 pr-5 py-3 font-label text-label-sm text-on-surface-muted uppercase text-right"} data-design-text-token={"label-sm"}>
                        Action
                      </th>


                    </tr>


                  </thead>


                  <tbody className={"divide-y divide-border-subtle"}>


                    <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Tanishq Jewellery
                        </p>


                        <p className={"font-body text-caption text-info"} data-design-text-token={"caption"}>
                          Adpinz Online · ENQ-089
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Necklace Road Junction
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                          Mar 01 – Mar 28, 2027
                        </p>


                      </td>


                      <td className={"px-3 py-3.5 font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                        ₹3.50L
                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          New
                        </span>
                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right"}>
                        <a href={"/provider/enquiries-quotations/new"} className={"inline-flex items-center gap-1 px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm"}>
                          Build Quote
                        </a>
                      </td>


                    </tr>


                    <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Hyundai Motor India
                        </p>


                        <p className={"font-body text-caption text-on-warning-bg"} data-design-text-token={"caption"}>
                          Direct Call · ENQ-088
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          HITEC City Cyber Towers LED
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                          Mar 10 – Apr 09, 2027
                        </p>


                      </td>


                      <td className={"px-3 py-3.5 font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                        ₹4.20L
                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          In Progress
                        </span>
                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right"}>
                        <a href={"/provider/enquiries-quotations/new"} className={"inline-flex items-center gap-1 px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm"}>
                          Build Quote
                        </a>
                      </td>


                    </tr>


                    <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Airtel 5G Plus
                        </p>


                        <p className={"font-body text-caption text-on-purple-bg"} data-design-text-token={"caption"}>
                          Partner Referral · ENQ-087
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Shamshabad Airport Approach
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                          Mar 22 – Apr 21, 2027
                        </p>


                      </td>


                      <td className={"px-3 py-3.5 font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                        ₹5.10L
                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Quotation Sent
                        </span>
                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right"}>
                        <a href={"/provider/enquiries-quotations/new"} className={"inline-flex items-center gap-1 px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm"}>
                          Update Quote
                        </a>
                      </td>


                    </tr>


                    <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Zomato Hyperpure
                        </p>


                        <p className={"font-body text-caption text-info"} data-design-text-token={"caption"}>
                          Adpinz Online · ENQ-085
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Necklace Road Junction
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                          Feb 01 – Feb 28, 2027
                        </p>


                      </td>


                      <td className={"px-3 py-3.5 font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                        ₹4.20L
                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Converted
                        </span>
                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right"}>
                        <a href={"/provider/bookings"} className={"inline-flex items-center gap-1 px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm"}>
                          View Booking
                        </a>
                      </td>


                    </tr>


                    <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Lenskart Studio
                        </p>


                        <p className={"font-body text-caption text-on-warning-bg"} data-design-text-token={"caption"}>
                          Direct Email · ENQ-084
                        </p>


                      </td>


                      <td className={"px-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Inorbit Mall Atrium Digital
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                          Mar 18 – Apr 17, 2027
                        </p>


                      </td>


                      <td className={"px-3 py-3.5 font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                        ₹1.80L
                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          New
                        </span>
                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right"}>
                        <a href={"/provider/enquiries-quotations/new"} className={"inline-flex items-center gap-1 px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm"}>
                          Build Quote
                        </a>
                      </td>


                    </tr>


                  </tbody>


                </table>


              </div>




              <div id={"panel-quotations"} hidden className={"overflow-x-auto"}>


                <table className={"w-full text-left border-collapse"}>


                  <thead>


                    <tr className={"bg-surface-subtle border-b border-border"}>


                      <th className={"pl-5 pr-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                        Quote ID & Client
                      </th>


                      <th className={"px-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                        Inventory Site
                      </th>


                      <th className={"px-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                        Total (incl. GST)
                      </th>


                      <th className={"px-3 py-3 font-label text-label-sm text-on-surface-muted uppercase"} data-design-text-token={"label-sm"}>
                        Status
                      </th>


                      <th className={"pl-3 pr-5 py-3 font-label text-label-sm text-on-surface-muted uppercase text-right"} data-design-text-token={"label-sm"}>
                        Action
                      </th>


                    </tr>


                  </thead>


                  <tbody className={"divide-y divide-border-subtle"}>


                    <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          QT-2027-0188
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          Airtel 5G Plus
                        </p>


                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                        Shamshabad Airport Approach (30d)
                      </td>


                      <td className={"px-3 py-3.5 font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                        ₹5,42,800
                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Sent
                        </span>
                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right"}>
                        <button type={"button"} className={"inline-flex items-center gap-1 px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm"}>
                          Convert to Booking
                        </button>
                      </td>


                    </tr>


                    <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          QT-2027-0186
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          Malabar Gold & Diamonds
                        </p>


                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                        HITEC City Cyber Towers LED (28d)
                      </td>


                      <td className={"px-3 py-3.5 font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                        ₹3,85,000
                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Accepted
                        </span>
                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right"}>
                        <a href={"/provider/bookings"} className={"inline-flex items-center gap-1 px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm"}>
                          View Booking
                        </a>
                      </td>


                    </tr>


                    <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          QT-2027-0184
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          Bajaj Finserv
                        </p>


                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                        Gachibowli ORR Unipole (28d)
                      </td>


                      <td className={"px-3 py-3.5 font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                        ₹3,12,700
                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Viewed
                        </span>
                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right"}>
                        <button type={"button"} className={"inline-flex items-center gap-1 px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm"}>
                          Convert to Booking
                        </button>
                      </td>


                    </tr>


                    <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"}>


                      <td className={"pl-5 pr-3 py-3.5"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          QT-2027-0181
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          KIMS Hospitals
                        </p>


                      </td>


                      <td className={"px-3 py-3.5 font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                        Jubilee Hills Bus Shelter (30d)
                      </td>


                      <td className={"px-3 py-3.5 font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                        ₹1,68,000
                      </td>


                      <td className={"px-3 py-3.5"}>
                        <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Accepted
                        </span>
                      </td>


                      <td className={"pl-3 pr-5 py-3.5 text-right"}>
                        <a href={"/provider/bookings"} className={"inline-flex items-center gap-1 px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm"}>
                          View Booking
                        </a>
                      </td>


                    </tr>


                  </tbody>


                </table>


              </div>


            </section>


            </div>


          </main>


        </div>


      </div>


    </div>
  );
}
