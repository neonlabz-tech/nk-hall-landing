import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { siteConfig } from "@/content/site-config";

export interface FloatingWhatsAppButtonProps {
  label: string;
}

export function FloatingWhatsAppButton({ label }: FloatingWhatsAppButtonProps) {
  const whatsappNumber = siteConfig.contact.whatsappNumber;
  const href = whatsappNumber ? `https://wa.me/${whatsappNumber}` : "#enquiry";

  return (
    <a
      href={href}
      target={whatsappNumber ? "_blank" : undefined}
      rel={whatsappNumber ? "noopener noreferrer" : undefined}
      aria-label={label}
      title={label}
      className="fixed right-5 bottom-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1DAA4E] text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-[#178E41] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
