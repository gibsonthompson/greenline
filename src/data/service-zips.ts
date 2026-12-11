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

export function zipStatus(zip: string): "core" | "outside" | "invalid" {
  if (!/^\d{5}$/.test(zip)) return "invalid";
  return CORE_ZIPS.has(zip) ? "core" : "outside";
}
