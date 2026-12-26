import type { ClientReviewItem } from "@/lib/social";

const FALLBACK_REVIEWS: ClientReviewItem[] = [
  {
    id: "fallback-review-1",
    clientName: "م. أحمد عبد الرحمن",
    city: "القاهرة الجديدة",
    rating: 5,
    product: "غرفة معيشة وصالون زان طبيعي",
    comment:
      "جودة الخشب والتشطيب فاقت التوقعات. التفاصيل هادئة جداً ومريحة للعين، والالتزام بموعد التسليم والتركيب من دمياط للقاهرة كان بمنتهى الاحترافية.",
    order: 0,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "fallback-review-2",
    clientName: "د. سارة المنشاوي",
    city: "المنصورة",
    rating: 5,
    product: "غرفة نوم ماستر تفصيل خاص",
    comment:
      "نفذوا لنا المقاسات والألوان الدافئة بالضبط كما طلبنا لتناسب مساحة الغرفة. ملمس الأقمشة ومتانة النجارة تعكس خبرة دمياطية حقيقية وذوقاً راقياً.",
    order: 1,
    createdAt: "2026-01-02T00:00:00.000Z",
  },
  {
    id: "fallback-review-3",
    clientName: "أ. كريم الشناوي",
    city: "الإسكندرية",
    rating: 5,
    product: "غرفة سفرة جوز طبيعي",
    comment:
      "تعامل راقٍ من الحاج إسلام وفريق خدمة العملاء من أول زيارة للمعرض حتى تركيب آخر قطعة في المنزل. أثاث متقن يُصنع فعلاً ليدوم.",
    order: 2,
    createdAt: "2026-01-03T00:00:00.000Z",
  },
];

export default function ClientReviewsSection({ reviews }: { reviews: ClientReviewItem[] }) {
  const displayReviews =
    Array.isArray(reviews) && reviews.length > 0 ? reviews : FALLBACK_REVIEWS;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-20 border-t border-champagne/15 bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Editorial Header + Trust Badge */}
        <div className="mb-12 flex flex-col gap-6 sm:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl text-start">
            <p className="mb-3 flex items-center gap-3 text-xs font-medium text-champagne sm:text-sm">
              <span className="inline-block h-[1px] w-8 bg-champagne/60" aria-hidden="true" />
              <span>شهادات الثقة · تجارب حقيقية</span>
            </p>
            <h2
              id="reviews-heading"
              className="font-display-ar text-3xl font-semibold leading-[1.24] text-alabaster sm:text-5xl [text-wrap:balance]"
            >
              آراء العملاء
            </h2>
            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-stone sm:text-base">
              نفخر بعلاقة ممتدة مع عملائنا في مختلف محافظات مصر — تبدأ من انتقاء الأخشاب الطبيعية
              وحتى استقرار كل قطعة في مساحتها.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-3.5 rounded-none border border-champagne/20 bg-panel px-5 py-3.5">
            <span className="text-sm tracking-widest text-champagne" aria-hidden="true">
              ★★★★★
            </span>
            <span className="h-4 w-[1px] bg-champagne/20" aria-hidden="true" />
            <span className="text-xs font-medium text-alabaster-soft sm:text-sm">
              ثقة ممتدة في كافة المحافظات
            </span>
          </div>
        </div>

        {/* 3-Column Sharp 0px Luxury Testimonial Grid */}
        <div className="grid grid-cols-1 gap-5 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
          {displayReviews.map((review) => {
            const clampedRating = Math.max(
              1,
              Math.min(5, Math.round(Number(review.rating) || 5))
            );

            return (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-none border border-champagne/15 bg-panel p-6 text-start transition-colors duration-300 hover:border-champagne/35 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-1 text-sm"
                      aria-label={`التقييم ${clampedRating} من 5 نجوم`}
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <span
                          key={starIdx}
                          aria-hidden="true"
                          className={
                            starIdx < clampedRating ? "text-champagne" : "text-stone-dim/40"
                          }
                        >
                          ★
                        </span>
                      ))}
                    </div>

                    <span
                      aria-hidden="true"
                      className="font-display-en select-none text-3xl leading-none text-champagne/35"
                    >
                      &ldquo;
                    </span>
                  </div>

                  <blockquote className="mt-5 text-sm leading-[1.9] text-alabaster-soft sm:text-base">
                    {review.comment}
                  </blockquote>
                </div>

                <footer className="mt-7 flex items-end justify-between gap-3 border-t border-champagne/15 pt-5">
                  <div className="min-w-0">
                    <cite className="font-display-ar block truncate text-lg font-semibold not-italic leading-snug text-alabaster sm:text-xl">
                      {review.clientName}
                    </cite>
                    {review.city && (
                      <span className="mt-0.5 block text-xs text-stone-muted">
                        {review.city}
                      </span>
                    )}
                  </div>

                  {review.product && (
                    <span className="max-w-[48%] shrink-0 truncate text-end text-[11px] font-medium text-champagne sm:text-xs">
                      {review.product}
                    </span>
                  )}
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
