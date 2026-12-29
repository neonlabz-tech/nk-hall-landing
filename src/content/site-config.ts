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
    logoSrc: "/images/branding/nk-logo-sample.svg?v=2",
  },
  siteUrl: normalizeEnvString(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://nkfunctionhall.example",
  venueTimeZone: "Asia/Colombo",
  media: {
    /**
     * Place your final edited silent hall video at `public/videos/hero-hall.mp4`
     * and set `heroVideoSrc: "/videos/hero-hall.mp4"`.
     */
    heroVideoSrc: "/videos/hero-hall.mp4?v=2" as string | null,
    heroVideoWebmSrc: null as string | null,
    heroPosterSrc: "/images/branding/hero-poster.jpg",
    introImageSrc: "/images/branding/venue-intro.jpg",
  },
  contact: {
    whatsappNumber: normalizeWhatsAppDigits(process.env.NEXT_PUBLIC_NK_WHATSAPP_NUMBER),
    primaryPhone: normalizeEnvString(process.env.NEXT_PUBLIC_NK_PRIMARY_PHONE),
    secondaryPhone: normalizeEnvString(process.env.NEXT_PUBLIC_NK_SECONDARY_PHONE),
    email: normalizeEnvString(process.env.NEXT_PUBLIC_NK_CONTACT_EMAIL),
    address: {
      ta: "NK Function Hall, யாழ்ப்பாணம்",
      en: "NK Function Hall, Jaffna",
    } satisfies LocalizedText,
    addressVerified: false,
    mapUrl: normalizeEnvString(process.env.NEXT_PUBLIC_NK_MAP_URL),
    mapEmbedUrl: normalizeEnvString(process.env.NEXT_PUBLIC_NK_MAP_EMBED_URL),
  },
} as const;
