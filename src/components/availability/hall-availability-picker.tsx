"use client";

import * as React from "react";
import {
  AlertCircle,
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  RefreshCw,
} from "lucide-react";
import {
  checkHallDateAvailability,
  fetchMonthlyAvailability,
  type HallBookedSlot,
  type MonthlyAvailabilityResponse,
} from "@/lib/dashboard-api";
import { formatReadableDate, getVenueTodayIsoDate } from "@/lib/dates";
import type { HallId, Locale, PreferredHallOption } from "@/types/hall";

export interface HallAvailabilityPickerProps {
  locale: Locale;
  hall: PreferredHallOption;
  selectedDate: string;
  onSelectDate: (isoDate: string) => void;
  onSelectHall?: (hall: HallId) => void;
  /** Compact trigger mode (popover) vs expanded inline calendar */
  mode?: "popover" | "inline";
  id?: string;
}

const WEEKDAYS_TA = ["ஞா", "தி", "செ", "பு", "வி", "வெ", "ச"];
const WEEKDAYS_EN = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function toMonthKey(year: number, monthIndex: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
}

function toIsoDate(year: number, monthIndex: number, day: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function formatMonthHeading(year: number, monthIndex: number, locale: Locale): string {
  const date = new Date(year, monthIndex, 1);
  return new Intl.DateTimeFormat(locale === "ta" ? "ta-LK" : "en-US", {
    month: "long",
    year: "numeric",
  }).format(date);
}

export function HallAvailabilityPicker({
  locale,
  hall,
  selectedDate,
  onSelectDate,
  onSelectHall,
  mode = "popover",
  id,
}: HallAvailabilityPickerProps) {
  const todayIso = React.useMemo(() => getVenueTodayIsoDate(), []);
  const [todayYear, todayMonth] = React.useMemo(() => {
    const [y, m] = todayIso.split("-").map(Number);
    return [y, m - 1];
  }, [todayIso]);

  const [viewYear, setViewYear] = React.useState(todayYear);
  const [viewMonth, setViewMonth] = React.useState(todayMonth);
  const [isOpen, setIsOpen] = React.useState(mode === "inline");
  const [activeHallTab, setActiveHallTab] = React.useState<HallId>(
    hall === "NK2" ? "NK2" : "NK1",
  );

  const [availability, setAvailability] = React.useState<MonthlyAvailabilityResponse | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [apiOffline, setApiOffline] = React.useState(false);
  const [checkingDate, setCheckingDate] = React.useState<string | null>(null);
  const [statusFeedback, setStatusFeedback] = React.useState<{
    type: "available" | "blocked" | "offline";
    text: string;
  } | null>(null);

  const wrapperRef = React.useRef<HTMLDivElement>(null);

  // Sync active hall tab whenever parent hall prop changes to NK1 or NK2
  React.useEffect(() => {
    if (hall === "NK1" || hall === "NK2") {
      setActiveHallTab(hall);
    }
  }, [hall]);

  // Close popover on outside click or Escape
  React.useEffect(() => {
    if (mode !== "popover" || !isOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mode, isOpen]);

  const loadMonth = React.useCallback(
    async (year: number, monthIdx: number, signal?: AbortSignal) => {
      setIsLoading(true);
      const monthKey = toMonthKey(year, monthIdx);
      const result = await fetchMonthlyAvailability(monthKey, signal);
      if (signal?.aborted) return;

      if (result.error || !result.data) {
        setApiOffline(true);
        setAvailability(null);
      } else {
        setApiOffline(false);
        setAvailability(result.data);
      }
      setIsLoading(false);
    },
    [],
  );

  // Load availability when calendar is visible or month changes
  React.useEffect(() => {
    if (mode === "popover" && !isOpen) return;
    const controller = new AbortController();
    void loadMonth(viewYear, viewMonth, controller.signal);
    return () => controller.abort();
  }, [mode, isOpen, viewYear, viewMonth, loadMonth]);

  const hallSlotsMap = React.useMemo(() => {
    const map = new Map<string, HallBookedSlot>();
    const list = availability ? availability[activeHallTab] : [];
    for (const slot of list) {
      // Booked takes precedence over Hold if multiple slots exist on the same date
      const existing = map.get(slot.date);
      if (!existing || slot.status === "Booked") {
        map.set(slot.date, slot);
      }
    }
    return map;
  }, [availability, activeHallTab]);

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();

  const isPrevDisabled = viewYear < todayYear || (viewYear === todayYear && viewMonth <= todayMonth);

  function goToPrevMonth() {
    if (isPrevDisabled) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function goToNextMonth() {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  async function handleDateClick(isoDate: string) {
    setCheckingDate(isoDate);
    setStatusFeedback(null);

    const check = await checkHallDateAvailability(activeHallTab, isoDate);
    setCheckingDate(null);

    if (check.error || !check.data) {
      // Graceful fallback when dashboard API is unreachable
      onSelectDate(isoDate);
      if (onSelectHall && hall === "NOT_SURE") {
        onSelectHall(activeHallTab);
      }
      setStatusFeedback({
        type: "offline",
        text:
          locale === "ta"
            ? `${formatReadableDate(isoDate)} தேர்வு செய்யப்பட்டது (நேரடி நிலை தற்போது கிடைக்கவில்லை — NK குழுவினர் உறுதிப்படுத்துவார்கள்).`
            : `${formatReadableDate(isoDate)} selected (live status unavailable — NK staff will confirm directly).`,
      });
      if (mode === "popover") setIsOpen(false);
      return;
    }

    if (!check.data.available) {
      const statusLabel =
        check.data.status === "Hold"
          ? locale === "ta"
            ? "தற்காலிக ஒதுக்கீட்டில் (Hold)"
            : "on Hold"
          : locale === "ta"
            ? "ஏற்கனவே முன்பதிவு செய்யப்பட்டுள்ளது (Booked)"
            : "already Booked";

      setStatusFeedback({
        type: "blocked",
        text:
          locale === "ta"
            ? `${activeHallTab} மண்டபம் ${formatReadableDate(isoDate)} அன்று ${statusLabel}. வேறு தேதியைத் தேர்வு செய்யவும்.`
            : `${activeHallTab} is ${statusLabel} on ${formatReadableDate(isoDate)}. Please choose another date.`,
      });
      // Refresh month to reflect latest conflict
      void loadMonth(viewYear, viewMonth);
      return;
    }

    onSelectDate(isoDate);
    if (onSelectHall && hall === "NOT_SURE") {
      onSelectHall(activeHallTab);
    }
    setStatusFeedback({
      type: "available",
      text:
        locale === "ta"
          ? `${activeHallTab} மண்டபம் ${formatReadableDate(isoDate)} அன்று கிடைக்கும் (Available).`
          : `${activeHallTab} is Available on ${formatReadableDate(isoDate)}.`,
    });
    if (mode === "popover") setIsOpen(false);
  }

  const weekdays = locale === "ta" ? WEEKDAYS_TA : WEEKDAYS_EN;

  const calendarBody = (
    <div className="rounded-xl border border-ivory-300 bg-white p-3.5 shadow-sm">
      {/* Hall selector inside calendar (useful when hall is Not Sure or comparing NK1/NK2) */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-ivory-200 pb-2.5">
        <div className="inline-flex rounded-lg border border-ivory-300 bg-ivory-100 p-0.5">
          {(["NK1", "NK2"] as HallId[]).map((hallOption) => {
            const active = activeHallTab === hallOption;
            return (
              <button
                key={hallOption}
                type="button"
                onClick={() => {
                  setActiveHallTab(hallOption);
                  setStatusFeedback(null);
                  if (onSelectHall) onSelectHall(hallOption);
                }}
                className={[
                  "rounded-md px-3 py-1 text-xs font-semibold transition-colors cursor-pointer",
                  active
                    ? "bg-plum-800 text-ivory-50"
                    : "text-ink-700 hover:bg-ivory-200 hover:text-plum-900",
                ].join(" ")}
              >
                {hallOption}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => void loadMonth(viewYear, viewMonth)}
          disabled={isLoading}
          aria-label={locale === "ta" ? "புதுப்பிக்க" : "Refresh availability"}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-ink-600 transition-colors hover:bg-ivory-200 hover:text-plum-900 cursor-pointer"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
            aria-hidden="true"
          />
          <span>{locale === "ta" ? "புதுப்பி" : "Refresh"}</span>
        </button>
      </div>

      {/* Month header */}
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={goToPrevMonth}
          disabled={isPrevDisabled}
          aria-label={locale === "ta" ? "முந்தைய மாதம்" : "Previous month"}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-ivory-300 text-plum-900 transition-colors hover:bg-ivory-100 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <p className="text-sm font-bold text-plum-900">
          {formatMonthHeading(viewYear, viewMonth, locale)}
        </p>

        <button
          type="button"
          onClick={goToNextMonth}
          aria-label={locale === "ta" ? "அடுத்த மாதம்" : "Next month"}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-ivory-300 text-plum-900 transition-colors hover:bg-ivory-100 cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Weekday headers */}
      <div className="mb-1 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-ink-500">
        {weekdays.map((day) => (
          <div key={day} className="py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstWeekday }).map((_, idx) => (
          <div key={`empty-${idx}`} />
        ))}

        {Array.from({ length: daysInMonth }).map((_, idx) => {
          const dayNum = idx + 1;
          const iso = toIsoDate(viewYear, viewMonth, dayNum);
          const isPast = iso < todayIso;
          const slot = hallSlotsMap.get(iso);
          const isBooked = slot?.status === "Booked";
          const isHold = slot?.status === "Hold";
          const isSelected = selectedDate === iso;
          const isChecking = checkingDate === iso;
          const disabled = isPast || isBooked || isHold || isChecking;

          let stateClass =
            "border-ivory-200 bg-ivory-50 text-ink-900 hover:border-plum-800 hover:bg-plum-50 cursor-pointer";

          if (isPast) {
            stateClass = "border-transparent bg-transparent text-ink-500/40 cursor-not-allowed";
          } else if (isBooked) {
            stateClass =
              "border-red-300 bg-red-100 text-red-800 font-semibold line-through cursor-not-allowed";
          } else if (isHold) {
            stateClass =
              "border-amber-300 bg-amber-100 text-amber-900 font-semibold cursor-not-allowed";
          } else if (isSelected) {
            stateClass = "border-plum-800 bg-plum-800 text-ivory-50 font-bold shadow-xs";
          }

          const titleText = isBooked
            ? `${activeHallTab}: Booked${slot?.eventTime ? ` (${slot.eventTime})` : ""}`
            : isHold
              ? `${activeHallTab}: Hold${slot?.eventTime ? ` (${slot.eventTime})` : ""}`
              : isPast
                ? ""
                : `${activeHallTab}: Available`;

          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              title={titleText}
              onClick={() => void handleDateClick(iso)}
              className={[
                "flex h-9 w-full items-center justify-center rounded-lg border text-xs transition-colors",
                stateClass,
              ].join(" ")}
            >
              {isChecking ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                dayNum
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-ivory-200 pt-2.5 text-[11px] text-ink-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-emerald-500 bg-emerald-100" />
          <span>{locale === "ta" ? "கிடைக்கும்" : "Available"}</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-red-400 bg-red-200" />
          <span>{locale === "ta" ? "முன்பதிவு (Booked)" : "Booked"}</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-amber-400 bg-amber-200" />
          <span>{locale === "ta" ? "ஒதுக்கீடு (Hold)" : "Hold"}</span>
        </span>
      </div>

      {apiOffline ? (
        <p className="mt-2 rounded-lg bg-ivory-100 px-2.5 py-1.5 text-[11px] text-ink-600">
          {locale === "ta"
            ? "நேரடி மண்டப நிலை தற்போது இணைப்பில் இல்லை; நீங்கள் விரும்பும் தேதியைத் தேர்வு செய்து தொடரலாம்."
            : "Live calendar server is currently offline; you can still select your preferred date."}
        </p>
      ) : null}

      {statusFeedback ? (
        <div
          role="status"
          aria-live="polite"
          className={[
            "mt-2.5 flex items-start gap-2 rounded-lg px-2.5 py-2 text-xs",
            statusFeedback.type === "blocked"
              ? "border border-red-200 bg-red-50 text-red-900"
              : statusFeedback.type === "available"
                ? "border border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border border-ivory-300 bg-ivory-100 text-ink-700",
          ].join(" ")}
        >
          {statusFeedback.type === "blocked" ? (
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-700" aria-hidden="true" />
          ) : (
            <CheckCircle2
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
          )}
          <span>{statusFeedback.text}</span>
        </div>
      ) : null}
    </div>
  );

  if (mode === "inline") {
    return calendarBody;
  }

  return (
    <div ref={wrapperRef} className="relative">
      <button
        id={id}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex min-h-11 w-full items-center justify-between gap-2 rounded-lg border border-ivory-300 bg-ivory-50 px-3.5 py-2 text-left text-sm text-ink-900 transition-colors hover:border-plum-800/40 focus:border-plum-800 cursor-pointer"
      >
        <span className={selectedDate ? "font-medium text-ink-900" : "text-ink-500/75"}>
          {selectedDate
            ? `${formatReadableDate(selectedDate)} (${activeHallTab})`
            : locale === "ta"
              ? "தேதியைத் தேர்வு செய்க"
              : "Select event date"}
        </span>
        <CalendarIcon className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
      </button>

      {isOpen ? (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 min-w-[295px] sm:w-[330px]">
          {calendarBody}
        </div>
      ) : null}
    </div>
  );
}
