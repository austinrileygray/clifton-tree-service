import type { Metadata } from "next";
import Link from "next/link";
import { InternalHero } from "@/components/InternalHero";
import { ProcessCards } from "@/components/ProcessCards";
import { CTACard } from "@/components/CTACard";
import { Button } from "@/components/Button";
import { FAQAccordion, FAQSchema } from "@/components/FAQAccordion";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Lot Clearing & Land Clearing Leavenworth WA",
  description:
    "Professional lot clearing and land clearing in Leavenworth, WA. Clear trees, brush, and stumps for building, landscaping, or fire safety. Licensed and insured. Free estimates from Clifton Tree Service.",
  alternates: {
    canonical: `${BUSINESS.url}/tree-services/lot-clearing`,
  },
};

const faqs = [
  {
    question: "How much does lot clearing cost in Leavenworth?",
    answer:
      "Lot clearing costs depend on the size of the area, the density of trees and brush, terrain, access to the site, and what you want done with the debris. Small residential lots are less expensive than large acreage with thick forest. We provide free on-site estimates so you get a clear price before we start.",
  },
  {
    question: "Do I need a permit for lot clearing in Chelan County?",
    answer:
      "Permit requirements vary depending on the location and scope of the clearing. Some areas near waterways, wetlands, or critical areas require permits from Chelan County. If you are clearing for a building project, your general contractor may handle the permits. Clifton Tree Service can help you understand what is needed for your specific property.",
  },
  {
    question: "Can you clear land on steep slopes?",
    answer:
      "Yes. Many properties in the Leavenworth and Lake Wenatchee area are on hillsides and slopes. Our crew has experience working on steep terrain and uses proper equipment and techniques to clear safely. We take care to minimize soil disturbance and erosion on sloped sites.",
  },
  {
    question: "What do you do with the trees and brush you clear?",
    answer:
      "We haul all debris from the site. Usable wood can be processed into firewood or lumber. Brush and small material is chipped or composted. We also offer stump grinding to remove stumps left after clearing. If you want to keep any of the wood, we are happy to stack it on your property.",
  },
  {
    question: "How long does lot clearing take?",
    answer:
      "The timeline depends on the size and density of the area being cleared. A small residential lot might take a day or two. Larger properties with heavy forest can take a week or more. We provide a time estimate along with your quote so you can plan accordingly.",
  },
  {
    question: "Can you do selective clearing and leave some trees?",
    answer:
      "Absolutely. Many of our clients want to keep certain healthy, attractive trees on their property while clearing the rest. Our arborist can help you decide which trees to keep based on species, health, location, and your goals for the property. We protect the trees you want to keep during the clearing process.",
  },
  {
    question: "Do you handle stump removal as part of lot clearing?",
    answer:
      "Yes. Stump grinding is often included as part of a lot clearing project, especially when the area needs to be level for construction or landscaping. We grind stumps below ground level so they do not interfere with future use of the land.",
  },
];

