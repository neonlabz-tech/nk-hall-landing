import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getDictionary, isValidLocale } from "@/lib/i18n";
import { validateEnquiryForm } from "@/lib/validation";
import { buildWhatsAppEnquiryMessage } from "@/lib/whatsapp";
import type { EnquiryFormValues } from "@/types/enquiry";

interface EnquiryEmailRequestBody {
  locale?: string;
  enquiry?: Partial<EnquiryFormValues>;
}

/**
 * Server-only Route Handler for sending public event enquiries via Resend.
 * Note: Does NOT persist enquiries to any database or confirm a booking.
 */
export async function POST(request: Request) {
  let body: EnquiryEmailRequestBody;
  try {
    body = (await request.json()) as EnquiryEmailRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", message: "Invalid request payload." },
      { status: 400 },
    );
  }

  const locale = body.locale && isValidLocale(body.locale) ? body.locale : "ta";
  const dictionary = getDictionary(locale);

  const values: EnquiryFormValues = {
    fullName: typeof body.enquiry?.fullName === "string" ? body.enquiry.fullName : "",
    address: typeof body.enquiry?.address === "string" ? body.enquiry.address : "",
    phone: typeof body.enquiry?.phone === "string" ? body.enquiry.phone : "",
    phone2: typeof body.enquiry?.phone2 === "string" ? body.enquiry.phone2 : "",
    hall:
      body.enquiry?.hall === "NK1" ||
      body.enquiry?.hall === "NK2" ||
      body.enquiry?.hall === "NOT_SURE"
        ? body.enquiry.hall
        : "NOT_SURE",
    eventType: typeof body.enquiry?.eventType === "string" ? body.enquiry.eventType : "",
    eventDate: typeof body.enquiry?.eventDate === "string" ? body.enquiry.eventDate : "",
    guestCount: typeof body.enquiry?.guestCount === "string" ? body.enquiry.guestCount : "",
    contactedDate: typeof body.enquiry?.contactedDate === "string" ? body.enquiry.contactedDate : "",
    contactedTime: typeof body.enquiry?.contactedTime === "string" ? body.enquiry.contactedTime : "",
    decisionDate: typeof body.enquiry?.decisionDate === "string" ? body.enquiry.decisionDate : "",
    decisionTime: typeof body.enquiry?.decisionTime === "string" ? body.enquiry.decisionTime : "",
    message: typeof body.enquiry?.message === "string" ? body.enquiry.message : "",
  };

  const validationErrors = validateEnquiryForm(values, dictionary.enquiryForm.errors);
  if (Object.keys(validationErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: Object.values(validationErrors)[0],
        errors: validationErrors,
      },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.NK_ENQUIRY_TO_EMAIL?.trim();
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || "NK Function Hall <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message:
          locale === "ta"
            ? "Resend மின்னஞ்சல் விசை (RESEND_API_KEY) அல்லது பெறுநர் மின்னஞ்சல் (NK_ENQUIRY_TO_EMAIL) இன்னும் அமைக்கப்படவில்லை. WhatsApp வழியாகத் தொடரவும்."
            : "Resend email delivery is not configured yet (RESEND_API_KEY / NK_ENQUIRY_TO_EMAIL). Please continue via WhatsApp.",
      },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(apiKey);
    const formattedText = buildWhatsAppEnquiryMessage(values);

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: `NK Function Hall Enquiry — ${values.hall} (${values.eventDate})`,
      text: formattedText,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          code: "EMAIL_SEND_FAILED",
          message:
            locale === "ta"
              ? "மின்னஞ்சல் அனுப்புவதில் சிக்கல் ஏற்பட்டது. தயவுசெய்து WhatsApp வழியாக முயற்சிக்கவும்."
              : "Could not dispatch the email enquiry right now. Please try WhatsApp instead.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_SEND_FAILED",
        message:
          locale === "ta"
            ? "மின்னஞ்சல் சேவையைத் தொடர்பு கொள்ள முடியவில்லை. தயவுசெய்து WhatsApp வழியாக முயற்சிக்கவும்."
            : "Unable to reach the email service right now. Please try WhatsApp instead.",
      },
      { status: 502 },
    );
  }
}
