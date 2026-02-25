"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface ServiceCardProps {
  name: string;
  description?: string;
  image: string;
  href: string;
  buttonLabel?: string;
}

export function ServiceCard({
  name,
  description,
  image,
  href,
  buttonLabel = "Get a Quote",
}: ServiceCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={href}
      className="block rounded-medium bg-dark text-white text-center relative overflow-hidden group"
      style={{ padding: "3.5em 2.5em", minHeight: "300px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={`${name} - Clifton Tree Service Leavenworth WA`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-dark/75" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full">
        <h4 className="text-white mb-4">{name}</h4>
        <div
          className={`transition-all duration-300 ${
            hovered
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-[40%]"
          }`}
        >
          {description && <p className="text-white/80 mb-4">{description}</p>}
          <span className="inline-block bg-secondary text-dark rounded-[5px] font-semibold py-3 px-6 text-sm">
            {buttonLabel}
          </span>
        </div>
      </div>
    </Link>
  );
}
