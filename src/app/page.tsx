import Image from "next/image";
import Link from "next/link";
import BeforeAfter from "@/components/BeforeAfter";
import GoogleReviews from "@/components/GoogleReviews";
import ServiceArea from "@/components/ServiceArea";
import { SITE } from "@/data/site";
import { homepageServices } from "@/data/services";

export const metadata = {
  alternates: { canonical: "/" },
};

// Tells Google the site's name for the search result header. Without it Google
// guesses from the host, which is how results ended up labeled "Vercel".
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  name: SITE.shortName,
  alternateName: [SITE.name, "Green Line", "Greenline Lawn Care"],
  url: `${SITE.url}/`,
  publisher: { "@id": `${SITE.url}/#business` },
};

const WRAP = "mx-auto max-w-[1340px] px-[clamp(1.1rem,4.2vw,4rem)]";
const PAD = "py-[clamp(3.4rem,5.6vw,5.4rem)]";

const Check = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="h-[15px] w-[15px] flex-none text-lime-br" aria-hidden="true">
    <path d="M8 14.2 4.3 10.5l1.4-1.4L8 11.4l6.3-6.3 1.4 1.4z" />
  </svg>
);

const creds = [
  { t: "The Same Day Every Week", d: "Your yard gets a set weekday, so you always know when we are coming." },
  { t: "Edging And Cleanup Included", d: "Edging, trimming and a full blow-off come with every visit, never billed as extras." },
  { t: "Everything Hauled Away", d: "Clippings, branches and bags leave on our truck. Nothing is left at your curb." },
  { t: "Your Price The Same Day", d: "Send a few photos and your written quote usually comes back the same day." },
];

const steps = [
  { t: "Send Photos", d: "Four quick questions and a few pictures off your phone. No appointment, nobody walking your property." },
  { t: "Get A Price", d: "A per-visit price for regular service, or a flat price for a one-time job. In writing, usually same day." },
  { t: "Pick Your Day", d: "Regular customers get a set weekday, so the yard is cut the same day every week or every other week." },
  { t: "We Take It From There", d: "We show up, do the whole job including edging and blow-off, and text you if we spot something you should know about." },
];

