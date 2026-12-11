// City pages for Green Line's real service area: Hayward (home base, per the
// Instagram bio) and the cities around it. Every fact here is either a
// public record (water provider, incorporated or not, rebate programs, tree
// rules) or general lawn knowledge for that climate. Nothing claims jobs,
// HOAs or enforcement history we cannot back up.
// Eight cities keeps every grid that lists them full (2, 4 or 8 across).

export type CityPage = {
  slug: string;
  name: string;
  county: string;
  waterDistrict: string;
  intro: string;          // one sentence under the H1, also used for the meta description
  local: string[];        // paragraphs that could only be about this city
  neighborhoods: string[];
  faqs: { q: string; a: string }[];
  nearby: string[];       // slugs of the closest other city pages
  // Real job photos from this city. A label ("Before"/"After") only when the
  // two shots really are the same spot.
  photos?: { src: string; alt: string; label?: string }[];
  photoCaption?: string;
};

const HAYWARD_REBATE =
  "The City of Hayward runs a Lawn Conversion Rebate for its water customers, with a $1,000 maximum for single-family homes in the July 2026 to June 2027 program. The project cannot start until the city does a pre-conversion inspection and issues a notice to proceed.";
const EBMUD_REBATE =
  "EBMUD offers a Lawn Conversion Rebate for replacing lawn with a water-wise landscape, but only for projects approved before any work starts, so apply first.";
const ACWD_REBATE =
  "ACWD offers its Lawn Be Gone! rebate, paid per square foot of lawn replaced with a water-efficient landscape. Check acwd.org for the current amount and apply before removing anything.";

