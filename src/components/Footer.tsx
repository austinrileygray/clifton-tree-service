import Link from "next/link";
import Image from "next/image";
import { BUSINESS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-secondary-light py-20 px-8 max-md:px-4 max-md:py-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex justify-between items-stretch max-lg:flex-col max-lg:items-start">
          {/* Logo */}
          <div className="flex-shrink-0 max-lg:mb-12">
            <Link href="/">
              <Image
                src="/images/clifton-tree-service-dark.svg"
                alt="Clifton Tree Service"
                width={175}
                height={88}
                className="max-w-[175px] mb-0"
              />
            </Link>
          </div>

          {/* Columns */}
          <div className="flex gap-[3em] max-md:flex-col max-md:gap-8">
            {/* Services Column */}
            <div className="flex-1">
              <p className="font-semibold tracking-[1px] uppercase text-[0.8em] mb-4">
                Services
              </p>
              <Link href="/tree-services" className="block text-dark font-normal text-[0.8em] py-2 hover:underline">
                Tree Care
              </Link>
              <Link href="/tree-services/wildfire-mitigation" className="block text-dark font-normal text-[0.8em] py-2 hover:underline">
                Wildfire Mitigation
              </Link>
              <Link href="/wood-chips" className="block text-dark font-normal text-[0.8em] py-2 hover:underline">
                Wood Chips
              </Link>
            </div>

            {/* Company Column */}
            <div className="flex-1">
              <p className="font-semibold tracking-[1px] uppercase text-[0.8em] mb-4">
                Company
              </p>
              <Link href="/careers" className="block text-dark font-normal text-[0.8em] py-2 hover:underline">
                Job Openings
              </Link>
              <Link href="/gallery" className="block text-dark font-normal text-[0.8em] py-2 hover:underline">
                Gallery
              </Link>
              <Link href="/reviews" className="block text-dark font-normal text-[0.8em] py-2 hover:underline">
                Reviews
              </Link>
              <Link href="/about" className="block text-dark font-normal text-[0.8em] py-2 hover:underline">
                About Us
              </Link>
              <Link href="/contact#faqs" className="block text-dark font-normal text-[0.8em] py-2 hover:underline">
                FAQs
              </Link>
            </div>

            {/* Contact Column */}
            <div className="flex-1">
              <p className="font-semibold tracking-[1px] uppercase text-[0.8em] mb-4">
                Contact
              </p>
              <Link href="/contact" className="block text-dark font-normal text-[0.8em] py-2 hover:underline">
                Get in Touch
              </Link>
              <span className="block text-dark font-normal text-[0.8em] py-2">
                {BUSINESS.phoneFormatted}
              </span>
              <a href={`mailto:${BUSINESS.email}`} className="block text-dark font-normal text-[0.8em] py-2 hover:underline">
                {BUSINESS.email}
              </a>

              {/* Social Icons */}
              <div className="flex gap-4 mt-2">
                <a href={BUSINESS.social.yelp} target="_blank" rel="noopener noreferrer" className="py-2" aria-label="Yelp">
                  <Image src="/images/yelp.svg" alt="Yelp" width={24} height={24} className="mb-0" />
                </a>
                <a href={BUSINESS.social.instagram} target="_blank" rel="noopener noreferrer" className="py-2" aria-label="Instagram">
                  <Image src="/images/instagram-dark.svg" alt="Instagram" width={24} height={24} className="mb-0" />
                </a>
                <a href={BUSINESS.social.facebook} target="_blank" rel="noopener noreferrer" className="py-2" aria-label="Facebook">
                  <Image src="/images/facebook-dark.svg" alt="Facebook" width={24} height={24} className="mb-0" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Attribution */}
        <div className="flex flex-col items-center mt-12 text-[0.9em] opacity-75 text-center">
          <div className="max-w-[86px] mt-8 mb-4">
            <Image
              src="/images/TCIA-member-logo.png"
              alt="TCIA Member"
              width={86}
              height={60}
              className="object-contain mb-0"
            />
          </div>
          <p className="font-semibold mb-1">Licensed, Bonded, and Insured</p>
          <p className="mb-1">Washington State Contractor License: {BUSINESS.license}</p>
          <p className="mb-4">Bonded &amp; Insured for your protection &mdash; Certificates available upon request.</p>
          <p className="mb-2">&copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm flex-wrap justify-center">
            <Link href="/privacy-policy" className="text-dark/75 font-normal hover:underline">Privacy Policy</Link>
            <span className="text-dark/50">|</span>
            <Link href="/terms-conditions" className="text-dark/75 font-normal hover:underline">Terms &amp; Conditions</Link>
            <span className="text-dark/50">|</span>
            <span className="text-dark/75 font-normal">
              Website Design by{" "}
              <a href="https://www.concurrentstudio.com/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                Concurrent Studio
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
