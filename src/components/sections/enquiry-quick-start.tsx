"use client";

import * as React from "react";
import { ArrowDownRight } from "lucide-react";
import { HallAvailabilityPicker } from "@/components/availability/hall-availability-picker";
import { useEnquiryContext } from "@/components/enquiry/enquiry-provider";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { eventCategories } from "@/content/events";
import type { Dictionary } from "@/lib/i18n";
import { pickLocalized } from "@/lib/i18n";
import type { EventCategoryId } from "@/types/event";
import type { Locale, PreferredHallOption } from "@/types/hall";

export interface EnquiryQuickStartProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function EnquiryQuickStart({ locale, dictionary }: EnquiryQuickStartProps) {
  const { values, applyPrefill } = useEnquiryContext();
  const [hall, setHall] = React.useState<PreferredHallOption>(values.hall);
  const [eventDate, setEventDate] = React.useState<string>(values.eventDate);
  const [eventType, setEventType] = React.useState<EventCategoryId | "">(values.eventType);

  React.useEffect(() => {
    setHall(values.hall);
    setEventDate(values.eventDate);
    setEventType(values.eventType);
  }, [values.hall, values.eventDate, values.eventType]);

  function handleContinue(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    applyPrefill({
      hall,
      eventDate,
      eventType,
    });
  }

  return (
    <section
      aria-labelledby="quick-enquiry-heading"
      className="relative z-20 -mt-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl rounded-2xl border border-gold-500/35 bg-ivory-50 p-4 shadow-lg sm:p-5 2xl:max-w-7xl">
        <div className="mb-3.5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="quick-enquiry-heading"
            className="font-display text-lg font-bold text-plum-900 sm:text-xl"
          >
            {dictionary.quickEnquiry.title}
          </h2>
          <p className="text-xs text-ink-700 sm:text-sm">{dictionary.quickEnquiry.subtitle}</p>
        </div>

        <form
          onSubmit={handleContinue}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:items-end"
        >
          <div>
            <label htmlFor="quick-hall" className="mb-1.5 block text-sm font-semibold text-plum-900">
              {dictionary.quickEnquiry.hallLabel}
            </label>
            <Select
              id="quick-hall"
              value={hall}
              onChange={(e) => setHall(e.target.value as PreferredHallOption)}
            >
              <option value="NK1">{dictionary.hallOptions.NK1}</option>
              <option value="NK2">{dictionary.hallOptions.NK2}</option>
              <option value="NOT_SURE">{dictionary.hallOptions.NOT_SURE}</option>
            </Select>
          </div>

          <div>
            <label htmlFor="quick-date" className="mb-1.5 block text-sm font-semibold text-plum-900">
              {dictionary.quickEnquiry.dateLabel}
            </label>
            <HallAvailabilityPicker
              id="quick-date"
              locale={locale}
              hall={hall}
              selectedDate={eventDate}
              onSelectDate={setEventDate}
              onSelectHall={(selectedHall) => setHall(selectedHall)}
              mode="popover"
            />
          </div>

          <div>
            <label htmlFor="quick-event" className="mb-1.5 block text-sm font-semibold text-plum-900">
              {dictionary.quickEnquiry.eventLabel}
            </label>
            <Select
              id="quick-event"
              value={eventType}
              onChange={(e) => setEventType(e.target.value as EventCategoryId | "")}
            >
              <option value="">{dictionary.quickEnquiry.eventPlaceholder}</option>
              {eventCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {pickLocalized(category.title, locale)}
                </option>
              ))}
            </Select>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            className="w-full whitespace-nowrap text-sm"
          >
            <span>{dictionary.quickEnquiry.continueButton}</span>
            <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Button>
        </form>
      </div>
    </section>
  );
}
