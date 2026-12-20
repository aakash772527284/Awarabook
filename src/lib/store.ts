import fs from "node:fs";
import path from "node:path";

export type BookingStatus = "New" | "Negotiating" | "Confirmed" | "Completed";

export interface Booking {
  id: string;
  name: string;
  phone: string;
  pickup: string;
  destination: string;
  vehicle: string;
  budget: string;
  tripType: string;
  date: string;
  passengers: string;
  notes: string;
  status: BookingStatus;
  adminNotes: string;
  createdAt: string;
}

export interface Vehicle {
  id: string;
  name: string;
  category: "sedan" | "mpv" | "suv" | "van";
  categoryLabel: string;
  seatsLabel: string;
  bestFor: string;
  description: string;
  image: string;
  active: boolean;
}

export interface TourPackage {
  id: string;
  title: string;
  regionLabel: string;
  regionKey: "himachal" | "uttarakhand" | "rajasthan" | "temple";
  duration: string;
  description: string;
  itinerary: string[];
  image: string;
  suggestedVehicle: string;
  active: boolean;
}

export interface AgencySettings {
  brandName: string;
  tagline: string;
  phone: string;
  whatsappDigits: string;
  instagram: string;
  instagramUrl: string;
  hashtag: string;
  hubs: string;
}

export interface StoreData {
  bookings: Booking[];
  fleet: Vehicle[];
  packages: TourPackage[];
  settings: AgencySettings;
}

