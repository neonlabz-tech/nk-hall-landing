import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { siteConfig } from "@/content/site-config";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types/hall";

export interface SiteFooterProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function SiteFooter({ locale, dictionary }: SiteFooterProps) {
  const { nav, footer, contactSection } = dictionary;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-gold-500/25 bg-plum-950 text-ivory-200">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden"
      >
        <Image
          src="/images/branding/wedding-watermark.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_30%] opacity-[0.18] invert mix-blend-screen"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-5 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Link
              href={`/${locale}`}
              className="-mt-3 inline-flex rounded-lg focus-visible:outline-gold-600"
            >
              <Image
                src="/images/branding/nk-footer-logo.png"
                alt="NK Function Hall"
                width={1871}
                height={965}
                className="h-20 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory-200/85">
              {footer.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:col-span-2 lg:contents">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-gold-200">
                {footer.exploreHeading}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-ivory-200/85">
                <li>
                  <a href="#halls" className="transition-colors hover:text-gold-200">
                    {nav.halls}
                  </a>
                </li>
                <li>
                  <a href="#events" className="transition-colors hover:text-gold-200">
                    {nav.events}
                  </a>
                </li>
                <li>
                  <a href="#facilities" className="transition-colors hover:text-gold-200">
                    {nav.facilities}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-gold-200">
                {footer.supportHeading}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-ivory-200/85">
                <li>
                  <a href="#enquiry" className="transition-colors hover:text-gold-200">
                    {footer.bookEnquiryLink}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition-colors hover:text-gold-200">
                    {footer.faqLink}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition-colors hover:text-gold-200">
                    {nav.contact}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gold-200">
              {footer.contactHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-ivory-200/85">
              {siteConfig.contact.email ? (
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-200"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                    <span>{siteConfig.contact.email}</span>
                  </a>
                </li>
              ) : null}
              {siteConfig.contact.whatsappNumber ? (
                <li>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-200"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-gold-400" />
                    <span>+{siteConfig.contact.whatsappNumber}</span>
                  </a>
                </li>
              ) : null}
              {siteConfig.contact.primaryPhone ? (
                <li>
                  <a
                    href={`tel:${siteConfig.contact.primaryPhone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-200"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                    <span>
                      {contactSection.phoneLabel}: {siteConfig.contact.primaryPhone}
                    </span>
                  </a>
                </li>
              ) : null}
              {siteConfig.contact.secondaryPhone ? (
                <li>
                  <a
                    href={`tel:${siteConfig.contact.secondaryPhone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-200"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                    <span>
                      {contactSection.secondaryPhoneLabel}: {siteConfig.contact.secondaryPhone}
                    </span>
                  </a>
                </li>
              ) : null}
              {siteConfig.contact.viberNumber ? (
                <li>
                  <a
                    href={`tel:${siteConfig.contact.viberNumber.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-200"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                    <span>
                      {contactSection.viberLabel}: {siteConfig.contact.viberNumber}
                    </span>
                  </a>
                </li>
              ) : null}
              <li className="inline-flex items-start gap-2.5 text-ivory-200/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span>{siteConfig.contact.address[locale]}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-ivory-200/15 pt-4 text-xs text-ivory-200/70 sm:flex-row">
          <p>
            © {year} {footer.copyright}
          </p>
          <p>
            {footer.developedByLabel}{" "}
            <a
              href="https://www.theneonlabz.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-200 underline-offset-4 transition-colors hover:text-ivory-50 hover:underline"
            >
              {footer.developerName}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
