"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BUSINESS, REVIEWS } from "@/lib/constants";
import { ServiceCard } from "@/components/ServiceCard";
import { ProcessCards } from "@/components/ProcessCards";
import { CTACard } from "@/components/CTACard";
import { Button } from "@/components/Button";

const CLIENT_LOGOS = [
  { src: "/images/MountainHome.png", alt: "Mountain Home Lodge" },
  { src: "/images/Plain-Valley-Ski-Trails-.avif", alt: "Plain Valley Ski Trails" },
  { src: "/images/Ponderosa.png", alt: "Ponderosa Community Club" },
  { src: "/images/Tamarack.avif", alt: "Tamarack" },
  { src: "/images/DREAMLIKE_LOGO.avif", alt: "Dreamlike" },
];

const HOMEPAGE_SERVICES = [
  { name: "Tree Removal", image: "/images/worksite1_1.avif", href: "/contact", description: "When a tree is dead, sick or has become a threat to the surrounding area, it likely needs to be removed. Or, in some instances, trees need to be cleared.", buttonLabel: "Get a Quote" },
  { name: "Tree Maintenance & Pruning", image: "/images/worksite2_1.avif", href: "/contact", description: "Proper pruning can improve the overall health, structure, and aesthetics of trees. Our arborists can help your trees reach their full potential.", buttonLabel: "Get a Quote" },
  { name: "Stump Grinding", image: "/images/stump-grinding_1.avif", href: "/contact", description: "Once a tree is removed, the leftover stump leaves an unusable space in your yard. Our stump grinding services effectively remove the stump, restoring your property\u2019s appearance and ensuring it blends seamlessly with the surroundings.", buttonLabel: "Get a Quote" },
  { name: "Wildfire Mitigation", image: "/images/clifton-tree-service-gallery-25_1.avif", href: "/tree-services/wildfire-mitigation", description: "When it comes to protecting your home or vacation property from the dangers of wildfires, one of the most influential, proactive steps you can take is to remove potential fuel sources from around your property.", buttonLabel: "Learn More" },
  { name: "Emergency & Hazard Tree Removal", image: "/images/worksite4.jpg", href: "/contact", description: "Storms and high winds can cause sudden and unexpected failure of the trees on your property, causing damage to your structures, or trees that are uprooted, broken or hung up in the surrounding trees.", buttonLabel: "Get a Quote" },
  { name: "Site Cleanup & Wood Hauling", image: "/images/worksite3_1.avif", href: "/contact", description: "Removing and pruning trees is undeniably dirty work, yet one of the most consistent compliments we receive is for our meticulous attention to cleaning up our work sites and minimizing our impact on your property.", buttonLabel: "Get a Quote" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center text-white text-left -mt-[113px] pt-[113px]">
        {/* Grayscale BG Image */}
        <div
          className="absolute inset-0 z-[1] grayscale"
          style={{
            backgroundImage: "url('/images/hero-bg-2_1.avif')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Green overlay */}
        <div className="absolute inset-0 z-[2] bg-primary opacity-80" />

        <div className="relative z-10 w-full pb-20 px-8 max-md:px-4">
          <div className="max-w-container mx-auto flex gap-[10%] items-center max-lg:flex-col">
            {/* Left Content */}
            <motion.div
              className="flex-1 max-w-[700px]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h1 className="text-white text-[4.75em] max-lg:text-[3.5em] max-sm:text-[2.5em]">
                Top Rated Tree Service in Leavenworth, WA
              </h1>
              <p className="text-white/80 text-[1.5em] leading-[1.33] max-w-[700px] mb-4">
                We offer tree services in Leavenworth, Lake Wenatchee, Plain,
                Cashmere, and Wenatchee.
              </p>
              <div className="flex flex-wrap gap-0 mb-8 max-md:flex-col">
                {["Tree Removal", "Pruning", "Fire Mitigation", "Stump Grinding"].map((item) => (
                  <span key={item} className="mr-4 mb-2 text-[#a1c2a9] tracking-[1px] uppercase font-normal leading-[1.33]">
                    ✓ {item}
                  </span>
                ))}
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-[2.5em] flex-wrap mt-12">
                <div className="bg-white rounded-[10px] p-2 self-start">
                  <Image
                    src="/images/ISA-Member-On-Staff.png"
                    alt="ISA Certified Arborist Member"
                    width={75}
                    height={115}
                    className="object-contain max-h-[115px] mb-0"
                  />
                </div>
                <Image
                  src="/images/TCIA-member-logo.png"
                  alt="TCIA Member"
                  width={125}
                  height={100}
                  className="object-contain bg-white rounded-[5px] p-2 max-w-[125px] max-h-[100px] mb-0"
                />
                <div className="flex flex-col items-center">
                  <Image
                    src="/images/Google-logo.png"
                    alt="Google Reviews"
                    width={135}
                    height={50}
                    className="object-contain max-w-[135px] mb-1"
                  />
                  <div className="flex gap-[0.5em]">
                    {[...Array(5)].map((_, i) => (
                      <Image
                        key={i}
                        src="/images/review-star.svg"
                        alt="Star"
                        width={15}
                        height={15}
                        className="mb-0"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: OwnrOps Survey Form */}
            <motion.div
              className="w-1/2 max-lg:w-full"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            >
              <div className="bg-primary rounded-medium p-8 pb-6 text-left ml-auto mr-auto">
                <iframe
                  src="https://links.ownrops.com/widget/survey/N8BdZVKvocJMJt1siwPK"
                  title="Get a Free Estimate"
                  className="w-full min-h-[500px] border-0"
                  id="N8BdZVKvocJMJt1siwPK"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section with Client Logos */}
      <section
        className="py-20 px-8 max-md:px-4 max-md:py-12 relative"
        style={{
          backgroundImage: "linear-gradient(180deg, #f7f2ea00, var(--color-secondary-light)), url('/images/topography.svg')",
          backgroundPosition: "0 0, 0 0",
          backgroundSize: "auto, 50%",
        }}
      >
        <div className="max-w-container mx-auto">
          {/* Client Logos */}
          <div className="text-center">
            <p className="text-primary-light tracking-[1px] uppercase font-semibold mb-6 text-sm">
              Organizations we&apos;ve worked with:
            </p>
            <div className="flex flex-wrap justify-around items-center gap-[3em] max-w-[1600px] mx-auto mb-[3em] max-lg:mb-[5em] max-lg:justify-center max-lg:gap-[5%]">
              {CLIENT_LOGOS.map((logo) => (
                <div key={logo.alt} className="flex justify-center items-center h-full max-lg:w-[30%] max-lg:mb-8">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={200}
                    height={100}
                    className="object-contain max-w-[200px] max-h-[100px] mb-0"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Spacer */}
          <div className="h-[9em] max-lg:h-0" />

          {/* About */}
          <div className="flex gap-12 items-center max-lg:flex-col max-md:gap-0">
            <div className="w-1/2 max-md:w-full">
              <Image
                src="/images/worktruck_1.avif"
                alt="Clifton Tree Service work truck in Leavenworth WA"
                width={600}
                height={400}
                className="rounded-r-[50px] w-full h-auto object-cover max-h-[600px] -ml-8 max-md:ml-0 max-md:rounded-[5px] max-md:pr-4"
              />
            </div>
            <div className="w-1/2 max-md:w-full max-w-[600px] px-8 max-md:px-4">
              <p className="text-primary-light tracking-[1px] uppercase font-semibold mb-2 text-sm">
                About Us
              </p>
              <h3>
                Living amongst the trees is one of the most enjoyable aspects of
                life in Central Washington.
              </h3>
              <p className="text-dark/70 mt-4">
                Maintaining those trees can be a pleasure and a burden. Clifton
                Tree Service is dedicated to providing solutions to every aspect
                of &ldquo;tree life.&rdquo; Whether it&apos;s pruning and
                maintaining the trees that you want to keep, or removing the
                trees that you don&apos;t, we can provide the necessary services
                in a safe, clean, efficient manner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-8 max-md:px-4">
        <div className="max-w-container mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary-light tracking-[1px] uppercase font-semibold mb-2 text-sm">
              Our Services
            </p>
            <h2>Professional. Safety-Focused. Technically Minded.</h2>
          </div>
          <div className="grid grid-cols-3 max-lg:grid-cols-2 max-md:grid-cols-1 gap-6">
            {HOMEPAGE_SERVICES.map((service) => (
              <ServiceCard key={service.name} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <ProcessCards />

      {/* Reviews Section */}
      <section className="py-20 px-8 max-md:px-4 bg-primary text-white">
        <div className="max-w-container mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary-light tracking-[1px] uppercase font-semibold mb-2 text-sm">
              Reviews
            </p>
            <h2 className="text-white">Quality Service = Outstanding Results</h2>
            <p className="text-white/70 text-lg mt-2">
              Here&apos;s what our customers are saying.
            </p>
          </div>
          <div className="flex flex-wrap gap-[2%]">
            {REVIEWS.map((review, index) => (
              <motion.div
                key={index}
                className="w-[49%] max-md:w-full mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="bg-white/10 rounded-medium p-10 h-full text-left">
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
                  <p className="text-white/90 leading-relaxed mb-4">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <p className="font-semibold text-white">&mdash; {review.author}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button href="/reviews">Read More Reviews</Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTACard />
    </>
  );
}
