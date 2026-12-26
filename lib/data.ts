import { siteConfig } from "../site.config";

/** Primary WhatsApp number (digits only, "201220552921") — configured in /site.config.ts */
export const WA = siteConfig.whatsappNumber;

export type Kind = "bed" | "dining" | "sofa" | "kids";

/** Hero images — ordered /hero/3.jpg, /hero/2.jpg, /hero/1.jpg in /site.config.ts */
export const HERO_IMAGES: string[] = siteConfig.hero.images;

export type CatalogCategory = { id: string; name: string };

export type Product = {
  id: string;
  category: string;
  name: string;
  material: string;
  dimensions: string;
  color: string;
  description: string;
  image: string;
  images?: string[];
};

export type Category = {
  name: string;
  kind: Kind;
  items: [name: string, material: string, dimensions: string, color: string][];
};

export const CATEGORIES: Category[] = [
  {
    name: "غرف النوم",
    kind: "bed",
    items: [
      ["غرفة نوم ماستر رويال", "خشب زان طبيعي وقشرة جوز", "سرير 200×200 سم", "جوزي دافئ / شامبين"],
      ["غرفة نوم كالم ليفينج", "خشب زان وتنجيد كتان فاخر", "سرير 180×200 سم", "عاجي هادئ"],
      ["غرفة نوم نيو كلاسيك", "خشب زان طبيعي", "سرير 180×200 سم", "إسبريسو / ذهبي مطفي"],
      ["غرفة نوم مودرن أرك", "خشب زان وقشرة البلوط", "سرير 160×200 سم", "بيج رملي"],
    ],
  },
  {
    name: "غرف السفرة",
    kind: "dining",
    items: [
      ["سفرة 8 كراسي إمبريال", "خشب زان وسطح رخام طبيعي", "طاولة 240×110 سم", "جوزي داكن / عاجي"],
      ["سفرة 6 كراسي نيو كلاسيك", "خشب زان طبيعي", "طاولة 200×100 سم", "بني إسبريسو"],
      ["سفرة مودرن مع بوفيه", "خشب زان وقشرة جوز تركي", "طاولة 220×105 سم", "جوزي دافئ"],
      ["سفرة أرتيسان دائرية", "خشب زان طبيعي", "قطر 150 سم", "عاجي / خشب طبيعي"],
    ],
  },
  {
    name: "الصالونات والركنات",
    kind: "sofa",
    items: [
      ["ركنة بوكليه كالم", "خشب زان وقماش بوكليه مستورد", "320×240 سم", "عاجي فاتح"],
      ["صالون نيو كلاسيك مطعم", "خشب زان محفور وقماش شانيل", "طقم 3+2+2", "شامبين / جوزي"],
      ["كنبة ثلاثية أركيتكت", "خشب زان وكتان بلجيكي معالج", "240×100 سم", "بيج دافئ"],
      ["طقم انتريه مودرن لوكس", "خشب زان ومخمل مطفي", "طقم 3+2+1+1", "إسبريسو / عاجي"],
    ],
  },
  {
    name: "غرف الشباب والأطفال",
    kind: "kids",
    items: [
      ["غرفة شباب مزدوجة هارموني", "خشب زان طبيعي", "سريرين 120×200 سم", "عاجي / بلوط دافئ"],
      ["غرفة أطفال مودرن سمارت", "خشب زان وتشطيب آمن", "سرير 120×200 سم", "بيج هادئ"],
      ["سرير دورين أركيتكت", "خشب زان صلب", "100×200 سم", "خشب طبيعي / عاجي"],
      ["وحدة مكتب ومكتبة جدارية", "خشب زان وقشرة بلوط", "160×60 سم", "جوزي معتدل"],
    ],
  },
];

/* Subtle architectural SVG icons for dark-luxury placeholder cards */
const ICONS: Record<Kind, string> = {
  bed: '<path d="M40 150h240v44H40zM40 104v90M280 124v70M62 104h88v46H62z"/>',
  dining: '<path d="M70 122h180v12H70zM92 134v60M228 134v60M34 150v44M286 150v44"/>',
  sofa: '<path d="M62 112h196v48H62zM34 140h36v48H34zM250 140h36v48h-36zM70 160h180v28H70z"/>',
  kids: '<path d="M70 92h180v28H70zM70 150h180v28H70zM70 92v98M250 92v98M70 120h180"/>',
};

const PALETTE = siteConfig.placeholderPalette;

/* Subtle architectural hairline pattern */
export const BG_PATTERN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240' viewBox='0 0 240 240' fill='none' stroke='${encodeURIComponent(
  siteConfig.colors.pattern
)}' stroke-opacity='.04' stroke-width='1' stroke-linecap='square'%3E%3Cpath d='M0 60h240M60 0v240M0 180h240M180 0v240'/%3E%3Crect x='96' y='96' width='48' height='48' stroke-opacity='.06'/%3E%3C/svg%3E")`;

export function placeholder(kind: Kind, i: number): string {
  const [a, b] = PALETTE[i % PALETTE.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="300" fill="url(#g)"/><rect x="16" y="16" width="368" height="268" fill="none" stroke="#B89B72" stroke-opacity=".18" stroke-width="1"/><g transform="translate(40 0)" fill="none" stroke="#B89B72" stroke-opacity=".55" stroke-width="3.5" stroke-linejoin="miter" stroke-linecap="square">${ICONS[kind]}</g></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

export const PRODUCTS: Product[] = CATEGORIES.flatMap((c, ci) =>
  c.items.map(([name, material, dimensions, color], ii) => ({
    id: `p${ci}${ii}`,
    category: c.name,
    name,
    material,
    dimensions,
    color,
    description: siteConfig.texts.catalog.defaultDescription,
    image: placeholder(c.kind, ii),
  }))
);
