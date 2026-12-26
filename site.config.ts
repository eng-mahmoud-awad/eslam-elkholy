/* =============================================================================
 *  SITE CONFIG — Single Source of Truth for Eslam Elkholy Luxury Furniture
 *  ملف الإعدادات الرئيسي — إسلام الخولي للأثاث الفاخر
 *
 *  NOTE: Keep this file strictly pure TypeScript with ZERO React / Next.js
 *  imports (it is also imported by prisma/seed.ts).
 * ========================================================================== */

/* ----------------------------------------------------------------------------
 * 1) BRAND — الهوية البصرية الرسمية (Eslam Elkholy Brand Book)
 * ------------------------------------------------------------------------- */
const brand = {
  name: "إسلام الخولي للأثاث الفاخر",
  shortName: "إسلام الخولي",
  englishName: "ESLAM ELKHOLY",
  descriptor: "LUXURY FURNITURE",
  tagline: "أثاث فاخر بتصميم هادئ",
  story:
    "الهوية البصرية لإسلام الخولي للأثاث الفاخر مبنية على الهدوء والفخامة: ألوان دافئة، خطوط أنيقة، ومساحات رحبة. العلامة تجمع حرفي E و S في خط واحد متصل يشبه شكل الكنبة، لتوصل رسالة الأثاث المتقن من أول نظرة.",
  description:
    "إسلام الخولي للأثاث الفاخر بدمياط: غرف نوم وسفرة وصالونات وركنات بتصميم هادئ وخامات خشبية طبيعية منتقاة بعناية، مع التفصيل حسب الطلب والتوصيل والتركيب.",
  locale: "ar_EG",
  lang: "ar",
  dir: "rtl" as "rtl" | "ltr",
  logo: {
    src: "/ES223.png",
    alt: "إسلام الخولي للأثاث الفاخر — Eslam Elkholy Luxury Furniture",
    width: 1000,
    height: 1000,
  },
  logos: {
    dark: "/ES223.png",
    light: "/ES224.png",
    lockupDark: "/ES22-white.png",
    lockupLight: "/es11.png",
    white: "/ES22-white.png",
    espresso: "/es22.png",
  },
  ogImage: "/ES223.png",
  twitterImage: "/ES223.png",
};

/* ----------------------------------------------------------------------------
 * 2) CONTACT — بيانات التواصل والعنوان (بدون خريطة جوجل حالياً)
 * ------------------------------------------------------------------------- */
export type ContactPhoneEntry = {
  label: string;
  role: string;
  display: string;
  number: string;
  tel: string;
  whatsapp: string;
};

const phones: ContactPhoneEntry[] = [
  {
    label: "الحاج إسلام",
    role: "الإدارة والمبيعات المباشرة",
    display: "01220552921",
    number: "01220552921",
    tel: "+201220552921",
    whatsapp: "201220552921",
  },
  {
    label: "خدمة العملاء",
    role: "الاستفسارات ومتابعة الطلبات",
    display: "01092114250",
    number: "01092114250",
    tel: "+201092114250",
    whatsapp: "201092114250",
  },
  {
    label: "خدمة العملاء ٢",
    role: "التفصيل الخاص ومواعيد التسليم",
    display: "01556680199",
    number: "01556680199",
    tel: "+201556680199",
    whatsapp: "201556680199",
  },
];

const contact = {
  /** Primary phone with country code. */
  phone: "+201220552921",
  phoneDisplay: "01220552921",
  /** Normalized digits-only primary WhatsApp number (Egypt +20). */
  whatsapp: "201220552921",
  hours: "يومياً من 10 صباحاً حتى 10 مساءً",
  address: "دمياط - الشعراء - بجوار بنزينة موبل",
  phones,
};

/* ----------------------------------------------------------------------------
 * 3) COLORS — نظام الألوان المعماري الداكن (Espresso & Brushed Gold)
 * ------------------------------------------------------------------------- */
const colors = {
  // Architectural Luxury Palette
  obsidian: "#0D0907",
  charcoal: "#140E0B",
  background: "#1A120E",
  popover: "#1F1611",
  panel: "#271A14", // Brand Book Espresso
  surface: "#2E2019",
  surfaceElevated: "#3B2920",
  walnut: "#6B5242", // Brand Book Walnut
  champagne: "#B89B72", // Brand Book Brushed Gold
  champagneBright: "#CEB38C",
  alabaster: "#F6F3EC", // Brand Book Ivory
  alabasterSoft: "#DFD8CC",
  stone: "#B5AA9C",
  stoneMuted: "#968A7C",
  stoneDim: "#73675B",

  // Legacy-compatible keys mapped to dark luxury tokens
  header: "#140E0B",
  ink: "#F6F3EC",
  muted: "#B5AA9C",
  brand: "#B89B72",
  brandHover: "#CEB38C",
  accent: "#B89B72",
  accentDark: "#9A7E56",
  deep: "#0D0907",
  deepInk: "#DFD8CC",
  line: "#3B2920",
  whatsapp: "#B89B72",
  danger: "#E07A72",
  dangerSoft: "#2B1616",
  dangerSoftHover: "#3A1D1D",
  pattern: "#B89B72",
};

