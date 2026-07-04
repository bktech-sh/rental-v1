/**
 * RantauDrive site content.
 * All prices in IDR/day. Place names and routes are real West Sumatra locations.
 * Fleet photography is placeholder Unsplash — replace with real fleet shots (noted per item).
 */

export type VehicleType = "car-self" | "car-driver" | "bike";

export interface Vehicle {
  id: string;
  name: string;
  category: string;
  type: Exclude<VehicleType, "car-driver">; // catalog is car vs bike; driver is a service tier
  image: string;
  imageAlt: string;
  seats: number;
  transmission: "Automatic" | "Manual";
  fuel: string;
  bags?: number;
  best: string;
  specs: string[];
  pricing: { label: string; idr: number }[];
  featured?: boolean;
  tag?: string;
}

const IMG = (id: string, w = 800, h = 600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`;

export const fleet: Vehicle[] = [
  {
    id: "avanza",
    name: "Toyota Avanza",
    category: "7-Seat MPV",
    type: "car-self",
    image: IMG("1580273916550-e323be2ae537"),
    imageAlt:
      "White Toyota Avanza-style 7-seat MPV parked, front three-quarter view — placeholder for real fleet photo",
    seats: 7,
    transmission: "Manual",
    fuel: "Petrol · ~13 km/L",
    bags: 3,
    best: "Family trips to Harau & Maninjau",
    specs: ["7 seats", "3 large bags", "Roof-height clearance"],
    pricing: [
      { label: "Self-drive", idr: 350000 },
      { label: "With driver", idr: 550000 },
    ],
    tag: "Most booked",
    featured: true,
  },
  {
    id: "innova",
    name: "Toyota Innova Reborn",
    category: "Premium 7-Seat",
    type: "car-self",
    image: IMG("1568605117036-5fe5e7bab0b7"),
    imageAlt:
      "Silver premium 7-seat SUV-style vehicle, side profile — placeholder for real fleet photo",
    seats: 7,
    transmission: "Automatic",
    fuel: "Diesel · ~14 km/L",
    bags: 4,
    best: "Comfortable long highland drives",
    specs: ["7 seats", "Diesel torque for climbs", "Captain seats"],
    pricing: [
      { label: "Self-drive", idr: 550000 },
      { label: "With driver", idr: 800000 },
    ],
  },
  {
    id: "xenia",
    name: "Daihatsu Xenia",
    category: "Compact MPV",
    type: "car-self",
    image: IMG("1503376780353-7e6692767b70"),
    imageAlt:
      "Compact MPV on a road, exterior view — placeholder for real fleet photo",
    seats: 7,
    transmission: "Automatic",
    fuel: "Petrol · ~14 km/L",
    bags: 2,
    best: "Value city + day-trip driving",
    specs: ["7 seats", "Easy city parking", "Fuel-efficient"],
    pricing: [
      { label: "Self-drive", idr: 330000 },
      { label: "With driver", idr: 520000 },
    ],
  },
  {
    id: "brv-4x4",
    name: "Honda BR-V / 4×4",
    category: "Compact SUV",
    type: "car-self",
    image: IMG("1533473359331-0135ef1b58bf", 800, 600),
    imageAlt:
      "Compact SUV positioned for rougher roads — placeholder for real fleet photo",
    seats: 7,
    transmission: "Automatic",
    fuel: "Petrol · ~12 km/L",
    bags: 3,
    best: "Rough roads to upper Harau & off-highway",
    specs: ["Higher ground clearance", "Confident on gravel", "7 seats"],
    pricing: [
      { label: "Self-drive", idr: 600000 },
      { label: "With driver", idr: 850000 },
    ],
    tag: "Best for Harau",
  },
  {
    id: "brio",
    name: "Honda Brio (Auto)",
    category: "City Hatchback",
    type: "car-self",
    image: IMG("1502877338535-766e1452684a"),
    imageAlt:
      "Small automatic city hatchback — placeholder for real fleet photo",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol · ~18 km/L",
    bags: 1,
    best: "Couples & easy in-town driving",
    specs: ["5 seats", "Most economical", "Nimble in Bukittinggi traffic"],
    pricing: [
      { label: "Self-drive", idr: 300000 },
      { label: "With driver", idr: 480000 },
    ],
  },
  {
    id: "vario",
    name: "Honda Vario 160",
    category: "Automatic Scooter",
    type: "bike",
    image: IMG("1558981806-ec527fa84c39"),
    imageAlt:
      "Automatic scooter parked in a town street — placeholder for real fleet photo",
    seats: 2,
    transmission: "Automatic",
    fuel: "Petrol · ~45 km/L",
    best: "Winding mountain roads & short hops",
    specs: ["Twist-and-go", "2 helmets included", "Phone holder"],
    pricing: [{ label: "Per day", idr: 90000 }],
    tag: "Rider favourite",
  },
  {
    id: "scoopy",
    name: "Honda Scoopy",
    category: "Retro Scooter",
    type: "bike",
    image: IMG("1597007066704-67bf2068d5b2"),
    imageAlt:
      "Retro-styled small scooter — placeholder for real fleet photo",
    seats: 2,
    transmission: "Automatic",
    fuel: "Petrol · ~48 km/L",
    best: "Light, easy town riding",
    specs: ["Lightweight", "Under-seat storage", "2 helmets included"],
    pricing: [{ label: "Per day", idr: 80000 }],
  },
  {
    id: "pcx",
    name: "Honda PCX 160",
    category: "Touring Scooter",
    type: "bike",
    image: IMG("1449965408869-eaa3f722e40d", 800, 600),
    imageAlt:
      "Larger touring scooter suited to longer highland rides — placeholder for real fleet photo",
    seats: 2,
    transmission: "Automatic",
    fuel: "Petrol · ~42 km/L",
    best: "Longer rides — Bukittinggi to Maninjau",
    specs: ["Comfort touring seat", "ABS front brake", "Larger fuel range"],
    pricing: [{ label: "Per day", idr: 130000 }],
  },
];

export interface TrustItem {
  title: string;
  body: string;
  icon: "shield" | "sparkle" | "headset" | "calendar";
}

export const trust: TrustItem[] = [
  {
    icon: "shield",
    title: "Fully insured",
    body: "Every rental includes basic accident & third-party cover. Upgrade to zero-excess anytime.",
  },
  {
    icon: "sparkle",
    title: "Sanitised & serviced",
    body: "Cars cleaned between every booking; fleet serviced on schedule with logged maintenance.",
  },
  {
    icon: "headset",
    title: "24/7 local support",
    body: "One WhatsApp number, real people in Bukittinggi. Roadside help on highland routes.",
  },
  {
    icon: "calendar",
    title: "Free cancellation",
    body: "Cancel up to 24 hours before pickup at no charge. Plans change — we get it.",
  },
];

export interface Step {
  n: string;
  title: string;
  body: string;
}

export const steps: Step[] = [
  {
    n: "01",
    title: "Choose your ride",
    body: "Pick a car or scooter, self-drive or with a driver. Prices are all-in — no surprise fees at pickup.",
  },
  {
    n: "02",
    title: "Book in minutes",
    body: "Reserve online or over WhatsApp. Pay a small deposit to lock your dates; the rest on pickup.",
  },
  {
    n: "03",
    title: "Verify ID & licence",
    body: "Send a photo of your KTP or passport and SIM / international permit. We confirm within the hour.",
  },
  {
    n: "04",
    title: "Pick up or get it delivered",
    body: "Collect in central Bukittinggi, or we deliver free within the city — hotel, home, or airport.",
  },
];

export interface AddOn {
  title: string;
  body: string;
  icon:
    | "plane"
    | "steering"
    | "childseat"
    | "helmet"
    | "infinity"
    | "shield";
  price?: string;
}

export const addOns: AddOn[] = [
  {
    icon: "plane",
    title: "Airport & hotel delivery",
    body: "Meet-and-greet at Minangkabau Intl (PDG) or any Bukittinggi hotel. City delivery is free.",
    price: "Free in city · PDG from Rp 250k",
  },
  {
    icon: "steering",
    title: "Chauffeur day-tours",
    body: "A local driver who knows the roads to Harau Valley, Lake Maninjau, and Sianok Canyon.",
    price: "From Rp 550k / day",
  },
  {
    icon: "childseat",
    title: "Child seats",
    body: "Certified rear-facing and booster seats, fitted and checked before you drive off.",
    price: "Rp 40k / day",
  },
  {
    icon: "helmet",
    title: "Extra helmets & gear",
    body: "Two clean helmets come with every scooter. Add rain ponchos, phone mounts, and gloves.",
    price: "From Rp 15k / day",
  },
  {
    icon: "infinity",
    title: "Unlimited kilometres",
    body: "Drive as far as the highlands take you. No per-km charges on any multi-day booking.",
    price: "Included",
  },
  {
    icon: "shield",
    title: "Zero-excess insurance",
    body: "Upgrade to full cover with no deductible — total peace of mind on unfamiliar roads.",
    price: "From Rp 75k / day",
  },
];

export interface Region {
  name: string;
  note: string;
}

export const coverage: Region[] = [
  { name: "Bukittinggi", note: "Home base · free delivery city-wide" },
  { name: "Padang", note: "Delivery & drop-off on request" },
  { name: "Payakumbuh", note: "Gateway to Harau Valley" },
  { name: "Minangkabau Intl (PDG)", note: "Airport meet-and-greet transfers" },
  { name: "Lake Maninjau", note: "The 44-bend Kelok road" },
  { name: "Harau Valley", note: "Cliffs, rice fields & waterfalls" },
];

export const routes: { name: string; detail: string }[] = [
  {
    name: "Bukittinggi → Harau Valley",
    detail: "≈ 1 hr 15 min · sealed road, easy for any car",
  },
  {
    name: "Bukittinggi → Lake Maninjau",
    detail: "≈ 1 hr 30 min · the famous 44 hairpin bends (Kelok 44)",
  },
  {
    name: "Bukittinggi → Padang / PDG airport",
    detail: "≈ 2 hr 30 min · scenic descent through Anai Valley",
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "The BR-V handled the rough bit up to Harau without complaint, and the team messaged me the exact turn-off to skip the tourist crowd. Felt like renting from a friend who lives here.",
    name: "Elena V.",
    role: "Solo traveller · Netherlands",
    rating: 5,
  },
  {
    quote:
      "Booked a Vario for four days and rode the Kelok 44 to Maninjau. Bike was spotless, two good helmets, and they delivered it to our guesthouse at 7am. Pricing was exactly what the site said.",
    name: "Arif & Putri",
    role: "Couple · Jakarta",
    rating: 5,
  },
  {
    quote:
      "I needed a reliable car for a week of site visits between Bukittinggi and Padang. Clean Innova, driver on time every morning, one transparent invoice. Will use again next quarter.",
    name: "Daniel O.",
    role: "Business visitor · Singapore",
    rating: 5,
  },
];

export interface PricingTier {
  name: string;
  subtitle: string;
  from: string;
  unit: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export const pricingTiers: PricingTier[] = [
  {
    name: "Scooter",
    subtitle: "For winding roads & short hops",
    from: "Rp 80k",
    unit: "/ day",
    features: [
      "Automatic scooters (Scoopy → PCX)",
      "2 helmets included",
      "Free city delivery",
      "Basic insurance included",
      "Unlimited km on 3+ days",
    ],
    cta: "Browse scooters",
  },
  {
    name: "Self-drive car",
    subtitle: "Your trip, your schedule",
    from: "Rp 300k",
    unit: "/ day",
    features: [
      "Cars from Brio to 4×4",
      "Free delivery in Bukittinggi",
      "Unlimited km on 3+ days",
      "24/7 roadside support",
      "Free cancellation (24h)",
    ],
    cta: "Browse cars",
    highlighted: true,
  },
  {
    name: "Car with driver",
    subtitle: "Local knowledge at the wheel",
    from: "Rp 480k",
    unit: "/ day",
    features: [
      "Experienced local driver",
      "Fuel & tolls arranged",
      "Custom highland day-tours",
      "Airport & hotel transfers",
      "One transparent invoice",
    ],
    cta: "Plan a driven trip",
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const faqs: FaqItem[] = [
  {
    q: "What documents do I need to rent?",
    a: "For self-drive cars: a valid KTP (Indonesian ID) or passport, plus a SIM A or an International Driving Permit. For scooters: ID/passport and a SIM C or IDP with a motorcycle class. Foreign visitors should carry both their home licence and an IDP.",
  },
  {
    q: "How does the deposit work?",
    a: "A small refundable deposit secures your dates — typically Rp 500k for scooters and Rp 1–2 million for cars, depending on the vehicle. It's returned in full on safe return of the vehicle, usually the same day.",
  },
  {
    q: "What's the fuel policy?",
    a: "Same-to-same: we hand the vehicle over with a set fuel level and ask you to return it at the same level. There's no refuelling surcharge if you bring it back topped up. Chauffeur trips include fuel in the quoted price.",
  },
  {
    q: "Is insurance included, and can I upgrade?",
    a: "Every rental includes basic accident and third-party cover with a standard excess. You can upgrade to zero-excess cover from Rp 75k/day so you're not liable for the deductible — recommended if you're new to the highland roads.",
  },
  {
    q: "How far do you deliver?",
    a: "Delivery is free anywhere within Bukittinggi — your hotel, homestay, or home. We also deliver to Padang, Payakumbuh, and Minangkabau Airport (PDG) for a distance-based fee shown before you confirm.",
  },
  {
    q: "Are the mountain roads difficult to drive?",
    a: "The main routes to Harau and Maninjau are sealed and manageable for any car; Maninjau's Kelok 44 has 44 tight hairpins but is well-paved. For rougher tracks or off-highway spots we suggest the BR-V/4×4. We'll always brief you on current road conditions before you set off.",
  },
];
