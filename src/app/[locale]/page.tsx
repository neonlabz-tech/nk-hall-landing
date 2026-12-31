import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/enquiry/enquiry-form";
import { ContactSection } from "@/components/sections/contact-section";
import { EnquiryProcessSection } from "@/components/sections/enquiry-process-section";
import { EnquiryQuickStart } from "@/components/sections/enquiry-quick-start";
import { EventsSection } from "@/components/sections/events-section";
import { FacilitiesSection } from "@/components/sections/facilities-section";
import { FaqSection } from "@/components/sections/faq-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { HallsSection } from "@/components/sections/halls-section";
import { HeroSection } from "@/components/sections/hero-section";
import { IntroductionSection } from "@/components/sections/introduction-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/content/site-config";
import { getDictionary, isValidLocale } from "@/lib/i18n";

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);

  // Structured data using verified facts only (no fabricated reviews or ratings)
  const structuredData: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: "NK Function Hall",
    url: `${siteConfig.siteUrl}/${locale}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jaffna",
      addressCountry: "LK",
    },
    ...(siteConfig.contact.primaryPhone
      ? { telephone: siteConfig.contact.primaryPhone }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <HeroSection locale={locale} hero={dictionary.hero} />
      <EnquiryQuickStart locale={locale} dictionary={dictionary} />
      <IntroductionSection introduction={dictionary.introduction} />
      <HallsSection locale={locale} hallsSection={dictionary.hallsSection} />
      <EventsSection locale={locale} eventsSection={dictionary.eventsSection} />
      <FacilitiesSection locale={locale} facilitiesSection={dictionary.facilitiesSection} />
      <GallerySection locale={locale} dictionary={dictionary} />
      <EnquiryProcessSection processSection={dictionary.processSection} />

      <section id="enquiry" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dictionary.enquiryForm.eyebrow}
            heading={dictionary.enquiryForm.heading}
            subtitle={dictionary.enquiryForm.subtitle}
          />
          <div className="mt-10">
            <EnquiryForm locale={locale} dictionary={dictionary} />
          </div>
        </div>
      </section>

      <FaqSection locale={locale} faqSection={dictionary.faqSection} />
      <ContactSection locale={locale} contactSection={dictionary.contactSection} />
    </>
  );
}
