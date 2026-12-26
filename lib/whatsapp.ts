import { siteConfig } from "../site.config";

/**
 * Normalizes a phone number for `wa.me/<digits>` links.
 * Automatically prepends Egypt's country code ("2") when given a local 11-digit `01xxxxxxxxx` number.
 */
export function normalizeWhatsAppNumber(raw: string = ""): string {
  const digits = String(raw ?? "").replace(/\D/g, "");
  if (/^01\d{9}$/.test(digits)) {
    return `2${digits}`;
  }
  if (digits.startsWith("0020")) {
    return digits.slice(2);
  }
  return digits;
}

/**
 * Builds a pre-filled WhatsApp `https://wa.me/...` URL.
 * Defaults to `siteConfig.texts.whatsapp.generalMessage` and `siteConfig.whatsappNumber` ("201220552921").
 */
export function buildWhatsAppLink(
  customMessage?: string,
  customPhone?: string
): string {
  const phone = normalizeWhatsAppNumber(customPhone || siteConfig.whatsappNumber);
  const message =
    customMessage && customMessage.trim().length > 0
      ? customMessage
      : siteConfig.texts.whatsapp.generalMessage;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
