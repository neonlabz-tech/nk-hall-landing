import { HallCard } from "@/components/halls/hall-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { halls } from "@/content/halls";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types/hall";

export interface HallsSectionProps {
  locale: Locale;
  hallsSection: Dictionary["hallsSection"];
}

export function HallsSection({ locale, hallsSection }: HallsSectionProps) {
  return (
    <section id="halls" className="border-y border-ivory-300/70 bg-ivory-200/35 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={hallsSection.eyebrow}
          heading={hallsSection.heading}
          subtitle={hallsSection.subtitle}
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {halls.map((hall) => (
            <HallCard
              key={hall.id}
              hall={hall}
              locale={locale}
              viewGalleryLabel={hallsSection.viewGallery}
              enquireHallLabel={hallsSection.enquireHall}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
