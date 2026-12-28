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
      return "உறுதியாகத் தெரியவில்லை (NK1 / NK2 ஆலோசனை தேவை)";
  }
}

function getTamilEventLabel(eventType: string): string {
  const found = eventCategories.find((item) => item.id === eventType);
  return found ? `${found.title.ta} (${found.title.en})` : eventType;
}

/**
 * Builds a readable Tamil-first WhatsApp enquiry message preserving Unicode,
 * Tamil text, ordinary punctuation, and clear line breaks.
 */
export function buildWhatsAppEnquiryMessage(values: EnquiryFormValues): string {
  const lines: string[] = [
    "வணக்கம் NK Function Hall (யாழ்ப்பாணம்),",
    "எமது சுப நிகழ்வு குறித்த விவரங்கள்:",
    "",
    `பெயர்: ${values.fullName.trim()}`,
    `தொடர்பு எண்: ${values.phone.trim()}`,
    `விரும்பும் மண்டபம்: ${getTamilHallLabel(values.hall)}`,
    `நிகழ்வு வகை: ${getTamilEventLabel(values.eventType)}`,
    `விரும்பும் நிகழ்வுத் தேதி: ${formatReadableDate(values.eventDate.trim())}`,
  ];

  const guestCount = values.guestCount.trim();
  if (guestCount) {
    lines.push(`தோராயமான விருந்தினர் எண்ணிக்கை: ${guestCount}`);
  }

  const message = values.message.trim();
  if (message) {
    lines.push(`கூடுதல் செய்தி: ${message}`);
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