/** Dark warm-wood gradients for SVG fallback placeholders when no photo exists. */
const placeholderPalette: [from: string, to: string][] = [
  ["#2E2019", "#140E0B"],
  ["#3B2920", "#1A120E"],
  ["#271A14", "#0D0907"],
  ["#4A3528", "#1F1611"],
];

/* ----------------------------------------------------------------------------
 * 4) FONTS — الخطوط الرسمية
 * ------------------------------------------------------------------------- */
const fonts = {
  family: "Cairo",
  displayFamily: "Amiri",
  englishDisplayFamily: "Playfair Display",
  englishSansFamily: "Montserrat",
  weights: [400, 500, 600, 700],
  fallback: '-apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, Arial, sans-serif',
  baseSize: "16px",
  lineHeight: "1.75",
};

/* ----------------------------------------------------------------------------
 * 5) HERO SLIDES — واجهة العرض الافتتاحية (مرتبة بـ 3 ثم 2 ثم 1)
 * ------------------------------------------------------------------------- */
const hero = {
  images: ["/hero/3.jpg", "/hero/2.jpg", "/hero/1.jpg"],
  intervalMs: 6200,
  slides: [
    {
      src: "/hero/3.jpg",
      image: "/hero/3.jpg",
      kicker: "إسلام الخولي للأثاث الفاخر · دمياط",
      title: "أثاث فاخر بتصميم هادئ",
      subtitle:
        "قطع استثنائية تجمع بين عراقة الحرفة الدمياطية وهدوء التصميم المعاصر، منفذة بأجود الأخشاب الطبيعية لتدوم أجيالاً.",
      alt: "غرفة معيشة فاخرة بتصميم هادئ من معرض إسلام الخولي للأثاث",
    },
    {
      src: "/hero/2.jpg",
      image: "/hero/2.jpg",
      kicker: "حرفية متقنة · خامات طبيعية",
      title: "فخامة التفاصيل في كل زاوية",
      subtitle:
        "تشكيلات متكاملة من غرف النوم والسفرة والصالونات والركنات، بتشطيبات دافئة وأقمشة مختارة بعناية فائقة.",
      alt: "ركنة عصرية بألوان دافئة وطاولة خشب جوز طبيعي من إسلام الخولي",
    },
    {
      src: "/hero/1.jpg",
      image: "/hero/1.jpg",
      kicker: "تفصيل حسب الطلب · تسليم متكامل",
      title: "مساحات تعكس ذوقك الرفيع",
      subtitle:
        "ننفذ مقاساتك وألوانك الخاصة بإشراف مباشر من ورشنا في دمياط وحتى التركيب المتقن في منزلك.",
      alt: "تصميم داخلي راقٍ بلمسات نحاسية وأخشاب طبيعية من إسلام الخولي",
    },
  ],
};
 
