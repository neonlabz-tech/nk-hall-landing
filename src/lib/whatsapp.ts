import { eventCategories } from "@/content/events";
import { siteConfig } from "@/content/site-config";
import { formatReadableDate } from "@/lib/dates";
import type { EnquiryFormValues } from "@/types/enquiry";
import type { PreferredHallOption } from "@/types/hall";

function getTamilHallLabel(hall: PreferredHallOption): string {
  switch (hall) {
    case "NK1":
      return "NK1 மண்டபம்";
    case "NK2":
      return "NK2 மண்டபம்";
    case "NOT_SURE":
    default:
      return "பின்னர் முடிவு செய்யலாம் (NK1 / NK2)";
  }
}

function getTamilEventLabel(eventType: string): string {
  const found = eventCategories.find((item) => item.id === eventType);
  return found ? `${found.title.ta} (${found.title.en})` : eventType;
}

/**
 * Builds a readable Tamil-first WhatsApp pre-booking message preserving Unicode,
 * Tamil text, ordinary punctuation, and clear line breaks.
 * Includes only the fields the customer filled in.
 */
export function buildWhatsAppEnquiryMessage(values: EnquiryFormValues): string {
  const lines: string[] = [
    "வணக்கம் NK Function Hall (யாழ்ப்பாணம்),",
    "முற்பதிவு செய்ய வருபவர்களின் விபரம்:",
    "",
  ];

  if (values.fullName.trim()) {
    lines.push(`பெயர்: ${values.fullName.trim()}`);
  }
  if (values.address.trim()) {
    lines.push(`முகவரி: ${values.address.trim()}`);
  }
  if (values.phone.trim()) {
    lines.push(`தொலைபேசி 1: ${values.phone.trim()}`);
  }
  if (values.phone2.trim()) {
    lines.push(`தொலைபேசி 2: ${values.phone2.trim()}`);
  }

  lines.push(`மண்டபம்: ${getTamilHallLabel(values.hall)}`);

  if (values.eventType) {
    lines.push(`நிகழ்வு வகை: ${getTamilEventLabel(values.eventType)}`);
  }
  if (values.eventDate.trim()) {
    lines.push(`நடைபெறும் திகதி: ${formatReadableDate(values.eventDate.trim())}`);
  }
  if (values.guestCount.trim()) {
    lines.push(`விருந்தினர் எண்ணிக்கை: ${values.guestCount.trim()}`);
  }
  if (values.contactedDate.trim() || values.contactedTime.trim()) {
    const parts = [
      values.contactedDate.trim() ? formatReadableDate(values.contactedDate.trim()) : "",
      values.contactedTime.trim(),
    ].filter(Boolean);
    lines.push(`தொடர்பு கொண்ட திகதி / நேரம்: ${parts.join(" - ")}`);
  }
  if (values.decisionDate.trim() || values.decisionTime.trim()) {
    const parts = [
      values.decisionDate.trim() ? formatReadableDate(values.decisionDate.trim()) : "",
      values.decisionTime.trim(),
    ].filter(Boolean);
    lines.push(`முடிவு சொல்லப்படும் திகதி / நேரம்: ${parts.join(" - ")}`);
  }
  if (values.message.trim()) {
    lines.push(`கூடுதல் விவரங்கள்: ${values.message.trim()}`);
  }

  lines.push("");
  lines.push("தயவுசெய்து தேதி கிடைக்கும் நிலை மற்றும் மேலதிக விவரங்களைத் தெரிவிக்கவும்.");

  return lines.join("\n");
}

/**
 * Returns the verified WhatsApp wa.me URL or null if the verified number is not yet configured.
 */
export function buildWhatsAppUrl(
  message: string,
  whatsappNumber: string | null = siteConfig.contact.whatsappNumber,
): string | null {
  if (!whatsappNumber) {
    return null;
  }
  const cleanDigits = whatsappNumber.replace(/\D/g, "");
  if (cleanDigits.length < 8) {
    return null;
  }
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}
