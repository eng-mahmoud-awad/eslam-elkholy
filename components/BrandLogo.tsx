import Image from "next/image";
import { siteConfig } from "@/site.config";

export type BrandLogoProps = {
  variant?: "monogram" | "lockup";
  theme?: "dark" | "light";
  className?: string;
  showArabicName?: boolean;
};

/**
 * Precision-cropped Eslam Elkholy official EK sofa logo component.
 *
 * All logo PNGs sit on a 1000×1000 transparent canvas:
 * - Monogram (/ES223.png, /ES224.png):
 *   Artwork X = 340..659, Y = 328..671 -> padded box X = 334..666 (W=332), Y = 322..678 (H=356), aspect 332/356
 * - Dark Lockup (/ES22-white.png — EK + ESLAM ELKHOLY + Luxury Furniture):
 *   Artwork X = 290..708, Y = 328..773 -> padded box X = 284..714 (W=430), Y = 322..779 (H=457), aspect 430/457
 * - Light Lockup (/es11.png — Gold/Espresso EK + ESLAM ELKHOLY + Luxury Furniture):
 *   Artwork X = 290..708, Y = 274..725 -> padded box X = 284..714 (W=430), Y = 268..731 (H=463), aspect 430/463
 */
export default function BrandLogo({
  variant = "monogram",
  theme = "dark",
  className = "",
  showArabicName = false,
}: BrandLogoProps) {
  const alt = siteConfig.brand.logo.alt;
  const hasExplicitSize = /\b(w-|h-|size-)/.test(className);

  if (variant === "lockup") {
    const isLight = theme === "light";
    const src = isLight
      ? siteConfig.brand.logos.lockupLight
      : siteConfig.brand.logos.lockupDark;
    const defaultSize = hasExplicitSize ? "" : "w-36 sm:w-44";
    const aspectClass = isLight ? "aspect-[430/463]" : "aspect-[430/457]";
    const cropStyle = isLight
      ? {
          width: "232.5581%",
          height: "215.9827%",
          left: "-66.0465%",
          top: "-57.8834%",
          maxWidth: "none",
        }
      : {
          width: "232.5581%",
          height: "218.8184%",
          left: "-66.0465%",
          top: "-70.4595%",
          maxWidth: "none",
        };

    return (
      <span
        dir="ltr"
        className={`relative inline-block overflow-hidden ${aspectClass} select-none shrink-0 ${defaultSize} ${className}`.trim()}
      >
        <Image
          src={src}
          alt={alt}
          width={1000}
          height={1000}
          unoptimized
          className="pointer-events-none absolute max-w-none"
          style={cropStyle}
        />
      </span>
    );
  }

  const monogramSrc =
    theme === "light" ? siteConfig.brand.logos.light : siteConfig.brand.logos.dark;
  const monogramCropStyle = {
    width: "301.2048%",
    height: "280.8989%",
    left: "-100.6024%",
    top: "-90.4494%",
    maxWidth: "none",
  };

  if (showArabicName) {
    const textColor = theme === "light" ? "text-panel" : "text-alabaster";
    return (
      <span
        className={`inline-flex items-center gap-2.5 sm:gap-3.5 select-none shrink-0 ${className}`.trim()}
      >
        <span
          dir="ltr"
          className="relative block h-11 sm:h-12 aspect-[332/356] shrink-0 overflow-hidden"
        >
          <Image
            src={monogramSrc}
            alt={alt}
            width={1000}
            height={1000}
            priority
            unoptimized
            className="pointer-events-none absolute max-w-none"
            style={monogramCropStyle}
          />
        </span>
        <span
          aria-hidden="true"
          className="hidden min-[380px]:block h-8 w-px bg-champagne/25 shrink-0"
        />
        <span className="flex flex-col items-start justify-center text-start">
          <span
            className={`font-display-ar text-lg sm:text-[22px] font-bold leading-[1.15] ${textColor}`}
          >
            {siteConfig.brand.shortName}
          </span>
          <span
            dir="ltr"
            className="mt-0.5 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] text-champagne leading-none"
          >
            {siteConfig.brand.descriptor}
          </span>
        </span>
      </span>
    );
  }

  const defaultMonogramSize = hasExplicitSize ? "" : "h-11 sm:h-12";
  return (
    <span
      dir="ltr"
      className={`relative inline-block overflow-hidden aspect-[332/356] select-none shrink-0 ${defaultMonogramSize} ${className}`.trim()}
    >
      <Image
        src={monogramSrc}
        alt={alt}
        width={1000}
        height={1000}
        priority
        unoptimized
        className="pointer-events-none absolute max-w-none"
        style={monogramCropStyle}
      />
    </span>
  );
}
