import Link from "next/link";
import type { ReactNode } from "react";

// Long-form content per service. Each lead names the service the way people
// search for it plus Hayward, and each body carries facts specific to the
// work so the pages are not interchangeable. The service page template adds
// a "service in Hayward and nearby cities" section with links to every city
// page, so the bodies do not repeat the city list.

export type ServiceContent = {
  lead: string;
  body: ReactNode;
  reviewId: string;
  faqs: { q: string; a: string }[];
  siblings: [string, string];
};

export const serviceContent: Record<string, ServiceContent> = {
  mowing: {
    lead: "Weekly and every-other-week lawn mowing in Hayward and nearby East Bay cities, cut at the right height on the same day each week, with edging and trimming included.",
    reviewId: "josiah-barbeau",
    siblings: ["weed-removal", "grass-seeding"],
    faqs: [
      {
        q: "How often should a lawn be mowed in Hayward?",
        a: "Weekly from roughly March through October, when tall fescue is actively growing, and every other week through the cooler months. The rule that matters is never removing more than a third of the blade in one cut, so frequency follows growth, not the calendar.",
      },
      {
        q: "What height do you cut at?",
        a: "Three to three and a half inches for tall fescue, which is what most East Bay lawns are. Taller blades shade the soil, which keeps roots cooler and cuts evaporation, so the lawn needs less water to stay green.",
      },
      {
        q: "Is edging included with lawn mowing?",
        a: "Yes, every visit. Walks, driveways and curb lines get a bladed edge, and fence lines, tree rings and bed borders get string-trimmed. It is never billed as an extra.",
      },
      {
        q: "Do you take the clippings?",
        a: "Usually we mulch them back in, where they break down fast and return nitrogen to the soil. If the lawn got long between visits and the clippings would clump, we collect them and haul them out.",
      },
    ],
    body: (
      <>
        <h2>What Every Lawn Mowing Visit Includes</h2>
        <p>
          Every visit is the full pass: the cut at the right height, string trimming along fences
          and beds, edging along walks and drives, and a blower pass so the hard surfaces are clean
          when we pull away. The mow is the fast part. The finish work is what makes a lawn look
          maintained instead of just shorter, and it is the first thing a rushed crew skips.
        </p>
        <h2>Why Cutting Height Matters For East Bay Lawns</h2>
        <p>
          Most lawns in Hayward and the surrounding cities are tall fescue, and tall fescue wants to
          be cut at three to three and a half inches. Cutting shorter to stretch the time between
          visits is the most common mistake in lawn care, and it backfires: short grass exposes the
          soil, dries faster, stresses the roots, and opens gaps that weeds move into within weeks.
          We follow the one-third rule on every cut. If a lawn has gotten long, we bring it down
          over two visits rather than scalping it in one.
        </p>
        <p>
          East Bay water agencies give the same advice in their lawn guidance: mow high so the
          blades shade the soil, mow often enough that only the top third comes off, and keep the
          mower blades sharp, because dull blades shred the grass tips and make a healthy lawn look
          brown. We sharpen ours on a schedule.
        </p>
        <h2>Edging And Trimming, Included</h2>
        <p>
          Stand at the curb of two houses, one with a lawn that was mowed and one that is being
          maintained. From thirty feet they look the same. The difference is at the boundary, where
          the grass meets the walk, the drive and the beds. A crisp vertical edge says someone is
          paying attention. Grass growing over sprinkler heads also blocks the spray, so parts of
          the lawn quietly stop getting water. We clear them on every visit.
        </p>
        <h2>Clean Equipment Between Yards</h2>
        <p>
          Bermuda grass spreads from house to house on uncleaned mower decks, and it is one of the
          hardest weeds to get back out of a fescue lawn once it is in. We clean our deck between
          properties. If your last gardener did not, that may be where those wiry patches came from.
        </p>
        <h2>Weekly, Every Other Week, Or One-Time</h2>
        <p>
          Weekly and every-other-week customers get a fixed weekday and a lower per-visit price.
          One-time cuts are welcome too, and if the lawn is badly overgrown we will quote it as a{" "}
          <Link href="/services/yard-cleanup">yard cleanup</Link> first so the price is honest
          about the work involved. Thin or patchy lawns usually need{" "}
          <Link href="/services/grass-seeding">overseeding</Link> more than they need more mowing.
        </p>
      </>
    ),
  },

  "yard-cleanup": {
    lead: "One-time yard cleanups in Hayward and the East Bay: overgrowth cut down, weeds cleared, beds reset, and every load hauled away, usually in a single visit.",
    reviewId: "operations-llc",
    siblings: ["leaf-cleanup", "weed-removal"],
    faqs: [
      {
        q: "How much does a yard cleanup cost?",
        a: "It depends on volume: how much growth has to come out and how much debris has to leave. We quote most cleanups from photos as a flat price, with hauling and dump fees already included. Send photos through the estimate form and you will usually get a number the same day.",
      },
      {
        q: "Do you haul the debris away?",
        a: "Yes. Green waste is loaded out and disposed of properly, and the property is blown clean before we leave. A cleanup that leaves piles at the curb is half a cleanup.",
      },
      {
        q: "Can you work to a deadline for a sale, a move-out or a notice?",
        a: "Yes, and those jobs get priority. Put the date in the estimate form notes and we will schedule around it.",
      },
    ],
    body: (
      <>
        <h2>What A Yard Cleanup Covers</h2>
        <p>
          Cutting down overgrowth, clearing weeds from beds and fence lines, cutting back shrubs
          that have gone shapeless, raking out built-up leaves and debris, re-establishing the
          edges, and hauling everything off. The goal is a property that looks reset, not trimmed
          around the problem. You can see one of these in the before and after on{" "}
          <Link href="/">our homepage</Link>: knee-high dry growth around a shed, cleared to the
          brick path the same day.
        </p>
        <h2>Side Yards And Forgotten Corners</h2>
        <p>
          The jobs we see most are not front lawns. They are side yards, the strip between the
          house and the fence that nobody walks through, where weeds go chest-high after one wet
          Bay Area winter. One season of neglect there looks like five. Those spaces come back in a
          single visit, and they stay back if you put them on a{" "}
          <Link href="/services/mowing">regular mowing schedule</Link> afterward.
        </p>
        <h2>Cleanups For Selling, Renting And Move-Outs</h2>
        <p>
          Curb appeal is the cheapest work you can do on a listing, and landlords between tenants
          need the yard turned around on a date, not a window. We work to deadlines and send finish
          photos when the job is done, so an owner or agent who is not on site can see it.
        </p>
      </>
    ),
  },

  "leaf-cleanup": {
    lead: "Leaf cleanup in Hayward and nearby East Bay cities: leaves cleared from lawns, beds, patios, gutters and side yards, then bagged and hauled away.",
    reviewId: "salvador-moreno",
    siblings: ["gutter-cleaning", "yard-cleanup"],
    faqs: [
      {
        q: "When is leaf season in the East Bay?",
        a: "Most street and yard trees here drop from late October through January, with sycamores, sweetgums and Chinese pistache usually last. Properties under big trees often need two or three cleanups across the season rather than one.",
      },
      {
        q: "Is it bad to leave leaves on the lawn?",
        a: "A light scatter is fine and can be mulched in by the mower. A full layer is not: it blocks light, holds moisture against the grass and leaves dead, matted patches by spring. Leaves left on walks and driveways also get slick once the rain starts.",
      },
      {
        q: "Do you take the leaves with you?",
        a: "Yes. Everything is bagged or loaded and hauled off, so you are not left waiting on the green cart for three weeks.",
      },
    ],
    body: (
      <>
        <h2>What A Leaf Cleanup Includes</h2>
        <p>
          Leaves raked and blown out of the lawn, pulled from under shrubs and out of beds, cleared
          off patios, walks, driveways and decks, and cleaned out of the side yards and corners where
          they pile up against fences. Everything leaves on our truck. If your gutters are full too,
          we can do <Link href="/services/gutter-cleaning">gutter cleaning</Link> on the same visit
          so the ground does not refill from the roof the next windy day.
        </p>
        <h2>Why Leaves Hurt A Lawn</h2>
        <p>
          A thick layer of wet leaves over winter does more damage than it looks like. Grass under
          it gets no light, the crowns stay wet, and by spring you have yellow, matted patches that
          need <Link href="/services/grass-seeding">overseeding</Link> to come back. Clearing the
          lawn once or twice through the season is far cheaper than repairing it in April.
        </p>
        <h2>Leaves In Beds, Drains And Walkways</h2>
        <p>
          A little leaf litter in beds is fine and feeds the soil. Deep piles against the house hold
          moisture and give pests cover, and leaves washed into the street block storm drains. Once
          the rains start, wet leaves on a front walk are a real slip hazard. We clear the spots that
          matter and leave the property looking finished, not just raked.
        </p>
        <h2>One-Time Or Through The Season</h2>
        <p>
          Some yards need one cleanup after the trees are bare. Yards under large trees usually need
          a visit in November and another in January. If you are already on{" "}
          <Link href="/services/mowing">regular lawn mowing</Link>, we fold leaf clearing into
          those visits through the fall.
        </p>
      </>
    ),
  },

  "gutter-cleaning": {
    lead: "Gutter cleaning in Hayward and the East Bay before the winter rains: every run scooped by hand, downspouts flushed, and the ground underneath cleaned up.",
    reviewId: "salvador-moreno",
    siblings: ["leaf-cleanup", "yard-cleanup"],
    faqs: [
      {
        q: "When should gutters be cleaned in the Bay Area?",
        a: "Late fall, after the trees have dropped and before the winter rains arrive in earnest. Properties under heavy trees often need a second pass in January. A clogged gutter overflows straight down the siding and into the foundation line.",
      },
      {
        q: "Do you flush the downspouts?",
        a: "Yes. Scooping the gutter and leaving a packed downspout is the most common shortcut in this work, and it means the system still fails in the first storm. Every downspout gets flushed and confirmed flowing.",
      },
      {
        q: "What happens to the debris?",
        a: "It comes down in buckets, not over the side, and it leaves with us. The beds and walks under the gutter line are cleaned before we go.",
      },
    ],
    body: (
      <>
        <h2>Why A Lawn Care Company Cleans Gutters</h2>
        <p>
          Because the failure shows up in the landscape. An overflowing gutter carves out bed mulch,
          drowns the plants under the drip line, and dumps a winter&rsquo;s worth of roof grit into
          the lawn edge. Keeping the gutters clear is part of keeping the ground under them
          maintained, and we are usually already there for the{" "}
          <Link href="/services/leaf-cleanup">leaf cleanup</Link>.
        </p>
        <h2>What A Gutter Cleaning Visit Includes</h2>
        <p>
          Every run scooped clean by hand, every downspout flushed with water and confirmed flowing,
          debris bucketed down rather than flicked over the side, and the ground beneath cleaned up
          completely. As one of our customers put it after a gutter visit: everything cleaned out
          thoroughly, and the area left clean before we left. That is the standard.
        </p>
      </>
    ),
  },

  "hedge-and-shrub": {
    lead: "Hedge trimming and shrub pruning in Hayward and nearby East Bay cities, timed to each plant, with every trimming raked up and hauled away.",
    reviewId: "geraldine-brown",
    siblings: ["yard-cleanup", "tree-removal"],
    faqs: [
      {
        q: "How often should hedges be trimmed?",
        a: "Fast growers like privet want two to four trims a season. Slower shrubs may need one or two. The honest answer depends on the plant, and we will tell you the cadence for what you actually have rather than selling a schedule.",
      },
      {
        q: "Can a badly overgrown hedge be saved?",
        a: "Often, but not always in one pass. Shearing years of growth off at once can expose the bare interior, because most hedge species only hold leaves on the outer shell. The right fix is staged reduction, and we will tell you up front if that is what yours needs.",
      },
      {
        q: "Do you clean up the trimmings?",
        a: "Completely. Trimmings are raked, loaded and hauled, and the beds and walks are blown clean. The hedge should be the only evidence we were there.",
      },
    ],
    body: (
      <>
        <h2>Regular Hedge Trimming Keeps The Shape</h2>
        <p>
          A hedge holds its shape the way a lawn holds its edge: through regular, moderate work.
          Most common hedge species carry their foliage in a thin outer shell over bare wood, so the
          shape you see is only a few inches deep. Trimmed regularly, that shell stays dense and the
          line stays crisp. Left for a year and then sheared hard, the cut goes past the shell into
          bare interior, and the hedge looks worse than before it was touched.
        </p>
        <h2>Shrub Pruning Timed To The Plant</h2>
        <p>
          We trim to the plant, not to a truck schedule. Spring-flowering shrubs get shaped after
          they bloom so next year&rsquo;s flowers are not cut off. Fast hedges get more passes, slow
          ones fewer. If a shrub is the wrong plant for the spot and no amount of trimming will make
          it right, we will say so instead of billing you to fight it forever, and we can replace it
          as part of a <Link href="/services/landscape-design">landscape refresh</Link>.
        </p>
      </>
    ),
  },

  "weed-removal": {
    lead: "Weed removal in Hayward and the East Bay for beds, fence lines, driveway cracks and curb strips, with roots out where the species allows.",
    reviewId: "geraldine-brown",
    siblings: ["mulch-and-plantings", "yard-cleanup"],
    faqs: [
      {
        q: "Do you pull weeds or spray them?",
        a: "Mostly mechanical: pulled, cut and cleared, with roots out where the species allows it. Where a treatment makes sense we will tell you what we would use and why before anything is applied, and you decide.",
      },
      {
        q: "Why do the weeds keep coming back?",
        a: "Usually because the conditions that let them in are still there: bare soil, an unmaintained bed edge, or turf cut too short. Removal without maintenance is a rental, not a purchase. We will tell you which one you are buying.",
      },
      {
        q: "When is the best time for weed control in the Bay Area?",
        a: "Late winter. Pre-emergent timing is roughly February here, before the spring flush germinates. After that it is hand work, and the longer it waits the more of it there is.",
      },
    ],
    body: (
      <>
        <h2>Where Weeds Actually Grow</h2>
        <p>
          Not the middle of the lawn. They live at the boundaries: bed edges, fence lines, sidewalk
          cracks, driveway seams, and the curb strip between the walk and the street that belongs to
          you but feels like it belongs to nobody. That strip is also the most visible piece of your
          frontage from the street, which is why a weedy one drags down a property that is otherwise
          fine.
        </p>
        <h2>Weed Removal, Honestly</h2>
        <p>
          We clear beds and lines mechanically and get roots where the species allows. What we will
          not do is promise a one-time visit makes weeds permanent history, because it does not.
          Weeds are a symptom of open ground. The lasting fix is dense turf cut at the right height,
          maintained edges, and covered bed soil, which is why we often pair removal with{" "}
          <Link href="/services/mulch-and-plantings">fresh mulch</Link>. We do the removal, and we
          tell you plainly what keeps it from being an annual purchase.
        </p>
      </>
    ),
  },

  "sod-installation": {
    lead: "Sod installation in Hayward and nearby East Bay cities: the old lawn stripped out, soil prepped and graded, new sod laid tight and rolled, for a finished lawn in a day.",
    reviewId: "ryan-dunahoe",
    siblings: ["grass-seeding", "landscape-design"],
    faqs: [
      {
        q: "When is the best time to lay sod in the East Bay?",
        a: "Fall and spring, when it is mild and the new roots establish fastest with the least water. Sod can go down most of the year here, but a midsummer install needs a lot more watering for the first few weeks to take.",
      },
      {
        q: "How soon can I walk on or mow new sod?",
        a: "Keep foot traffic light for the first two weeks. The first mow is usually two to three weeks in, once you tug a corner and it is rooted down. We cut it high on that first pass.",
      },
      {
        q: "Should I choose sod or seed?",
        a: "Sod costs more but gives you a finished lawn the same day and holds up to kids and dogs sooner. Seed is cheaper and works well for overseeding a thin lawn or for a new lawn sown in the fall. We will tell you which fits your yard and timeline.",
      },
    ],
    body: (
      <>
        <h2>What Sod Installation Includes</h2>
        <p>
          The old lawn and weeds come out first, usually with a sod cutter so the roots go with
          them. The soil gets loosened, amended where it needs it, and graded so water drains away
          from the house instead of toward it. Then the new sod is laid with tight, staggered seams,
          cut cleanly around beds and walks, and rolled so the roots touch the soil. We haul away
          everything we remove.
        </p>
        <h2>Prep Is What Makes Sod Last</h2>
        <p>
          New sod rolled onto hard, unprepared ground looks great for a month and then struggles,
          because the roots cannot get down into compacted soil. Most of the work in a sod job is
          underneath it: removing the old turf, breaking up the soil, and getting the grade right.
          It is also the part that separates a lawn that lasts from one that needs replacing in two
          years.
        </p>
        <h2>The First Few Weeks</h2>
        <p>
          New sod needs water every day at first, then deeper and less often as it roots in. We
          walk you through the watering schedule and check your sprinkler coverage before we leave,
          because dry corners are where new sod fails. Once it is established, a{" "}
          <Link href="/services/mowing">regular mowing schedule</Link> at the right height keeps it
          thick.
        </p>
        <h2>Thinking About Less Lawn Instead?</h2>
        <p>
          If you are replacing a lawn mainly because it is hard to keep green, it is worth looking
          at a water-wise <Link href="/services/landscape-design">landscape design</Link> for part
          of the yard. Hayward and the local water districts offer rebates for converting lawn, and
          we can help you weigh the two.
        </p>
      </>
    ),
  },

  "grass-seeding": {
    lead: "Lawn seeding and overseeding in Hayward and the East Bay for thin, patchy and worn-out lawns, timed to the season so the grass fills in instead of the weeds.",
    reviewId: "josiah-barbeau",
    siblings: ["sod-installation", "mowing"],
    faqs: [
      {
        q: "When is the best time to seed a lawn in the Bay Area?",
        a: "Early fall, roughly September through October. The soil is still warm enough for fast germination and the cooler weather and first rains carry the seedlings through. Early spring is the second choice. Seeding in summer heat mostly feeds the birds.",
      },
      {
        q: "What is the difference between seeding and overseeding?",
        a: "Seeding starts a lawn on bare, prepared soil. Overseeding spreads seed over an existing lawn to thicken it and fill in thin spots without tearing it out.",
      },
      {
        q: "Will seed fix the bermuda grass in my lawn?",
        a: "No. Bermuda spreads by runners and will keep coming back through new fescue seed. It has to be dealt with on its own first, and we will tell you honestly what that takes before you pay for seed.",
      },
    ],
    body: (
      <>
        <h2>Why Lawns Get Thin</h2>
        <p>
          Most thin lawns in Hayward and the surrounding cities got that way from being cut too
          short, a dry summer, shade from a tree that grew, or heavy foot traffic. Tall fescue, the
          grass in most East Bay lawns, does not spread much on its own, so once it thins out it
          stays thin. Weeds move into the gaps. Overseeding puts new grass back into those gaps
          before the weeds claim them.
        </p>
        <h2>How We Overseed A Lawn</h2>
        <p>
          The lawn gets mowed low, raked or dethatched so seed can reach the soil, and aerated where
          it is compacted. Seed matched to your sun and shade goes down at the right rate, followed
          by a thin layer of topdressing to hold moisture. Then the important part: keeping the
          seed damp for the first two to three weeks. We set you up with a watering plan that fits
          your sprinklers.
        </p>
        <h2>New Lawns From Seed</h2>
        <p>
          For a bare yard, seeding a whole new lawn is the cheaper option compared to{" "}
          <Link href="/services/sod-installation">sod installation</Link>. It takes longer to fill
          in and needs to be sown in the right window, but a fall-seeded lawn is usually thick by
          the next spring. Once it is up, cutting it at the right height on a{" "}
          <Link href="/services/mowing">regular mowing schedule</Link> keeps it that way.
        </p>
      </>
    ),
  },

  "landscape-design": {
    lead: "Landscape design and installation in Hayward and nearby East Bay cities: new beds, rock and mulch, stepping stones, and water-wise plants that suit the local climate.",
    reviewId: "geraldine-brown",
    siblings: ["mulch-and-plantings", "sod-installation"],
    faqs: [
      {
        q: "Can I get a rebate for replacing my lawn in Hayward?",
        a: "Often, yes. The City of Hayward runs a Lawn Conversion Rebate for Hayward water customers, with a maximum of $1,000 for single-family homes in its July 2026 to June 2027 program. You have to apply and pass a pre-conversion inspection before you start, so check the city's current terms first. Customers on EBMUD or ACWD water have their own rebate programs.",
      },
      {
        q: "What plants do well in Hayward yards?",
        a: "Mediterranean and California native plants that handle dry summers: salvias, manzanita, ceanothus, California fuchsia, lavender and ornamental grasses, on drip irrigation under mulch. We pick plants for your sun, soil and how much care you want to give them.",
      },
      {
        q: "Do you handle the installation too?",
        a: "Yes. We design it and build it: clearing the old landscape, shaping beds, installing rock, mulch, stepping stones and plants, and setting up the watering.",
      },
    ],
    body: (
      <>
        <h2>What A Landscape Redesign Includes</h2>
        <p>
          We start from photos and a walk-through of what you want the yard to do: less lawn to
          mow, lower water bills, a cleaner look from the street, or a backyard you can actually
          use. Then we lay out new beds, paths and plantings, clear out what is not working, and
          install the new landscape, including decorative rock, fresh mulch, stepping stones,
          border edging and plants.
        </p>
        <h2>Water-Wise Landscapes And Lawn Conversions</h2>
        <p>
          Lawns are often the thirstiest part of a property, and a lot of East Bay homeowners are
          replacing some or all of theirs with low-water plants on drip irrigation. The City of
          Hayward offers a Lawn Conversion Rebate for its water customers, with a $1,000 maximum for
          single-family homes in the current program, and it requires approval and a city
          inspection before work begins. Homes in Castro Valley, San Leandro and San Lorenzo are on
          EBMUD, and homes in Union City, Fremont and Newark are on ACWD, and both run their own
          lawn conversion rebates. We can design to the rebate requirements so you do not lose it
          on a technicality.
        </p>
        <h2>Designs That Stay Easy To Maintain</h2>
        <p>
          A design is only good if it still looks good in two years. We favor plants that fit the
          space at full size, so they do not need constant cutting back, and beds with a clean
          border and a thick layer of mulch, which is the cheapest{" "}
          <Link href="/services/weed-removal">weed control</Link> there is. If you want us to keep
          it up afterward, it fits right into a regular maintenance visit.
        </p>
      </>
    ),
  },

  "mulch-and-plantings": {
    lead: "Mulch and decorative rock installation in Hayward and the East Bay, with replacement plants and a clean bed border that keeps weeds out and water in.",
    reviewId: "geraldine-brown",
    siblings: ["weed-removal", "landscape-design"],
    faqs: [
      {
        q: "How often should mulch be replaced?",
        a: "Once a year for most beds, usually in spring. It breaks down and feeds the soil, which is the point, so it needs topping up rather than replacing outright.",
      },
      {
        q: "Does mulch really cut down on weeds?",
        a: "A lot, yes. Two to three inches over clean soil blocks most weed seeds from getting the light they need. It is cheaper and safer than spraying, which is why we suggest it first.",
      },
      {
        q: "Should I use mulch or rock?",
        a: "Mulch feeds the soil and keeps it cooler, so it is better around plants. Rock lasts longer and suits low-traffic areas, side yards and modern front yards. Plenty of yards use both. Send a photo and we will tell you what fits.",
      },
    ],
    body: (
      <>
        <h2>What Mulch And Rock Installation Includes</h2>
        <p>
          We clear out what is dead, pull the weeds, define the bed border, lay fresh mulch or
          decorative rock at the right depth, and put in replacement plants where there are gaps.
          Stepping stones and small edging go in at the same time if you want them.
        </p>
        <h2>Why Fresh Mulch Is Worth It</h2>
        <p>
          A bed with a clean border and a couple of inches of mulch is the cheapest weed control
          you can buy. It blocks the light weed seeds need, holds water in through the dry months,
          and keeps grass from creeping in from the lawn side. We would rather set a bed up properly
          than come back and pull the same weeds four times a year, and it works out cheaper for
          you too.
        </p>
        <p>
          If you are already on <Link href="/services/mowing">regular lawn mowing</Link> we usually
          fold this into a visit rather than making a separate trip. For a bigger change than fresh
          beds, see <Link href="/services/landscape-design">landscape design</Link>.
        </p>
      </>
    ),
  },

  "tree-removal": {
    lead: "Tree removal in Hayward and nearby East Bay cities: we check the city's protected-tree rules first, then cut the tree down, clean up and haul everything away.",
    reviewId: "operations-llc",
    siblings: ["hedge-and-shrub", "yard-cleanup"],
    faqs: [
      {
        q: "Do I need a permit to remove a tree in Hayward?",
        a: "Only for a protected tree. Under Hayward's Tree Preservation Ordinance, that includes trees the city required to be planted or kept when the property was developed, and certain California native trees above a minimum trunk size. Removing one needs a city Tree Removal Permit and usually a replacement tree. We check before we cut.",
      },
      {
        q: "What about the tree between the sidewalk and the street?",
        a: "In Hayward that is usually a city street tree, and the city's landscape maintenance division handles requests to remove or prune it. In unincorporated Castro Valley and San Lorenzo, trees in the county right-of-way fall under Alameda County Public Works.",
      },
      {
        q: "Do you remove the stump?",
        a: "Tell us when you request the quote. We will cut it as low as practical, and stump removal or grinding is quoted separately so you can decide whether you need it.",
      },
    ],
    body: (
      <>
        <h2>What Tree Removal Includes</h2>
        <p>
          We take the tree down in sections, cut it into manageable pieces, and haul away the trunk,
          branches and debris. The area around it gets raked and blown clean, so the only sign we
          were there is the open space where the tree was. If a removal needs a crane or a certified
          arborist because of its size or what is underneath it, we will tell you that from the
          photos instead of taking a job we should not.
        </p>
        <h2>Hayward&rsquo;s Protected Tree Rules</h2>
        <p>
          Hayward has a Tree Preservation Ordinance, updated in 2025, and removing a protected tree
          without a permit can mean a fine and a required replacement. On most single-family lots
          the protected trees are ones planted or preserved as a condition of the home being built,
          plus certain California native trees above a minimum size. Street trees between the curb
          and sidewalk belong to the city. We look at the species, size and location before
          quoting, and if a permit is needed we tell you what the city will ask for.
        </p>
        <h2>When To Remove A Tree</h2>
        <p>
          Dead or dying trees, trees leaning toward the house, roots lifting a driveway or patio,
          and trees planted too close to a foundation are the common reasons. If the problem is
          only size or shape, trimming may be enough, and we will say so. For hedges and shrubs
          rather than trees, see <Link href="/services/hedge-and-shrub">hedge trimming</Link>.
        </p>
      </>
    ),
  },

  "commercial-maintenance": {
    lead: "Commercial landscape maintenance in Hayward and the East Bay for storefronts, offices, sign islands and parking strips, on a set schedule with early service windows.",
    reviewId: "operations-llc",
    siblings: ["mowing", "yard-cleanup"],
    faqs: [
      {
        q: "Can you service the property before we open?",
        a: "Yes. Early service windows are available Monday through Friday so the work is done before customers arrive and the crew is never in the way of your business.",
      },
      {
        q: "Do you handle small commercial properties?",
        a: "They are our specialty. A sign island, a parking strip, a storefront frontage: small scopes that big commercial landscapers will not price honestly and that make an outsized difference to how a business looks from the street.",
      },
      {
        q: "Can we get documentation for the owner or property manager?",
        a: "Yes. Scheduled service with completion photos on request, plus a certificate of insurance and W-9 for your files, so a manager or owner who is not on site can see the property is being kept.",
      },
    ],
    body: (
      <>
        <h2>Small Commercial Properties Done Right</h2>
        <p>
          Every commercial corridor has them: the little planted island under the road sign, the
          strip between the parking lot and the sidewalk, the frontage nobody owns day to day. When
          they go to weeds, the business behind them looks closed even when it is open. One of the
          jobs in <Link href="/work">our gallery</Link> is exactly this: a sign island on a busy
          corner, overgrown and littered, brought back to clean cut grass in one visit.
        </p>
        <h2>Scheduled Commercial Lawn Care</h2>
        <p>
          Commercial upkeep works when it is on a calendar. We set a cadence, show up on the day,
          and the property never gets the chance to slip. Mowing, edging, weed control, hedge
          trimming, litter pickup and seasonal{" "}
          <Link href="/services/leaf-cleanup">leaf cleanup</Link> all fit into one monthly scope.
          For property managers, that is one line item and zero phone calls.
        </p>
      </>
    ),
  },
};
