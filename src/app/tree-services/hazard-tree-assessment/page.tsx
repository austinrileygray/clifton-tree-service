import type { Metadata } from "next";
import Link from "next/link";
import { InternalHero } from "@/components/InternalHero";
import { ProcessCards } from "@/components/ProcessCards";
import { CTACard } from "@/components/CTACard";
import { Button } from "@/components/Button";
import { FAQAccordion, FAQSchema } from "@/components/FAQAccordion";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Hazard Tree Assessment Leavenworth WA | Certified Arborist",
  description:
    "Professional hazard tree assessment in Leavenworth, WA by an ISA Certified Arborist. Identify dangerous trees before they fail. Written reports for insurance, real estate, and peace of mind. Free estimates from Clifton Tree Service.",
  alternates: {
    canonical: `${BUSINESS.url}/tree-services/hazard-tree-assessment`,
  },
};

const faqs = [
  {
    question: "What is a hazard tree assessment?",
    answer:
      "A hazard tree assessment is a professional evaluation of a tree to determine if it poses a risk of failure. Our ISA Certified Arborist inspects the tree's structure, root zone, trunk, canopy, and surrounding area. He looks for signs of decay, disease, structural weakness, and other problems that could cause the tree to fall or drop branches.",
  },
  {
    question: "How do I know if I have a hazard tree?",
    answer:
      "Common signs of a hazard tree include dead branches in the canopy, cracks or splits in the trunk, mushrooms or fungus growing at the base, leaning that has increased over time, exposed or damaged roots, and bark falling off large sections. If you see any of these signs, it is worth having a professional take a look.",
  },
  {
    question: "How much does a hazard tree assessment cost?",
    answer:
      "The cost depends on the number of trees to assess and the complexity of the evaluation. A single-tree assessment is straightforward and affordable. Larger property-wide assessments take more time. We provide pricing when you contact us so there are no surprises.",
  },
  {
    question: "Do you provide written hazard tree reports?",
    answer:
      "Yes. We provide written reports that document the tree's condition, the specific hazards identified, and our recommended course of action. These reports are useful for insurance claims, real estate transactions, and your own records.",
  },
  {
    question: "Can a hazard tree be saved instead of removed?",
    answer:
      "Sometimes, yes. If the hazard is limited to specific branches or a manageable structural issue, pruning or cabling can reduce the risk. However, if the tree has significant decay, a compromised root system, or severe structural problems, removal is usually the safest option. Our arborist will give you an honest recommendation.",
  },
  {
    question: "Who needs a hazard tree assessment?",
    answer:
      "Homeowners with large trees near their home, driveway, or play areas should consider an assessment. Property buyers benefit from knowing about tree hazards before closing. Insurance companies sometimes require assessments. HOAs and property managers use them to protect residents and reduce liability.",
  },
  {
    question: "How often should trees be assessed for hazards?",
    answer:
      "We recommend having large trees near structures assessed every few years, or after any major storm. Trees change over time, and new hazards can develop from disease, insect damage, weather events, or changes in the surrounding landscape. Regular assessment helps catch problems before they become emergencies.",
  },
];

