"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Breadcrumbs } from "./Breadcrumbs";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface InternalHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  breadcrumbs?: BreadcrumbItem[];
  children?: React.ReactNode;
}

export function InternalHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  breadcrumbs,
  children,
}: InternalHeroProps) {
  return (
    <section className="pt-12 pb-12 px-8 max-md:px-4 max-md:pb-8 relative">
      <div className="max-w-container mx-auto">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div className={`flex gap-[3em] items-center ${image ? "max-lg:flex-col" : ""}`}>
          <motion.div
            className={image ? "w-1/2 max-lg:w-full pt-4" : "max-w-text pt-4"}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {eyebrow && (
              <p className="text-primary-light tracking-[1px] uppercase font-semibold mb-4 leading-[1.33]">
                {eyebrow}
              </p>
            )}
            <h1>{title}</h1>
            {description && (
              <p className="text-[1.5em] leading-[1.33] text-dark/70 mt-4">{description}</p>
            )}
            {children}
          </motion.div>
          {image && (
            <motion.div
              className="w-1/2 max-lg:w-full flex flex-col items-start"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            >
              <Image
                src={image}
                alt={imageAlt || title}
                width={600}
                height={450}
                className="rounded-l-[50px] w-full h-auto object-cover max-h-[600px] max-md:rounded-[5px]"
                priority
              />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
