import BrandLogo from "@/components/BrandLogo";
import { FeatureIcon } from "@/components/Icons";

const CRAFTSMANSHIP_PILLARS: {
  number: string;
  icon: "shield" | "star" | "truck";
  title: string;
  description: string;
}[] = [
  {
    number: "01",
    icon: "shield",
    title: "أخشاب طبيعية منتقاة",
    description:
      "نعتمد على أخشاب الزان الروماني والجوز الطبيعي المجففة بعناية فائقة لضمان صلابة استثنائية ومقاومة تدوم عبر الأجيال.",
  },
  {
    number: "02",
    icon: "star",
    title: "تفصيل خاص حسب المساحة",
    description:
      "مرونة كاملة في تخصيص المقاسات، درجات الألوان الدافئة، وخامات الأقمشة الفاخرة لتتناغم كل قطعة مع معمار منزلك.",
  },
  {
    number: "03",
    icon: "truck",
    title: "توصيل وتركيب باحترافية",
    description:
      "نتابع تنفيذ قطعتك خطوة بخطوة من صالة الإنتاج في دمياط حتى التوصيل الآمن والتركيب الدقيق داخل منزلك بإشراف متخصصين.",
  },
];

export default function EditorialAbout() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-champagne/15 bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* 12-Column Editorial Story + Monogram Lockup */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Right Column: Official Brand Book Narrative */}
          <div className="flex flex-col justify-between text-start lg:col-span-7">
            <div>
              <p className="mb-4 flex items-center gap-3 text-xs font-medium text-champagne sm:text-sm">
                <span className="inline-block h-[1px] w-8 bg-champagne/60" aria-hidden="true" />
                <span>قصة العلامة وفلسفة التصميم</span>
              </p>

              <h2
                id="about-heading"
                className="font-display-ar text-3xl font-semibold leading-[1.24] text-alabaster sm:text-5xl [text-wrap:balance]"
              >
                فخامة هادئة.. تتشكل في خطٍ واحد متصل
              </h2>

              <p className="mt-6 text-base leading-[1.9] text-alabaster-soft sm:text-lg">
                الهوية البصرية لإسلام الخولي للأثاث الفاخر مبنية على الهدوء والفخامة: ألوان دافئة،
                خطوط أنيقة، ومساحات رحبة تمنح العين راحةً وتوازناً. تجمع العلامة حرفي{" "}
                <span dir="ltr" className="font-display-en px-0.5 text-champagne">
                  E
                </span>{" "}
                و{" "}
                <span dir="ltr" className="font-display-en px-0.5 text-champagne">
                  S
                </span>{" "}
                في خطٍ واحد متصل يشبه شكل الكنبة وانحناءة مسندها، فتوصل رسالة الأثاث الراقي من أول
                نظرة قبل أن تُقرأ كلمة واحدة.
              </p>

              <p className="mt-4 text-sm leading-[1.9] text-stone sm:text-base">
                من قلب دمياط — عاصمة صناعة الأثاث العريقة — نصمم وننفذ قطعاً تُصنع لتدوم، بعيداً عن
                الضجيج أو الزخرفة المتكلفة. نختار الأخشاب الطبيعية بأيدينا، ونعتني بأدق تفاصيل
                التنجيد والتشطيب اليدوي لتسكن كل قطعة بيتك بثقة ودفء لسنوات طويلة.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-champagne/15 pt-6">
              <span className="text-xs font-medium text-champagne sm:text-sm">
                قطعٌ تُصنع لتدوم · صناعة دمياطية أصيلة
              </span>
              <span
                dir="ltr"
                className="font-display-en text-sm italic text-stone-muted sm:text-base"
              >
                &ldquo;Quiet luxury, shaped like a sofa.&rdquo;
              </span>
            </div>
          </div>

          {/* Left Column: Architectural Espresso Crest Frame */}
          <div className="lg:col-span-5">
            <div className="relative flex h-full flex-col items-center justify-between overflow-hidden rounded-none border border-champagne/20 bg-panel p-8 text-center sm:p-12">
              {/* Sharp 90-degree architectural corner accents */}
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

              {/* Subtle ambient gold radial glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-52 w-52 rounded-full bg-champagne/10 blur-[80px]"
              />

              <p
                dir="ltr"
                className="relative z-10 text-[11px] font-medium tracking-[0.22em] text-champagne/80 uppercase"
              >
                ESLAM ELKHOLY · SIGNATURE MARK
              </p>

              <div className="relative z-10 my-8 flex items-center justify-center">
                <BrandLogo variant="lockup" theme="dark" />
              </div>

              <div className="relative z-10 max-w-xs">
                <p className="text-xs leading-relaxed text-alabaster-soft sm:text-sm">
                  علامة تجمع الأصالة والدفء في تكوين معماري هادئ يعكس هوية الأثاث الفاخر.
                </p>
                <p className="mt-3 text-xs font-medium text-champagne/90">
                  أصالة · دفء · إتقان · ثقة
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Sharp 0px Architectural Craftsmanship Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 sm:gap-7 md:grid-cols-3">
          {CRAFTSMANSHIP_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="flex flex-col justify-between rounded-none border border-champagne/15 bg-panel p-6 transition-colors duration-300 hover:border-champagne/35 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-none border border-champagne/25 bg-background/60 text-champagne">
                  <FeatureIcon name={pillar.icon} className="h-5 w-5 text-champagne" />
                </span>
                <span dir="ltr" className="text-xs font-medium text-stone-muted tabular-nums">
                  {pillar.number}
                </span>
              </div>

              <div className="mt-6 text-start">
                <h3 className="font-display-ar text-xl font-semibold leading-snug text-alabaster sm:text-2xl">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone sm:text-base">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
