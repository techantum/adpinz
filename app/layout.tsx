import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { AuthSessionProvider } from "@/components/auth/SessionProvider";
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

export const metadata: Metadata = {
  title: "Adpinz — Indoor, Outdoor & Digital Advertising Marketplace",
  description:
    "Enterprise indoor, outdoor, and digital advertising marketplace and ERP.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=location.pathname;if(p==='/'||p.indexOf('/services')===0||p==='/cart'||p==='/campaigns'||p.indexOf('/provider')===0||p.indexOf('/admin')===0){document.documentElement.setAttribute('data-adpinz-hydrating','1');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full bg-canvas-bg font-body text-on-surface antialiased">
        <AuthSessionProvider>{children}</AuthSessionProvider>
      </body>
    </html>
  );
}
