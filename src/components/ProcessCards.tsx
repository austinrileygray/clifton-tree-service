"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/constants";
import { Button } from "./Button";

export function ProcessCards() {
  return (
    <section className="py-20 px-8 max-md:px-4">
      <div className="max-w-container mx-auto text-center">
        <h2 className="mb-12">Our Simple Process</h2>
        <div className="flex flex-wrap justify-center gap-[2%]">
          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={index}
              className="w-[32%] max-lg:w-[48%] max-md:w-full mb-4 transition-all duration-200"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="bg-white rounded-medium p-8 h-full">
                <Image
                  src={step.icon}
                  alt={step.title}
                  width={50}
                  height={50}
                  className="mx-auto mb-6 max-h-[50px] w-auto object-contain"
                />
                <p className="text-[1.25em] font-semibold leading-[1.125]">
                  {index + 1}. {step.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-8">
          <Button href="/contact">Get Started</Button>
        </div>
      </div>
    </section>
  );
}
