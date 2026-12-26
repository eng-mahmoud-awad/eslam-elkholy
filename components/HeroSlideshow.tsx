"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowDownIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { buildWhatsAppLink } from "@/lib/whatsapp";

type HeroSlide = {
  src: string;
  title: string;
  subtitle: string;
  warmTint?: boolean;
};

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    src: "/hero/3.jpg",
    title: "أثاث فاخر بتصميم هادئ",
    subtitle:
      "قطعٌ أصلية تُصنع لتدوم — نجمع في إسلام الخولي بين دفء الأخشاب الطبيعية، نقاء الخامات المختارة، وهدوء الخطوط المعمارية المتوازنة.",
  },
  {
    src: "/hero/2.jpg",
    title: "تفاصيل هادئة تصنع حضور المكان",
    subtitle:
      "غرف معيشة وصالونات مصممة بعناية تمنح مساحتك اتساعاً بصرياً وراحة يومية تجمع بين الفخامة والبساطة الراقية.",
  },
  {
    src: "/hero/1.jpg",
    title: "إتقان الصنعة من قلب دمياط",
    subtitle:
      "ننتقي أخشاب الزان والجوز الطبيعي بأعلى معايير الجودة، مع إمكانية تخصيص المقاسات والأقمشة لتلائم مساحتك الخاصة.",
    warmTint: true,
  },
];

export default function HeroSlideshow({
  images,
  interval = 6200,
}: {
  images?: string[];
  interval?: number;
}) {
  const slides: HeroSlide[] =
    images && images.length > 0
      ? images.map((src, i) => ({
          src,
          title: DEFAULT_SLIDES[i % DEFAULT_SLIDES.length].title,
          subtitle: DEFAULT_SLIDES[i % DEFAULT_SLIDES.length].subtitle,
          warmTint: src.includes("/1.jpg"),
        }))
      : DEFAULT_SLIDES;

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, interval);
    return () => clearInterval(timer);
  }, [slides.length, interval, index]);

  const activeSlide = slides[index] ?? slides[0];

  return (
    <section
      id="top"
      aria-label="الواجهة الرئيسية — إسلام الخولي للأثاث الفاخر"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-charcoal"
    >
      {/* Full-bleed background slider with crossfade + subtle Ken Burns */}
      <div className="absolute inset-0 z-0 bg-charcoal" aria-hidden="true">
        {slides.map((slide, i) => {
          const isActive = i === index;
          return (
            <div
              key={`${slide.src}-${i}`}
              className="absolute inset-0"
              style={{
                opacity: isActive ? 1 : 0,
                transition: "opacity 1.35s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <Image
                src={slide.src}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover motion-reduce:!transform-none"
                style={{
                  transform: isActive ? "scale(1)" : "scale(1.06)",
                  transition: "transform 6.5s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              />
              {slide.warmTint && (
                <div className="absolute inset-0 bg-panel/40 mix-blend-multiply" />
              )}
            </div>
          );
        })}

        {/* Dual architectural RTL scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/30" />
        <div className="absolute inset-0 bg-gradient-to-l from-charcoal/75 via-charcoal/30 to-charcoal/25" />

        {/* Ambient champagne light orbs */}
        <div className="pointer-events-none absolute -top-24 start-1/4 h-[420px] w-[420px] rounded-full bg-champagne/15 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-10 end-1/5 h-[360px] w-[360px] rounded-full bg-champagne/10 blur-[110px]" />
      </div>

      {/* Editorial right-aligned content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-28 pb-14 sm:px-10 sm:pb-20">
        <div className="max-w-3xl text-start">
          <p className="mb-4 flex items-center gap-3 text-xs font-medium text-champagne sm:text-sm">
            <span className="inline-block h-[1px] w-8 bg-champagne/60" aria-hidden="true" />
            <span>إسلام الخولي للأثاث الفاخر · دمياط</span>
          </p>

          <h1
            key={`title-${index}`}
            className="font-display-ar text-4xl font-semibold leading-[1.22] text-alabaster sm:text-5xl lg:text-6xl [text-wrap:balance]"
          >
            {activeSlide.title}
          </h1>

          <p
            key={`sub-${index}`}
            className="mt-4 max-w-2xl text-base leading-relaxed text-alabaster-soft sm:mt-5 sm:text-lg"
          >
            {activeSlide.subtitle}
          </p>

          {/* Sharp 0px luxury CTA row */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-9">
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-none bg-champagne px-5 py-3.5 text-sm font-semibold text-charcoal transition-all duration-200 hover:bg-champagne-bright sm:px-6"
            >
              <WhatsAppIcon size={18} />
              <span>تواصل عبر واتساب</span>
            </a>

            <a
              href="tel:+201220552921"
              className="inline-flex items-center gap-2.5 rounded-none border border-champagne/40 bg-surface/90 px-5 py-3.5 text-sm font-semibold text-alabaster backdrop-blur-sm transition-all duration-200 hover:border-champagne hover:bg-surface-elevated sm:px-6"
            >
              <span className="inline-flex shrink-0 text-champagne">
                <PhoneIcon />
              </span>
              <span>الحاج إسلام:</span>
              <span dir="ltr" className="font-semibold text-champagne tabular-nums">
                01220552921
              </span>
            </a>

            <a
              href="#cats"
              className="inline-flex items-center gap-2 rounded-none border border-champagne/25 px-4 py-3.5 text-xs font-medium text-alabaster-soft transition-colors duration-200 hover:border-champagne/60 hover:text-alabaster sm:text-sm"
            >
              <span>استكشف المجموعات</span>
              <span className="inline-flex shrink-0 text-champagne">
                <ArrowDownIcon />
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Editorial Progress Rule */}
        {slides.length > 1 && (
          <div className="mt-10 flex items-center justify-between border-t border-champagne/15 pt-5 sm:mt-12">
            <div className="flex items-center gap-2.5" role="tablist" aria-label="شرائح الواجهة">
              {slides.map((_, i) => {
                const isActive = i === index;
                return (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`الشريحة ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className="group cursor-pointer py-2 focus:outline-none"
                  >
                    <span
                      className={`block h-[2px] rounded-none transition-all duration-300 ${
                        isActive
                          ? "w-10 bg-champagne"
                          : "w-4 bg-alabaster/25 group-hover:bg-alabaster/55"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div
              dir="ltr"
              className="text-xs font-medium tracking-wider text-stone-muted tabular-nums"
            >
              {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