const DEFAULT_STORE: StoreData = {
  settings: {
    brandName: "AWARABOOK",
    tagline: "Your Trip. Your Budget. Your Choice.",
    phone: "+91 7840871273",
    whatsappDigits: "917840871273",
    instagram: "@awarabooktravel",
    instagramUrl: "https://instagram.com/awarabooktravel",
    hashtag: "#TravelWithAwarabook",
    hubs: "Delhi NCR • Chandigarh • Haridwar • Jaipur",
  },
  fleet: [
    {
      id: "veh-dzire",
      name: "Maruti Suzuki Dzire",
      category: "sedan",
      categoryLabel: "Sedan",
      seatsLabel: "4+1 Seats • 3 Bags",
      bestFor: "Couples, Khatu Shyam Ji & Jaipur / Rishikesh",
      description:
        "Economical Indian sedan ideal for couples, small families, temple darshan & weekend drives.",
      image: "/images/vehicle-dzire.jpg",
      active: true,
    },
    {
      id: "veh-ertiga",
      name: "Maruti Suzuki Ertiga",
      category: "mpv",
      categoryLabel: "Family MPV",
      seatsLabel: "6+1 Seats • Roof Carrier",
      bestFor: "Family Hill & Temple Trips (Manali / Vrindavan)",
      description:
        "Spacious 3-row family MPV with dual AC for Manali, Khatu Shyam Ji, Vrindavan & Shimla.",
      image: "/images/vehicle-ertiga.jpg",
      active: true,
    },
    {
      id: "veh-innova",
      name: "Toyota Innova Crysta",
      category: "mpv",
      categoryLabel: "Premium MPV",
      seatsLabel: "6+1 / 7+1 Captain Seats",
      bestFor: "Kedarnath, Char Dham, Ayodhya & Long Tours",
      description:
        "Plush captain-seat comfort built for Kedarnath, Ayodhya, Vaishno Devi & long Rajasthan tours.",
      image: "/images/vehicle-innova.jpg",
      active: true,
    },
    {
      id: "veh-scorpio",
      name: "Mahindra Scorpio-N",
      category: "suv",
      categoryLabel: "Mountain SUV",
      seatsLabel: "6+1 Seats • High Clearance",
      bestFor: "Spiti Valley, Leh-Ladakh & High Passes",
      description:
        "High-torque Indian SUV engineered for Spiti Valley, Leh-Ladakh & steep Himalayan passes.",
      image: "/images/vehicle-scorpio.jpg",
      active: true,
    },
    {
      id: "veh-tempo",
      name: "Force Tempo Traveller",
      category: "van",
      categoryLabel: "Group Van",
      seatsLabel: "12 / 17 Pushback Seats",
      bestFor: "Group Yatras (Khatu Shyam / Char Dham / Manali)",
      description:
        "India's favourite group van for family yatras, bhajan mandalis, college trips & offsites.",
      image: "/images/vehicle-tempo.jpg",
      active: true,
    },
    {
      id: "veh-urbania",
      name: "Force Urbania Luxury",
      category: "van",
      categoryLabel: "Luxury Van",
      seatsLabel: "13 / 17 Reclining Seats",
      bestFor: "Executive Groups & Premium Pilgrimage Circuits",
      description:
        "Next-gen Indian luxury van with panoramic windows, individual AC vents & quiet ride.",
      image: "/images/vehicle-urbania.jpg",
      active: true,
    },
  ],
  packages: [
    {
      id: "pkg-khatushyam",
      title: "Khatu Shyam Ji – Salasar Balaji – Jeen Mata",
      regionLabel: "Famous Temples",
      regionKey: "temple",
      duration: "1 Night / 2 Days",
      description:
        "Devotional Rajasthan temple yatra with smooth doorstep pickup from Delhi NCR or Jaipur.",
      itinerary: [
        "Day 1: Morning pickup → Khatu Shyam Ji Mandir Darshan (Sikar) → Ringas & local prasad",
        "Day 2: Salasar Balaji Dham → Jeen Mata Mandir → Evening return drop",
      ],
      image: "/images/temple-khatushyam.jpg",
      suggestedVehicle: "Maruti Suzuki Ertiga",
      active: true,
    },
    {
      id: "pkg-vrindavan",
      title: "Mathura – Vrindavan – Prem Mandir – Govardhan",
      regionLabel: "Famous Temples",
      regionKey: "temple",
      duration: "1 Night / 2 Days",
      description:
        "Braj Bhoomi darshan covering Shri Krishna Janmabhoomi, Banke Bihari Ji & evening Prem Mandir.",
      itinerary: [
        "Day 1: Shri Krishna Janmabhoomi (Mathura) → Dwarkadhish → Banke Bihari & Prem Mandir light show",
        "Day 2: Nidhivan & ISKCON Vrindavan → Govardhan Parikrama / Barsana → Return",
      ],
      image: "/images/temple-pilgrimage.jpg",
      suggestedVehicle: "Maruti Suzuki Ertiga",
      active: true,
    },
    {
      id: "pkg-ayodhya-kashi",
      title: "Ayodhya Ram Mandir – Kashi Vishwanath – Prayagraj",
      regionLabel: "Famous Temples",
      regionKey: "temple",
      duration: "3 Nights / 4 Days",
      description:
        "Sacred Uttar Pradesh temple circuit covering Shri Ram Janmabhoomi, Saryu Aarti & Varanasi.",
      itinerary: [
        "Day 1: Ayodhya Shri Ram Janmabhoomi → Hanuman Garhi → Saryu Ghat evening Aarti",
        "Day 2: Drive to Prayagraj Triveni Sangam & Bade Hanuman Ji → Proceed to Varanasi",
        "Day 3–4: Kashi Vishwanath Corridor → Kal Bhairav → Dashashwamedh Ganga Aarti & Sarnath",
      ],
      image: "/images/temple-pilgrimage.jpg",
      suggestedVehicle: "Toyota Innova Crysta",
      active: true,
    },
    {
      id: "pkg-vaishnodevi",
      title: "Vaishno Devi (Katra) – Shiv Khori – Jammu",
      regionLabel: "Famous Temples",
      regionKey: "temple",
      duration: "3 Nights / 4 Days",
      description:
        "Comfortable family pilgrimage to Katra base camp, Raghunath Temple & Shiv Khori cave shrine.",
      itinerary: [
        "Day 1: Pickup → Jammu Raghunath Mandir & Bawe Wali Mata → Katra drop",
        "Day 2: Mata Vaishno Devi Bhawan & Bhairavnath Darshan",
        "Day 3–4: Shiv Khori Shrine / Patnitop scenic drive → Return journey",
      ],
      image: "/images/dest-kedarnath.jpg",
      suggestedVehicle: "Toyota Innova Crysta",
      active: true,
    },
    {
      id: "pkg-mehandipur",
      title: "Mehandipur Balaji – Khatu Shyam Ji – Jaipur",
      regionLabel: "Famous Temples",
      regionKey: "temple",
      duration: "2 Nights / 3 Days",
      description:
        "Complete Balaji & Shyam Baba darshan combined with Jaipur's Govind Dev Ji & Birla Mandir.",
      itinerary: [
        "Day 1: Pickup → Mehandipur Balaji Darshan → Jaipur stay",
        "Day 2: Khatu Shyam Ji & Salasar Balaji Darshan",
        "Day 3: Govind Dev Ji Temple, Birla Mandir & Hawa Mahal Jaipur → Return",
      ],
      image: "/images/temple-khatushyam.jpg",
      suggestedVehicle: "Force Tempo Traveller",
      active: true,
    },
    {
      id: "pkg-kedarnath",
      title: "Kedarnath & Badrinath (Do Dham Yatra)",
      regionLabel: "Char Dham",
      regionKey: "temple",
      duration: "5 Nights / 6 Days",
      description:
        "Haridwar / Delhi pickup via Devprayag & Guptkashi to Sonprayag and Badrinath Dham.",
      itinerary: [
        "Day 1: Haridwar / Rishikesh → Devprayag Sangam → Guptkashi / Sitapur",
        "Day 2–3: Sonprayag → Kedarnath Dham Darshan → Guptkashi return",
        "Day 4–6: Chopta → Badrinath Temple & Mana Village → Rishikesh drop",
      ],
      image: "/images/dest-kedarnath.jpg",
      suggestedVehicle: "Toyota Innova Crysta",
      active: true,
    },
    {
      id: "pkg-manali",
      title: "Manali – Solang – Atal Tunnel",
      regionLabel: "Himachal",
      regionKey: "himachal",
      duration: "4 Nights / 5 Days",
      description:
        "Mall Road, Hadimba Devi Temple, Solang snow point, Sissu Valley & Kullu in an Ertiga or Tempo.",
      itinerary: [
        "Day 1: Overnight drive → Kullu Vaishno Devi Temple & Manali check-in",
        "Day 2: Hadimba Devi Temple, Vashisht Kund & Mall Road",
        "Day 3–5: Solang Valley, Atal Tunnel, Sissu Lake & Naggar Castle → Return",
      ],
      image: "/images/dest-manali.jpg",
      suggestedVehicle: "Maruti Suzuki Ertiga",
      active: true,
    },
    {
      id: "pkg-rishikesh",
      title: "Haridwar – Rishikesh – Neelkanth Mahadev",
      regionLabel: "Uttarakhand",
      regionKey: "uttarakhand",
      duration: "2 Nights / 3 Days",
      description:
        "Har Ki Pauri Ganga Aarti, Mansa Devi, Neelkanth Mahadev Temple & Rishikesh rafting.",
      itinerary: [
        "Day 1: Haridwar Mansa Devi & Chandi Devi → Har Ki Pauri Ganga Aarti",
        "Day 2–3: Neelkanth Mahadev Temple → Ram Jhula, Parmarth Niketan & Rafting",
      ],
      image: "/images/dest-rishikesh.jpg",
      suggestedVehicle: "Maruti Suzuki Dzire",
      active: true,
    },
    {
      id: "pkg-jaipur",
      title: "Jaipur Pink City & Govind Dev Ji",
      regionLabel: "Rajasthan",
      regionKey: "rajasthan",
      duration: "2 Nights / 3 Days",
      description:
        "Hawa Mahal, Amber Fort, Govind Dev Ji Mandir, Galta Ji (Monkey Temple) & Nahargarh sunset.",
      itinerary: [
        "Day 1: Birla Mandir, Govind Dev Ji Temple & Nahargarh Fort sunset",
        "Day 2–3: Amber Fort, Jal Mahal, Hawa Mahal & Galta Ji Temple → Return",
      ],
      image: "/images/dest-jaipur.jpg",
      suggestedVehicle: "Maruti Suzuki Dzire",
      active: true,
    },
    {
      id: "pkg-spiti",
      title: "Spiti Valley Mountain Circuit",
      regionLabel: "Adventure",
      regionKey: "himachal",
      duration: "6 Nights / 7 Days",
      description:
        "Shimla, Kinnaur, Kaza, Key Monastery & Chandratal Lake in a high-clearance Mahindra Scorpio-N.",
      itinerary: [
        "Day 1–2: Shimla → Chitkul / Kalpa via Hindustan-Tibet Highway",
        "Day 3–5: Nako, Tabo Monastery, Dhankar & Kaza (Key Monastery, Hikkim)",
        "Day 6–7: Kunzum Pass, Chandratal Lake & Manali → Return",
      ],
      image: "/images/mountain-highway.jpg",
      suggestedVehicle: "Mahindra Scorpio-N",
      active: true,
    },
    {
      id: "pkg-golden-triangle",
      title: "Delhi – Agra – Jaipur Heritage Loop",
      regionLabel: "Heritage Loop",
      regionKey: "rajasthan",
      duration: "4 Nights / 5 Days",
      description:
        "Akshardham / Lotus Temple, Taj Mahal sunrise, Fatehpur Sikri & Jaipur royal palaces.",
      itinerary: [
        "Day 1–2: Delhi pickup → Mathura Prem Mandir stop → Agra Taj Mahal & Agra Fort",
        "Day 3–5: Fatehpur Sikri → Jaipur Amber Fort, City Palace & Birla Mandir → Return",
      ],
      image: "/images/vehicle-innova.jpg",
      suggestedVehicle: "Toyota Innova Crysta",
      active: true,
    },
  ],
  bookings: [
    {
      id: "AB-1042",
      name: "Rohan Verma",
      phone: "+91 9811427810",
      pickup: "Delhi",
      destination: "Manali & Solang",
      vehicle: "Force Tempo Traveller",
      budget: "28000",
      tripType: "Round Trip",
      date: "2026-12-26",
      passengers: "12",
      notes: "Need roof carrier for snow jackets and bags, pickup from Rohini.",
      status: "Negotiating",
      adminNotes: "Shared 12-seater quote on WhatsApp, awaiting advance confirmation.",
      createdAt: "2026-12-19T14:20:00.000Z",
    },
    {
      id: "AB-1041",
      name: "Priya Nair",
      phone: "+91 9717553421",
      pickup: "Haridwar",
      destination: "Kedarnath Dham",
      vehicle: "Toyota Innova Crysta",
      budget: "22000",
      tripType: "Char Dham / Pilgrimage",
      date: "2026-12-29",
      passengers: "6",
      notes: "Senior citizens travelling, prefer experienced hill driver.",
      status: "Confirmed",
      adminNotes: "Assigned Haridwar hill driver Rajesh Ji.",
      createdAt: "2026-12-18T11:05:00.000Z",
    },
    {
      id: "AB-1040",
      name: "Ankit Joshi",
      phone: "+91 9958112098",
      pickup: "Gurugram",
      destination: "Khatu Shyam Ji & Salasar Balaji",
      vehicle: "Maruti Suzuki Ertiga",
      budget: "10500",
      tripType: "Char Dham / Pilgrimage",
      date: "2026-12-24",
      passengers: "5",
      notes: "Early morning 4 AM pickup from Gurugram for Shyam Baba darshan.",
      status: "New",
      adminNotes: "",
      createdAt: "2026-12-20T06:45:00.000Z",
    },
  ],
};

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");

export function readStore(): StoreData {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(STORE_PATH, JSON.stringify(DEFAULT_STORE, null, 2), "utf-8");
      return structuredClone(DEFAULT_STORE);
    }
    const raw = fs.readFileSync(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      bookings: parsed.bookings ?? structuredClone(DEFAULT_STORE.bookings),
      fleet: parsed.fleet ?? structuredClone(DEFAULT_STORE.fleet),
      packages: (parsed.packages ?? structuredClone(DEFAULT_STORE.packages)).map((p) => ({
        ...p,
        itinerary: Array.isArray(p.itinerary) ? p.itinerary : [],
      })),
      settings: parsed.settings ?? structuredClone(DEFAULT_STORE.settings),
    };
  } catch {
    return structuredClone(DEFAULT_STORE);
  }
}

export function writeStore(data: StoreData): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
}
