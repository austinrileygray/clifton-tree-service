import type { Metadata } from "next";
import Link from "next/link";
import { InternalHero } from "@/components/InternalHero";
import { ProcessCards } from "@/components/ProcessCards";
import { CTACard } from "@/components/CTACard";
import { Button } from "@/components/Button";
import { FAQAccordion, FAQSchema } from "@/components/FAQAccordion";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Tree Removal Leavenworth WA | Safe & Affordable",
  description:
    "Professional tree removal in Leavenworth, WA. Safe, affordable tree cutting and removal for residential and commercial properties. Licensed, bonded, insured. Free estimates from Clifton Tree Service.",
  alternates: {
    canonical: `${BUSINESS.url}/tree-services/tree-removal`,
  },
};

const faqs = [
  {
    question: "How much does tree removal cost in Leavenworth, WA?",
    answer:
      "Tree removal costs depend on the size of the tree, its location, access to the site, and any hazards like power lines or structures. Small trees may cost a few hundred dollars, while large or complex removals can be more. We provide free on-site estimates so you know exactly what the job will cost before we start.",
  },
  {
    question: "Do I need a permit to remove a tree in Leavenworth?",
    answer:
      "Permit requirements depend on where your property is located and the size of the tree. Some areas in Chelan County require permits for removing certain trees, especially near waterways or in designated zones. Clifton Tree Service can help you understand the local requirements and handle the process.",
  },
  {
    question: "How long does it take to remove a tree?",
    answer:
      "Most residential tree removals take a few hours to a full day. Very large trees or complex jobs near structures or power lines may take longer. We always provide a time estimate when we give you your quote so you know what to expect.",
  },
  {
    question: "Can you remove a tree close to my house?",
    answer:
      "Yes. We regularly remove trees that are very close to homes, garages, fences, and other structures. Our crew uses rigging techniques and careful planning to lower sections of the tree in a controlled way. This keeps your property safe during the removal.",
  },
  {
    question: "What happens to the wood after tree removal?",
    answer:
      "We can haul all the wood and debris away as part of our site cleanup service. If you prefer, we can buck the wood into firewood lengths and leave it on your property. We also offer stump grinding to remove the stump after the tree is down.",
  },
  {
    question: "Do you remove trees near power lines?",
    answer:
      "Yes, we have experience removing trees near power lines. Safety is our top priority, and we coordinate with the power company when needed. Our ISA Certified Arborist evaluates every job to make sure we use the safest approach possible.",
  },
  {
    question: "Is tree removal covered by insurance?",
    answer:
      "It depends on the situation. If a tree falls due to a storm and damages your property, your homeowner's insurance may cover the removal. If you are removing a healthy tree for other reasons, it is usually an out-of-pocket expense. We can provide documentation for insurance claims when needed.",
  },
];

