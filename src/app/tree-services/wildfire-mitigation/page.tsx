import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InternalHero } from "@/components/InternalHero";
import { ProcessCards } from "@/components/ProcessCards";
import { CTACard } from "@/components/CTACard";
import { Button } from "@/components/Button";
import { FAQAccordion, FAQSchema } from "@/components/FAQAccordion";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Wildfire Mitigation Leavenworth WA | Defensible Space",
  description:
    "Protect your home from wildfires with professional defensible space clearing in Leavenworth, WA. Firewise plans, brush clearing, tree thinning, and wildfire risk reduction from Clifton Tree Service.",
  alternates: {
    canonical: `${BUSINESS.url}/tree-services/wildfire-mitigation`,
  },
};

const faqs = [
  {
    question: "What is defensible space and why does it matter?",
    answer:
      "Defensible space is the area around your home where you remove or reduce flammable materials like dead trees, brush, and dry vegetation. It gives firefighters room to protect your home during a wildfire. The National Fire Protection Association (NFPA) recommends creating zones that extend up to 100 feet or more from your house. In fire-prone areas like Leavenworth and Chelan County, defensible space can be the difference between saving your home and losing it.",
  },
  {
    question: "What are the zones of defensible space?",
    answer:
      "There are three zones. Zone 1 is the first 5 feet around your home where you remove all flammable materials. Zone 2 extends from 5 to 30 feet and focuses on spacing trees and shrubs to slow fire spread. Zone 3 goes from 30 to 100 feet and involves thinning trees and removing dead wood. Clifton Tree Service creates a plan for each zone based on your property layout, slope, and local fire risk.",
  },
  {
    question: "How much does wildfire mitigation cost in Leavenworth?",
    answer:
      "The cost depends on your property size, the amount of vegetation to remove, terrain, and how much work is needed. We provide free on-site estimates so you know exactly what to expect. Many homeowners in the Leavenworth and Lake Wenatchee area find wildfire mitigation to be a worthwhile investment since it protects their home and can lower insurance costs.",
  },
  {
    question: "What is a Firewise plan?",
    answer:
      "A Firewise plan is a custom strategy for reducing wildfire risk on your property. It follows guidelines from the NFPA Firewise USA program. The plan identifies high-risk areas, recommends specific actions like tree thinning and brush removal, and creates a schedule for ongoing maintenance. Clifton Tree Service can develop and carry out a Firewise plan tailored to your Leavenworth-area property.",
  },
  {
    question: "How often should I maintain my defensible space?",
    answer:
      "We recommend maintaining your defensible space at least once a year, ideally in late spring before fire season begins. This includes clearing new growth, removing dead branches, cleaning gutters, and thinning any vegetation that has grown back. Properties near dense forest or on steep slopes may need attention twice a year.",
  },
  {
    question: "Do you handle wildfire mitigation for large properties?",
    answer:
      "Yes. We work on properties of all sizes, from small residential lots to large rural acreages in Leavenworth, Lake Wenatchee, Plain, and Cashmere. Our crew has the equipment and experience to handle large-scale thinning and brush clearing projects safely and efficiently.",
  },
  {
    question: "Can wildfire mitigation help lower my insurance rates?",
    answer:
      "Many insurance companies offer discounts or more favorable rates for homes with proper defensible space and a documented wildfire mitigation plan. We can provide documentation of the work we complete on your property, which you can share with your insurance provider.",
  },
  {
    question: "Is wildfire mitigation required by law in Washington state?",
    answer:
      "Washington state does not have a statewide mandate for defensible space, but some counties and fire districts have local regulations. Chelan County has guidelines that encourage property owners to reduce wildfire risk. Even where it is not required, wildfire mitigation is strongly recommended for any property in the wildland-urban interface around Leavenworth and the Upper Wenatchee Valley.",
  },
];

