export type VisaType = "e-Visa" | "Visa on Arrival" | "Sticker Visa";

export interface Country {
  id: string;
  slug: string;
  name: string;
  continent: "Asia" | "Europe" | "North America" | "Africa" | "Oceania" | "South America" | "Middle East";
  flag: string; // emoji
  visaType: VisaType;
  processingTime: string;
  minProcessingDays: number;
  stayDuration: string;
  price: number; // in INR
  govFee: number;
  serviceFee: number;
  currency: "INR";
  rating: number;
  reviews: number;
  popular: boolean;
  heroTagline: string;
  description: string;
  requirements: string[];
  entryType: "Single Entry" | "Multiple Entry";
  validity: string;
}

export const countries: Country[] = [
  {
    id: "1",
    slug: "united-arab-emirates",
    name: "United Arab Emirates",
    continent: "Middle East",
    flag: "🇦🇪",
    visaType: "e-Visa",
    processingTime: "24 hours",
    minProcessingDays: 1,
    stayDuration: "30 days",
    price: 8499,
    govFee: 6200,
    serviceFee: 2299,
    currency: "INR",
    rating: 4.8,
    reviews: 18342,
    popular: true,
    heroTagline: "Skyscrapers, souks and desert gold — cleared in a day.",
    description:
      "The UAE e-Visa covers Dubai, Abu Dhabi and beyond. Applications are processed almost entirely online, with most travellers approved within 24 hours.",
    requirements: [
      "Passport valid for 6+ months",
      "Passport-size photograph (white background)",
      "Confirmed return flight ticket",
      "Proof of hotel booking or local sponsor",
    ],
    entryType: "Single Entry",
    validity: "60 days from issue",
  },
  {
    id: "2",
    slug: "thailand",
    name: "Thailand",
    continent: "Asia",
    flag: "🇹🇭",
    visaType: "e-Visa",
    processingTime: "3 days",
    minProcessingDays: 3,
    stayDuration: "60 days",
    price: 3299,
    govFee: 2000,
    serviceFee: 1299,
    currency: "INR",
    rating: 4.9,
    reviews: 24810,
    popular: true,
    heroTagline: "Temples, tides and street food till 2am.",
    description:
      "Thailand's e-Visa is popular with Indian travellers for its short turnaround and generous 60-day stay, ideal for island hopping between Phuket, Krabi and Bangkok.",
    requirements: [
      "Passport valid for 6+ months",
      "Digital passport photograph",
      "Proof of accommodation",
      "Bank statement (last 3 months)",
    ],
    entryType: "Single Entry",
    validity: "90 days from issue",
  },
  {
    id: "3",
    slug: "vietnam",
    name: "Vietnam",
    continent: "Asia",
    flag: "🇻🇳",
    visaType: "e-Visa",
    processingTime: "2 days",
    minProcessingDays: 2,
    stayDuration: "90 days",
    price: 2799,
    govFee: 1650,
    serviceFee: 1149,
    currency: "INR",
    rating: 4.7,
    reviews: 15230,
    popular: true,
    heroTagline: "Limestone bays, motorbikes and midnight pho.",
    description:
      "Vietnam's e-Visa opened the country to fast, paperwork-light travel. Approvals typically land inside 48 hours, well ahead of most Southeast Asia routes.",
    requirements: [
      "Passport valid for 6+ months",
      "Digital passport photograph",
      "Entry and exit point details",
      "Return flight itinerary",
    ],
    entryType: "Single Entry",
    validity: "30 days from issue",
  },
  {
    id: "4",
    slug: "united-kingdom",
    name: "United Kingdom",
    continent: "Europe",
    flag: "🇬🇧",
    visaType: "Sticker Visa",
    processingTime: "15 days",
    minProcessingDays: 15,
    stayDuration: "6 months",
    price: 16499,
    govFee: 11400,
    serviceFee: 5099,
    currency: "INR",
    rating: 4.6,
    reviews: 9120,
    popular: true,
    heroTagline: "Grey skies, green fields and centuries of story.",
    description:
      "A standard UK Visitor visa, biometric appointment included. Our specialists prep your full documentation folder so nothing bounces back for corrections.",
    requirements: [
      "Passport valid for the duration of stay",
      "Biometric appointment at VFS centre",
      "Proof of funds (last 6 months)",
      "Cover letter and travel itinerary",
      "Employment / business proof",
    ],
    entryType: "Multiple Entry",
    validity: "6 months",
  },
  {
    id: "5",
    slug: "schengen-france",
    name: "Schengen (France)",
    continent: "Europe",
    flag: "🇫🇷",
    visaType: "Sticker Visa",
    processingTime: "12 days",
    minProcessingDays: 12,
    stayDuration: "90 days",
    price: 14999,
    govFee: 9700,
    serviceFee: 5299,
    currency: "INR",
    rating: 4.5,
    reviews: 11290,
    popular: true,
    heroTagline: "One stamp, twenty-seven countries.",
    description:
      "A Schengen short-stay visa filed through the French consulate, unlocking every member state. We slot you into the earliest biometric appointment available.",
    requirements: [
      "Passport valid for 3+ months beyond stay",
      "Travel insurance (€30,000 cover)",
      "Confirmed round-trip flights",
      "Day-by-day itinerary",
      "Proof of accommodation for full stay",
    ],
    entryType: "Multiple Entry",
    validity: "90 days within 180 days",
  },
  {
    id: "6",
    slug: "singapore",
    name: "Singapore",
    continent: "Asia",
    flag: "🇸🇬",
    visaType: "e-Visa",
    processingTime: "3 days",
    minProcessingDays: 3,
    stayDuration: "30 days",
    price: 2299,
    govFee: 1200,
    serviceFee: 1099,
    currency: "INR",
    rating: 4.8,
    reviews: 13020,
    popular: true,
    heroTagline: "Gardens, hawker stalls and a skyline that glows.",
    description:
      "Singapore's e-Visa is one of the fastest in Asia — a clean, low-document process suited to short city breaks and stopovers.",
    requirements: [
      "Passport valid for 6+ months",
      "Digital passport photograph",
      "Local contact address in Singapore",
      "Return flight ticket",
    ],
    entryType: "Single Entry",
    validity: "30 days from issue",
  },
  {
    id: "7",
    slug: "united-states",
    name: "United States",
    continent: "North America",
    flag: "🇺🇸",
    visaType: "Sticker Visa",
    processingTime: "45 days",
    minProcessingDays: 45,
    stayDuration: "6 months",
    price: 21999,
    govFee: 14000,
    serviceFee: 7999,
    currency: "INR",
    rating: 4.3,
    reviews: 7031,
    popular: false,
    heroTagline: "Coast to coast, on your terms.",
    description:
      "B1/B2 visitor visa support including DS-160 filing, embassy fee payment and mock interview prep before your consulate appointment.",
    requirements: [
      "Valid passport",
      "DS-160 confirmation page",
      "Appointment confirmation letter",
      "Financial and employment proof",
      "Interview preparation",
    ],
    entryType: "Multiple Entry",
    validity: "Up to 10 years",
  },
  {
    id: "8",
    slug: "japan",
    name: "Japan",
    continent: "Asia",
    flag: "🇯🇵",
    visaType: "Sticker Visa",
    processingTime: "5 days",
    minProcessingDays: 5,
    stayDuration: "90 days",
    price: 5499,
    govFee: 3300,
    serviceFee: 2199,
    currency: "INR",
    rating: 4.9,
    reviews: 10540,
    popular: true,
    heroTagline: "Neon cities, quiet shrines, cherry blossoms on cue.",
    description:
      "Japan's tourist visa runs through an authorised travel agency route — we handle the paperwork chain so you only submit once.",
    requirements: [
      "Passport valid for 6+ months",
      "Passport photograph",
      "Day-by-day itinerary",
      "Financial proof (sponsor accepted)",
    ],
    entryType: "Single Entry",
    validity: "90 days from issue",
  },
  {
    id: "9",
    slug: "indonesia-bali",
    name: "Indonesia (Bali)",
    continent: "Asia",
    flag: "🇮🇩",
    visaType: "Visa on Arrival",
    processingTime: "Instant on arrival",
    minProcessingDays: 0,
    stayDuration: "30 days",
    price: 2999,
    govFee: 2600,
    serviceFee: 399,
    currency: "INR",
    rating: 4.7,
    reviews: 19870,
    popular: true,
    heroTagline: "Rice terraces, reef breaks, sunset temples.",
    description:
      "Pre-pay Bali's Visa on Arrival online and skip the counter queue at Ngurah Rai airport — just scan and walk through.",
    requirements: [
      "Passport valid for 6+ months",
      "Return or onward flight ticket",
      "Proof of funds",
    ],
    entryType: "Single Entry",
    validity: "30 days, extendable once",
  },
  {
    id: "10",
    slug: "south-africa",
    name: "South Africa",
    continent: "Africa",
    flag: "🇿🇦",
    visaType: "e-Visa",
    processingTime: "7 days",
    minProcessingDays: 7,
    stayDuration: "30 days",
    price: 4599,
    govFee: 3100,
    serviceFee: 1499,
    currency: "INR",
    rating: 4.6,
    reviews: 4210,
    popular: false,
    heroTagline: "Savannah dust and two oceans meeting.",
    description:
      "South Africa's e-Visa pilot covers Indian applicants directly online, cutting out the courier trip to the consulate.",
    requirements: [
      "Passport valid for 30+ days beyond stay",
      "Passport photograph",
      "Yellow fever certificate (if transiting risk countries)",
      "Proof of accommodation",
    ],
    entryType: "Single Entry",
    validity: "90 days from issue",
  },
  {
    id: "11",
    slug: "australia",
    name: "Australia",
    continent: "Oceania",
    flag: "🇦🇺",
    visaType: "e-Visa",
    processingTime: "20 days",
    minProcessingDays: 20,
    stayDuration: "90 days",
    price: 9999,
    govFee: 7200,
    serviceFee: 2799,
    currency: "INR",
    rating: 4.5,
    reviews: 5640,
    popular: false,
    heroTagline: "Reef, red desert, and cities on the water.",
    description:
      "Subclass 600 visitor visa, filed digitally through ImmiAccount with document review by our visa specialists before submission.",
    requirements: [
      "Passport valid for the stay duration",
      "Financial capacity proof",
      "Travel history summary",
      "Health and character declarations",
    ],
    entryType: "Multiple Entry",
    validity: "12 months",
  },
  {
    id: "12",
    slug: "turkey",
    name: "Turkey",
    continent: "Middle East",
    flag: "🇹🇷",
    visaType: "e-Visa",
    processingTime: "1 day",
    minProcessingDays: 1,
    stayDuration: "30 days",
    price: 2199,
    govFee: 1300,
    serviceFee: 899,
    currency: "INR",
    rating: 4.8,
    reviews: 8930,
    popular: true,
    heroTagline: "Where two continents share a coffee.",
    description:
      "One of the simplest e-Visas on the board — a short online form and same-day approval for most Indian passport holders.",
    requirements: [
      "Passport valid for 6+ months",
      "Digital passport photograph",
      "Return flight ticket",
    ],
    entryType: "Multiple Entry",
    validity: "180 days from issue",
  },
];

export function getAllCountries() {
  return countries;
}

export function getCountryBySlug(slug: string) {
  return countries.find((c) => c.slug === slug) || null;
}

export function searchCountries(params: {
  q?: string;
  continent?: string;
  visaType?: string;
}) {
  let results = [...countries];
  if (params.q) {
    const q = params.q.toLowerCase();
    results = results.filter((c) => c.name.toLowerCase().includes(q));
  }
  if (params.continent && params.continent !== "All") {
    results = results.filter((c) => c.continent === params.continent);
  }
  if (params.visaType && params.visaType !== "All") {
    results = results.filter((c) => c.visaType === params.visaType);
  }
  return results;
}
