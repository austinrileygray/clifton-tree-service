import { BUSINESS } from "@/lib/constants";
import { Button } from "./Button";
import Image from "next/image";

export function CTACard() {
  return (
    <section className="py-20 px-8 max-md:px-4 max-md:py-12">
      <div className="max-w-container mx-auto">
        <div className="bg-primary rounded-large text-white text-center p-[3em] max-md:p-8 max-sm:px-4 max-sm:rounded-medium flex flex-col items-center">
          <h2 className="text-white mb-4">
            Want a free estimate for your project?
          </h2>
          <p className="text-[1.5em] leading-[1.33] mb-[1em] max-w-text opacity-90 max-md:text-[1.25em]">
            Get in touch today to schedule your free quote.
          </p>
          <Button href="/contact" large>
            Get a Free Estimate
          </Button>
          <div className="flex flex-col sm:flex-row gap-4 mt-10 items-center">
            <a
              href={`mailto:${BUSINESS.email}`}
              className="flex items-center gap-4 text-white hover:text-secondary"
            >
              <Image
                src="/images/email-icon.svg"
                alt="Email Clifton Tree Service"
                width={25}
                height={25}
                className="max-w-[25px] mb-0"
              />
              <span className="text-left tracking-[0.5px]">{BUSINESS.email}</span>
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="flex items-center gap-4 text-white hover:text-secondary"
            >
              <Image
                src="/images/phone-icon.svg"
                alt="Call Clifton Tree Service"
                width={25}
                height={25}
                className="max-w-[25px] mb-0"
              />
              <span className="text-left tracking-[0.5px]">{BUSINESS.phoneFormatted}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
