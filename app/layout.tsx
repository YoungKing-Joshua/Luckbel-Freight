import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";
import "./globals.css";

const sans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.legalName}: Air and sea freight`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.legalName,
    title: `${site.legalName}: Air and sea freight`,
    description: site.description,
    images: [{ url: "/images/hero-airport-apron.jpg", width: 1280, height: 777 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1D36",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior lets Next.js turn smooth scrolling off during route
    // changes (globals.css sets scroll-behavior: smooth for in-page links).
    // suppressHydrationWarning: browser extensions add attributes such as
    // dir="ltr" to <html> before React hydrates. It applies to this element's
    // own attributes only; mismatches deeper in the tree are still reported.
    <html lang="en" className={sans.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
