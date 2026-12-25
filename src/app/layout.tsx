import type { Metadata, Viewport } from "next";
import { Commissioner, Mukta } from "next/font/google";
import type { ReactNode } from "react";
import { EnquireButton, EnquiryProvider } from "@/components/form/Enquiry";
import { Header } from "@/components/Header";
import { SmoothScroll } from "@/components/SmoothScroll";
import { COMPANY, SITE } from "@/content/site";
import "./globals.css";

/** One family for the whole site. Its flare axis opens the strokes a little at large sizes, and it covers French accents and Russian. */
const commissioner = Commissioner({ subsets: ["latin"], axes: ["FLAR"], variable: "--font-commissioner", display: "swap" });
const mukta = Mukta({ subsets: ["devanagari"], weight: ["400", "500"], variable: "--font-deva", display: "swap", preload: false });

/** Where this copy of the site is served, so that shared links find their picture. Vercel gives its own address while building. */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const origin = vercel && process.env.NEXT_PUBLIC_LIVE !== "1" ? `https://${vercel}` : "https://pharind.in";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "PharInd Pharmaceuticals, Mumbai", template: "%s | PharInd" },
  description: COMPANY.about,
  openGraph: { siteName: SITE.name, type: "website", locale: "en", images: ["/share.jpg"] },
  twitter: { card: "summary_large_image" },
  // This is a design sample: keep it out of search engines until it replaces the live site.
  robots: process.env.NEXT_PUBLIC_LIVE === "1" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#8bc441", width: "device-width", initialScale: 1 };

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.legalName,
  url: "https://pharind.in",
  logo: "https://pharind.in/icon.svg",
  email: SITE.email,
  telephone: SITE.phone,
  address: { "@type": "PostalAddress", streetAddress: "601, Lodha Supremus, iThink Techno Campus, Kanjurmarg (E)", addressLocality: "Mumbai", postalCode: "400042", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // Naming the root here keeps React from leaving the page itself out of page transitions.
    <html lang="en" className={`${commissioner.variable} ${mukta.variable}`} style={{ viewTransitionName: "root" }}>
      {/* Extensions such as Grammarly add attributes to <body> before React starts. This quiets that warning for the tag itself, not for anything inside it. */}
      <body suppressHydrationWarning>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <EnquiryProvider>
          <Header />
          {children}
          <EnquireButton className="enquiry-tab no-print">Enquiry</EnquireButton>
        </EnquiryProvider>
        <SmoothScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
      </body>
    </html>
  );
}
