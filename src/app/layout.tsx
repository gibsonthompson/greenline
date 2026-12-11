import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/data/site";
import { services } from "@/data/services";
import { reviews } from "@/data/reviews";
import { cityPages } from "@/data/city-pages";
import SiteAnalytics from "@/components/SiteAnalytics";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Lawn Care & Gardening Service In Hayward, CA | Green Line Lawn Care",
    template: "%s | Green Line Lawn Care",
  },
  description:
    "Owner-operated lawn care and gardening in Hayward, Castro Valley, San Leandro and nearby East Bay cities. Weekly mowing, yard cleanups, gutters and more. Same-day quotes.",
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
    email: SITE.email,
    url: SITE.url,
    image: `${SITE.url}/photos/hero-wide.jpg`,
    logo: `${SITE.url}/brand/logo.png`,
    priceRange: "$$",
    // Service-area business: city only, no street address.
    address: { "@type": "PostalAddress", addressLocality: SITE.baseCity, addressRegion: "CA", addressCountry: "US" },
    areaServed: cityPages.map((c) => ({ "@type": "City", name: c.name })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    sameAs: [SITE.instagram, SITE.facebook],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Lawn care services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: `${SITE.url}/services/${s.slug}` },
      })),
    },
    // Self-serving reviews are ineligible for star rich results (Google,
    // Sept 2019). Individual reviews are included for entity understanding.
    // No aggregateRating: the site does not state an overall score, so the
    // live Google profile stays the only source for it.
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      reviewRating: { "@type": "Rating", ratingValue: String(r.rating) },
      reviewBody: r.body,
    })),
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
        <SiteAnalytics />
      </body>
    </html>
  );
}