/* 
*  ----------------------------------------------------------------------------
 * 6) TEXTS — النصوص العربية للمتجر ولوحة التحكم
 * ------------------------------------------------------------------------- 
* */
const texts = {
  nav: {
    home: "الرئيسية",
    collections: "المجموعات",
    catalog: "الأرشيف الكامل",
    about: "عن الدار",
    contact: "تواصل معنا",
    menu: "القائمة",
    closeMenu: "إغلاق القائمة",
    whatsappCta: "تواصل واتساب",
  },

  hero: {
    kicker: "إسلام الخولي للأثاث الفاخر · دمياط",
    title: "أثاث فاخر بتصميم هادئ",
    subtitle:
      "قطع استثنائية تجمع بين عراقة الصناعة الدمياطية وهدوء التصميم المعاصر، منفذة بأجود الأخشاب الطبيعية لتدوم أجيالاً.",
    cta: "استكشف المجموعات",
    whatsappCta: "استشارة عبر واتساب",
    callCta: "اتصال مباشر",
    slideLabel: "الشريحة",
  },

  about: {
    kicker: "فلسفة التصميم والحرفة",
    title: "هدوء التصميم وعراقة الصناعة الدمياطية",
    body: "الهوية البصرية لإسلام الخولي للأثاث الفاخر مبنية على الهدوء والفخامة: ألوان دافئة، خطوط أنيقة، ومساحات متوازنة. ننتقي الأخشاب الطبيعية بأنفسنا ونتابع أدق تفاصيل التنفيذ والتشطيب حتى التركيب في منزلكم.",
    /** icon: "shield" | "truck" | "star" */
    features: [
      {
        icon: "shield",
        title: "أخشاب طبيعية مضمونة",
        text: "خشب زان وجوز طبيعي مجفف بعناية مع تشطيبات فاخرة تدوم لسنوات طويلة.",
      },
      {
        icon: "star",
        title: "تفصيل خاص حسب المساحة",
        text: "حرية كاملة في تخصيص المقاسات والأقمشة ودرجات الألوان بما يلائم مساحتك.",
      },
      {
        icon: "truck",
        title: "توصيل وتركيب احترافي",
        text: "نقل آمن ومجهز مع تركيب دقيق في منزلك بإشراف فنيين متخصصين.",
      },
    ] as { icon: "shield" | "truck" | "star"; title: string; text: string }[],
  },

  catalog: {
    collectionsKicker: "إصدارات الدار",
    collectionsTitle: "المجموعات المختارة",
    collectionsSubtitle:
      "تصفح أقسام صالة العرض المصممة بعناية لتمنح كل مساحة في منزلك حضوراً معمارياً دافئاً.",
    archiveKicker: "كتالوج المعرض",
    archiveTitle: "الأرشيف الكامل للقطع",
    allItems: "جميع القطع",
    pieceUnit: "قطعة",
    next: "التالي",
    prev: "السابق",
    viewDetails: "عرض التفاصيل",
    imagesCount: "صور",
    close: "إغلاق",
    prevImage: "الصورة السابقة",
    nextImage: "الصورة التالية",
    showImage: "عرض الصورة",
    material: "الخامة",
    dimensions: "المقاسات",
    color: "اللون والتشطيب",
    askOnWhatsApp: "استفسر عن هذه القطعة عبر واتساب",
    directCall: "اتصال مباشر — الحاج إسلام",
    defaultDescription:
      "قطعة أثاث فاخرة بتصميم هادئ وتشطيب متقن يلائم المساحات الراقية، مع إمكانية تخصيص المقاسات والألوان حسب الطلب.",
  },

  contactSection: {
    stripKicker: "صالة العرض الرئيسية",
    kicker: "التواصل المباشر والاستشارات",
    title: "نرحب بكم في معرض إسلام الخولي",
    subtitle:
      "سواء كنتم تبحثون عن قطعة متفردة جاهزة للتسليم أو ترغبون في تنفيذ تصميم بمقاسات وتشطيبات خاصة لمنزلكم، يسعدنا تواصلكم المباشر عبر الهاتف أو واتساب.",
    addressLabel: "عنوان المعرض",
    hoursLabel: "مواعيد الاستقبال",
    whatsappAction: "تواصل واتساب",
    callAction: "اتصل الآن",
  },

  footer: {
    aboutTitle: "إسلام الخولي للأثاث الفاخر",
    aboutText:
      "أثاث فاخر بتصميم هادئ يجمع أصالة الحرفة الدمياطية ودقة التفاصيل المعمارية المعاصرة.",
    collectionsTitle: "المجموعات والتصفح",
    contactTitle: "أرقام التواصل المباشر",
    phoneLabel: "الهاتف:",
    addressTitle: "صالة العرض",
    rights: "جميع الحقوق محفوظة.",
  },

  whatsapp: {
    floatingLabel: "تواصل عبر واتساب",
    generalMessage: "مرحباً، أود الاستفسار عن مجموعات معرض إسلام الخولي للأثاث الفاخر.",
    productMessage: "مرحباً، أود الاستفسار عن قطعة:",
  },

  login: {
    title: "تسجيل الدخول للإدارة",
    subtitle: "بوابة إدارة معرض إسلام الخولي للأثاث الفاخر",
    username: "اسم المستخدم",
    usernamePlaceholder: "أدخل اسم المستخدم",
    password: "كلمة المرور",
    passwordPlaceholder: "أدخل كلمة المرور",
    submit: "تسجيل الدخول",
    submitting: "جاري التحقق...",
    errorNotConfigured: "بيانات الدخول غير مجهزة في الخادم.",
    errorInvalid: "اسم المستخدم أو كلمة المرور غير صحيحة.",
  },

  dashboard: {
    title: "لوحة تحكم المعرض",
    subtitle: "إدارة المجموعات والقطع المعروضة — إسلام الخولي للأثاث الفاخر",
    addCategory: "+ إضافة قسم جديد",
    addProduct: "+ إضافة قطعة",
    editCategory: "تعديل القسم",
    deleteCategory: "حذف القسم",
    edit: "تعديل",
    delete: "حذف",
    noProducts: "لا توجد قطع مضافة في هذا القسم حالياً.",
    material: "الخامة:",
    dimensions: "المقاسات:",
    color: "اللون:",
    newCategoryTitle: "إضافة قسم جديد",
    editCategoryTitle: "تعديل بيانات القسم",
    newProductTitle: "إضافة قطعة جديدة",
    editProductTitle: "تعديل بيانات القطعة",
    categoryName: "اسم القسم",
    categoryKind: "التصنيف الرمزي (اختياري: sofa / bed / dining / kids)",
    productImage: "صور القطعة",
    productName: "اسم القطعة",
    productMaterial: "الخامة",
    productColor: "اللون والتشطيب",
    productDimensions: "المقاسات",
    productDescription: "الوصف التفصيلي",
    save: "حفظ التغييرات",
    saving: "جاري الحفظ...",
    cancel: "إلغاء",
    confirmDeleteCategory: "هل أنت متأكد من حذف هذا القسم بجميع قطعه نهائياً؟",
    confirmDeleteProduct: "هل تريد حذف هذه القطعة نهائياً؟",
    deletingCategory: "جاري حذف القسم...",
    deletedCategory: "تم حذف القسم بنجاح",
    deleteCategoryFailed: "تعذر حذف القسم، يرجى المحاولة مرة أخرى",
    deletingProduct: "جاري حذف القطعة...",
    deletedProduct: "تم حذف القطعة بنجاح",
    deleteProductFailed: "تعذر حذف القطعة، يرجى المحاولة مرة أخرى",
    categoryEdited: "تم تحديث القسم بنجاح",
    categoryAdded: "تمت إضافة القسم بنجاح",
    saveCategoryFailed: "تعذر حفظ القسم، يرجى المحاولة مرة أخرى",
    productEdited: "تم تحديث القطعة بنجاح",
    productAdded: "تمت إضافة القطعة بنجاح",
    saveProductFailed: "تعذر حفظ القطعة، يرجى المحاولة مرة أخرى",
  },

  uploader: {
    signFailed: "تعذر توقيع طلب الرفع",
    uploadFailed: "فشل رفع الصورة",
    maxSize: (mb: number) => `حجم الصورة يجب أن يكون أقل من ${mb} ميجابايت`,
    maxCount: (max: number) => `الحد الأقصى المسموح به ${max} صور`,
    imagesOnly: "يرجى اختيار ملفات صور فقط",
    uploading: "جاري رفع الصور...",
    uploadedMany: "تم رفع الصور بنجاح",
    uploadedOne: "تم رفع الصورة بنجاح",
    uploadError: "حدث خطأ أثناء رفع الصورة",
    deleting: "جاري حذف الصورة...",
    deleted: "تم حذف الصورة",
    deleteFailed: "تعذر حذف الصورة من السحابة",
    main: "الرئيسية",
    makeMain: "تعيين كرئيسية",
    remove: "حذف",
    busy: "جاري الرفع...",
    add: "+ إضافة صور",
  },
};

