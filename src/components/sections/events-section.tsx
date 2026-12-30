"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";
import { useEnquiryContext } from "@/components/enquiry/enquiry-provider";
import { EventBrochureDialog } from "@/components/events/event-brochure-dialog";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { eventCategories } from "@/content/events";
import type { Dictionary } from "@/lib/i18n";
import { pickLocalized } from "@/lib/i18n";
import type { EventCategoryId } from "@/types/event";
import type { Locale } from "@/types/hall";

export interface EventsSectionProps {
  locale: Locale;
  eventsSection: Dictionary["eventsSection"];
}

export function EventsSection({ locale, eventsSection }: EventsSectionProps) {
  const { applyPrefill } = useEnquiryContext();
  const [activeBrochureEventId, setActiveBrochureEventId] =
    React.useState<EventCategoryId | null>(null);

  return (
    <section id="events" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={eventsSection.eyebrow}
          heading={eventsSection.heading}
          subtitle={eventsSection.subtitle}
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {eventCategories.map((category) => (
            <article
              key={category.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-ivory-300 bg-ivory-50 shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-plum-950">
                <Image
                  src={category.image.src}
                  alt={pickLocalized(category.image.alt, locale)}
                  width={category.image.width}
                  height={category.image.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl font-bold text-plum-900">
                  {pickLocalized(category.title, locale)}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-700">
                  {pickLocalized(category.description, locale)}
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full whitespace-nowrap text-sm"
                    onClick={() => applyPrefill({ eventType: category.id })}
                  >
                    <span>{eventsSection.contactEvent}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Button>
                  {category.id !== "special-events" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full whitespace-nowrap text-sm"
                      onClick={() => setActiveBrochureEventId(category.id)}
                    >
                      <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{eventsSection.enquireEvent}</span>
                    </Button>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <EventBrochureDialog
        eventId={activeBrochureEventId}
        locale={locale}
        onClose={() => setActiveBrochureEventId(null)}
        onContactEvent={(selectedId) => applyPrefill({ eventType: selectedId })}
      />
    </section>
  );
}