export default function LotClearingPage() {
  return (
    <>
      <FAQSchema items={faqs} />

      <InternalHero
        eyebrow="Lot Clearing"
        title="Lot Clearing and Land Clearing in Leavenworth, WA"
        description="Whether you are building a new home, preparing for landscaping, or creating defensible space, Clifton Tree Service clears your land safely and efficiently. We serve Leavenworth, Lake Wenatchee, Plain, Cashmere, and the surrounding Chelan County area."
        image="/images/worksite1_1.avif"
        imageAlt="Lot clearing and land clearing service in Leavenworth WA"
        breadcrumbs={[
          { label: "Tree Services", href: "/tree-services" },
          { label: "Lot Clearing" },
        ]}
      >
        <div className="mt-6">
          <Button href="/contact">Get a Free Estimate</Button>
        </div>
      </InternalHero>

      {/* Main Content */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          <h2 className="mb-6">Professional Land Clearing for Any Project</h2>
          <p className="text-dark/80 leading-relaxed">
            Building on a new lot in the Leavenworth area usually means dealing with
            trees. Lots in the Upper Wenatchee Valley are often covered with Ponderosa
            pine, Douglas fir, and other conifers. Before you can build a home, put in a
            driveway, or start landscaping, those trees and brush need to be cleared.
            That is where Clifton Tree Service comes in.
          </p>
          <p className="text-dark/80 leading-relaxed">
            We provide complete lot clearing and land clearing for homeowners, builders,
            and property developers throughout Chelan County. Our crew removes trees,
            grinds stumps, clears brush, and hauls away all the debris. When we are done,
            you have a clean, level site ready for whatever comes next.
          </p>

          <h3 className="mt-10 mb-4">When You Need Lot Clearing</h3>
          <p className="text-dark/80 leading-relaxed">
            Lot clearing is needed for many different projects. Here are the most common
            reasons homeowners and builders in the Leavenworth area call us:
          </p>
          <ul className="list-disc pl-6 mb-6 text-dark/80 leading-relaxed space-y-2">
            <li>
              <strong>New home construction.</strong> You bought a wooded lot and need to
              clear a building pad, driveway, septic area, and utility corridors.
            </li>
            <li>
              <strong>Additions and outbuildings.</strong> You are adding a garage, shop,
              guest house, or other structure and need to clear space.
            </li>
            <li>
              <strong>Landscaping projects.</strong> You want to open up your property
              for a lawn, garden, patio, or outdoor living space.
            </li>
            <li>
              <strong>Wildfire defensible space.</strong> You need to thin trees and clear
              brush within 100 feet of your home to reduce fire risk.
            </li>
            <li>
              <strong>View clearing.</strong> You want to open up mountain, river, or
              valley views on your property.
            </li>
            <li>
              <strong>Access roads and trails.</strong> You need a cleared path through
              your property for vehicles, equipment, or recreation.
            </li>
          </ul>

          <h3 className="mt-10 mb-4">Our Lot Clearing Process</h3>
          <p className="text-dark/80 leading-relaxed">
            Every lot clearing project starts with a site visit. Our ISA Certified
            Arborist, Colby McArthur, walks your property with you to understand your
            goals. He identifies which trees need to go and which ones you might want to
            keep. He looks at the terrain, access, and any challenges the site presents.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Based on the site visit, we put together a detailed plan and a clear quote.
            The plan includes the area to be cleared, the trees and brush to be removed,
            stump grinding, debris hauling, and the estimated timeline. You know exactly
            what the project will involve before we start.
          </p>
          <p className="text-dark/80 leading-relaxed">
            On the day of the project, our crew arrives with the equipment needed for
            your site. We fell trees using safe, controlled techniques. We clear brush
            and small vegetation. We grind stumps below grade. And we haul everything
            away. When we leave, the site is clean and ready for the next phase of your
            project.
          </p>

          <h3 className="mt-10 mb-4">Selective Clearing</h3>
          <p className="text-dark/80 leading-relaxed">
            Not every lot clearing project means taking out every tree. Many of our
            clients want to keep certain trees for shade, beauty, or privacy. We are
            happy to work with you on selective clearing that removes the trees you do
            not want while protecting the ones you do.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Our arborist can advise you on which trees are the healthiest and most
            valuable to keep. He considers species, size, structural condition, and
            location relative to your planned building or landscaping. The trees you keep
            will benefit from the extra space, light, and water that come from removing
            the surrounding trees.
          </p>

          <h3 className="mt-10 mb-4">Lot Clearing and Wildfire Mitigation</h3>
          <p className="text-dark/80 leading-relaxed">
            In the Leavenworth area, lot clearing and{" "}
            <Link href="/tree-services/wildfire-mitigation">wildfire mitigation</Link>{" "}
            often go hand in hand. When you are clearing a lot for a new home, it makes
            sense to also create defensible space around the building site. We can
            combine both services into one project, which saves you time and money.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Even if you are not building, thinning trees and clearing brush on your
            existing property can significantly reduce wildfire risk. If your property
            has dense forest or heavy underbrush, a clearing project can make it safer
            while also improving the look and feel of the land.
          </p>

          <h3 className="mt-10 mb-4">Working with Builders and Contractors</h3>
          <p className="text-dark/80 leading-relaxed">
            We work regularly with builders, general contractors, and excavation
            companies on construction projects in the Leavenworth area. We understand
            the timeline and coordination involved in new construction. Our team can
            clear the lot and have it ready before the builder arrives so there are no
            delays.
          </p>
          <p className="text-dark/80 leading-relaxed">
            If you are a builder or contractor looking for a reliable tree clearing
            partner, give us a call. We are easy to work with, we show up on time, and
            we get the job done right.
          </p>

          <h3 className="mt-10 mb-4">Get Started with Your Lot Clearing Project</h3>
          <p className="text-dark/80 leading-relaxed">
            Ready to clear your land? Call us at{" "}
            <a href={BUSINESS.phoneHref}>{BUSINESS.phoneFormatted}</a> or{" "}
            <Link href="/contact">request a free estimate online</Link>. We will visit
            your property, discuss your goals, and put together a plan and quote that
            works for you.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact">Get a Free Estimate</Button>
          </div>

          <h3 className="mt-10 mb-4">Related Services</h3>
          <p className="text-dark/80 leading-relaxed">
            Lot clearing often includes{" "}
            <Link href="/tree-services/tree-removal">tree removal</Link>,{" "}
            <Link href="/tree-services/stump-grinding">stump grinding</Link>, and{" "}
            <Link href="/tree-services/cleanup-wood-hauling">
              site cleanup and wood hauling
            </Link>
            . We can bundle all of these into one project so everything gets done at
            once.
          </p>
        </div>
      </section>

      <FAQAccordion items={faqs} title="Lot Clearing FAQs" />
      <ProcessCards />
      <CTACard />
    </>
  );
}
