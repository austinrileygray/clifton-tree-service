import type { Metadata } from "next";
import Image from "next/image";
import { InternalHero } from "@/components/InternalHero";
import { CTACard } from "@/components/CTACard";

export const metadata: Metadata = {
  title: "About Clifton Tree Service | Certified Arborists in Leavenworth, WA",
  description:
    "Our team is made up of dedicated and passionate tree workers who take pride in their craft.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <InternalHero
        eyebrow="About Us"
        title="Meet Colby & Izzy"
        image="/images/colby-and-izzy.jpg"
        imageAlt="Colby McArthur and Izzy Clark, owners of Clifton Tree Service in Leavenworth WA"
        breadcrumbs={[{ label: "About" }]}
      />

      {/* Founders Section */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          <div className="text-dark/80 leading-relaxed space-y-4">
            <p>
              Colby McArthur started his career in tree care and maintenance
              working for Jonny Clifton. Through his time working with Jonny,
              his passion for arboriculture grew and Colby purchased Clifton
              Tree Service. With a background in technical rescue and a passion
              for climbing, Colby has a deep commitment to safety.
            </p>
            <p>
              Izzy Clark is passionate about perfecting business operations and
              delivering exceptional customer service. Her background in small
              business ownership and behind-the-scenes work for Clifton Tree
              Service is the backbone that allows the crew to excel out in the
              field. She is committed to making every aspect of the customer
              experience smooth and effortless, a standard that we proudly
              uphold.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-container mx-auto">
          <div className="flex gap-12 items-center max-lg:flex-col">
            <div className="flex-1">
              <Image
                src="/images/clifton-tree-service-gallery-1_1.avif"
                alt="Clifton Tree Service crew working together in Leavenworth WA"
                width={600}
                height={400}
                className="rounded-r-[50px] w-full h-auto object-cover"
              />
            </div>
            <div className="flex-1">
              <p className="text-primary-light tracking-[1px] uppercase font-semibold mb-2 text-sm">
                The Team
              </p>
              <h2 className="mb-4">Our Crew &amp; Culture</h2>
              <p className="text-dark/70 leading-relaxed">
                At Clifton Tree Services, our company culture is rooted in a deep
                respect for nature and a strong commitment to safety. Our team is
                made up of dedicated and passionate tree workers who take pride in
                their craft, ensuring that every job is done with precision and
                care. We value the well-being of both our employees and the
                environment, maintaining the highest safety standards in every
                project we undertake. With a certified arborist always on staff, we
                are able to provide detailed assessments of trees, offering expert
                guidance to preserve the health and beauty of your landscape.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTACard />
    </>
  );
}
