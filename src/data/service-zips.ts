// Regular-route ZIP codes: Hayward and the cities around it, matching the
// city pages. Out-of-list ZIPs are accepted with an honest out_of_area
// flag, never silently rejected.
export const CORE_ZIPS = new Set<string>([
  // Hayward (home base)
  "94540","94541","94542","94543","94544","94545","94557",
  // Castro Valley
  "94546","94552",
  // San Lorenzo
  "94580",
  // San Leandro
  "94577","94578","94579",
  // Union City
  "94587",
  // Fremont
  "94536","94538","94539","94555",
  // Newark
  "94560",
  // East and South Oakland
  "94601","94603","94605","94613","94619","94621",
]);

// City for each regular-route ZIP, so a lead sent from the quick quote
// pop-up (ZIP only, no city box) still shows where it is.
const ZIP_CITY: Record<string, string> = {
  "94540": "Hayward", "94541": "Hayward", "94542": "Hayward", "94543": "Hayward",
  "94544": "Hayward", "94545": "Hayward", "94557": "Hayward",
  "94546": "Castro Valley", "94552": "Castro Valley",
  "94580": "San Lorenzo",
  "94577": "San Leandro", "94578": "San Leandro", "94579": "San Leandro",
  "94587": "Union City",
  "94536": "Fremont", "94538": "Fremont", "94539": "Fremont", "94555": "Fremont",
  "94560": "Newark",
  "94601": "Oakland", "94603": "Oakland", "94605": "Oakland", "94613": "Oakland",
  "94619": "Oakland", "94621": "Oakland",
};

export function cityForZip(zip: string): string | null {
  return ZIP_CITY[zip.trim()] ?? null;
}

export function zipStatus(zip: string): "core" | "outside" | "invalid" {
  if (!/^\d{5}$/.test(zip)) return "invalid";
  return CORE_ZIPS.has(zip) ? "core" : "outside";
}
