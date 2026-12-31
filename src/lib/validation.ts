import { eventCategories } from "@/content/events";
import type { Dictionary } from "@/lib/i18n";
import { isPastVenueDate } from "@/lib/dates";
import type { EnquiryFormValues, EnquiryValidationErrors } from "@/types/enquiry";

const VALID_HALLS = new Set(["NK1", "NK2", "NOT_SURE"]);
const VALID_EVENTS = new Set<string>(eventCategories.map((item) => item.id));

export function isValidInternationalPhone(rawPhone: string): boolean {
  const trimmed = rawPhone.trim();
  if (!trimmed) return false;
  if (!/^[+\d][\d\s\-()]{6,22}$/.test(trimmed)) {
    return false;
  }
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

/**
 * All fields on the public pre-booking form are optional per NK Function Hall's workflow.
 * Validation checks format/constraints ONLY when a field has been filled in.
 */
export function validateEnquiryForm(
  values: EnquiryFormValues,
  errorsDict: Dictionary["enquiryForm"]["errors"],
  now: Date = new Date(),
): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};

  const name = values.fullName.trim();
  if (name.length > 100) {
    errors.fullName = errorsDict.fullNameTooLong;
  }

  const address = values.address.trim();
  if (address.length > 250) {
    errors.address = errorsDict.messageTooLong;
  }

  const phone = values.phone.trim();
  if (phone && !isValidInternationalPhone(phone)) {
    errors.phone = errorsDict.phoneInvalid;
  }

  const phone2 = values.phone2.trim();
  if (phone2 && !isValidInternationalPhone(phone2)) {
    errors.phone2 = errorsDict.phoneInvalid;
  }

  if (values.hall && !VALID_HALLS.has(values.hall)) {
    errors.hall = errorsDict.hallRequired;
  }

  if (values.eventType && !VALID_EVENTS.has(values.eventType)) {
    errors.eventType = errorsDict.eventTypeRequired;
  }

  const eventDate = values.eventDate.trim();
  if (eventDate && isPastVenueDate(eventDate, now)) {
    errors.eventDate = errorsDict.eventDatePast;
  }

  const guestCountRaw = values.guestCount.trim();
  if (guestCountRaw && !/^[1-9]\d{0,4}$/.test(guestCountRaw)) {
    errors.guestCount = errorsDict.guestCountInvalid;
  }

  if (values.message.trim().length > 1000) {
    errors.message = errorsDict.messageTooLong;
  }

  return errors;
}
