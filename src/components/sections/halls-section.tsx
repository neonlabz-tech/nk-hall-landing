"use client";

import * as React from "react";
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
  const [syncTick, setSyncTick] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  React.useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setSyncTick((prev) => prev + 1);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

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
              syncTick={syncTick}
              onPauseChange={setIsPaused}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
