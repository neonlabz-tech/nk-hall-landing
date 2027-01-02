"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useEnquiryContext } from "@/components/enquiry/enquiry-provider";
import { EventBrochureDialog } from "@/components/events/event-brochure-dialog";
import { Button } from "@/components/ui/button";
import { eventCategories } from "@/content/events";
import type { Dictionary } from "@/lib/i18n";
import { pickLocalized } from "@/lib/i18n";
import type { EventCategoryId } from "@/types/event";
import type { Locale } from "@/types/hall";

export interface EventsSectionProps {
  locale: Locale;
  eventsSection: Dictionary["eventsSection"];
}

const SLIDESHOW_IMAGES = [
  {
    src: "/images/enhanced/nk-enhanced-01.jpg",
    alt: {
      ta: "NK மண்டப விழா அலங்காரம் 1",
      en: "NK Function Hall event decor 1",
    },
  },
  {
    src: "/images/enhanced/nk-enhanced-04.jpg",
    alt: {
      ta: "NK மண்டப விழா அலங்காரம் 2",
      en: "NK Function Hall event decor 2",
    },
  },
  {
    src: "/images/enhanced/nk-enhanced-08.jpg",
    alt: {
      ta: "NK மண்டப விழா அலங்காரம் 3",
      en: "NK Function Hall event decor 3",
    },
  },
  {
    src: "/images/enhanced/nk-enhanced-11.jpg",
    alt: {
      ta: "NK மண்டப விழா அலங்காரம் 4",
      en: "NK Function Hall event decor 4",
    },
  },
  {
    src: "/images/enhanced/nk-enhanced-14.jpg",
    alt: {
      ta: "NK மண்டப விழா அலங்காரம் 5",
      en: "NK Function Hall event decor 5",
    },
  },
] as const;

// Forward track with a trailing clone of slide 0 so stepping 0 -> 1 -> ... -> N slides right-to-left seamlessly
const TRACK_IMAGES = [...SLIDESHOW_IMAGES, SLIDESHOW_IMAGES[0]] as const;

export function EventsSection({ locale, eventsSection }: EventsSectionProps) {
  const { applyPrefill } = useEnquiryContext();
  const [activeBrochureEventId, setActiveBrochureEventId] =
    React.useState<EventCategoryId | null>(null);
  const [trackIndex, setTrackIndex] = React.useState<number>(0);
  const [isResetting, setIsResetting] = React.useState(false);
  const [isSlideshowPaused, setIsSlideshowPaused] = React.useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);
  const [pointer, setPointer] = React.useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  React.useEffect(() => {
    if (isSlideshowPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setIsResetting(false);
      setTrackIndex((prev) => (prev >= SLIDESHOW_IMAGES.length ? 0 : prev + 1));
    }, 2500);
    return () => window.clearInterval(timer);
  }, [isSlideshowPaused, prefersReducedMotion]);

  const handleTrackTransitionEnd = () => {
    if (trackIndex === SLIDESHOW_IMAGES.length) {
      setIsResetting(true);
      setTrackIndex(0);
    }
  };

  React.useEffect(() => {
    if (!isResetting) return;
    const frame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setIsResetting(false);
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isResetting]);

  const handlePlanEventClick = () => {
    const enquiryEl = document.getElementById("enquiry");
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setPointer((prev) => ({ ...prev, active: false }));
  };

  const activeDot = trackIndex % SLIDESHOW_IMAGES.length;

  return (
    <section
      id="events"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden py-16 text-ink-900 sm:py-20"
    >
      {/* Interactive mouse-pointer spotlight animation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden transition-opacity duration-500 md:block"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(520px circle at ${pointer.x}px ${pointer.y}px, rgba(143, 107, 46, 0.1), rgba(71, 5, 8, 0.05) 45%, transparent 72%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-gold-400/35 bg-plum-900/25 p-6 shadow-xl sm:p-10 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <div>
            <h2 className="whitespace-pre-line font-display text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.2]">
              {eventsSection.heading}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-700">
              {eventsSection.subtitle}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {eventCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    if (category.id !== "special-events") {
                      setActiveBrochureEventId(category.id);
                    } else {
                      applyPrefill({ eventType: category.id });
                    }
                  }}
                  className="group flex w-full items-center justify-between gap-3 border-b border-ivory-300 py-3.5 text-left transition-colors hover:border-plum-800/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-600"
                >
                  <span className="text-sm font-medium text-ink-900 transition-colors group-hover:text-plum-900 sm:text-[15px]">
                    {pickLocalized(category.title, locale)}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-plum-800 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>

            <div className="mt-8">
              <Button variant="primary" size="lg" onClick={handlePlanEventClick}>
                <span>{eventsSection.contactEvent}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div
            className="relative h-[300px] overflow-hidden rounded-2xl border border-gold-500/25 bg-plum-900 shadow-lg sm:h-[390px] lg:h-[440px]"
            onMouseEnter={() => setIsSlideshowPaused(true)}
            onMouseLeave={() => setIsSlideshowPaused(false)}
          >
            <div
              onTransitionEnd={handleTrackTransitionEnd}
              className={`flex h-full w-full ${
                isResetting ? "transition-none" : "transition-transform duration-500 ease-in-out"
              }`}
              style={{ transform: `translateX(-${trackIndex * 100}%)` }}
            >
              {TRACK_IMAGES.map((slide, index) => (
                <div key={`${slide.src}-${index}`} className="relative h-full w-full shrink-0">
                  <Image
                    src={slide.src}
                    alt={pickLocalized(slide.alt, locale)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-plum-950/75 via-plum-950/20 to-transparent px-4 py-3">
              {SLIDESHOW_IMAGES.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  aria-label={locale === "ta" ? `படம் ${index + 1}` : `View slide ${index + 1}`}
                  onClick={() => {
                    setIsResetting(false);
                    setTrackIndex(index);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeDot
                      ? "w-6 bg-gold-400"
                      : "w-2 bg-ivory-50/50 hover:bg-ivory-50/85"
                  }`}
                />
              ))}
            </div>
          </div>
          </div>
        </div>
      </div>

      <EventBrochureDialog
        eventId={activeBrochureEventId}
        locale={locale}
        onClose={() => setActiveBrochureEventId(null)}
        onContactEvent={(selectedId) => applyPrefill({ eventType: selectedId })}
      />
    </section>
  );
}
