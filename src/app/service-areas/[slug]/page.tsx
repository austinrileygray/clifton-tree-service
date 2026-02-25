import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUSINESS, SERVICES, SERVICE_AREAS } from "@/lib/constants";
import { LOCATION_DATA, getLocationBySlug } from "@/lib/location-data";
import { InternalHero } from "@/components/InternalHero";
import { FAQAccordion, FAQSchema } from "@/components/FAQAccordion";
import { CTACard } from "@/components/CTACard";
import { Button } from "@/components/Button";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return LOCATION_DATA.map((location) => ({
    slug: location.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};

  return {
    title: location.title,
    description: location.metaDescription,
    alternates: {
      canonical: `${BUSINESS.url}/service-areas/${location.slug}`,
    },
    openGraph: {
      title: location.title,
      description: location.metaDescription,
      url: `${BUSINESS.url}/service-areas/${location.slug}`,
      type: "website",
    },
  };
}

export default async function LocationPage({ params }: PageProps) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

  const serviceArea = SERVICE_AREAS.find((area) => area.slug === slug);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "TreeService",
    name: BUSINESS.name,
    url: `${BUSINESS.url}/service-areas/${location.slug}`,
    telephone: BUSINESS.phoneFormatted,
    email: BUSINESS.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.state,
      postalCode: BUSINESS.address.zip,
    },
    areaServed: {
      "@type": "City",
      name: location.name,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: "Chelan County, WA",
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(BUSINESS.googleRating),
      reviewCount: String(BUSINESS.googleReviewCount),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <FAQSchema items={location.faqs} />

      <InternalHero
        eyebrow={location.distance}
        title={location.heroTitle}
        description={serviceArea?.description}
        image="/images/worksite1_1.avif"
        imageAlt={`Tree service in ${location.name}, WA - Clifton Tree Service`}
        breadcrumbs={[
          { label: "Service Areas", href: "/service-areas" },
          { label: location.name },
        ]}
      />

      {/* Main Content */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          {/* Tree Types and Common Issues */}
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-8 mb-12">
            <div className="bg-white rounded-medium p-8">
              <h3 className="text-[1.25em] mb-4">Common Tree Species</h3>
              <ul className="space-y-2">
                {location.treeTypes.map((tree) => (
                  <li key={tree} className="flex items-center gap-2 text-dark/80">
                    <span className="text-primary-light flex-shrink-0">&#9679;</span>
                    {tree}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-medium p-8">
              <h3 className="text-[1.25em] mb-4">Common Tree Issues</h3>
              <ul className="space-y-2">
                {location.commonIssues.map((issue) => (
                  <li key={issue} className="flex items-center gap-2 text-dark/80">
                    <span className="text-secondary flex-shrink-0">&#9888;</span>
                    {issue}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Main Body Content */}
          <div
            className="prose prose-lg max-w-none [&_h3]:text-[1.75em] [&_h3]:font-semibold [&_h3]:mt-8 [&_h3]:mb-4 [&_p]:text-dark/80 [&_p]:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: location.content }}
          />
        </div>
      </section>

      {/* Services Available */}
      <section className="py-20 px-8 max-md:px-4 bg-primary text-white">
        <div className="max-w-container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-white">
              Our Services in {location.name}
            </h2>
            <p className="text-lg text-white/70 max-w-text mx-auto mt-4">
              We offer our complete range of professional tree care services to
              {" "}{location.name} residents and businesses.
            </p>
          </div>
          <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-6">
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

      {/* FAQs */}
      <FAQAccordion
        items={location.faqs}
        title={`FAQs About Tree Service in ${location.name}`}
      />

      {/* Other Service Areas */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-container mx-auto">
          <h2 className="text-center mb-8">Other Areas We Serve</h2>
          <div className="grid grid-cols-4 max-lg:grid-cols-3 max-md:grid-cols-2 gap-4">
            {SERVICE_AREAS.filter((area) => area.slug !== slug).map((area) => (
              <Link
                key={area.slug}
                href={`/service-areas/${area.slug}`}
                className="bg-white rounded-medium p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-200 font-normal"
              >
                <h4 className="text-[1.125em]">{area.name}</h4>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTACard />
    </>
  );
}
