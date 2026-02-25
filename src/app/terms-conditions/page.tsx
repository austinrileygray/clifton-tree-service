import type { Metadata } from "next";
import { BUSINESS } from "@/lib/constants";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms & Conditions | Clifton Tree Service",
  description: `Terms and Conditions for ${BUSINESS.name}. Read our policies on services, estimates, liability, and more.`,
  alternates: { canonical: "/terms-conditions" },
};

export default function TermsConditionsPage() {
  return (
    <section className="py-20 px-8 max-md:px-4">
      <div className="max-w-text mx-auto">
        <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
        <h1 className="mb-8">Terms &amp; Conditions</h1>
        <p className="text-dark/60 mb-8">Last updated: February 2026</p>

        <div className="space-y-6 text-dark/80 leading-relaxed">
          <h3>Agreement to Terms</h3>
          <p>
            By accessing or using the {BUSINESS.name} website, you agree to be
            bound by these Terms and Conditions. If you do not agree with any
            part of these terms, you should not use our website.
          </p>

          <h3>Services</h3>
          <p>
            {BUSINESS.name} provides tree care services including but not limited
            to tree removal, tree pruning, stump grinding, wildfire mitigation,
            emergency tree services, and plant healthcare in the Leavenworth, WA
            area and surrounding communities. All services are subject to
            availability and on-site assessment.
          </p>

          <h3>Estimates and Pricing</h3>
          <p>
            Free estimates are provided based on an on-site assessment of the
            work to be performed. Estimates are valid for 30 days from the date
            of issuance. Final pricing may vary if site conditions differ from
            the initial assessment. A 50% deposit is required to schedule work,
            with the remaining balance due upon project completion.
          </p>

          <h3>Cancellation Policy</h3>
          <p>
            If you need to cancel or reschedule a project, please notify us at
            least 48 hours in advance. Cancellations made less than 48 hours
            before the scheduled start date may be subject to a cancellation fee.
          </p>

          <h3>Liability</h3>
          <p>
            {BUSINESS.name} is licensed, bonded, and insured (License #
            {BUSINESS.license}). We carry comprehensive liability insurance to
            protect both our crew and your property. While we take every
            precaution to prevent damage, we are not responsible for
            pre-existing conditions, underground utilities not properly marked,
            or damage caused by circumstances beyond our control.
          </p>

          <h3>Wood Chip Delivery</h3>
          <p>
            Free wood chip delivery is offered as a courtesy service. Wood chips
            are a byproduct of our tree work and vary in composition, size, and
            species. We cannot guarantee specific chip types, delivery timing, or
            quantities. By requesting wood chips, you agree that {BUSINESS.name}{" "}
            is not liable for any issues arising from the use of delivered wood
            chips.
          </p>

          <h3>Website Use</h3>
          <p>
            The content on this website is provided for informational purposes
            only. While we strive to keep information accurate and up-to-date, we
            make no warranties about the completeness or accuracy of the content.
            You use this website at your own risk.
          </p>

          <h3>Intellectual Property</h3>
          <p>
            All content on this website, including text, images, logos, and
            graphics, is the property of {BUSINESS.name} and is protected by
            copyright laws. You may not reproduce, distribute, or use any content
            without our written permission.
          </p>

          <h3>Contact</h3>
          <p>
            For questions about these Terms and Conditions, contact us at{" "}
            <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> or{" "}
            <a href={BUSINESS.phoneHref}>{BUSINESS.phoneFormatted}</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
