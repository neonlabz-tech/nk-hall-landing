import { Car, Phone, ShieldCheck, Sparkles, Users, Utensils } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { facilities } from "@/content/facilities";
import type { Dictionary } from "@/lib/i18n";
import { pickLocalized } from "@/lib/i18n";
import type { FacilityItem } from "@/types/event";
import type { Locale } from "@/types/hall";

export interface FacilitiesSectionProps {
  locale: Locale;
  facilitiesSection: Dictionary["facilitiesSection"];
}

function renderFacilityIcon(icon: FacilityItem["icon"]) {
  const className = "h-5 w-5 text-gold-600";
  switch (icon) {
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "utensils":
      return <Utensils className={className} aria-hidden="true" />;
    case "users":
      return <Users className={className} aria-hidden="true" />;
    case "car":
      return <Car className={className} aria-hidden="true" />;
    case "phone":
      return <Phone className={className} aria-hidden="true" />;
    case "shield":
    default:
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}

export function FacilitiesSection({ locale, facilitiesSection }: FacilitiesSectionProps) {
  return (
    <section id="facilities" className="border-y border-ivory-300/70 bg-ivory-200/35 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={facilitiesSection.eyebrow}
          heading={facilitiesSection.heading}
          subtitle={facilitiesSection.subtitle}
        />

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {facilities.map((item) => (
            <div
              key={item.id}
              className="min-w-0 rounded-2xl border border-ivory-300 bg-ivory-50 p-3.5 shadow-xs sm:p-6"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-plum-100 sm:h-11 sm:w-11">
                {renderFacilityIcon(item.icon)}
              </div>
              <h3 className="mt-3 font-display text-[13px] leading-snug font-bold text-plum-900 [overflow-wrap:anywhere] sm:mt-4 sm:text-lg sm:[overflow-wrap:normal]">
                {pickLocalized(item.title, locale)}
              </h3>
              <p className="mt-2 hidden text-sm leading-relaxed text-ink-700 sm:block">
                {pickLocalized(item.description, locale)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