export default function WildfireMitigationPage() {
  return (
    <>
      <FAQSchema items={faqs} />

      <InternalHero
        eyebrow="Wildfire Mitigation"
        title="Protect Your Home from Wildfires"
        description="Clifton Tree Service helps homeowners in Leavenworth, WA and across Chelan County reduce wildfire risk with defensible space clearing, tree thinning, and Firewise planning."
        image="/images/clifton-tree-service-gallery-25_1.avif"
        imageAlt="Wildfire mitigation and defensible space clearing near Leavenworth WA"
        breadcrumbs={[
          { label: "Tree Services", href: "/tree-services" },
          { label: "Wildfire Mitigation" },
        ]}
      >
        <div className="flex flex-wrap gap-4 mt-6 mb-6">
          <span className="flex items-center gap-2 text-dark/80">
            <span className="text-primary-light font-bold">&#10003;</span> Remove Trees
          </span>
          <span className="flex items-center gap-2 text-dark/80">
            <span className="text-primary-light font-bold">&#10003;</span> Clear Away Shrubs
          </span>
          <span className="flex items-center gap-2 text-dark/80">
            <span className="text-primary-light font-bold">&#10003;</span> Reduce Vegetation &amp; Underbrush
          </span>
        </div>
        <Button href="/contact">Get a Free Estimate</Button>
      </InternalHero>

      {/* Main Content */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          <h2 className="mb-6">Firewise Wildfire Reduction in Leavenworth, WA</h2>
          <p className="text-dark/80 leading-relaxed">
            Living in the Upper Wenatchee Valley means living close to nature. The
            forests around Leavenworth, Lake Wenatchee, Plain, and Cashmere are
            beautiful, but they also carry wildfire risk. Dry summers, strong winds,
            and dense vegetation can turn a small fire into a major threat in minutes.
            That is why wildfire mitigation is one of the most important steps you can
            take to protect your home, your family, and your property.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Clifton Tree Service specializes in wildfire risk reduction for homes and
            businesses throughout Chelan County. Our approach follows the National Fire
            Protection Association (NFPA) Firewise USA guidelines, which are considered
            the gold standard for wildfire preparedness. We combine hands-on tree work
            with a strategic plan that fits your property and your budget.
          </p>

          <h3 className="mt-10 mb-4">The NFPA Approach to Defensible Space</h3>
          <p className="text-dark/80 leading-relaxed">
            The NFPA breaks defensible space into three zones. Each zone plays a
            different role in slowing or stopping a wildfire from reaching your home.
            Clifton Tree Service evaluates your property and creates a plan that
            addresses all three zones based on your specific conditions.
          </p>
          <p className="text-dark/80 leading-relaxed">
            <strong>Zone 1 (0 to 5 feet from your home)</strong> is the most critical.
            This is the area right next to your house, deck, and outbuildings. We remove
            all dead vegetation, mulch, and flammable materials. We clear leaves from
            gutters and trim any branches that hang over your roof. The goal is to
            eliminate anything that could ignite from embers or direct flame contact.
          </p>
          <p className="text-dark/80 leading-relaxed">
            <strong>Zone 2 (5 to 30 feet from your home)</strong> is where we focus on
            spacing. Trees need at least 10 feet of separation between their crowns.
            Shrubs should be spaced and kept low. We remove dead trees, prune lower
            branches, and clear out brush piles. This zone slows fire and reduces flame
            height so it cannot jump to your house.
          </p>
          <p className="text-dark/80 leading-relaxed">
            <strong>Zone 3 (30 to 100 feet from your home)</strong> involves thinning
            the forest. We reduce tree density, remove dead standing trees, and clear
            ground-level fuels like dry grass and fallen branches. This zone reduces the
            intensity of an approaching fire and gives firefighters room to work.
          </p>

          <h3 className="mt-10 mb-4">What Our Wildfire Mitigation Service Includes</h3>
          <p className="text-dark/80 leading-relaxed">
            Every property is different, and our wildfire mitigation plans reflect that.
            When you call Clifton Tree Service, here is what you can expect:
          </p>
          <ul className="list-disc pl-6 mb-6 text-dark/80 leading-relaxed space-y-2">
            <li>
              <strong>Free on-site assessment</strong> by our ISA Certified Arborist,
              Colby McArthur, who evaluates your property and identifies the highest-risk
              areas
            </li>
            <li>
              <strong>Custom Firewise plan</strong> that outlines exactly what work needs
              to be done in each defensible space zone
            </li>
            <li>
              <strong>Tree removal and thinning</strong> to reduce fuel density and
              create proper spacing between trees
            </li>
            <li>
              <strong>Brush and shrub clearing</strong> to remove ladder fuels that allow
              ground fires to climb into tree canopies
            </li>
            <li>
              <strong>Limbing and pruning</strong> to raise the canopy height and remove
              dead or low-hanging branches
            </li>
            <li>
              <strong>Complete site cleanup</strong> with all debris hauled away so your
              property is left clean and safe
            </li>
            <li>
              <strong>Documentation</strong> for insurance purposes, showing the work
              that was completed
            </li>
          </ul>

          <h3 className="mt-10 mb-4">Why Wildfire Mitigation Matters in Chelan County</h3>
          <p className="text-dark/80 leading-relaxed">
            Chelan County has experienced significant wildfires in recent years. The
            2024 fire season was a strong reminder that properties near forests face real
            risk. Homes in the wildland-urban interface around Leavenworth, Lake
            Wenatchee, and Plain are especially vulnerable because they sit close to
            dense conifer forests.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Studies show that homes with defensible space are far more likely to survive
            a wildfire. Even a small investment in clearing and thinning can make a
            major difference. Firefighters are also more willing and able to defend homes
            that have proper defensible space because they can approach the structure
            safely.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Beyond safety, wildfire mitigation can also improve the health of your
            remaining trees. Overcrowded forests compete for water and sunlight.
            Thinning allows your strongest trees to grow better and resist disease and
            pests more effectively.
          </p>

          <h3 className="mt-10 mb-4">Our Experience with Wildfire Prevention</h3>
          <p className="text-dark/80 leading-relaxed">
            Clifton Tree Service has completed wildfire mitigation projects for
            homeowners, lodges, community organizations, and property managers
            throughout the Leavenworth area. Our team understands the specific tree
            species, terrain, and fire behavior patterns in the Upper Wenatchee Valley.
            We know which trees pose the greatest risk and how to thin a forest without
            damaging the trees you want to keep.
          </p>
          <p className="text-dark/80 leading-relaxed">
            As an ISA Certified Arborist and TCIA member, Colby McArthur brings
            professional knowledge and safety standards to every project. Our crew is
            trained in safe tree felling, brush clearing, and equipment operation. We
            carry full liability insurance and hold Washington State contractor license{" "}
            {BUSINESS.license}.
          </p>

          <h3 className="mt-10 mb-4">When to Schedule Wildfire Mitigation</h3>
          <p className="text-dark/80 leading-relaxed">
            The best time to do wildfire mitigation work is in late spring or early
            summer, before fire season arrives. However, we recommend scheduling your
            assessment well in advance because demand increases as summer approaches.
            Fall is also a good time to address cleanup and prepare for the following
            year.
          </p>
          <p className="text-dark/80 leading-relaxed">
            If you have not had your defensible space evaluated, now is a good time to
            start. Call us at{" "}
            <a href={BUSINESS.phoneHref}>{BUSINESS.phoneFormatted}</a> or{" "}
            <Link href="/contact">request a free estimate online</Link>. We will visit
            your property, walk the site with you, and put together a plan that fits
            your needs.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact">Get a Free Estimate</Button>
            <Button href="/tree-services/tree-removal" className="bg-white text-dark border border-borders hover:bg-secondary-light">
              Tree Removal Services
            </Button>
          </div>

          <h3 className="mt-10 mb-4">Related Services</h3>
          <p className="text-dark/80 leading-relaxed">
            Wildfire mitigation often overlaps with other tree care needs. Many of our
            clients also use our{" "}
            <Link href="/tree-services/tree-removal">tree removal</Link>,{" "}
            <Link href="/tree-services/tree-pruning">tree pruning</Link>, and{" "}
            <Link href="/tree-services/cleanup-wood-hauling">
              site cleanup and wood hauling
            </Link>{" "}
            services as part of their overall property maintenance plan. If you need{" "}
            <Link href="/tree-services/lot-clearing">lot clearing</Link> for a new
            building site, we can combine that work with wildfire mitigation to save
            you time and money.
          </p>
        </div>
      </section>

      <FAQAccordion
        items={faqs}
        title="Wildfire Mitigation FAQs"
      />

      <ProcessCards />
      <CTACard />
    </>
  );
}
