import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { getButtonClasses } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/content/site-config";
import type { Dictionary } from "@/lib/i18n";
import { pickLocalized } from "@/lib/i18n";
import type { Locale } from "@/types/hall";

export interface ContactSectionProps {
  locale: Locale;
  contactSection: Dictionary["contactSection"];
}

export function ContactSection({ locale, contactSection }: ContactSectionProps) {
  const { contact } = siteConfig;

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={contactSection.eyebrow}
          heading={contactSection.heading}
          subtitle={contactSection.subtitle}
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="space-y-5 rounded-2xl border border-ivory-300 bg-ivory-50 p-6 shadow-xs sm:p-8">
            {contact.whatsappNumber ? (
              <div className="flex items-start gap-3.5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-plum-100 text-plum-800">
                  <WhatsAppIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-plum-900">
                    {contactSection.whatsappLabel}
                  </h3>
                  <a
                    href={`https://wa.me/${contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-base font-medium text-plum-800 underline decoration-gold-500 underline-offset-4 hover:text-plum-950"
                  >
                    +{contact.whatsappNumber}
                  </a>
                </div>
              </div>
            ) : null}

            <div className="flex items-start gap-3.5">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-plum-100 text-plum-800">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-plum-900">
                  {contactSection.phoneLabel}
                </h3>
                {contact.primaryPhone ? (
                  <a
                    href={`tel:${contact.primaryPhone.replace(/\s+/g, "")}`}
                    className="mt-1 inline-block text-base font-medium text-plum-800 underline decoration-gold-500 underline-offset-4 hover:text-plum-950"
                  >
                    {contact.primaryPhone}
                  </a>
                ) : (
                  <p className="mt-1 text-sm text-ink-500">{contactSection.pendingVerification}</p>
                )}
              </div>
            </div>

            {contact.secondaryPhone ? (
              <div className="flex items-start gap-3.5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-plum-100 text-plum-800">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-plum-900">
                    {contactSection.secondaryPhoneLabel}
                  </h3>
                  <a
                    href={`tel:${contact.secondaryPhone.replace(/\s+/g, "")}`}
                    className="mt-1 inline-block text-base font-medium text-plum-800 underline decoration-gold-500 underline-offset-4 hover:text-plum-950"
                  >
                    {contact.secondaryPhone}
                  </a>
                </div>
              </div>
            ) : null}

            {contact.viberNumber ? (
              <div className="flex items-start gap-3.5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-plum-100 text-plum-800">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-plum-900">
                    {contactSection.viberLabel}
                  </h3>
                  <a
                    href={`tel:${contact.viberNumber.replace(/\s+/g, "")}`}
                    className="mt-1 inline-block text-base font-medium text-plum-800 underline decoration-gold-500 underline-offset-4 hover:text-plum-950"
                  >
                    {contact.viberNumber}
                  </a>
                </div>
              </div>
            ) : null}

            {contact.email ? (
              <div className="flex items-start gap-3.5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-plum-100 text-plum-800">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-plum-900">
                    {contactSection.emailLabel}
                  </h3>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 inline-block text-base font-medium text-plum-800 underline decoration-gold-500 underline-offset-4 hover:text-plum-950"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>
            ) : null}

            <div className="flex items-start gap-3.5">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-plum-100 text-plum-800">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-plum-900">
                  {contactSection.addressLabel}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-700 sm:text-base">
                  {pickLocalized(contact.address, locale)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#enquiry" className={getButtonClasses("primary", "md")}>
                <span>{contactSection.startEnquiry}</span>
              </a>
              {contact.mapUrl ? (
                <a
                  href={contact.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={getButtonClasses("outline", "md")}
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{contactSection.openMap}</span>
                </a>
              ) : null}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-ivory-300 bg-ivory-50 shadow-xs">
            {contact.mapEmbedUrl ? (
              <iframe
                title="NK Function Hall, Jaffna Map"
                src={contact.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-80 w-full border-0"
              />
            ) : (
              <div className="flex h-full min-h-80 flex-col items-center justify-center gap-3 bg-gradient-to-br from-plum-50 to-ivory-200 p-8 text-center">
                <MapPin className="h-10 w-10 text-gold-600" aria-hidden="true" />
                <p className="font-display text-lg font-bold text-plum-900">
                  NK Function Hall — {pickLocalized(siteConfig.brand.location, locale)}
                </p>
                <p className="max-w-md text-sm leading-relaxed text-ink-700">
                  {contactSection.mapPlaceholder}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
