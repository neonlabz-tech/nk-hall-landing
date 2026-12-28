import type { LocalizedText } from "./hall";

export type EventCategoryId =
  | "puberty-function"
  | "tamil-wedding"
  | "christian-wedding"
  | "wedding-registration"
  | "birthday-party"
  | "opening-ceremony"
  | "meetings-conferences"
  | "special-events";

export interface EventCategory {
  id: EventCategoryId;
  title: LocalizedText;
  description: LocalizedText;
  image: {
    src: string;
    width: number;
    height: number;
    alt: LocalizedText;
  };
}

export interface FacilityItem {
  id: string;
  icon: "sparkles" | "utensils" | "users" | "car" | "shield" | "phone";
  title: LocalizedText;
  description: LocalizedText;
}

export interface TamilGuidelinePanel {
  id: string;
  titleTa: string;
  titleEn: string;
  itemsTa: string[];
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
