import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/data/site";
import { services } from "@/data/services";
import { cityPages } from "@/data/city-pages";
import SiteAnalytics from "@/components/SiteAnalytics";
import SiteConversion from "@/components/SiteConversion";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Hayward Lawn Care & Gardening Service | Green Line Lawn Care",
    // Full brand name on every page. Page titles lead with the service and
    // city, so if Google cuts a long title it cuts the brand at the end, not
    // the keywords, and Google shows the site name above the result anyway.
    template: "%s | Green Line Lawn Care",
  },
  description:
    "Owner-operated lawn care and gardening in Hayward, Castro Valley, San Leandro and nearby cities. Weekly mowing, cleanups, gutters and more. Same-day quotes.",
  // Google Search Console ownership check (HTML tag method).
  verification: { google: "O9r_fpSdTwk6e6Aq0mt6pSbnCLDbmALDPbovNajG478" },
  openGraph: {
    siteName: SITE.shortName,
    type: "website",
    images: [{ url: "/photos/hero-wide.jpg", width: 2000, height: 1125 }],
  },
};

function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LandscapingBusiness",
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    telephone: "+1-510-342-9043",
    url: SITE.url,
    image: `${SITE.url}/photos/hero-wide.jpg`,
    logo: `${SITE.url}/brand/logo.png`,
    priceRange: "$$",
    // Service-area business: city only, no street address.
    address: { "@type": "PostalAddress", addressLocality: SITE.baseCity, addressRegion: "CA", addressCountry: "US" },
    areaServed: cityPages.map((c) => ({ "@type": "City", name: `${c.name}, CA` })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        // Open 24 hours every day, matching the Google Business Profile.
        // 00:00 to 23:59 is Google's documented way to mark 24-hour days.
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    sameAs: [SITE.instagram, SITE.facebook, "https://www.google.com/maps?cid=11271783705488563178"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Lawn care services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: `${SITE.url}/services/${s.slug}` },
      })),
    },
    // No review or aggregateRating markup. The reviews on the site are copied
    // from Google, and Google's guidelines say third-party reviews must not be
    // marked up, and self-serving LocalBusiness reviews never show stars.
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema()) }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <SiteConversion />
        <SiteAnalytics />
      </body>
    </html>
  );
}