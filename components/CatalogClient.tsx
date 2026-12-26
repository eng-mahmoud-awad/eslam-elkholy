"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { WA, type CatalogCategory, type Product } from "@/lib/data";
import {
  ArrowUpLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { siteConfig } from "@/site.config";

const t = siteConfig.texts.catalog;

function LuxuryProductImage({
  src,
  alt,
  loading = "lazy",
  className = "",
}: {
  src: string;
  alt: string;
  loading?: "lazy" | "eager";
  className?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = !src || failedSrc === src;

  if (hasError) {
    return (
      <div className="h-full w-full rounded-none bg-gradient-to-br from-surface via-panel to-charcoal p-6 flex flex-col items-center justify-center text-center select-none">
        <div className="w-10 h-10 rounded-none border border-champagne/30 flex items-center justify-center text-champagne/70 font-display-en text-sm mb-2.5">
          ES
        </div>
        <span className="text-xs text-stone-muted line-clamp-2 max-w-[18ch]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      loading={loading}
      src={src}
      alt={alt}
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}

export default function CatalogClient({
  categories,
  products,
}: {
  categories: CatalogCategory[];
  products: Product[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [imgIndex, setImgIndex] = useState(0);

  const active = useMemo(
    () => products.find((p) => p.id === activeId) ?? null,
    [products, activeId]
  );

  const gallery = useMemo(() => {
    if (!active) return [];
    return active.images && active.images.length > 0
      ? active.images
      : [active.image];
  }, [active]);

  const currentImage = gallery[imgIndex] ?? gallery[0] ?? "";

  const categorySummaries = useMemo(
    () =>
      categories.map((cat) => {
        const items = products.filter((p) => p.category === cat.name);
        return {
          ...cat,
          count: items.length,
          leadImage: items[0]?.image ?? "",
        };
      }),
    [categories, products]
  );

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "ALL") return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  const scrollToCatalog = useCallback(() => {
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSelectCategoryCard = useCallback(
    (categoryName: string) => {
      setSelectedCategory(categoryName);
      requestAnimationFrame(() => {
        scrollToCatalog();
      });
    },
    [scrollToCatalog]
  );

  const openProduct = useCallback((id: string) => {
    setImgIndex(0);
    setActiveId(id);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
    }
  }, []);

  const closeProduct = useCallback(() => {
    setActiveId(null);
    setImgIndex(0);
    if (typeof window !== "undefined") {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (gallery.length < 2) return;
      setImgIndex((i) => (i + dir + gallery.length) % gallery.length);
    },
    [gallery.length]
  );

  useEffect(() => {
    const syncFromHash = () => {
      if (typeof window === "undefined") return;
      const raw = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (!raw) return;

      const catMatch = raw.match(/^cat-(\d+)$/);
      if (catMatch) {
        const idx = Number(catMatch[1]);
        const targetCat = categories[idx];
        if (targetCat) {
          setActiveId(null);
          setSelectedCategory(targetCat.name);
          requestAnimationFrame(() => {
            document
              .getElementById("catalog")
              ?.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        }
        return;
      }

      if (products.some((p) => p.id === raw)) {
        setImgIndex(0);
        setActiveId(raw);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [categories, products]);

  useEffect(() => {
    document.body.style.overflow = activeId ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeId]);

  useEffect(() => {
    if (!activeId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeProduct();
      if (e.key === "ArrowLeft") step(1);
      if (e.key === "ArrowRight") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [activeId, closeProduct, step]);

  const waProductLink = (p: Product) => {
    const baseDigits = (WA || "201220552921").replace(/\D/g, "");
    const normalizedWa = /^01\d{9}$/.test(baseDigits)
      ? `2${baseDigits}`
      : baseDigits || "201220552921";
    const url =
      (typeof window !== "undefined"
        ? window.location.href.split("#")[0]
        : "") +
      "#" +
      p.id;
    const prefix =
      siteConfig.texts?.whatsapp?.productMessage || "أهلاً، أود الاستفسار عن:";
    const text = `${prefix} ${p.name} (${p.category})\n${url}`;
    return `https://wa.me/${normalizedWa}?text=${encodeURIComponent(text)}`;
  };

  const hasSpecs = Boolean(
    active && (active.material || active.dimensions || active.color)
  );

  return (
    <>
      <section id="cats" className="py-20 sm:py-28 bg-background">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
          {/* Part A — Smart Collections Grid */}
          {categorySummaries.length > 0 && (
            <>
              <div className="max-w-3xl mb-12 sm:mb-16">
                <p className="text-xs sm:text-sm font-medium text-champagne mb-3">
                  إصدارات صالة العرض
                </p>
                <h2 className="font-display-ar text-3xl sm:text-5xl font-semibold leading-[1.22] text-alabaster [text-wrap:balance]">
                  المجموعات المختارة
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-stone max-w-2xl">
                  تشكيلة متكاملة من غرف النوم والسفرة والصالونات المصنوعة بأجود
                  الأخشاب الطبيعية وتشطيبات هادئة تدوم طويلاً.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 mb-24">
                {categorySummaries.map((cat, index) => {
                  const isSelected = selectedCategory === cat.name;
                  return (
                    <button
                      key={cat.id}
                      id={`cat-${index}`}
                      type="button"
                      onClick={() => handleSelectCategoryCard(cat.name)}
                      className={`group relative aspect-[4/3] w-full overflow-hidden rounded-none bg-surface text-start cursor-pointer scroll-mt-24 border transition-colors duration-200 ${
                        isSelected
                          ? "border-champagne ring-1 ring-champagne"
                          : "border-champagne/15 hover:border-champagne/40"
                      }`}
                    >
                      <LuxuryProductImage
                        src={cat.leadImage}
                        alt={cat.name}
                        className="block h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/35 to-transparent pointer-events-none" />

                      <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                        <div className="min-w-0">
                          <span className="block text-xs text-champagne mb-1.5">
                            <span dir="ltr" className="tabular-nums">
                              {cat.count}
                            </span>{" "}
                            قطعة
                          </span>
                          <h3 className="font-display-ar text-xl sm:text-2xl font-semibold leading-[1.35] text-alabaster truncate">
                            {cat.name}
                          </h3>
                        </div>

                        <span className="w-9 h-9 shrink-0 rounded-none bg-champagne/15 text-champagne group-hover:bg-champagne group-hover:text-charcoal flex items-center justify-center transition-colors duration-200 [&_svg]:size-4">
                          <ArrowUpLeftIcon />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {/* Part B — Filterable Product Archive */}
          <div id="catalog" className="scroll-mt-24">
            <div className="pb-8 border-b border-champagne/15 mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-xs sm:text-sm font-medium text-champagne mb-2">
                  كتالوج إسلام الخولي
                </p>
                <h2 className="font-display-ar text-3xl sm:text-4xl font-semibold leading-[1.22] text-alabaster">
                  {selectedCategory === "ALL"
                    ? "الأرشيف الكامل للمعروضات"
                    : selectedCategory}
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="تصفية المعروضات حسب القسم"
                className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === "ALL"}
                  onClick={() => setSelectedCategory("ALL")}
                  className={`rounded-none shrink-0 px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    selectedCategory === "ALL"
                      ? "bg-champagne text-charcoal"
                      : "bg-surface text-stone hover:text-alabaster border border-champagne/15"
                  }`}
                >
                  جميع القطع{" "}
                  <span dir="ltr" className="tabular-nums">
                    ({products.length})
                  </span>
                </button>

                {categorySummaries.map((cat) => {
                  const isActive = selectedCategory === cat.name;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(cat.name)}
                      className={`rounded-none shrink-0 px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                        isActive
                          ? "bg-champagne text-charcoal"
                          : "bg-surface text-stone hover:text-alabaster border border-champagne/15"
                      }`}
                    >
                      {cat.name}{" "}
                      <span dir="ltr" className="tabular-nums">
                        ({cat.count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-none border border-champagne/15 bg-panel p-12 text-center">
                <p className="font-display-ar text-xl text-alabaster mb-2">
                  لا توجد قطع معروضة في هذا القسم حالياً
                </p>
                <p className="text-sm text-stone">
                  يمكنك استعراض بقية المجموعات أو التواصل معنا مباشرة لتنفيذ
                  تصميم خاص.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                {filteredProducts.map((p) => (
                  <article
                    key={p.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${t.viewDetails || "عرض التفاصيل"} ${p.name}`}
                    onClick={() => openProduct(p.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openProduct(p.id);
                      }
                    }}
                    className="group cursor-pointer rounded-none focus:outline-none"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none bg-surface">
                      <LuxuryProductImage
                        src={p.image}
                        alt={p.name}
                        className="block h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                      {p.images && p.images.length > 1 && (
                        <span className="absolute top-3 start-3 rounded-none bg-charcoal/80 backdrop-blur-sm border border-champagne/20 px-2.5 py-1 text-[11px] font-medium text-champagne">
                          <span dir="ltr" className="tabular-nums">
                            {p.images.length}
                          </span>{" "}
                          {t.imagesCount || "صور"}
                        </span>
                      )}

                      <span className="absolute bottom-4 end-4 rounded-none bg-charcoal/80 backdrop-blur-sm border border-champagne/30 px-3 py-1.5 text-xs font-medium text-alabaster opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
                        عرض التفاصيل
                      </span>
                    </div>

                    <div className="pt-3.5 flex items-baseline justify-between gap-3">
                      <h3 className="font-sans text-base font-medium text-alabaster group-hover:text-champagne transition-colors duration-200 truncate">
                        {p.name}
                      </h3>
                      <span className="text-xs text-stone-muted shrink-0">
                        {p.category}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Part C — 12-Column Luxury Product Lightbox Modal */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.name}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeProduct();
          }}
          className="fixed inset-0 z-50 bg-obsidian/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div className="relative w-full max-w-5xl rounded-none bg-popover border border-champagne/20 overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[92vh]">
            <button
              type="button"
              onClick={closeProduct}
              aria-label={t.close || "إغلاق"}
              className="absolute top-4 end-4 z-20 w-10 h-10 rounded-none flex items-center justify-center bg-charcoal/85 border border-champagne/25 text-alabaster hover:bg-champagne hover:text-charcoal hover:border-champagne transition-colors duration-200 cursor-pointer [&_svg]:size-4"
            >
              <CloseIcon />
            </button>

            {/* Gallery Column (7 cols) */}
            <div className="lg:col-span-7 bg-charcoal flex flex-col max-h-[50vh] lg:max-h-[92vh] border-b lg:border-b-0 lg:border-e border-champagne/15">
              <div className="relative flex-1 min-h-[250px] sm:min-h-[360px] lg:min-h-[520px] overflow-hidden bg-charcoal">
                <LuxuryProductImage
                  src={currentImage}
                  alt={active.name}
                  loading="eager"
                  className="block h-full w-full object-cover"
                />

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label={t.prevImage || "الصورة السابقة"}
                      className="absolute top-1/2 start-3 z-10 -translate-y-1/2 w-10 h-10 rounded-none bg-charcoal/85 border border-champagne/25 text-alabaster hover:border-champagne hover:bg-champagne hover:text-charcoal flex items-center justify-center transition-colors duration-200 cursor-pointer [&_svg]:size-4"
                    >
                      <ChevronRightIcon />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label={t.nextImage || "الصورة التالية"}
                      className="absolute top-1/2 end-3 z-10 -translate-y-1/2 w-10 h-10 rounded-none bg-charcoal/85 border border-champagne/25 text-alabaster hover:border-champagne hover:bg-champagne hover:text-charcoal flex items-center justify-center transition-colors duration-200 cursor-pointer [&_svg]:size-4"
                    >
                      <ChevronLeftIcon />
                    </button>
                    <span
                      dir="ltr"
                      className="absolute bottom-3 start-3 z-10 rounded-none bg-charcoal/85 border border-champagne/20 px-2.5 py-1 text-xs text-stone-muted tabular-nums"
                    >
                      {String(imgIndex + 1).padStart(2, "0")} /{" "}
                      {String(gallery.length).padStart(2, "0")}
                    </span>
                  </>
                )}
              </div>

              {gallery.length > 1 && (
                <div className="flex gap-2 overflow-x-auto p-3 bg-obsidian/70 border-t border-champagne/15 [scrollbar-width:thin]">
                  {gallery.map((src, i) => (
                    <button
                      key={`${src}-${i}`}
                      type="button"
                      onClick={() => setImgIndex(i)}
                      aria-label={`${t.showImage || "عرض الصورة"} ${i + 1}`}
                      aria-current={i === imgIndex}
                      className={`w-[72px] shrink-0 aspect-[4/3] rounded-none overflow-hidden border p-0 transition cursor-pointer ${
                        i === imgIndex
                          ? "border-champagne opacity-100"
                          : "border-champagne/15 opacity-55 hover:opacity-90"
                      }`}
                    >
                      <LuxuryProductImage
                        src={src}
                        alt=""
                        className="block h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details Column (5 cols) */}
            <div className="lg:col-span-5 p-6 sm:p-9 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="lg:pe-10">
                  <span className="block text-xs font-medium text-champagne mb-2">
                    {active.category}
                  </span>
                  <h3 className="font-display-ar text-2xl sm:text-3xl font-semibold leading-[1.3] text-alabaster">
                    {active.name}
                  </h3>
                </div>

                {active.description && (
                  <p className="mt-4 text-sm sm:text-base text-stone leading-relaxed">
                    {active.description}
                  </p>
                )}

                {hasSpecs && (
                  <dl className="mt-6 pt-5 border-t border-champagne/15 divide-y divide-champagne/10 text-sm">
                    {active.material && (
                      <div className="py-2.5 flex items-baseline justify-between gap-4">
                        <dt className="text-xs text-stone-muted shrink-0">
                          {t.material || "الخامة"}
                        </dt>
                        <dd className="font-medium text-alabaster text-end">
                          {active.material}
                        </dd>
                      </div>
                    )}
                    {active.dimensions && (
                      <div className="py-2.5 flex items-baseline justify-between gap-4">
                        <dt className="text-xs text-stone-muted shrink-0">
                          {t.dimensions || "المقاس"}
                        </dt>
                        <dd
                          dir="ltr"
                          className="font-medium text-alabaster tabular-nums text-end"
                        >
                          {active.dimensions}
                        </dd>
                      </div>
                    )}
                    {active.color && (
                      <div className="py-2.5 flex items-baseline justify-between gap-4">
                        <dt className="text-xs text-stone-muted shrink-0">
                          {t.color || "اللون"}
                        </dt>
                        <dd className="font-medium text-alabaster text-end">
                          {active.color}
                        </dd>
                      </div>
                    )}
                  </dl>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-champagne/15 space-y-3">
                <a
                  href={waProductLink(active)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full rounded-none inline-flex items-center justify-center gap-2.5 px-5 py-3.5 bg-champagne text-charcoal hover:bg-champagne-bright text-sm font-semibold transition-colors duration-200 [&_svg]:size-4"
                >
                  <WhatsAppIcon />
                  <span>{t.askOnWhatsApp || "استفسر عن القطعة عبر واتساب"}</span>
                </a>

                <a
                  href="tel:+201220552921"
                  className="w-full rounded-none inline-flex items-center justify-center gap-2.5 px-5 py-3.5 bg-surface/90 text-alabaster border border-champagne/40 hover:border-champagne hover:bg-surface-elevated text-sm font-semibold transition-colors duration-200 [&_svg]:size-4"
                >
                  <span className="text-champagne inline-flex items-center">
                    <PhoneIcon />
                  </span>
                  <span>اتصال مباشر · الحاج إسلام</span>
                  <span
                    dir="ltr"
                    className="text-champagne tabular-nums font-semibold"
                  >
                    01220552921
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
