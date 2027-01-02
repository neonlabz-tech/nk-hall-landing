import type { LocalizedText } from "@/types/hall";

function normalizeEnvString(value: string | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function normalizeWhatsAppDigits(value: string | undefined): string | null {
  const trimmed = normalizeEnvString(value);
  if (!trimmed) return null;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 8 ? digits : null;
}

export const siteConfig = {
  brand: {
    name: {
      ta: "NK Function Hall",
      en: "NK Function Hall",
    } satisfies LocalizedText,
    shortName: "NK",
    location: {
      ta: "யாழ்ப்பாணம்",
      en: "Jaffna",
    } satisfies LocalizedText,
    /**
     * Replace with the official approved logo file when ready (e.g. "/images/branding/nk-logo.png").
     */
    logoSrc: "/images/branding/nk-logo.png",
  },
  siteUrl: normalizeEnvString(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://nkfunctionhall.example",
  venueTimeZone: "Asia/Colombo",
  media: {
    /**
     * Place your final edited silent hall video at `public/videos/hero-hall.mp4`
     * and set `heroVideoSrc: "/videos/hero-hall.mp4"`.
     */
    heroVideoSrc: null as string | null,
    heroVideoWebmSrc: null as string | null,
    heroPosterSrc: "/images/halls/nk1/nk1-main.jpg",
    introImageSrc: "/images/enhanced/nk-enhanced-10.jpg",
  },
  contact: {
    whatsappNumber: normalizeWhatsAppDigits(process.env.NEXT_PUBLIC_NK_WHATSAPP_NUMBER),
    primaryPhone: normalizeEnvString(process.env.NEXT_PUBLIC_NK_PRIMARY_PHONE) ?? "0770366300",
    secondaryPhone: normalizeEnvString(process.env.NEXT_PUBLIC_NK_SECONDARY_PHONE) ?? "021 224 2422",
    viberNumber: "0750375754",
    email: normalizeEnvString(process.env.NEXT_PUBLIC_NK_CONTACT_EMAIL) ?? "nkfunctionhall@gmail.com",
    facebookName: "Nk function hall",
    address: {
      ta: "Palaly Road, Urelu East, Urelu, Jaffna 40000, Sri Lanka",
      en: "Palaly Road, Urelu East, Urelu, Jaffna 40000, Sri Lanka",
    } satisfies LocalizedText,
    addressVerified: true,
    mapUrl:
      normalizeEnvString(process.env.NEXT_PUBLIC_NK_MAP_URL) ??
      "https://www.google.com/maps/search/?api=1&query=Palaly+Road,+Urelu+East,+Urelu,+Jaffna+40000,+Sri+Lanka",
    mapEmbedUrl:
      normalizeEnvString(process.env.NEXT_PUBLIC_NK_MAP_EMBED_URL) ??
      "https://www.google.com/maps?q=Palaly+Road,+Urelu+East,+Urelu,+Jaffna+40000,+Sri+Lanka&output=embed",
  },
} as const;
