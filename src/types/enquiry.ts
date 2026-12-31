import type { EventCategoryId } from "./event";
import type { PreferredHallOption } from "./hall";

export interface EnquiryFormValues {
  fullName: string;
  address: string;
  phone: string;
  phone2: string;
  hall: PreferredHallOption;
  eventType: EventCategoryId | "";
  eventDate: string;
  guestCount: string;
  contactedDate: string;
  contactedTime: string;
  decisionDate: string;
  decisionTime: string;
  message: string;
}

export type EnquiryFieldName = keyof EnquiryFormValues;

export type EnquiryValidationErrors = Partial<Record<EnquiryFieldName, string>>;

export interface EnquiryPrefill {
  hall?: PreferredHallOption;
  eventType?: EventCategoryId | "";
  eventDate?: string;
}
