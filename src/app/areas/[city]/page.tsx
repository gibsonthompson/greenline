import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { cityPages, getCityPage } from "@/data/city-pages";
import { services } from "@/data/services";
import { reviews } from "@/data/reviews";
import { SITE } from "@/data/site";

export function generateStaticParams() {
  return cityPages.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const c = getCityPage(city);
  if (!c) return {};
  return {
    title: `Lawn Care And Gardening In ${c.name}, CA`,
    // The intro sentence alone, kept under the ~160 characters Google shows.
    description: c.intro,
    alternates: { canonical: `/areas/${c.slug}` },
  };
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const c = getCityPage(city);
  if (!c) notFound();

  const nearby = c.nearby.map(getCityPage).filter((x): x is NonNullable<typeof x> => Boolean(x));
  // One real Google review on every city page. Reviews are not tagged by
  // city, so rotate through them by the city's position to avoid every page
  // showing the same one.
  const review = reviews[cityPages.findIndex((x) => x.slug === c.slug) % reviews.length];

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Service Areas", item: `${SITE.url}/areas` },
        { "@type": "ListItem", position: 2, name: c.name, item: `${SITE.url}/areas/${c.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Lawn care and gardening in ${c.name}, CA`,
      serviceType: "Lawn care",
      provider: { "@id": `${SITE.url}/#business` },
      areaServed: { "@type": "City", name: `${c.name}, CA` },
      url: `${SITE.url}/areas/${c.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <article className="mx-auto max-w-6xl px-5 pb-16 pt-[clamp(6rem,10vw,8.5rem)] md:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="Breadcrumb" className="t-sm text-mute-l">
        <Link href="/areas" className="text-green underline underline-offset-2">
          Service Areas
        </Link>{" "}
        / {c.name}
      </nav>
      <h1 className="h2 mt-3 max-w-[22ch] [text-wrap:balance]">Lawn Care And Gardening In {c.name}, CA</h1>
      <p className="lead mt-4 max-w-[58ch] text-mute-l">{c.intro}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/estimate" className="btn btn-p">
          Get A Free Estimate In {c.name}
        </Link>
        <a href={`tel:${SITE.phoneE164}`} className="btn btn-ol">
          Call {SITE.phoneDisplay}
        </a>
      </div>

      <div className="mt-12 gap-12 lg:grid lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="prose-gl">
          <h2>Lawn And Yard Care For {c.name} Homes</h2>
          {c.local.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}

          <h2>Our Services In {c.name}</h2>
          <p>
            Everything below is available in {c.name}. Each one opens its own page with what the
            work includes and how it is priced.
          </p>
          {/* Every service, named the way people search for it plus the city. */}
          <ul className="!ml-0 mt-4 grid list-none gap-2.5 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug} className="!mb-0">
                <Link
                  href={`/services/${s.slug}`}
                  className="flex h-full items-center justify-between gap-3 border border-line bg-white px-4 py-3 font-semibold text-green !no-underline transition-colors hover:border-green"
                >
                  <span>
                    {s.name} In {c.name}
                  </span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <aside className="mt-10 lg:sticky lg:top-28 lg:mt-0 lg:self-start">
          {review && (
            <figure className="border-l-[3px] border-lime bg-paper-2 p-5">
              <div className="stars mb-2" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <blockquote className="text-[1rem] leading-relaxed">&ldquo;{review.body}&rdquo;</blockquote>
              <figcaption className="mt-3 text-[0.9rem] text-mute-l">
                <span className="font-bold text-ink">{review.author}</span> on Google
              </figcaption>
            </figure>
          )}
          <div className="mt-6 border border-line bg-white p-5 text-[0.94rem]">
            <div className="kicker">{c.name} At A Glance</div>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
              <dt className="font-semibold">County</dt>
              <dd className="text-mute-l">{c.county}</dd>
              <dt className="font-semibold">Water</dt>
              <dd className="text-mute-l">{c.waterDistrict}</dd>
              <dt className="font-semibold">Quotes</dt>
              <dd className="text-mute-l">From photos, usually same day</dd>
            </dl>
          </div>
        </aside>
      </div>

      {c.photos && c.photos.length > 0 && (
        <figure className="mt-12">
          <div className="grid grid-cols-2 gap-[2px] bg-black">
            {c.photos.map((ph) => (
              <div key={ph.src} className="relative aspect-[4/5] sm:aspect-[4/3]">
                {ph.label && <span className={`tag ${ph.label === "Before" ? "tag-b" : "tag-a"}`}>{ph.label}</span>}
                <Image src={ph.src} alt={ph.alt} fill sizes="(min-width:1080px) 560px, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
          {c.photoCaption && <figcaption className="mt-3 text-[0.92rem] text-mute-l">{c.photoCaption}</figcaption>}
        </figure>
      )}

      <section className="mt-14">
        <h2 className="h3">Neighborhoods We Serve In {c.name}</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {c.neighborhoods.map((n) => (
            <li key={n} className="rounded-full border border-lime/60 bg-lime/10 px-3 py-1.5 text-[0.9rem] font-semibold text-forest">
              {n}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 max-w-[72ch]">
        <h2 className="h3">Getting A Price In {c.name}</h2>
        <p className="mt-3">
          Send a few photos through the <Link href="/estimate" className="text-green underline underline-offset-2">estimate form</Link>{" "}
          with your {c.name} address and Jaydin will come back with a written price, usually the same
          day. Regular mowing is priced per visit on a fixed weekday. Cleanups and one-time jobs get a
          flat price with hauling included. You pay the number you were quoted.
        </p>
      </section>

      <section className="mt-14 max-w-[72ch]">
        <h2 className="h3">Lawn Care Questions From {c.name}</h2>
        <div className="faq mt-4">
          {c.faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p className="mt-2 text-[0.94rem] text-mute-l">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {nearby.length > 0 && (
        <section className="mt-14">
          <h2 className="h3">Nearby Cities We Serve</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {nearby.map((n) => (
              <li key={n.slug}>
                <Link
                  href={`/areas/${n.slug}`}
                  className="block border border-line bg-white px-4 py-3 text-center font-semibold text-green hover:border-green"
                >
                  Lawn Care In {n.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-14 flex flex-wrap gap-4">
        <Link href="/estimate" className="btn btn-p">
          Get A Free Estimate In {c.name}
        </Link>
        <a href={`tel:${SITE.phoneE164}`} className="btn btn-ol">
          Call {SITE.phoneDisplay}
        </a>
      </div>
    </article>
  );
}
