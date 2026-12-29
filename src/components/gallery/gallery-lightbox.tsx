"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { pickLocalized } from "@/lib/i18n";
import type { HallGalleryItem, Locale } from "@/types/hall";

export interface GalleryLightboxProps {
  items: HallGalleryItem[];
  activeIndex: number | null;
  locale: Locale;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
  labels: {
    close: string;
    previous: string;
    next: string;
  };
}

export function GalleryLightbox({
  items,
  activeIndex,
  locale,
  onClose,
  onSelectIndex,
  labels,
}: GalleryLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  const handlePrev = React.useCallback(() => {
    if (activeIndex === null || items.length === 0) return;
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onSelectIndex]);

  const handleNext = React.useCallback(() => {
    if (activeIndex === null || items.length === 0) return;
    onSelectIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onSelectIndex]);

  React.useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlePrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        handleNext();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handlePrev, handleNext]);

  if (!isOpen || activeIndex === null) return null;

  const current = items[activeIndex];
  const caption = pickLocalized(current.caption, locale);

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      title={caption}
      closeLabel={labels.close}
      maxWidthClass="max-w-4xl"
    >
      <div className="space-y-4">
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-plum-950">
          <Image
            src={current.src}
            alt={pickLocalized(current.alt, locale)}
            width={current.width}
            height={current.height}
            sizes="(max-width: 1024px) 95vw, 900px"
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label={labels.previous}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-ivory-300 bg-ivory-100 px-3.5 py-2 text-sm font-medium text-plum-900 transition-colors hover:bg-ivory-200 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>{labels.previous}</span>
          </button>

          <p className="text-sm font-medium text-ink-500">
            {activeIndex + 1} / {items.length}
          </p>

          <button
            type="button"
            onClick={handleNext}
            aria-label={labels.next}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-ivory-300 bg-ivory-100 px-3.5 py-2 text-sm font-medium text-plum-900 transition-colors hover:bg-ivory-200 cursor-pointer"
          >
            <span>{labels.next}</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </Dialog>
  );
}
