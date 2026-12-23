/* eslint-disable */
export function AdminSettingsScreen() {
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


            <a href={"/admin/settings"} className={"flex items-center gap-2.5 px-3 py-2.5 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-lg transition-colors duration-state-change"} aria-current={"page"}>


              <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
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
                Settings & Commissions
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


            <div className={"grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-start"}>




              <section className={"bg-surface border border-border rounded-md p-6 shadow-sm space-y-5"}>


                <div>


                  <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                    Marketplace Commission Rates
                  </h2>


                  <p className={"font-body text-body-sm text-on-surface-muted mt-1"} data-design-text-token={"body-sm"}>
                    Platform fee deducted from gross booking value before provider escrow settlement.
                  </p>


                </div>


                <div className={"space-y-4"}>


                  <div className={"grid grid-cols-1 sm:grid-cols-2 gap-4 items-center"}>


                    <label className={"font-label text-label-md text-on-surface"} htmlFor={"rate-outdoor"} data-design-text-token={"label-md"}>
                      Outdoor Hoardings & DOOH (%)
                    </label>


                    <input id={"rate-outdoor"} type={"number"} min={1} max={30} defaultValue={"12"} className={"h-10 px-3 rounded border border-border bg-surface text-body-md text-on-surface tabular-nums"} />


                  </div>


                  <div className={"grid grid-cols-1 sm:grid-cols-2 gap-4 items-center"}>


                    <label className={"font-label text-label-md text-on-surface"} htmlFor={"rate-indoor"} data-design-text-token={"label-md"}>
                      Indoor (Malls, Airports, Cinema) (%)
                    </label>


                    <input id={"rate-indoor"} type={"number"} min={1} max={30} defaultValue={"10"} className={"h-10 px-3 rounded border border-border bg-surface text-body-md text-on-surface tabular-nums"} />


                  </div>


                  <div className={"grid grid-cols-1 sm:grid-cols-2 gap-4 items-center"}>


                    <label className={"font-label text-label-md text-on-surface"} htmlFor={"rate-digital"} data-design-text-token={"label-md"}>
                      Digital, OTT & Influencer (%)
                    </label>


                    <input id={"rate-digital"} type={"number"} min={1} max={30} defaultValue={"14"} className={"h-10 px-3 rounded border border-border bg-surface text-body-md text-on-surface tabular-nums"} />


                  </div>


                  <div className={"grid grid-cols-1 sm:grid-cols-2 gap-4 items-center"}>


                    <label className={"font-label text-label-md text-on-surface"} htmlFor={"rate-gst"} data-design-text-token={"label-md"}>
                      Default GST Rate (%)
                    </label>


                    <input id={"rate-gst"} type={"number"} min={0} max={28} defaultValue={"18"} className={"h-10 px-3 rounded border border-border bg-surface text-body-md text-on-surface tabular-nums"} />


                  </div>


                </div>


                <div className={"pt-4 border-t border-border-subtle flex justify-end"}>


                  <button type={"button"} data-save-settings={""} className={"h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change"}>
                    Save Commission Rules
                  </button>


                </div>


              </section>




              <section className={"bg-surface border border-border rounded-md p-6 shadow-sm space-y-5"}>


                <div>


                  <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                    Governance & Escrow Controls
                  </h2>


                  <p className={"font-body text-body-sm text-on-surface-muted mt-1"} data-design-text-token={"body-sm"}>
                    Platform-wide safety, KYC, and checkout enforcement policies.
                  </p>


                </div>


                <div className={"divide-y divide-border-subtle"}>


                  <label className={"py-3.5 flex items-start justify-between gap-4 cursor-pointer"}>


                    <div>


                      <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                        Mandatory Mobile Verification at Checkout
                      </p>


                      <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                        Require advertisers to verify mobile number before placing bookings (Email OTP / Google login remains frictionless).
                      </p>


                    </div>


                    <input type={"checkbox"} defaultChecked className={"mt-1 w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} />


                  </label>


                  <label className={"py-3.5 flex items-start justify-between gap-4 cursor-pointer"}>


                    <div>


                      <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                        Hold Escrow Until Geo-Tagged Proof Upload
                      </p>


                      <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                        Prevent automatic provider payout until installation photo proof is verified.
                      </p>


                    </div>


                    <input type={"checkbox"} defaultChecked className={"mt-1 w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} />


                  </label>


                  <label className={"py-3.5 flex items-start justify-between gap-4 cursor-pointer"}>


                    <div>


                      <p className={"font-label text-label-md text-on-surface"} data-design-text-token={"label-md"}>
                        Manual Moderation for New Media Listings
                      </p>


                      <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                        Route all newly submitted hoardings and DOOH screens through Inventory Queue before publishing.
                      </p>


                    </div>


                    <input type={"checkbox"} defaultChecked className={"mt-1 w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow"} />


                  </label>


                </div>


                <div className={"pt-4 border-t border-border-subtle flex justify-end"}>


                  <button type={"button"} data-save-settings={""} className={"h-10 px-5 rounded bg-sidebar-bg hover:bg-sidebar-surface text-sidebar-text font-button text-button-md transition-colors duration-state-change"}>
                    Update Governance Policy
                  </button>


                </div>


              </section>


            </div>


          </main>


        </div>


      </div>


      <div id={"admin-toast"} className={"fixed bottom-5 right-5 z-50 hidden items-center gap-2.5 px-4 py-3 rounded-md bg-sidebar-bg text-sidebar-text shadow-lg border border-sidebar-border"}>


        <span className={"material-symbols-outlined text-[18px] text-adpinz-yellow"} aria-hidden={"true"}>
          check_circle
        </span>


        <span id={"admin-toast-text"} className={"font-label text-label-md"} data-design-text-token={"label-md"}>
          Settings saved
        </span>


      </div>


    </div>
  );
}