/* =============================================================================
 *  Derived Exports & CSS Variable Helpers
 * ========================================================================== */

function normalizeEgyptPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (/^01\d{9}$/.test(digits)) return `2${digits}`;
  if (digits.startsWith("0020")) return digits.slice(2);
  return digits;
}

/** Normalized digits-only primary WhatsApp number ("201220552921"). */
export const whatsappNumber = normalizeEgyptPhone(contact.whatsapp || contact.phone);

const toKebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

/** CSS variables injected on <html> for custom dynamic styles. */
export function cssVariables(): Record<string, string> {
  const vars: Record<string, string> = {
    "--font-main": `"${fonts.family}"`,
    "--font-display-family": `"${fonts.displayFamily}"`,
    "--font-display-en-family": `"${fonts.englishDisplayFamily}"`,
    "--font-fallback": fonts.fallback,
    "--base-font-size": fonts.baseSize,
    "--base-line-height": fonts.lineHeight,
  };
  for (const [key, value] of Object.entries(colors)) {
    vars[`--c-${toKebab(key)}`] = value;
  }
  return vars;
}

/** Official Google Fonts stylesheet loading Amiri, Cairo, Playfair Display & Montserrat. */
export const googleFontsUrl =
  "https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cairo:wght@400;500;600;700&family=Montserrat:wght@300;500;600&family=Playfair+Display:wght@500;600;700&display=swap";

export const siteConfig = {
  brand,
  contact: { ...contact, whatsappNumber },
  colors,
  placeholderPalette,
  fonts,
  hero,
  texts,
  whatsappNumber,
  cssVariables,
  googleFontsUrl,
};

export type SiteConfig = typeof siteConfig;
export default siteConfig;
