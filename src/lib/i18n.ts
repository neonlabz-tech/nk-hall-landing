import taDictionary from "@/dictionaries/ta.json";
import enDictionary from "@/dictionaries/en.json";
import type { Locale, LocalizedText } from "@/types/hall";

export const locales: readonly Locale[] = ["ta", "en"] as const;
export const defaultLocale: Locale = "ta";

export type Dictionary = typeof taDictionary;

export function isValidLocale(value: string): value is Locale {
  return value === "ta" || value === "en";
}

export function getDictionary(locale: Locale): Dictionary {
  return locale === "en" ? enDictionary : taDictionary;
}

export function pickLocalized(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
