import type { Metadata } from "next";
import Script from "next/script";
import { InternalHero } from "@/components/InternalHero";
import { CTACard } from "@/components/CTACard";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Clifton Tree Service Reviews | 5-Star Rated in Leavenworth, WA",
  description:
    "Quality Service = Outstanding Results. Here's why our customers love hiring Clifton Tree Service.",
  alternates: {
    canonical: "/reviews",
  },
};

export default function ReviewsPage() {
  return (
    <>
      <InternalHero
        eyebrow="Reviews"
        title="Quality Service = Outstanding Results"
        breadcrumbs={[{ label: "Reviews" }]}
      />

      <section className="pb-20 px-8 max-md:px-4">
        <div className="max-w-narrow mx-auto">
          <div
            className="sk-ww-google-reviews"
            data-embed-id={BUSINESS.embeds.sociableKitReviews}
          />
          <Script
            src="https://widgets.sociablekit.com/google-reviews/widget.js"
            strategy="lazyOnload"
          />
        </div>
      </section>

      <CTACard />
    </>
  );
}
