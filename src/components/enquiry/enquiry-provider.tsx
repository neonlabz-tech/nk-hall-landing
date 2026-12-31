"use client";

import * as React from "react";
import { eventCategories } from "@/content/events";
import { getVenueCurrentTime, getVenueTodayIsoDate } from "@/lib/dates";
import type { EventCategoryId } from "@/types/event";
import type { EnquiryFormValues, EnquiryPrefill } from "@/types/enquiry";
import type { HallId, PreferredHallOption } from "@/types/hall";

interface EnquiryContextValue {
  values: EnquiryFormValues;
  setField: <K extends keyof EnquiryFormValues>(field: K, value: EnquiryFormValues[K]) => void;
  applyPrefill: (prefill: EnquiryPrefill, options?: { scrollToForm?: boolean }) => void;
  activeGalleryHall: HallId;
  setActiveGalleryHall: (hallId: HallId) => void;
  jumpToHallGallery: (hallId: HallId) => void;
}

const initialValues: EnquiryFormValues = {
  fullName: "",
  address: "",
  phone: "",
  phone2: "",
  hall: "NK1",
  eventType: "",
  eventDate: "",
  guestCount: "",
  contactedDate: "",
  contactedTime: "",
  decisionDate: "",
  decisionTime: "",
  message: "",
};

const VALID_HALLS = new Set<PreferredHallOption>(["NK1", "NK2", "NOT_SURE"]);
const VALID_EVENTS = new Set<string>(eventCategories.map((item) => item.id));

const EnquiryContext = React.createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [values, setValues] = React.useState<EnquiryFormValues>(initialValues);
  const [activeGalleryHall, setActiveGalleryHall] = React.useState<HallId>("NK1");

  // Auto-fill Sri Lanka contacted date/time & read non-personal query params on mount
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hallParam = params.get("hall") as PreferredHallOption | null;
    const eventParam = params.get("eventType");
    const dateParam = params.get("eventDate");

    setValues((prev) => ({
      ...prev,
      contactedDate: prev.contactedDate || getVenueTodayIsoDate(),
      contactedTime: prev.contactedTime || getVenueCurrentTime(),
      hall: hallParam && VALID_HALLS.has(hallParam) ? hallParam : prev.hall,
      eventType:
        eventParam && VALID_EVENTS.has(eventParam)
          ? (eventParam as EventCategoryId)
          : prev.eventType,
      eventDate:
        dateParam && /^\d{4}-\d{2}-\d{2}$/.test(dateParam) ? dateParam : prev.eventDate,
    }));
  }, []);

  const setField = React.useCallback(
    <K extends keyof EnquiryFormValues>(field: K, value: EnquiryFormValues[K]) => {
      setValues((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const applyPrefill = React.useCallback(
    (prefill: EnquiryPrefill, options?: { scrollToForm?: boolean }) => {
      setValues((prev) => ({
        ...prev,
        hall: prefill.hall ?? prev.hall,
        eventType: prefill.eventType !== undefined ? prefill.eventType : prev.eventType,
        eventDate: prefill.eventDate !== undefined ? prefill.eventDate : prev.eventDate,
      }));

      if (options?.scrollToForm !== false) {
        const target = document.getElementById("enquiry");
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    },
    [],
  );

  const jumpToHallGallery = React.useCallback((hallId: HallId) => {
    setActiveGalleryHall(hallId);
    const target = document.getElementById("gallery");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const contextValue = React.useMemo<EnquiryContextValue>(
    () => ({
      values,
      setField,
      applyPrefill,
      activeGalleryHall,
      setActiveGalleryHall,
      jumpToHallGallery,
    }),
    [values, setField, applyPrefill, activeGalleryHall, jumpToHallGallery],
  );

  return <EnquiryContext.Provider value={contextValue}>{children}</EnquiryContext.Provider>;
}

export function useEnquiryContext(): EnquiryContextValue {
  const ctx = React.useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiryContext must be used inside EnquiryProvider");
  }
  return ctx;
}
