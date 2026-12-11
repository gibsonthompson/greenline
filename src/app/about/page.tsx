import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/data/site";
import { services } from "@/data/services";
import { cityPages } from "@/data/city-pages";

export const metadata: Metadata = {
  title: "About Our Hayward Lawn Care Company",
  description:
    "Green Line Lawn Care is an owner-operated lawn care company based in Hayward, CA. Weekly service on a set day, with edging and cleanup included.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1340px] px-[clamp(1.1rem,4.2vw,4rem)] pb-16 pt-[clamp(6rem,10vw,8.5rem)]">
      <div className="max-w-[80ch]">
        <div>
          <div className="rule" />
          <div className="kicker">About Us</div>
          <h1 className="h1 mt-2 max-w-[18ch] [text-wrap:balance]">A Hayward Lawn Care Company Your Neighbors Ask About</h1>
          <div className="mt-8 [&>p]:mt-4 [&>p]:max-w-[58ch]">
            <p>
              Green Line Lawn Care is an owner-operated lawn care company based in Hayward, serving
              homeowners and small commercial properties in Hayward, Castro Valley, San Lorenzo, San
              Leandro, Union City, Fremont, Newark and East Oakland. We built it around the one thing
              most people cannot get from a lawn service: showing up.
            </p>
            <p>
              Nearly every customer who calls us has the same history. A crew that started strong,
              then came every third week, then stopped answering the phone. By the time they reach
              us the yard has gotten away from them and a routine mow has turned into a cleanup.
            </p>
            <p>
              We run a fixed weekly schedule so that never happens to you. Your property is
              serviced on the same day every week or every other week, the full job every time,
              and if anything ever puts us behind you hear about it before you notice.
            </p>
            <p>
              Because the owner runs every visit personally, the person who quotes your property is
              the person who maintains it. There is no dispatch line, no rotating crew, and nobody
              you have to explain your gate code to twice.
            </p>
            <p>
              The result is a property that looks its best all year, and one less thing on your list.
            </p>
          </div>

          <div className="mt-9 grid gap-6 border-t border-line pt-7 sm:grid-cols-2">
            {[
              ["Reviewed On Google", "Our reviews are public on Google, and the ones on this site are copied word for word."],
              ["Licensed And Insured", "Documentation available on request for landlords and property managers."],
              ["Same-Day Answers", "Send a few photos and hear back from Jaydin the same day, usually within hours."],
              ["No Long Contracts", "Stay because the work is good, not because you signed something."],
            ].map(([t, d]) => (
              <div key={t}>
                <div className="h4">{t}</div>
                <p className="mt-1 max-w-[34ch] text-[0.92rem] text-mute-l">{d}</p>
              </div>
            ))}
          </div>

          {/* What we do and where, as links into the service and city pages. */}
          <div className="mt-9 grid gap-8 border-t border-line pt-7 md:grid-cols-2">
            <div>
              <h2 className="h4">What We Do</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="inline-flex min-h-[36px] items-center rounded-full border border-lime/60 bg-lime/10 px-3 text-[0.88rem] font-semibold text-forest hover:border-green"
                    >
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="h4">Where We Work</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {cityPages.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/areas/${c.slug}`}
                      className="inline-flex min-h-[36px] items-center rounded-full border border-green/40 bg-white px-3 text-[0.88rem] font-semibold text-green hover:border-green"
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/estimate" className="btn btn-p">Get My Free Estimate</Link>
            <a href={`tel:${SITE.phoneE164}`} className="btn btn-ol">Call {SITE.phoneDisplay}</a>
          </div>
        </div>

      </div>
    </div>
  );
}
