import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/content/site-config";
import type { Dictionary } from "@/lib/i18n";

export interface IntroductionSectionProps {
  introduction: Dictionary["introduction"];
}

export function IntroductionSection({ introduction }: IntroductionSectionProps) {
  return (
    <section aria-labelledby="intro-heading" className="py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div>
          <SectionHeading
            eyebrow={introduction.eyebrow}
            heading={introduction.heading}
            align="left"
          />
          <p className="mt-5 text-base leading-relaxed text-ink-700 sm:text-lg">
            {introduction.body}
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink-700">
            {introduction.secondaryBody}
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-gold-500/30 bg-plum-950 shadow-md">
          <div className="relative aspect-[3/2] w-full">
            <Image
              src={siteConfig.media.introImageSrc}
              alt="NK Function Hall Jaffna"
              width={1200}
              height={800}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
