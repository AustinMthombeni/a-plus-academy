import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  variant?: "primary" | "outline" | "gold";
  className?: string;
}

export function WhatsAppButton({
  label = "Enquire on WhatsApp",
  message,
  variant = "gold",
  className = "",
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);

  const variantClasses: Record<NonNullable<WhatsAppButtonProps["variant"]>, string> = {
    gold: "bg-gold-500 text-white hover:bg-gold-600 shadow-sm",
    primary: "bg-navy-900 text-white hover:bg-navy-800 shadow-sm",
    outline:
      "border border-navy-900/20 bg-white text-navy-900 hover:border-gold-500 hover:bg-cream-50",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 ${variantClasses[variant]} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
