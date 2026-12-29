import type { FaqItem } from "@/types/event";

export const faqs: FaqItem[] = [
  {
    id: "how-to-enquire",
    question: {
      ta: "நிகழ்வுத் தகவலை அனுப்புவது எப்படி?",
      en: "How do I send an enquiry?",
    },
    answer: {
      ta: "பக்கத்தில் உள்ள சிறிய படிவத்தில் உங்கள் பெயர், தொலைபேசி எண், விரும்பும் மண்டபம் (NK1 / NK2), நிகழ்வு வகை மற்றும் தேதியை நிரப்புங்கள். பின்னர் 'WhatsApp-ல் தொடரவும்' பொத்தானை அழுத்தினால் செய்தி தயாராகி WhatsApp திறக்கும்; அதில் Send அழுத்தினால் போதும். விருப்பப்பட்டால் மின்னஞ்சல் வழியாகவும் அனுப்பலாம்.",
      en: "Fill out the short enquiry form with your name, contact number, preferred hall (NK1, NK2, or Not sure), event type, and preferred date. Click 'Continue to WhatsApp' to open a prepared message and press Send inside WhatsApp. You may also send your enquiry via email.",
    },
  },
  {
    id: "not-confirmed-booking",
    question: {
      ta: "படிவத்தை அனுப்பினால் எனது தேதி முன்பதிவு (Booking) உறுதி செய்யப்படுமா?",
      en: "Does submitting the enquiry form confirm my booking or hold a date?",
    },
    answer: {
      ta: "இல்லை. இணையதளத்தின் மூலம் அனுப்பப்படும் நிகழ்வு விவரங்கள் முன்பதிவு உறுதிப்படுத்தலோ அல்லது தேதியை ஒதுக்கி வைப்பதோ அல்ல. NK Function Hall நிர்வாகம் உங்கள் செய்தியைப் பரிசீலித்து நேரடியாக உங்களுடன் தொடர்பு கொண்ட பின்னரே முன்பதிவு உறுதிப்படுத்தப்படும்.",
      en: "No. Submitting an enquiry does not reserve a date or confirm a booking. All availability checks and booking confirmations happen directly with NK Function Hall staff.",
    },
  },
  {
    id: "enquire-from-abroad",
    question: {
      ta: "வெளிநாட்டிலிருந்து நிகழ்வு குறித்துத் தொடர்பு கொள்ள முடியுமா?",
      en: "Can I enquire from abroad?",
    },
    answer: {
      ta: "ஆம். உங்கள் நாட்டுக் குறியீட்டுடன் (எ.கா. +44, +1, +61, +94) கூடிய சர்வதேச தொலைபேசி எண்ணைப் படிவத்தில் உள்ளிட்டு WhatsApp அல்லது மின்னஞ்சல் வழியாக எளிதாகத் தொடர்பு கொள்ளலாம்.",
      en: "Yes. The enquiry form accepts international phone numbers with your country code (for example +44, +1, +61, or +94), making it easy for families abroad to reach NK Function Hall.",
    },
  },
  {
    id: "view-hall-photos",
    question: {
      ta: "NK1 மற்றும் NK2 மண்டபங்களின் புகைப்படங்களைத் தனித்தனியாகப் பார்க்க முடியுமா?",
      en: "How can I view photographs of each hall separately?",
    },
    answer: {
      ta: "ஆம். 'புகைப்படத் தொகுப்பு (Gallery)' பகுதியில் NK1 மற்றும் NK2 ஆகிய இரு மண்டபங்களுக்கும் தனித்தனி தாவல்கள் (tabs) உள்ளன. எந்தப் படத்தையும் கிளிக் செய்து பெரிதாகப் பார்க்கலாம்.",
      en: "Yes. Visit the Gallery section and switch between the dedicated NK1 and NK2 tabs. Click any thumbnail to open a full-size lightbox view.",
    },
  },
  {
    id: "how-nk-follows-up",
    question: {
      ta: "நான் செய்தி அனுப்பிய பிறகு NK குழுவினர் எவ்வாறு தொடர்பு கொள்வார்கள்?",
      en: "How does NK Function Hall follow up after I enquire?",
    },
    answer: {
      ta: "நீங்கள் WhatsApp-ல் செய்தியை அனுப்பியதும் (அல்லது மின்னஞ்சல் அனுப்பியதும்), NK Function Hall பணியாளர்கள் உங்கள் நிகழ்வு விவரங்களைப் பரிசீலித்து நீங்கள் வழங்கிய தொடர்பு எண்ணில் அல்லது WhatsApp-ல் நேரடியாகத் தொடர்பு கொள்வார்கள்.",
      en: "Once you send your message in WhatsApp (or submit via email), NK Function Hall staff review your event details and reach out directly using your provided contact number or WhatsApp.",
    },
  },
  {
    id: "no-online-payment",
    question: {
      ta: "இணையதளத்தில் ஆன்லைன் கட்டணம் செலுத்த வேண்டுமா?",
      en: "Is online payment required on the website?",
    },
    answer: {
      ta: "இல்லை. இந்த இணையதளத்தில் எந்தவொரு ஆன்லைன் கட்டண வசதியும் இல்லை, வங்கி அல்லது அட்டை விவரங்களும் கேட்கப்பட மாட்டாது. அனைத்து ஏற்பாடுகளும் NK Function Hall நிர்வாகத்துடன் நேரடியாகப் பேசி முடிவு செய்யப்படும்.",
      en: "No. This website does not collect online payments or ask for bank or card details. All arrangements are finalized directly with NK Function Hall.",
    },
  },
];
