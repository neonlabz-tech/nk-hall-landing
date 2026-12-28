"use client";

import Link from "next/link";
import { Globe } from "lucide-react";
import { useEnquiryContext } from "@/components/enquiry/enquiry-provider";
import type { Locale } from "@/types/hall";

export interface LanguageSwitcherProps {
  currentLocale: Locale;
  label: string;
  compact?: boolean;
}

export function LanguageSwitcher({
  currentLocale,
  label,
  compact = false,
}: LanguageSwitcherProps) {
  const { values } = useEnquiryContext();
  const targetLocale: Locale = currentLocale === "ta" ? "en" : "ta";

  // Preserve non-personal selections across locale switching
  const params = new URLSearchParams();
  if (values.hall && values.hall !== "NOT_SURE") {
    params.set("hall", values.hall);
  }
  if (values.eventType) {
    params.set("eventType", values.eventType);
  }
  if (values.eventDate) {
    params.set("eventDate", values.eventDate);
  }

  const queryString = params.toString();
  const href = queryString ? `/${targetLocale}?${queryString}` : `/${targetLocale}`;

  return (
    <Link
      href={href}
      hrefLang={targetLocale}
      className={[
        "inline-flex items-center justify-center gap-1.5 rounded-lg border border-plum-800/25 bg-ivory-50 font-medium text-plum-900 transition-colors hover:border-plum-800 hover:bg-plum-50",
        compact ? "min-h-10 px-3 text-sm" : "min-h-10 px-3.5 text-sm",
      ].join(" ")}
    >
      <Globe className="h-4 w-4 text-gold-600" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}