const faqs = [
  { q: "Do you do gardening or just mowing?", a: "Both. Besides weekly mowing we handle the rest of the yard: hedge trimming, weed removal, mulch and rock, leaf and yard cleanups, gutters, new sod, seeding and full landscape redesigns. Most customers start with mowing and add the rest as it comes up." },
  { q: "What areas do you serve?", a: "We are based in Hayward and run regular routes in Hayward, Castro Valley, San Lorenzo, San Leandro, Union City, Fremont, Newark and Oakland. Bigger jobs outside those cities are quoted one at a time." },
  { q: "How fast will I hear back?", a: "Usually the same day. We are open 24 hours, so you can call or text any time, and a request sent late at night gets an answer first thing the next morning." },
  { q: "Do I need to be home?", a: "No. We can price most yards off photos, which is why the form asks for them. If yours is unusual enough that we need to see it in person, we'll say so and set up a time." },
  { q: "How often does my lawn need cutting?", a: "Weekly from about March through October while it's actively growing, then every other week once it slows down. We adjust as the season changes instead of holding you to one schedule year-round." },
  { q: "What happens to the clippings?", a: "Usually we mulch them back into the lawn, where they break down and feed it. If the grass got ahead of us, or it's a cleanup job, we bag it and take it with us." },
  { q: "Are you licensed and insured?", a: "Yes. We can send the paperwork over if you're a landlord or property manager and need it on file." },
  { q: "Can you work around a code or HOA deadline?", a: "Yes, and those jump the line. Put the date in your estimate request and we'll schedule around it." },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />

      {/* ══ HERO ══ */}
      <section className="relative flex min-h-[min(86vh,780px)] items-end overflow-hidden bg-forest">
        <Image
          src="/photos/hero-wide.jpg"
          alt="A concrete walkway running between two freshly cut and sharply edged lawns"
          fill
          priority
          sizes="100vw"
          quality={82}
          className="object-cover object-[50%_64%]"
        />
        <div className="hero-veil" aria-hidden="true" />
        <div className={`relative w-full ${WRAP} pb-[clamp(3rem,5vw,4.5rem)] pt-[clamp(6rem,10vw,8.5rem)]`}>
          <h1 className="h1 max-w-[17ch] text-white [text-wrap:balance]">Hayward Lawn Care And Gardening Service</h1>
          <p className="lead mt-5 max-w-[56ch] text-white/95">
            The best-looking yard on your street, without managing it yourself. Weekly lawn mowing,
            yard cleanups and gardening across Hayward, Castro Valley, San Leandro and nearby East
            Bay cities. Send a few photos and your written quote comes back the same day.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/estimate" className="btn btn-l">Get My Free Estimate</Link>
            <a href={`tel:${SITE.phoneE164}`} className="btn btn-o">Call {SITE.phoneDisplay}</a>
          </div>
          {/* These two sit on ONE line at every width. flex-nowrap plus
              whitespace-nowrap on each item; the type steps down on small
              phones rather than wrapping to a second row. */}
          <div className="mt-8 flex flex-nowrap items-center gap-x-4 text-[0.8rem] text-[#d8e2d4] sm:gap-x-7 sm:text-[0.95rem]">
            <span className="inline-flex flex-none items-center gap-1.5 whitespace-nowrap">
              <Check /> Free Written Quotes
            </span>
            <span className="inline-flex flex-none items-center gap-1.5 whitespace-nowrap">
              <Check /> Licensed &amp; Insured
            </span>
          </div>
        </div>
      </section>

      {/* ══ CREDENTIALS ══ */}
      <div className="border-b border-line bg-paper-2">
        <div className={`${WRAP} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`}>
          {creds.map((c, i) => (
            <div key={c.t} className={`border-line px-6 py-7 ${i < 3 ? "lg:border-r" : ""} ${i < 2 ? "sm:border-b lg:border-b-0" : ""} ${i % 2 === 0 ? "sm:border-r lg:border-r" : ""}`}>
              <div className="h4 mb-1">{c.t}</div>
              <p className="max-w-[32ch] text-[0.9rem] text-mute-l">{c.d}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ══ SERVICES ══ */}
      <section id="services" className={PAD}>
        <div className={WRAP}>
          <div className="mb-9 grid gap-3 lg:grid-cols-2 lg:items-end lg:gap-12">
            <div>
              <div className="rule" />
              <div className="kicker">Services</div>
              <h2 className="h2 mt-2 [text-wrap:balance]">Lawn Mowing, Cleanups And Gardening Services</h2>
            </div>
            <p className="text-mute-l [text-wrap:pretty] lg:max-w-[54ch] lg:justify-self-end">
              Everything your yard needs, from weekly mowing to seasonal cleanups, handled by one
              {" "}{SITE.baseCity}-based company on one schedule.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            {homepageServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex flex-col border border-line bg-white transition-shadow hover:shadow-[0_6px_28px_rgba(17,26,19,.10)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-forest-2">
                  <Image src={s.photo} alt={s.photoAlt} fill sizes="(min-width:1080px) 33vw, 50vw" className="object-cover saturate-[1.06]" />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-3.5 sm:p-6">
                  <h3 className="h3 [text-wrap:balance]">{s.name}</h3>
                  <p className="hidden text-[0.94rem] text-mute-l sm:block">{s.short}</p>
                  <span className="mt-auto pt-1 text-[0.85rem] font-bold text-green sm:pt-4 sm:text-[0.9rem]">
                    See Details <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 grid gap-5 border-t border-line pt-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <div className="h4">Also Available</div>
              {/* Six pills in an even grid (3 + 3, or 2 + 2 + 2 on phones) so
                  none is ever left alone on its own row. */}
              <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {[
                  ["Sod Installation", "/services/sod-installation"],
                  ["Lawn Seeding", "/services/grass-seeding"],
                  ["Landscape Design", "/services/landscape-design"],
                  ["Mulch And Rock", "/services/mulch-and-plantings"],
                  ["Tree Removal", "/services/tree-removal"],
                  ["Commercial Maintenance", "/services/commercial-maintenance"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="flex h-full min-h-[42px] items-center justify-center rounded-full border border-lime/60 bg-lime/10 px-4 py-1.5 text-center text-[0.92rem] font-semibold leading-tight text-forest transition-colors hover:border-green hover:bg-lime/25"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/services" className="btn btn-ol btn-inline">View All Services &rarr;</Link>
          </div>
        </div>
      </section>

      {/* ══ WHY GREEN LINE ══ */}
      <section className={`border-y border-line bg-paper-2 ${PAD}`}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start`}>
          <div>
            <div className="rule" />
            <div className="kicker">Why Green Line</div>
            <h2 className="h2 mt-2 [text-wrap:balance]">Why Hayward Homeowners Choose Green Line</h2>
            <div className="[&>p]:mt-4 [&>p]:max-w-[56ch]">
              <p>
                Your yard should be the reason neighbors slow down when they drive past. Not the
                reason you park in the garage and hope nobody looks.
              </p>
              <p>
                Green Line keeps yards in Hayward and the nearby East Bay cities looking their best
                all year on a schedule you never have to think about. We show up when we said we would, cut and edge to a
                standard the whole street can see, and haul every scrap off your property before we go.
              </p>
              <p>
                What that gets you is simple. A lawn that stays thick and green through a dry Bay
                Area summer. Clean lines along every walk, drive, and bed. A property you are glad
                to pull up to.
              </p>
              <p>
                No chasing anyone down. No wondering whether this is the week they show. No cleaning
                up after the crew that was supposed to clean up.
              </p>
            </div>

            {/* Proof for the copy above: real job photos of the edging and
                trimming the paragraph and the checklist promise. Each one
                opens its service page. */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
              {[
                {
                  href: "/services/mowing",
                  src: "/photos/job-edge-line.jpg",
                  alt: "Ground-level view of a crisp edge cut between a lawn and a sidewalk",
                  t: "Every Walk Edged",
                  d: "Included with every mow",
                },
                {
                  href: "/services/hedge-and-shrub",
                  src: "/photos/job-hedge-trim.jpg",
                  alt: "Hedge trimmer working along a tall street-side hedge",
                  t: "Hedges Kept In Shape",
                  d: "Trimmed on a set cadence",
                },
              ].map((p) => (
                <Link key={p.href} href={p.href} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-forest-2">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(min-width:1080px) 310px, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-2.5 h4 [text-wrap:balance]">{p.t}</div>
                  {/* Last word and arrow stay together so the arrow never
                      lands alone on its own line on narrow phones. */}
                  <p className="text-[0.88rem] text-mute-l">
                    {p.d.split(" ").slice(0, -1).join(" ")}{" "}
                    <span className="whitespace-nowrap">
                      {p.d.split(" ").slice(-1)[0]}{" "}
                      <span aria-hidden="true" className="inline-block font-bold text-green transition-transform group-hover:translate-x-1">&rarr;</span>
                    </span>
                  </p>
                </Link>
              ))}
            </div>

            <div className="mt-8 grid gap-6 border-t border-line pt-7 sm:grid-cols-2">
              {[
                ["Your Weekends Back", "Stop spending Saturday morning behind a mower. We handle it while you are doing something better."],
                ["Curb Appeal That Holds", "A property that shows well every day of the year, whether you are selling, renting, or simply living there."],
                ["One Number, One Person", "You deal with the owner directly. No dispatch line, no rotating crew, no explaining your yard twice."],
                ["Nothing Hidden", "Your quote is in writing before we start, and that is the number you pay."],
              ].map(([t, d]) => (
                <div key={t}>
                  <div className="h4">{t}</div>
                  <p className="mt-1 max-w-[34ch] text-[0.92rem] text-mute-l">{d}</p>
                </div>
              ))}
            </div>

            <Link href="/estimate" className="btn btn-p mt-8">Get My Free Estimate</Link>
          </div>

          <aside className="lg:sticky lg:top-28">
            <div className="border border-line bg-white">
              <div
                className="bg-black px-5 py-4 font-[family-name:var(--font-display)] text-[0.82rem] uppercase tracking-[0.09em] text-white"
                style={{ fontVariationSettings: '"wdth" 94, "wght" 700' }}
              >
                Included In Every Maintenance Visit
              </div>
              {[
                "Mow, cut to the right height for the season",
                "Edge every walk, drive, and curb line",
                "Trim fences, trees, and bed borders",
                "Blow down all hard surfaces",
                "Haul away every clipping and cutting",
                "Flag anything on the property you should know about",
              ].map((item, i, arr) => (
                <div key={item} className={`flex items-start justify-between gap-4 px-5 py-4 text-[0.95rem] ${i < arr.length - 1 ? "border-b border-line" : ""}`}>
                  <span>{item}</span>
                  <span className="mt-0.5 font-bold text-green" aria-hidden="true">&#10003;</span>
                </div>
              ))}
            </div>
            <p className="t-sm mt-3 text-mute-l">
              No add-on charges for edging, trimming, or clean-up. It is one price.
            </p>
          </aside>
        </div>
      </section>

      {/* ══ WORK ══ */}
      <section id="work" className={`dark ${PAD}`} style={{ background: "#000000" }}>
        <div className={WRAP}>
          <div className="mb-10">
            <div className="rule" />
            <div className="kicker">Our Work</div>
            <h2 className="h2 mt-2 text-white [text-wrap:balance]">Yard Cleanup And Gutter Cleaning, Before And After</h2>
          </div>

          <figure className="mt-8">
            <h3 className="h3 text-center text-white">Backyard Cleanup In One Visit</h3>
            <div className="mx-auto mt-5 max-w-[760px]">
              <BeforeAfter
                beforeSrc="/photos/slide-yard-before.jpg"
                afterSrc="/photos/slide-yard-after.jpg"
                beforeAlt="Backyard overgrown with tall dry grass around a storage shed"
                afterAlt="The same backyard cleared, with the brick path exposed"
              />
            </div>
            <figcaption className="mx-auto mt-4 max-w-[600px] text-center text-[0.95rem] text-mute-d">
              Knee-high and full of dry growth when we got there. Cut down, raked out, and hauled
              away the same day. Drag the handle to see it.
            </figcaption>
          </figure>

          <figure className="mt-14">
            <h3 className="h3 text-center text-white">Gutters Cleared Before The Rain</h3>
            <div className="mx-auto mt-5 grid max-w-[760px] grid-cols-1 gap-[2px] bg-black sm:grid-cols-2">
              <div className="relative">
                <span className="tag tag-b">Before</span>
                <Image src="/photos/pair-gutter-before.jpg" alt="Roof gutter packed with fallen leaves and needles" width={1100} height={1375} sizes="380px" className="aspect-[4/5] w-full object-cover" />
              </div>
              <div className="relative">
                <span className="tag tag-a" style={{ right: "auto", left: 0 }}>After</span>
                <Image src="/photos/pair-gutter-after.jpg" alt="A cleared gutter run" width={1100} height={1375} sizes="380px" className="aspect-[4/5] w-full object-cover" />
              </div>
            </div>
            <figcaption className="mx-auto mt-4 max-w-[600px] text-center text-[0.95rem] text-mute-d">
              Scooped by hand, downspouts flushed until they ran clear, and the ground underneath
              cleaned up.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ══ PROCESS ══ */}
      <section id="process" className={PAD}>
        <div className={WRAP}>
          <div className="mb-9 grid gap-3 lg:grid-cols-2 lg:items-end lg:gap-12">
            <div>
              <div className="rule" />
              <div className="kicker">How It Works</div>
              <h2 className="h2 mt-2 [text-wrap:balance]">How Our Lawn Service Works</h2>
            </div>
            <p className="text-mute-l [text-wrap:pretty] lg:max-w-[54ch] lg:justify-self-end">Most customers go from first message to scheduled service in under two business days.</p>
          </div>
          <div className="steps grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.t} className="step">
                <div className="h4">{s.t}</div>
                <p className="mt-1 text-[0.93rem] text-mute-l">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ REVIEWS ══ */}
      <section id="reviews" className={`border-y border-line bg-paper-2 ${PAD}`}>
        <div className={WRAP}>
          <div className="mb-9 grid gap-3 lg:grid-cols-2 lg:items-end lg:gap-12">
            <div>
              <div className="rule" />
              <div className="kicker">Reviews</div>
              <h2 className="h2 mt-2 [text-wrap:balance]">Lawn Care Reviews From East Bay Customers</h2>
            </div>
            <p className="text-mute-l [text-wrap:pretty] lg:max-w-[54ch] lg:justify-self-end">Straight from Google, word for word.</p>
          </div>
          <GoogleReviews mobileLimit={3} />
        </div>
      </section>

      {/* ══ PRICING ══ */}
      <section className={PAD}>
        <div className={WRAP}>
          <div className="mb-9 grid gap-3 lg:grid-cols-2 lg:items-end lg:gap-12">
            <div>
              <div className="rule" />
              <div className="kicker">Pricing</div>
              <h2 className="h2 mt-2 [text-wrap:balance]">Lawn Care Pricing In Hayward</h2>
            </div>
            <p className="text-mute-l [text-wrap:pretty] lg:max-w-[54ch] lg:justify-self-end">You get your price in writing before any work starts. That is the number you pay.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {[
              { t: "Regular Mowing", s: "Priced per visit, same day each week.", l: ["How big the lot is and how much of it is actually grass", "Weekly costs less per visit than every other week, because there's less growth to deal with each time", "Gates, slopes, and anything we have to work around", "Edging and blow-off are always included"] },
              { t: "One-Time Cleanups", s: "Flat price, quoted from photos.", l: ["How much material has to come out", "How long it's been since anyone touched it", "Hauling and dump fees are in the quote already", "Tell us if you're up against a code or HOA deadline"] },
              { t: "Commercial", s: "Monthly, on a set scope.", l: ["How much frontage and how often you need us", "Early visits so we're gone before you open", "Photos after each visit if you ask for them", "One person to call, not a dispatch line"] },
            ].map((c) => (
              <div key={c.t} className="border border-line bg-white p-6">
                <div className="h3">{c.t}</div>
                <p className="t-sm mt-1 text-mute-l">{c.s}</p>
                <ul className="mt-4 flex flex-col gap-2">
                  {c.l.map((li) => (
                    <li key={li} className="relative pl-5 text-[0.93rem] text-mute-l before:absolute before:left-0 before:top-[0.55em] before:h-[2px] before:w-2 before:bg-lime">
                      {li}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="t-sm mt-6 max-w-[70ch] text-mute-l">
            You get the price in writing before we start, and that&rsquo;s the price you pay unless the
            job changes and you okay it first.
          </p>
        </div>
      </section>

      {/* ══ SERVICE AREA ══ */}
      <section id="areas" className={`dark ${PAD}`} style={{ background: "#000000" }}>
        <ServiceArea />
      </section>

      {/* ══ FAQ ══ */}
      <section id="faq" className={PAD}>
        <div className={WRAP}>
          <div className="mb-9 grid gap-3 lg:grid-cols-2 lg:items-end lg:gap-12">
            <div>
              <div className="rule" />
              <div className="kicker">FAQ</div>
              <h2 className="h2 mt-2 [text-wrap:balance]">Lawn Care Questions From Hayward Homeowners</h2>
            </div>
            <p className="text-mute-l [text-wrap:pretty] lg:max-w-[54ch] lg:justify-self-end">
              Don&rsquo;t see your question? Call or text{" "}
              <a href={`tel:${SITE.phoneE164}`} className="font-semibold text-green underline-offset-4 hover:underline">
                {SITE.phoneDisplay}
              </a>{" "}
              and Jaydin will give you a straight answer.
            </p>
          </div>
          <div className="faq grid gap-x-12 lg:grid-cols-2">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p className="mt-2 max-w-[56ch] text-[0.94rem] text-mute-l">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section id="estimate" className={`relative overflow-hidden bg-forest ${PAD}`}>
        <Image src="/photos/hero-square.jpg" alt="" fill sizes="100vw" className="object-cover brightness-[.36] saturate-[1.1]" />
        <div className={`relative ${WRAP} grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto]`}>
          <div>
            <h2 className="h2 max-w-[19ch] text-white [text-wrap:balance]">Get A Free Lawn Care Estimate In Hayward</h2>
            <p className="lead mt-4 max-w-[52ch] text-white/90">
              Send a few photos of your property and your written quote comes back the same day.
              No cost, no obligation, and no pressure if the number is not right for you.
            </p>
          </div>
          <div className="flex min-w-[250px] flex-col gap-3">
            <Link href="/estimate" className="btn btn-l">Get My Free Estimate</Link>
            <a href={`tel:${SITE.phoneE164}`} className="btn btn-o">Call {SITE.phoneDisplay}</a>
            <p className="t-sm text-center text-[#c3d0bf]">
              {SITE.hours.label}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}