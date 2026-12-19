/* eslint-disable */
export function MasterNewScreen() {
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


              <nav aria-label={"Breadcrumb"} className={"flex items-center gap-2 min-w-0 flex-wrap"}>


                <a href={"/provider/master-data"} className={"font-body text-headline-md text-on-surface-muted hover:text-on-surface whitespace-nowrap transition-colors duration-state-change"} data-design-text-token={"headline-md"}>
                  Master Data
                </a>


                <span className={"material-symbols-outlined text-[20px] text-on-surface-muted shrink-0"} aria-hidden={"true"}>
                  chevron_right
                </span>


                <h1 className={"font-headline text-headline-lg text-on-surface whitespace-nowrap"} data-design-text-token={"headline-lg"}>
                  Add Master Dropdown
                </h1>


              </nav>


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




            <section className={"rounded-xl border border-border bg-gradient-to-r from-adpinz-yellow-soft via-adpinz-yellow-soft to-surface px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"} aria-label={"Add Master Dropdown Header"}>


              <div className={"flex flex-wrap items-center gap-3"}>


                <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                  Create Master Dropdown
                </h2>


                <span className={"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>


                  <span>
                    Global Form Field
                  </span>


                </span>


              </div>


              <div className={"flex flex-wrap items-center gap-3 shrink-0"}>


                <a href={"/provider/master-data"} className={"inline-flex items-center justify-center gap-2 h-10 px-4 rounded bg-surface hover:bg-surface-subtle text-on-surface border border-border font-button text-button-md transition-colors duration-state-change whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    arrow_back
                  </span>


                  <span data-design-text-token={"button-md"}>
                    Back to Master Data
                  </span>


                </a>


              </div>


            </section>




            <form id={"add-master-form"} className={"grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-start"}>




              <section className={"xl:col-span-7 bg-surface border border-border rounded-md p-6 shadow-sm space-y-5"}>


                <div className={"flex items-center gap-2.5 pb-3 border-b border-border-subtle"}>


                  <span className={"w-8 h-8 rounded bg-adpinz-yellow-soft text-on-warning-bg inline-flex items-center justify-center"}>


                    <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                      tune
                    </span>


                  </span>


                  <h3 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                    Dropdown Definition & Page Tags
                  </h3>


                </div>


                <div className={"grid grid-cols-1 sm:grid-cols-2 gap-4"}>


                  <div className={"sm:col-span-2 space-y-1.5"}>


                    <label htmlFor={"md-name"} className={"block font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                      Dropdown Field Name 
                      <span className={"text-danger"}>
                        *
                      </span>
                    </label>


                    <input id={"md-name"} type={"text"} placeholder={"e.g., Transit Route Zone"} className={"w-full h-10 px-3 rounded border-border bg-surface font-body text-body-md text-on-surface focus:border-on-surface focus:ring-0"} />


                  </div>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"md-key"} className={"block font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                      System Key 
                      <span className={"text-danger"}>
                        *
                      </span>
                    </label>


                    <input id={"md-key"} type={"text"} placeholder={"e.g., transit_route_zone"} className={"w-full h-10 px-3 rounded border-border bg-surface font-body text-body-md text-on-surface focus:border-on-surface focus:ring-0"} />


                  </div>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"md-module"} className={"block font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                      Module Category
                    </label>


                    <select id={"md-module"} className={"w-full h-10 px-3 rounded border-border bg-surface font-body text-body-md text-on-surface focus:border-on-surface focus:ring-0"}>


                      <option>
                        Inventory
                      </option>


                      <option>
                        Geography
                      </option>


                      <option>
                        Bookings
                      </option>


                      <option>
                        Partners
                      </option>


                      <option>
                        Customers
                      </option>


                      <option>
                        Billing & Proof
                      </option>


                    </select>


                  </div>


                </div>


                <div className={"space-y-2.5 pt-2"}>


                  <span className={"block font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                    Used On Pages (Reference Tags)
                  </span>


                  <div className={"grid grid-cols-2 sm:grid-cols-3 gap-2.5"}>


                    <label className={"flex items-center gap-2 p-2.5 rounded border border-border bg-surface-subtle cursor-pointer"}>


                      <input type={"checkbox"} defaultChecked className={"w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-on-surface"} />


                      <span className={"font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                        Add Hoarding
                      </span>


                    </label>


                    <label className={"flex items-center gap-2 p-2.5 rounded border border-border bg-surface-subtle cursor-pointer"}>


                      <input type={"checkbox"} defaultChecked className={"w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-on-surface"} />


                      <span className={"font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                        Edit Hoarding
                      </span>


                    </label>


                    <label className={"flex items-center gap-2 p-2.5 rounded border border-border bg-surface-subtle cursor-pointer"}>


                      <input type={"checkbox"} className={"w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-on-surface"} />


                      <span className={"font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                        Create Booking
                      </span>


                    </label>


                    <label className={"flex items-center gap-2 p-2.5 rounded border border-border bg-surface-subtle cursor-pointer"}>


                      <input type={"checkbox"} className={"w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-on-surface"} />


                      <span className={"font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                        Edit Booking
                      </span>


                    </label>


                    <label className={"flex items-center gap-2 p-2.5 rounded border border-border bg-surface-subtle cursor-pointer"}>


                      <input type={"checkbox"} className={"w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-on-surface"} />


                      <span className={"font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                        Create Quotation
                      </span>


                    </label>


                    <label className={"flex items-center gap-2 p-2.5 rounded border border-border bg-surface-subtle cursor-pointer"}>


                      <input type={"checkbox"} className={"w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-on-surface"} />


                      <span className={"font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                        Add Partner
                      </span>


                    </label>


                    <label className={"flex items-center gap-2 p-2.5 rounded border border-border bg-surface-subtle cursor-pointer"}>


                      <input type={"checkbox"} className={"w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-on-surface"} />


                      <span className={"font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                        Add Customer
                      </span>


                    </label>


                    <label className={"flex items-center gap-2 p-2.5 rounded border border-border bg-surface-subtle cursor-pointer"}>


                      <input type={"checkbox"} className={"w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-on-surface"} />


                      <span className={"font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                        Upload Site Proof
                      </span>


                    </label>


                    <label className={"flex items-center gap-2 p-2.5 rounded border border-border bg-surface-subtle cursor-pointer"}>


                      <input type={"checkbox"} className={"w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-on-surface"} />


                      <span className={"font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                        Record Payment
                      </span>


                    </label>


                  </div>


                </div>


              </section>




              <section className={"xl:col-span-5 bg-surface border border-border rounded-md p-6 shadow-sm space-y-5"}>


                <div className={"flex items-center justify-between gap-2 pb-3 border-b border-border-subtle"}>


                  <div className={"flex items-center gap-2.5"}>


                    <span className={"w-8 h-8 rounded bg-info-bg text-on-info-bg inline-flex items-center justify-center"}>


                      <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                        checklist
                      </span>


                    </span>


                    <h3 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                      Dropdown Options
                    </h3>


                  </div>


                  <button id={"btn-add-option"} type={"button"} className={"inline-flex items-center gap-1 h-8 px-3 rounded bg-surface-subtle hover:bg-border-subtle border border-border font-label text-label-sm text-on-surface"}>


                    <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                      add
                    </span>


                    <span>
                      Add Option
                    </span>


                  </button>


                </div>


                <div id={"options-list"} className={"space-y-3"}>


                  <div className={"flex items-center gap-2"}>


                    <input type={"text"} placeholder={"Option label (e.g., Metro Corridor)"} className={"flex-1 h-10 px-3 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"} />


                    <input type={"text"} placeholder={"Code"} className={"w-24 h-10 px-3 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"} />


                  </div>


                  <div className={"flex items-center gap-2"}>


                    <input type={"text"} placeholder={"Option label (e.g., Airport Expressway)"} className={"flex-1 h-10 px-3 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"} />


                    <input type={"text"} placeholder={"Code"} className={"w-24 h-10 px-3 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"} />


                  </div>


                  <div className={"flex items-center gap-2"}>


                    <input type={"text"} placeholder={"Option label (e.g., Outer Ring Road)"} className={"flex-1 h-10 px-3 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"} />


                    <input type={"text"} placeholder={"Code"} className={"w-24 h-10 px-3 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"} />


                  </div>


                </div>


                <div className={"pt-3 border-t border-border-subtle flex items-center justify-end gap-3"}>


                  <a href={"/provider/master-data"} className={"inline-flex items-center justify-center h-10 px-4 rounded bg-surface hover:bg-surface-subtle text-on-surface border border-border font-button text-button-md transition-colors duration-state-change"}>


                    <span data-design-text-token={"button-md"}>
                      Cancel
                    </span>


                  </a>


                  <button id={"btn-save-master"} type={"submit"} className={"inline-flex items-center justify-center gap-2 h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change"}>


                    <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                      save
                    </span>


                    <span data-design-text-token={"button-md"}>
                      Create Dropdown
                    </span>


                  </button>


                </div>


                <p id={"master-saved-msg"} hidden className={"font-body text-body-sm text-on-success-bg bg-success-bg px-3 py-2 rounded"} data-design-text-token={"body-sm"}>
                  Master dropdown created and synced to selected pages.
                </p>


              </section>


            </form>


          </main>


        </div>


      </div>


    </div>
  );
}
