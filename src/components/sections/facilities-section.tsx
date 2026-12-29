import { Car, Phone, ShieldCheck, Sparkles, Users, Utensils } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { facilities, tamilGuidelinePanels } from "@/content/facilities";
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
  const accordionItems = tamilGuidelinePanels.map((panel) => ({
    id: panel.id,
    title: locale === "ta" ? panel.titleTa : panel.titleEn,
    contentLang: "ta",
    content: (
      <ul className="list-disc space-y-2 pl-5">
        {panel.itemsTa.map((line, index) => (
          <li key={index}>{line}</li>
        ))}
      </ul>
    ),
  }));

  return (
    <section id="facilities" className="border-y border-ivory-300/70 bg-ivory-200/35 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={facilitiesSection.eyebrow}
          heading={facilitiesSection.heading}
          subtitle={facilitiesSection.subtitle}
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-ivory-300 bg-ivory-50 p-6 shadow-xs"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-plum-100">
                {renderFacilityIcon(item.icon)}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-plum-900">
                {pickLocalized(item.title, locale)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">
                {pickLocalized(item.description, locale)}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-4xl">
          <h3 className="mb-4 text-center font-display text-xl font-bold text-plum-900">
            {facilitiesSection.guidelinesHeading}
          </h3>
          <Accordion items={accordionItems} defaultOpenId={tamilGuidelinePanels[0]?.id} />
        </div>
      </div>
    </section>
  );
}
