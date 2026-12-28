"use client";

import * as React from "react";
import { useEnquiryContext } from "@/components/enquiry/enquiry-provider";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { GalleryLightbox } from "@/components/gallery/gallery-lightbox";
import { halls } from "@/content/halls";
import type { Dictionary } from "@/lib/i18n";
import { pickLocalized } from "@/lib/i18n";
import type { Locale } from "@/types/hall";

export interface GalleryTabsProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function GalleryTabs({ locale, dictionary }: GalleryTabsProps) {
  const { activeGalleryHall, setActiveGalleryHall } = useEnquiryContext();
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);

  const currentHall = halls.find((h) => h.id === activeGalleryHall) ?? halls[0];

  React.useEffect(() => {
    setLightboxIndex(null);
  }, [activeGalleryHall]);

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label={dictionary.gallerySection.heading}
        className="mx-auto inline-flex rounded-xl border border-ivory-300 bg-ivory-50 p-1.5"
      >
        {halls.map((hall) => {
          const isSelected = hall.id === currentHall.id;
          return (
            <button
              key={hall.id}
              role="tab"
              type="button"
              id={`gallery-tab-${hall.id}`}
              aria-selected={isSelected}
              aria-controls={`gallery-panel-${hall.id}`}
              onClick={() => setActiveGalleryHall(hall.id)}
              className={[
                "min-h-10 rounded-lg px-5 py-2 text-sm font-semibold transition-colors sm:text-base cursor-pointer",
                isSelected
                  ? "bg-plum-800 text-ivory-50 shadow-xs"
                  : "text-ink-700 hover:bg-ivory-200/70 hover:text-plum-900",
              ].join(" ")}
            >
              {pickLocalized(hall.name, locale)}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`gallery-panel-${currentHall.id}`}
        aria-labelledby={`gallery-tab-${currentHall.id}`}
      >
        <GalleryGrid
          items={currentHall.gallery}
          locale={locale}
          openImageLabel={dictionary.gallerySection.openImage}
          onOpenItem={setLightboxIndex}
        />
      </div>

      {dictionary.gallerySection.placeholderNote ? (
        <p className="text-center text-xs text-ink-500 sm:text-sm">
          {dictionary.gallerySection.placeholderNote}
        </p>
      ) : null}

      <GalleryLightbox
        items={currentHall.gallery}
        activeIndex={lightboxIndex}
        locale={locale}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
        labels={{
          close: dictionary.common.close,
          previous: dictionary.common.previous,
          next: dictionary.common.next,
        }}
      />
    </div>
  );
}
