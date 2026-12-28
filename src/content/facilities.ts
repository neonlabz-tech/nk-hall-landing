import type { FacilityItem, TamilGuidelinePanel } from "@/types/event";

/**
 * Only non-invented, factual venue service highlights are shown here.
 * Confirm specific seating, stage, dining, parking, and accessibility specs before publishing exact figures.
 */
export const facilities: FacilityItem[] = [
  {
    id: "two-distinct-halls",
    icon: "sparkles",
    title: {
      ta: "NK1 மற்றும் NK2 இரு தனித்தனி மண்டபங்கள்",
      en: "Two Distinct Halls: NK1 & NK2",
    },
    description: {
      ta: "உங்கள் நிகழ்வின் தன்மைக்கும் விருந்தினர் எண்ணிக்கைக்கும் ஏற்ப பொருத்தமான மண்டபத்தைத் தேர்வு செய்து ஆலோசிக்கலாம்.",
      en: "Explore two separate hall options in Jaffna and discuss which space best fits your celebration.",
    },
  },
  {
    id: "event-coordination",
    icon: "users",
    title: {
      ta: "நேரடி குழு ஆலோசனை",
      en: "Direct Team Consultation",
    },
    description: {
      ta: "நிகழ்வு ஏற்பாடுகள், நேர அட்டவணை மற்றும் மண்டப வசதிகள் குறித்து NK நிர்வாகத்துடன் நேரடியாகப் பேசி உறுதிப்படுத்தலாம்.",
      en: "Discuss event timings, arrangements, and venue details directly with NK Function Hall staff.",
    },
  },
  {
    id: "dining-catering-discussion",
    icon: "utensils",
    title: {
      ta: "உணவு மற்றும் விருந்துபசார ஏற்பாடுகள்",
      en: "Dining & Menu Discussions",
    },
    description: {
      ta: "உங்கள் நிகழ்விற்குத் தேவையான உணவு மற்றும் விருந்து ஏற்பாடுகள் குறித்து எமது குழுவினருடன் நேரடியாகப் பேசி அறிந்துகொள்ளலாம்.",
      en: "Enquire directly with the team for approved event-specific menu options and dining arrangements.",
    },
  },
  {
    id: "overseas-enquiry",
    icon: "phone",
    title: {
      ta: "வெளிநாட்டிலிருந்தும் எளிய தொடர்பு",
      en: "Overseas Family Enquiries Welcome",
    },
    description: {
      ta: "வெளிநாடுகளில் வசிக்கும் குடும்பத்தினரும் சர்வதேச தொலைபேசி எண்ணுடன் WhatsApp அல்லது மின்னஞ்சல் வழியாக எளிதாகத் தொடர்பு கொள்ளலாம்.",
      en: "Families living abroad can enquire easily using international phone numbers via WhatsApp or email.",
    },
  },
  {
    id: "peaceful-location",
    icon: "car",
    title: {
      ta: "அமைதியான, இனிமையான சூழல்",
      en: "Peaceful, Welcoming Setting",
    },
    description: {
      ta: "யாழ்ப்பாணத்தில் குடும்பத்தினரும் விருந்தினர்களும் மகிழ்ச்சியுடன் கலந்துகொள்ள ஏற்ற அமைதியான சூழல்.",
      en: "A calm, welcoming location in Jaffna where families and guests can gather comfortably.",
    },
  },
  {
    id: "transparent-confirmation",
    icon: "shield",
    title: {
      ta: "தெளிவான நேரடி உறுதிப்படுத்தல்",
      en: "Clear Direct Confirmation",
    },
    description: {
      ta: "தேதி கிடைக்கும் நிலை மற்றும் முன்பதிவு விதிமுறைகள் அனைத்தும் NK நிர்வாகத்தால் நேரடியாக உறுதிப்படுத்தப்படும்.",
      en: "Date availability and booking terms are confirmed directly with NK Function Hall, never automated or guessed.",
    },
  },
];

/**
 * Per localization rules: event-specific instructions and hall rules are preserved in Tamil
 * even when viewed on the English route (marked with lang="ta").
 */
export const tamilGuidelinePanels: TamilGuidelinePanel[] = [
  {
    id: "enquiry-guidelines",
    titleTa: "நிகழ்வுத் தகவல் மற்றும் முன்பதிவு வழிகாட்டுதல்கள்",
    titleEn: "Enquiry & Booking Guidelines (Tamil)",
    itemsTa: [
      "இணையதளத்தில் பகிரப்படும் நிகழ்வு விவரங்கள் ஒரு முன்பதிவு உறுதிப்படுத்தல் அல்ல.",
      "நீங்கள் விரும்பும் மண்டபம் (NK1 அல்லது NK2) மற்றும் நிகழ்வுத் தேதியைத் தெரிவித்து செய்தி அனுப்பவும்.",
      "NK Function Hall நிர்வாகம் உங்கள் செய்தியைப் பரிசீலித்து, தேதி கிடைக்கும் நிலை மற்றும் மேலதிக விவரங்களுடன் உங்களைத் தொடர்பு கொள்ளும்.",
    ],
  },
  {
    id: "event-menu-rules",
    titleTa: "நிகழ்வு சார்ந்த சேவைகள் மற்றும் மண்டப விதிகள்",
    titleEn: "Event Services & Hall Rules (Tamil)",
    itemsTa: [
      "ஒவ்வொரு நிகழ்விற்குமான அனுமதிக்கப்பட்ட உணவுப் பட்டியல் (மெனு), அலங்காரம் மற்றும் சேவை விவரங்கள் நிர்வாகத்தால் நேரடியாக வழங்கப்படும்.",
      "மண்டபப் பயன்பாட்டு நேரம், ஒலி அமைப்பு மற்றும் பிற விதிமுறைகள் உறுதிப்படுத்தப்பட்ட ஆவணங்களின் அடிப்படையில் பகிரப்படும்.",
      "உங்கள் நிகழ்விற்குத் தேவையான சிறப்பு ஏற்பாடுகள் இருந்தால், படிவத்தின் கூடுதல் விவரங்கள் பகுதியில் குறிப்பிடவும்.",
    ],
  },
];
