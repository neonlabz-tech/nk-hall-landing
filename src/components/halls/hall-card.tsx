"use client";

import * as React from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useEnquiryContext } from "@/components/enquiry/enquiry-provider";
import { Button } from "@/components/ui/button";
import { pickLocalized } from "@/lib/i18n";
import type { HallInfo, Locale } from "@/types/hall";

export interface HallCardProps {
  hall: HallInfo;
  locale: Locale;
  viewGalleryLabel: string;
  enquireHallLabel: string;
  syncTick?: number;
  onPauseChange?: (paused: boolean) => void;
}

export function HallCard({
  hall,
  locale,
  enquireHallLabel,
  syncTick = 0,
  onPauseChange,
}: HallCardProps) {
  const { applyPrefill } = useEnquiryContext();
  const slides = hall.gallery.length > 0 ? hall.gallery : [hall.coverImage];
  const [manualOffset, setManualOffset] = React.useState(0);
  const activeSlide = slides.length > 0 ? (syncTick + manualOffset) % slides.length : 0;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-ivory-300 bg-ivory-50 shadow-xs transition-shadow hover:shadow-md">
      <div
        className="relative aspect-[3/2] w-full overflow-hidden bg-plum-950"
        onMouseEnter={() => onPauseChange?.(true)}
        onMouseLeave={() => onPauseChange?.(false)}
      >
        <div
          className="flex h-full w-full transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {slides.map((slide, idx) => (
            <div key={slide.src + idx} className="relative h-full w-full shrink-0">
              <Image
                src={slide.src}
                alt={pickLocalized(slide.alt, locale)}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <span className="absolute left-4 top-4 z-10 rounded-full border border-gold-200/40 bg-plum-950/85 px-3.5 py-1 text-xs font-semibold text-gold-200 backdrop-blur-xs">
          {hall.id}
        </span>

        {slides.length > 1 ? (
          <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-center gap-1.5 bg-gradient-to-t from-plum-950/70 via-plum-950/20 to-transparent px-4 py-2.5">
            {slides.map((slide, idx) => (
              <button
                key={slide.src + idx}
                type="button"
                aria-label={`${hall.id} ${locale === "ta" ? `படம் ${idx + 1}` : `photo ${idx + 1}`}`}
                onClick={() => setManualOffset((idx - (syncTick % slides.length) + slides.length) % slides.length)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeSlide
                    ? "w-5 bg-gold-400"
                    : "w-1.5 bg-ivory-50/55 hover:bg-ivory-50/90"
                }`}
              />
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-bold text-plum-900">
          {pickLocalized(hall.name, locale)}
        </h3>
        <p className="mt-1 text-sm font-medium text-gold-600">
          {pickLocalized(hall.tagline, locale)}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-ink-700 sm:text-base">
          {pickLocalized(hall.description, locale)}
        </p>

        {hall.verifiedCapacity ? (
          <p className="mt-4 rounded-lg bg-ivory-200/70 px-3.5 py-2 text-sm font-medium text-plum-900">
            {pickLocalized(hall.verifiedCapacity, locale)}
          </p>
        ) : null}

        <ul className="mt-5 space-y-2.5 text-sm text-ink-700">
          {hall.highlights.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                aria-hidden="true"
              />
              <span>{pickLocalized(item, locale)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
          <Button
            variant="primary"
            size="md"
            className="flex-1 whitespace-nowrap text-sm"
            onClick={() => applyPrefill({ hall: hall.id })}
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{enquireHallLabel}</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
