import type { Metadata } from "next";
import Link from "next/link";
import { InternalHero } from "@/components/InternalHero";
import { ProcessCards } from "@/components/ProcessCards";
import { CTACard } from "@/components/CTACard";
import { Button } from "@/components/Button";
import { FAQAccordion, FAQSchema } from "@/components/FAQAccordion";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Plant Healthcare Services Leavenworth WA",
  description:
    "Professional plant healthcare in Leavenworth, WA. Disease treatment, pest control, soil care, and ongoing tree health management from an ISA Certified Arborist. Free estimates from Clifton Tree Service.",
  alternates: {
    canonical: `${BUSINESS.url}/tree-services/plant-healthcare`,
  },
};

const faqs = [
  {
    question: "What is plant healthcare?",
    answer:
      "Plant healthcare (PHC) is a proactive approach to keeping your trees and plants healthy. Instead of waiting for problems to appear, PHC focuses on prevention through proper soil care, watering practices, pest monitoring, disease treatment, and regular inspections. It is like preventive medicine for your trees.",
  },
  {
    question: "What tree diseases are common in the Leavenworth area?",
    answer:
      "Common tree diseases in the Upper Wenatchee Valley include pine bark beetle infestation, Dothistroma needle blight, Armillaria root rot, western gall rust, and various fungal infections. Douglas fir and Ponderosa pine are especially susceptible to certain pests and diseases. Early detection is key to effective treatment.",
  },
  {
    question: "How do I know if my tree is sick?",
    answer:
      "Signs of tree disease include yellowing or browning needles out of season, thinning canopy, dead branches, bark that peels or falls off, mushrooms growing at the base, sawdust or small holes from insects, sticky sap oozing from the trunk, and abnormal growths or galls. If you see any of these signs, it is a good idea to have an arborist take a look.",
  },
  {
    question: "Can a diseased tree be saved?",
    answer:
      "Many diseased trees can be treated and saved if the problem is caught early enough. Treatment depends on the specific disease or pest involved. Options include targeted treatments, improving soil conditions, adjusting watering, and pruning infected branches. In some cases, if the disease has progressed too far, removal may be the best option to prevent spread to nearby trees.",
  },
  {
    question: "How much does plant healthcare cost?",
    answer:
      "Costs vary based on the number of trees, the type of treatment needed, and the scope of the plan. A single-tree treatment is less expensive than an ongoing property-wide program. We provide clear pricing during our assessment visit so you know what to expect.",
  },
  {
    question: "How often should I have my trees inspected?",
    answer:
      "We recommend having your trees inspected by a certified arborist at least once a year. This allows us to catch problems early before they become serious. If you have high-value trees or trees that have had past issues, more frequent monitoring may be recommended.",
  },
  {
    question: "Do you treat pest infestations in trees?",
    answer:
      "Yes. We diagnose and treat pest infestations including bark beetles, aphids, spider mites, tent caterpillars, and other common pests in the Leavenworth area. Treatment methods depend on the pest and the severity of the infestation. Our arborist will recommend the most effective approach for your situation.",
  },
];