export default function HazardTreeAssessmentPage() {
  return (
    <>
      <FAQSchema items={faqs} />

      <InternalHero
        eyebrow="Hazard Tree Assessment"
        title="Hazard Tree Assessment in Leavenworth, WA"
        description="Not sure if a tree on your property is safe? Our ISA Certified Arborist provides professional hazard tree evaluations with written reports. We help homeowners, buyers, and property managers in Leavenworth, Lake Wenatchee, Plain, Cashmere, and throughout Chelan County."
        image="/images/worksite4.jpg"
        imageAlt="Hazard tree assessment by ISA Certified Arborist in Leavenworth WA"
        breadcrumbs={[
          { label: "Tree Services", href: "/tree-services" },
          { label: "Hazard Tree Assessment" },
        ]}
      >
        <div className="mt-6">
          <Button href="/contact">Schedule an Assessment</Button>
        </div>
      </InternalHero>

      {/* Main Content */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          <h2 className="mb-6">Professional Tree Risk Evaluation</h2>
          <p className="text-dark/80 leading-relaxed">
            Trees are a wonderful part of living in the Leavenworth area. But a tree
            that is dead, diseased, or structurally unsound can be a serious danger.
            Falling trees and large branches cause property damage, injuries, and even
            fatalities every year. The problem is that many hazard trees do not look
            dangerous from the outside. Decay and structural weakness can be hidden
            inside the trunk or underground in the root system.
          </p>
          <p className="text-dark/80 leading-relaxed">
            That is why professional hazard tree assessment matters. A trained arborist
            knows what to look for and how to evaluate the risk a tree poses. At Clifton
            Tree Service, our ISA Certified Arborist, Colby McArthur, conducts thorough
            hazard tree assessments for homeowners, property buyers, HOAs, and property
            managers throughout Chelan County.
          </p>

          <h3 className="mt-10 mb-4">What We Look For</h3>
          <p className="text-dark/80 leading-relaxed">
            A hazard tree assessment is a detailed inspection of the tree and its
            surroundings. Our arborist examines several key areas:
          </p>
          <ul className="list-disc pl-6 mb-6 text-dark/80 leading-relaxed space-y-2">
            <li>
              <strong>Root zone.</strong> We check for exposed roots, heaving soil,
              root damage from construction, and signs of root decay. A tree with a
              compromised root system can topple even in moderate wind.
            </li>
            <li>
              <strong>Trunk.</strong> We look for cracks, splits, cavities, cankers,
              and signs of decay. We check for lean and whether the lean has changed
              over time. Fungal fruiting bodies like mushrooms at the base are a sign
              of internal rot.
            </li>
            <li>
              <strong>Branch structure.</strong> Dead branches, crossed limbs, weak
              branch attachments, and co-dominant stems all increase the risk of
              failure. We identify which branches pose the greatest risk.
            </li>
            <li>
              <strong>Canopy.</strong> Thin or one-sided canopies can indicate root
              problems or internal decay. Dieback in the upper canopy is often a sign
              that the tree is in decline.
            </li>
            <li>
              <strong>Targets.</strong> A hazard tree is only a hazard if there is
              something it could hit. We evaluate what is in the fall zone, including
              buildings, driveways, walkways, play areas, and other high-use areas.
            </li>
          </ul>

          <h3 className="mt-10 mb-4">Signs Your Tree May Be Hazardous</h3>
          <p className="text-dark/80 leading-relaxed">
            While a professional assessment is the best way to know for sure, here are
            some warning signs that a tree on your property may need attention:
          </p>
          <ul className="list-disc pl-6 mb-6 text-dark/80 leading-relaxed space-y-2">
            <li>Large dead branches in the canopy that could fall</li>
            <li>Mushrooms or shelf fungus growing on the trunk or at the base</li>
            <li>Cracks or deep splits in the trunk</li>
            <li>The tree is leaning more than it used to</li>
            <li>Bark is peeling off or missing from large sections of the trunk</li>
            <li>The tree has been damaged by storms, construction, or vehicles</li>
            <li>Sawdust or small holes from boring insects</li>
            <li>The soil around the base is heaving or the roots are lifting</li>
          </ul>
          <p className="text-dark/80 leading-relaxed">
            If you notice any of these signs, do not wait. A tree that seems stable
            today can fail without warning, especially during a wind or snow storm. Call
            us and we will come take a look.
          </p>

          <h3 className="mt-10 mb-4">Written Reports for Insurance and Real Estate</h3>
          <p className="text-dark/80 leading-relaxed">
            Our hazard tree assessments include a written report when needed. The report
            documents the condition of the tree, the specific hazards identified, the
            risk level, and our recommended course of action. These reports are valuable
            in several situations:
          </p>
          <ul className="list-disc pl-6 mb-6 text-dark/80 leading-relaxed space-y-2">
            <li>
              <strong>Insurance claims.</strong> If a tree fails and causes damage,
              having a prior assessment can support your claim or demonstrate that you
              took reasonable steps to address the risk.
            </li>
            <li>
              <strong>Real estate transactions.</strong> Buyers and sellers can use a
              hazard tree report to understand and address risks before closing.
            </li>
            <li>
              <strong>HOA and property management.</strong> Written assessments help
              boards and managers make informed decisions about tree maintenance and
              removal.
            </li>
            <li>
              <strong>Peace of mind.</strong> Knowing the condition of your trees gives
              you confidence and helps you plan for maintenance or removal.
            </li>
          </ul>

          <h3 className="mt-10 mb-4">What Happens After the Assessment</h3>
          <p className="text-dark/80 leading-relaxed">
            After evaluating your trees, Colby will walk you through his findings and
            recommendations. Depending on the situation, the recommendation may be:
          </p>
          <ul className="list-disc pl-6 mb-6 text-dark/80 leading-relaxed space-y-2">
            <li>
              <strong>No action needed.</strong> The tree is healthy and stable. We may
              recommend monitoring it over time.
            </li>
            <li>
              <strong>Pruning.</strong> Removing dead branches or reducing weight can
              lower the risk without removing the tree.
            </li>
            <li>
              <strong>Removal.</strong> If the tree is too far gone or the risk is too
              high, removal is the safest option. We can handle the{" "}
              <Link href="/tree-services/tree-removal">tree removal</Link> as a
              separate project.
            </li>
          </ul>
          <p className="text-dark/80 leading-relaxed">
            We never recommend removal unless it is genuinely necessary. Our goal is to
            help you keep healthy trees and take care of the ones that pose a real risk.
          </p>

          <h3 className="mt-10 mb-4">Schedule Your Hazard Tree Assessment</h3>
          <p className="text-dark/80 leading-relaxed">
            If you have trees that concern you, call us at{" "}
            <a href={BUSINESS.phoneHref}>{BUSINESS.phoneFormatted}</a> or{" "}
            <Link href="/contact">request an appointment online</Link>. Our arborist
            will visit your property, evaluate your trees, and give you clear,
            actionable information.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact">Schedule an Assessment</Button>
          </div>

          <h3 className="mt-10 mb-4">Related Services</h3>
          <p className="text-dark/80 leading-relaxed">
            Hazard tree assessment often leads to other services. Our clients also rely
            on our{" "}
            <Link href="/tree-services/tree-removal">tree removal</Link>,{" "}
            <Link href="/tree-services/tree-pruning">tree pruning</Link>,{" "}
            <Link href="/tree-services/emergency-tree-service">
              emergency tree service
            </Link>
            , and{" "}
            <Link href="/tree-services/tree-assessment">
              tree assessment and consulting
            </Link>{" "}
            services.
          </p>
        </div>
      </section>

      <FAQAccordion items={faqs} title="Hazard Tree Assessment FAQs" />
      <ProcessCards />
      <CTACard />
    </>
  );
}
