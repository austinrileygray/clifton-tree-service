import type { Metadata } from "next";
import Image from "next/image";
import { BUSINESS, REVIEWS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Get a Free Tree Service Estimate | Clifton Tree Service",
  description:
    "Request your free tree service estimate today. ISA Certified Arborists serving Leavenworth, Lake Wenatchee, Plain, Cashmere, and Wenatchee, WA.",
  alternates: { canonical: "/free-estimate" },
};

export default function FreeEstimatePage() {
  return (
    <section className="py-20 px-8 max-md:px-4">
      <div className="max-w-narrow mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-primary-light tracking-[1px] uppercase font-semibold mb-2 text-sm">
            Free Estimate
          </p>
          <h1>Get Your Free Estimate Today</h1>
          <p className="text-lg text-dark/70 mt-4">
            Tell us about your project and we will get back to you within one
            business day. No obligation, no pressure.
          </p>
        </div>

        {/* Trust Signals */}
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          <div className="flex items-center gap-2">
            <Image
              src="/images/Google-logo.png"
              alt="Google Reviews"
              width={24}
              height={24}
            />
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Image
                  key={i}
                  src="/images/review-star.svg"
                  alt="Star"
                  width={16}
                  height={16}
                />
              ))}
            </div>
            <span className="text-dark/70 text-sm font-semibold">
              {BUSINESS.googleReviewCount}+ Reviews
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Image
              src="/images/ISA-Member-On-Staff.png"
              alt="ISA Certified Arborist"
              width={32}
              height={32}
              className="object-contain"
            />
            <span className="text-dark/70 text-sm font-semibold">
              ISA Certified
            </span>
          </div>
          <span className="text-dark/70 text-sm font-semibold flex items-center">
            Licensed &bull; Bonded &bull; Insured
          </span>
        </div>

        {/* Jobber Form */}
        <div className="bg-white rounded-medium p-2 shadow-lg mb-16">
          <iframe
            src={`https://clienthub.getjobber.com/client_hubs/${BUSINESS.embeds.jobberFormId}/public/work_request/embedded_new`}
            title="Get a Free Estimate"
            className="w-full min-h-[700px] rounded-medium border-0"
          />
        </div>

        {/* Review Quotes */}
        <div className="text-center mb-8">
          <p className="text-primary-light tracking-[1px] uppercase font-semibold mb-2 text-sm">
            What Our Customers Say
          </p>
          <h2>Don&apos;t Just Take Our Word for It</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.slice(0, 3).map((review, index) => (
            <div key={index} className="bg-white rounded-medium p-8">
              <div className="flex mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Image
                    key={i}
                    src="/images/review-star.svg"
                    alt="Star"
                    width={16}
                    height={16}
                  />
                ))}
              </div>
              <p className="text-dark/80 leading-relaxed mb-4">
                &ldquo;{review.quote}&rdquo;
              </p>
              <p className="font-semibold text-dark">{review.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
