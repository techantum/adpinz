import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { AuthSessionProvider } from "@/components/auth/SessionProvider";
import { PortalLinks } from "@/components/stitch/PortalLinks";
import { getPublicCms } from "@/lib/cms";
import { brandingCssBlock, googleFontsUrlForBranding } from "@/lib/brand-theme";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export async function generateMetadata(): Promise<Metadata> {
  const defaultTitle = "Adpinz — Indoor, Outdoor & Digital Advertising Marketplace";
  const defaultDescription = "Enterprise indoor, outdoor, and digital advertising marketplace and ERP.";
  try {
    const cms = await getPublicCms(["global"]);
    const wordmark = cms.branding.config.wordmark || "Adpinz";
    const tagline = cms.branding.config.tagline || "Indoor, Outdoor & Digital Advertising Marketplace";
    const ogImage = cms.branding.ogImagePath || cms.branding.config.ogImagePath || "";
    const title = `${wordmark} — ${tagline}`;
    return {
      title,
      description: defaultDescription,
      openGraph: ogImage
        ? {
            title,
            description: defaultDescription,
            images: [ogImage],
          }
        : undefined,
      twitter: ogImage
        ? {
            card: "summary_large_image",
            title,
            description: defaultDescription,
            images: [ogImage],
          }
        : undefined,
    };
  } catch {
    return {
      title: defaultTitle,
      description: defaultDescription,
    };
  }
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  let brandCss = "";
  let faviconPath = "";
  let extraFontsUrl: string | null = null;

  try {
    const cms = await getPublicCms(["global"]);
    brandCss = brandingCssBlock(cms.branding);
    faviconPath = cms.branding.faviconPath || "";
    extraFontsUrl = googleFontsUrlForBranding(cms.branding);
  } catch {
    // Keep default CSS token fallbacks if DB is unreachable during static build.
  }

  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
        {extraFontsUrl ? <link href={extraFontsUrl} rel="stylesheet" /> : null}
        {faviconPath ? <link rel="icon" href={faviconPath} /> : null}
        {brandCss ? <style id="adpinz-brand-theme" dangerouslySetInnerHTML={{ __html: brandCss }} /> : null}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=location.pathname;var h=location.hostname;var auth=p==='/login'||p.indexOf('/login/')===0||p.indexOf('/onboarding')===0||p==='/select-role'||p==='/select-workspace'||p.indexOf('/invite')===0||p==='/access-denied'||p==='/profile'||p.indexOf('/account')===0||p==='/contact';var live=!auth&&(p==='/'||p.indexOf('/services')===0||p==='/cart'||p==='/campaigns'||p==='/dashboard'||p.indexOf('/provider')===0||p.indexOf('/admin')===0||h.indexOf('provider.')===0||h.indexOf('admin.')===0||h.indexOf('app.')===0);if(live){document.documentElement.setAttribute('data-adpinz-hydrating','1');window.setTimeout(function(){document.documentElement.removeAttribute('data-adpinz-hydrating');},3000);}var A='data-cursor-ref';function strip(n){if(!n)return;if(n.nodeType===1){if(n.hasAttribute(A))n.removeAttribute(A);var f=n.querySelectorAll('['+A+']');for(var i=0;i<f.length;i++)f[i].removeAttribute(A);}else if(n.querySelectorAll){var g=n.querySelectorAll('['+A+']');for(var j=0;j<g.length;j++)g[j].removeAttribute(A);}}strip(document.documentElement);var obs=new MutationObserver(function(rs){for(var i=0;i<rs.length;i++){var r=rs[i];if(r.type==='attributes'&&r.target&&r.target.hasAttribute&&r.target.hasAttribute(A))r.target.removeAttribute(A);if(r.addedNodes){for(var k=0;k<r.addedNodes.length;k++)strip(r.addedNodes[k]);}}});obs.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:[A]});var stop=function(){try{obs.disconnect();}catch(e){}};window.addEventListener('adpinz:hydrated',stop);window.setTimeout(stop,3000);}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full bg-canvas-bg font-body text-on-surface antialiased">
        <AuthSessionProvider>
          {children}
          <PortalLinks />
        </AuthSessionProvider>
      </body>
    </html>
  );
}