export const cityPages: CityPage[] = [
  {
    slug: "hayward",
    name: "Hayward",
    county: "Alameda County",
    waterDistrict: "the City of Hayward's own water utility",
    intro:
      "Lawn mowing, yard cleanups, gutters and gardening for Hayward homes and businesses, from a lawn care company based right here in Hayward.",
    local: [
      "Hayward is home base for Green Line, so it is where our routes are tightest and where we can usually fit you in fastest. Yards here range from the compact postwar lots around Tennyson and Mt. Eden to the bigger, sloped parcels up in the Hayward Highlands and around Garin, where fence lines are long and summer dry grass builds up quickly on the hillsides.",
      "Hayward runs its own water utility rather than EBMUD, which matters for two reasons. Its watering guidance is what your lawn has to live with, and its Lawn Conversion Rebate is what pays you to replace a lawn with low-water landscaping. We cut tall fescue at three to three and a half inches here so it shades its own roots and stays green on less water.",
      "Hayward also has a Tree Preservation Ordinance, updated in 2025. On most single-family lots it covers trees that were required when the home was built and certain California native trees above a minimum size, and removing one needs a city permit. Street trees between the curb and the sidewalk are the city's. We check before we cut anything bigger than a shrub.",
    ],
    neighborhoods: [
      "Downtown", "Burbank", "Mt. Eden", "Eden Shores", "Fairway Park", "Glen Eden",
      "Hayward Highlands", "Southgate", "Tennyson-Alquire", "Upper B Street", "Santa Clara", "Jackson Triangle",
    ],
    faqs: [
      { q: "Is Green Line based in Hayward?", a: "Yes. Hayward is our home base, which is why we can usually quote Hayward jobs the same day and get you on the schedule within the week." },
      { q: "Do I need a permit to remove a tree in Hayward?", a: "Only for a protected tree, such as one required when the home was built or certain California native trees above a minimum size. Those need a city Tree Removal Permit and usually a replacement tree. Street trees are handled by the city." },
      { q: "Is there a rebate for replacing my lawn in Hayward?", a: HAYWARD_REBATE },
    ],
    nearby: ["castro-valley", "san-lorenzo", "union-city", "san-leandro"],
    photos: [
      { src: "/photos/blog/hayward-listing-lawn-before.jpg", alt: "Hayward front lawn before the work", label: "Before" },
      { src: "/photos/blog/hayward-listing-lawn-after.jpg", alt: "The same Hayward front lawn after the work", label: "After" },
    ],
    photoCaption: "A Hayward front lawn brought back for a home going on the market.",
  },
  {
    slug: "castro-valley",
    name: "Castro Valley",
    county: "Alameda County (unincorporated)",
    waterDistrict: "EBMUD",
    intro:
      "Lawn care, yard cleanups and gardening for Castro Valley's larger lots and hillside yards, from a crew based next door in Hayward.",
    local: [
      "Castro Valley is unincorporated Alameda County, not a city, and its lots are noticeably bigger than in the incorporated cities around it. That means longer fence lines, more bed edge to keep crisp, and more slope. Yards in the canyon neighborhoods like Five Canyons and Palomares Hills often back onto open hillside, where dry grass and brush need cutting back before summer.",
      "Castro Valley has plenty of mature oaks, and fall leaf drop here is heavy. Properties under big trees usually need a leaf cleanup in November and another in January, plus a gutter cleaning before the rains really start. Coast live oaks are California natives, so ask before planning any big pruning or removal around one.",
      "Water here comes from EBMUD, which offers rebates for converting lawn to water-wise landscaping, as long as the project is approved before any work starts.",
    ],
    neighborhoods: ["Five Canyons", "Palomares Hills", "Proctor", "Jensen Ranch", "Crow Canyon", "Lake Chabot area", "Castro Valley Boulevard", "Cull Canyon"],
    faqs: [
      { q: "Do you serve the hillside neighborhoods in Castro Valley?", a: "Yes, including Five Canyons, Palomares Hills and the yards that back onto open slope. Steep sections and long fence lines are priced from your photos." },
      { q: "Who handles tree rules in Castro Valley?", a: "Because Castro Valley is unincorporated, trees in the county right-of-way fall under Alameda County Public Works rather than a city. We check before removing anything near the street." },
      { q: "Is there a lawn rebate in Castro Valley?", a: EBMUD_REBATE },
    ],
    nearby: ["hayward", "san-leandro", "san-lorenzo", "oakland"],
  },
  {
    slug: "san-lorenzo",
    name: "San Lorenzo",
    county: "Alameda County (unincorporated)",
    waterDistrict: "EBMUD",
    intro:
      "Weekly lawn mowing, cleanups and yard care for San Lorenzo Village and the surrounding blocks, minutes from our Hayward base.",
    local: [
      "San Lorenzo is unincorporated Alameda County, and most of it is San Lorenzo Village, one of the early planned postwar suburbs in the country. Homes were built with matching setbacks and front lawns, which is exactly why one shaggy lawn stands out from three houses away. A fixed weekly or every-other-week mow keeps the front looking like the rest of the street.",
      "Lots here are a manageable size, so most San Lorenzo customers land on every-other-week mowing through the cool months and weekly once spring growth kicks in, with a yard cleanup and hedge trimming once or twice a year.",
      "Water is EBMUD, and its Lawn Conversion Rebate applies if you are thinking about replacing a front lawn with low-water landscaping.",
    ],
    neighborhoods: ["San Lorenzo Village", "Lewelling Boulevard area", "Hesperian Boulevard area", "Grant Avenue area"],
    faqs: [
      { q: "How often should a San Lorenzo lawn be mowed?", a: "Weekly from about March through October and every other week through the cooler months. We adjust with the season instead of holding you to one schedule all year." },
      { q: "Are you close to San Lorenzo?", a: "Yes. We are based in Hayward, right next door, so San Lorenzo is on our regular routes." },
      { q: "Is there a lawn rebate in San Lorenzo?", a: EBMUD_REBATE },
    ],
    nearby: ["hayward", "san-leandro", "castro-valley", "union-city"],
  },
  {
    slug: "san-leandro",
    name: "San Leandro",
    county: "Alameda County",
    waterDistrict: "EBMUD",
    intro:
      "Lawn mowing, yard cleanups, mulch and gardening for San Leandro homes, from Broadmoor and Estudillo Estates to Washington Manor and the Marina.",
    local: [
      "San Leandro's postwar neighborhoods, like Broadmoor, Estudillo Estates and Washington Manor, were built with generous front lawns that look rough the moment they go shaggy. Lots are big enough that a missed month turns into a real cleanup, so most customers here stay on a fixed weekday for mowing.",
      "We do a lot of bed work in San Leandro too: pulling weeds, resetting borders and laying fresh mulch and stepping stones so the beds hold water through summer and stay clean between visits. The photos on this page are from one of those San Leandro jobs.",
      "San Leandro is on EBMUD water. Its Lawn Conversion Rebate can help pay for replacing a thirsty lawn with mulch and low-water plants, as long as you apply before work starts.",
    ],
    neighborhoods: ["Broadmoor", "Estudillo Estates", "Washington Manor", "Bay-O-Vista", "Marina", "Mulford Gardens", "Farrelly Pond", "Downtown"],
    faqs: [
      { q: "Do you do mulch and bed work in San Leandro?", a: "Yes. Weeding, new bed borders, fresh mulch or rock, stepping stones and replacement plants, often folded into a regular maintenance visit." },
      { q: "How far is San Leandro from you?", a: "Close. We are based in Hayward and San Leandro is on our regular routes." },
      { q: "Is there a lawn rebate in San Leandro?", a: EBMUD_REBATE },
    ],
    nearby: ["san-lorenzo", "castro-valley", "oakland", "hayward"],
    photos: [
      { src: "/photos/blog/sanleandro-bed-before-mulch.jpg", alt: "Weedy San Leandro bed along a lawn before mulching" },
      { src: "/photos/blog/sanleandro-mulch-stepping-stones.jpg", alt: "San Leandro side yard bed with fresh red mulch, new plants and stepping stones" },
    ],
    photoCaption: "Bed work on a San Leandro property: weeds out, then fresh mulch, plants and stepping stones.",
  },
  {
    slug: "union-city",
    name: "Union City",
    county: "Alameda County",
    waterDistrict: "ACWD",
    intro:
      "Lawn mowing, cleanups and yard care for Union City homes and townhomes, just south of our Hayward base.",
    local: [
      "Union City is on Alameda County Water District water rather than EBMUD, with its own conservation rules and rebates. It is warmer and drier than the shoreline cities to the north, so lawns here need cutting high and watering deep to hold color through August.",
      "The older neighborhoods in Decoto and Alvarado have traditional lots with front and back lawns, while many newer developments mix small private yards with HOA-managed common areas. We take care of the parts the HOA does not: your backyard, side yard and the strip out front.",
      "If you are thinking about replacing a lawn, ACWD's Lawn Be Gone! rebate pays per square foot of lawn converted to a water-efficient landscape.",
    ],
    neighborhoods: ["Decoto", "Alvarado", "Old Alvarado", "Union Landing area", "Mission Boulevard area", "Kennedy Park area"],
    faqs: [
      { q: "Do you work in Union City HOA communities?", a: "Yes. We handle the private yards inside HOA communities, like backyards and side yards, while the HOA's landscaper keeps the common areas." },
      { q: "How should a Union City lawn be watered in summer?", a: "Deeply and less often, early in the morning, rather than a short daily sprinkle. Paired with a high cut, that keeps tall fescue green with less water. ACWD sets the local watering rules." },
      { q: "Is there a lawn rebate in Union City?", a: ACWD_REBATE },
    ],
    nearby: ["hayward", "fremont", "newark", "san-lorenzo"],
  },
  {
    slug: "fremont",
    name: "Fremont",
    county: "Alameda County",
    waterDistrict: "ACWD",
    intro:
      "Scheduled lawn mowing, cleanups, sod and gardening for Fremont homes, from Niles and Centerville to Irvington, Mission San Jose and Warm Springs.",
    local: [
      "Fremont was formed in 1956 from five towns, Niles, Centerville, Irvington, Mission San Jose and Warm Springs, and yards still vary a lot between them, from older lots near Niles to newer subdivisions on the slopes above Mission San Jose.",
      "It is one of the warmest, driest cities we serve, and ACWD's watering guidance shapes what a lawn can realistically look like in August. We set expectations honestly: tall fescue cut high and watered deeply twice a week will hold decent color, while a short-cut lawn on daily light watering will not, no matter who mows it.",
      "A lot of Fremont homeowners are replacing part of their lawn with low-water landscaping, and ACWD's Lawn Be Gone! rebate helps pay for it.",
    ],
    neighborhoods: ["Niles", "Centerville", "Irvington", "Mission San Jose", "Warm Springs", "Ardenwood", "Glenmoor", "Cabrillo"],
    faqs: [
      { q: "Why does my Fremont lawn brown out every summer?", a: "Usually a combination of heat, short cutting and shallow watering. Raising the mowing height and watering deeper but less often fixes most of it. Lawns that are already thin need overseeding in the fall." },
      { q: "Do you install sod in Fremont?", a: "Yes. Fall and spring are the best times, when new sod roots in fastest with the least water." },
      { q: "Is there a lawn rebate in Fremont?", a: ACWD_REBATE },
    ],
    nearby: ["union-city", "newark", "hayward", "castro-valley"],
  },
  {
    slug: "newark",
    name: "Newark",
    county: "Alameda County",
    waterDistrict: "ACWD",
    intro:
      "Weekly and every-other-week lawn mowing, leaf cleanups and yard care for Newark's compact, wind-exposed lots.",
    local: [
      "Newark is flat, close to the bay and the salt ponds, and windier than its neighbors. Afternoon wind dries turf faster and scatters leaves and debris across yards, which is why many Newark customers add a cleanup after the windy stretches.",
      "Lots here are compact, so visits are quick and most customers land on every-other-week mowing for most of the year, moving to weekly in peak spring growth.",
      "Newark is on ACWD water, and ACWD's Lawn Be Gone! rebate applies if you want to swap some lawn for low-water planting.",
    ],
    neighborhoods: ["Old Town", "Silliman area", "NewPark area", "Cedar Boulevard area", "Thornton Avenue area"],
    faqs: [
      { q: "How often do Newark lawns need mowing?", a: "Every other week for most of the year on these compact lots, and weekly during peak spring growth." },
      { q: "Can you clean up after a windy week?", a: "Yes. Leaves and debris blown across lawns, beds and patios are cleared and hauled away, as a one-time cleanup or as part of regular service." },
      { q: "Is there a lawn rebate in Newark?", a: ACWD_REBATE },
    ],
    nearby: ["fremont", "union-city", "hayward", "san-lorenzo"],
  },
  {
    slug: "oakland",
    name: "Oakland",
    county: "Alameda County",
    waterDistrict: "EBMUD",
    intro:
      "Lawn mowing, yard cleanups and gardening for East and South Oakland homes, from the flats to the hills, up the road from our Hayward base.",
    local: [
      "Our Oakland work is mostly in the south and east of the city, the neighborhoods closest to Hayward and San Leandro. Yards range from small, deep lots in the flats to shaded hill parcels where tree litter and needles smother turf and fill gutters every fall.",
      "Oakland is on EBMUD water, and EBMUD's tiered rates make overwatering expensive. We cut tall fescue high, at three to three and a half inches, so it shades its own roots and needs less water to stay green.",
      "Hill properties under big trees usually need a leaf cleanup and a gutter cleaning before the rains, and EBMUD's Lawn Conversion Rebate is worth a look if you are tired of fighting a lawn in the shade.",
    ],
    neighborhoods: ["East Oakland", "Eastmont", "Millsmont", "Maxwell Park", "Fruitvale", "Dimond", "Laurel", "Redwood Heights"],
    faqs: [
      { q: "Which parts of Oakland do you serve?", a: "Mostly East and South Oakland, the neighborhoods closest to our Hayward base. Send your address with the estimate request and we will tell you straight if you are in range." },
      { q: "Do you do gutter cleaning in the Oakland hills?", a: "Yes. Hill homes under heavy trees usually need gutters cleared in late fall and again after the January leaf drop." },
      { q: "Is there a lawn rebate in Oakland?", a: EBMUD_REBATE },
    ],
    nearby: ["san-leandro", "castro-valley", "san-lorenzo", "hayward"],
  },
];

export function getCityPage(slug: string) {
  return cityPages.find((c) => c.slug === slug);
}
