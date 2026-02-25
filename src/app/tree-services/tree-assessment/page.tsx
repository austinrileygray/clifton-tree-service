import type { Metadata } from "next";
import Link from "next/link";
import { InternalHero } from "@/components/InternalHero";
import { ProcessCards } from "@/components/ProcessCards";
import { CTACard } from "@/components/CTACard";
import { Button } from "@/components/Button";
import { FAQAccordion, FAQSchema } from "@/components/FAQAccordion";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Tree Assessment & Arborist Consulting",
  description:
    "Professional tree assessment and arborist consulting in Leavenworth, WA. Expert evaluations, written reports, and tree care planning from an ISA Certified Arborist. Free estimates from Clifton Tree Service.",
  alternates: {
    canonical: `${BUSINESS.url}/tree-services/tree-assessment`,
  },
};

const faqs = [
  {
    question: "What is a tree assessment?",
    answer:
      "A tree assessment is a professional evaluation of one or more trees on your property. Our ISA Certified Arborist inspects the tree's health, structure, species, age, and condition. He identifies any problems and provides recommendations for care, treatment, or removal. Assessments can be informal consultations or detailed written reports depending on your needs.",
  },
  {
    question: "When should I get a tree assessment?",
    answer:
      "You should get a tree assessment when you are buying or selling property, planning construction near trees, concerned about a tree's health, dealing with a neighbor dispute about trees, preparing for wildfire season, or just want to understand what your trees need to stay healthy. It is also a good idea after any major storm.",
  },
  {
    question: "What is the difference between a tree assessment and a hazard tree assessment?",
    answer:
      "A tree assessment is a broad evaluation of tree health, species, condition, and care needs. A hazard tree assessment focuses specifically on whether a tree poses a risk of failure and could harm people or property. We offer both services. If you are mainly concerned about safety, a hazard tree assessment is the right choice.",
  },
  {
    question: "Do you provide written arborist reports?",
    answer:
      "Yes. We provide detailed written reports that include our findings, the condition of each tree evaluated, any problems identified, and our recommendations. These reports are used for insurance claims, real estate transactions, permit applications, construction planning, and personal records.",
  },
  {
    question: "How much does a tree assessment cost?",
    answer:
      "Costs vary depending on the number of trees, the level of detail needed, and whether a written report is required. A quick consultation on a single tree is less expensive than a full property-wide assessment with a written report. Contact us for a quote based on your specific needs.",
  },
  {
    question: "Can you help with tree preservation during construction?",
    answer:
      "Yes. Construction is one of the leading causes of tree decline because heavy equipment, soil compaction, and root damage can harm trees that are not properly protected. Our arborist can create a tree preservation plan that identifies which trees to protect, establishes protection zones, and guides the construction team on how to minimize damage.",
  },
  {
    question: "Do you consult on tree planting and species selection?",
    answer:
      "Yes. Choosing the right tree for the right location is one of the best investments you can make. Our arborist can recommend species that are well-suited to the Leavenworth climate, your soil conditions, and your property goals. Proper species selection prevents many future problems.",
  },
  {
    question: "Can your assessment help with insurance or permit applications?",
    answer:
      "Absolutely. Our written reports carry the weight of an ISA Certified Arborist's professional opinion. They are regularly used for insurance claims, county permit applications, development projects, and legal matters involving trees.",
  },
];

