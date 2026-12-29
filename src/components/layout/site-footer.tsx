import Image from "next/image";
import Link from "next/link";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { siteConfig } from "@/content/site-config";
import type { Dictionary } from "@/lib/i18n";
import { pickLocalized } from "@/lib/i18n";
import type { Locale } from "@/types/hall";

export interface SiteFooterProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function SiteFooter({ locale, dictionary }: SiteFooterProps) {
  const { nav, footer, contactSection } = dictionary;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold-500/25 bg-plum-950 pb-24 text-ivory-200 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href={`/${locale}`} className="inline-block rounded-lg bg-ivory-50 px-3 py-2">
              <Image
                src={siteConfig.brand.logoSrc}
                alt="NK Function Hall"
                width={165}
                height={48}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-sm leading-relaxed text-ivory-200/85">{footer.tagline}</p>
            <div>
              <LanguageSwitcher currentLocale={locale} label={nav.switchLanguage} compact />
            </div>
          </div>

          <div>
            <h2 className="font-display text-base font-semibold text-gold-200">
              {footer.navigationHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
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
              <li>
                <a href="#gallery" className="transition-colors hover:text-gold-200">
                  {nav.gallery}
                </a>
              </li>
              <li>
                <a href="#enquiry" className="transition-colors hover:text-gold-200">
                  {nav.enquireWhatsApp}
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-gold-200">
                  {nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-base font-semibold text-gold-200">
              {footer.contactHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory-200/85">
              <li>{pickLocalized(siteConfig.contact.address, locale)}</li>
              {siteConfig.contact.primaryPhone ? (
                <li>
                  <a
                    href={`tel:${siteConfig.contact.primaryPhone.replace(/\s+/g, "")}`}
                    className="underline decoration-gold-500/50 underline-offset-4 hover:text-gold-200"
                  >
                    {siteConfig.contact.primaryPhone}
                  </a>
                </li>
              ) : (
                <li className="text-ivory-200/65">{contactSection.pendingVerification}</li>
              )}
              {siteConfig.contact.email ? (
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="underline decoration-gold-500/50 underline-offset-4 hover:text-gold-200"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-base font-semibold text-gold-200">
              {footer.privacyHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ivory-200/80">
              {footer.privacyText}
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-ivory-200/15 pt-6 text-xs text-ivory-200/70 sm:flex sm:items-center sm:justify-between">
          <p>
            © {year} {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
