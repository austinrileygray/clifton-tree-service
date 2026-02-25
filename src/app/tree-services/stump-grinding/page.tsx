import type { Metadata } from "next";
import Link from "next/link";
import { InternalHero } from "@/components/InternalHero";
import { ProcessCards } from "@/components/ProcessCards";
import { CTACard } from "@/components/CTACard";
import { Button } from "@/components/Button";
import { FAQAccordion, FAQSchema } from "@/components/FAQAccordion";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Stump Grinding & Removal Leavenworth WA",
  description:
    "Professional stump grinding and removal in Leavenworth, WA. Reclaim your yard, prevent regrowth, and eliminate trip hazards. Fast, affordable stump removal from Clifton Tree Service.",
  alternates: {
    canonical: `${BUSINESS.url}/tree-services/stump-grinding`,
  },
};

const faqs = [
  {
    question: "How much does stump grinding cost in Leavenworth?",
    answer:
      "Stump grinding costs depend on the size of the stump, the number of stumps, access to the location, and root complexity. Small stumps are less expensive, while large stumps from old-growth trees take more time and effort. We provide free estimates so you know the exact cost before we start.",
  },
  {
    question: "What is the difference between stump grinding and stump removal?",
    answer:
      "Stump grinding uses a machine to chip the stump into small pieces below ground level. The roots are left in place and decompose naturally over time. Full stump removal involves digging out the entire stump and root ball, which disturbs more of the surrounding area. Grinding is the most common method because it is faster, less expensive, and less disruptive to your yard.",
  },
  {
    question: "How deep does the stump grinder go?",
    answer:
      "We typically grind stumps 6 to 12 inches below ground level. This is deep enough for planting grass, landscaping, or other ground cover. If you plan to plant a new tree in the same spot or need deeper grinding for a building project, we can go deeper. Just let us know your plans.",
  },
  {
    question: "What happens to the wood chips from stump grinding?",
    answer:
      "Stump grinding produces a pile of wood chips and soil mixed together. We can leave the chips on site for you to use as mulch or fill, or we can haul them away. Many homeowners use the chips to fill the hole and then cover with topsoil and grass seed.",
  },
  {
    question: "Can you grind a stump near my house or fence?",
    answer:
      "Yes. Our equipment can handle stumps in tight spaces near houses, fences, driveways, and landscaping. We take care to protect surrounding surfaces and structures during the grinding process.",
  },
  {
    question: "Will the stump grow back after grinding?",
    answer:
      "Some species, like cottonwood or willow, can send up new shoots from remaining roots. However, because grinding removes the main stump well below ground level, regrowth is uncommon. If sprouts do appear, they are easy to treat. We can advise you on the best approach for your specific tree species.",
  },
  {
    question: "Should I remove a stump or just leave it?",
    answer:
      "Leaving a stump has several downsides. It can attract insects like carpenter ants and termites. It takes up space in your yard. It can be a trip hazard. And it can send up unwanted sprouts. Grinding the stump solves all of these problems and lets you use the space for something else.",
  },
];

