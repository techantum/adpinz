/* eslint-disable */
export function AdminProvidersScreen() {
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


            <a href={"/admin/dashboard"} className={"flex items-center gap-2.5 px-3 py-2.5 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"}>


              <span className={"material-symbols-outlined text-[20px] text-sidebar-muted"} aria-hidden={"true"}>
                dashboard
              </span>


              <span data-design-text-token={"label-lg"}>
                Overview
              </span>


            </a>


            <a href={"/admin/providers"} className={"flex items-center justify-between px-3 py-2.5 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-lg transition-colors duration-state-change"} aria-current={"page"}>


              <span className={"flex items-center gap-2.5"}>


                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                  handshake
                </span>


                <span data-design-text-token={"label-lg"}>
                  Partners
                </span>


              </span>


              <span id={"sidebar-kyc-count"} className={"px-2 py-0.5 rounded-full bg-sidebar-bg text-adpinz-yellow font-label text-label-sm tabular-nums"} data-design-text-token={"label-sm"}>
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
                Partners & KYC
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




            <section className={"grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"}>


              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col justify-between min-h-[116px]"}>


                <div className={"flex items-center justify-between"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Total Agencies
                  </span>


                  <span className={"w-9 h-9 rounded bg-adpinz-yellow-soft text-on-warning-bg inline-flex items-center justify-center"}>
                    <span className={"material-symbols-outlined text-[18px]"}>
                      business
                    </span>
                  </span>


                </div>


                <div className={"flex items-baseline gap-2.5 mt-2"}>


                  <span className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    192
                  </span>


                  <span className={"font-label text-label-sm text-success"} data-design-text-token={"label-sm"}>
                    +8 this month
                  </span>


                </div>


              </article>


              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col justify-between min-h-[116px]"}>


                <div className={"flex items-center justify-between"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Pending KYC Review
                  </span>


                  <span className={"w-9 h-9 rounded bg-warning-bg text-on-warning-bg inline-flex items-center justify-center"}>
                    <span className={"material-symbols-outlined text-[18px]"}>
                      hourglass_top
                    </span>
                  </span>


                </div>


                <div className={"flex items-baseline gap-2.5 mt-2"}>


                  <span id={"kpi-pending-kyc"} className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    04
                  </span>


                  <span className={"font-label text-label-sm text-on-warning-bg"} data-design-text-token={"label-sm"}>
                    Avg SLA 18h
                  </span>


                </div>


              </article>


              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col justify-between min-h-[116px]"}>


                <div className={"flex items-center justify-between"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Verified Active
                  </span>


                  <span className={"w-9 h-9 rounded bg-success-bg text-on-success-bg inline-flex items-center justify-center"}>
                    <span className={"material-symbols-outlined text-[18px]"}>
                      verified
                    </span>
                  </span>


                </div>


                <div className={"flex items-baseline gap-2.5 mt-2"}>


                  <span id={"kpi-verified"} className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    184
                  </span>


                  <span className={"font-label text-label-sm text-success"} data-design-text-token={"label-sm"}>
                    95.8% pass
                  </span>


                </div>


              </article>


              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col justify-between min-h-[116px]"}>


                <div className={"flex items-center justify-between"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Suspended / Hold
                  </span>


                  <span className={"w-9 h-9 rounded bg-surface-subtle text-danger inline-flex items-center justify-center"}>
                    <span className={"material-symbols-outlined text-[18px]"}>
                      block
                    </span>
                  </span>


                </div>


                <div className={"flex items-baseline gap-2.5 mt-2"}>


                  <span className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    04
                  </span>


                  <span className={"font-label text-label-sm text-on-surface-muted"} data-design-text-token={"label-sm"}>
                    Compliance hold
                  </span>


                </div>


              </article>


            </section>




            <section className={"bg-surface border border-border rounded-md shadow-sm overflow-hidden"}>


              <div className={"p-5 border-b border-border flex flex-wrap items-center justify-between gap-4"}>


                <div className={"flex flex-wrap items-center gap-2"}>


                  <button type={"button"} data-status-tab={"all"} className={"px-3.5 py-1.5 rounded-full bg-sidebar-bg text-sidebar-text font-label text-label-sm transition-colors duration-state-change"}>
                    All Providers
                  </button>


                  <button type={"button"} data-status-tab={"Pending KYC"} className={"px-3.5 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors duration-state-change"}>
                    Pending KYC (4)
                  </button>


                  <button type={"button"} data-status-tab={"Verified"} className={"px-3.5 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors duration-state-change"}>
                    Verified
                  </button>


                  <button type={"button"} data-status-tab={"Suspended"} className={"px-3.5 py-1.5 rounded-full bg-surface-subtle border border-border text-on-surface-muted hover:text-on-surface font-label text-label-sm transition-colors duration-state-change"}>
                    Suspended
                  </button>


                </div>


                <div className={"relative w-full sm:w-72"}>


                  <span className={"material-symbols-outlined text-[18px] text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2"} aria-hidden={"true"}>
                    search
                  </span>


                  <input id={"provider-search"} type={"search"} placeholder={"Search agency, GSTIN, or city..."} className={"w-full h-10 pl-9 pr-3 rounded border border-border bg-surface text-body-sm text-on-surface placeholder:text-on-surface-muted"} />


                </div>


              </div>


              <div className={"overflow-x-auto"}>


                <table className={"w-full text-left border-collapse"}>


                  <thead>


                    <tr className={"bg-surface-subtle border-b border-border"}>


                      <th scope={"col"} className={"py-3 px-4 font-label text-label-sm text-on-surface-muted"}>
                        <span data-design-text-token={"label-sm"}>
                          Agency Name
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-4 font-label text-label-sm text-on-surface-muted"}>
                        <span data-design-text-token={"label-sm"}>
                          City & Primary Media
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-4 font-label text-label-sm text-on-surface-muted"}>
                        <span data-design-text-token={"label-sm"}>
                          GSTIN / PAN
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-4 font-label text-label-sm text-on-surface-muted"}>
                        <span data-design-text-token={"label-sm"}>
                          Active Units
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-4 font-label text-label-sm text-on-surface-muted"}>
                        <span data-design-text-token={"label-sm"}>
                          KYC Status
                        </span>
                      </th>


                      <th scope={"col"} className={"py-3 px-4 font-label text-label-sm text-on-surface-muted text-right"}>
                        <span data-design-text-token={"label-sm"}>
                          Actions
                        </span>
                      </th>


                    </tr>


                  </thead>


                  <tbody id={"providers-tbody"} className={"divide-y divide-border-subtle"}>


                    <tr data-status={"Pending KYC"} className={"h-16"}>


                      <td className={"px-4 py-3"}>


                        <div className={"flex items-center gap-3"}>


                          <span className={"w-9 h-9 rounded-full bg-adpinz-yellow-soft border border-adpinz-yellow-tint text-on-warning-bg inline-flex items-center justify-center font-label text-label-sm shrink-0"}>
                            DO
                          </span>


                          <div>


                            <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              Deccan Outdoor Media Pvt Ltd
                            </p>


                            <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                              Raghavendra Rao · +91 98480 21901
                            </p>


                          </div>


                        </div>


                      </td>


                      <td className={"px-4 py-3"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Hyderabad
                        </p>


                        <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                          Outdoor Hoardings & Unipoles
                        </p>


                      </td>


                      <td className={"px-4 py-3"}>
                        <span className={"font-body text-body-sm text-on-surface tabular-nums"} data-design-text-token={"body-sm"}>
                          36AABCD4812F1Z4
                        </span>
                      </td>


                      <td className={"px-4 py-3"}>
                        <span className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          14
                        </span>
                      </td>


                      <td className={"px-4 py-3"}>
                        <span data-badge={""} className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Pending KYC
                        </span>
                      </td>


                      <td className={"px-4 py-3 text-right"}>


                        <div className={"inline-flex items-center gap-2"}>


                          <button type={"button"} data-action={"approve"} className={"px-3 py-1.5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-label text-label-sm transition-colors duration-state-change"}>
                            Approve
                          </button>


                          <button type={"button"} data-action={"inspect"} className={"px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm transition-colors duration-state-change"}>
                            Docs
                          </button>


                        </div>


                      </td>


                    </tr>


                    <tr data-status={"Pending KYC"} className={"h-16"}>


                      <td className={"px-4 py-3"}>


                        <div className={"flex items-center gap-3"}>


                          <span className={"w-9 h-9 rounded-full bg-info-bg text-on-info-bg inline-flex items-center justify-center font-label text-label-sm shrink-0"}>
                            MP
                          </span>


                          <div>


                            <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              MetroPulse Transit Ads LLP
                            </p>


                            <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                              Neha Kulkarni · +91 98201 44510
                            </p>


                          </div>


                        </div>


                      </td>


                      <td className={"px-4 py-3"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Mumbai
                        </p>


                        <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                          Metro Pillars & Bus Shelters
                        </p>


                      </td>


                      <td className={"px-4 py-3"}>
                        <span className={"font-body text-body-sm text-on-surface tabular-nums"} data-design-text-token={"body-sm"}>
                          27AAEFM9102K1Z8
                        </span>
                      </td>


                      <td className={"px-4 py-3"}>
                        <span className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          22
                        </span>
                      </td>


                      <td className={"px-4 py-3"}>
                        <span data-badge={""} className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Pending KYC
                        </span>
                      </td>


                      <td className={"px-4 py-3 text-right"}>


                        <div className={"inline-flex items-center gap-2"}>


                          <button type={"button"} data-action={"approve"} className={"px-3 py-1.5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-label text-label-sm transition-colors duration-state-change"}>
                            Approve
                          </button>


                          <button type={"button"} data-action={"inspect"} className={"px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm transition-colors duration-state-change"}>
                            Docs
                          </button>


                        </div>


                      </td>


                    </tr>


                    <tr data-status={"Verified"} className={"h-16"}>


                      <td className={"px-4 py-3"}>


                        <div className={"flex items-center gap-3"}>


                          <span className={"w-9 h-9 rounded-full bg-sidebar-bg text-adpinz-yellow inline-flex items-center justify-center font-label text-label-sm shrink-0"}>
                            AB
                          </span>


                          <div>


                            <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              ABC Media Solutions
                            </p>


                            <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                              Suresh Nair · +91 99001 77820
                            </p>


                          </div>


                        </div>


                      </td>


                      <td className={"px-4 py-3"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Hyderabad, Bengaluru
                        </p>


                        <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                          DOOH, Malls & Hoardings
                        </p>


                      </td>


                      <td className={"px-4 py-3"}>
                        <span className={"font-body text-body-sm text-on-surface tabular-nums"} data-design-text-token={"body-sm"}>
                          29AABCA7719M1Z1
                        </span>
                      </td>


                      <td className={"px-4 py-3"}>
                        <span className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          48
                        </span>
                      </td>


                      <td className={"px-4 py-3"}>
                        <span data-badge={""} className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Verified
                        </span>
                      </td>


                      <td className={"px-4 py-3 text-right"}>


                        <div className={"inline-flex items-center gap-2"}>


                          <a href={"/provider/dashboard"} className={"px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm transition-colors duration-state-change"}>
                            View Portal
                          </a>


                        </div>


                      </td>


                    </tr>


                    <tr data-status={"Verified"} className={"h-16"}>


                      <td className={"px-4 py-3"}>


                        <div className={"flex items-center gap-3"}>


                          <span className={"w-9 h-9 rounded-full bg-purple-bg text-on-purple-bg inline-flex items-center justify-center font-label text-label-sm shrink-0"}>
                            SO
                          </span>


                          <div>


                            <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              Skyline Outdoor Networks
                            </p>


                            <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                              Arjun Mehta · +91 98112 65090
                            </p>


                          </div>


                        </div>


                      </td>


                      <td className={"px-4 py-3"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Bengaluru, Delhi NCR
                        </p>


                        <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                          Airport & Expressway Unipoles
                        </p>


                      </td>


                      <td className={"px-4 py-3"}>
                        <span className={"font-body text-body-sm text-on-surface tabular-nums"} data-design-text-token={"body-sm"}>
                          07AABCS3321D1Z9
                        </span>
                      </td>


                      <td className={"px-4 py-3"}>
                        <span className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          64
                        </span>
                      </td>


                      <td className={"px-4 py-3"}>
                        <span data-badge={""} className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Verified
                        </span>
                      </td>


                      <td className={"px-4 py-3 text-right"}>


                        <div className={"inline-flex items-center gap-2"}>


                          <button type={"button"} data-action={"inspect"} className={"px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm transition-colors duration-state-change"}>
                            Docs
                          </button>


                        </div>


                      </td>


                    </tr>


                    <tr data-status={"Suspended"} className={"h-16"}>


                      <td className={"px-4 py-3"}>


                        <div className={"flex items-center gap-3"}>


                          <span className={"w-9 h-9 rounded-full bg-surface-subtle text-on-surface-muted inline-flex items-center justify-center font-label text-label-sm shrink-0"}>
                            VN
                          </span>


                          <div>


                            <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                              Vista Neon Displays
                            </p>


                            <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                              Kiran Patel · +91 97240 11234
                            </p>


                          </div>


                        </div>


                      </td>


                      <td className={"px-4 py-3"}>


                        <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                          Ahmedabad
                        </p>


                        <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                          LED Billboards
                        </p>


                      </td>


                      <td className={"px-4 py-3"}>
                        <span className={"font-body text-body-sm text-on-surface tabular-nums"} data-design-text-token={"body-sm"}>
                          24AABCV5519G1Z2
                        </span>
                      </td>


                      <td className={"px-4 py-3"}>
                        <span className={"font-label text-label-md text-on-surface tabular-nums"} data-design-text-token={"label-md"}>
                          06
                        </span>
                      </td>


                      <td className={"px-4 py-3"}>
                        <span data-badge={""} className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-subtle border border-border text-danger font-label text-label-sm"} data-design-text-token={"label-sm"}>
                          Suspended
                        </span>
                      </td>


                      <td className={"px-4 py-3 text-right"}>


                        <div className={"inline-flex items-center gap-2"}>


                          <button type={"button"} data-action={"approve"} className={"px-3 py-1.5 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm transition-colors duration-state-change"}>
                            Reinstate
                          </button>


                        </div>


                      </td>


                    </tr>


                  </tbody>


                </table>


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
          Updated
        </span>


      </div>


    </div>
  );
}
