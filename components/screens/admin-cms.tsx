/* eslint-disable */
export function AdminCmsScreen() {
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


            <a href={"/admin/cms"} className={"flex items-center gap-2.5 px-3 py-2.5 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-lg transition-colors duration-state-change"} aria-current={"page"}>


              <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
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
                Website CMS & SEO
              </h1>


            </div>


            <div className={"flex items-center gap-4"}>


              <button id={"publish-cms-btn"} data-component-id={"button-with-icon"} data-component-type={"button"} data-component-variant={"with-icon"} type={"button"} className={"inline-flex items-center justify-center gap-2 h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-button text-button-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface focus-visible:ring-offset-2 whitespace-nowrap"}>


                <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                  publish
                </span>


                <span data-design-text-token={"button-md"}>
                  Publish CMS Changes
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




            <section className={"grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"} aria-label={"Website CMS Metrics"}>


              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-start gap-3.5"}>


                <div className={"w-10 h-10 rounded bg-adpinz-yellow-soft border border-adpinz-yellow-tint text-on-warning-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    article
                  </span>


                </div>


                <div className={"flex flex-col gap-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Managed Pages
                  </span>


                  <span id={"kpi-pages"} className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    11
                  </span>


                </div>


              </article>


              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-start gap-3.5"}>


                <div className={"w-10 h-10 rounded bg-success-bg text-on-success-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    travel_explore
                  </span>


                </div>


                <div className={"flex flex-col gap-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    SEO Indexed
                  </span>


                  <span id={"kpi-seo"} className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    11
                  </span>


                </div>


              </article>


              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-start gap-3.5"}>


                <div className={"w-10 h-10 rounded bg-info-bg text-on-info-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    code
                  </span>


                </div>


                <div className={"flex flex-col gap-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    Active Scripts
                  </span>


                  <span id={"kpi-scripts"} className={"font-display text-display-md text-on-surface tabular-nums"} data-design-text-token={"display-md"}>
                    04
                  </span>


                </div>


              </article>


              <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"bg-surface border border-border rounded-md p-card-pad shadow-sm flex items-start gap-3.5"}>


                <div className={"w-10 h-10 rounded bg-purple-bg text-on-purple-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>
                    verified
                  </span>


                </div>


                <div className={"flex flex-col gap-1"}>


                  <span className={"font-label text-label-md text-on-surface-muted"} data-design-text-token={"label-md"}>
                    CMS Status
                  </span>


                  <span className={"font-display text-display-md text-on-surface"} data-design-text-token={"display-md"}>
                    Live
                  </span>


                </div>


              </article>


            </section>




            <div className={"flex flex-col lg:flex-row gap-6 items-start"}>


              <div className={"flex flex-col gap-1 w-full lg:w-[232px] shrink-0 bg-surface border border-border rounded-xl p-2 lg:sticky lg:top-[96px]"} role={"tablist"} aria-label={"Website CMS Sections"}>


                <button type={"button"} role={"tab"} aria-selected={"true"} data-cms-tab={"pages"} className={"cms-tab w-full inline-flex items-center justify-start gap-2 h-10 px-3 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-label-md transition-colors"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    edit_document
                  </span>


                  <span>
                    Pages & Sections
                  </span>


                </button>


                <button type={"button"} role={"tab"} aria-selected={"false"} data-cms-tab={"branding"} className={"cms-tab w-full inline-flex items-center justify-start gap-2 h-10 px-3 rounded bg-surface text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    palette
                  </span>


                  <span>
                    Branding & Identity
                  </span>


                </button>


                <button type={"button"} role={"tab"} aria-selected={"false"} data-cms-tab={"header-footer"} className={"cms-tab w-full inline-flex items-center justify-start gap-2 h-10 px-3 rounded bg-surface text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    view_agenda
                  </span>


                  <span>
                    Header & Footer
                  </span>


                </button>


                <button type={"button"} role={"tab"} aria-selected={"false"} data-cms-tab={"seo"} className={"cms-tab w-full inline-flex items-center justify-start gap-2 h-10 px-3 rounded bg-surface text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    search
                  </span>


                  <span>
                    SEO & Meta Tags
                  </span>


                </button>


                <button type={"button"} role={"tab"} aria-selected={"false"} data-cms-tab={"scripts"} className={"cms-tab w-full inline-flex items-center justify-start gap-2 h-10 px-3 rounded bg-surface text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors"}>


                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>
                    terminal
                  </span>


                  <span>
                    Footer Scripts
                  </span>


                </button>


              </div>


              <div className={"flex-1 min-w-0 space-y-4 w-full"}>


              <div className={"flex items-center justify-end gap-2"}>


                <a href={"/"} className={"inline-flex items-center justify-center gap-2 h-10 px-4 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-button text-button-md whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[17px]"} aria-hidden={"true"}>
                    open_in_new
                  </span>
                  
              Preview Home
            
                </a>


                <a href={"/services"} className={"inline-flex items-center justify-center gap-2 h-10 px-4 rounded border border-border bg-surface hover:bg-surface-subtle text-on-surface font-button text-button-md whitespace-nowrap"}>


                  <span className={"material-symbols-outlined text-[17px]"} aria-hidden={"true"}>
                    open_in_new
                  </span>
                  
              Preview Services
            
                </a>


              </div>


            <section id={"cms-panel-pages"} className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start"}>


              <div className={"lg:col-span-4 bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-3"}>


                <div className={"flex items-center justify-between"}>


                  <div>


                    <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                      All Website Pages
                    </h2>


                    <p className={"font-body text-body-sm text-on-surface-muted mt-0.5"} data-design-text-token={"body-sm"}>
                      Select any page to manage all its content sections.
                    </p>


                  </div>


                  <span id={"cms-total-sections-badge"} className={"px-2 py-0.5 rounded-full bg-adpinz-yellow-soft border border-adpinz-yellow/50 font-label text-caption text-on-adpinz-yellow tabular-nums"}>
                    28 Sections
                  </span>


                </div>


                <div id={"cms-page-list"} className={"space-y-1.5"} />


              </div>


              <div className={"lg:col-span-8 bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-4"}>


                <div className={"flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border-subtle"}>


                  <div>


                    <h2 id={"cms-page-editor-title"} className={"font-headline text-headline-md text-on-surface"}>
                      Home Page — All Sections
                    </h2>


                    <p id={"cms-page-editor-note"} className={"font-body text-body-sm text-on-surface-muted"}>
                      Dynamic media directories, categories, and genres are wired automatically from 
                      <a href={"/admin/catalog"} className={"underline text-on-surface font-medium"}>
                        Genres & Services
                      </a>
                      .
                    </p>


                  </div>


                  <span className={"px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm"}>
                    Published
                  </span>


                </div>




                <div id={"cms-section-pills"} className={"flex flex-wrap items-center gap-1.5 pb-1"} />




                <div id={"cms-section-fields"} className={"space-y-4"} />


              </div>


            </section>




            <section id={"cms-panel-header-footer"} hidden className={"grid grid-cols-1 lg:grid-cols-2 gap-gutter-md items-start"}>


              <div className={"bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-4"}>


                <div className={"pb-3 border-b border-border-subtle"}>


                  <h2 className={"font-headline text-headline-md text-on-surface"}>
                    Global Header Configuration
                  </h2>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Top nav keeps only search and action buttons; genres and categories live in the page content area.
                  </p>


                </div>


                <div className={"space-y-3"}>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"hdr-search-ph"} className={"block font-label text-label-md text-on-surface"}>
                      Search Input Placeholder
                    </label>


                    <input id={"hdr-search-ph"} type={"text"} defaultValue={"Search \"Necklace Road Hoarding\" or \"Inorbit Mall\""} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                  </div>


                  <div className={"grid grid-cols-1 sm:grid-cols-2 gap-3"}>


                    <div className={"space-y-1.5"}>


                      <label htmlFor={"hdr-btn-inventory"} className={"block font-label text-label-md text-on-surface"}>
                        Provider CTA Label
                      </label>


                      <input id={"hdr-btn-inventory"} type={"text"} defaultValue={"List Your Inventory"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                    </div>


                    <div className={"space-y-1.5"}>


                      <label htmlFor={"hdr-btn-campaigns"} className={"block font-label text-label-md text-on-surface"}>
                        Campaigns Link Label
                      </label>


                      <input id={"hdr-btn-campaigns"} type={"text"} defaultValue={"My Campaigns"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                    </div>


                    <div className={"space-y-1.5"}>


                      <label htmlFor={"hdr-btn-bag"} className={"block font-label text-label-md text-on-surface"}>
                        Cart Button Label
                      </label>


                      <input id={"hdr-btn-bag"} type={"text"} defaultValue={"Your Bag"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                    </div>


                    <div className={"space-y-1.5"}>


                      <label htmlFor={"hdr-btn-login"} className={"block font-label text-label-md text-on-surface"}>
                        Auth Button Label
                      </label>


                      <input id={"hdr-btn-login"} type={"text"} defaultValue={"Login"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                    </div>


                  </div>


                </div>


              </div>


              <div className={"bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-4"}>


                <div className={"pb-3 border-b border-border-subtle"}>


                  <h2 className={"font-headline text-headline-md text-on-surface"}>
                    Global Footer Configuration
                  </h2>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Synced across Home, Explore Services, Media Detail, Cart, and informational pages.
                  </p>


                </div>


                <div className={"space-y-3"}>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"ftr-bio"} className={"block font-label text-label-md text-on-surface"}>
                      Footer Brand Summary
                    </label>


                    <input id={"ftr-bio"} type={"text"} defaultValue={"Enterprise advertising marketplace for Indoor, Outdoor, and Digital media."} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                  </div>


                  <div className={"grid grid-cols-1 sm:grid-cols-2 gap-3"}>


                    <div className={"space-y-1.5"}>


                      <label htmlFor={"ftr-phone"} className={"block font-label text-label-md text-on-surface"}>
                        Campaign Desk Phone
                      </label>


                      <input id={"ftr-phone"} type={"text"} defaultValue={"+91 800-555-0192"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface tabular-nums"} />


                    </div>


                    <div className={"space-y-1.5"}>


                      <label htmlFor={"ftr-email"} className={"block font-label text-label-md text-on-surface"}>
                        Support Email
                      </label>


                      <input id={"ftr-email"} type={"email"} defaultValue={"hello@adpinz.com"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                    </div>


                  </div>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"ftr-copy"} className={"block font-label text-label-md text-on-surface"}>
                      Copyright Notice
                    </label>


                    <input id={"ftr-copy"} type={"text"} defaultValue={"© 2025 Adpinz. All Rights Reserved."} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                  </div>


                </div>


              </div>


            </section>




            <section id={"cms-panel-seo"} hidden className={"bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-4"}>


              <div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border-subtle"}>


                <div>


                  <h2 className={"font-headline text-headline-md text-on-surface"}>
                    Per-Page SEO & Open Graph Metadata
                  </h2>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Configure search engine titles, descriptions, canonical URLs, and indexing rules for all 11 pages.
                  </p>


                </div>


                <select id={"seo-page-select"} aria-label={"Select page for SEO"} className={"h-9 px-3 rounded border border-border bg-surface-subtle font-label text-label-md text-on-surface"} />


              </div>


              <div className={"grid grid-cols-1 md:grid-cols-2 gap-4"}>


                <div className={"space-y-1.5"}>


                  <label htmlFor={"seo-title"} className={"block font-label text-label-md text-on-surface"}>
                    Meta Title ({'<'}title{'>'})
                  </label>


                  <input id={"seo-title"} type={"text"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                </div>


                <div className={"space-y-1.5"}>


                  <label htmlFor={"seo-canonical"} className={"block font-label text-label-md text-on-surface"}>
                    Canonical URL
                  </label>


                  <input id={"seo-canonical"} type={"text"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                </div>


                <div className={"md:col-span-2 space-y-1.5"}>


                  <label htmlFor={"seo-desc"} className={"block font-label text-label-md text-on-surface"}>
                    Meta Description
                  </label>


                  <textarea id={"seo-desc"} rows={2} className={"w-full rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                </div>


                <div className={"space-y-1.5"}>


                  <label htmlFor={"seo-keywords"} className={"block font-label text-label-md text-on-surface"}>
                    Meta Keywords
                  </label>


                  <input id={"seo-keywords"} type={"text"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                </div>


                <div className={"space-y-1.5"}>


                  <label htmlFor={"seo-robots"} className={"block font-label text-label-md text-on-surface"}>
                    Robots Indexing
                  </label>


                  <select id={"seo-robots"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"}>


                    <option value={"index, follow"}>
                      index, follow
                    </option>


                    <option value={"noindex, follow"}>
                      noindex, follow
                    </option>


                  </select>


                </div>


              </div>


            </section>




            <section id={"cms-panel-scripts"} hidden className={"space-y-gutter-md"}>


              <div className={"bg-surface border border-border rounded-md shadow-sm overflow-hidden"}>


                <div className={"p-card-pad border-b border-border flex flex-wrap items-center justify-between gap-3"}>


                  <div>


                    <h2 className={"font-headline text-headline-md text-on-surface"}>
                      Analytics & Footer Script Integrations
                    </h2>


                    <p className={"font-body text-body-sm text-on-surface-muted"}>
                      Manage tracking pixels, tag managers, and custom footer scripts injected across all public pages.
                    </p>


                  </div>


                </div>


                <div className={"overflow-x-auto"}>


                  <table className={"w-full text-left border-collapse"}>


                    <thead>


                      <tr className={"bg-surface-subtle border-b border-border"}>


                        <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase"}>
                          Integration
                        </th>


                        <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase"}>
                          Placement
                        </th>


                        <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase"}>
                          Tracking / Container ID
                        </th>


                        <th className={"py-3 px-4 font-label text-label-sm text-on-surface-muted uppercase"}>
                          Status
                        </th>


                      </tr>


                    </thead>


                    <tbody id={"scripts-tbody"} className={"divide-y divide-border-subtle font-body text-body-sm"} />


                  </table>


                </div>


              </div>


              <div className={"bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-3"}>


                <label htmlFor={"custom-footer-script"} className={"block font-headline text-headline-md text-on-surface"}>
                  Custom Footer {'<'}script{'>'} Snippet
                </label>


                <p className={"font-body text-body-sm text-on-surface-muted"}>
                  Injected before {'<'}/body{'>'} on all public marketplace pages.
                </p>


                <textarea id={"custom-footer-script"} rows={4} className={"w-full rounded border-border bg-surface-subtle font-mono text-body-sm text-on-surface"} defaultValue={"<script>\n  window.adpinzAnalytics = { env: 'production', currency: 'INR' };\n</script>"} />


              </div>


            </section>




            <section id={"cms-panel-branding"} hidden className={"grid grid-cols-1 lg:grid-cols-2 gap-gutter-md items-start"}>




              <div className={"bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-4"}>


                <div className={"pb-3 border-b border-border-subtle flex items-center justify-between gap-3"}>


                  <div>


                    <h2 className={"font-headline text-headline-md text-on-surface"}>
                      Logos & Brand Marks
                    </h2>


                    <p className={"font-body text-body-sm text-on-surface-muted"}>
                      Manage wordmark, light/dark header logos, and browser favicon.
                    </p>


                  </div>


                  <span className={"px-2.5 py-1 rounded bg-sidebar-bg text-adpinz-yellow font-display text-title-md"}>
                    adpinz®
                  </span>


                </div>


                <div className={"grid grid-cols-1 sm:grid-cols-2 gap-3"}>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-wordmark"} className={"block font-label text-label-md text-on-surface"}>
                      Brand Wordmark
                    </label>


                    <input id={"brand-wordmark"} type={"text"} defaultValue={"adpinz®"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                  </div>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-tagline"} className={"block font-label text-label-md text-on-surface"}>
                      Brand Tagline
                    </label>


                    <input id={"brand-tagline"} type={"text"} defaultValue={"Indoor · Outdoor · Digital"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                  </div>


                  <div className={"sm:col-span-2 space-y-1.5"}>


                    <label className={"block font-label text-label-md text-on-surface"}>
                      Header Logo Asset (Light Background)
                    </label>


                    <div className={"flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border border-dashed border-border bg-surface-subtle"}>


                      <div className={"flex items-center gap-3 min-w-0"}>


                        <div className={"w-12 h-12 rounded-md border border-border bg-surface flex items-center justify-center overflow-hidden shrink-0"}>


                          <img id={"brand-logo-light-preview"} src={"/images/welcome_skyline_billboard.jpg"} alt={"Header logo preview"} className={"w-full h-full object-cover hidden"} data-stitch-original-src={"9d71f5beb985226b===../../images/welcome_skyline_billboard.jpg"} />


                          <span id={"brand-logo-light-placeholder"} className={"material-symbols-outlined text-[22px] text-on-surface-muted"} aria-hidden={"true"}>
                            image
                          </span>


                        </div>


                        <div className={"min-w-0"}>


                          <p id={"brand-logo-light-name"} className={"font-label text-label-md text-on-surface truncate"}>
                            Default Adpinz Wordmark
                          </p>


                          <p className={"font-caption text-caption text-on-surface-muted"}>
                            Upload PNG, SVG, or WebP (max 2 MB)
                          </p>


                        </div>


                      </div>


                      <div className={"flex items-center gap-2 shrink-0"}>


                        <label className={"inline-flex items-center gap-1.5 h-9 px-3 rounded border border-border bg-surface hover:bg-adpinz-yellow-soft hover:border-adpinz-yellow font-label text-label-sm text-on-surface cursor-pointer transition-colors"}>


                          <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                            upload
                          </span>


                          <span>
                            Upload Image
                          </span>


                          <input id={"brand-logo-light-file"} data-brand-upload={"light"} type={"file"} accept={"image/*"} className={"sr-only"} />


                        </label>


                        <button type={"button"} data-brand-clear={"light"} className={"h-9 px-2.5 rounded border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-on-surface-muted hover:text-danger transition-colors"}>
                          Remove
                        </button>


                      </div>


                    </div>


                    <input id={"brand-logo-light"} type={"hidden"} value={""} />


                  </div>


                  <div className={"sm:col-span-2 space-y-1.5"}>


                    <label className={"block font-label text-label-md text-on-surface"}>
                      Footer Logo Asset (Dark Background)
                    </label>


                    <div className={"flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border border-dashed border-border bg-surface-subtle"}>


                      <div className={"flex items-center gap-3 min-w-0"}>


                        <div className={"w-12 h-12 rounded-md border border-sidebar-border bg-sidebar-bg flex items-center justify-center overflow-hidden shrink-0"}>


                          <img id={"brand-logo-dark-preview"} src={"/images/welcome_skyline_billboard.jpg"} alt={"Footer logo preview"} className={"w-full h-full object-cover hidden"} data-stitch-original-src={"9d71f5beb985226b===../../images/welcome_skyline_billboard.jpg"} />


                          <span id={"brand-logo-dark-placeholder"} className={"material-symbols-outlined text-[22px] text-adpinz-yellow"} aria-hidden={"true"}>
                            image
                          </span>


                        </div>


                        <div className={"min-w-0"}>


                          <p id={"brand-logo-dark-name"} className={"font-label text-label-md text-on-surface truncate"}>
                            Default Dark-Bg Wordmark
                          </p>


                          <p className={"font-caption text-caption text-on-surface-muted"}>
                            Upload light/yellow PNG or SVG
                          </p>


                        </div>


                      </div>


                      <div className={"flex items-center gap-2 shrink-0"}>


                        <label className={"inline-flex items-center gap-1.5 h-9 px-3 rounded border border-border bg-surface hover:bg-adpinz-yellow-soft hover:border-adpinz-yellow font-label text-label-sm text-on-surface cursor-pointer transition-colors"}>


                          <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                            upload
                          </span>


                          <span>
                            Upload Image
                          </span>


                          <input id={"brand-logo-dark-file"} data-brand-upload={"dark"} type={"file"} accept={"image/*"} className={"sr-only"} />


                        </label>


                        <button type={"button"} data-brand-clear={"dark"} className={"h-9 px-2.5 rounded border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-on-surface-muted hover:text-danger transition-colors"}>
                          Remove
                        </button>


                      </div>


                    </div>


                    <input id={"brand-logo-dark"} type={"hidden"} value={""} />


                  </div>


                  <div className={"sm:col-span-2 space-y-1.5"}>


                    <label className={"block font-label text-label-md text-on-surface"}>
                      Favicon / App Icon
                    </label>


                    <div className={"flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border border-dashed border-border bg-surface-subtle"}>


                      <div className={"flex items-center gap-3 min-w-0"}>


                        <div className={"w-12 h-12 rounded-md border border-border bg-surface flex items-center justify-center overflow-hidden shrink-0"}>


                          <img id={"brand-favicon-preview"} src={"/images/welcome_skyline_billboard.jpg"} alt={"Favicon preview"} className={"w-full h-full object-cover hidden"} data-stitch-original-src={"9d71f5beb985226b===../../images/welcome_skyline_billboard.jpg"} />


                          <span id={"brand-favicon-placeholder"} className={"material-symbols-outlined text-[22px] text-on-surface-muted"} aria-hidden={"true"}>
                            apps
                          </span>


                        </div>


                        <div className={"min-w-0"}>


                          <p id={"brand-favicon-name"} className={"font-label text-label-md text-on-surface truncate"}>
                            Default 32×32 App Icon
                          </p>


                          <p className={"font-caption text-caption text-on-surface-muted"}>
                            Upload square PNG or ICO (64×64 px)
                          </p>


                        </div>


                      </div>


                      <div className={"flex items-center gap-2 shrink-0"}>


                        <label className={"inline-flex items-center gap-1.5 h-9 px-3 rounded border border-border bg-surface hover:bg-adpinz-yellow-soft hover:border-adpinz-yellow font-label text-label-sm text-on-surface cursor-pointer transition-colors"}>


                          <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>
                            upload
                          </span>


                          <span>
                            Upload Image
                          </span>


                          <input id={"brand-favicon-file"} data-brand-upload={"favicon"} type={"file"} accept={"image/*"} className={"sr-only"} />


                        </label>


                        <button type={"button"} data-brand-clear={"favicon"} className={"h-9 px-2.5 rounded border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-on-surface-muted hover:text-danger transition-colors"}>
                          Remove
                        </button>


                      </div>


                    </div>


                    <input id={"brand-favicon"} type={"hidden"} value={""} />


                  </div>


                </div>


              </div>




              <div className={"bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-4"}>


                <div className={"pb-3 border-b border-border-subtle"}>


                  <h2 className={"font-headline text-headline-md text-on-surface"}>
                    Colors & Typography
                  </h2>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Global brand palette and Google Font pairings synced across public pages.
                  </p>


                </div>


                <div className={"grid grid-cols-1 sm:grid-cols-2 gap-3"}>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-color-primary"} className={"block font-label text-label-md text-on-surface"}>
                      Primary Brand Accent
                    </label>


                    <div className={"flex items-center gap-2"}>


                      <input id={"brand-color-primary-picker"} type={"color"} defaultValue={"#FFC400"} aria-label={"Pick primary brand color"} className={"w-10 h-10 p-1 rounded border border-border bg-surface cursor-pointer shrink-0"} />


                      <input id={"brand-color-primary"} type={"text"} defaultValue={"#FFC400"} className={"w-full h-10 rounded border-border bg-surface font-mono text-body-sm text-on-surface"} />


                    </div>


                  </div>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-color-hover"} className={"block font-label text-label-md text-on-surface"}>
                      Primary Hover Color
                    </label>


                    <div className={"flex items-center gap-2"}>


                      <input id={"brand-color-hover-picker"} type={"color"} defaultValue={"#F2B900"} aria-label={"Pick hover color"} className={"w-10 h-10 p-1 rounded border border-border bg-surface cursor-pointer shrink-0"} />


                      <input id={"brand-color-hover"} type={"text"} defaultValue={"#F2B900"} className={"w-full h-10 rounded border-border bg-surface font-mono text-body-sm text-on-surface"} />


                    </div>


                  </div>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-color-dark"} className={"block font-label text-label-md text-on-surface"}>
                      Dark Charcoal Surface
                    </label>


                    <div className={"flex items-center gap-2"}>


                      <input id={"brand-color-dark-picker"} type={"color"} defaultValue={"#111317"} aria-label={"Pick dark surface color"} className={"w-10 h-10 p-1 rounded border border-border bg-surface cursor-pointer shrink-0"} />


                      <input id={"brand-color-dark"} type={"text"} defaultValue={"#111317"} className={"w-full h-10 rounded border-border bg-surface font-mono text-body-sm text-on-surface"} />


                    </div>


                  </div>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-color-canvas"} className={"block font-label text-label-md text-on-surface"}>
                      Page Canvas Background
                    </label>


                    <div className={"flex items-center gap-2"}>


                      <input id={"brand-color-canvas-picker"} type={"color"} defaultValue={"#F7F8FA"} aria-label={"Pick canvas background"} className={"w-10 h-10 p-1 rounded border border-border bg-surface cursor-pointer shrink-0"} />


                      <input id={"brand-color-canvas"} type={"text"} defaultValue={"#F7F8FA"} className={"w-full h-10 rounded border-border bg-surface font-mono text-body-sm text-on-surface"} />


                    </div>


                  </div>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-font-headline"} className={"block font-label text-label-md text-on-surface"}>
                      Display & Headline Font
                    </label>


                    <select id={"brand-font-headline"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"}>


                      <option value={"Plus Jakarta Sans"}>
                        Plus Jakarta Sans
                      </option>


                      <option value={"Outfit"}>
                        Outfit
                      </option>


                      <option value={"Space Grotesk"}>
                        Space Grotesk
                      </option>


                      <option value={"Manrope"}>
                        Manrope
                      </option>


                    </select>


                  </div>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-font-body"} className={"block font-label text-label-md text-on-surface"}>
                      Body & UI Font
                    </label>


                    <select id={"brand-font-body"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"}>


                      <option value={"Inter"}>
                        Inter
                      </option>


                      <option value={"DM Sans"}>
                        DM Sans
                      </option>


                      <option value={"IBM Plex Sans"}>
                        IBM Plex Sans
                      </option>


                    </select>


                  </div>


                </div>


              </div>




              <div className={"bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-4"}>


                <div className={"pb-3 border-b border-border-subtle"}>


                  <h2 className={"font-headline text-headline-md text-on-surface"}>
                    Registered Address & Contact Details
                  </h2>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Displayed in website footer, Contact page, and GST invoice headers.
                  </p>


                </div>


                <div className={"grid grid-cols-1 sm:grid-cols-2 gap-3"}>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-company-name"} className={"block font-label text-label-md text-on-surface"}>
                      Legal Company Name
                    </label>


                    <input id={"brand-company-name"} type={"text"} defaultValue={"Adpinz Technologies Pvt. Ltd."} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                  </div>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-gstin"} className={"block font-label text-label-md text-on-surface"}>
                      Company GSTIN
                    </label>


                    <input id={"brand-gstin"} type={"text"} defaultValue={"36AABCA9042K1Z5"} className={"w-full h-10 rounded border-border bg-surface font-mono text-body-sm text-on-surface"} />


                  </div>


                  <div className={"sm:col-span-2 space-y-1.5"}>


                    <label htmlFor={"brand-address"} className={"block font-label text-label-md text-on-surface"}>
                      Registered Office Address
                    </label>


                    <textarea id={"brand-address"} rows={2} className={"w-full rounded border-border bg-surface font-body text-body-sm text-on-surface"} defaultValue={"Level 8, Trendz Orbit, Hitech City Main Road, Hyderabad, Telangana 500081"} />


                  </div>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-phone"} className={"block font-label text-label-md text-on-surface"}>
                      Campaign Desk Phone
                    </label>


                    <input id={"brand-phone"} type={"text"} defaultValue={"+91 800-555-0192"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface tabular-nums"} />


                  </div>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-email"} className={"block font-label text-label-md text-on-surface"}>
                      Primary Support Email
                    </label>


                    <input id={"brand-email"} type={"email"} defaultValue={"hello@adpinz.com"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                  </div>


                  <div className={"sm:col-span-2 space-y-1.5"}>


                    <label htmlFor={"brand-sales-email"} className={"block font-label text-label-md text-on-surface"}>
                      Enterprise & Agency Desk Email
                    </label>


                    <input id={"brand-sales-email"} type={"email"} defaultValue={"enterprise@adpinz.com"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                  </div>


                </div>


              </div>




              <div className={"bg-surface border border-border rounded-md p-card-pad shadow-sm space-y-4"}>


                <div className={"pb-3 border-b border-border-subtle"}>


                  <h2 className={"font-headline text-headline-md text-on-surface"}>
                    Social Media & Official Channels
                  </h2>


                  <p className={"font-body text-body-sm text-on-surface-muted"}>
                    Links rendered in website footer, Contact page, and Open Graph schema.
                  </p>


                </div>


                <div className={"space-y-3"}>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-social-linkedin"} className={"block font-label text-label-md text-on-surface"}>
                      LinkedIn URL
                    </label>


                    <input id={"brand-social-linkedin"} type={"url"} defaultValue={"https://linkedin.com/company/adpinz"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                  </div>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-social-instagram"} className={"block font-label text-label-md text-on-surface"}>
                      Instagram URL
                    </label>


                    <input id={"brand-social-instagram"} type={"url"} defaultValue={"https://instagram.com/adpinz.india"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                  </div>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-social-x"} className={"block font-label text-label-md text-on-surface"}>
                      X (Twitter) URL
                    </label>


                    <input id={"brand-social-x"} type={"url"} defaultValue={"https://x.com/adpinz"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                  </div>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-social-youtube"} className={"block font-label text-label-md text-on-surface"}>
                      YouTube Channel URL
                    </label>


                    <input id={"brand-social-youtube"} type={"url"} defaultValue={"https://youtube.com/@adpinz"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                  </div>


                  <div className={"space-y-1.5"}>


                    <label htmlFor={"brand-social-whatsapp"} className={"block font-label text-label-md text-on-surface"}>
                      WhatsApp Business Link
                    </label>


                    <input id={"brand-social-whatsapp"} type={"url"} defaultValue={"https://wa.me/918005550192"} className={"w-full h-10 rounded border-border bg-surface font-body text-body-sm text-on-surface"} />


                  </div>


                </div>


              </div>


            </section>


              </div>


            </div>


          </main>


        </div>


      </div>




      <div id={"cms-toast"} hidden className={"fixed bottom-5 right-5 z-50 bg-sidebar-bg text-surface px-4 py-3 rounded-lg shadow-lg border border-sidebar-border flex items-center gap-2.5"}>


        <span className={"material-symbols-outlined text-[18px] text-adpinz-yellow"} aria-hidden={"true"}>
          check_circle
        </span>


        <span id={"cms-toast-msg"} className={"font-label text-label-md"}>
          Website CMS changes published.
        </span>


      </div>


    </div>
  );
}
