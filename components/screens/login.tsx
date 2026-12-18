/* eslint-disable */
export function LoginScreen() {
  return (
    <div className="relative bg-sidebar-bg text-on-surface font-body antialiased min-h-screen flex flex-col">




      <div className={"fixed inset-0 -z-10 overflow-hidden"} aria-hidden={"true"}>


        <img src={"/images/service_led_dooh.jpg"} alt={""} className={"w-full h-full object-cover scale-105"} data-stitch-original-src={"6f62baf74fdd3734===../../images/service_led_dooh.jpg"} />


        <div className={"absolute inset-0 bg-sidebar-bg/65"} />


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




      <main className={"flex-1 flex items-center justify-center px-4 py-12"}>


        <div className={"w-full max-w-[460px] bg-surface/85 backdrop-blur-md border border-surface/50 rounded-xl shadow-xl p-6 sm:p-8 space-y-6"}>


          <div className={"space-y-1.5 text-center"}>


            <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-adpinz-yellow-soft border border-adpinz-yellow/50 font-label text-caption text-on-adpinz-yellow"}>


              <span className={"material-symbols-outlined text-[14px]"}>
                mark_email_read
              </span>
              
          Passwordless Sign In
        
            </span>


            <h1 className={"font-display text-headline-lg text-on-surface"} data-design-text-token={"headline-lg"}>
              Welcome to Adpinz
            </h1>


            <p className={"font-body text-body-md text-on-surface"}>
              Sign in with an Email OTP or your Google account—no password needed.
            </p>


          </div>


          <form id={"login-form"} className={"space-y-4"}>


            <div>


              <label htmlFor={"login-email"} className={"block font-label text-label-md text-on-surface mb-1.5"}>
                Work Email
              </label>


              <div className={"relative"}>


                <span className={"material-symbols-outlined text-[18px] text-on-surface-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"}>
                  mail
                </span>


                <input id={"login-email"} type={"email"} required defaultValue={"marketing@finedge.in"} placeholder={"you@company.com"} className={"w-full h-11 pl-10 pr-3.5 rounded-lg border border-border bg-surface/90 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"} />


              </div>


            </div>




            <div id={"email-otp-section"} hidden className={"p-4 rounded-xl bg-adpinz-yellow-soft/80 border border-adpinz-yellow/60 space-y-3"}>


              <div className={"flex items-center justify-between gap-2"}>


                <label htmlFor={"login-otp"} className={"font-label text-label-md text-on-surface"}>
                  Enter 6-Digit Email OTP
                </label>


                <button type={"button"} id={"resend-otp-btn"} className={"font-label text-caption text-info hover:underline"}>
                  Resend OTP
                </button>


              </div>


              <input id={"login-otp"} type={"text"} inputMode={"numeric"} maxLength={6} defaultValue={"482910"} placeholder={"Enter 6-digit code"} className={"w-full h-11 px-3.5 rounded-lg border border-border bg-surface font-body text-body-md text-on-surface tracking-widest tabular-nums text-center focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"} />


              <p className={"font-caption text-caption text-on-surface text-center"}>
                We sent a one-time code to 
                <span id={"otp-email-preview"} className={"font-semibold text-on-surface"}>
                  marketing@finedge.in
                </span>
              </p>


            </div>


            <button type={"button"} id={"send-otp-btn"} className={"w-full h-11 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow shadow-sm transition-colors flex items-center justify-center gap-2"}>


              <span>
                Send Email OTP
              </span>


              <span className={"material-symbols-outlined text-[18px]"}>
                send
              </span>


            </button>


            <button type={"submit"} id={"verify-otp-btn"} hidden className={"w-full h-11 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow shadow-sm transition-colors flex items-center justify-center gap-2"}>


              <span>
                Verify OTP & Continue
              </span>


              <span className={"material-symbols-outlined text-[18px]"}>
                arrow_forward
              </span>


            </button>


            <div className={"relative flex items-center py-1"}>


              <div className={"flex-grow border-t border-border"} />


              <span className={"px-3 font-caption text-caption text-on-surface uppercase"}>
                or
              </span>


              <div className={"flex-grow border-t border-border"} />


            </div>


            <button type={"button"} id={"google-login-btn"} className={"w-full h-11 rounded-lg border border-border bg-surface/95 hover:bg-surface font-button text-label-md text-on-surface transition-colors flex items-center justify-center gap-2.5 shadow-sm"}>


              <span className={"material-symbols-outlined text-[18px] text-info"}>
                g_mobiledata
              </span>


              <span>
                Continue with Google
              </span>


            </button>


          </form>


          <div id={"login-feedback"} hidden className={"p-4 rounded-lg bg-success-bg text-on-success-bg text-center space-y-2.5"}>


            <p id={"login-feedback-msg"} className={"font-label text-label-sm"}>
              Signed in! Next, choose your profile type to assign your role.
            </p>


            <a id={"login-continue-link"} href={"/select-role"} className={"inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"}>


              <span>
                Select Profile Type
              </span>


              <span className={"material-symbols-outlined text-[16px]"}>
                arrow_forward
              </span>


            </a>


          </div>


          <div className={"pt-4 border-t border-border text-center"}>


            <p className={"font-body text-caption text-on-surface text-balance"}>
              
          Mobile number is only requested when you proceed to checkout—never required to sign in.
        
            </p>


          </div>


        </div>


      </main>


    </div>
  );
}
