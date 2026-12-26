import BrandLogo from "./BrandLogo";
import { ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { siteConfig } from "@/site.config";

const { brand, contact, texts } = siteConfig;

export default function Footer({
  categories = [],
}: {
  categories?: { id: string; name: string }[];
}) {
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="border-t border-champagne/15 bg-obsidian text-alabaster">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
            {/* Column 1: Official Full Lockup Logo & Quiet Luxury Story */}
            <div className="space-y-5 lg:col-span-4">
              <a
                href="#top"
                aria-label={brand.name}
                className="inline-block transition-opacity hover:opacity-90"
              >
                <BrandLogo variant="lockup" theme="dark" className="w-44 sm:w-52" />
              </a>
              <p className="max-w-sm text-sm leading-relaxed text-stone">
                {texts.footer.aboutText}
              </p>
            </div>

            {/* Column 2: Quick Section & Collection Links */}
            <div className="space-y-4 lg:col-span-3">
              <h3 className="text-xs font-semibold text-champagne">
                {texts.footer.collectionsTitle}
              </h3>
              <ul className="space-y-2.5 text-sm text-alabaster-soft">
                <li>
                  <a href="#top" className="transition-colors hover:text-champagne">
                    {texts.nav.home}
                  </a>
                </li>
                <li>
                  <a href="#cats" className="transition-colors hover:text-champagne">
                    {texts.nav.collections}
                  </a>
                </li>
                <li>
                  <a href="#catalog" className="transition-colors hover:text-champagne">
                    {texts.nav.catalog}
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition-colors hover:text-champagne">
                    {texts.nav.about}
                  </a>
                </li>
                <li>
                  <a href="#client-photos" className="transition-colors hover:text-champagne">
                    صور العملاء
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="transition-colors hover:text-champagne">
                    آراء العملاء
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition-colors hover:text-champagne">
                    {texts.nav.contact}
                  </a>
                </li>
                {categories.map((cat, idx) => (
                  <li key={cat.id}>
                    <a
                      href={`#cat-${idx}`}
                      className="text-stone transition-colors hover:text-champagne"
                    >
                      {cat.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Direct Contact Phone Lines */}
            <div className="space-y-4 lg:col-span-3">
              <h3 className="text-xs font-semibold text-champagne">
                {texts.footer.contactTitle}
              </h3>
              <ul className="space-y-3 text-sm">
                {contact.phones.map((line) => (
                  <li
                    key={line.tel}
                    className="flex items-center justify-between gap-3 border-b border-champagne/10 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <span className="flex items-center gap-2 text-stone">
                      <PhoneIcon size={14} className="shrink-0 text-champagne" />
                      <span>{line.label}</span>
                    </span>
                    <a
                      href={`tel:${line.tel}`}
                      dir="ltr"
                      className="tabular-nums font-medium text-alabaster transition-colors hover:text-champagne"
                    >
                      {line.display}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Showroom Text Address & Hours */}
            <div className="space-y-4 lg:col-span-2">
              <h3 className="text-xs font-semibold text-champagne">
                {texts.footer.addressTitle}
              </h3>
              <div className="space-y-3 text-sm text-stone">
                <p className="flex items-start gap-2 leading-relaxed text-alabaster-soft">
                  <MapPinIcon size={16} className="mt-0.5 shrink-0 text-champagne" />
                  <span>{contact.address}</span>
                </p>
                <p className="flex items-start gap-2 text-xs leading-relaxed text-stone-muted">
                  <ClockIcon size={15} className="mt-0.5 shrink-0 text-champagne/80" />
                  <span>{contact.hours}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Copyright Bar */}
        <div className="border-t border-champagne/10 py-6">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-5 text-xs text-stone-muted sm:flex-row sm:px-10">
            <p>
              © {year} {brand.name}. {texts.footer.rights}
            </p>
            <p
              dir="ltr"
              className="text-[11px] font-medium uppercase tracking-[0.22em] text-champagne/80"
            >
              {brand.englishName} · {brand.descriptor}
            </p>
          </div>
        </div>
      </footer>

      {/* Refined Sharp 0px Floating WhatsApp Concierge FAB */}
      <a
        href={buildWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={texts.whatsapp.floatingLabel}
        className="fixed bottom-6 start-6 z-40 inline-flex h-12 w-12 sm:w-auto sm:px-4 items-center justify-center gap-2.5 rounded-none border border-champagne-bright/40 bg-champagne text-charcoal shadow-[0_10px_28px_rgba(0,0,0,0.55)] transition-colors duration-200 hover:bg-champagne-bright"
      >
        <WhatsAppIcon size={20} />
        <span className="hidden sm:inline text-xs font-semibold">
          {texts.whatsapp.floatingLabel}
        </span>
      </a>
    </>
  );
}
