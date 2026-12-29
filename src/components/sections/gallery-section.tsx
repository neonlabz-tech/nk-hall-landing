import { GalleryTabs } from "@/components/gallery/gallery-tabs";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types/hall";

export interface GallerySectionProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function GallerySection({ locale, dictionary }: GallerySectionProps) {
  return (
    <section id="gallery" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={dictionary.gallerySection.eyebrow}
          heading={dictionary.gallerySection.heading}
          subtitle={dictionary.gallerySection.subtitle}
        />

        <div className="mt-10 text-center">
          <GalleryTabs locale={locale} dictionary={dictionary} />
        </div>
      </div>
    </section>
  );
}
