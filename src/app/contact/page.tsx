import type { Metadata } from "next";
import Image from "next/image";
import { BUSINESS } from "@/lib/constants";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQAccordion, FAQSchema } from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Contact Clifton Tree Service | Free Estimates in Leavenworth, WA",
  description:
    "Request a free estimate for tree removal, pruning, stump grinding, and wildfire mitigation in Leavenworth, WA. Call us at (509) 398-2840 or fill out our form.",
  alternates: { canonical: "/contact" },
};

const FAQS = [
  {
    question: "What can I expect during your crew's visit?",
    answer:
      'You can expect to have your property looking as clean as it was before our arrival. We chip all branches and material up to 8" in diameter. The remaining trunk section is cut into 16" lengths (standard firewood length) and piled as firewood near the base of the tree cut down.',
  },
  {
    question: "What do you do with wood chips?",
    answer:
      "We give away wood chips for free to the surrounding community. If you would like chips on your property, we can broadcast the chips, or chip into our dump truck and dump the chips where you want them.",
  },
  {
    question: "How do you remove trees in tight spaces?",
    answer:
      "We climb most of the trees we cut down! This involves using a harness, ropes, and spurs to climb the tree and cut branches as we go.",
  },
  {
    question: "Can you remove a tree without causing damage to the area below?",
    answer:
      "Yes! We use a variety of techniques to lower branches and trunk sections safely without damaging the area below.",
  },
  {
    question: "How do I pay?",
    answer:
      "We prefer to accept checks or bank transfers through QuickBooks. We can accommodate a credit card payment but have to charge an additional 3.5%.",
  },
  {
    question: "How big is your crew?",
    answer:
      "The number of arborists on a job depends on the size of the project. For large removals, our crew consists of four people. For smaller limbing or pruning, we may send a two-person crew.",
  },
  {
    question: "What is spurless climbing?",
    answer:
      "Spurless climbing is a technique used for limbing or pruning live trees. Spurless climbing means the climber does not use spurs or spikes to climb the tree. Instead, the climbers use ropes to fully support themselves.",
  },
  {
    question: "Why shouldn't you use spurs for pruning and limbing?",
    answer:
      "Spurs have sharp metal spikes that stab into the tree and allow a climber to stand on the tree. This damages the tree's cambium layer and bark which can allow insects or diseases to more easily get into the tree. Additionally, spurs leave visible marks on the tree that can be unsightly.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="pt-12 pb-20 px-8 max-md:px-4 relative">
        <Image
          src="/images/tree.svg"
          alt=""
          width={300}
          height={300}
          className="absolute top-24 -left-4 opacity-5 w-auto pointer-events-none"
        />
        <div className="max-w-container mx-auto relative">
          <Breadcrumbs items={[{ label: "Contact" }]} />
          <div className="flex gap-[3em] max-lg:flex-col">
            {/* Left - Contact Info (Sticky) */}
            <div className="w-1/2 max-lg:w-full lg:sticky lg:top-24 lg:self-start pt-4">
              <p className="text-primary-light tracking-[1px] uppercase font-semibold mb-4 leading-[1.33]">
                Contact
              </p>
              <h1>Request a Free Estimate on Your Project</h1>
              <p className="text-dark/70 mt-4 mb-8">
                Tell us more about your project and we&apos;ll be in touch to
                schedule an on-site visit and provide a free estimate.
              </p>

              <div className="mt-10 space-y-4">
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center gap-4 text-dark hover:text-primary-light transition-colors"
                >
                  <Image
                    src="/images/phone-dark.svg"
                    alt="Call Clifton Tree Service"
                    width={25}
                    height={25}
                    className="max-w-[25px] mb-0"
                  />
                  <span className="tracking-[0.5px]">
                    {BUSINESS.phoneFormatted}
                  </span>
                </a>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="flex items-center gap-4 text-dark hover:text-primary-light transition-colors"
                >
                  <Image
                    src="/images/email-dark.svg"
                    alt="Email Clifton Tree Service"
                    width={25}
                    height={25}
                    className="max-w-[25px] mb-0"
                  />
                  <span className="tracking-[0.5px]">{BUSINESS.email}</span>
                </a>
                <a
                  href={BUSINESS.social.yelp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-dark hover:text-primary-light transition-colors"
                >
                  <Image
                    src="/images/yelp.svg"
                    alt="Clifton Tree Service on Yelp"
                    width={25}
                    height={25}
                    className="max-w-[25px] mb-0"
                  />
                  <span className="tracking-[0.5px]">yelp.com/biz/clifton-tree-service-leavenworth</span>
                </a>
              </div>
            </div>

            {/* Right - Jobber Form */}
            <div className="w-1/2 max-lg:w-full max-lg:mt-8">
              <div className="bg-white p-4 relative z-50">
                <iframe
                  src={`https://clienthub.getjobber.com/client_hubs/${BUSINESS.embeds.jobberFormId}/public/work_request/embedded_new`}
                  title="Request a Free Estimate - Clifton Tree Service"
                  className="w-full min-h-[700px] border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQAccordion items={FAQS} title="FAQs" />
      <FAQSchema items={FAQS} />
    </>
  );
}
