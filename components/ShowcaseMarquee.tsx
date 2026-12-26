"use client";

import { useMemo, useState } from "react";
import { ArrowUpLeftIcon } from "@/components/Icons";
import type { Product } from "@/lib/data";

type FrameVariant = "wide" | "portrait" | "square";

const FRAME_CLASSES: Record<FrameVariant, string> = {
  wide: "w-[300px] sm:w-[440px] lg:w-[520px] h-[220px] sm:h-[310px] lg:h-[360px]",
  portrait: "w-[210px] sm:w-[270px] lg:w-[300px] h-[270px] sm:h-[360px] lg:h-[420px]",
  square: "w-[250px] sm:w-[320px] lg:w-[360px] h-[250px] sm:h-[320px] lg:h-[360px]",
};

const FRAME_ORDER: FrameVariant[] = ["wide", "portrait", "square"];

function curateProducts(products: Product[], maxCount = 9): Product[] {
  if (products.length === 0) return [];

  // Group by category so the showcase strip interleaves bedrooms, dining, salons, etc.
  const buckets = new Map<string, Product[]>();
  for (const product of products) {
    const list = buckets.get(product.category) ?? [];
    list.push(product);
    buckets.set(product.category, list);
  }

  const interleaved: Product[] = [];
  const groups = Array.from(buckets.values());
  let round = 0;

  while (interleaved.length < maxCount) {
    let addedInRound = false;
    for (const group of groups) {
      if (round < group.length) {
        interleaved.push(group[round]);
        addedInRound = true;
        if (interleaved.length >= maxCount) break;
      }
    }
    if (!addedInRound) break;
    round += 1;
  }

  // Ensure enough cards so each marquee half comfortably spans ultra-wide viewports
  const padded = [...interleaved];
  while (padded.length > 0 && padded.length < 6) {
    padded.push(...interleaved.slice(0, 6 - padded.length));
  }

  return padded;
}

export default function ShowcaseMarquee({ products }: { products: Product[] }) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const featuredItems = useMemo(() => {
    const curated = curateProducts(products);
    return curated.map((product, i) => ({
      product,
      frame: FRAME_ORDER[i % FRAME_ORDER.length],
      slotKey: `${product.id}-${i}`,
    }));
  }, [products]);

  if (!products || products.length === 0 || featuredItems.length === 0) {
    return null;
  }

  const openProductModal = (productId: string) => {
    const nextHash = `#${productId}`;
    if (window.location.hash === nextHash) {
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    } else {
      window.location.hash = productId;
    }
  };

  const trackCopies = [
    { copyId: "primary", isDuplicate: false },
    { copyId: "duplicate", isDuplicate: true },
  ];

  return (
    <section
      id="showcase"
      aria-label="مختارات من صالة العرض"
      className="relative overflow-hidden border-y border-champagne/10 bg-charcoal py-20 sm:py-28"
    >
      {/* Editorial Header */}
      <div className="mx-auto mb-12 max-w-[1440px] px-5 sm:mb-16 sm:px-10">
        <div className="max-w-3xl text-start">
          <p className="mb-3 flex items-center gap-3 text-xs font-medium text-champagne sm:text-sm">
            <span className="inline-block h-[1px] w-8 bg-champagne/60" aria-hidden="true" />
            <span>جولة بصرية متصلة · إسلام الخولي</span>
          </p>
          <h2 className="font-display-ar text-3xl font-semibold leading-[1.24] text-alabaster sm:text-5xl [text-wrap:balance]">
            مختارات من صالة العرض
          </h2>
          <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-stone sm:text-base">
            إيقاع بصري يجمع أبرز قطع غرف المعيشة والنوم والسفرة بتشطيبات الأخشاب الطبيعية — اضغط
            على أي قطعة لاستعراض تفاصيلها ومقاساتها الكاملة.
          </p>
        </div>
      </div>

      {/* Continuous RTL Marquee Strip */}
      <div className="marquee-wrapper relative w-full overflow-hidden">
        {/* Subtle edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-0 z-10 w-10 bg-gradient-to-l from-charcoal to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 end-0 z-10 w-10 bg-gradient-to-r from-charcoal to-transparent sm:w-20"
        />

        <div className="marquee-track animate-marquee-rtl flex w-max items-center">
          {trackCopies.map(({ copyId, isDuplicate }) =>
            featuredItems.map(({ product, frame, slotKey }) => {
              const imgBroken = Boolean(failedImages[product.id]);
              return (
                <div
                  key={`${copyId}-${slotKey}`}
                  className="shrink-0 pe-4 sm:pe-6"
                  aria-hidden={isDuplicate || undefined}
                >
                  <button
                    type="button"
                    tabIndex={isDuplicate ? -1 : 0}
                    onClick={() => openProductModal(product.id)}
                    aria-label={`عرض تفاصيل ${product.name}`}
                    className={`group relative block cursor-pointer overflow-hidden rounded-none border border-champagne/15 bg-surface text-start transition-colors duration-300 hover:border-champagne/40 focus:outline-none ${FRAME_CLASSES[frame]}`}
                  >
                    {!imgBroken && product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-surface via-panel to-charcoal p-6 text-center text-stone-muted">
                        <span className="mb-2 text-xs text-champagne/70">{product.category}</span>
                        <span className="font-display-ar text-lg text-alabaster-soft">
                          {product.name}
                        </span>
                      </div>
                    )}

                    {/* Bottom architectural scrim */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/25 to-transparent" />

                    {/* Caption & RTL diagonal badge */}
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                      <div className="min-w-0">
                        <span className="mb-1 block text-[11px] font-medium text-champagne sm:text-xs">
                          {product.category}
                        </span>
                        <h3 className="font-display-ar truncate text-lg font-semibold leading-snug text-alabaster transition-colors duration-200 group-hover:text-champagne-bright sm:text-xl">
                          {product.name}
                        </h3>
                      </div>

                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-none bg-champagne/15 text-champagne transition-colors duration-200 group-hover:bg-champagne group-hover:text-charcoal sm:h-9 sm:w-9">
                        <ArrowUpLeftIcon />
                      </span>
                    </div>
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
