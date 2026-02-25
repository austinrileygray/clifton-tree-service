import type { Metadata } from "next";
import { BUSINESS } from "@/lib/constants";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy | Clifton Tree Service",
  description: `Privacy Policy for ${BUSINESS.name}. Learn how we collect, use, and protect your information.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-20 px-8 max-md:px-4">
      <div className="max-w-text mx-auto">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
        <h1 className="mb-8">Privacy Policy</h1>
        <p className="text-dark/60 mb-8">Last updated: February 2026</p>

        <div className="space-y-6 text-dark/80 leading-relaxed">
          <h3>Information We Collect</h3>
          <p>
            When you use our website or contact us, we may collect the following
            information: your name, email address, phone number, physical
            address, and details about your tree service needs. This information
            is collected when you fill out our contact form, request a free
            estimate, apply for a job, or request wood chip delivery.
          </p>

          <h3>How We Use Your Information</h3>
          <p>
            We use your information to respond to your inquiries, provide
            estimates for tree services, schedule appointments, deliver wood
            chips, process job applications, and communicate about your projects.
            We may also use your contact information to follow up on completed
            services and request feedback.
          </p>

          <h3>Third-Party Services</h3>
          <p>
            Our website uses the following third-party services that may collect
            data: Google Analytics for website traffic analysis, Jobber for work
            request management, OwnrOps for survey forms, and SociableKit for
            displaying Google Reviews. Each of these services has their own
            privacy policies governing how they handle your data.
          </p>

          <h3>Data Security</h3>
          <p>
            We take reasonable measures to protect your personal information from
            unauthorized access, disclosure, alteration, or destruction. Our
            website uses HTTPS encryption to protect data transmitted between
            your browser and our servers.
          </p>

          <h3>Cookies</h3>
          <p>
            Our website uses cookies for analytics purposes through Google
            Analytics. These cookies help us understand how visitors use our
            site so we can improve your experience. You can disable cookies in
            your browser settings at any time.
          </p>

          <h3>Your Rights</h3>
          <p>
            You may request access to, correction of, or deletion of your
            personal information at any time. To make such a request, please
            contact us at{" "}
            <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> or call us
            at <a href={BUSINESS.phoneHref}>{BUSINESS.phoneFormatted}</a>.
          </p>

          <h3>Contact Us</h3>
          <p>
            If you have any questions about this Privacy Policy, please contact
            us:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              Email:{" "}
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
            </li>
            <li>
              Phone:{" "}
              <a href={BUSINESS.phoneHref}>{BUSINESS.phoneFormatted}</a>
            </li>
            <li>
              Address: {BUSINESS.address.street}, {BUSINESS.address.city},{" "}
              {BUSINESS.address.state} {BUSINESS.address.zip}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
