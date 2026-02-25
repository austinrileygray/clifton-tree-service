import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Job Application | Clifton Tree Service",
  description:
    "Apply to work with Clifton Tree Service in Leavenworth, WA. We are looking for dedicated arborists and crew members to join our team.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/job-application" },
};

export default function JobApplicationPage() {
  return (
    <section className="pt-12 pb-20 px-8 max-md:px-4 relative">
      <div className="max-w-narrow mx-auto">
        <Breadcrumbs
          items={[
            { label: "Careers", href: "/careers" },
            { label: "Application" },
          ]}
        />
        <p className="text-primary-light tracking-[1px] uppercase font-semibold mb-4 leading-[1.33]">
          Careers
        </p>
        <h1>Application</h1>

        <div className="mt-8" style={{ height: "2225px" }}>
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLSchFcilthBsaBNslpGPO90p76MzNk6PTg6ZVLsdF3za1L-AQw/viewform?embedded=true"
            title="Job Application Form"
            className="w-full h-full border-0"
          >
            Loading…
          </iframe>
        </div>

        <div className="mt-8">
          <Link
            href="/careers"
            className="text-primary-light font-semibold hover:underline"
          >
            &larr; Back to All Jobs
          </Link>
        </div>
      </div>
    </section>
  );
}
