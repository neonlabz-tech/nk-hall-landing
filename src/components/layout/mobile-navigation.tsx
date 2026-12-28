"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { getButtonClasses } from "@/components/ui/button";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types/hall";

export interface MobileNavigationProps {
  locale: Locale;
  nav: Dictionary["nav"];
}

export function MobileNavigation({ locale, nav }: MobileNavigationProps) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const links = [
    { href: "#halls", label: nav.halls },
    { href: "#events", label: nav.events },
    { href: "#facilities", label: nav.facilities },
    { href: "#gallery", label: nav.gallery },
    { href: "#contact", label: nav.contact },
  ];

  return (
    <div className="lg:hidden">
      <div className="flex items-center gap-2">
        <LanguageSwitcher currentLocale={locale} label={nav.switchLanguage} compact />
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          aria-label={open ? nav.closeMenu : nav.openMenu}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-plum-800/25 bg-ivory-50 text-plum-900 transition-colors hover:bg-plum-50 cursor-pointer"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full border-b border-ivory-300 bg-ivory-50 px-4 py-4 shadow-lg"
        >
          <ul className="space-y-1">
            {links.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-ink-900 transition-colors hover:bg-ivory-200 hover:text-plum-900"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-ivory-300 pt-4">
            <a
              href="#enquiry"
              onClick={() => setOpen(false)}
              className={getButtonClasses("primary", "md", "w-full")}
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{nav.enquireWhatsApp}</span>
            </a>
          </div>
        </nav>
      ) : null}
    </div>
  );
}
