import type { Metadata } from "next";
import { Button } from "@/components/Button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You! | Clifton Tree Service",
  description:
    "Thank you for contacting Clifton Tree Service. We will be in touch within 1 business day.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/thank-you" },
};

export default function ThankYouPage() {
  return (
    <section className="py-20 px-8 max-md:px-4 min-h-[60vh] flex items-center justify-center">
      <div className="text-center max-w-text mx-auto">
        <p className="text-primary-light tracking-[1px] uppercase font-semibold mb-2 text-sm">
          Message Received
        </p>
        <h1 className="mb-4">Thanks for Reaching Out!</h1>
        <p className="text-lg text-dark/70 mb-4">
          We got your message. Izzy will call you within 1 business day to talk
          about your project and schedule a time for Colby to visit your
          property.
        </p>
        <p className="text-dark/60 mb-8">
          In the meantime, check out what our customers are saying about us.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/reviews" large>
            Read Our Reviews
          </Button>
          <Link
            href="/"
            className="inline-block border-2 border-primary text-primary rounded-[5px] font-semibold leading-[1.25] py-6 px-8 text-[1.25em] transition-all duration-100 ease-in-out hover:bg-primary hover:text-white active:scale-95"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