export default function TreeAssessmentPage() {
  return (
    <>
      <FAQSchema items={faqs} />

      <InternalHero
        eyebrow="Tree Assessment & Consulting"
        title="Tree Assessment and Arborist Consulting in Leavenworth, WA"
        description="Get expert advice on your trees from an ISA Certified Arborist. Clifton Tree Service provides professional tree assessments, written reports, and consulting for homeowners, buyers, builders, and property managers in Leavenworth, Lake Wenatchee, Plain, Cashmere, and Chelan County."
        image="/images/worksite1_1.avif"
        imageAlt="Tree assessment and arborist consulting in Leavenworth WA"
        breadcrumbs={[
          { label: "Tree Services", href: "/tree-services" },
          { label: "Tree Assessment & Consulting" },
        ]}
      >
        <div className="mt-6">
          <Button href="/contact">Schedule a Consultation</Button>
        </div>
      </InternalHero>

      {/* Main Content */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          <h2 className="mb-6">Expert Arborist Evaluations and Reports</h2>
          <p className="text-dark/80 leading-relaxed">
            Trees are long-lived, valuable assets on your property. But they are also
            living things that change over time. They grow, they age, they get sick, and
            they respond to changes in their environment. Understanding what your trees
            need and what risks they may pose requires expertise that most homeowners do
            not have. That is where professional tree assessment comes in.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Clifton Tree Service provides tree assessment and arborist consulting for
            property owners throughout the Leavenworth area. Our ISA Certified Arborist,
            Colby McArthur, brings years of experience working with the specific tree
            species, soils, and conditions found in the Upper Wenatchee Valley. He can
            evaluate your trees, answer your questions, and provide the information you
            need to make good decisions about your property.
          </p>

          <h3 className="mt-10 mb-4">What a Tree Assessment Covers</h3>
          <p className="text-dark/80 leading-relaxed">
            A tree assessment is a thorough evaluation of the trees on your property. Our
            arborist examines each tree and considers:
          </p>
          <ul className="list-disc pl-6 mb-6 text-dark/80 leading-relaxed space-y-2">
            <li>
              <strong>Species identification.</strong> Knowing the species tells us about
              the tree&apos;s growth rate, mature size, common health issues, and
              expected lifespan.
            </li>
            <li>
              <strong>Health and vigor.</strong> We look at canopy density, leaf or needle
              color, growth rate, and overall vitality to assess how healthy the tree is.
            </li>
            <li>
              <strong>Structural integrity.</strong> We check for cracks, cavities,
              co-dominant stems, weak branch attachments, and other structural issues that
              could lead to failure.
            </li>
            <li>
              <strong>Disease and pest activity.</strong> We identify signs of infection,
              infestation, and other health problems that need attention.
            </li>
            <li>
              <strong>Root health.</strong> We evaluate the root zone for damage, decay,
              soil compaction, and other issues that affect the tree&apos;s stability and
              health.
            </li>
            <li>
              <strong>Site conditions.</strong> We consider the tree&apos;s environment,
              including soil type, drainage, sunlight, competition from other trees, and
              proximity to structures.
            </li>
            <li>
              <strong>Maintenance needs.</strong> Based on our findings, we recommend
              specific actions like pruning, treatment, monitoring, or removal.
            </li>
          </ul>

          <h3 className="mt-10 mb-4">Who Benefits from Tree Assessment</h3>
          <p className="text-dark/80 leading-relaxed">
            Tree assessment is valuable for many different people and situations:
          </p>
          <p className="text-dark/80 leading-relaxed">
            <strong>Homeowners</strong> who want to understand the health and condition of
            their trees. Maybe you moved into a property with mature trees and are not
            sure what they need. Maybe a tree looks different than it used to and you
            want to know why. An assessment gives you clear answers and a plan.
          </p>
          <p className="text-dark/80 leading-relaxed">
            <strong>Property buyers</strong> who want to know what they are getting.
            Trees can add significant value to a property, but they can also be a
            liability if they are in poor condition. An assessment before purchase helps
            you understand the tree-related costs and risks you may face.
          </p>
          <p className="text-dark/80 leading-relaxed">
            <strong>Builders and developers</strong> who need to work around existing
            trees. Construction can damage trees if they are not properly protected. Our
            arborist can create tree preservation plans that identify which trees to save,
            how to protect them during construction, and where new trees should be
            planted.
          </p>
          <p className="text-dark/80 leading-relaxed">
            <strong>HOAs and property managers</strong> who are responsible for trees on
            common areas or multi-unit properties. Regular assessments help you maintain
            your trees, plan for future costs, and reduce liability from tree-related
            incidents.
          </p>
          <p className="text-dark/80 leading-relaxed">
            <strong>Insurance purposes.</strong> If you need documentation about a tree&apos;s
            condition for an insurance claim or to demonstrate that you are maintaining
            your property responsibly, an arborist report provides the evidence you need.
          </p>

          <h3 className="mt-10 mb-4">Written Arborist Reports</h3>
          <p className="text-dark/80 leading-relaxed">
            When you need documentation, we provide detailed written reports. These
            reports include:
          </p>
          <ul className="list-disc pl-6 mb-6 text-dark/80 leading-relaxed space-y-2">
            <li>Tree species, size, and location</li>
            <li>Detailed description of health and structural condition</li>
            <li>Identified problems and risk factors</li>
            <li>Recommended actions with priority levels</li>
            <li>Photos documenting the findings</li>
            <li>The professional opinion of our ISA Certified Arborist</li>
          </ul>
          <p className="text-dark/80 leading-relaxed">
            These reports are accepted by insurance companies, county offices, lenders,
            and attorneys. They provide a clear, professional record of the trees on your
            property at a specific point in time.
          </p>

          <h3 className="mt-10 mb-4">Tree Planting Consultation</h3>
          <p className="text-dark/80 leading-relaxed">
            Assessment is not just about existing trees. If you are planning to plant
            new trees, our arborist can help you choose the right species for your
            location. The Leavenworth area has specific soil conditions, elevation,
            temperature ranges, and moisture levels that favor certain species over
            others. Planting the wrong tree in the wrong spot leads to problems down the
            road. We help you get it right from the start.
          </p>

          <h3 className="mt-10 mb-4">Schedule Your Tree Assessment</h3>
          <p className="text-dark/80 leading-relaxed">
            Whether you have questions about a single tree or need a full property
            evaluation, Clifton Tree Service is here to help. Call us at{" "}
            <a href={BUSINESS.phoneHref}>{BUSINESS.phoneFormatted}</a> or{" "}
            <Link href="/contact">request a consultation online</Link>. We will discuss
            your needs, schedule a visit, and provide the expert guidance your trees
            deserve.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact">Schedule a Consultation</Button>
          </div>

          <h3 className="mt-10 mb-4">Related Services</h3>
          <p className="text-dark/80 leading-relaxed">
            Tree assessment often leads to actionable next steps. Our clients also use
            our{" "}
            <Link href="/tree-services/tree-pruning">tree pruning</Link>,{" "}
            <Link href="/tree-services/plant-healthcare">plant healthcare</Link>,{" "}
            <Link href="/tree-services/hazard-tree-assessment">
              hazard tree assessment
            </Link>
            , and{" "}
            <Link href="/tree-services/tree-removal">tree removal</Link> services based
            on our recommendations.
          </p>
        </div>
      </section>

      <FAQAccordion items={faqs} title="Tree Assessment FAQs" />
      <ProcessCards />
      <CTACard />
    </>
  );
}
