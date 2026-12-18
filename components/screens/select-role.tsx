/* eslint-disable */
export function SelectRoleScreen() {
  return (
    <div className="relative bg-sidebar-bg text-on-surface font-body antialiased min-h-screen flex flex-col">




      <div className={"fixed inset-0 -z-10 overflow-hidden"} aria-hidden={"true"}>


        <img src={"/images/service_airport_ads.jpg"} alt={""} className={"w-full h-full object-cover scale-105"} data-stitch-original-src={"5363e6dbdf1441e3===../../images/service_airport_ads.jpg"} />


        <div className={"absolute inset-0 bg-sidebar-bg/75"} />


      </div>




      <header className={"bg-sidebar-bg/55 backdrop-blur-md border-b border-sidebar-border/50"}>


        <div className={"max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between"}>


          <a href={"/"} className={"flex items-center gap-2 shrink-0"}>


            <span className={"w-8 h-8 rounded bg-adpinz-yellow flex items-center justify-center text-on-adpinz-yellow"}>


              <span className={"material-symbols-outlined text-[20px]"}>
                campaign
              </span>


            </span>


            <span className={"font-display text-headline-md text-surface tracking-tight"}>
              adpinz
              <sup className={"text-caption text-adpinz-yellow ml-0.5 font-bold"}>
                ®
              </sup>
            </span>


          </a>


          <a href={"/"} className={"inline-flex items-center gap-1.5 h-9 px-3.5 rounded border border-sidebar-border bg-sidebar-surface/70 hover:bg-sidebar-surface font-label text-label-md text-surface transition-colors"}>


            <span className={"material-symbols-outlined text-[18px] text-adpinz-yellow"}>
              arrow_back
            </span>
            
        Back to Website
      
          </a>


        </div>


      </header>




      <main className={"flex-1 flex items-center justify-center px-4 py-10"}>


        <div className={"w-full max-w-[880px] bg-surface/95 backdrop-blur-md border border-surface/50 rounded-xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"}>




          <div className={"md:col-span-5 relative overflow-hidden text-surface p-8 flex flex-col justify-between min-h-[280px]"}>


            <img src={"/images/service_unipole_highway.jpg"} alt={"Outdoor advertising unipole along city highway"} className={"absolute inset-0 w-full h-full object-cover"} data-stitch-original-src={"6457d66b56ac4284===../../images/service_unipole_highway.jpg"} />


            <div className={"absolute inset-0 bg-gradient-to-br from-sidebar-bg/90 via-sidebar-bg/80 to-sidebar-bg/60"} aria-hidden={"true"} />


            <div className={"relative z-10 space-y-3"}>


              <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface/90 font-label text-caption text-on-surface"}>


                <span className={"w-2 h-2 rounded-full bg-success"} />
                
            Signed In
          
              </span>


              <h1 className={"font-display text-display-md text-surface text-balance"} data-design-text-token={"display-md"}>
                
            Empowering All To Advertise
          
              </h1>


              <p className={"font-body text-body-sm text-sidebar-text text-balance"}>
                
            Select your profile type so we can assign your role and open the right workspace for you.
          
              </p>


            </div>


            <div className={"relative z-10 flex items-center gap-2.5 pt-8"}>


              <span className={"w-9 h-9 rounded-lg bg-adpinz-yellow text-on-adpinz-yellow flex items-center justify-center shrink-0"}>


                <span className={"material-symbols-outlined text-[20px]"}>
                  campaign
                </span>


              </span>


              <div>


                <p className={"font-display text-title-md text-surface"}>
                  Adpinz Marketplace
                </p>


                <p className={"font-caption text-caption text-adpinz-yellow"}>
                  Indoor · Outdoor · Digital
                </p>


              </div>


            </div>


          </div>




          <div className={"md:col-span-7 p-7 sm:p-8 space-y-5 bg-surface"}>


            <div className={"text-center space-y-1.5"}>


              <div className={"w-11 h-11 rounded-xl bg-adpinz-yellow-soft border border-adpinz-yellow/50 mx-auto flex items-center justify-center text-on-adpinz-yellow"}>


                <span className={"material-symbols-outlined text-[24px]"}>
                  badge
                </span>


              </div>


              <h2 className={"font-headline text-headline-md text-on-surface"} data-design-text-token={"headline-md"}>
                
            Unlock the Maximum Benefit of Adpinz
          
              </h2>


              <p className={"font-body text-body-sm text-on-surface-muted"}>
                
            Choose your workspace role to continue
          
              </p>


            </div>




            <div className={"space-y-2.5"} role={"radiogroup"} aria-label={"Select User Type"}>


              <button type={"button"} data-role={"brand"} className={"role-card w-full text-left p-3.5 rounded-xl border-2 border-adpinz-yellow bg-adpinz-yellow-soft/60 flex items-center gap-3.5 transition-colors"}>


                <span className={"w-10 h-10 rounded-lg bg-success-bg text-on-success-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"}>
                    storefront
                  </span>


                </span>


                <div className={"flex-1"}>


                  <p className={"font-title text-title-md text-on-surface"}>
                    I am from a Brand / Advertiser
                  </p>


                  <p className={"font-body text-caption text-on-surface-muted mt-0.5"}>
                    Explore media rates, book campaigns & track live execution
                  </p>


                </div>


                <span className={"material-symbols-outlined text-[20px] text-on-adpinz-yellow role-check"}>
                  check_circle
                </span>


              </button>


              <button type={"button"} data-role={"provider"} className={"role-card w-full text-left p-3.5 rounded-xl border border-border bg-surface hover:bg-surface-subtle flex items-center gap-3.5 transition-colors"}>


                <span className={"w-10 h-10 rounded-lg bg-warning-bg text-on-warning-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"}>
                    add_business
                  </span>


                </span>


                <div className={"flex-1"}>


                  <p className={"font-title text-title-md text-on-surface"}>
                    I am a Service Provider / Media Owner
                  </p>


                  <p className={"font-body text-caption text-on-surface-muted mt-0.5"}>
                    List hoardings, mall & digital screens and manage bookings
                  </p>


                </div>


                <span className={"material-symbols-outlined text-[20px] text-on-surface-muted role-check"}>
                  radio_button_unchecked
                </span>


              </button>


              <button type={"button"} data-role={"agency"} className={"role-card w-full text-left p-3.5 rounded-xl border border-border bg-surface hover:bg-surface-subtle flex items-center gap-3.5 transition-colors"}>


                <span className={"w-10 h-10 rounded-lg bg-info-bg text-on-info-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"}>
                    handshake
                  </span>


                </span>


                <div className={"flex-1"}>


                  <p className={"font-title text-title-md text-on-surface"}>
                    I am an Agency Partner
                  </p>


                  <p className={"font-body text-caption text-on-surface-muted mt-0.5"}>
                    Plan multi-client campaigns, quotations & partner access
                  </p>


                </div>


                <span className={"material-symbols-outlined text-[20px] text-on-surface-muted role-check"}>
                  radio_button_unchecked
                </span>


              </button>


              <button type={"button"} data-role={"superadmin"} className={"role-card w-full text-left p-3.5 rounded-xl border border-border bg-surface hover:bg-surface-subtle flex items-center gap-3.5 transition-colors"}>


                <span className={"w-10 h-10 rounded-lg bg-purple-bg text-on-purple-bg flex items-center justify-center shrink-0"}>


                  <span className={"material-symbols-outlined text-[20px]"}>
                    admin_panel_settings
                  </span>


                </span>


                <div className={"flex-1"}>


                  <p className={"font-title text-title-md text-on-surface"}>
                    Super Admin Console
                  </p>


                  <p className={"font-body text-caption text-on-surface-muted mt-0.5"}>
                    Approve providers & inventory, oversee bookings, escrow & commissions
                  </p>


                </div>


                <span className={"material-symbols-outlined text-[20px] text-on-surface-muted role-check"}>
                  radio_button_unchecked
                </span>


              </button>


            </div>




            <div className={"pt-2 space-y-3"}>


              <div className={"px-3.5 py-2.5 rounded-lg bg-surface-subtle border border-border flex items-center justify-between"}>


                <span className={"font-label text-label-sm text-on-surface-muted"}>
                  Assigned Role
                </span>


                <span id={"assigned-role-badge"} className={"px-2.5 py-0.5 rounded-full bg-adpinz-yellow-soft border border-adpinz-yellow/50 font-label text-caption text-on-adpinz-yellow"}>
                  Brand / Advertiser
                </span>


              </div>


              <a id={"continue-dashboard-link"} href={"/campaigns"} className={"w-full h-11 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow shadow-sm transition-colors flex items-center justify-center gap-2"}>


                <span>
                  Continue to Advertiser Dashboard
                </span>


                <span className={"material-symbols-outlined text-[18px]"}>
                  arrow_forward
                </span>


              </a>


            </div>


          </div>


        </div>


      </main>


    </div>
  );
}
