"use client";

import * as React from "react";
import { AlertCircle, CheckCircle2, Info, Loader2, Mail, ShieldCheck } from "lucide-react";
import { HallAvailabilityPicker } from "@/components/availability/hall-availability-picker";
import { useEnquiryContext } from "@/components/enquiry/enquiry-provider";
import { WhatsAppHandoff } from "@/components/enquiry/whatsapp-handoff";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { eventCategories } from "@/content/events";
import { checkHallDateAvailability } from "@/lib/dashboard-api";
import { formatReadableDate, getVenueTodayIsoDate } from "@/lib/dates";
import type { Dictionary } from "@/lib/i18n";
import { pickLocalized } from "@/lib/i18n";
import { validateEnquiryForm } from "@/lib/validation";
import { buildWhatsAppEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import type { EnquiryFieldName, EnquiryValidationErrors } from "@/types/enquiry";
import type { EventCategoryId } from "@/types/event";
import type { Locale, PreferredHallOption } from "@/types/hall";

export interface EnquiryFormProps {
  locale: Locale;
  dictionary: Dictionary;
}

interface EmailResultState {
  status: "idle" | "sending" | "sent" | "unconfigured" | "error";
  detail?: string;
}

const FIELD_ORDER: EnquiryFieldName[] = [
  "fullName",
  "address",
  "phone",
  "phone2",
  "hall",
  "eventType",
  "eventDate",
  "guestCount",
  "contactedDate",
  "contactedTime",
  "decisionDate",
  "decisionTime",
  "message",
];

export function EnquiryForm({ locale, dictionary }: EnquiryFormProps) {
  const { values, setField } = useEnquiryContext();
  const [errors, setErrors] = React.useState<EnquiryValidationErrors>({});
  const [availabilityBlockError, setAvailabilityBlockError] = React.useState<string | null>(null);
  const [isCheckingLive, setIsCheckingLive] = React.useState(false);
  const [handoffState, setHandoffState] = React.useState<{
    message: string;
    whatsappUrl: string | null;
  } | null>(null);
  const [emailState, setEmailState] = React.useState<EmailResultState>({ status: "idle" });

  const labels = dictionary.enquiryForm;
  const minDate = React.useMemo(() => getVenueTodayIsoDate(), []);

  function focusFirstInvalid(validationErrors: EnquiryValidationErrors) {
    const firstKey = FIELD_ORDER.find((field) => Boolean(validationErrors[field]));
    if (!firstKey) return;
    const el = document.getElementById(`enquiry-${firstKey}`);
    el?.focus();
  }

  function runValidation(): boolean {
    const validationErrors = validateEnquiryForm(values, labels.errors);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      focusFirstInvalid(validationErrors);
      return false;
    }
    return true;
  }

  /**
   * Verifies live availability against the Dashboard REST API before handoff
   * when both a specific hall (NK1/NK2) and eventDate are selected.
   */
  async function verifyLiveAvailabilityIfSelected(): Promise<boolean> {
    setAvailabilityBlockError(null);
    if ((values.hall !== "NK1" && values.hall !== "NK2") || !values.eventDate.trim()) {
      return true;
    }

    setIsCheckingLive(true);
    const check = await checkHallDateAvailability(values.hall, values.eventDate.trim());
    setIsCheckingLive(false);

    if (check.error || !check.data) {
      // Allow WhatsApp enquiry to proceed if live API is temporarily unreachable
      return true;
    }

    if (!check.data.available) {
      const statusText =
        check.data.status === "Hold"
          ? locale === "ta"
            ? "தற்காலிக ஒதுக்கீட்டில் (Hold)"
            : "currently on Hold"
          : locale === "ta"
            ? "ஏற்கனவே முன்பதிவு செய்யப்பட்டுள்ளது (Booked)"
            : "already Booked";

      setAvailabilityBlockError(
        locale === "ta"
          ? `${values.hall} மண்டபம் ${formatReadableDate(values.eventDate)} அன்று ${statusText}. தயவுசெய்து வேறு தேதி அல்லது மண்டபத்தைத் தேர்வு செய்யவும்.`
          : `${values.hall} Hall is ${statusText} on ${formatReadableDate(values.eventDate)}. Please select another date or hall.`,
      );
      return false;
    }

    return true;
  }

  async function handleWhatsAppSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!runValidation()) return;

    const isAvailable = await verifyLiveAvailabilityIfSelected();
    if (!isAvailable) return;

    const preparedMessage = buildWhatsAppEnquiryMessage(values);
    const url = buildWhatsAppUrl(preparedMessage);

    setHandoffState({
      message: preparedMessage,
      whatsappUrl: url,
    });

    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  async function handleEmailSubmit() {
    if (!runValidation()) return;

    const isAvailable = await verifyLiveAvailabilityIfSelected();
    if (!isAvailable) return;

    setEmailState({ status: "sending" });
    try {
      const response = await fetch("/api/enquiry-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          enquiry: values,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
      };

      if (response.ok && payload.ok) {
        setEmailState({ status: "sent" });
        return;
      }

      if (payload.code === "EMAIL_NOT_CONFIGURED") {
        setEmailState({
          status: "unconfigured",
          detail: payload.message,
        });
        return;
      }

      setEmailState({
        status: "error",
        detail: payload.message,
      });
    } catch {
      setEmailState({
        status: "error",
      });
    }
  }

  return (
    <form
      onSubmit={(e) => void handleWhatsAppSubmit(e)}
      noValidate
      className="rounded-2xl border border-ivory-300 bg-ivory-50 p-6 shadow-xs sm:p-8"
    >
      <div className="mb-5 border-b border-ivory-300 pb-3">
        <h3 className="font-display text-lg font-bold text-plum-900 sm:text-xl">
          {locale === "ta"
            ? "முற்பதிவு செய்ய வருபவர்களின் விபரம்"
            : "Pre-Booking Enquiry Details"}
        </h3>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left column: Printed slip fields (all optional, no asterisks or 'Optional' labels) */}
        <div className="space-y-4 lg:col-span-7">
          <div>
            <label
              htmlFor="enquiry-fullName"
              className="mb-1.5 block text-sm font-semibold text-plum-900"
            >
              {locale === "ta" ? "பெயர்" : "Name"}
            </label>
            <Input
              id="enquiry-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              maxLength={100}
              value={values.fullName}
              onChange={(e) => {
                setField("fullName", e.target.value);
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
              }}
              placeholder={labels.fullNamePlaceholder}
              hasError={Boolean(errors.fullName)}
            />
            {errors.fullName ? (
              <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="enquiry-address"
              className="mb-1.5 block text-sm font-semibold text-plum-900"
            >
              {locale === "ta" ? "முகவரி" : "Address"}
            </label>
            <Input
              id="enquiry-address"
              name="address"
              type="text"
              autoComplete="street-address"
              maxLength={250}
              value={values.address}
              onChange={(e) => {
                setField("address", e.target.value);
                if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
              }}
              placeholder={locale === "ta" ? "உங்கள் முகவரி" : "Your address"}
              hasError={Boolean(errors.address)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="enquiry-phone"
                className="mb-1.5 block text-sm font-semibold text-plum-900"
              >
                {locale === "ta" ? "தொலைபேசி 1" : "Telephone 1"}
              </label>
              <Input
                id="enquiry-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={24}
                value={values.phone}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/[^+\d\s-]/g, "");
                  setField("phone", cleaned);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder={labels.phonePlaceholder}
                hasError={Boolean(errors.phone)}
              />
              {errors.phone ? (
                <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                  {errors.phone}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="enquiry-phone2"
                className="mb-1.5 block text-sm font-semibold text-plum-900"
              >
                {locale === "ta" ? "தொலைபேசி 2" : "Telephone 2"}
              </label>
              <Input
                id="enquiry-phone2"
                name="phone2"
                type="tel"
                inputMode="tel"
                maxLength={24}
                value={values.phone2}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/[^+\d\s-]/g, "");
                  setField("phone2", cleaned);
                  if (errors.phone2) setErrors((prev) => ({ ...prev, phone2: undefined }));
                }}
                placeholder={locale === "ta" ? "மாற்றுத் தொலைபேசி எண்" : "Alternate phone number"}
                hasError={Boolean(errors.phone2)}
              />
              {errors.phone2 ? (
                <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                  {errors.phone2}
                </p>
              ) : null}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="enquiry-hall"
                className="mb-1.5 block text-sm font-semibold text-plum-900"
              >
                {locale === "ta" ? "மண்டபம் (NK1, NK2)" : "Hall (NK1, NK2)"}
              </label>
              <Select
                id="enquiry-hall"
                name="hall"
                value={values.hall}
                onChange={(e) => {
                  setField("hall", e.target.value as PreferredHallOption);
                  setAvailabilityBlockError(null);
                }}
              >
                <option value="NK1">{dictionary.hallOptions.NK1}</option>
                <option value="NK2">{dictionary.hallOptions.NK2}</option>
                <option value="NOT_SURE">{dictionary.hallOptions.NOT_SURE}</option>
              </Select>
            </div>

            <div>
              <label
                htmlFor="enquiry-eventType"
                className="mb-1.5 block text-sm font-semibold text-plum-900"
              >
                {labels.eventTypeLabel}
              </label>
              <Select
                id="enquiry-eventType"
                name="eventType"
                value={values.eventType}
                onChange={(e) => setField("eventType", e.target.value as EventCategoryId | "")}
              >
                <option value="">{labels.eventTypePlaceholder}</option>
                {eventCategories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {pickLocalized(category.title, locale)}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="enquiry-eventDate"
                className="mb-1.5 block text-sm font-semibold text-plum-900"
              >
                {locale === "ta" ? "நடைபெறும் திகதி" : "Event Date"}
              </label>
              <Input
                id="enquiry-eventDate"
                name="eventDate"
                type="date"
                min={minDate}
                value={values.eventDate}
                onChange={(e) => {
                  setField("eventDate", e.target.value);
                  setAvailabilityBlockError(null);
                  if (errors.eventDate) setErrors((prev) => ({ ...prev, eventDate: undefined }));
                }}
                hasError={Boolean(errors.eventDate)}
              />
              {errors.eventDate ? (
                <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                  {errors.eventDate}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="enquiry-guestCount"
                className="mb-1.5 block text-sm font-semibold text-plum-900"
              >
                {labels.guestCountLabel}
              </label>
              <Input
                id="enquiry-guestCount"
                name="guestCount"
                type="text"
                inputMode="numeric"
                maxLength={5}
                value={values.guestCount}
                onChange={(e) => {
                  const digitsOnly = e.target.value.replace(/\D/g, "");
                  setField("guestCount", digitsOnly);
                  if (errors.guestCount) setErrors((prev) => ({ ...prev, guestCount: undefined }));
                }}
                placeholder={labels.guestCountPlaceholder}
                hasError={Boolean(errors.guestCount)}
              />
              {errors.guestCount ? (
                <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                  {errors.guestCount}
                </p>
              ) : null}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="enquiry-contactedDate"
                className="mb-1.5 block text-sm font-semibold text-plum-900"
              >
                {locale === "ta" ? "தொடர்பு கொண்ட திகதி" : "Contacted Date"}
              </label>
              <Input
                id="enquiry-contactedDate"
                name="contactedDate"
                type="date"
                value={values.contactedDate}
                onChange={(e) => setField("contactedDate", e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-contactedTime"
                className="mb-1.5 block text-sm font-semibold text-plum-900"
              >
                {locale === "ta" ? "நேரம்" : "Time"}
              </label>
              <Input
                id="enquiry-contactedTime"
                name="contactedTime"
                type="time"
                value={values.contactedTime}
                onChange={(e) => setField("contactedTime", e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="enquiry-decisionDate"
                className="mb-1.5 block text-sm font-semibold text-plum-900"
              >
                {locale === "ta" ? "முடிவு சொல்லப்படும் திகதி" : "Decision Date"}
              </label>
              <Input
                id="enquiry-decisionDate"
                name="decisionDate"
                type="date"
                min={minDate}
                value={values.decisionDate}
                onChange={(e) => setField("decisionDate", e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-decisionTime"
                className="mb-1.5 block text-sm font-semibold text-plum-900"
              >
                {locale === "ta" ? "நேரம்" : "Time"}
              </label>
              <Input
                id="enquiry-decisionTime"
                name="decisionTime"
                type="time"
                value={values.decisionTime}
                onChange={(e) => setField("decisionTime", e.target.value)}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="enquiry-message"
              className="mb-1.5 block text-sm font-semibold text-plum-900"
            >
              {labels.messageLabel}
            </label>
            <Textarea
              id="enquiry-message"
              name="message"
              rows={3}
              maxLength={1000}
              value={values.message}
              onChange={(e) => {
                setField("message", e.target.value);
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
              }}
              placeholder={labels.messagePlaceholder}
              hasError={Boolean(errors.message)}
            />
            {errors.message ? (
              <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.message}
              </p>
            ) : null}
          </div>
        </div>

        {/* Right column: Live NK1 & NK2 Availability Calendar */}
        <div className="space-y-4 lg:col-span-5">
          <div>
            <p className="mb-1.5 text-sm font-semibold text-plum-900">
              {locale === "ta"
                ? "நேரடி மண்டப தேதி நிலை (NK1 & NK2)"
                : "Live Hall Availability (NK1 & NK2)"}
            </p>
            <HallAvailabilityPicker
              locale={locale}
              hall={values.hall}
              selectedDate={values.eventDate}
              onSelectDate={(iso) => {
                setField("eventDate", iso);
                setAvailabilityBlockError(null);
              }}
              onSelectHall={(selectedHall) => {
                setField("hall", selectedHall);
                setAvailabilityBlockError(null);
              }}
              mode="inline"
            />
          </div>

          {/* Official 2-day decision notice from NK Function Hall printed slip */}
          <div className="flex items-start gap-2.5 rounded-xl border border-gold-500/40 bg-gold-100/60 p-3.5 text-xs leading-relaxed text-plum-950 sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
            <p>
              {locale === "ta"
                ? "நீங்கள் குறிப்பிட்ட திகதியில் உங்கள் முடிவுகள் அறிவிக்கப்படவில்லை எனில் 2 நாட்களில் வேறுநபருக்கு வழங்கப்படும் என்பதனை அறியத்தருகின்றோம்."
                : "Please note that if your decision is not confirmed on the specified date, the hall may be released to another party after 2 days."}
            </p>
          </div>

          <div className="flex items-start gap-2.5 rounded-lg bg-ivory-200/65 p-3.5 text-xs leading-relaxed text-ink-700">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-plum-800" aria-hidden="true" />
            <p>{labels.privacyNote}</p>
          </div>
        </div>
      </div>

      {availabilityBlockError ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
          <p>{availabilityBlockError}</p>
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-start">
        <Button
          type="submit"
          variant="whatsapp"
          size="md"
          disabled={isCheckingLive}
          className="w-full sm:w-auto"
        >
          {isCheckingLive ? (
            <Loader2 className="h-5 w-5 shrink-0 animate-spin" aria-hidden="true" />
          ) : (
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
          )}
          <span>{labels.submitWhatsApp}</span>
        </Button>

        <Button
          type="button"
          variant="outline"
          size="md"
          onClick={() => void handleEmailSubmit()}
          disabled={emailState.status === "sending" || isCheckingLive}
          className="w-full sm:w-auto"
        >
          <Mail className="h-5 w-5" aria-hidden="true" />
          <span>
            {emailState.status === "sending" ? labels.sendingEmail : labels.submitEmail}
          </span>
        </Button>
      </div>

      {handoffState ? (
        <WhatsAppHandoff
          message={handoffState.message}
          whatsappUrl={handoffState.whatsappUrl}
          labels={labels}
        />
      ) : null}

      {emailState.status === "sent" ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-700/30 bg-emerald-50 p-4 text-sm text-emerald-950"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <div>
            <p className="font-semibold">{labels.emailSentTitle}</p>
            <p className="mt-1 text-emerald-900">{labels.emailSentBody}</p>
          </div>
        </div>
      ) : null}

      {emailState.status === "unconfigured" || emailState.status === "error" ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border border-amber-700/35 bg-amber-50 p-4 text-sm text-amber-950"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
          <div>
            <p className="font-semibold">
              {emailState.status === "unconfigured"
                ? labels.emailUnavailableTitle
                : labels.emailErrorTitle}
            </p>
            {emailState.detail ? <p className="mt-1 text-amber-900">{emailState.detail}</p> : null}
          </div>
        </div>
      ) : null}
    </form>
  );
}
