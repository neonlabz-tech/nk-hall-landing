import { Accordion } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { tamilGuidelinePanels } from "@/content/facilities";
import { faqs } from "@/content/faqs";
import type { Dictionary } from "@/lib/i18n";
import { pickLocalized } from "@/lib/i18n";
import type { Locale } from "@/types/hall";

export interface FaqSectionProps {
  locale: Locale;
  faqSection: Dictionary["faqSection"];
}

export function FaqSection({ locale, faqSection }: FaqSectionProps) {
  const items = [
    ...faqs.map((faq) => ({
      id: faq.id,
      title: pickLocalized(faq.question, locale),
      content: <p>{pickLocalized(faq.answer, locale)}</p>,
    })),
    ...tamilGuidelinePanels.map((panel) => ({
      id: panel.id,
      title: locale === "ta" ? panel.titleTa : panel.titleEn,
      contentLang: "ta",
      content: (
        <ul className="list-disc space-y-2 pl-5">
          {panel.itemsTa.map((line, index) => (
            <li key={index}>{line}</li>
          ))}
        </ul>
      ),
    })),
  ];

  return (
    <section id="faq" className="border-y border-ivory-300/70 bg-ivory-200/35 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={faqSection.eyebrow}
          heading={faqSection.heading}
          subtitle={faqSection.subtitle}
        />

        <div className="mt-10">
          <Accordion items={items} defaultOpenId={faqs[0]?.id} />
        </div>
      </div>
    </section>
  );
}
