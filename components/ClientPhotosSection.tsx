"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import type { ClientPhotoItem } from "@/lib/social";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function ClientPhotosSection({ photos }: { photos: ClientPhotoItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const hasPhotos = Array.isArray(photos) && photos.length > 0;
  const activePhoto =
    activeIndex !== null && hasPhotos ? photos[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null || !hasPhotos) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowLeft" && photos.length > 1) {
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length));
      } else if (e.key === "ArrowRight" && photos.length > 1) {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, hasPhotos, photos.length]);

  return (
    <section
      id="client-photos"
      aria-labelledby="client-photos-heading"
      className="scroll-mt-20 border-t border-champagne/15 bg-charcoal py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Editorial Section Header */}
        <div className="mb-12 max-w-3xl text-start sm:mb-16">
          <p className="mb-3 flex items-center gap-3 text-xs font-medium text-champagne sm:text-sm">
            <span className="inline-block h-[1px] w-8 bg-champagne/60" aria-hidden="true" />
            <span>لحظات حقيقية من منازل عملائنا</span>
          </p>
          <h2
            id="client-photos-heading"
            className="font-display-ar text-3xl font-semibold leading-[1.24] text-alabaster sm:text-5xl [text-wrap:balance]"
          >
            صور مع العملاء
          </h2>
          <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-stone sm:text-base">
            لقطات توثق وصول قطع إسلام الخولي إلى بيوت عملائنا ولحظات التسليم داخل صالة العرض
            بدمياط — ثقةٌ نعتز بها في كل تفصيلة.
          </p>
        </div>

        {!hasPhotos ? (
          /* Minimal Architectural Empty Callout (Zero broken images) */
          <div className="relative overflow-hidden rounded-none border border-champagne/20 bg-panel p-8 sm:p-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-champagne/40"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-champagne/40"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r border-b border-champagne/40"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-champagne/40"
            />

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="text-start lg:col-span-8">
                <span className="text-xs font-medium text-champagne">
                  أرشيف صالة العرض · دمياط
                </span>
                <h3 className="mt-2.5 font-display-ar text-2xl font-semibold leading-snug text-alabaster sm:text-3xl">
                  نسعد بتوثيق لحظات استلامكم داخل المعرض وفي منازلكم
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone sm:text-base">
                  نستقبلكم يومياً في صالة عرض إسلام الخولي بدمياط لمعاينة جودة الأخشاب والتشطيبات
                  عن قرب، كما يسعدنا استقبال صور قطعكم بعد التركيب لمشاركتها في سجل عملائنا.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 lg:col-span-4 lg:justify-end">
                <a
                  href={buildWhatsAppLink(
                    "أهلًا، أود مشاركة تجربتي أو الاستفسار عن زيارة صالة عرض إسلام الخولي"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-none bg-champagne px-5 py-3.5 text-sm font-semibold text-charcoal transition-all duration-200 hover:bg-champagne-bright"
                >
                  <WhatsAppIcon size={18} />
                  <span>تواصل عبر واتساب</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-none border border-champagne/35 bg-charcoal/70 px-5 py-3.5 text-sm font-semibold text-alabaster transition-colors duration-200 hover:border-champagne hover:bg-surface"
                >
                  <span>زيارة المعرض</span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          /* 0px-Radius Luxury Client Gallery Grid */
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
            {photos.map((photo, idx) => {
              const isBroken = Boolean(failedImages[photo.id]);
              const titleText = photo.clientName || "عملاء إسلام الخولي";
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`عرض صورة ${titleText}`}
                  className="group relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-none border border-champagne/15 bg-surface text-start transition-colors duration-300 hover:border-champagne/45 focus:outline-none"
                >
                  {!isBroken && photo.imageUrl ? (
                    <img
                      src={photo.imageUrl}
                      alt={photo.caption || titleText}
                      loading="lazy"
                      decoding="async"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-surface via-panel to-charcoal p-6 text-center text-stone-muted">
                      <span className="mb-2 text-xs text-champagne/80">
                        {photo.location || "صالة عرض دمياط"}
                      </span>
                      <span className="font-display-ar text-xl text-alabaster-soft">
                        {titleText}
                      </span>
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/92 via-charcoal/30 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <div className="min-w-0">
                      <span className="mb-1.5 block text-xs font-medium text-champagne">
                        {photo.location || "تسليم خاص · إسلام الخولي"}
                      </span>
                      <h3 className="font-display-ar truncate text-xl font-semibold leading-snug text-alabaster transition-colors duration-200 group-hover:text-champagne-bright sm:text-2xl">
                        {titleText}
                      </h3>
                      {photo.caption && (
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-alabaster-soft/85 sm:text-sm">
                          {photo.caption}
                        </p>
                      )}
                    </div>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none bg-champagne/15 text-champagne transition-colors duration-200 group-hover:bg-champagne group-hover:text-charcoal">
                      <ArrowUpLeftIcon size={18} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Sharp 0px Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.clientName || "صورة مع عميل"}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-hidden rounded-none border border-champagne/20 bg-popover lg:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="إغلاق"
              className="absolute top-4 end-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-none border border-champagne/25 bg-charcoal/85 text-alabaster transition-colors hover:bg-champagne hover:text-charcoal"
            >
              <CloseIcon size={18} />
            </button>

            {/* Lightbox Image Column */}
            <div className="relative flex max-h-[56vh] min-h-[260px] items-center justify-center bg-charcoal lg:col-span-8 lg:max-h-[82vh]">
              {!failedImages[activePhoto.id] && activePhoto.imageUrl ? (
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.caption || activePhoto.clientName || "صورة مع عميل"}
                  className="max-h-[56vh] w-auto max-w-full object-contain lg:max-h-[82vh]"
                />
              ) : (
                <div className="p-10 text-center text-stone-muted">
                  <p className="font-display-ar text-2xl text-alabaster">
                    {activePhoto.clientName || "عملاء إسلام الخولي"}
                  </p>
                </div>
              )}

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="الصورة السابقة"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + photos.length) % photos.length)
                    }
                    className="absolute start-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-none border border-champagne/25 bg-charcoal/85 text-alabaster transition-colors hover:border-champagne hover:text-champagne"
                  >
                    <ChevronRightIcon size={18} />
                  </button>
                  <button
                    type="button"
                    aria-label="الصورة التالية"
                    onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
                    className="absolute end-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-none border border-champagne/25 bg-charcoal/85 text-alabaster transition-colors hover:border-champagne hover:text-champagne"
                  >
                    <ChevronLeftIcon size={18} />
                  </button>
                  <span
                    dir="ltr"
                    className="absolute bottom-3 start-3 bg-charcoal/85 px-2.5 py-1 text-xs text-stone-muted tabular-nums"
                  >
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(photos.length).padStart(2, "0")}
                  </span>
                </>
              )}
            </div>

            {/* Lightbox Caption & Concierge Column */}
            <div className="flex flex-col justify-between overflow-y-auto border-t border-champagne/15 p-6 text-start sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-s">
              <div>
                <span className="block text-xs font-medium text-champagne">
                  {activePhoto.location || "عملاء إسلام الخولي · دمياط"}
                </span>
                <h3 className="mt-2 font-display-ar text-2xl font-semibold leading-snug text-alabaster sm:text-3xl">
                  {activePhoto.clientName || "لقطة من صالة العرض"}
                </h3>
                {activePhoto.caption ? (
                  <p className="mt-4 text-sm leading-relaxed text-stone sm:text-base">
                    {activePhoto.caption}
                  </p>
                ) : (
                  <p className="mt-4 text-sm leading-relaxed text-stone">
                    توثيق حي لجودة التنفيذ والتسليم من صالة عرض إسلام الخولي للأثاث الفاخر.
                  </p>
                )}
              </div>

              <div className="mt-8 border-t border-champagne/15 pt-6">
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-none bg-champagne px-5 py-3.5 text-sm font-semibold text-charcoal transition-all duration-200 hover:bg-champagne-bright"
                >
                  <WhatsAppIcon size={18} />
                  <span>استفسر عن تصميم مماثل</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
