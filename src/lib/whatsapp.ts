import { ACADEMY_INFO } from "@/data/academy";

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage?.trim() || ACADEMY_INFO.defaultWhatsappMessage;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${ACADEMY_INFO.whatsappInternational}?text=${encoded}`;
}
