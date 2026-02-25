"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { NavBanner } from "./NavBanner";

const NAV_LINKS = [
  {
    label: "Services",
    href: "/tree-services",
    dropdown: [
      { label: "Tree Care", href: "/tree-services" },
      { label: "Wildfire Mitigation", href: "/tree-services/wildfire-mitigation" },
      { label: "Wood Chips", href: "/wood-chips" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "Careers", href: "/careers" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const isHomepage = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const isTransparent = isHomepage && !scrolled && !mobileOpen;
  const logoSrc = isTransparent
    ? "/images/clifton-tree-service-white.svg"
    : "/images/clifton-tree-service-dark.svg";
  const textColor = isTransparent ? "text-white" : "text-dark";

  return (
    <>
      <NavBanner />
      <header
        className={`
          sticky top-0 z-50 transition-all duration-300
          ${isTransparent ? "bg-transparent" : "bg-secondary-light shadow-sm"}
        `}
      >
        <nav className="flex justify-between items-center py-4 px-8 max-md:px-4 max-w-container mx-auto">
          <Link href="/" className="flex-shrink-0">
            <Image
              src={logoSrc}
              alt="Clifton Tree Service"
              width={100}
              height={81}
              className="max-sm:w-[80px] w-[100px] h-auto"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-[1.5em] ml-auto">
            {NAV_LINKS.map((link) => (
              <div key={link.label} className="relative group">
                <Link
                  href={link.href}
                  className={`
                    ${textColor} font-semibold tracking-[1px] whitespace-nowrap
                    border-b-2 py-2
                    ${pathname === link.href || pathname.startsWith(link.href + "/")
                      ? "border-primary-light"
                      : "border-transparent hover:border-secondary"}
                    transition-colors duration-200
                  `}
                >
                  {link.label}
                </Link>
                {link.dropdown && (
                  <div className="absolute top-full left-0 pt-3 hidden group-hover:block z-50">
                    <div className="bg-secondary-light border border-borders rounded-small shadow-[0_2px_5px_#2a322c33] min-w-[200px] overflow-hidden">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`block px-4 py-3 text-dark font-semibold tracking-[1px] whitespace-nowrap hover:bg-[#e3cda254] ${
                            pathname === item.href ? "bg-borders" : ""
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 ${isTransparent ? "bg-white" : "bg-dark"} transition-all ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 ${isTransparent ? "bg-white" : "bg-dark"} transition-all ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 ${isTransparent ? "bg-white" : "bg-dark"} transition-all ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-borders">
            <div className="py-4 px-8 max-md:px-4">
              {NAV_LINKS.map((link) => (
                <div key={link.label}>
                  <div className="flex items-center justify-between">
                    <Link
                      href={link.href}
                      className="block py-3 text-dark font-semibold tracking-[1px] text-sm uppercase"
                    >
                      {link.label}
                    </Link>
                    {link.dropdown && (
                      <button
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === link.label ? null : link.label
                          )
                        }
                        className="p-2 text-dark cursor-pointer"
                      >
                        {openDropdown === link.label ? "−" : "+"}
                      </button>
                    )}
                  </div>
                  {link.dropdown && openDropdown === link.label && (
                    <div className="pl-4 pb-2">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block py-2 text-dark/70 text-sm font-medium"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
