import type { Metadata } from "next";
import Link from "next/link";
import { InternalHero } from "@/components/InternalHero";
import { ProcessCards } from "@/components/ProcessCards";
import { CTACard } from "@/components/CTACard";
import { Button } from "@/components/Button";
import { FAQAccordion, FAQSchema } from "@/components/FAQAccordion";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Emergency Tree Service Leavenworth WA | 24/7 Storm Damage",
  description:
    "Emergency tree removal and storm damage response in Leavenworth, WA. Fast response for fallen trees, broken branches, and hazardous situations. Call Clifton Tree Service now.",
  alternates: {
    canonical: `${BUSINESS.url}/tree-services/emergency-tree-service`,
  },
};

const faqs = [
  {
    question: "How fast can you respond to an emergency tree situation?",
    answer:
      "We respond to emergency calls as quickly as possible. For urgent situations where a tree has fallen on a structure, is blocking a road, or poses an immediate danger, we prioritize getting to your property the same day. Call us at 509-398-2840 and describe the situation so we can assess the urgency.",
  },
  {
    question: "What counts as a tree emergency?",
    answer:
      "A tree emergency includes any situation where a tree or large branch has fallen on a home, vehicle, power line, or road. It also includes trees that are actively leaning or cracking and could fall at any moment. If someone could be hurt or property could be damaged, it is an emergency.",
  },
  {
    question: "Do you remove trees that have fallen on houses?",
    answer:
      "Yes. We have experience safely removing trees that have fallen on roofs, garages, and other structures. Our crew uses careful techniques to remove the tree without causing additional damage to your home. We work with homeowners and insurance companies to document the damage and complete the removal.",
  },
  {
    question: "Will my insurance cover emergency tree removal?",
    answer:
      "If a tree falls due to a storm or other natural event and damages your property, most homeowner's insurance policies cover the removal cost. We can provide detailed documentation, photos, and invoices to support your insurance claim.",
  },
  {
    question: "What should I do if a tree falls on my property?",
    answer:
      "First, make sure everyone is safe and stay away from the fallen tree, especially if power lines are involved. Do not try to remove the tree yourself. Call us at 509-398-2840. If power lines are down, also call your utility company. We will get to your property as soon as possible to handle the situation safely.",
  },
  {
    question: "Do you handle storm damage cleanup?",
    answer:
      "Yes. After a storm, we can remove fallen trees, clear broken branches, and clean up debris from your property. If you have multiple trees down or widespread damage, we can handle the entire cleanup and get your property back to normal.",
  },
  {
    question: "Can you assess whether a damaged tree needs to be removed?",
    answer:
      "Absolutely. After a storm, some trees may be damaged but still saveable. Our ISA Certified Arborist can evaluate the tree and tell you whether pruning and care can save it or whether removal is the safer option. We always give you an honest recommendation.",
  },
];

