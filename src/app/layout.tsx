import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import {
  SiteHeader,
  SiteHeaderFallback,
} from "@/components/layout/SiteHeader";
import { siteConfig } from "@/config/site";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteDescription =
  "Buyer-side India sourcing and procurement representation desk in Nagpur, Maharashtra. Supporting Indian (INR) and international buyers with non-conflated supplier verification, direct-to-manufacturer payments, and zero hidden supplier commissions.";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.brandName} | Buyer-Side India Sourcing & Procurement`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} | Buyer-Side India Sourcing & Procurement`,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-clip bg-warm-white font-sans text-navy">
        <Suspense fallback={<SiteHeaderFallback />}>
          <SiteHeader />
        </Suspense>
        <main id="main-content" className="min-h-screen flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
