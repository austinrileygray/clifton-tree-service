import type { Metadata } from "next";
import Link from "next/link";
import { InternalHero } from "@/components/InternalHero";
import { ProcessCards } from "@/components/ProcessCards";
import { CTACard } from "@/components/CTACard";
import { Button } from "@/components/Button";
import { FAQAccordion, FAQSchema } from "@/components/FAQAccordion";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Tree Pruning & Trimming Leavenworth WA | Certified Arborist",
  description:
    "Expert tree pruning and trimming in Leavenworth, WA by an ISA Certified Arborist. Crown thinning, deadwood removal, shaping, and maintenance pruning for healthy, beautiful trees. Free estimates from Clifton Tree Service.",
  alternates: {
    canonical: `${BUSINESS.url}/tree-services/tree-pruning`,
  },
};

const faqs = [
  {
    question: "When is the best time to prune trees in Leavenworth?",
    answer:
      "The best time depends on the species. Most deciduous trees are best pruned in late winter or early spring before new growth starts. Conifers like pines and firs can be pruned almost any time, though late winter is ideal. Fruit trees should be pruned in late winter. Our arborist can advise you on the best timing for the specific trees on your property.",
  },
  {
    question: "How much does tree pruning cost?",
    answer:
      "Pruning costs depend on the size of the tree, the amount of work needed, access to the tree, and the type of pruning required. Small ornamental trees cost less than large conifers that require climbing. We provide free on-site estimates with a clear breakdown of what the job involves.",
  },
  {
    question: "What is the difference between pruning and trimming?",
    answer:
      "Pruning is the removal of specific branches for the health or structure of the tree. It is a targeted process done with purpose. Trimming generally refers to shaping a tree for appearance. Both are important, but pruning requires more knowledge of tree biology to do correctly. Our ISA Certified Arborist uses proper pruning techniques on every job.",
  },
  {
    question: "Can pruning save a damaged tree?",
    answer:
      "In many cases, yes. If a tree has storm damage, broken branches, or structural problems, proper pruning can remove the damaged parts and help the tree recover. However, if the damage is too severe, removal may be the better option. Our arborist will evaluate the tree and give you an honest recommendation.",
  },
  {
    question: "How often should trees be pruned?",
    answer:
      "Most mature trees benefit from pruning every 3 to 5 years. Young trees may need more frequent pruning to develop strong structure. Fruit trees often need annual pruning. Trees near your home or power lines may need attention more often for safety. We can set up a maintenance schedule that fits your property.",
  },
  {
    question: "Will pruning hurt my tree?",
    answer:
      "When done correctly, pruning helps your tree. It removes dead or diseased wood, improves air flow, and strengthens the structure. Bad pruning, like topping, can harm a tree. That is why it is important to hire a certified arborist who understands tree biology and uses proper cutting techniques.",
  },
  {
    question: "Do you prune fruit trees?",
    answer:
      "Yes. We prune apple, pear, cherry, and other fruit trees throughout the Leavenworth area. Proper pruning improves fruit production, reduces disease risk, and keeps the tree at a manageable size. We recommend pruning fruit trees in late winter while they are still dormant.",
  },
];

