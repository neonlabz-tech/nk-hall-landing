import type { Dictionary } from "@/lib/i18n";

export interface EnquiryProcessSectionProps {
  processSection: Dictionary["processSection"];
}

export function EnquiryProcessSection({ processSection }: EnquiryProcessSectionProps) {
  return (
    <section className="border-y border-ivory-300/80 bg-white py-16 text-ink-900 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl lg:text-4xl">
            {processSection.heading}
          </h2>
          <p className="mt-3 text-base text-ink-700 sm:text-lg">{processSection.subtitle}</p>
        </div>

        {/* Mobile: continuous right-to-left loop */}
        <div className="-mx-4 mt-10 overflow-hidden sm:-mx-6 md:hidden">
          <ol className="animate-marquee-rtl flex w-max hover:[animation-play-state:paused] active:[animation-play-state:paused]">
            {[0, 1].map((dupIndex) =>
              processSection.steps.map((step, index) => (
                <li
                  key={`${dupIndex}-${index}`}
                  aria-hidden={dupIndex === 1 ? true : undefined}
                  className="mr-4 w-[17.5rem] shrink-0 rounded-2xl border border-ivory-300 bg-ivory-50 p-6 shadow-xs"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold-500 font-display text-lg font-bold text-plum-950">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-plum-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">{step.description}</p>
                </li>
              )),
            )}
          </ol>
        </div>

        {/* Desktop & tablet: 3-column grid */}
        <ol className="mt-10 hidden gap-6 md:grid md:grid-cols-3">
          {processSection.steps.map((step, index) => (
            <li
              key={index}
              className="rounded-2xl border border-ivory-300 bg-ivory-50 p-6 shadow-xs"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold-500 font-display text-lg font-bold text-plum-950">
                {index + 1}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-plum-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
