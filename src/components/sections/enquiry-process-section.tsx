import { Info } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

export interface EnquiryProcessSectionProps {
  processSection: Dictionary["processSection"];
}

export function EnquiryProcessSection({ processSection }: EnquiryProcessSectionProps) {
  return (
    <section className="border-y border-ivory-300/80 bg-plum-950 py-16 text-ivory-50 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl font-bold text-ivory-50 sm:text-3xl lg:text-4xl">
            {processSection.heading}
          </h2>
          <p className="mt-3 text-base text-ivory-200/85 sm:text-lg">{processSection.subtitle}</p>
        </div>

        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {processSection.steps.map((step, index) => (
            <li
              key={index}
              className="rounded-2xl border border-gold-400/25 bg-plum-900/65 p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold-500 font-display text-lg font-bold text-plum-950">
                {index + 1}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ivory-50">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ivory-200/85">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-xl border border-gold-400/35 bg-plum-900/80 px-5 py-4 text-sm text-gold-200">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
          <p>{processSection.notice}</p>
        </div>
      </div>
    </section>
  );
}