export default function StumpGrindingPage() {
  return (
    <>
      <FAQSchema items={faqs} />

      <InternalHero
        eyebrow="Stump Grinding"
        title="Professional Stump Grinding in Leavenworth, WA"
        description="Get rid of unsightly stumps and reclaim your yard. Clifton Tree Service provides fast, affordable stump grinding for homes and businesses in Leavenworth, Lake Wenatchee, Plain, Cashmere, and throughout Chelan County."
        image="/images/stump-grinding_1.avif"
        imageAlt="Stump grinding service in Leavenworth WA by Clifton Tree Service"
        breadcrumbs={[
          { label: "Tree Services", href: "/tree-services" },
          { label: "Stump Grinding" },
        ]}
      >
        <div className="mt-6">
          <Button href="/contact">Get a Free Estimate</Button>
        </div>
      </InternalHero>

      {/* Main Content */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          <h2 className="mb-6">Stump Grinding and Removal Services</h2>
          <p className="text-dark/80 leading-relaxed">
            After a tree comes down, the stump stays behind. It sits in your yard taking
            up space, attracting bugs, and getting in the way. Stumps are trip hazards.
            They make mowing difficult. They look bad. And some will even sprout new
            growth that you have to deal with year after year.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Stump grinding is the fastest, most affordable way to solve the problem.
            Clifton Tree Service uses professional stump grinding equipment to chip the
            stump below ground level. Once we are done, you can fill the area with soil,
            plant grass or landscaping, or use the space however you want. It is like the
            stump was never there.
          </p>

          <h3 className="mt-10 mb-4">How Stump Grinding Works</h3>
          <p className="text-dark/80 leading-relaxed">
            Stump grinding uses a powerful machine with a spinning cutting wheel. The
            wheel has carbide teeth that chip away at the wood, turning the stump into
            small pieces of mulch and sawdust. We work the grinder back and forth across
            the stump until it is ground down well below ground level, usually 6 to 12
            inches deep.
          </p>
          <p className="text-dark/80 leading-relaxed">
            The process is much faster than digging out a stump by hand or with an
            excavator. Most residential stumps take 30 minutes to an hour depending on
            size. The equipment is designed to work in tight spaces, so we can grind
            stumps near houses, fences, driveways, and other structures without causing
            damage.
          </p>
          <p className="text-dark/80 leading-relaxed">
            After grinding, you are left with a hole filled with wood chips and soil.
            Many homeowners use this material as mulch or simply top it off with fresh
            soil and grass seed. If you prefer, we can haul the chips away and fill the
            hole for you.
          </p>

          <h3 className="mt-10 mb-4">Why Remove a Stump?</h3>
          <p className="text-dark/80 leading-relaxed">
            Some people think they can just leave a stump and let it rot away on its own.
            While stumps do eventually decompose, it can take 10 years or more for a
            large stump to break down. In the meantime, you deal with several problems:
          </p>
          <ul className="list-disc pl-6 mb-6 text-dark/80 leading-relaxed space-y-2">
            <li>
              <strong>Pests and insects.</strong> Rotting stumps attract carpenter ants,
              termites, beetles, and other wood-boring insects. These pests can spread to
              nearby trees or even your home.
            </li>
            <li>
              <strong>Trip hazards.</strong> Stumps in your yard, especially those hidden
              by grass or snow, are a safety hazard for family members, guests, and anyone
              working on your property.
            </li>
            <li>
              <strong>New growth.</strong> Many species send up shoots from the roots or
              remaining stump. These sprouts grow back repeatedly and are annoying to deal
              with.
            </li>
            <li>
              <strong>Property value.</strong> Stumps make your yard look unkempt. If you
              are selling your home, stumps can lower curb appeal and property value.
            </li>
            <li>
              <strong>Lawn care.</strong> Mowing around stumps is a hassle. Stumps can
              damage mower blades and create uneven areas in your lawn.
            </li>
          </ul>

          <h3 className="mt-10 mb-4">Stump Grinding After Tree Removal</h3>
          <p className="text-dark/80 leading-relaxed">
            If you are having a tree removed by Clifton Tree Service, we can grind the
            stump at the same time. This is the most convenient and cost-effective
            approach because our equipment and crew are already on site. Many of our{" "}
            <Link href="/tree-services/tree-removal">tree removal</Link> clients add
            stump grinding to their project.
          </p>
          <p className="text-dark/80 leading-relaxed">
            We also grind stumps from trees that were removed in the past. If you have
            old stumps on your property that you have been meaning to deal with, now is a
            great time. We handle single stumps and large batches. The more stumps we
            grind in one visit, the better the value for you.
          </p>

          <h3 className="mt-10 mb-4">Stump Grinding for Landscaping and Building Projects</h3>
          <p className="text-dark/80 leading-relaxed">
            If you are planning a landscaping project, building an addition, or putting
            in a new driveway, old stumps can be in the way. We work with homeowners,
            contractors, and landscapers throughout the Leavenworth area to remove stumps
            before construction or planting begins.
          </p>
          <p className="text-dark/80 leading-relaxed">
            For building projects that require deeper grinding or root removal, we can
            accommodate that. Just let us know your plans so we can provide the right
            service for your needs. We also offer{" "}
            <Link href="/tree-services/lot-clearing">lot clearing</Link> for properties
            that need more extensive preparation.
          </p>

          <h3 className="mt-10 mb-4">Serving All of Chelan County</h3>
          <p className="text-dark/80 leading-relaxed">
            Clifton Tree Service provides stump grinding throughout Leavenworth, Lake
            Wenatchee, Plain, Cashmere, Wenatchee, Peshastin, Dryden, and the rest of
            Chelan County. We bring the equipment to you, get the job done quickly, and
            leave your property clean.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Call us at <a href={BUSINESS.phoneHref}>{BUSINESS.phoneFormatted}</a> or{" "}
            <Link href="/contact">request a free estimate online</Link>. We will come
            out, look at your stumps, and give you a clear price for the work.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact">Get a Free Estimate</Button>
          </div>

          <h3 className="mt-10 mb-4">Related Services</h3>
          <p className="text-dark/80 leading-relaxed">
            Stump grinding pairs well with our other services. After grinding, many
            clients use our{" "}
            <Link href="/tree-services/cleanup-wood-hauling">
              site cleanup and wood hauling
            </Link>{" "}
            to clear debris. If you need more trees removed, check out our{" "}
            <Link href="/tree-services/tree-removal">tree removal</Link> services.
          </p>
        </div>
      </section>

      <FAQAccordion items={faqs} title="Stump Grinding FAQs" />
      <ProcessCards />
      <CTACard />
    </>
  );
}
