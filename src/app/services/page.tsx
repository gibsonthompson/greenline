import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Lawn Care Services In Hayward, CA",
  description:
    "Lawn mowing, yard and leaf cleanups, gutter cleaning, hedge trimming, sod, seeding, landscape design and tree removal in Hayward and nearby East Bay cities.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-[1340px] px-[clamp(1.1rem,4.2vw,4rem)] pb-16 pt-[clamp(6rem,10vw,8.5rem)]">
      <div className="rule" />
      <div className="kicker">Services</div>
      <h1 className="h1 mt-2 max-w-[20ch] [text-wrap:balance]">Lawn Care And Landscaping Services In Hayward</h1>
      <p className="lead mt-4 max-w-[58ch] text-mute-l">
        Everything your yard needs, from weekly lawn mowing to cleanups, new sod and full
        landscape redesigns, handled by one owner-operated company based in {SITE.baseCity}.
        Every visit ends with the edges cut and the walks blown clean.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
        {services.map((s) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className="group flex flex-col border border-line bg-white transition-shadow hover:shadow-[0_6px_28px_rgba(17,26,19,.10)]"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-forest-2">
              <Image src={s.photo} alt={s.photoAlt} fill sizes="(min-width:1080px) 33vw, 50vw" className="object-cover saturate-[1.06]" />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-3.5 sm:p-6">
              <h2 className="h3 [text-wrap:balance]">{s.name}</h2>
              <p className="hidden text-[0.94rem] text-mute-l sm:block">{s.short}</p>
              <span className="mt-auto pt-1 text-[0.85rem] font-bold text-green sm:pt-4 sm:text-[0.9rem]">
                See Details <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/estimate" className="btn btn-p">Get A Free Estimate</Link>
        <a href={`tel:${SITE.phoneE164}`} className="btn btn-ol">Call {SITE.phoneDisplay}</a>
      </div>
    </div>
  );
}
