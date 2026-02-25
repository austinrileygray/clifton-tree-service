"use client";

import { BUSINESS } from "@/lib/constants";

export function NavBanner() {
  return (
    <div className="bg-secondary z-[100] relative px-8 max-md:px-4">
      <div className="max-w-container mx-auto flex justify-end items-center py-2">
        <span className="text-dark font-semibold text-left tracking-[0.5px]">
          Call us today:{" "}
          <a href={BUSINESS.phoneHref} className="text-dark hover:underline">
            {BUSINESS.phoneFormatted}
          </a>
        </span>
      </div>
    </div>
  );
}
