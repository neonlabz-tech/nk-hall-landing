import type { EventCategory } from "@/types/event";

export const eventCategories: EventCategory[] = [
  {
    id: "puberty-function",
    title: {
      ta: "பூப்புனித நீராட்டு விழா",
      en: "Puberty Function",
    },
    description: {
      ta: "பாரம்பரிய முறைப்படி குடும்பத்தினர் மற்றும் உறவினர்களுடன் கொண்டாடும் பூப்புனித நீராட்டு விழாவிற்கு ஏற்ற அரங்கம்.",
      en: "A warm, dignified venue for traditional puberty ceremonies with family and relatives.",
    },
    image: {
      src: "/images/halls/nk1/nk1-main.jpg",
      width: 2000,
      height: 1125,
      alt: {
        ta: "பூப்புனித நீராட்டு விழா அரங்கம்",
        en: "Puberty function celebration venue",
      },
    },
  },
  {
    id: "tamil-wedding",
    title: {
      ta: "இந்து திருமணம்",
      en: "Hindu Wedding",
    },
    description: {
      ta: "மங்களகரமான இந்து திருமணச் சடங்குகள் மற்றும் விருந்துபசாரங்களை சிறப்பாக நடத்துவதற்கான ஏற்பாடுகள்.",
      en: "Thoughtful space for traditional Hindu wedding rituals, ceremonies, and family receptions.",
    },
    image: {
      src: "/images/enhanced/nk-enhanced-01.jpg",
      width: 2688,
      height: 1512,
      alt: {
        ta: "இந்து திருமண மண்டப மேடை",
        en: "Traditional Hindu wedding mandapam stage",
      },
    },
  },
  {
    id: "christian-wedding",
    title: {
      ta: "கிறிஸ்தவ திருமணம்",
      en: "Christian Wedding",
    },
    description: {
      ta: "திருமண வரவேற்பு மற்றும் குடும்ப விருந்துகளை நேர்த்தியாகக் கொண்டாட உகந்த இடம்.",
      en: "An inviting setting for Christian wedding receptions, fellowship, and celebratory dining.",
    },
    image: {
      src: "/images/enhanced/nk-enhanced-08.jpg",
      width: 2688,
      height: 1512,
      alt: {
        ta: "கிறிஸ்தவ திருமண வரவேற்பு மேடை",
        en: "Christian wedding reception stage",
      },
    },
  },
  {
    id: "wedding-registration",
    title: {
      ta: "திருமணப் பதிவு",
      en: "Wedding Registration",
    },
    description: {
      ta: "நெருங்கிய உறவினர்கள் மற்றும் நண்பர்கள் முன்னிலையில் நடைபெறும் திருமணப் பதிவு நிகழ்வுகளுக்கு.",
      en: "A composed and welcoming environment for wedding registrations and intimate gatherings.",
    },
    image: {
      src: "/images/halls/nk2/nk2-main.jpg",
      width: 2000,
      height: 1124,
      alt: {
        ta: "திருமணப் பதிவு நிகழ்வு அரங்கம்",
        en: "Wedding registration gathering hall",
      },
    },
  },
  {
    id: "birthday-party",
    title: {
      ta: "பிறந்தநாள் விழா",
      en: "Birthday Party",
    },
    description: {
      ta: "குழந்தைகள் முதல் பெரியவர்கள் வரையிலான பிறந்தநாள் கொண்டாட்டங்களை மகிழ்ச்சியுடன் நடத்த.",
      en: "A joyful gathering space for milestone birthdays and family celebrations of every age.",
    },
    image: {
      src: "/images/enhanced/nk-enhanced-04.jpg",
      width: 2688,
      height: 1512,
      alt: {
        ta: "பிறந்தநாள் கொண்டாட்ட விருந்து அரங்கம்",
        en: "Birthday party banquet celebration",
      },
    },
  },
  {
    id: "opening-ceremony",
    title: {
      ta: "திறப்பு விழா",
      en: "Opening Ceremony",
    },
    description: {
      ta: "சமூக நிகழ்வுகள், புதிய தொடக்கங்கள் மற்றும் சிறப்பு அறிவிப்புகளுக்கான மண்டப வசதி.",
      en: "Suitable for community milestones, formal inaugurations, and hosted launch gatherings.",
    },
    image: {
      src: "/images/enhanced/nk-enhanced-11.jpg",
      width: 2688,
      height: 1512,
      alt: {
        ta: "திறப்பு விழா மண்டபம்",
        en: "Opening ceremony event venue",
      },
    },
  },
  {
    id: "meetings-conferences",
    title: {
      ta: "கூட்டங்கள் & மாநாடுகள்",
      en: "Meetings & Conferences",
    },
    description: {
      ta: "அலுவலகக் கூட்டங்கள், சமூக மாநாடுகள் மற்றும் கருத்தரங்குகளை நேர்த்தியாக நடத்த ஏற்ற மண்டப வசதி.",
      en: "A well-arranged venue suitable for corporate meetings, community conferences, and hosted seminars.",
    },
    image: {
      src: "/images/halls/nk1/nk1-main.jpg",
      width: 2000,
      height: 1125,
      alt: {
        ta: "கூட்டங்கள் மற்றும் மாநாடுகள் அரங்கம்",
        en: "Meetings and conferences hall setting",
      },
    },
  },
  {
    id: "special-events",
    title: {
      ta: "சிறப்பு நிகழ்வுகள்",
      en: "Special Events",
    },
    description: {
      ta: "குறிப்பிட்ட சமூக, தொண்டு நிறுவன (NGO) மற்றும் பொதுநல நிகழ்வுகளுக்கு NK நிர்வாகத்தின் ஒப்புதலுடன் ஆண்டுக்கு ஒருசில நிகழ்வுகளுக்கு மண்டப வசதி மட்டும் (உணவின்றி) இலவசமாக வழங்கப்படும்.",
      en: "For selected community, NGO, and charitable events, NK management may grant complimentary hall-only access (excluding catering) upon review and approval.",
    },
    image: {
      src: "/images/halls/nk2/nk2-main.jpg",
      width: 2000,
      height: 1124,
      alt: {
        ta: "சிறப்பு நிகழ்வுகள் அரங்கம்",
        en: "Special events at NK Function Hall",
      },
    },
  },
];