export default function TreePruningPage() {
  return (
    <>
      <FAQSchema items={faqs} />

      <InternalHero
        eyebrow="Tree Pruning & Trimming"
        title="Expert Tree Pruning in Leavenworth, WA"
        description="Healthy trees start with proper pruning. Clifton Tree Service provides professional pruning and trimming for residential and commercial properties across Leavenworth, Lake Wenatchee, Plain, Cashmere, and the greater Chelan County area."
        image="/images/worksite2_1.avif"
        imageAlt="Tree pruning and trimming service in Leavenworth WA"
        breadcrumbs={[
          { label: "Tree Services", href: "/tree-services" },
          { label: "Tree Pruning & Trimming" },
        ]}
      >
        <div className="mt-6">
          <Button href="/contact">Get a Free Estimate</Button>
        </div>
      </InternalHero>

      {/* Main Content */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          <h2 className="mb-6">Professional Tree Pruning and Trimming Services</h2>
          <p className="text-dark/80 leading-relaxed">
            Pruning is the most common tree care practice, and it is also one of the
            most important. Good pruning keeps your trees healthy. It removes dead or
            diseased branches before they become a problem. It improves the tree&apos;s
            structure so it can handle wind and snow loads. And it makes your property
            look better.
          </p>
          <p className="text-dark/80 leading-relaxed">
            But pruning is not as simple as cutting off branches. Every cut affects how
            the tree grows. A bad cut can create an entry point for disease. Removing
            too much can stress the tree. Cutting in the wrong place can ruin the
            tree&apos;s shape. That is why pruning should be done by someone who
            understands tree biology and knows the right techniques.
          </p>
          <p className="text-dark/80 leading-relaxed">
            At Clifton Tree Service, every pruning job is planned and supervised by our
            ISA Certified Arborist, Colby McArthur. He evaluates each tree, identifies
            what needs to be done, and makes sure the work is carried out correctly. The
            result is healthier, safer, and better-looking trees on your property.
          </p>

          <h3 className="mt-10 mb-4">Types of Pruning We Offer</h3>
          <p className="text-dark/80 leading-relaxed">
            Different trees need different types of pruning. Here are the most common
            services we provide for homeowners and businesses in the Leavenworth area:
          </p>
          <ul className="list-disc pl-6 mb-6 text-dark/80 leading-relaxed space-y-2">
            <li>
              <strong>Crown cleaning</strong> removes dead, dying, and diseased branches
              from the tree&apos;s canopy. This is the most basic and important type of
              pruning.
            </li>
            <li>
              <strong>Crown thinning</strong> selectively removes branches to improve air
              flow and let more light through. This reduces wind resistance and helps the
              tree dry out faster after rain, which lowers disease risk.
            </li>
            <li>
              <strong>Crown raising</strong> removes lower branches to provide clearance
              over driveways, walkways, roofs, and sight lines. This is common for
              properties where low-hanging branches are in the way.
            </li>
            <li>
              <strong>Crown reduction</strong> carefully reduces the overall size of the
              tree by cutting back to lateral branches. This is different from topping,
              which damages the tree. Proper reduction maintains the tree&apos;s natural
              shape.
            </li>
            <li>
              <strong>Structural pruning</strong> is done on younger trees to develop a
              strong branch structure early on. This prevents problems later and reduces
              future maintenance costs.
            </li>
            <li>
              <strong>Vista pruning</strong> opens up specific views by selectively
              removing or thinning branches. This is popular in the Leavenworth area
              where mountain and river views add value to properties.
            </li>
          </ul>

          <h3 className="mt-10 mb-4">Why Pruning Matters for Trees in the Pacific Northwest</h3>
          <p className="text-dark/80 leading-relaxed">
            Trees in the Upper Wenatchee Valley face specific challenges. Heavy snow
            loads in winter can break branches that have weak attachment points. Wind
            storms can topple trees that are too top-heavy. Ponderosa pines, Douglas fir,
            and other native species all benefit from regular pruning to maintain strong
            structure.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Pruning also plays a role in wildfire prevention. Raising the crown height by
            removing lower branches eliminates ladder fuels that allow ground fires to
            climb into the canopy. Many of our clients combine pruning with our{" "}
            <Link href="/tree-services/wildfire-mitigation">
              wildfire mitigation
            </Link>{" "}
            service for comprehensive fire protection.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Fruit trees in the Leavenworth and Cashmere areas also need annual pruning.
            Apple, pear, and cherry trees produce better fruit when they are properly
            shaped and maintained. We prune fruit trees in late winter while they are
            dormant, which promotes healthy growth in spring.
          </p>

          <h3 className="mt-10 mb-4">The Danger of Bad Pruning</h3>
          <p className="text-dark/80 leading-relaxed">
            One of the worst things you can do to a tree is top it. Topping is the
            practice of cutting off the top of the tree or cutting large branches back to
            stubs. It looks bad, weakens the tree, and creates a safety hazard because
            the new growth that comes back is weakly attached. A topped tree is more
            likely to fail in a storm than a properly pruned one.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Clifton Tree Service never tops trees. We use proper pruning cuts that follow
            ANSI A300 standards, the nationally accepted guidelines for tree care. Every
            cut we make is designed to help the tree, not harm it.
          </p>

          <h3 className="mt-10 mb-4">Serving Leavenworth and All of Chelan County</h3>
          <p className="text-dark/80 leading-relaxed">
            We provide tree pruning services throughout the Leavenworth area, including
            Lake Wenatchee, Plain, Cashmere, Wenatchee, Peshastin, and Dryden. Whether
            you need a single tree pruned or an entire property maintained, we can help.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Call us at <a href={BUSINESS.phoneHref}>{BUSINESS.phoneFormatted}</a> or{" "}
            <Link href="/contact">request a free estimate</Link> to get started. Our
            arborist will visit your property, evaluate your trees, and recommend the
            pruning work that will give you the best results.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact">Get a Free Estimate</Button>
          </div>

          <h3 className="mt-10 mb-4">Related Services</h3>
          <p className="text-dark/80 leading-relaxed">
            Pruning works best as part of ongoing tree care. Our clients also rely on our{" "}
            <Link href="/tree-services/plant-healthcare">plant healthcare</Link>,{" "}
            <Link href="/tree-services/tree-assessment">
              tree assessment and consulting
            </Link>
            , and{" "}
            <Link href="/tree-services/tree-removal">tree removal</Link> services to
            keep their properties safe and beautiful year-round.
          </p>
        </div>
      </section>

      <FAQAccordion items={faqs} title="Tree Pruning FAQs" />
      <ProcessCards />
      <CTACard />
    </>
  );
}
