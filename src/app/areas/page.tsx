import type { Metadata } from "next";
import Link from "next/link";
import { cityPages } from "@/data/city-pages";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Service Areas: Hayward And Nearby East Bay Cities",
  description:
    "Green Line Lawn Care is based in Hayward and serves Castro Valley, San Lorenzo, San Leandro, Union City, Fremont, Newark and Oakland. See what we do in each city.",
  alternates: { canonical: "/areas" },
};

// Only the cities Green Line actually runs routes in. An earlier version
// listed all 101 Bay Area cities, which claimed coverage that was not real
// and diluted what the site is relevant for.

export default function AreasPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-16 pt-[clamp(6rem,10vw,8.5rem)] md:px-8">
      <h1 className="h2 max-w-[22ch] [text-wrap:balance]">Lawn Care In Hayward And Nearby East Bay Cities</h1>
      <div className="mt-6 grid gap-10 md:grid-cols-2 md:items-start">
        <div className="max-w-[56ch] space-y-4">
          <p className="lead">
            Green Line is based in {SITE.baseCity}. Our regular routes run through Hayward and the
            cities around it: Castro Valley and San Lorenzo, San Leandro to the north, Union City,
            Fremont and Newark to the south, and East and South Oakland.
          </p>
          <p>
            In these cities we can usually get you a quote the same day and a spot on the schedule
            within the week. Bigger jobs a little further out, like full cleanups, sod or landscape
            projects, are quoted one at a time. If somewhere is too far for us to keep a reliable
            schedule, we will tell you that instead of taking the job and showing up late.
          </p>
          <p>
            <Link href="/estimate" className="btn btn-p">
              Check Your Address With A Free Estimate
            </Link>
          </p>
        </div>
        <div className="aspect-[3/4] overflow-hidden border-[3px] border-green bg-forest-2 sm:aspect-[4/3]">
          <iframe
            title="Map of the Green Line Lawn Care service area around Hayward"
            src="https://maps.google.com/maps?q=37.6688,-122.0808&z=11&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      </div>

      <h2 className="h2 mt-16">Cities We Serve</h2>
      <p className="mt-2 max-w-[56ch] text-mute-l">
        Each city has its own page with what we know about keeping a yard there: water provider,
        rebates, tree rules and the neighborhoods we cover.
      </p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cityPages.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/areas/${c.slug}`}
              className="group flex h-full flex-col border border-line bg-white p-5 transition-shadow hover:shadow-[0_6px_28px_rgba(17,26,19,.10)]"
            >
              <span className="h4 text-green">Lawn Care In {c.name}</span>
              <span className="mt-2 text-[0.88rem] text-mute-l">
                {c.county} &middot; Water: {c.waterDistrict.replace("the City of Hayward's own water utility", "City of Hayward")}
              </span>
              <span className="mt-auto pt-3 text-[0.88rem] font-bold text-green">
                See {c.name} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-12 max-w-[60ch] text-[0.95rem] text-mute-l">
        Castro Valley and San Lorenzo are unincorporated Alameda County communities rather than
        cities, so county rules apply there instead of city ones.
      </p>
    </div>
  );
}
