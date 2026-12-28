"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, Images } from "lucide-react";
import { getButtonClasses } from "@/components/ui/button";
import { siteConfig } from "@/content/site-config";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types/hall";

export interface HeroSectionProps {
  locale: Locale;
  hero: Dictionary["hero"];
}

export function HeroSection({ locale, hero }: HeroSectionProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);
  const [videoFailed, setVideoFailed] = React.useState(false);

  const hasVideo = Boolean(siteConfig.media.heroVideoSrc) && !prefersReducedMotion && !videoFailed;
  const isEnglish = locale === "en";

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const listener = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  return (
    <section
      aria-label={hero.heading.replace("\n", " ")}
      className="relative isolate flex min-h-[clamp(28rem,calc(100svh-4.75rem),54rem)] items-center overflow-hidden bg-plum-950 text-ivory-50"
    >
      {/* Background media layer */}
      <div className="absolute inset-0 -z-10">
        {hasVideo && siteConfig.media.heroVideoSrc ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={siteConfig.media.heroPosterSrc}
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover"
          >
            {siteConfig.media.heroVideoWebmSrc ? (
              <source src={siteConfig.media.heroVideoWebmSrc} type="video/webm" />
            ) : null}
            <source src={siteConfig.media.heroVideoSrc} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={siteConfig.media.heroPosterSrc}
            alt="NK Function Hall Jaffna"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-plum-950/75 via-plum-950/65 to-plum-950/90" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 2xl:max-w-[84rem]">
        <div className="max-w-4xl">
          <h1
            className={
              isEnglish
                ? "whitespace-pre-line font-display text-[clamp(2rem,4vw,3.85rem)] font-bold leading-tight text-ivory-50"
                : "whitespace-pre-line font-display text-[clamp(1.75rem,3.4vw,3.35rem)] font-bold leading-snug text-ivory-50"
            }
          >
            {hero.heading}
          </h1>

          <p className="mt-4 max-w-2xl text-[clamp(0.95rem,1.2vw,1.18rem)] leading-relaxed text-ivory-200/90">
            {hero.subheading}
          </p>

          <div
            className={
              isEnglish
                ? "mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center"
                : "mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            }
          >
            <a href="#enquiry" className={getButtonClasses("secondary", isEnglish ? "lg" : "md")}>
              <span>{hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#halls"
              className={
                isEnglish
                  ? "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-ivory-200/40 bg-plum-950/45 px-6 py-3 text-base font-medium text-ivory-50 backdrop-blur-xs transition-colors hover:border-gold-400 hover:bg-plum-900/70"
                  : "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-ivory-200/40 bg-plum-950/45 px-5 py-2.5 text-sm font-medium text-ivory-50 backdrop-blur-xs transition-colors hover:border-gold-400 hover:bg-plum-900/70 sm:text-base"
              }
            >
              <span>{hero.secondaryCta}</span>
            </a>
            <a
              href="#gallery"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-gold-200 transition-colors hover:text-ivory-50"
            >
              <Images className="h-4 w-4" aria-hidden="true" />
              <span>{hero.galleryCta}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