export default function PlantHealthcarePage() {
  return (
    <>
      <FAQSchema items={faqs} />

      <InternalHero
        eyebrow="Plant Healthcare"
        title="Plant Healthcare Services in Leavenworth, WA"
        description="Keep your trees healthy, strong, and beautiful with professional plant healthcare from Clifton Tree Service. Our ISA Certified Arborist provides disease diagnosis, pest treatment, soil care, and ongoing health management for properties in Leavenworth, Lake Wenatchee, Plain, Cashmere, and Chelan County."
        image="/images/worksite2_1.avif"
        imageAlt="Plant healthcare and tree health management in Leavenworth WA"
        breadcrumbs={[
          { label: "Tree Services", href: "/tree-services" },
          { label: "Plant Healthcare" },
        ]}
      >
        <div className="mt-6">
          <Button href="/contact">Get a Free Estimate</Button>
        </div>
      </InternalHero>

      {/* Main Content */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          <h2 className="mb-6">Proactive Tree Health Management</h2>
          <p className="text-dark/80 leading-relaxed">
            Most people think about tree care only when something goes wrong. A tree
            dies. Branches break. Insects move in. By then, the damage is done and the
            options are limited. Plant healthcare takes a different approach. It focuses
            on keeping your trees healthy so problems are less likely to happen in the
            first place.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Think of it like going to the doctor for a checkup instead of waiting until
            you are sick. Regular monitoring, proper care, and early treatment keep your
            trees strong and help them live longer. For homeowners in the Leavenworth
            area, where trees are a major part of the property and the landscape, plant
            healthcare is a smart investment.
          </p>

          <h3 className="mt-10 mb-4">What Plant Healthcare Includes</h3>
          <p className="text-dark/80 leading-relaxed">
            Our plant healthcare program covers every aspect of tree and plant health.
            Here is what we offer:
          </p>
          <ul className="list-disc pl-6 mb-6 text-dark/80 leading-relaxed space-y-2">
            <li>
              <strong>Annual tree inspections.</strong> Our arborist examines your trees
              for signs of disease, pest activity, structural problems, and nutrient
              deficiencies. We catch issues early when they are easier and less expensive
              to treat.
            </li>
            <li>
              <strong>Disease diagnosis and treatment.</strong> When we identify a
              disease, we recommend and carry out the appropriate treatment. This may
              include targeted applications, pruning infected branches, or adjusting site
              conditions to limit disease spread.
            </li>
            <li>
              <strong>Pest identification and control.</strong> We monitor for bark
              beetles, aphids, spider mites, tent caterpillars, and other pests common in
              the Upper Wenatchee Valley. We use targeted treatments that address the
              specific pest while minimizing impact on beneficial insects.
            </li>
            <li>
              <strong>Soil health assessment.</strong> Healthy soil is the foundation of
              healthy trees. We evaluate soil conditions and recommend amendments or
              practices to improve nutrient availability and root health.
            </li>
            <li>
              <strong>Watering guidance.</strong> Proper watering is critical,
              especially during the dry Leavenworth summers. We provide recommendations
              on how much and how often to water your trees based on species, size, and
              soil type.
            </li>
            <li>
              <strong>Mulching recommendations.</strong> Proper mulching conserves
              moisture, regulates soil temperature, and adds organic matter. We advise
              on the right type and depth of mulch for your trees.
            </li>
          </ul>

          <h3 className="mt-10 mb-4">Common Tree Health Issues in the Leavenworth Area</h3>
          <p className="text-dark/80 leading-relaxed">
            The Upper Wenatchee Valley has specific tree health challenges that
            homeowners should be aware of. The combination of dry summers, cold winters,
            dense forests, and native pest populations creates conditions that stress
            trees and make them vulnerable.
          </p>
          <p className="text-dark/80 leading-relaxed">
            <strong>Bark beetles</strong> are one of the biggest threats to Ponderosa
            pine in the Leavenworth area. These small insects bore under the bark and
            disrupt the tree&apos;s ability to transport water and nutrients. Infestations
            can kill a large tree in a single season. Trees that are stressed by drought,
            overcrowding, or poor soil are the most vulnerable.
          </p>
          <p className="text-dark/80 leading-relaxed">
            <strong>Root rot</strong> caused by fungi like Armillaria is another common
            problem. It attacks the root system and can go unnoticed until the tree
            starts to decline or suddenly falls. Trees with root rot are especially
            dangerous because they can fail without any visible warning above ground.
          </p>
          <p className="text-dark/80 leading-relaxed">
            <strong>Needle diseases</strong> like Dothistroma blight affect pines and
            cause needle loss, reduced growth, and overall decline. While rarely fatal
            on their own, they weaken the tree and make it more susceptible to other
            problems.
          </p>
          <p className="text-dark/80 leading-relaxed">
            <strong>Drought stress</strong> is increasingly common as summers get drier.
            Trees that do not get enough water become vulnerable to pests and disease.
            Proper watering practices and mulching can make a significant difference.
          </p>

          <h3 className="mt-10 mb-4">Why Plant Healthcare Matters</h3>
          <p className="text-dark/80 leading-relaxed">
            Healthy trees add value to your property. They provide shade, beauty,
            privacy, and habitat for wildlife. A mature tree that has been growing for
            decades is irreplaceable. Losing it to a preventable disease or pest
            infestation is a loss that affects your property for years.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Plant healthcare also saves money in the long run. Treating a disease early
            costs a fraction of what it costs to remove a dead tree and replace it.
            Preventing pest infestations is far less expensive than dealing with the
            damage they cause. And maintaining healthy trees reduces the risk of
            emergency situations that require urgent, costly attention.
          </p>

          <h3 className="mt-10 mb-4">Get Started with Plant Healthcare</h3>
          <p className="text-dark/80 leading-relaxed">
            Whether you have a specific concern about a tree or you want to set up an
            ongoing health management plan for your property, Clifton Tree Service is
            here to help. Call us at{" "}
            <a href={BUSINESS.phoneHref}>{BUSINESS.phoneFormatted}</a> or{" "}
            <Link href="/contact">request a free estimate online</Link>. Our arborist
            will visit your property, assess your trees, and recommend the right plan
            for your needs.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact">Get a Free Estimate</Button>
          </div>

          <h3 className="mt-10 mb-4">Related Services</h3>
          <p className="text-dark/80 leading-relaxed">
            Plant healthcare works best alongside regular{" "}
            <Link href="/tree-services/tree-pruning">tree pruning</Link> and periodic{" "}
            <Link href="/tree-services/tree-assessment">
              tree assessment and consulting
            </Link>
            . If a tree is too far gone, our{" "}
            <Link href="/tree-services/tree-removal">tree removal</Link> team can
            handle it safely. For properties with wildfire risk, combining plant
            healthcare with{" "}
            <Link href="/tree-services/wildfire-mitigation">wildfire mitigation</Link>{" "}
            gives your trees the best chance of long-term survival.
          </p>
        </div>
      </section>

      <FAQAccordion items={faqs} title="Plant Healthcare FAQs" />
      <ProcessCards />
      <CTACard />
    </>
  );
}
