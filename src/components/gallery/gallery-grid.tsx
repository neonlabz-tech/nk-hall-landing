"use client";

import Image from "next/image";
import { Expand } from "lucide-react";
import { pickLocalized } from "@/lib/i18n";
import type { HallGalleryItem, Locale } from "@/types/hall";

export interface GalleryGridProps {
  items: HallGalleryItem[];
  locale: Locale;
  openImageLabel: string;
  onOpenItem: (index: number) => void;
}

export function GalleryGrid({
  items,
  locale,
  openImageLabel,
  onOpenItem,
}: GalleryGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => {
        const caption = pickLocalized(item.caption, locale);
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenItem(index)}
            aria-label={`${openImageLabel}: ${caption}`}
            className="group relative overflow-hidden rounded-xl border border-ivory-300 bg-plum-950 text-left shadow-xs transition-all hover:border-gold-500 hover:shadow-md cursor-pointer"
          >
            <div className="relative aspect-[3/2] w-full overflow-hidden">
              <Image
                src={item.src}
                alt={pickLocalized(item.alt, locale)}
                width={item.width}
                height={item.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-plum-950/75 text-gold-200 backdrop-blur-xs">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <div className="bg-ivory-50 px-3.5 py-3">
              <p className="text-sm font-medium text-plum-900">{caption}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
