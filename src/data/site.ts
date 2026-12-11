export const SITE = {
  name: "Green Line Lawn Care LLC",
  shortName: "Green Line Lawn Care",
  owner: "Jaydin", // TODO(gibson): surname
  phoneDisplay: "(510) 342-9043",
  phoneE164: "+15103429043",
  // The live site is served on www (the bare domain redirects to it), so every
  // canonical tag, sitemap entry, and schema URL must use www as well.
  url: "https://www.greenlinelawncarellc.com",
  instagram: "https://www.instagram.com/greenlinelawncare.llc/",
  facebook: "https://www.facebook.com/profile.php?id=61566223880858",
  // Short review link from the Google Business Profile ("Ask for reviews").
  // Opens the review form directly, so it is what customers get texted.
  googleReviewUrl: "https://g.page/r/CeqbrkaPa22cEBM/review",
  // The listing itself on Google Maps, where all reviews can be read.
  googleMapsUrl: "https://www.google.com/maps?cid=11271783705488563178",
  // Matches the Google Business Profile, which lists the business as open
  // 24 hours. Keep the two in sync: Google compares them.
  hours: { label: "Open 24 Hours, 7 Days A Week", sentence: "We are open 24 hours, 7 days a week." },
  region: "the San Francisco Bay Area",
  // Home base, from the Instagram bio ("Serving Hayward + nearby East Bay
  // cities"). Titles and headings lead with it because Google ranks local
  // businesses partly by distance from where they are based.
  baseCity: "Hayward",
  coreArea: "Hayward and the East Bay",
} as const;

/** Opens the "write a review" form on Green Line's Google profile. */
export function reviewLink(): string {
  return SITE.googleReviewUrl;
}

/** Opens the Google listing, where every review can be read. */
export function readReviewsLink(): string {
  return SITE.googleMapsUrl;
}