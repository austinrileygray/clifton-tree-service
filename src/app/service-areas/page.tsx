import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, SERVICE_AREAS, SERVICES } from "@/lib/constants";
import { InternalHero } from "@/components/InternalHero";
import { CTACard } from "@/components/CTACard";

export const metadata: Metadata = {
  title: "Tree Service Areas | Leavenworth, Wenatchee & Chelan County | Clifton Tree Service",
  description:
    "Clifton Tree Service provides professional tree removal, pruning, stump grinding, and wildfire mitigation across Chelan County, WA. Serving Leavenworth, Lake Wenatchee, Plain, Cashmere, Wenatchee, Peshastin, and Dryden.",
  alternates: {
    canonical: `${BUSINESS.url}/service-areas`,
  },
};

export default function ServiceAreasPage() {
  return (
    <>
      <InternalHero
        eyebrow="Service Areas"
        title="Areas We Serve"
        description="Clifton Tree Service is based in Leavenworth, WA and proudly serves communities throughout the Upper Wenatchee Valley and Chelan County. From Lake Wenatchee to Wenatchee and everywhere in between, our ISA Certified Arborist and experienced crew deliver professional tree care you can trust."
        breadcrumbs={[{ label: "Service Areas" }]}
      />

      {/* Service Area Grid */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-container mx-auto">
          <div className="text-center mb-12">
            <h2>Communities We Serve in Chelan County</h2>
            <p className="text-lg text-dark/70 max-w-text mx-auto mt-4">
              We provide full-service tree care to residential and commercial
              properties across Chelan County. Click on any location below to
              learn more about our services in that area.
            </p>
          </div>
          <div className="grid grid-cols-3 max-lg:grid-cols-2 max-md:grid-cols-1 gap-6">
            {SERVICE_AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`/service-areas/${area.slug}`}
                className="block bg-white rounded-medium p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 group font-normal"
              >
                <h3 className="text-[1.5em] mb-2 group-hover:text-primary-light transition-colors">
                  {area.name}
                </h3>
                <p className="text-dark/70 mb-4">{area.description}</p>
                <span className="text-primary-light font-semibold group-hover:underline">
                  View Services &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-20 px-8 max-md:px-4 bg-primary text-white">
        <div className="max-w-container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-white">Services Available in All Areas</h2>
            <p className="text-lg text-white/70 max-w-text mx-auto mt-4">
              Every community we serve gets access to our full range of
              professional tree care services.
            </p>
          </div>
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-6">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/tree-services/${service.slug}`}
                className="flex items-center gap-4 bg-white/10 rounded-medium p-6 hover:bg-white/20 transition-colors font-normal"
              >
                <span className="text-secondary text-xl flex-shrink-0">
                  &#10003;
                </span>
                <div>
                  <h4 className="text-white text-[1.125em] mb-1">
                    {service.name}
                  </h4>
                  <p className="text-white/70 text-sm mb-0">
                    {service.shortDesc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Local */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          <h2 className="text-center mb-8">
            Why Choose a Local Chelan County Tree Service
          </h2>
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-8">
            <div className="bg-white rounded-medium p-8">
              <h4 className="text-[1.25em] mb-3">Local Knowledge</h4>
              <p className="text-dark/70">
                We live and work in the Upper Wenatchee Valley. We know the
                local tree species, soil conditions, weather patterns, and
                wildfire risks specific to each community we serve.
              </p>
            </div>
            <div className="bg-white rounded-medium p-8">
              <h4 className="text-[1.25em] mb-3">Fast Response</h4>
              <p className="text-dark/70">
                Based in Leavenworth, we are within 25 minutes of every
                community in our service area. For emergencies, that proximity
                means faster response when you need it most.
              </p>
            </div>
            <div className="bg-white rounded-medium p-8">
              <h4 className="text-[1.25em] mb-3">ISA Certified</h4>
              <p className="text-dark/70">
                Our ISA Certified Arborist brings professional expertise to
                every job, ensuring your trees receive the proper care based on
                species-specific best practices.
              </p>
            </div>
            <div className="bg-white rounded-medium p-8">
              <h4 className="text-[1.25em] mb-3">Licensed &amp; Insured</h4>
              <p className="text-dark/70">
                We hold Washington State contractor license CLIFTTS765MN and
                carry comprehensive liability and workers' compensation
                insurance for your protection.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTACard />
    </>
  );
}
