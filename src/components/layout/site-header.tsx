import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { getButtonClasses } from "@/components/ui/button";
import { siteConfig } from "@/content/site-config";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types/hall";

export interface SiteHeaderProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function SiteHeader({ locale, dictionary }: SiteHeaderProps) {
  const { nav, common } = dictionary;

  const navLinks = [
    { href: "#halls", label: nav.halls },
    { href: "#events", label: nav.events },
    { href: "#facilities", label: nav.facilities },
    { href: "#gallery", label: nav.gallery },
    { href: "#contact", label: nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-ivory-300/90 bg-ivory-100/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-plum-800 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ivory-50"
      >
        {common.skipToContent}
      </a>

      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8 2xl:max-w-[84rem]">
        <Link
          href={`/${locale}`}
          className="flex shrink-0 items-center gap-2 rounded-lg focus-visible:outline-gold-600"
          aria-label="NK Function Hall"
        >
          <Image
            src={siteConfig.brand.logoSrc}
            alt="NK Function Hall"
            width={180}
            height={52}
            priority
            className="h-12 w-auto sm:h-14"
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-900 transition-colors hover:text-plum-800"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher currentLocale={locale} label={nav.switchLanguage} />
          <a href="#enquiry" className={getButtonClasses("primary", "sm")}>
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{nav.enquireWhatsApp}</span>
          </a>
        </div>

        <MobileNavigation locale={locale} nav={nav} />
      </div>
    </header>
  );
}
