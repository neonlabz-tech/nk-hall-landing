import { siteConfig } from "@/content/site-config";

/**
 * Returns today's calendar date (YYYY-MM-DD) in the venue's local timezone (Asia/Colombo).
 */
export function getVenueTodayIsoDate(now: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: siteConfig.venueTimeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(now);
}

/**
 * Returns current local time (HH:MM in 24-hour format) in the venue's local timezone (Asia/Colombo).
 */
export function getVenueCurrentTime(now: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: siteConfig.venueTimeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return formatter.format(now);
}

/**
 * Checks whether an ISO date string (YYYY-MM-DD) is strictly before the venue's local today date.
 */
export function isPastVenueDate(isoDate: string, now: Date = new Date()): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return true;
  }
  const today = getVenueTodayIsoDate(now);
  return isoDate < today;
}

/**
 * Formats an ISO date string (YYYY-MM-DD) cleanly for readable WhatsApp/email messages.
 */
export function formatReadableDate(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}
