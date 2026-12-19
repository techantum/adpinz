/* eslint-disable */
export function HoardingsListScreen() {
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


            <div className={"flex items-center gap-3 min-w-0"}>


              <button id={"sidebar-toggle"} type={"button"} aria-label={"Toggle navigation"} className={"inline-flex items-center justify-center w-10 h-10 rounded hover:bg-surface-subtle text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface shrink-0"}>


                <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>
                  menu
                </span>


              </button>


              <nav aria-label={"Breadcrumb"} className={"flex items-center gap-2 min-w-0"}>


                <span className={"font-body text-headline-md text-on-surface-muted whitespace-nowrap"} data-design-text-token={"headline-md"}>
                  Inventory
                </span>


                <span className={"material-symbols-outlined text-[20px] text-on-surface-muted shrink-0"} aria-hidden={"true"}>
                  chevron_right
                </span>


                <h1 className={"font-headline text-headline-lg text-on-surface whitespace-nowrap"} data-design-text-token={"headline-lg"}>
                  My Inventory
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




            <section className={"relative overflow-hidden rounded-xl border border-border bg-gradient-to-r from-adpinz-yellow-soft via-adpinz-yellow-soft to-surface md:h-[124px] flex flex-col md:flex-row items-stretch justify-between shadow-sm"} aria-label={"Hoardings & Billboards Header"}>


              <div className={"p-6 flex flex-col justify-center gap-1.5 z-10 max-w-2xl"}>


                <h2 className={"font-headline text-headline-lg text-on-surface text-balance"} data-design-text-token={"headline-lg"}>
                  My Inventory
                </h2>


                <p className={"font-body text-body-md text-on-surface-muted text-pretty"} data-design-text-token={"body-md"}>
                  Manage your inventory, availability, pricing and enquiries.
                </p>


              </div>


              <div className={"relative w-full md:w-[380px] lg:w-[440px] h-28 md:h-full shrink-0 overflow-hidden"}>


                <img src={"/images/welcome_skyline_billboard.jpg"} alt={"City skyline with Adpinz outdoor billboard"} className={"w-full h-full object-cover object-center"} data-stitch-original-src={"9d71f5beb985226b===../../images/welcome_skyline_billboard.jpg"} />


                <div className={"absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-adpinz-yellow-soft to-transparent pointer-events-none hidden md:block"} aria-hidden={"true"} />


              </div>


            </section>




            <section className={"grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"} aria-label={"Hoarding Metrics"}>




              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"relative overflow-hidden bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col justify-between min-h-[128px]"}>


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
                        24
                      </span>


                      <span className={"inline-flex items-center gap-0.5 font-label text-label-sm text-success tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                        ↑ +20%
                      </span>


                    </div>


                  </div>


                </div>


                <svg className={"absolute bottom-0 right-0 w-28 h-12 pointer-events-none opacity-60"} viewBox={"0 0 120 48"} fill={"none"} aria-hidden={"true"}>


                  <path d={"M0 42 C24 38, 38 26, 56 30 C74 34, 92 14, 120 10 L120 48 L0 48 Z"} fill={"#FEF3C7"} />


                  <path d={"M0 42 C24 38, 38 26, 56 30 C74 34, 92 14, 120 10"} stroke={"#FFC400"} strokeWidth={"2"} strokeLinecap={"round"} />


                </svg>


              </article>




              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"relative overflow-hidden bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col justify-between min-h-[128px]"}>


                <div className={"flex items-start gap-3.5 z-10"}>


                  <div className={"w-10 h-10 rounded bg-purple-bg text-on-purple-bg flex items-center justify-center shrink-0"}>


                    <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                      featured_video
                    </span>


                  </div>


                  <div className={"flex flex-col gap-1"}>


                    <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                      Active Listings
                    </span>


                    <div className={"flex items-center gap-2.5"}>


                      <span className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                        18
                      </span>


                      <span className={"inline-flex items-center gap-0.5 font-label text-label-sm text-success tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                        ↑ +12%
                      </span>


                    </div>


                  </div>


                </div>


                <svg className={"absolute bottom-0 right-0 w-28 h-12 pointer-events-none opacity-60"} viewBox={"0 0 120 48"} fill={"none"} aria-hidden={"true"}>


                  <path d={"M0 40 C22 42, 40 24, 62 28 C82 32, 98 12, 120 8 L120 48 L0 48 Z"} fill={"#EDE9FE"} />


                  <path d={"M0 40 C22 42, 40 24, 62 28 C82 32, 98 12, 120 8"} stroke={"#8B5CF6"} strokeWidth={"2"} strokeLinecap={"round"} />


                </svg>


              </article>




              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"relative overflow-hidden bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col justify-between min-h-[128px]"}>


                <div className={"flex items-start gap-3.5 z-10"}>


                  <div className={"w-10 h-10 rounded bg-info-bg text-on-info-bg flex items-center justify-center shrink-0"}>


                    <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                      event_available
                    </span>


                  </div>


                  <div className={"flex flex-col gap-1"}>


                    <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                      Booked
                    </span>


                    <div className={"flex items-center gap-2.5"}>


                      <span className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                        06
                      </span>


                      <span className={"inline-flex items-center gap-0.5 font-label text-label-sm text-success tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                        ↑ +50%
                      </span>


                    </div>


                  </div>


                </div>


                <svg className={"absolute bottom-0 right-0 w-28 h-12 pointer-events-none opacity-60"} viewBox={"0 0 120 48"} fill={"none"} aria-hidden={"true"}>


                  <path d={"M0 44 C26 36, 44 38, 64 26 C84 14, 100 20, 120 12 L120 48 L0 48 Z"} fill={"#DBEAFE"} />


                  <path d={"M0 44 C26 36, 44 38, 64 26 C84 14, 100 20, 120 12"} stroke={"#3473DB"} strokeWidth={"2"} strokeLinecap={"round"} />


                </svg>


              </article>




              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"relative overflow-hidden bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col justify-between min-h-[128px]"}>


                <div className={"flex items-start gap-3.5 z-10"}>


                  <div className={"w-10 h-10 rounded bg-success-bg text-on-success-bg flex items-center justify-center shrink-0"}>


                    <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                      visibility
                    </span>


                  </div>


                  <div className={"flex flex-col gap-1"}>


                    <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                      Total Views
                    </span>


                    <div className={"flex items-center gap-2.5"}>


                      <span className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                        3,840
                      </span>


                      <span className={"inline-flex items-center gap-0.5 font-label text-label-sm text-success tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                        ↑ +28%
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




            <section className={"bg-surface border border-border rounded-md p-4 shadow-sm"} aria-label={"Filter Properties"}>


              <div className={"flex flex-wrap items-end gap-3"}>




                <div className={"flex flex-col gap-1.5 min-w-[128px] flex-1"}>


                  <label htmlFor={"filter-state"} className={"flex items-center gap-1 font-label text-label-sm text-on-surface-muted"}>


                    <span className={"material-symbols-outlined text-[15px]"} aria-hidden={"true"}>
                      location_on
                    </span>


                    <span data-design-text-token={"label-sm"}>
                      State
                    </span>


                  </label>


                  <select id={"filter-state"} className={"h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                    <option value={""}>
                      All States
                    </option>


                    <option value={"Telangana"}>
                      Telangana
                    </option>


                    <option value={"Karnataka"}>
                      Karnataka
                    </option>


                    <option value={"Maharashtra"}>
                      Maharashtra
                    </option>


                  </select>


                </div>




                <div className={"flex flex-col gap-1.5 min-w-[136px] flex-1"}>


                  <label htmlFor={"filter-location"} className={"flex items-center gap-1 font-label text-label-sm text-on-surface-muted"}>


                    <span className={"material-symbols-outlined text-[15px]"} aria-hidden={"true"}>
                      my_location
                    </span>


                    <span data-design-text-token={"label-sm"}>
                      Location
                    </span>


                  </label>


                  <select id={"filter-location"} className={"h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                    <option value={""}>
                      All Locations
                    </option>


                    <option value={"Necklace Road"}>
                      Necklace Road
                    </option>


                    <option value={"Hitech City"}>
                      Hitech City
                    </option>


                    <option value={"Gachibowli"}>
                      Gachibowli
                    </option>


                    <option value={"Banjara Hills"}>
                      Banjara Hills
                    </option>


                    <option value={"Shamshabad"}>
                      Shamshabad
                    </option>


                  </select>


                </div>




                <div className={"flex flex-col gap-1.5 min-w-[128px] flex-1"}>


                  <label htmlFor={"filter-size"} className={"flex items-center gap-1 font-label text-label-sm text-on-surface-muted"}>


                    <span className={"material-symbols-outlined text-[15px]"} aria-hidden={"true"}>
                      open_in_full
                    </span>


                    <span data-design-text-token={"label-sm"}>
                      Size (WxH)
                    </span>


                  </label>


                  <select id={"filter-size"} className={"h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                    <option value={""}>
                      All Sizes
                    </option>


                    <option value={"60 ft x 20 ft"}>
                      60 ft x 20 ft
                    </option>


                    <option value={"50 ft x 20 ft"}>
                      50 ft x 20 ft
                    </option>


                    <option value={"40 ft x 15 ft"}>
                      40 ft x 15 ft
                    </option>


                    <option value={"30 ft x 10 ft"}>
                      30 ft x 10 ft
                    </option>


                  </select>


                </div>




                <div className={"flex flex-col gap-1.5 min-w-[120px] flex-1"}>


                  <label htmlFor={"filter-type"} className={"flex items-center gap-1 font-label text-label-sm text-on-surface-muted"}>


                    <span className={"material-symbols-outlined text-[15px]"} aria-hidden={"true"}>
                      layers
                    </span>


                    <span data-design-text-token={"label-sm"}>
                      Type
                    </span>


                  </label>


                  <select id={"filter-type"} className={"h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                    <option value={""}>
                      All Types
                    </option>


                    <option value={"Static"}>
                      Static
                    </option>


                    <option value={"Backlit"}>
                      Backlit
                    </option>


                    <option value={"Frontlit"}>
                      Frontlit
                    </option>


                  </select>


                </div>




                <div className={"flex flex-col gap-1.5 min-w-[128px] flex-1"}>


                  <label htmlFor={"filter-availability"} className={"flex items-center gap-1 font-label text-label-sm text-on-surface-muted"}>


                    <span className={"material-symbols-outlined text-[15px]"} aria-hidden={"true"}>
                      calendar_today
                    </span>


                    <span data-design-text-token={"label-sm"}>
                      Availability
                    </span>


                  </label>


                  <select id={"filter-availability"} className={"h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                    <option value={""}>
                      All Dates
                    </option>


                    <option value={"Feb 2027"}>
                      Feb 2027
                    </option>


                    <option value={"Mar 2027"}>
                      Mar 2027
                    </option>


                  </select>


                </div>




                <div className={"flex flex-col gap-1.5 min-w-[128px] flex-1"}>


                  <label htmlFor={"filter-price"} className={"flex items-center gap-1 font-label text-label-sm text-on-surface-muted"}>


                    <span className={"material-symbols-outlined text-[15px]"} aria-hidden={"true"}>
                      currency_rupee
                    </span>


                    <span data-design-text-token={"label-sm"}>
                      Price Range
                    </span>


                  </label>


                  <select id={"filter-price"} className={"h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface focus:border-on-surface focus:ring-0"}>


                    <option value={""}>
                      All Prices
                    </option>


                    <option value={"under-2"}>
                      Under ₹2L
                    </option>


                    <option value={"2-3"}>
                      ₹2L – ₹3L
                    </option>


                    <option value={"above-3"}>
                      Above ₹3L
                    </option>


                  </select>


                </div>




                <div className={"relative min-w-[200px] flex-[1.5]"}>


                  <span className={"material-symbols-outlined text-[18px] text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"} aria-hidden={"true"}>
                    search
                  </span>


                  <input id={"search-properties"} type={"search"} placeholder={"Search by Property ID / Location"} className={"w-full h-10 pl-9 pr-3 rounded border-border bg-surface font-body text-body-sm text-on-surface placeholder:text-on-surface-muted focus:border-on-surface focus:ring-0"} />


                </div>




                <button id={"reset-filters"} type={"button"} className={"inline-flex items-center justify-center h-10 px-4 rounded bg-surface hover:bg-surface-subtle text-on-surface border border-border font-button text-button-md transition-colors duration-state-change"}>


                  <span data-design-text-token={"button-md"}>
                    Reset
                  </span>


                </button>




                <a href={"/provider/hoardings/new"} className={"inline-flex items-center justify-center gap-1.5 h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    add
                  </span>


                  <span data-design-text-token={"button-md"}>
                    Add Listing
                  </span>


                </a>


              </div>


            </section>




            <section className={"bg-surface border border-border rounded-md shadow-sm overflow-hidden"} aria-label={"24 Hoarding Properties"}>




              <div className={"px-5 py-4 border-b border-border-subtle flex flex-wrap items-center justify-between gap-4"}>


                <h2 className={"font-headline text-headline-md text-on-surface tabular-nums"} data-design-text-token={"headline-md"}>
                  Inventory Listings
                </h2>


                <div className={"flex items-center gap-3"}>


                  <div className={"flex items-center gap-2"}>


                    <label htmlFor={"sort-properties"} className={"font-body text-body-sm text-on-surface-muted whitespace-nowrap"} data-design-text-token={"body-sm"}>
                      Sort By:
                    </label>


                    <select id={"sort-properties"} className={"h-9 rounded border-border bg-surface font-label text-label-md text-on-surface pr-8 focus:border-on-surface focus:ring-0"}>


                      <option>
                        Recently Added
                      </option>


                      <option>
                        Price: High to Low
                      </option>


                      <option>
                        Price: Low to High
                      </option>


                    </select>


                  </div>




                  <div className={"inline-flex items-center rounded border border-border overflow-hidden"}>


                    <button type={"button"} aria-label={"Grid view"} className={"w-9 h-9 inline-flex items-center justify-center bg-surface hover:bg-surface-subtle text-on-surface-muted transition-colors duration-state-change"}>


                      <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                        grid_view
                      </span>


                    </button>


                    <button type={"button"} aria-label={"List view"} aria-pressed={"true"} className={"w-9 h-9 inline-flex items-center justify-center bg-adpinz-yellow text-on-adpinz-yellow"}>


                      <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                        view_list
                      </span>


                    </button>


                  </div>


                </div>


              </div>




              <div data-component-id={"table-standard"} data-component-type={"table"} data-component-variant={"standard"} className={"overflow-x-auto"}>


                <table className={"w-full text-left border-collapse"}>


                  <thead>


                    <tr className={"bg-surface-subtle border-b border-border"}>


                      <th scope={"col"} className={"py-3 pl-4 pr-1.5 w-8"}>


                        <input id={"select-all-rows"} type={"checkbox"} aria-label={"Select all hoarding properties"} className={"w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-on-surface"} />


                      </th>


                      <th scope={"col"} className={"py-3 px-2 font-label text-label-sm text-on-surface"}>
                        <span data-design-text-token={"label-sm"}>
                          Property Details
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-2 font-label text-label-sm text-on-surface"}>
                        <span data-design-text-token={"label-sm"}>
                          Location
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-2 font-label text-label-sm text-on-surface"}>
                        <span data-design-text-token={"label-sm"}>
                          Size (WxH)
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-2 font-label text-label-sm text-on-surface"}>
                        <span data-design-text-token={"label-sm"}>
                          Traffic / Visibility
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-2 font-label text-label-sm text-on-surface"}>
                        <span data-design-text-token={"label-sm"}>
                          Price
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-2 font-label text-label-sm text-on-surface"}>
                        <span data-design-text-token={"label-sm"}>
                          Availability
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-2 font-label text-label-sm text-on-surface"}>
                        <span data-design-text-token={"label-sm"}>
                          Status
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 pl-2 pr-4 font-label text-label-sm text-on-surface text-right"}>
                        <span data-design-text-token={"label-sm"}>
                          Actions
                        </span>
                      </th>


                    </tr>


                  </thead>


                  <tbody id={"hoarding-table-body"} className={"divide-y divide-border-subtle"}>




                    <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"} data-search={"hd-001 necklace road hyderabad"} data-size={"60 ft x 20 ft"}>


                      <td className={"py-3 pl-4 pr-1.5"}>
                        <input type={"checkbox"} aria-label={"Select Hoarding Necklace Road"} className={"row-checkbox w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-on-surface"} />
                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"flex items-center gap-2.5"}>


                          <img src={"/images/service_led_dooh.jpg"} alt={"Hoarding at Necklace Road"} className={"w-12 h-9 rounded object-cover border border-border shrink-0"} data-stitch-original-src={"6f62baf74fdd3734===../../images/service_led_dooh.jpg"} />


                          <div>


                            <p className={"font-label text-label-md text-on-surface whitespace-nowrap"} data-design-text-token={"label-md"}>
                              Hoarding – Necklace Road
                            </p>


                            <span className={"inline-block mt-0.5 px-1.5 py-0.5 rounded bg-surface-subtle border border-border font-label text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                              ID: HD-001
                            </span>


                          </div>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"flex items-start gap-1"}>


                          <span className={"material-symbols-outlined text-[15px] text-on-surface-muted mt-0.5 shrink-0"} aria-hidden={"true"}>
                            location_on
                          </span>


                          <span className={"font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                            Necklace Road, Hyderabad
                          </span>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-adpinz-yellow-soft text-on-warning-bg font-label text-label-sm tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                          60 ft x 20 ft
                        </span>


                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"space-y-0.5"}>


                          <p className={"flex items-center gap-1 font-label text-label-sm text-on-surface whitespace-nowrap"} data-design-text-token={"label-sm"}>


                            <span className={"material-symbols-outlined text-[14px] text-on-surface-muted"} aria-hidden={"true"}>
                              directions_car
                            </span>


                            <span>
                              2.5 Lakh+/Day
                            </span>


                          </p>


                          <p className={"flex items-center gap-1 font-body text-caption text-on-surface-muted whitespace-nowrap"} data-design-text-token={"caption"}>


                            <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>
                              visibility
                            </span>


                            <span>
                              High Visibility
                            </span>


                          </p>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums whitespace-nowrap"} data-design-text-token={"label-md"}>
                          ₹3,00,000
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          / Month
                        </p>


                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"font-body text-caption text-on-surface tabular-nums whitespace-nowrap"} data-design-text-token={"caption"}>


                          <p>
                            01 Feb 2027 –
                          </p>


                          <p>
                            28 Feb 2027
                          </p>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <button type={"button"} role={"switch"} aria-checked={"true"} className={"status-toggle inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm transition-colors duration-state-change"}>


                          <span className={"w-3 h-3 rounded-full bg-success inline-block shrink-0"} />


                          <span data-design-text-token={"label-sm"}>
                            Active
                          </span>


                        </button>


                      </td>


                      <td className={"py-3 pl-2 pr-4"}>


                        <div className={"flex items-center justify-end gap-0.5"}>


                          <a href={"/provider/hoardings/1/edit"} aria-label={"Edit HD-001"} className={"w-7 h-7 rounded hover:bg-surface-subtle text-on-surface-muted hover:text-on-surface inline-flex items-center justify-center"}>
                            <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                              edit
                            </span>
                          </a>


                          <button type={"button"} aria-label={"Duplicate HD-001"} className={"w-7 h-7 rounded hover:bg-surface-subtle text-on-surface-muted hover:text-on-surface inline-flex items-center justify-center"}>
                            <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                              content_copy
                            </span>
                          </button>


                          <button type={"button"} aria-label={"Delete HD-001"} className={"w-7 h-7 rounded hover:bg-surface-subtle text-danger inline-flex items-center justify-center"}>
                            <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                              delete
                            </span>
                          </button>


                        </div>


                      </td>


                    </tr>




                    <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"} data-search={"hd-002 hitech city hyderabad"} data-size={"40 ft x 15 ft"}>


                      <td className={"py-3 pl-4 pr-1.5"}>
                        <input type={"checkbox"} aria-label={"Select Hoarding Hitech City"} className={"row-checkbox w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-on-surface"} />
                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"flex items-center gap-2.5"}>


                          <img src={"/images/service_unipole_highway.jpg"} alt={"Hoarding at Hitech City"} className={"w-12 h-9 rounded object-cover border border-border shrink-0"} data-stitch-original-src={"6457d66b56ac4284===../../images/service_unipole_highway.jpg"} />


                          <div>


                            <p className={"font-label text-label-md text-on-surface whitespace-nowrap"} data-design-text-token={"label-md"}>
                              Hoarding – Hitech City
                            </p>


                            <span className={"inline-block mt-0.5 px-1.5 py-0.5 rounded bg-surface-subtle border border-border font-label text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                              ID: HD-002
                            </span>


                          </div>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"flex items-start gap-1"}>


                          <span className={"material-symbols-outlined text-[15px] text-on-surface-muted mt-0.5 shrink-0"} aria-hidden={"true"}>
                            location_on
                          </span>


                          <span className={"font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                            Hitech City, Hyderabad
                          </span>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-adpinz-yellow-soft text-on-warning-bg font-label text-label-sm tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                          40 ft x 15 ft
                        </span>


                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"space-y-0.5"}>


                          <p className={"flex items-center gap-1 font-label text-label-sm text-on-surface whitespace-nowrap"} data-design-text-token={"label-sm"}>


                            <span className={"material-symbols-outlined text-[14px] text-on-surface-muted"} aria-hidden={"true"}>
                              directions_car
                            </span>


                            <span>
                              1.8 Lakh+/Day
                            </span>


                          </p>


                          <p className={"flex items-center gap-1 font-body text-caption text-on-surface-muted whitespace-nowrap"} data-design-text-token={"caption"}>


                            <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>
                              visibility
                            </span>


                            <span>
                              High Visibility
                            </span>


                          </p>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums whitespace-nowrap"} data-design-text-token={"label-md"}>
                          ₹2,25,000
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          / Month
                        </p>


                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"font-body text-caption text-on-surface tabular-nums whitespace-nowrap"} data-design-text-token={"caption"}>


                          <p>
                            01 Feb 2027 –
                          </p>


                          <p>
                            28 Feb 2027
                          </p>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <button type={"button"} role={"switch"} aria-checked={"true"} className={"status-toggle inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm transition-colors duration-state-change"}>


                          <span className={"w-3 h-3 rounded-full bg-success inline-block shrink-0"} />


                          <span data-design-text-token={"label-sm"}>
                            Active
                          </span>


                        </button>


                      </td>


                      <td className={"py-3 pl-2 pr-4"}>


                        <div className={"flex items-center justify-end gap-0.5"}>


                          <a href={"/provider/hoardings/1/edit"} aria-label={"Edit HD-002"} className={"w-7 h-7 rounded hover:bg-surface-subtle text-on-surface-muted hover:text-on-surface inline-flex items-center justify-center"}>
                            <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                              edit
                            </span>
                          </a>


                          <button type={"button"} aria-label={"Duplicate HD-002"} className={"w-7 h-7 rounded hover:bg-surface-subtle text-on-surface-muted hover:text-on-surface inline-flex items-center justify-center"}>
                            <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                              content_copy
                            </span>
                          </button>


                          <button type={"button"} aria-label={"Delete HD-002"} className={"w-7 h-7 rounded hover:bg-surface-subtle text-danger inline-flex items-center justify-center"}>
                            <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                              delete
                            </span>
                          </button>


                        </div>


                      </td>


                    </tr>




                    <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"} data-search={"hd-003 gachibowli hyderabad"} data-size={"60 ft x 20 ft"}>


                      <td className={"py-3 pl-4 pr-1.5"}>
                        <input type={"checkbox"} aria-label={"Select Hoarding Gachibowli"} className={"row-checkbox w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-on-surface"} />
                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"flex items-center gap-2.5"}>


                          <img src={"/images/service_wall_branding.jpg"} alt={"Hoarding at Gachibowli"} className={"w-12 h-9 rounded object-cover border border-border shrink-0"} data-stitch-original-src={"fd1160375995f302===../../images/service_wall_branding.jpg"} />


                          <div>


                            <p className={"font-label text-label-md text-on-surface whitespace-nowrap"} data-design-text-token={"label-md"}>
                              Hoarding – Gachibowli
                            </p>


                            <span className={"inline-block mt-0.5 px-1.5 py-0.5 rounded bg-surface-subtle border border-border font-label text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                              ID: HD-003
                            </span>


                          </div>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"flex items-start gap-1"}>


                          <span className={"material-symbols-outlined text-[15px] text-on-surface-muted mt-0.5 shrink-0"} aria-hidden={"true"}>
                            location_on
                          </span>


                          <span className={"font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                            Gachibowli, Hyderabad
                          </span>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-adpinz-yellow-soft text-on-warning-bg font-label text-label-sm tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                          60 ft x 20 ft
                        </span>


                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"space-y-0.5"}>


                          <p className={"flex items-center gap-1 font-label text-label-sm text-on-surface whitespace-nowrap"} data-design-text-token={"label-sm"}>


                            <span className={"material-symbols-outlined text-[14px] text-on-surface-muted"} aria-hidden={"true"}>
                              directions_car
                            </span>


                            <span>
                              2.2 Lakh+/Day
                            </span>


                          </p>


                          <p className={"flex items-center gap-1 font-body text-caption text-on-surface-muted whitespace-nowrap"} data-design-text-token={"caption"}>


                            <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>
                              visibility
                            </span>


                            <span>
                              Premium Location
                            </span>


                          </p>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums whitespace-nowrap"} data-design-text-token={"label-md"}>
                          ₹3,50,000
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          / Month
                        </p>


                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"font-body text-caption text-on-surface tabular-nums whitespace-nowrap"} data-design-text-token={"caption"}>


                          <p>
                            01 Feb 2027 –
                          </p>


                          <p>
                            28 Feb 2027
                          </p>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <button type={"button"} role={"switch"} aria-checked={"true"} className={"status-toggle inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm transition-colors duration-state-change"}>


                          <span className={"w-3 h-3 rounded-full bg-success inline-block shrink-0"} />


                          <span data-design-text-token={"label-sm"}>
                            Active
                          </span>


                        </button>


                      </td>


                      <td className={"py-3 pl-2 pr-4"}>


                        <div className={"flex items-center justify-end gap-0.5"}>


                          <a href={"/provider/hoardings/1/edit"} aria-label={"Edit HD-003"} className={"w-7 h-7 rounded hover:bg-surface-subtle text-on-surface-muted hover:text-on-surface inline-flex items-center justify-center"}>
                            <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                              edit
                            </span>
                          </a>


                          <button type={"button"} aria-label={"Duplicate HD-003"} className={"w-7 h-7 rounded hover:bg-surface-subtle text-on-surface-muted hover:text-on-surface inline-flex items-center justify-center"}>
                            <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                              content_copy
                            </span>
                          </button>


                          <button type={"button"} aria-label={"Delete HD-003"} className={"w-7 h-7 rounded hover:bg-surface-subtle text-danger inline-flex items-center justify-center"}>
                            <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                              delete
                            </span>
                          </button>


                        </div>


                      </td>


                    </tr>




                    <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"} data-search={"hd-004 banjara hills hyderabad"} data-size={"30 ft x 10 ft"}>


                      <td className={"py-3 pl-4 pr-1.5"}>
                        <input type={"checkbox"} aria-label={"Select Hoarding Banjara Hills"} className={"row-checkbox w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-on-surface"} />
                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"flex items-center gap-2.5"}>


                          <img src={"/images/service_metro_transit.jpg"} alt={"Hoarding at Banjara Hills"} className={"w-12 h-9 rounded object-cover border border-border shrink-0"} data-stitch-original-src={"63c05313a6a25e86===../../images/service_metro_transit.jpg"} />


                          <div>


                            <p className={"font-label text-label-md text-on-surface whitespace-nowrap"} data-design-text-token={"label-md"}>
                              Hoarding – Banjara Hills
                            </p>


                            <span className={"inline-block mt-0.5 px-1.5 py-0.5 rounded bg-surface-subtle border border-border font-label text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                              ID: HD-004
                            </span>


                          </div>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"flex items-start gap-1"}>


                          <span className={"material-symbols-outlined text-[15px] text-on-surface-muted mt-0.5 shrink-0"} aria-hidden={"true"}>
                            location_on
                          </span>


                          <span className={"font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                            Banjara Hills, Hyderabad
                          </span>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-adpinz-yellow-soft text-on-warning-bg font-label text-label-sm tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                          30 ft x 10 ft
                        </span>


                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"space-y-0.5"}>


                          <p className={"flex items-center gap-1 font-label text-label-sm text-on-surface whitespace-nowrap"} data-design-text-token={"label-sm"}>


                            <span className={"material-symbols-outlined text-[14px] text-on-surface-muted"} aria-hidden={"true"}>
                              directions_car
                            </span>


                            <span>
                              1.2 Lakh+/Day
                            </span>


                          </p>


                          <p className={"flex items-center gap-1 font-body text-caption text-on-surface-muted whitespace-nowrap"} data-design-text-token={"caption"}>


                            <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>
                              visibility
                            </span>


                            <span>
                              Prime Location
                            </span>


                          </p>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums whitespace-nowrap"} data-design-text-token={"label-md"}>
                          ₹1,75,000
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          / Month
                        </p>


                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"font-body text-caption text-on-surface tabular-nums whitespace-nowrap"} data-design-text-token={"caption"}>


                          <p>
                            01 Feb 2027 –
                          </p>


                          <p>
                            28 Feb 2027
                          </p>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <button type={"button"} role={"switch"} aria-checked={"true"} className={"status-toggle inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm transition-colors duration-state-change"}>


                          <span className={"w-3 h-3 rounded-full bg-success inline-block shrink-0"} />


                          <span data-design-text-token={"label-sm"}>
                            Active
                          </span>


                        </button>


                      </td>


                      <td className={"py-3 pl-2 pr-4"}>


                        <div className={"flex items-center justify-end gap-0.5"}>


                          <a href={"/provider/hoardings/1/edit"} aria-label={"Edit HD-004"} className={"w-7 h-7 rounded hover:bg-surface-subtle text-on-surface-muted hover:text-on-surface inline-flex items-center justify-center"}>
                            <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                              edit
                            </span>
                          </a>


                          <button type={"button"} aria-label={"Duplicate HD-004"} className={"w-7 h-7 rounded hover:bg-surface-subtle text-on-surface-muted hover:text-on-surface inline-flex items-center justify-center"}>
                            <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                              content_copy
                            </span>
                          </button>


                          <button type={"button"} aria-label={"Delete HD-004"} className={"w-7 h-7 rounded hover:bg-surface-subtle text-danger inline-flex items-center justify-center"}>
                            <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                              delete
                            </span>
                          </button>


                        </div>


                      </td>


                    </tr>




                    <tr className={"hover:bg-surface-subtle transition-colors duration-state-change"} data-search={"hd-005 shamshabad hyderabad"} data-size={"50 ft x 20 ft"}>


                      <td className={"py-3 pl-4 pr-1.5"}>
                        <input type={"checkbox"} aria-label={"Select Hoarding Shamshabad"} className={"row-checkbox w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-on-surface"} />
                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"flex items-center gap-2.5"}>


                          <img src={"/images/service_airport_ads.jpg"} alt={"Hoarding at Shamshabad"} className={"w-12 h-9 rounded object-cover border border-border shrink-0"} data-stitch-original-src={"5363e6dbdf1441e3===../../images/service_airport_ads.jpg"} />


                          <div>


                            <p className={"font-label text-label-md text-on-surface whitespace-nowrap"} data-design-text-token={"label-md"}>
                              Hoarding – Shamshabad
                            </p>


                            <span className={"inline-block mt-0.5 px-1.5 py-0.5 rounded bg-surface-subtle border border-border font-label text-caption text-on-surface-muted tabular-nums"} data-design-text-token={"caption"}>
                              ID: HD-005
                            </span>


                          </div>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"flex items-start gap-1"}>


                          <span className={"material-symbols-outlined text-[15px] text-on-surface-muted mt-0.5 shrink-0"} aria-hidden={"true"}>
                            location_on
                          </span>


                          <span className={"font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                            Shamshabad, Hyderabad
                          </span>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <span className={"inline-flex items-center px-2 py-0.5 rounded-full bg-adpinz-yellow-soft text-on-warning-bg font-label text-label-sm tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                          50 ft x 20 ft
                        </span>


                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"space-y-0.5"}>


                          <p className={"flex items-center gap-1 font-label text-label-sm text-on-surface whitespace-nowrap"} data-design-text-token={"label-sm"}>


                            <span className={"material-symbols-outlined text-[14px] text-on-surface-muted"} aria-hidden={"true"}>
                              directions_car
                            </span>


                            <span>
                              1.9 Lakh+/Day
                            </span>


                          </p>


                          <p className={"flex items-center gap-1 font-body text-caption text-on-surface-muted whitespace-nowrap"} data-design-text-token={"caption"}>


                            <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>
                              visibility
                            </span>


                            <span>
                              Airport Route
                            </span>


                          </p>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <p className={"font-label text-label-md text-on-surface tabular-nums whitespace-nowrap"} data-design-text-token={"label-md"}>
                          ₹2,80,000
                        </p>


                        <p className={"font-body text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                          / Month
                        </p>


                      </td>


                      <td className={"py-3 px-2"}>


                        <div className={"font-body text-caption text-on-surface tabular-nums whitespace-nowrap"} data-design-text-token={"caption"}>


                          <p>
                            01 Feb 2027 –
                          </p>


                          <p>
                            28 Feb 2027
                          </p>


                        </div>


                      </td>


                      <td className={"py-3 px-2"}>


                        <button type={"button"} role={"switch"} aria-checked={"true"} className={"status-toggle inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm transition-colors duration-state-change"}>


                          <span className={"w-3 h-3 rounded-full bg-success inline-block shrink-0"} />


                          <span data-design-text-token={"label-sm"}>
                            Active
                          </span>


                        </button>


                      </td>


                      <td className={"py-3 pl-2 pr-4"}>


                        <div className={"flex items-center justify-end gap-0.5"}>


                          <a href={"/provider/hoardings/1/edit"} aria-label={"Edit HD-005"} className={"w-7 h-7 rounded hover:bg-surface-subtle text-on-surface-muted hover:text-on-surface inline-flex items-center justify-center"}>
                            <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                              edit
                            </span>
                          </a>


                          <button type={"button"} aria-label={"Duplicate HD-005"} className={"w-7 h-7 rounded hover:bg-surface-subtle text-on-surface-muted hover:text-on-surface inline-flex items-center justify-center"}>
                            <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                              content_copy
                            </span>
                          </button>


                          <button type={"button"} aria-label={"Delete HD-005"} className={"w-7 h-7 rounded hover:bg-surface-subtle text-danger inline-flex items-center justify-center"}>
                            <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                              delete
                            </span>
                          </button>


                        </div>


                      </td>


                    </tr>


                  </tbody>


                </table>


              </div>




              <footer className={"px-5 py-3.5 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4"}>


                <p className={"font-body text-body-sm text-on-surface-muted tabular-nums"} data-design-text-token={"body-sm"}>
                  Showing 1 – 5 of 24 properties
                </p>


                <nav aria-label={"Pagination"} className={"flex items-center gap-1.5"}>


                  <button type={"button"} aria-label={"Previous page"} className={"w-8 h-8 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface-muted inline-flex items-center justify-center"}>
                    <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                      chevron_left
                    </span>
                  </button>


                  <button type={"button"} aria-current={"page"} className={"w-8 h-8 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-md tabular-nums inline-flex items-center justify-center"}>
                    1
                  </button>


                  <button type={"button"} className={"w-8 h-8 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-md tabular-nums inline-flex items-center justify-center"}>
                    2
                  </button>


                  <button type={"button"} className={"w-8 h-8 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-md tabular-nums inline-flex items-center justify-center"}>
                    3
                  </button>


                  <button type={"button"} className={"w-8 h-8 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-md tabular-nums inline-flex items-center justify-center"}>
                    4
                  </button>


                  <button type={"button"} className={"w-8 h-8 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-md tabular-nums inline-flex items-center justify-center"}>
                    5
                  </button>


                  <button type={"button"} aria-label={"Next page"} className={"w-8 h-8 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface-muted inline-flex items-center justify-center"}>
                    <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                      chevron_right
                    </span>
                  </button>


                </nav>


              </footer>


            </section>


          </main>


        </div>


      </div>


    </div>
  );
}
