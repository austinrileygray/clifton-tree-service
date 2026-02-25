import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InternalHero } from "@/components/InternalHero";
import { ProcessCards } from "@/components/ProcessCards";
import { CTACard } from "@/components/CTACard";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Professional Tree Services in Leavenworth, WA",
  description:
    "Full-range tree services in Leavenworth, WA and Chelan County. Tree removal, pruning, stump grinding, wildfire mitigation, emergency service, and more from certified arborists.",
  alternates: {
    canonical: `${BUSINESS.url}/tree-services`,
  },
};

const SERVICES_GRID = [
  {
    name: "Tree Removal",
    icon: "/images/pine-round-green.svg",
    description:
      "When a tree is dead, sick or has become a threat to the surrounding area, it likely needs to be removed. Or, in some instances, trees need to be cleared.",
    href: "/contact",
    buttonLabel: "Get a Free Estimate",
  },
  {
    name: "Tree Maintenance & Pruning",
    icon: "/images/pine-tree-green.svg",
    description:
      "Proper pruning can improve the overall health, structure, and aesthetics of trees. Our arborists can help your trees reach their full potential.",
    href: "/contact",
    buttonLabel: "Get a Free Estimate",
  },
  {
    name: "Stump Grinding",
    icon: "/images/stump-grinding-green.svg",
    description:
      "Once a tree is removed, the leftover stump leaves an unusable space in your yard. Our stump grinding services effectively remove the stump, restoring your property\u2019s appearance and ensuring it blends seamlessly with the surroundings.",
    href: "/contact",
    buttonLabel: "Get a Free Estimate",
  },
  {
    name: "Wildfire Mitigation",
    icon: "/images/wildfire-mitigation.svg",
    description:
      "When it comes to protecting your home or vacation property from the dangers of wildfires, one of the most influential, proactive steps you can take is to remove potential fuel sources from around your property. This means removing trees, shrubs, and other vegetation that could act as kindling for a fire.",
    href: "/tree-services/wildfire-mitigation",
    buttonLabel: "Learn More",
  },
  {
    name: "Emergency + Hazard Tree Removal",
    icon: "/images/storm-cloud-green.svg",
    description:
      "Storms and high wind can cause sudden and unexpected failure of the trees on your property, resulting in damage to your structures or with trees that are uprooted, broken or hung up in the surrounding trees. Often times these events can be time sensitive and require specific techniques and equipment.",
    href: "/contact",
    buttonLabel: "Get a Free Estimate",
  },
  {
    name: "Site Cleanup + Wood Hauling",
    icon: "/images/pine-cone-green.svg",
    description:
      "Removing and pruning trees is undeniably dirty work, yet one of the most consistent compliments we receive is for our meticulous attention to cleaning up our work sites and minimizing our impact on your property. Even when large trees leave behind significant wood debris after removal, our comprehensive wood haul-away services ensure your property is cleared and restored, leaving it pristine\u2014as if the tree was never there.",
    href: "/contact",
    buttonLabel: "Get a Free Estimate",
  },
];

export default function TreeServicesPage() {
  return (
    <>
      <InternalHero
        eyebrow="Tree Services"
        title="Comprehensive Tree Care Solutions for Your Property"
        description="Clifton Tree Service offers a wide range of professional solutions to meet your tree care needs. From tree removal and pruning to emergency services, our team of skilled arborists is committed to providing top-quality care for your trees."
        image="/images/clifton-tree-service-gallery-30_1.avif"
        imageAlt="Clifton Tree Service professional tree care in Leavenworth WA"
        breadcrumbs={[
          { label: "Tree Services" },
        ]}
      />

      {/* Services Grid */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-container mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary-light tracking-[1px] uppercase font-semibold mb-2 text-sm">
              What We Do
            </p>
            <h2>Our Tree Care Services</h2>
          </div>

          <div className="grid grid-cols-3 max-lg:grid-cols-2 max-md:grid-cols-1 gap-6">
            {SERVICES_GRID.map((service) => (
              <Link
                key={service.name}
                href={service.href}
                className="block bg-white rounded-medium p-8 text-center hover:shadow-lg transition-shadow duration-200 font-normal"
              >
                <Image
                  src={service.icon}
                  alt={service.name}
                  width={64}
                  height={64}
                  className="mx-auto mb-4"
                />
                <h4 className="mb-3">{service.name}</h4>
                <p className="text-dark/70 mb-6">{service.description}</p>
                <span className="inline-block bg-secondary text-dark rounded-[5px] font-semibold py-3 px-6 text-sm">
                  {service.buttonLabel}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProcessCards />
      <CTACard />
    </>
  );
}
