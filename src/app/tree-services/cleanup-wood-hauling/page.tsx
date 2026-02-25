import type { Metadata } from "next";
import Link from "next/link";
import { InternalHero } from "@/components/InternalHero";
import { ProcessCards } from "@/components/ProcessCards";
import { CTACard } from "@/components/CTACard";
import { Button } from "@/components/Button";
import { FAQAccordion, FAQSchema } from "@/components/FAQAccordion";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Site Cleanup & Wood Hauling Leavenworth WA",
  description:
    "Professional site cleanup and wood hauling in Leavenworth, WA. We remove branches, logs, brush, and tree debris from your property. Clean job sites guaranteed. Free estimates from Clifton Tree Service.",
  alternates: {
    canonical: `${BUSINESS.url}/tree-services/cleanup-wood-hauling`,
  },
};

const faqs = [
  {
    question: "What does your site cleanup service include?",
    answer:
      "Our site cleanup service includes removing all branches, logs, brush, and wood debris from your property. We rake the area, clean up sawdust and chips, and make sure the site looks better than when we started. We haul everything to the appropriate disposal or recycling location.",
  },
  {
    question: "Can you haul away wood from a tree I cut down myself?",
    answer:
      "Yes. We provide standalone wood hauling for homeowners who have done their own tree work or have accumulated brush and wood debris over time. We will come to your property, load everything up, and haul it away.",
  },
  {
    question: "How much does site cleanup and wood hauling cost?",
    answer:
      "The cost depends on the volume of material to haul, the type of debris, and access to your property. We provide free estimates after seeing the site. If you are combining cleanup with tree removal or other services, the cost is usually more affordable since our crew is already on site.",
  },
  {
    question: "Can I keep some of the wood for firewood?",
    answer:
      "Of course. We can buck the wood into firewood-length rounds and stack it in a location you choose on your property. We will haul away the rest, including branches, brush, and debris. Just let us know what you want to keep.",
  },
  {
    question: "Do you offer brush pile removal?",
    answer:
      "Yes. We remove brush piles of any size from your property. Whether it is from past tree work, storm damage, or yard clearing, we will load it up and haul it away. Removing brush piles also reduces fire risk, which is important in the Leavenworth area.",
  },
  {
    question: "Do you recycle the wood and green waste?",
    answer:
      "We make every effort to recycle and repurpose the material we haul. Wood is often turned into firewood or wood chips. Green waste is composted or chipped for mulch. We avoid sending material to the landfill whenever possible.",
  },
];

