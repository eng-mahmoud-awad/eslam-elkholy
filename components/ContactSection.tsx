import { ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { siteConfig } from "@/site.config";

const { contact, texts } = siteConfig;
const ct = texts.contactSection;

export default function ContactSection() {
  return (
    <>
      {/* Showroom Address Callout Strip — Text Address Only (No Map Embed) */}
      <div className="border-y border-champagne/20 bg-panel py-12 sm:py-16">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center px-5 text-center sm:px-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-none border border-champagne/30 bg-charcoal/55 text-champagne">
            <MapPinIcon size={22} />
          </div>
          <p className="mb-2 text-xs sm:text-sm font-medium text-champagne">
            {ct.stripKicker}
          </p>
          <p className="font-display-ar text-2xl sm:text-3xl lg:text-4xl font-semibold leading-[1.3] text-alabaster">
            {contact.address}
          </p>
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-sm text-alabaster-soft/85">
            <span>{contact.hours}</span>
            <span aria-hidden="true" className="hidden sm:inline text-champagne/40">
              ·
            </span>
            <a
              href={`tel:${contact.phone}`}
              dir="ltr"
              className="tabular-nums font-semibold text-champagne transition-colors hover:text-champagne-bright"
            >
              {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* 12-Column Flagship Direct Contact Section */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-champagne/15 bg-charcoal py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Start (Right in RTL): Editorial Heading, Intro, Address & Hours */}
            <div className="space-y-6 lg:col-span-5">
              <p className="text-xs sm:text-sm font-medium text-champagne">
                {ct.kicker}
              </p>
              <h2 className="font-display-ar text-3xl sm:text-5xl font-semibold leading-[1.22] text-alabaster">
                {ct.title}
              </h2>
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-stone">
                {ct.subtitle}
              </p>

              <div className="space-y-5 border-t border-champagne/15 pt-6">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-champagne/20 bg-panel text-champagne">
                    <MapPinIcon size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-stone-muted">
                      {ct.addressLabel}
                    </p>
                    <p className="mt-0.5 text-base font-medium text-alabaster">
                      {contact.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-champagne/20 bg-panel text-champagne">
                    <ClockIcon size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-stone-muted">
                      {ct.hoursLabel}
                    </p>
                    <p className="mt-0.5 text-base font-medium text-alabaster">
                      {contact.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* End (Left in RTL): 3 Sharp 0px Direct Phone Cards */}
            <div className="space-y-4 lg:col-span-7">
              {contact.phones.map((line) => (
                <div
                  key={line.tel}
                  className="flex flex-col gap-5 rounded-none border border-champagne/15 bg-panel p-6 transition-colors duration-200 hover:border-champagne/35 sm:flex-row sm:items-center sm:justify-between sm:p-7"
                >
                  <div>
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-champagne">
                        {line.label}
                      </span>
                      <span aria-hidden="true" className="text-champagne/30">
                        ·
                      </span>
                      <span className="text-xs text-stone-muted">{line.role}</span>
                    </div>
                    <a
                      href={`tel:${line.tel}`}
                      dir="ltr"
                      className="inline-block font-sans text-2xl sm:text-3xl font-semibold tracking-wide text-alabaster tabular-nums transition-colors hover:text-champagne"
                    >
                      {line.display}
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppLink(undefined, line.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-none bg-champagne px-5 py-3 text-xs sm:text-sm font-semibold text-charcoal transition-colors duration-200 hover:bg-champagne-bright"
                    >
                      <WhatsAppIcon size={16} />
                      <span>{ct.whatsappAction}</span>
                    </a>

                    <a
                      href={`tel:${line.tel}`}
                      className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-none border border-champagne/35 bg-surface/90 px-5 py-3 text-xs sm:text-sm font-semibold text-alabaster transition-colors duration-200 hover:border-champagne hover:bg-surface-elevated"
                    >
                      <PhoneIcon size={16} className="text-champagne" />
                      <span>{ct.callAction}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
