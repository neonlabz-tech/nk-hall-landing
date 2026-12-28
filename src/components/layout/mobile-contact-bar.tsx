import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { siteConfig } from "@/content/site-config";
import type { Dictionary } from "@/lib/i18n";

export interface MobileContactBarProps {
  labels: Dictionary["mobileBar"];
}

export function MobileContactBar({ labels }: MobileContactBarProps) {
  const phoneHref = siteConfig.contact.primaryPhone
    ? `tel:${siteConfig.contact.primaryPhone.replace(/\s+/g, "")}`
    : "#contact";

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ivory-300 bg-ivory-50/95 px-4 pt-2.5 pb-safe shadow-[0_-4px_16px_rgba(40,10,27,0.08)] backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={phoneHref}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-plum-800/30 bg-ivory-100 px-4 py-2 text-sm font-semibold text-plum-900 transition-colors hover:bg-plum-50"
        >
          <Phone className="h-4 w-4 text-gold-600" aria-hidden="true" />
          <span>{labels.call}</span>
        </a>
        <a
          href="#enquiry"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-plum-800 px-4 py-2 text-sm font-semibold text-ivory-50 transition-colors hover:bg-plum-900"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0 text-gold-200" />
          <span>{labels.enquire}</span>
        </a>
      </div>
    </div>
  );
}
