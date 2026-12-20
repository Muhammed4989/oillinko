import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: `${site.name} — Oil & Gas Equipment Sourcing & Procurement`,
    template: `%s | ${site.name}`,
  },
  description: site.metaDescription,
  keywords: [
    "oil and gas equipment supplier",
    "oil and gas equipment procurement",
    "API 610 pump supplier",
    "valve supplier oil and gas",
    "pipeline fittings supplier",
    "flanges supplier",
    "gaskets",
    "stud bolts",
    "pressure vessel supplier",
    "wellhead equipment supplier",
    "hot tap saddles",
    "pneumatic stoppers",
    "oil field equipment procurement",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: `${site.name} — Oil & Gas Equipment Sourcing & Procurement`,
    description: site.metaDescription,
    url: site.domain,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name + " — " + site.tagline }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Oil & Gas Equipment Sourcing & Procurement`,
    description: site.metaDescription,
    images: ["/opengraph-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: site.domain,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  url: site.domain,
  email: site.email,
  telephone: site.headOffice.phone.replace(/\s/g, ""),
  address: {
    "@type": "PostalAddress",
    addressLocality: site.headOffice.city,
    addressCountry: "TR",
  },
  sameAs: [],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.domain,
  description: site.description,
  publisher: { "@type": "Organization", name: site.legalName, url: site.domain },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a href="#main-content" className="fixed left-4 top-4 z-[60] -translate-y-24 rounded bg-white px-5 py-3 font-semibold text-accent shadow-md focus:translate-y-0">Skip to main content</a>
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 scroll-mt-20">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </body>
    </html>
  );
}