export default function TreeRemovalPage() {
  return (
    <>
      <FAQSchema items={faqs} />

      <InternalHero
        eyebrow="Tree Removal"
        title="Safe, Professional Tree Removal in Leavenworth, WA"
        description="Whether you have a dead tree threatening your home or need to clear space for a new project, Clifton Tree Service delivers safe, efficient tree removal for properties across Leavenworth, Lake Wenatchee, Plain, Cashmere, and the greater Chelan County area."
        image="/images/worksite1_1.avif"
        imageAlt="Professional tree removal service in Leavenworth WA by Clifton Tree Service"
        breadcrumbs={[
          { label: "Tree Services", href: "/tree-services" },
          { label: "Tree Removal" },
        ]}
      >
        <div className="mt-6">
          <Button href="/contact">Get a Free Estimate</Button>
        </div>
      </InternalHero>

      {/* Main Content */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          <h2 className="mb-6">Tree Removal Services in the Upper Wenatchee Valley</h2>
          <p className="text-dark/80 leading-relaxed">
            Trees are one of the best parts of living in Leavenworth and the surrounding
            communities. But sometimes a tree needs to come down. It may be dead or
            dying. It may be leaning toward your home. It may be blocking a building
            project or creating fire risk. Whatever the reason, tree removal is a job
            that requires skill, experience, and the right equipment. Doing it wrong can
            damage your property, hurt someone, or create a bigger problem than you
            started with.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Clifton Tree Service has been removing trees for homeowners and businesses
            throughout the Leavenworth area for years. Our ISA Certified Arborist, Colby
            McArthur, evaluates every tree before work begins. He considers the species,
            size, lean, root structure, and surroundings. Then he creates a plan to bring
            the tree down safely. Our crew follows that plan step by step, using
            professional rigging, cutting techniques, and equipment to get the job done
            right.
          </p>

          <h3 className="mt-10 mb-4">When Should You Remove a Tree?</h3>
          <p className="text-dark/80 leading-relaxed">
            Not every tree that looks bad needs to come down. But there are clear signs
            that a tree should be removed. If you see any of the following, it is a good
            idea to have a professional take a look:
          </p>
          <ul className="list-disc pl-6 mb-6 text-dark/80 leading-relaxed space-y-2">
            <li>The tree is dead or has large sections of dead branches</li>
            <li>The trunk is cracked, split, or leaning more than it used to</li>
            <li>Fungus or mushrooms are growing at the base or on the trunk</li>
            <li>The roots are lifting out of the ground or the soil is heaving</li>
            <li>The tree is too close to your home, power lines, or other structures</li>
            <li>The tree has storm damage that cannot be repaired</li>
            <li>You need to clear the area for construction, landscaping, or fire safety</li>
          </ul>
          <p className="text-dark/80 leading-relaxed">
            If you are not sure whether a tree needs to be removed, we offer free
            on-site evaluations. Colby will look at the tree and give you an honest
            assessment. Sometimes pruning or other treatment is enough. Other times,
            removal is the best option.
          </p>

          <h3 className="mt-10 mb-4">Our Tree Removal Process</h3>
          <p className="text-dark/80 leading-relaxed">
            Every tree removal starts with a visit to your property. Colby inspects the
            tree, checks the surrounding area, and identifies any obstacles like power
            lines, fences, or nearby structures. He then puts together a detailed plan
            and provides you with a clear quote.
          </p>
          <p className="text-dark/80 leading-relaxed">
            On the day of the job, our crew arrives with the equipment needed for your
            specific tree. For open-area removals, we may fell the tree in one piece. For
            trees near homes or other structures, we use rope rigging to lower sections
            one at a time. Every cut is planned. Every branch is controlled. We do not
            take shortcuts.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Once the tree is down, we cut it into manageable pieces and clean up the
            site. We can haul everything away, buck the wood for firewood, or grind the
            stump. When we leave, your property looks better than when we arrived.
          </p>

          <h3 className="mt-10 mb-4">Residential and Commercial Tree Removal</h3>
          <p className="text-dark/80 leading-relaxed">
            We remove trees for homeowners, property managers, lodges, HOAs, and
            businesses throughout Leavenworth, Lake Wenatchee, Plain, Cashmere,
            Wenatchee, Peshastin, and Dryden. No job is too small and no tree is too
            large for our crew.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Residential tree removal is our most common service. We understand that
            having a crew and equipment on your property can feel stressful. We work
            carefully, communicate clearly, and respect your yard, driveway, and
            landscaping. Our goal is to make the process as smooth and stress-free as
            possible.
          </p>
          <p className="text-dark/80 leading-relaxed">
            For commercial properties, we handle larger-scale projects with the same
            attention to safety and quality. We can coordinate with property managers,
            contractors, and utility companies to make sure the job fits into your
            overall project timeline.
          </p>

          <h3 className="mt-10 mb-4">Why Choose Clifton Tree Service for Tree Removal?</h3>
          <p className="text-dark/80 leading-relaxed">
            Choosing the right tree service matters. A tree falling in the wrong
            direction or a cut made in the wrong spot can cause serious damage. Here is
            why homeowners and businesses in Leavenworth trust Clifton Tree Service:
          </p>
          <ul className="list-disc pl-6 mb-6 text-dark/80 leading-relaxed space-y-2">
            <li>
              <strong>ISA Certified Arborist</strong> on staff who evaluates every job
            </li>
            <li>
              <strong>TCIA member</strong> committed to industry safety standards
            </li>
            <li>
              <strong>Licensed, bonded, and insured</strong> with Washington State
              contractor license {BUSINESS.license}
            </li>
            <li>
              <strong>{BUSINESS.googleReviewCount}+ five-star Google reviews</strong> from
              satisfied customers
            </li>
            <li>
              <strong>Local crew</strong> that knows the trees and terrain in the Upper
              Wenatchee Valley
            </li>
            <li>
              <strong>Clean job sites</strong> with all debris removed unless you want to
              keep the wood
            </li>
          </ul>

          <h3 className="mt-10 mb-4">Get Your Free Tree Removal Estimate</h3>
          <p className="text-dark/80 leading-relaxed">
            Ready to remove a problem tree? Call us at{" "}
            <a href={BUSINESS.phoneHref}>{BUSINESS.phoneFormatted}</a> or{" "}
            <Link href="/contact">request a free estimate online</Link>. We will schedule
            a visit to your property, evaluate the tree, and give you an honest quote
            with no surprises.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact">Get a Free Estimate</Button>
          </div>

          <h3 className="mt-10 mb-4">Related Services</h3>
          <p className="text-dark/80 leading-relaxed">
            Tree removal is often just one part of a larger project. Our clients also use
            our{" "}
            <Link href="/tree-services/stump-grinding">stump grinding</Link>,{" "}
            <Link href="/tree-services/cleanup-wood-hauling">
              site cleanup and wood hauling
            </Link>
            , and{" "}
            <Link href="/tree-services/wildfire-mitigation">
              wildfire mitigation
            </Link>{" "}
            services. If you have a{" "}
            <Link href="/tree-services/hazard-tree-assessment">
              hazard tree
            </Link>{" "}
            that needs evaluation, our arborist can assess it and recommend the best
            course of action.
          </p>
        </div>
      </section>

      <FAQAccordion items={faqs} title="Tree Removal FAQs" />
      <ProcessCards />
      <CTACard />
    </>
  );
}
