export type Service = {
  slug: string;
  name: string;
  short: string;
  photo: string;
  photoAlt: string;
  // Optional portrait photo from a real job, shown in the service page sidebar.
  jobPhoto?: { src: string; alt: string; caption: string };
  homepage: boolean;  // shown in the homepage services grid (keep it at 6)
  metaTitle: string;
  metaDescription: string;
};

// Names use the words people actually search ("lawn mowing service",
// "hedge trimming", "sod installation"), not marketing labels. Slugs stay
// as they were so existing links, CRM records and estimate data still match.
// Twelve services keeps the 3-column grids full.
export const services: Service[] = [
  {
    slug: "mowing",
    name: "Lawn Mowing Service",
    short:
      "Weekly or every-other-week mowing on the same day each week, with edging, trimming and blow-off included every visit.",
    photo: "/photos/svc-mowing.jpg",
    photoAlt: "Mowed front lawn curving along a sidewalk",
    jobPhoto: {
      src: "/photos/job-edge-line.jpg",
      alt: "Ground-level view of a crisp edge cut between a lawn and a sidewalk",
      caption: "A fresh edge along a front walk. Edging is part of every mowing visit.",
    },
    homepage: true,
    metaTitle: "Lawn Mowing Service In Hayward, CA",
    metaDescription:
      "Weekly and every-other-week lawn mowing in Hayward, Castro Valley, San Leandro and nearby. Edging, trimming and blow-off included. Free quotes from photos.",
  },
  {
    slug: "yard-cleanup",
    name: "Yard Cleanup",
    short: "One-time cleanups for overgrown yards: cut down, weeded, raked out and hauled away, usually in one visit.",
    photo: "/photos/svc-cleanup.jpg",
    photoAlt: "Fenced backyard cut down and cleared in one visit",
    homepage: true,
    metaTitle: "Yard Cleanup Service In Hayward, CA",
    metaDescription:
      "Overgrown yard cleanups in Hayward and the East Bay. Overgrowth cut, weeds cleared, beds reset and every load hauled away. Free same-day quotes from photos.",
  },
  {
    slug: "leaf-cleanup",
    name: "Leaf Cleanup",
    short: "Fall and winter leaf removal from lawns, beds, patios and side yards, bagged and hauled off the property.",
    photo: "/photos/pair-gutter-before.jpg",
    photoAlt: "Roof gutter packed with fallen leaves and needles",
    homepage: true,
    metaTitle: "Leaf Cleanup And Removal In Hayward, CA",
    metaDescription:
      "Leaf cleanup in Hayward, Castro Valley, San Lorenzo and nearby. Leaves cleared from lawns, beds and hard surfaces and hauled away. Free quotes from photos.",
  },
  {
    slug: "gutter-cleaning",
    name: "Gutter Cleaning",
    short: "Gutters scooped by hand and downspouts flushed before the winter rains, with the ground underneath cleaned up.",
    photo: "/photos/svc-gutter.jpg",
    photoAlt: "Looking down into a roof gutter during a cleaning",
    homepage: true,
    metaTitle: "Gutter Cleaning In Hayward, CA",
    metaDescription:
      "Gutter cleaning in Hayward and the East Bay. Every run cleared by hand, downspouts flushed and the ground below cleaned up before we leave. Free quotes.",
  },
  {
    slug: "hedge-and-shrub",
    name: "Hedge Trimming",
    short: "Hedges and shrubs trimmed on a schedule that suits the plant, so the yard looks shaped instead of overgrown.",
    photo: "/photos/svc-shrub.jpg",
    photoAlt: "Backyard beds with trimmed shrubs along a wooden fence",
    jobPhoto: {
      src: "/photos/job-hedge-trim.jpg",
      alt: "Hedge trimmer working along a tall street-side hedge",
      caption: "Mid-trim on a tall street-side hedge, faces cut flat and the top kept level.",
    },
    homepage: true,
    metaTitle: "Hedge Trimming And Shrub Pruning In Hayward, CA",
    metaDescription:
      "Hedge trimming and shrub pruning in Hayward, Castro Valley, San Leandro and nearby, timed to the plant. Trimmings hauled away. Free quotes from photos.",
  },
  {
    slug: "weed-removal",
    name: "Weed Removal",
    short: "Weeds cleared from beds, fence lines, driveway cracks and curb strips, with honest advice on keeping them out.",
    photo: "/photos/svc-weeds.jpg",
    photoAlt: "Lawn meeting a clean, weed-free mulched bed edge",
    homepage: true,
    metaTitle: "Weed Removal Service In Hayward, CA",
    metaDescription:
      "Weed removal in Hayward and the East Bay for beds, fence lines, driveway cracks and curb strips. Roots out where possible. Free quotes from photos.",
  },
  {
    slug: "sod-installation",
    name: "Sod Installation",
    short: "A finished lawn in a day: old turf and weeds stripped, soil prepped and graded, new sod laid tight and rolled.",
    photo: "/photos/blog/hayward-listing-lawn-after.jpg",
    photoAlt: "Green front lawn in front of a Hayward home",
    homepage: false,
    metaTitle: "Sod Installation In Hayward, CA",
    metaDescription:
      "New sod lawns installed in Hayward, Castro Valley, San Leandro and nearby. Old turf removed, soil prepped and graded, sod laid and rolled. Free quotes.",
  },
  {
    slug: "grass-seeding",
    name: "Lawn Seeding And Overseeding",
    short: "Thin and patchy lawns seeded or overseeded in the right season, so the grass fills in instead of the weeds.",
    photo: "/photos/blog/sanleandro-lawn-patchy.jpg",
    photoAlt: "Thin, patchy lawn with bare spots that needs overseeding",
    homepage: false,
    metaTitle: "Lawn Seeding And Overseeding In Hayward, CA",
    metaDescription:
      "Grass seeding and overseeding for thin or patchy lawns in Hayward and the East Bay, done in the fall window when seed takes best. Free quotes from photos.",
  },
  {
    slug: "landscape-design",
    name: "Landscape Design",
    short: "Front and back yard redesigns: new beds, rock and mulch, stepping stones, and low-water plants that suit the East Bay.",
    photo: "/photos/blog/sanleandro-mulch-stepping-stones.jpg",
    photoAlt: "New bed with red mulch and stepping stones along a house",
    homepage: false,
    metaTitle: "Landscape Design In Hayward, CA",
    metaDescription:
      "Landscape design and installation in Hayward and nearby: new beds, mulch, rock, stepping stones and water-wise plants, including lawn conversions. Free quotes.",
  },
  {
    slug: "mulch-and-plantings",
    name: "Mulch And Rock Installation",
    short: "Fresh mulch, decorative rock and replacement plants that make tired beds look finished and keep weeds down.",
    photo: "/photos/svc-beds.jpg",
    photoAlt: "Fresh red mulch and stepping stones along a house",
    homepage: false,
    metaTitle: "Mulch And Rock Installation In Hayward, CA",
    metaDescription:
      "Mulch, decorative rock and bed planting in Hayward, San Leandro and nearby. Clean bed borders that hold water in and weeds out. Free quotes from photos.",
  },
  {
    slug: "tree-removal",
    name: "Tree Removal",
    short: "Unwanted and overgrown trees cut down and hauled away, with Hayward's protected-tree rules checked first.",
    photo: "/photos/hero-tall.jpg",
    photoAlt: "Young street trees along a sidewalk and lawn strip",
    homepage: false,
    metaTitle: "Tree Removal In Hayward, CA",
    metaDescription:
      "Tree removal in Hayward and the East Bay. We check protected-tree permit rules first, then cut, clean up and haul everything away. Free quotes from photos.",
  },
  {
    slug: "commercial-maintenance",
    name: "Commercial Landscape Maintenance",
    short:
      "Scheduled upkeep for storefronts, offices, sign islands and parking strips, with early visits so we are gone before you open.",
    photo: "/photos/svc-commercial.jpg",
    photoAlt: "Mowed lawn strips along a commercial sidewalk",
    homepage: false,
    metaTitle: "Commercial Landscape Maintenance In Hayward, CA",
    metaDescription:
      "Commercial landscape maintenance in Hayward and the East Bay for storefronts, offices, sign islands and parking strips. Early service windows available.",
  },
];

export const homepageServices = services.filter((s) => s.homepage);

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
