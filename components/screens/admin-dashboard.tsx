/* eslint-disable */
export function AdminDashboardScreen() {
  return (
    <div className="bg-canvas-bg text-on-surface font-body antialiased">


      <div className={"min-h-screen flex relative"}>




        <div id={"sidebar-backdrop"} className={"fixed inset-0 bg-sidebar-bg/50 z-30 lg:hidden hidden"} aria-hidden={"true"} />




        <aside id={"app-sidebar"} className={"fixed lg:sticky inset-y-0 left-0 z-40 w-[248px] shrink-0 bg-sidebar-bg text-sidebar-text h-screen flex flex-col border-r border-sidebar-border transition-transform duration-surface-enter -translate-x-full lg:translate-x-0 lg:top-0 max-h-screen overflow-hidden"} aria-label={"Super Admin Sidebar"}>


          <div className={"px-5 pt-5 pb-4 border-b border-sidebar-border"}>


            <a href={"/admin/dashboard"} className={"inline-flex items-center gap-1 group focus-visible:outline-none"}>


              <span className={"font-headline text-headline-lg text-adpinz-yellow tracking-tight"}>
                adpinz
              </span>


              <span className={"font-label text-caption text-adpinz-yellow"} aria-hidden={"true"}>
                ®
              </span>


            </a>


            <p className={"font-label text-label-sm text-sidebar-muted mt-1"} data-design-text-token={"label-sm"}>
              Super Admin Console
            </p>


          </div>


          <nav className={"flex-1 px-3 py-4 overflow-y-auto space-y-1.5"} aria-label={"Super Admin Navigation"}>


            <div className={"px-3 pb-1"}>


              <span className={"font-label text-label-sm text-sidebar-muted"} data-design-text-token={"label-sm"}>
                Platform Control
              </span>


            </div>


            <a href={"/admin/dashboard"} className={"flex items-center gap-2.5 px-3 py-2.5 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-lg transition-colors duration-state-change"} aria-current={"page"}>


              <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                dashboard
              </span>


              <span data-design-text-token={"label-lg"}>
                Overview
              </span>


            </a>


            <a href={"/admin/providers"} className={"flex items-center justify-between px-3 py-2.5 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


              <span className={"flex items-center gap-2.5"}>


                <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                  handshake
                </span>


                <span data-design-text-token={"label-lg"}>
                  Partners
                </span>


              </span>


              <span className={"px-2 py-0.5 rounded-full bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-sm tabular-nums"} data-design-text-token={"label-sm"}>
                00
              </span>


            </a>


                        <a id={"admin-agents-nav"} href={"/admin/agents"} className={"flex items-center gap-2.5 px-3 py-2.5 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


              <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                groups
              </span>


              <span data-design-text-token={"label-lg"}>
                Agents
              </span>


            </a>


<a href={"/admin/inventory"} className={"flex items-center justify-between px-3 py-2.5 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


              <span className={"flex items-center gap-2.5"}>


                <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                  fact_check
                </span>


                <span data-design-text-token={"label-lg"}>
                  Inventory Queue
                </span>


              </span>


              <span className={"px-2 py-0.5 rounded-full bg-sidebar-surface text-adpinz-yellow font-label text-label-sm tabular-nums"} data-design-text-token={"label-sm"}>
                00
              </span>


            </a>


            <a href={"/admin/bookings"} className={"flex items-center gap-2.5 px-3 py-2.5 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


              <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                payments
              </span>


              <span data-design-text-token={"label-lg"}>
                Bookings & Payouts
              </span>


            </a>


            <a href={"/admin/roles"} className={"flex items-center gap-2.5 px-3 py-2.5 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


              <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                admin_panel_settings
              </span>


              <span data-design-text-token={"label-lg"}>
                Roles & Features
              </span>


            </a>


            <a href={"/admin/catalog"} className={"flex items-center gap-2.5 px-3 py-2.5 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


              <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                category
              </span>


              <span data-design-text-token={"label-lg"}>
                Genres & Services
              </span>


            </a>


            <a href={"/admin/cms"} className={"flex items-center gap-2.5 px-3 py-2.5 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


              <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                web
              </span>


              <span data-design-text-token={"label-lg"}>
                Website CMS
              </span>


            </a>


            <a href={"/admin/settings"} className={"flex items-center gap-2.5 px-3 py-2.5 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


              <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                tune
              </span>


              <span data-design-text-token={"label-lg"}>
                Settings & Rates
              </span>


            </a>


            <div className={"pt-4 mt-4 border-t border-sidebar-border space-y-1.5"}>


              <div className={"px-3 pb-1"}>


                <span className={"font-label text-label-sm text-sidebar-muted"} data-design-text-token={"label-sm"}>
                  Quick Portals
                </span>


              </div>


              <a href={"/provider/dashboard"} className={"flex items-center gap-2.5 px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                  storefront
                </span>


                <span data-design-text-token={"label-lg"}>
                  Provider Portal
                </span>


              </a>


              <a href={"/"} className={"flex items-center gap-2.5 px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                  public
                </span>


                <span data-design-text-token={"label-lg"}>
                  Public Marketplace
                </span>


              </a>


              <a href={"/select-role"} className={"flex items-center gap-2.5 px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


                <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                  swap_horiz
                </span>


                <span data-design-text-token={"label-lg"}>
                  Switch Role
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
                Platform Overview
              </h1>


            </div>


            <div className={"flex items-center gap-4"}>


              <button id={"export-report-btn"} data-component-id={"button-with-icon"} data-component-type={"button"} data-component-variant={"with-icon"} type={"button"} className={"inline-flex items-center justify-center gap-2 h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface focus-visible:ring-offset-2 whitespace-nowrap"}>


                <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                  download
                </span>


                <span data-design-text-token={"button-md"}>
                  Export Report
                </span>


              </button>


              <button data-component-id={"button-icon"} data-component-type={"button"} data-component-variant={"icon"} type={"button"} aria-label={"Notifications"} className={"relative inline-flex items-center justify-center w-10 h-10 rounded bg-surface hover:bg-surface-subtle text-on-surface border border-border transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface shrink-0"}>


                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                  notifications
                </span>


                <span className={"absolute top-2 right-2 w-2 h-2 rounded-full bg-danger ring-2 ring-surface"} aria-hidden={"true"} />


              </button>


              <div className={"hidden sm:block h-7 w-px bg-border"} aria-hidden={"true"} />


              <a href={"/select-role"} className={"flex items-center gap-3 py-1 px-1.5 rounded hover:bg-surface-subtle transition-colors duration-state-change text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"}>


                <span className={"w-9 h-9 rounded-full bg-sidebar-bg text-adpinz-yellow inline-flex items-center justify-center font-label text-label-sm shrink-0"}>
                  SA
                </span>


                <span className={"hidden md:flex flex-col"}>


                  <span className={"font-title text-title-md text-on-surface leading-tight"} data-design-text-token={"title-md"}>
                    Vikram Deshmukh
                  </span>


                  <span className={"font-body text-body-sm text-on-surface-muted leading-tight"} data-design-text-token={"body-sm"}>
                    Super Admin
                  </span>


                </span>


                <span className={"material-symbols-outlined text-[18px] text-on-surface-muted hidden md:inline-block"} aria-hidden={"true"}>
                  keyboard_arrow_down
                </span>


              </a>


            </div>


          </header>




          <main className={"flex-1 p-page-margin space-y-gutter-lg max-w-[1600px] w-full mx-auto"}>




            <section className={"relative overflow-hidden rounded-xl border border-border bg-gradient-to-r from-adpinz-yellow-soft via-adpinz-yellow-soft to-surface md:h-[132px] flex flex-col md:flex-row items-stretch justify-between shadow-sm"} aria-label={"Platform Status Banner"}>


              <div className={"p-6 flex flex-col justify-center gap-2 z-10 max-w-2xl min-w-0"}>


                <div className={"flex flex-wrap items-center gap-2.5"}>


                  <span className={"px-2.5 py-0.5 rounded-full bg-adpinz-yellow text-on-adpinz-yellow font-label text-caption"} data-design-text-token={"caption"}>
                    All Systems Operational
                  </span>


                  <span className={"font-caption text-caption text-on-surface-muted"} data-design-text-token={"caption"}>
                    14 Cities · 184 Verified Agencies · 1,420 Active Media Units
                  </span>


                </div>


                <h2 className={"font-headline text-headline-md text-on-surface text-balance"} data-design-text-token={"headline-md"}>
                  Marketplace Governance & Revenue Pulse
                </h2>


                <p className={"font-body text-body-md text-on-surface-muted text-pretty"} data-design-text-token={"body-md"}>
                  4 agency KYC applications and 18 new media listings are awaiting Super Admin review today.
                </p>


              </div>


              <div className={"relative w-full md:w-[380px] lg:w-[440px] h-28 md:h-full shrink-0 overflow-hidden"}>


                <img src={"/images/banner_media_planner.jpg"} alt={"Adpinz national advertising operations overview"} className={"w-full h-full object-cover object-center"} data-stitch-original-src={"2d060f67dfeb25f1===../../images/banner_media_planner.jpg"} />


                <div className={"absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-adpinz-yellow-soft to-transparent pointer-events-none hidden md:block"} aria-hidden={"true"} />


              </div>


            </section>




            <section className={"grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"} aria-label={"Platform Key Metrics"}>




              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"relative overflow-hidden bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col justify-between min-h-[132px]"}>


                <div className={"flex items-start gap-3.5 z-10"}>


                  <div className={"w-10 h-10 rounded bg-adpinz-yellow-soft border border-adpinz-yellow-tint text-on-warning-bg flex items-center justify-center shrink-0"}>


                    <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                      account_balance
                    </span>


                  </div>


                  <div className={"flex flex-col gap-1"}>


                    <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                      Platform GMV (MTD)
                    </span>


                    <div className={"flex items-center gap-2.5"}>


                      <span className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                        ₹48.6L
                      </span>


                      <span className={"inline-flex items-center gap-0.5 font-label text-label-sm text-success tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                        ↑ +24%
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


                  <div className={"w-10 h-10 rounded bg-success-bg text-on-success-bg flex items-center justify-center shrink-0"}>


                    <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                      trending_up
                    </span>


                  </div>


                  <div className={"flex flex-col gap-1"}>


                    <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                      Commission Earned
                    </span>


                    <div className={"flex items-center gap-2.5"}>


                      <span className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                        ₹5.83L
                      </span>


                      <span className={"inline-flex items-center gap-0.5 font-label text-label-sm text-success tabular-nums whitespace-nowrap"} data-design-text-token={"label-sm"}>
                        12% Avg
                      </span>


                    </div>


                  </div>


                </div>


                <svg className={"absolute bottom-0 right-0 w-28 h-12 pointer-events-none opacity-60"} viewBox={"0 0 120 48"} fill={"none"} aria-hidden={"true"}>


                  <path d={"M0 42 C22 40, 42 30, 62 28 C82 26, 98 14, 120 6 L120 48 L0 48 Z"} fill={"#DCFCE7"} />


                  <path d={"M0 42 C22 40, 42 30, 62 28 C82 26, 98 14, 120 6"} stroke={"#12883E"} strokeWidth={"2"} strokeLinecap={"round"} />


                </svg>


              </article>




              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"relative overflow-hidden bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col justify-between min-h-[132px]"}>


                <div className={"flex items-start gap-3.5 z-10"}>


                  <div className={"w-10 h-10 rounded bg-purple-bg text-on-purple-bg flex items-center justify-center shrink-0"}>


                    <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                      pending_actions
                    </span>


                  </div>


                  <div className={"flex flex-col gap-1"}>


                    <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                      Pending Approvals
                    </span>


                    <div className={"flex items-center gap-2.5"}>


                      <span className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                        22
                      </span>


                      <span className={"inline-flex items-center gap-0.5 font-label text-label-sm text-on-warning-bg whitespace-nowrap"} data-design-text-token={"label-sm"}>
                        4 KYC · 18 Media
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
                      account_balance_wallet
                    </span>


                  </div>


                  <div className={"flex flex-col gap-1"}>


                    <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                      Escrow Payouts Due
                    </span>


                    <div className={"flex items-center gap-2.5"}>


                      <span className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                        ₹9.40L
                      </span>


                      <span className={"inline-flex items-center gap-0.5 font-label text-label-sm text-on-info-bg whitespace-nowrap"} data-design-text-token={"label-sm"}>
                        11 Batches
                      </span>


                    </div>


                  </div>


                </div>


                <svg className={"absolute bottom-0 right-0 w-28 h-12 pointer-events-none opacity-60"} viewBox={"0 0 120 48"} fill={"none"} aria-hidden={"true"}>


                  <path d={"M0 44 C26 36, 44 38, 64 26 C84 14, 100 20, 120 12 L120 48 L0 48 Z"} fill={"#DBEAFE"} />


                  <path d={"M0 44 C26 36, 44 38, 64 26 C84 14, 100 20, 120 12"} stroke={"#3473DB"} strokeWidth={"2"} strokeLinecap={"round"} />


                </svg>


              </article>


            </section>




            <section className={"grid grid-cols-1 xl:grid-cols-3 gap-gutter-md items-stretch"}>




              <div className={"xl:col-span-2 bg-surface border border-border rounded-md shadow-sm overflow-hidden flex flex-col"}>


                <div className={"px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-3"}>


                  <div>


                    <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                      Priority Governance Queue
                    </h2>


                    <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                      Recent provider KYC submissions, media listings, and payout releases requiring action.
                    </p>


                  </div>


                  <div className={"flex items-center gap-2"}>


                    <button type={"button"} data-queue-filter={"all"} className={"px-3 py-1.5 rounded-full bg-sidebar-bg text-sidebar-text font-label text-label-sm transition-colors duration-state-change"}>
                      All (6)
                    </button>


                    <button type={"button"} data-queue-filter={"kyc"} className={"px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors duration-state-change"}>
                      KYC
                    </button>


                    <button type={"button"} data-queue-filter={"inventory"} className={"px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors duration-state-change"}>
                      Inventory
                    </button>


                    <button type={"button"} data-queue-filter={"payout"} className={"px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors duration-state-change"}>
                      Payouts
                    </button>


                  </div>


                </div>


                <div className={"overflow-x-auto flex-1"}>


                  <table className={"w-full text-left border-collapse"}>


                    <thead>


                      <tr className={"bg-surface-subtle border-b border-border"}>


                        <th scope={"col"} className={"py-3 px-4 font-label text-label-sm text-on-surface-muted"}>
                          <span data-design-text-token={"label-sm"}>
                            Item / Entity
                          </span>
                        </th>


                        <th scope={"col"} className={"py-3 px-4 font-label text-label-sm text-on-surface-muted"}>
                          <span data-design-text-token={"label-sm"}>
                            Queue Type
                          </span>
                        </th>


                        <th scope={"col"} className={"py-3 px-4 font-label text-label-sm text-on-surface-muted"}>
                          <span data-design-text-token={"label-sm"}>
                            City
                          </span>
                        </th>


                        <th scope={"col"} className={"py-3 px-4 font-label text-label-sm text-on-surface-muted"}>
                          <span data-design-text-token={"label-sm"}>
                            Submitted
                          </span>
                        </th>


                        <th scope={"col"} className={"py-3 px-4 font-label text-label-sm text-on-surface-muted text-right"}>
                          <span data-design-text-token={"label-sm"}>
                            Action
                          </span>
                        </th>


                      </tr>


                    </thead>


                    <tbody id={"governance-tbody"} className={"divide-y divide-border-subtle"}>


                      <tr data-type={"kyc"} className={"h-14"}>


                        <td className={"px-4 py-3"}>


                          <div className={"flex flex-col"}>


                            <span className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              Deccan Outdoor Media Pvt Ltd
                            </span>


                            <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                              GSTIN & Municipal Permit
                            </span>


                          </div>


                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                            Provider KYC
                          </span>
                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                            Hyderabad
                          </span>
                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"font-body text-body-sm text-on-surface-muted tabular-nums"} data-design-text-token={"body-sm"}>
                            2 hrs ago
                          </span>
                        </td>


                        <td className={"px-4 py-3 text-right"}>


                          <a href={"/admin/providers"} className={"inline-flex items-center gap-1 px-3 py-1.5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-label text-label-sm transition-colors duration-state-change"}>
                            Review KYC
                          </a>


                        </td>


                      </tr>


                      <tr data-type={"inventory"} className={"h-14"}>


                        <td className={"px-4 py-3"}>


                          <div className={"flex flex-col"}>


                            <span className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              HITEC City Cyber Towers LED
                            </span>


                            <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                              ABC Media Solutions · DOOH
                            </span>


                          </div>


                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                            Media Listing
                          </span>
                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                            Hyderabad
                          </span>
                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"font-body text-body-sm text-on-surface-muted tabular-nums"} data-design-text-token={"body-sm"}>
                            3 hrs ago
                          </span>
                        </td>


                        <td className={"px-4 py-3 text-right"}>


                          <a href={"/admin/inventory"} className={"inline-flex items-center gap-1 px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm transition-colors duration-state-change"}>
                            Moderate
                          </a>


                        </td>


                      </tr>


                      <tr data-type={"payout"} className={"h-14"}>


                        <td className={"px-4 py-3"}>


                          <div className={"flex flex-col"}>


                            <span className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              BK-9042 · Orion Mall Atrium
                            </span>


                            <span className={"font-body text-body-sm text-on-surface-muted tabular-nums"} data-design-text-token={"body-sm"}>
                              ₹2,16,000 net payout
                            </span>


                          </div>


                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                            Escrow Release
                          </span>
                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                            Bengaluru
                          </span>
                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"font-body text-body-sm text-on-surface-muted tabular-nums"} data-design-text-token={"body-sm"}>
                            5 hrs ago
                          </span>
                        </td>


                        <td className={"px-4 py-3 text-right"}>


                          <a href={"/admin/bookings"} className={"inline-flex items-center gap-1 px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm transition-colors duration-state-change"}>
                            Release
                          </a>


                        </td>


                      </tr>


                      <tr data-type={"kyc"} className={"h-14"}>


                        <td className={"px-4 py-3"}>


                          <div className={"flex flex-col"}>


                            <span className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              MetroPulse Transit Ads LLP
                            </span>


                            <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                              PAN & Bank Cancelled Cheque
                            </span>


                          </div>


                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                            Provider KYC
                          </span>
                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                            Mumbai
                          </span>
                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"font-body text-body-sm text-on-surface-muted tabular-nums"} data-design-text-token={"body-sm"}>
                            Yesterday
                          </span>
                        </td>


                        <td className={"px-4 py-3 text-right"}>


                          <a href={"/admin/providers"} className={"inline-flex items-center gap-1 px-3 py-1.5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-label text-label-sm transition-colors duration-state-change"}>
                            Review KYC
                          </a>


                        </td>


                      </tr>


                      <tr data-type={"inventory"} className={"h-14"}>


                        <td className={"px-4 py-3"}>


                          <div className={"flex flex-col"}>


                            <span className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              MG Road Metro Pillar Wrap #14
                            </span>


                            <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                              Skyline Outdoor · Transit
                            </span>


                          </div>


                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                            Media Listing
                          </span>
                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                            Bengaluru
                          </span>
                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"font-body text-body-sm text-on-surface-muted tabular-nums"} data-design-text-token={"body-sm"}>
                            Yesterday
                          </span>
                        </td>


                        <td className={"px-4 py-3 text-right"}>


                          <a href={"/admin/inventory"} className={"inline-flex items-center gap-1 px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm transition-colors duration-state-change"}>
                            Moderate
                          </a>


                        </td>


                      </tr>


                      <tr data-type={"payout"} className={"h-14"}>


                        <td className={"px-4 py-3"}>


                          <div className={"flex flex-col"}>


                            <span className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              BK-9038 · Kempegowda Arrival LED
                            </span>


                            <span className={"font-body text-body-sm text-on-surface-muted tabular-nums"} data-design-text-token={"body-sm"}>
                              ₹3,52,000 net payout
                            </span>


                          </div>


                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                            Escrow Release
                          </span>
                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                            Bengaluru
                          </span>
                        </td>


                        <td className={"px-4 py-3"}>
                          <span className={"font-body text-body-sm text-on-surface-muted tabular-nums"} data-design-text-token={"body-sm"}>
                            2 days ago
                          </span>
                        </td>


                        <td className={"px-4 py-3 text-right"}>


                          <a href={"/admin/bookings"} className={"inline-flex items-center gap-1 px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm transition-colors duration-state-change"}>
                            Release
                          </a>


                        </td>


                      </tr>


                    </tbody>


                  </table>


                </div>


              </div>




              <div className={"flex flex-col gap-gutter-md"}>


                <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-4"}>


                  <div className={"flex items-center justify-between"}>


                    <h3 className={"font-title text-title-md text-on-surface"} data-design-text-token={"title-md"}>
                      GMV by Media Category
                    </h3>


                    <span className={"font-label text-label-sm text-on-surface-muted"} data-design-text-token={"label-sm"}>
                      This Month
                    </span>


                  </div>


                  <div className={"space-y-3.5"}>


                    <div className={"space-y-1.5"}>


                      <div className={"flex items-center justify-between text-body-sm"}>


                        <span className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Outdoor & DOOH
                        </span>


                        <span className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          ₹26.2L (54%)
                        </span>


                      </div>


                      <div className={"w-full h-2 rounded-full bg-surface-subtle overflow-hidden"}>


                        <div className={"h-full bg-adpinz-yellow rounded-full"} style={{"width":"54%"}} />


                      </div>


                    </div>


                    <div className={"space-y-1.5"}>


                      <div className={"flex items-center justify-between text-body-sm"}>


                        <span className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Indoor (Malls, Airports)
                        </span>


                        <span className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          ₹14.1L (29%)
                        </span>


                      </div>


                      <div className={"w-full h-2 rounded-full bg-surface-subtle overflow-hidden"}>


                        <div className={"h-full bg-info rounded-full"} style={{"width":"29%"}} />


                      </div>


                    </div>


                    <div className={"space-y-1.5"}>


                      <div className={"flex items-center justify-between text-body-sm"}>


                        <span className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Digital & Influencer
                        </span>


                        <span className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          ₹8.3L (17%)
                        </span>


                      </div>


                      <div className={"w-full h-2 rounded-full bg-surface-subtle overflow-hidden"}>


                        <div className={"h-full bg-purple rounded-full"} style={{"width":"17%"}} />


                      </div>


                    </div>


                  </div>


                </article>


                <article className={"bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-4 flex-1"}>


                  <div className={"flex items-center justify-between"}>


                    <h3 className={"font-title text-title-md text-on-surface"} data-design-text-token={"title-md"}>
                      Top Performing Cities
                    </h3>


                    <a href={"/admin/inventory"} className={"font-label text-label-sm text-on-surface-muted hover:text-on-surface"} data-design-text-token={"label-sm"}>
                      View Inventory →
                    </a>


                  </div>


                  <ul className={"divide-y divide-border-subtle"}>


                    <li className={"py-2.5 flex items-center justify-between"}>


                      <div>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Hyderabad
                        </p>


                        <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                          412 active units · 48 agencies
                        </p>


                      </div>


                      <span className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                        ₹18.4L
                      </span>


                    </li>


                    <li className={"py-2.5 flex items-center justify-between"}>


                      <div>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Bengaluru
                        </p>


                        <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                          368 active units · 41 agencies
                        </p>


                      </div>


                      <span className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                        ₹15.2L
                      </span>


                    </li>


                    <li className={"py-2.5 flex items-center justify-between"}>


                      <div>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Mumbai
                        </p>


                        <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                          294 active units · 37 agencies
                        </p>


                      </div>


                      <span className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                        ₹10.1L
                      </span>


                    </li>


                    <li className={"py-2.5 flex items-center justify-between"}>


                      <div>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Delhi NCR
                        </p>


                        <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                          346 active units · 58 agencies
                        </p>


                      </div>


                      <span className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                        ₹4.9L
                      </span>


                    </li>


                  </ul>


                </article>


              </div>


            </section>


          </main>


        </div>


      </div>




      <div id={"admin-toast"} className={"fixed bottom-5 right-5 z-50 hidden items-center gap-2.5 px-4 py-3 rounded-md bg-sidebar-bg text-sidebar-text shadow-lg border border-sidebar-border"}>


        <span className={"material-symbols-outlined text-[18px] text-adpinz-yellow"} aria-hidden={"true"}>
          check_circle
        </span>


        <span id={"admin-toast-text"} className={"font-label text-label-md"} data-design-text-token={"label-md"}>
          Report exported
        </span>


      </div>


    </div>
  );
}
