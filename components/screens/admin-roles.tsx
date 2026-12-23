/* eslint-disable */
export function AdminRolesScreen() {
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


            <a href={"/admin/roles"} className={"flex items-center gap-2.5 px-3 py-2.5 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-lg transition-colors duration-state-change"} aria-current={"page"}>


              <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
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
                Roles & Feature Access
              </h1>


            </div>


            <div className={"flex items-center gap-4"}>


              <button id={"open-create-role-btn"} data-component-id={"button-with-icon"} data-component-type={"button"} data-component-variant={"with-icon"} type={"button"} className={"inline-flex items-center justify-center gap-2 h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface focus-visible:ring-offset-2 whitespace-nowrap"}>


                <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                  add
                </span>


                <span data-design-text-token={"button-md"}>
                  Create Role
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




            <section className={"grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"} aria-label={"Role Governance Metrics"}>


              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-start gap-3.5"}>


                <div className={"w-10 h-10 rounded bg-adpinz-yellow-soft border border-adpinz-yellow-tint text-on-warning-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    badge
                  </span>


                </div>


                <div className={"flex flex-col gap-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Active Roles
                  </span>


                  <span id={"kpi-role-count"} className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    04
                  </span>


                </div>


              </article>


              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-start gap-3.5"}>


                <div className={"w-10 h-10 rounded bg-info-bg text-on-info-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    extension
                  </span>


                </div>


                <div className={"flex flex-col gap-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Feature Modules
                  </span>


                  <span className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    12
                  </span>


                </div>


              </article>


              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-start gap-3.5"}>


                <div className={"w-10 h-10 rounded bg-success-bg text-on-success-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    group
                  </span>


                </div>


                <div className={"flex flex-col gap-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Assigned Accounts
                  </span>


                  <span className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    1,284
                  </span>


                </div>


              </article>


              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-start gap-3.5"}>


                <div className={"w-10 h-10 rounded bg-purple-bg text-on-purple-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    verified_user
                  </span>


                </div>


                <div className={"flex flex-col gap-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    RBAC Policy
                  </span>


                  <span className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    v2.4
                  </span>


                </div>


              </article>


            </section>




            <div className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"}>




              <section className={"lg:col-span-4 bg-surface border border-border rounded-md p-5 shadow-sm space-y-4"} aria-label={"Platform Roles"}>


                <div className={"flex items-center justify-between pb-3 border-b border-border-subtle"}>


                  <div>


                    <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                      Platform Roles
                    </h2>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-0.5"} data-design-text-token={"body-sm"}>
                      Select a role to configure its feature access.
                    </p>


                  </div>


                </div>


                <div id={"roles-list"} className={"space-y-2.5"}>




                </div>


              </section>




              <section className={"lg:col-span-8 bg-surface border border-border rounded-md shadow-sm overflow-hidden"} aria-label={"Feature Access Matrix"}>


                <div className={"p-5 border-b border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4"}>


                  <div>


                    <div className={"flex flex-wrap items-center gap-2.5"}>


                      <h2 id={"selected-role-title"} className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                        Partner
                      </h2>


                      <span id={"selected-role-badge"} className={"px-2.5 py-0.5 rounded-full bg-info-bg text-on-info-bg font-label text-caption"} data-design-text-token={"caption"}>
                        184 Accounts
                      </span>


                    </div>


                    <p id={"selected-role-desc"} className={"font-body text-body-sm text-on-surface-muted mt-1"} data-design-text-token={"body-sm"}>
                      Media owners listing hoardings, mall & digital screens and managing client bookings.
                    </p>


                  </div>


                  <div className={"flex items-center gap-2.5 shrink-0"}>


                    <button id={"reset-role-btn"} type={"button"} className={"inline-flex items-center justify-center h-10 px-4 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-button text-button-md transition-colors"}>
                      
                  Reset Defaults
                
                    </button>


                    <button id={"save-role-btn"} type={"button"} className={"inline-flex items-center justify-center h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow transition-colors"}>
                      
                  Save Permissions
                
                    </button>


                  </div>


                </div>


                <div className={"overflow-x-auto"}>


                  <table className={"w-full text-left border-collapse"}>


                    <thead>


                      <tr className={"border-b border-border bg-surface-subtle"}>


                        <th className={"py-3 px-5 font-label text-label-sm text-on-surface-muted uppercase"}>
                          Feature & Module
                        </th>


                        <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase text-center"}>
                          View
                        </th>


                        <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase text-center"}>
                          Create / Edit
                        </th>


                        <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase text-center"}>
                          Approve / Payout
                        </th>


                      </tr>


                    </thead>


                    <tbody id={"feature-matrix-tbody"} className={"divide-y divide-border-subtle"}>




                    </tbody>


                  </table>


                </div>


              </section>


            </div>


          </main>


        </div>


      </div>




      <div id={"create-role-modal"} hidden className={"fixed inset-0 z-50 bg-sidebar-bg/60 flex items-center justify-center p-4"}>


        <div className={"bg-surface border border-border rounded-xl max-w-md w-full p-6 shadow-xl space-y-5"}>


          <div className={"flex items-center justify-between border-b border-border-subtle pb-3"}>


            <h2 className={"font-headline text-headline-md text-on-surface"}>
              Create Platform Role
            </h2>


            <button id={"close-role-modal-btn"} type={"button"} aria-label={"Close modal"} className={"w-8 h-8 rounded border border-border hover:bg-surface-subtle flex items-center justify-center text-on-surface"}>


              <span className={"material-symbols-outlined text-[18px]"}>
                close
              </span>


            </button>


          </div>


          <form id={"create-role-form"} className={"space-y-4"}>


            <div>


              <label htmlFor={"new-role-name"} className={"block font-label text-label-md text-on-surface mb-1"}>
                Role Name
              </label>


              <input id={"new-role-name"} type={"text"} required placeholder={"e.g. Regional KYC Auditor"} className={"w-full h-10 px-3 rounded border border-border bg-surface font-body text-body-md text-on-surface"} />


            </div>


            <div>


              <label htmlFor={"new-role-desc"} className={"block font-label text-label-md text-on-surface mb-1"}>
                Role Responsibility
              </label>


              <textarea id={"new-role-desc"} rows={2} required placeholder={"Describe what this role can access and approve..."} className={"w-full p-3 rounded border border-border bg-surface font-body text-body-md text-on-surface"} />


            </div>


            <div className={"flex items-center justify-end gap-2.5 pt-2"}>


              <button id={"cancel-role-modal-btn"} type={"button"} className={"h-10 px-4 rounded border border-border bg-surface hover:bg-surface-subtle font-button text-button-md text-on-surface"}>
                Cancel
              </button>


              <button type={"submit"} className={"h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow"}>
                Add Role
              </button>


            </div>


          </form>


        </div>


      </div>




      <div id={"admin-toast"} className={"fixed bottom-5 right-5 z-50 hidden items-center gap-2.5 px-4 py-3 rounded-lg bg-sidebar-bg text-surface shadow-lg border border-sidebar-border"}>


        <span className={"material-symbols-outlined text-[20px] text-adpinz-yellow"} aria-hidden={"true"}>
          check_circle
        </span>


        <span id={"admin-toast-text"} className={"font-label text-label-md"} data-design-text-token={"label-md"}>
          Permissions saved
        </span>


      </div>


    </div>
  );
}
