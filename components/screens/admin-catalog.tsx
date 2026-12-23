/* eslint-disable */
export function AdminCatalogScreen() {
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


            <a href={"/admin/catalog"} className={"flex items-center gap-2.5 px-3 py-2.5 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-lg transition-colors duration-state-change"} aria-current={"page"}>


              <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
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
                Genres, Categories & Listing Templates
              </h1>


            </div>


            <div className={"flex items-center gap-4"}>


              <button id={"sync-all-btn"} data-component-id={"button-with-icon"} data-component-type={"button"} data-component-variant={"with-icon"} type={"button"} className={"inline-flex items-center justify-center gap-2 h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface focus-visible:ring-offset-2 whitespace-nowrap"}>


                <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                  sync
                </span>


                <span data-design-text-token={"button-md"}>
                  Publish to Website & Portals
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




            <section className={"grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"} aria-label={"Catalog Governance Metrics"}>


              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-start gap-3.5"}>


                <div className={"w-10 h-10 rounded bg-adpinz-yellow-soft border border-adpinz-yellow-tint text-on-warning-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    category
                  </span>


                </div>


                <div className={"flex flex-col gap-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Media Genres
                  </span>


                  <span id={"kpi-genres"} className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    14
                  </span>


                </div>


              </article>


              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-start gap-3.5"}>


                <div className={"w-10 h-10 rounded bg-info-bg text-on-info-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    workspaces
                  </span>


                </div>


                <div className={"flex flex-col gap-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Service Categories
                  </span>


                  <span id={"kpi-categories"} className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    03
                  </span>


                </div>


              </article>


              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-start gap-3.5"}>


                <div className={"w-10 h-10 rounded bg-success-bg text-on-success-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    layers
                  </span>


                </div>


                <div className={"flex flex-col gap-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Mapped Services
                  </span>


                  <span id={"kpi-services"} className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    18
                  </span>


                </div>


              </article>


              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-start gap-3.5"}>


                <div className={"w-10 h-10 rounded bg-purple-bg text-on-purple-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    dynamic_form
                  </span>


                </div>


                <div className={"flex flex-col gap-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Listing Templates
                  </span>


                  <span id={"kpi-templates"} className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    14
                  </span>


                </div>


              </article>


            </section>




            <section className={"bg-adpinz-yellow-soft border border-adpinz-yellow-tint rounded-md px-5 py-3.5 flex flex-wrap items-center justify-between gap-4"}>


              <div className={"flex items-center gap-3"}>


                <span className={"material-symbols-outlined text-[20px] text-on-warning-bg"} aria-hidden={"true"}>
                  hub
                </span>


                <p className={"font-body text-body-sm text-on-surface"} data-design-text-token={"body-sm"}>
                  
              Changes published here sync directly to 
                  <a href={"/services"} className={"font-semibold underline hover:text-on-adpinz-yellow"}>
                    Website Explore Filters
                  </a>
                  , 
                  <a href={"/"} className={"font-semibold underline hover:text-on-adpinz-yellow"}>
                    Website Category Nav
                  </a>
                  , and 
                  <a href={"/provider/hoardings/new"} className={"font-semibold underline hover:text-on-adpinz-yellow"}>
                    Provider Listing Creation
                  </a>
                  .
            
                </p>


              </div>


              <div className={"flex items-center gap-2"}>


                <a href={"/provider/hoardings/new"} className={"inline-flex items-center gap-1.5 h-8 px-3 rounded bg-surface border border-border font-label text-label-sm text-on-surface hover:bg-surface-subtle whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                    open_in_new
                  </span>
                  
              Preview Provider Form
            
                </a>


                <a href={"/services"} className={"inline-flex items-center gap-1.5 h-8 px-3 rounded bg-surface border border-border font-label text-label-sm text-on-surface hover:bg-surface-subtle whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                    open_in_new
                  </span>
                  
              Preview Website Filters
            
                </a>


              </div>


            </section>




            <div className={"flex flex-col lg:flex-row gap-6 items-start"}>


              <div className={"flex flex-col gap-1 w-full lg:w-[232px] shrink-0 bg-surface border border-border rounded-xl p-2 lg:sticky lg:top-[96px]"} role={"tablist"} aria-label={"Catalog Management Views"}>


                <button type={"button"} role={"tab"} aria-selected={"true"} data-tab={"genres"} className={"catalog-tab w-full inline-flex items-center justify-start gap-2 h-10 px-3 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-md transition-colors"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    category
                  </span>


                  <span>
                    Media Genres (14)
                  </span>


                </button>


                <button type={"button"} role={"tab"} aria-selected={"false"} data-tab={"categories"} className={"catalog-tab w-full inline-flex items-center justify-start gap-2 h-10 px-3 rounded bg-surface text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    workspaces
                  </span>


                  <span>
                    Service Categories & Services
                  </span>


                </button>


                <button type={"button"} role={"tab"} aria-selected={"false"} data-tab={"templates"} className={"catalog-tab w-full inline-flex items-center justify-start gap-2 h-10 px-3 rounded bg-surface text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    dynamic_form
                  </span>


                  <span>
                    Service-Wise Listing Creation
                  </span>


                </button>


              </div>


              <div className={"flex-1 min-w-0 space-y-4 w-full"}>


              <div className={"flex items-center justify-end gap-2"}>


                <button id={"add-genre-btn"} type={"button"} className={"inline-flex items-center justify-center gap-2 h-10 px-4 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-button text-button-md whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[17px]"} aria-hidden={"true"}>
                    add
                  </span>
                  
              Add Genre
            
                </button>


                <button id={"add-service-btn"} type={"button"} className={"inline-flex items-center justify-center gap-2 h-10 px-4 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-button text-button-md whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[17px]"} aria-hidden={"true"}>
                    add_circle_outline
                  </span>
                  
              Add Service
            
                </button>


              </div>


            <section id={"panel-genres"} className={"bg-surface border border-border rounded-md shadow-sm overflow-hidden"}>


              <div className={"p-card-pad border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3"}>


                <div>


                  <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                    Marketplace Media Genres
                  </h2>


                  <p className={"font-body text-body-sm text-on-surface-muted"} data-design-text-token={"body-sm"}>
                    Controls the 14 independent genre tabs on the website and listing type options in the Provider Portal.
                  </p>


                </div>


                <div className={"relative w-full sm:w-64"}>


                  <span className={"material-symbols-outlined text-[18px] text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2"} aria-hidden={"true"}>
                    search
                  </span>


                  <input id={"genre-search"} type={"text"} placeholder={"Filter genres..."} className={"w-full h-9 pl-9 pr-3 rounded border border-border bg-surface-subtle font-body text-body-sm text-on-surface"} />


                </div>


              </div>


              <div className={"overflow-x-auto"}>


                <table className={"w-full text-left border-collapse"}>


                  <thead>


                    <tr className={"bg-surface-subtle border-b border-border"}>


                      <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase"}>
                        Genre
                      </th>


                      <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase"}>
                        Parent Category
                      </th>


                      <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase"}>
                        Listings
                      </th>


                      <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase"}>
                        Website Nav
                      </th>


                      <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase"}>
                        Provider Creation
                      </th>


                      <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase text-right"}>
                        Listing Template
                      </th>


                    </tr>


                  </thead>


                  <tbody id={"genres-tbody"} className={"divide-y divide-border-subtle font-body text-body-sm"}>




                  </tbody>


                </table>


              </div>


            </section>




            <section id={"panel-categories"} hidden className={"space-y-gutter-md"}>


              <div className={"grid grid-cols-1 lg:grid-cols-3 gap-gutter-md items-stretch"} id={"category-cards-grid"}>




              </div>


            </section>




            <section id={"panel-templates"} hidden className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start"}>




              <div className={"lg:col-span-4 bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-3"}>


                <div>


                  <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                    Select Service Schema
                  </h2>


                  <p className={"font-body text-body-sm text-on-surface-muted mt-0.5"} data-design-text-token={"body-sm"}>
                    Choose a genre or service to configure its provider listing form & website filters.
                  </p>


                </div>


                <div id={"template-selector-list"} className={"space-y-1.5 max-h-[560px] overflow-y-auto pr-1"}>




                </div>


              </div>




              <div className={"lg:col-span-8 bg-surface border border-border rounded-md shadow-sm overflow-hidden"}>


                <div className={"p-card-pad border-b border-border flex flex-wrap items-center justify-between gap-3"}>


                  <div>


                    <div className={"flex items-center gap-2"}>


                      <h2 id={"selected-template-title"} className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                        Outdoor — Hoardings & Billboards
                      </h2>


                      <span id={"selected-template-badge"} className={"px-2.5 py-0.5 rounded-full bg-adpinz-yellow-soft border border-adpinz-yellow-tint font-label text-label-sm text-on-warning-bg"}>
                        5 Fields
                      </span>


                    </div>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-0.5"} data-design-text-token={"body-sm"}>
                      Providers creating a listing under this service will fill these exact specification fields.
                    </p>


                  </div>


                  <div className={"flex items-center gap-2"}>


                    <button id={"add-field-btn"} type={"button"} className={"inline-flex items-center justify-center gap-2 h-10 px-4 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-button text-button-md"}>


                      <span className={"material-symbols-outlined text-[17px]"} aria-hidden={"true"}>
                        add
                      </span>
                      
                  Add Field
                
                    </button>


                    <button id={"save-template-btn"} type={"button"} className={"inline-flex items-center gap-1.5 h-9 px-4 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow"}>


                      <span className={"material-symbols-outlined text-[17px]"} aria-hidden={"true"}>
                        save
                      </span>
                      
                  Save Template
                
                    </button>


                  </div>


                </div>


                <div className={"overflow-x-auto"}>


                  <table className={"w-full text-left border-collapse"}>


                    <thead>


                      <tr className={"bg-surface-subtle border-b border-border"}>


                        <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase"}>
                          Field Label
                        </th>


                        <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase"}>
                          Input Type
                        </th>


                        <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase"}>
                          Sample Options
                        </th>


                        <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase"}>
                          Required
                        </th>


                        <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase"}>
                          Website Filter
                        </th>


                      </tr>


                    </thead>


                    <tbody id={"template-fields-tbody"} className={"divide-y divide-border-subtle font-body text-body-sm"}>




                    </tbody>


                  </table>


                </div>


              </div>


            </section>


              </div>


            </div>


          </main>


        </div>


      </div>




      <div id={"catalog-modal"} hidden className={"fixed inset-0 z-50 bg-sidebar-bg/60 flex items-center justify-center p-4"} role={"dialog"} aria-modal={"true"} aria-labelledby={"modal-title"}>


        <div className={"bg-surface border border-border rounded-xl shadow-xl w-full max-w-md p-6 space-y-4"}>


          <div className={"flex items-center justify-between pb-3 border-b border-border-subtle"}>


            <h3 id={"modal-title"} className={"font-headline text-headline-md text-on-surface"}>
              Add Media Genre
            </h3>


            <button id={"modal-close"} type={"button"} aria-label={"Close modal"} className={"w-8 h-8 rounded hover:bg-surface-subtle inline-flex items-center justify-center text-on-surface-muted"}>


              <span className={"material-symbols-outlined text-[20px]"}>
                close
              </span>


            </button>


          </div>


          <div id={"modal-body"} className={"space-y-3"}>




          </div>


          <div className={"pt-3 border-t border-border-subtle flex items-center justify-end gap-2"}>


            <button id={"modal-cancel"} type={"button"} className={"inline-flex items-center justify-center h-10 px-4 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-button text-button-md"}>
              Cancel
            </button>


            <button id={"modal-submit"} type={"button"} className={"inline-flex items-center justify-center h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow"}>
              Save
            </button>


          </div>


        </div>


      </div>




      <div id={"catalog-toast"} hidden className={"fixed bottom-5 right-5 z-50 bg-sidebar-bg text-surface px-4 py-3 rounded-lg shadow-lg border border-sidebar-border flex items-center gap-2.5"}>


        <span className={"material-symbols-outlined text-[18px] text-adpinz-yellow"} aria-hidden={"true"}>
          check_circle
        </span>


        <span id={"catalog-toast-msg"} className={"font-label text-label-md"}>
          Catalog synced to Website & Provider Portal.
        </span>


      </div>


    </div>
  );
}