export default function CleanupWoodHaulingPage() {
  return (
    <>
      <FAQSchema items={faqs} />

      <InternalHero
        eyebrow="Site Cleanup & Wood Hauling"
        title="Site Cleanup and Wood Hauling in Leavenworth, WA"
        description="Clifton Tree Service removes all the mess so you do not have to. We haul branches, logs, brush, and debris from your property and leave it spotless. Serving Leavenworth, Lake Wenatchee, Plain, Cashmere, and all of Chelan County."
        image="/images/worksite3_1.avif"
        imageAlt="Site cleanup and wood hauling service in Leavenworth WA"
        breadcrumbs={[
          { label: "Tree Services", href: "/tree-services" },
          { label: "Site Cleanup & Wood Hauling" },
        ]}
      >
        <div className="mt-6">
          <Button href="/contact">Get a Free Estimate</Button>
        </div>
      </InternalHero>

      {/* Main Content */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          <h2 className="mb-6">Professional Site Cleanup and Debris Removal</h2>
          <p className="text-dark/80 leading-relaxed">
            Tree work creates a lot of debris. Branches, logs, wood chips, sawdust,
            brush, and bark all need to go somewhere. If you have had trees removed,
            pruned, or cleared from your property, you know how much waste gets left
            behind. And cleaning it up yourself takes time, effort, and trips to the
            dump.
          </p>
          <p className="text-dark/80 leading-relaxed">
            That is where Clifton Tree Service comes in. We handle complete site cleanup
            and wood hauling for residential and commercial properties throughout the
            Leavenworth area. When we finish a job, your property looks better than when
            we started. No mess. No leftover piles. No debris in the corners. Just a
            clean, finished site.
          </p>

          <h3 className="mt-10 mb-4">What We Clean Up and Haul Away</h3>
          <p className="text-dark/80 leading-relaxed">
            Our cleanup and hauling service covers every type of tree and yard debris
            you might have on your property. Here is what we handle:
          </p>
          <ul className="list-disc pl-6 mb-6 text-dark/80 leading-relaxed space-y-2">
            <li>
              <strong>Logs and wood rounds.</strong> We load and haul large pieces of
              wood from tree removal projects. If you want to keep some as firewood, we
              can buck it to length and stack it for you.
            </li>
            <li>
              <strong>Branches and limbs.</strong> From pruning projects to storm damage,
              we remove all branch material from your property.
            </li>
            <li>
              <strong>Brush piles.</strong> Old brush piles are fire hazards and pest
              habitat. We load them up and haul them away.
            </li>
            <li>
              <strong>Wood chips and sawdust.</strong> We clean up the chips and dust
              left from tree cutting and stump grinding.
            </li>
            <li>
              <strong>Bark, needles, and leaves.</strong> We rake and remove organic
              debris so your yard looks clean and well-maintained.
            </li>
            <li>
              <strong>Construction site debris.</strong> If you are building and need
              cleared wood and brush removed, we handle that too.
            </li>
          </ul>

          <h3 className="mt-10 mb-4">Cleanup as Part of Tree Service</h3>
          <p className="text-dark/80 leading-relaxed">
            Site cleanup is included in our standard tree service. When Clifton Tree
            Service removes a tree, prunes your trees, or does wildfire mitigation work,
            we always clean up before we leave. That means raking the area, loading the
            debris, and hauling it all away. You do not need to hire a separate company
            to deal with the mess.
          </p>
          <p className="text-dark/80 leading-relaxed">
            This is one of the things our clients appreciate most about working with us.
            Some tree companies cut the tree and leave the cleanup to you. We do not
            operate that way. A clean job site is part of doing the job right, and it is
            part of every project we take on.
          </p>

          <h3 className="mt-10 mb-4">Standalone Cleanup and Hauling</h3>
          <p className="text-dark/80 leading-relaxed">
            We also provide standalone site cleanup and wood hauling. If you have debris
            on your property from past tree work, storm damage, or your own yard
            maintenance, we will come out and haul it away. This is a popular service
            for homeowners who have accumulated brush piles, log stacks, or other debris
            over time and want to get their property cleaned up.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Removing debris from your property is about more than appearance. Old wood
            piles attract insects. Brush piles are fire hazards, especially during the
            dry summers in the Upper Wenatchee Valley. Clearing this material makes your
            property safer and more enjoyable.
          </p>

          <h3 className="mt-10 mb-4">Firewood Processing</h3>
          <p className="text-dark/80 leading-relaxed">
            Many of our clients in the Leavenworth area heat their homes with wood
            stoves. If you want to keep the wood from a tree removal for firewood, we
            can process it for you. We buck the logs into firewood lengths, split larger
            rounds if needed, and stack the wood wherever you want on your property. The
            rest of the branches, brush, and debris we haul away.
          </p>
          <p className="text-dark/80 leading-relaxed">
            This is a great way to get value from a tree that needs to come down. You
            get firewood for the winter, and we take care of the cleanup. It is a win
            for everyone.
          </p>

          <h3 className="mt-10 mb-4">Where the Debris Goes</h3>
          <p className="text-dark/80 leading-relaxed">
            We are committed to responsible disposal and recycling of tree debris. Wood
            is repurposed into firewood, chips, or mulch whenever possible. Green waste
            is composted or taken to approved disposal facilities. We avoid sending
            material to the landfill and try to find the best use for everything we
            haul.
          </p>

          <h3 className="mt-10 mb-4">Serving Leavenworth and Chelan County</h3>
          <p className="text-dark/80 leading-relaxed">
            Clifton Tree Service provides site cleanup and wood hauling throughout
            Leavenworth, Lake Wenatchee, Plain, Cashmere, Wenatchee, Peshastin, Dryden,
            and all of Chelan County. Whether you need a small brush pile removed or a
            major cleanup after a tree project, we are here to help.
          </p>
          <p className="text-dark/80 leading-relaxed">
            Call us at <a href={BUSINESS.phoneHref}>{BUSINESS.phoneFormatted}</a> or{" "}
            <Link href="/contact">request a free estimate online</Link>. We will come
            see the site and give you a clear quote for the cleanup.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact">Get a Free Estimate</Button>
          </div>

          <h3 className="mt-10 mb-4">Related Services</h3>
          <p className="text-dark/80 leading-relaxed">
            Site cleanup goes hand in hand with our other services. If you also need{" "}
            <Link href="/tree-services/tree-removal">tree removal</Link>,{" "}
            <Link href="/tree-services/stump-grinding">stump grinding</Link>, or{" "}
            <Link href="/tree-services/wildfire-mitigation">
              wildfire mitigation
            </Link>
            , we can bundle everything into one project for convenience and value.
          </p>
        </div>
      </section>

      <FAQAccordion items={faqs} title="Site Cleanup & Wood Hauling FAQs" />
      <ProcessCards />
      <CTACard />
    </>
  );
}
