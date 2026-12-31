import type { HallInfo } from "@/types/hall";

/**
 * Hall definitions for NK1 and NK2.
 * Replace sample photos in public/images/halls/ with official NK1 & NK2 photography before launch.
 */
export const halls: HallInfo[] = [
  {
    id: "NK1",
    name: {
      ta: "NK1 மண்டபம்",
      en: "NK1 Hall",
    },
    tagline: {
      ta: "குடும்ப மற்றும் சுப நிகழ்வுகளுக்கான நேர்த்தியான அரங்கம்",
      en: "A refined celebration space for family and community gatherings",
    },
    description: {
      ta: "யாழ்ப்பாணத்தில் அமைந்துள்ள NK1 மண்டபம், திருமணங்கள், பூப்புனித நீராட்டு விழாக்கள் மற்றும் குடும்ப விழாக்களை இனிமையாக நடத்த வடிவமைக்கப்பட்டுள்ளது. மண்டபத்தின் விவரங்களை எமது குழுவுடன் நேரடியாக ஆலோசிக்கலாம்.",
      en: "Located in Jaffna, NK1 Hall is designed for weddings, puberty functions, and memorable family celebrations. Speak directly with our team to discuss hall arrangements and your event plan.",
    },
    coverImage: {
      src: "/images/halls/nk1/nk1-main.jpg",
      width: 1200,
      height: 800,
      alt: {
        ta: "NK1 மண்டபத்தின் முதன்மை அரங்கத் தோற்றம்",
        en: "NK1 Hall main interior view",
      },
    },
    verifiedCapacity: null,
    highlights: [
      {
        ta: "திருமணம் மற்றும் சுப நிகழ்வுகளுக்கு ஏற்ற அமைப்பு",
        en: "Suitable setting for weddings and family celebrations",
      },
      {
        ta: "NK1 மண்டபத்திற்கான தனிப் புகைப்படத் தொகுப்பு",
        en: "Dedicated photo gallery for NK1",
      },
      {
        ta: "நேரடி WhatsApp மற்றும் மின்னஞ்சல் தொடர்பு வசதி",
        en: "Direct WhatsApp and email enquiry support",
      },
    ],
    gallery: [
      {
        id: "nk1-main",
        hallId: "NK1",
        src: "/images/halls/nk1/nk1-main.jpg",
        width: 1200,
        height: 800,
        alt: {
          ta: "NK1 மண்டபத்தின் முதன்மை அரங்கத் தோற்றம்",
          en: "NK1 Hall primary hall view",
        },
        caption: {
          ta: "NK1 முதன்மை அரங்கம்",
          en: "NK1 Main Hall View",
        },
      },
      {
        id: "nk1-stage",
        hallId: "NK1",
        src: "/images/events/tamil-wedding.jpg",
        width: 1200,
        height: 800,
        alt: {
          ta: "NK1 மண்டபத்தின் மேடை அலங்காரத் தோற்றம்",
          en: "NK1 Hall ceremonial stage view",
        },
        caption: {
          ta: "NK1 மேடைப் பகுதி",
          en: "NK1 Ceremonial Stage",
        },
      },
      {
        id: "nk1-dining",
        hallId: "NK1",
        src: "/images/events/celebration-dining.jpg",
        width: 1200,
        height: 800,
        alt: {
          ta: "NK1 மண்டபத்தின் விருந்து மற்றும் உணவுப் பகுதி",
          en: "NK1 Hall dining area view",
        },
        caption: {
          ta: "NK1 உணவுப் பகுதி",
          en: "NK1 Dining Space",
        },
      },
      {
        id: "nk1-grand",
        hallId: "NK1",
        src: "/images/branding/hero-poster.jpg",
        width: 1600,
        height: 900,
        alt: {
          ta: "NK1 மண்டபத்தின் ஒளியமைப்பு மற்றும் உட்புறத் தோற்றம்",
          en: "NK1 Hall chandeliers and grand interior",
        },
        caption: {
          ta: "NK1 உட்புற ஒளியமைப்பு",
          en: "NK1 Grand Ambience",
        },
      },
    ],
  },
  {
    id: "NK2",
    name: {
      ta: "NK2 மண்டபம்",
      en: "NK2 Hall",
    },
    tagline: {
      ta: "விசேஷ கொண்டாட்டங்கள் மற்றும் வரவேற்புகளுக்கான அழகிய இடம்",
      en: "A welcoming venue space for receptions and milestone occasions",
    },
    description: {
      ta: "யாழ்ப்பாணத்தில் அமைந்துள்ள NK2 மண்டபம், வரவேற்புகள், திருமணப் பதிவுகள், பிறந்தநாள் மற்றும் சிறப்பு விழாக்களுக்கு ஏற்ற சூழலை வழங்குகிறது. உங்கள் நிகழ்விற்கேற்ற விவரங்களை எமது குழுவுடன் நேரடியாக ஆலோசிக்கலாம்.",
      en: "Located in Jaffna, NK2 Hall offers a welcoming setting for receptions, wedding registrations, birthdays, and special events. Speak directly with our team to choose the space that fits your guest list.",
    },
    coverImage: {
      src: "/images/halls/nk2/nk2-main.jpg",
      width: 1200,
      height: 800,
      alt: {
        ta: "NK2 மண்டபத்தின் முதன்மைத் தோற்றம்",
        en: "NK2 Hall main interior view",
      },
    },
    verifiedCapacity: null,
    highlights: [
      {
        ta: "வரவேற்பு மற்றும் குடும்ப நிகழ்வுகளுக்கு ஏற்ற சூழல்",
        en: "Welcoming atmosphere for receptions and gatherings",
      },
      {
        ta: "NK2 மண்டபத்திற்கான தனிப் புகைப்படத் தொகுப்பு",
        en: "Dedicated photo gallery for NK2",
      },
      {
        ta: "தேதி மற்றும் ஏற்பாடுகள் குறித்து நேரடி ஆலோசனை",
        en: "Direct consultation on preferred dates and arrangements",
      },
    ],
    gallery: [
      {
        id: "nk2-main",
        hallId: "NK2",
        src: "/images/halls/nk2/nk2-main.jpg",
        width: 1200,
        height: 800,
        alt: {
          ta: "NK2 மண்டபத்தின் முதன்மை அரங்கத் தோற்றம்",
          en: "NK2 Hall primary hall view",
        },
        caption: {
          ta: "NK2 முதன்மை அரங்கம்",
          en: "NK2 Main Hall View",
        },
      },
      {
        id: "nk2-stage",
        hallId: "NK2",
        src: "/images/events/christian-wedding.jpg",
        width: 1200,
        height: 800,
        alt: {
          ta: "NK2 மண்டபத்தின் வரவேற்பு மேடை அமைப்பு",
          en: "NK2 Hall reception stage setting",
        },
        caption: {
          ta: "NK2 வரவேற்பு மேடை",
          en: "NK2 Reception Stage",
        },
      },
      {
        id: "nk2-dining",
        hallId: "NK2",
        src: "/images/events/celebration-dining.jpg",
        width: 1200,
        height: 800,
        alt: {
          ta: "NK2 மண்டபத்தின் விருந்தினர் உணவு அமைப்பு",
          en: "NK2 Hall guest dining arrangement",
        },
        caption: {
          ta: "NK2 உணவு அமைப்பு",
          en: "NK2 Dining Arrangement",
        },
      },
      {
        id: "nk2-ambience",
        hallId: "NK2",
        src: "/images/branding/hero-poster.jpg",
        width: 1600,
        height: 900,
        alt: {
          ta: "NK2 மண்டபத்தின் ஒளியமைப்பு மற்றும் உட்புறத் தோற்றம்",
          en: "NK2 Hall lighting and interior details",
        },
        caption: {
          ta: "NK2 உட்புற அமைப்பு",
          en: "NK2 Interior Ambience",
        },
      },
    ],
  },
];
