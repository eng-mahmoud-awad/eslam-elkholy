"use client";

import { useEffect, useState } from "react";
import BrandLogo from "./BrandLogo";
import MobileMenu from "./MobileMenu";
import { WhatsAppIcon } from "./Icons";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { siteConfig } from "@/site.config";

const navText = siteConfig.texts.nav;

const NAV_LINKS = [
  { href: "#top", label: navText.home },
  { href: "#cats", label: navText.collections },
  { href: "#catalog", label: navText.catalog },
  { href: "#about", label: navText.about },
  { href: "#client-photos", label: "صور العملاء" },
  { href: "#reviews", label: "آراء العملاء" },
  { href: "#contact", label: navText.contact },
];

export default function Header({
  categories,
}: {
  categories: { id: string; name: string }[];
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 sm:h-20">
      {/* Separate background layer so backdrop-filter never traps fixed children in MobileMenu */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 transition-all duration-300 ${
          scrolled
            ? "border-b border-champagne/15 bg-charcoal/92 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-charcoal/90 via-charcoal/45 to-transparent"
        }`}
      />

      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Start (Right in RTL): Official Eslam Elkholy Monogram + Arabic Wordmark */}
        <a
          href="#top"
          aria-label={siteConfig.brand.name}
          className="inline-flex shrink-0 items-center transition-opacity hover:opacity-90"
        >
          <BrandLogo variant="monogram" theme="dark" showArabicName />
        </a>

        {/* Center: Desktop Architectural Section Links */}
        <nav
          aria-label={navText.menu}
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap py-1 text-xs xl:text-sm font-medium text-alabaster-soft transition-colors duration-200 hover:text-alabaster after:absolute after:inset-x-0 after:bottom-0 after:h-px after:scale-x-0 after:bg-champagne after:transition-transform after:duration-200 after:content-[''] hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* End (Left in RTL): Sharp 0px Champagne WhatsApp CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3">
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-none bg-champagne px-4 py-2.5 text-xs sm:text-sm font-semibold text-charcoal transition-colors duration-200 hover:bg-champagne-bright"
          >
            <WhatsAppIcon size={16} />
            <span>{navText.whatsappCta}</span>
          </a>

          <MobileMenu categories={categories} />
        </div>
      </div>
    </header>
  );
}
