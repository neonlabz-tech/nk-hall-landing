"use client";

import * as React from "react";
import { AlertCircle, CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useEnquiryContext } from "@/components/enquiry/enquiry-provider";
import { WhatsAppHandoff } from "@/components/enquiry/whatsapp-handoff";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { eventCategories } from "@/content/events";
import { getVenueTodayIsoDate } from "@/lib/dates";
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
  "phone",
  "hall",
  "eventType",
  "eventDate",
  "guestCount",
  "message",
];

export function EnquiryForm({ locale, dictionary }: EnquiryFormProps) {
  const { values, setField } = useEnquiryContext();
  const [errors, setErrors] = React.useState<EnquiryValidationErrors>({});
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

  function handleWhatsAppSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!runValidation()) return;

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
      onSubmit={handleWhatsAppSubmit}
      noValidate
      className="rounded-2xl border border-ivory-300 bg-ivory-50 p-6 shadow-xs sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-fullName"
            className="mb-1.5 block text-sm font-semibold text-plum-900"
          >
            {labels.fullNameLabel}{" "}
            <span className="text-red-700" aria-hidden="true">
              *
            </span>
          </label>
          <Input
            id="enquiry-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            value={values.fullName}
            onChange={(e) => {
              setField("fullName", e.target.value);
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            placeholder={labels.fullNamePlaceholder}
            hasError={Boolean(errors.fullName)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "error-fullName" : undefined}
          />
          {errors.fullName ? (
            <p id="error-fullName" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="mb-1.5 block text-sm font-semibold text-plum-900"
          >
            {labels.phoneLabel}{" "}
            <span className="text-red-700" aria-hidden="true">
              *
            </span>
          </label>
          <Input
            id="enquiry-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            maxLength={24}
            value={values.phone}
            onChange={(e) => {
              setField("phone", e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder={labels.phonePlaceholder}
            hasError={Boolean(errors.phone)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : undefined}
          />
          {errors.phone ? (
            <p id="error-phone" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="enquiry-hall"
            className="mb-1.5 block text-sm font-semibold text-plum-900"
          >
            {labels.hallLabel}{" "}
            <span className="text-red-700" aria-hidden="true">
              *
            </span>
          </label>
          <Select
            id="enquiry-hall"
            name="hall"
            required
            value={values.hall}
            onChange={(e) => {
              setField("hall", e.target.value as PreferredHallOption);
              if (errors.hall) setErrors((prev) => ({ ...prev, hall: undefined }));
            }}
            hasError={Boolean(errors.hall)}
            aria-invalid={Boolean(errors.hall)}
            aria-describedby={errors.hall ? "error-hall" : undefined}
          >
            <option value="NK1">{dictionary.hallOptions.NK1}</option>
            <option value="NK2">{dictionary.hallOptions.NK2}</option>
            <option value="NOT_SURE">{dictionary.hallOptions.NOT_SURE}</option>
          </Select>
          {errors.hall ? (
            <p id="error-hall" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.hall}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="enquiry-eventType"
            className="mb-1.5 block text-sm font-semibold text-plum-900"
          >
            {labels.eventTypeLabel}{" "}
            <span className="text-red-700" aria-hidden="true">
              *
            </span>
          </label>
          <Select
            id="enquiry-eventType"
            name="eventType"
            required
            value={values.eventType}
            onChange={(e) => {
              setField("eventType", e.target.value as EventCategoryId | "");
              if (errors.eventType) setErrors((prev) => ({ ...prev, eventType: undefined }));
            }}
            hasError={Boolean(errors.eventType)}
            aria-invalid={Boolean(errors.eventType)}
            aria-describedby={errors.eventType ? "error-eventType" : undefined}
          >
            <option value="">{labels.eventTypePlaceholder}</option>
            {eventCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {pickLocalized(category.title, locale)}
              </option>
            ))}
          </Select>
          {errors.eventType ? (
            <p
              id="error-eventType"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.eventType}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="enquiry-eventDate"
            className="mb-1.5 block text-sm font-semibold text-plum-900"
          >
            {labels.eventDateLabel}{" "}
            <span className="text-red-700" aria-hidden="true">
              *
            </span>
          </label>
          <Input
            id="enquiry-eventDate"
            name="eventDate"
            type="date"
            min={minDate}
            required
            value={values.eventDate}
            onChange={(e) => {
              setField("eventDate", e.target.value);
              if (errors.eventDate) setErrors((prev) => ({ ...prev, eventDate: undefined }));
            }}
            hasError={Boolean(errors.eventDate)}
            aria-invalid={Boolean(errors.eventDate)}
            aria-describedby={errors.eventDate ? "error-eventDate" : undefined}
          />
          {errors.eventDate ? (
            <p
              id="error-eventDate"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.eventDate}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="enquiry-guestCount"
            className="mb-1.5 block text-sm font-semibold text-plum-900"
          >
            {labels.guestCountLabel}{" "}
            <span className="text-xs font-normal text-ink-500">
              ({dictionary.common.optional})
            </span>
          </label>
          <Input
            id="enquiry-guestCount"
            name="guestCount"
            type="text"
            inputMode="numeric"
            value={values.guestCount}
            onChange={(e) => {
              setField("guestCount", e.target.value);
              if (errors.guestCount) setErrors((prev) => ({ ...prev, guestCount: undefined }));
            }}
            placeholder={labels.guestCountPlaceholder}
            hasError={Boolean(errors.guestCount)}
            aria-invalid={Boolean(errors.guestCount)}
            aria-describedby={errors.guestCount ? "error-guestCount" : undefined}
          />
          {errors.guestCount ? (
            <p
              id="error-guestCount"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.guestCount}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="enquiry-message"
          className="mb-1.5 block text-sm font-semibold text-plum-900"
        >
          {labels.messageLabel}{" "}
          <span className="text-xs font-normal text-ink-500">({dictionary.common.optional})</span>
        </label>
        <Textarea
          id="enquiry-message"
          name="message"
          rows={4}
          maxLength={1000}
          value={values.message}
          onChange={(e) => {
            setField("message", e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder={labels.messagePlaceholder}
          hasError={Boolean(errors.message)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "error-message" : undefined}
        />
        {errors.message ? (
          <p id="error-message" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="mt-5 flex items-start gap-2.5 rounded-lg bg-ivory-200/65 p-3.5 text-xs leading-relaxed text-ink-700 sm:text-sm">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-plum-800" aria-hidden="true" />
        <p>{labels.privacyNote}</p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button type="submit" variant="primary" size="lg" className="flex-1">
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span>{labels.submitWhatsApp}</span>
        </Button>

        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleEmailSubmit}
          disabled={emailState.status === "sending"}
          className="flex-1"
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
