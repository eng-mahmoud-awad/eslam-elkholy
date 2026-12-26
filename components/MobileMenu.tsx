"use client";

import { useEffect, useState } from "react";
import BrandLogo from "./BrandLogo";
import { ArrowUpLeftIcon, CloseIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { siteConfig } from "@/site.config";

type MobileMenuProps = {
  categories?: { id: string; name: string }[];
  categoryNames?: string[];
};

const navText = siteConfig.texts.nav;

const PRIMARY_LINKS = [
  { href: "#top", label: navText.home },
  { href: "#cats", label: navText.collections },
  { href: "#catalog", label: navText.catalog },
  { href: "#about", label: navText.about },
  { href: "#client-photos", label: "صور العملاء" },
  { href: "#reviews", label: "آراء العملاء" },
  { href: "#contact", label: navText.contact },
];

export default function MobileMenu({
  categories = [],
  categoryNames = [],
}: MobileMenuProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const resolvedCategories =
    categories.length > 0
      ? categories
      : categoryNames.map((name, idx) => ({ id: `cat-item-${idx}`, name }));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={menuOpen ? navText.closeMenu : navText.menu}
        aria-expanded={menuOpen}
        aria-controls="mobile-luxury-drawer"
        onClick={() => setMenuOpen((o) => !o)}
        className="flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-none border border-champagne/25 bg-charcoal/70 text-alabaster transition-colors hover:border-champagne hover:text-champagne"
      >
        <span
          className={`block h-[1.5px] w-5 bg-current transition-transform duration-200 ${
            menuOpen ? "translate-y-[6.5px] rotate-45" : ""
          }`}
        />
        <span
          className={`block h-[1.5px] w-5 bg-current transition-opacity duration-200 ${
            menuOpen ? "opacity-0" : ""
          }`}
        />
        <span
          className={`block h-[1.5px] w-5 bg-current transition-transform duration-200 ${
            menuOpen ? "-translate-y-[6.5px] -rotate-45" : ""
          }`}
        />
      </button>

      {/* Full-viewport Backdrop & Slide-over Drawer */}
      <div
        id="mobile-luxury-drawer"
        aria-hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-50 bg-obsidian/85 backdrop-blur-sm transition-opacity duration-300 ${
          menuOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
        }`}
      >
        <nav
          aria-label={navText.menu}
          onClick={(e) => e.stopPropagation()}
          className={`fixed inset-y-0 start-0 z-50 flex w-[min(88vw,360px)] flex-col justify-between overflow-y-auto rounded-none border-e border-champagne/20 bg-panel p-6 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-champagne/15 pb-5">
              <a
                href="#top"
                onClick={() => setMenuOpen(false)}
                aria-label={siteConfig.brand.name}
                className="inline-flex items-center"
              >
                <BrandLogo variant="lockup" theme="dark" className="w-36" />
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={navText.closeMenu}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-none border border-champagne/25 bg-charcoal/60 text-alabaster transition-colors hover:border-champagne hover:text-champagne"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            {/* Primary Section Navigation */}
            <div className="mt-4 flex flex-col">
              {PRIMARY_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center justify-between border-b border-champagne/15 py-3.5 text-base font-medium text-alabaster transition-colors hover:text-champagne"
                >
                  <span>{link.label}</span>
                  <ArrowUpLeftIcon
                    size={16}
                    className="text-champagne/60 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-champagne"
                  />
                </a>
              ))}
            </div>

            {/* Dynamic Category Anchors */}
            {resolvedCategories.length > 0 && (
              <div className="mt-6">
                <p className="mb-3 text-xs font-medium text-champagne">
                  {siteConfig.texts.catalog.collectionsTitle}
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {resolvedCategories.map((cat, idx) => (
                    <a
                      key={cat.id}
                      href={`#cat-${idx}`}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between rounded-none border border-champagne/10 bg-charcoal/45 px-3.5 py-2.5 text-sm text-alabaster-soft transition-colors hover:border-champagne/35 hover:text-alabaster"
                    >
                      <span>{cat.name}</span>
                      <span className="text-xs text-champagne">↖</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Drawer Footer: Showroom Address & Direct CTAs */}
          <div className="mt-8 space-y-4 border-t border-champagne/15 pt-5">
            <div className="space-y-2 text-xs text-stone">
              <div className="flex items-start gap-2">
                <MapPinIcon size={15} className="mt-0.5 shrink-0 text-champagne" />
                <span>{siteConfig.contact.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneIcon size={15} className="shrink-0 text-champagne" />
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  dir="ltr"
                  className="tabular-nums font-medium text-alabaster hover:text-champagne"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2.5 rounded-none bg-champagne px-5 py-3.5 text-sm font-semibold text-charcoal transition-colors hover:bg-champagne-bright"
            >
              <WhatsAppIcon size={18} />
              <span>{navText.whatsappCta}</span>
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
