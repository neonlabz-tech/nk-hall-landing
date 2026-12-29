"use client";

import Image from "next/image";
import { CheckCircle2, Images } from "lucide-react";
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
}

export function HallCard({
  hall,
  locale,
  viewGalleryLabel,
  enquireHallLabel,
}: HallCardProps) {
  const { applyPrefill, jumpToHallGallery } = useEnquiryContext();

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-ivory-300 bg-ivory-50 shadow-xs transition-shadow hover:shadow-md">
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-plum-950">
        <Image
          src={hall.coverImage.src}
          alt={pickLocalized(hall.coverImage.alt, locale)}
          width={hall.coverImage.width}
          height={hall.coverImage.height}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="h-full w-full object-cover"
        />
        <span className="absolute left-4 top-4 rounded-full border border-gold-200/40 bg-plum-950/85 px-3.5 py-1 text-xs font-semibold text-gold-200 backdrop-blur-xs">
          {hall.id}
        </span>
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
            variant="outline"
            size="md"
            className="flex-1 whitespace-nowrap text-sm"
            onClick={() => jumpToHallGallery(hall.id)}
          >
            <Images className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{viewGalleryLabel}</span>
          </Button>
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