export default function EmergencyTreeServicePage() {
  return (
    <>
      <FAQSchema items={faqs} />

      <InternalHero
        eyebrow="Emergency Tree Service"
        title="Emergency Tree Removal in Leavenworth, WA"
        description="When a storm knocks down a tree or a dangerous limb is about to fall, you need help fast. Clifton Tree Service provides emergency tree removal and storm damage response for homes and businesses throughout Leavenworth, Lake Wenatchee, Plain, Cashmere, and Chelan County."
        image="/images/worksite4.jpg"
        imageAlt="Emergency tree removal and storm damage cleanup in Leavenworth WA"
        breadcrumbs={[
          { label: "Tree Services", href: "/tree-services" },
          { label: "Emergency Tree Service" },
        ]}
      >
        <div className="mt-6 flex flex-wrap gap-4 items-center">
          <Button href="/contact">Get Help Now</Button>
          <a
            href={BUSINESS.phoneHref}
            className="text-lg font-semibold text-primary-light hover:text-primary"
          >
            Call {BUSINESS.phoneFormatted}
          </a>
        </div>
      </InternalHero>

      {/* Main Content */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          <h2 className="mb-6">Fast Response for Storm Damage and Fallen Trees</h2>
          <p className="text-dark/80 leading-relaxed">
            The Upper Wenatchee Valley gets its share of severe weather. Wind storms,
            heavy snow, ice, and summer thunderstorms can all bring down trees or break
            large branches. When that happens, the results can be serious. A fallen tree
            can crush a roof, block a driveway, take out a power line, or create a
            dangerous obstacle on a road.
          </p>
          <p className="text-dark/80 leading-relaxed">
            These situations do not wait for regular business hours. That is why Clifton
            Tree Service offers emergency tree removal for the Leavenworth area. When you
            call us with an emergency, we move fast. We get our crew and equipment to
            your property as quickly as possible and take care of the situation safely.
          </p>

          <h3 className="mt-10 mb-4">What We Handle in an Emergency</h3>
          <p className="text-dark/80 leading-relaxed">
            Our emergency tree service covers a wide range of urgent situations. Here
            are some of the most common reasons homeowners and businesses in Leavenworth
            call us for emergency help:
          </p>
          <ul className="list-disc pl-6 mb-6 text-dark/80 leading-relaxed space-y-2">
            <li>
              <strong>Trees fallen on homes or buildings.</strong> We carefully remove the
              tree from the structure to prevent additional damage. We work with your
              insurance company and can provide documentation for claims.
            </li>
            <li>
              <strong>Trees blocking roads or driveways.</strong> We cut and clear the
              tree so you can get in and out of your property safely.
            </li>
            <li>
              <strong>Trees on vehicles.</strong> We remove the tree without causing
              additional damage to the vehicle when possible.
            </li>
            <li>
              <strong>Trees near power lines.</strong> We coordinate with the power
              company to make sure the area is safe before we begin removal.
            </li>
            <li>
              <strong>Hanging or broken branches.</strong> Large branches that are
              cracked but still hanging in the tree are extremely dangerous. We remove
              them before they fall on someone.
            </li>
            <li>
              <strong>Trees that are about to fall.</strong> If a tree is leaning, has a
              cracked trunk, or has exposed roots after a storm, it could fall at any
              time. We assess the situation and take action before it gets worse.
            </li>
          </ul>

          <h3 className="mt-10 mb-4">Storm Damage Cleanup</h3>
          <p className="text-dark/80 leading-relaxed">
            After a major storm, your property may have more than just one fallen tree.
            Broken branches, scattered debris, and damaged landscaping can make your yard
            look like a disaster zone. Clifton Tree Service handles full storm damage
            cleanup. We remove all downed trees and branches, haul away debris, and
            leave your property clean and safe.
          </p>
          <p className="text-dark/80 leading-relaxed">
            For properties with many downed trees, we bring the right equipment to handle
            the job efficiently. Our crew can work through large amounts of debris in a
            short time. We also assess remaining trees for damage that might not be
            obvious. A tree that looks fine from the ground may have cracked branches
            high up that could fall later. Our arborist checks for these hidden hazards
            and takes care of them while we are on site.
          </p>

          <h3 className="mt-10 mb-4">When to Call for Emergency Service</h3>
          <p className="text-dark/80 leading-relaxed">
            If you are not sure whether your situation qualifies as an emergency, here
            is a simple guide. Call us right away if:
          </p>
          <ul className="list-disc pl-6 mb-6 text-dark/80 leading-relaxed space-y-2">
            <li>A tree or large branch has fallen on a structure, vehicle, or road</li>
            <li>A tree is leaning heavily and could fall at any moment</li>
            <li>Power lines are involved or nearby</li>
            <li>Someone could be hurt by a falling tree or branch</li>
            <li>Your home is not accessible because of a fallen tree</li>
          </ul>
          <p className="text-dark/80 leading-relaxed">
            If the tree has fallen in an open area and no one is at risk, it may not need
            immediate attention. In that case, you can call us during regular hours and
            we will schedule a time to remove it. Either way, do not try to handle a
            fallen tree yourself. Chainsaws and heavy wood are dangerous, and trees under
            tension can behave unpredictably.
          </p>

          <h3 className="mt-10 mb-4">Working with Your Insurance Company</h3>
          <p className="text-dark/80 leading-relaxed">
            Storm damage tree removal is often covered by homeowner&apos;s insurance. We
            work with insurance companies regularly and can provide the documentation you
            need for your claim. This includes photos of the damage, a written
            description of the work performed, and detailed invoices. We are happy to
            work directly with your adjuster to make the process easier.
          </p>

          <h3 className="mt-10 mb-4">Prevent Future Emergencies</h3>
          <p className="text-dark/80 leading-relaxed">
            The best way to avoid a tree emergency is regular maintenance. Dead branches,
            weak limbs, and structurally unsound trees can all be identified and dealt
            with before a storm hits. Our{" "}
            <Link href="/tree-services/tree-pruning">tree pruning</Link> and{" "}
            <Link href="/tree-services/hazard-tree-assessment">
              hazard tree assessment
            </Link>{" "}
            services help you identify and address potential problems before they become
            emergencies.
          </p>
          <p className="text-dark/80 leading-relaxed">
            If you have trees that worry you, call us at{" "}
            <a href={BUSINESS.phoneHref}>{BUSINESS.phoneFormatted}</a> or{" "}
            <Link href="/contact">request a free estimate</Link>. Our ISA Certified
            Arborist will evaluate your trees and let you know which ones need attention.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact">Get Help Now</Button>
          </div>

          <h3 className="mt-10 mb-4">Related Services</h3>
          <p className="text-dark/80 leading-relaxed">
            After an emergency, you may also need{" "}
            <Link href="/tree-services/tree-removal">tree removal</Link>,{" "}
            <Link href="/tree-services/stump-grinding">stump grinding</Link>, or{" "}
            <Link href="/tree-services/cleanup-wood-hauling">
              site cleanup and wood hauling
            </Link>
            . We can handle all of these in one visit so you do not have to coordinate
            with multiple companies.
          </p>
        </div>
      </section>

      <FAQAccordion items={faqs} title="Emergency Tree Service FAQs" />
      <ProcessCards />
      <CTACard />
    </>
  );
}
