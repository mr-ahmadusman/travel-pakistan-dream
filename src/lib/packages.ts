export type PackageCategory = "Family" | "Friends" | "Honeymoon";

export interface TierOption {
  id: "standard" | "deluxe" | "luxury";
  name: string;
  hotel: string;
  description: string;
  price: number;
}

export interface TravelPackage {
  id: string;
  title: string;
  location: string;
  category: PackageCategory;
  duration: string;
  startDate: string;
  startingPrice: number;
  shortDescription: string;
  description: string;
  heroImage: string;
  gallery: string[];
  tiers: TierOption[];
}

const img = (id: string, w = 1200, h = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

const defaultTiers = (base: number): TierOption[] => [
  {
    id: "standard",
    name: "Standard",
    hotel: "Comfortable 3★ guesthouse with mountain views",
    description: "Cozy rooms, hot meals, and friendly local hospitality.",
    price: base,
  },
  {
    id: "deluxe",
    name: "Deluxe",
    hotel: "Modern 4★ hotel with valley-facing balconies",
    description: "Spacious rooms, breakfast buffet, and premium transport.",
    price: Math.round(base * 1.45),
  },
  {
    id: "luxury",
    name: "Luxury",
    hotel: "Top-tier 5★ resort with spa & fine dining",
    description: "Suite rooms, private guide, and all-inclusive experiences.",
    price: Math.round(base * 2.1),
  },
];

export const packages: TravelPackage[] = [
  {
    id: "skardu-adventure",
    title: "Skardu Adventure",
    location: "Skardu, Gilgit-Baltistan",
    category: "Friends",
    duration: "6 Days / 5 Nights",
    startDate: "2026-07-10",
    startingPrice: 45000,
    shortDescription: "Trek to Shangrila, sail across Shigar, and chase peaks under starlit skies.",
    description:
      "Discover the raw magic of Skardu — boating on Shangrila Lake, exploring Shigar Fort, dune drives in Katpana Cold Desert, and a sunrise viewpoint above the Indus. Perfect for adventurous friend groups craving real altitude.",
    heroImage: img("photo-1605649487212-47bdab064df7"),
    gallery: [
      img("photo-1605649487212-47bdab064df7"),
      img("photo-1486916856361-1ad27e26a82f"),
      img("photo-1464822759023-fed622ff2c3b"),
      img("photo-1519681393784-d120267933ba"),
    ],
    tiers: defaultTiers(45000),
  },
  {
    id: "hunza-valley-escape",
    title: "Hunza Valley Escape",
    location: "Hunza, Gilgit-Baltistan",
    category: "Friends",
    duration: "5 Days / 4 Nights",
    startDate: "2026-08-05",
    startingPrice: 38000,
    shortDescription: "Apricot orchards, Baltit Fort, and Attabad Lake's electric blue waters.",
    description:
      "From Karimabad's old streets to the surreal turquoise of Attabad Lake, Hunza is poetry in motion. Visit Baltit and Altit Forts, sip tea on Eagle's Nest at sunrise, and cross the Hussaini suspension bridge.",
    heroImage: img("photo-1506905925346-21bda4d32df4"),
    gallery: [
      img("photo-1506905925346-21bda4d32df4"),
      img("photo-1469474968028-56623f02e42e"),
      img("photo-1501785888041-af3ef285b470"),
      img("photo-1426604966848-d7adac402bff"),
    ],
    tiers: defaultTiers(38000),
  },
  {
    id: "neelum-valley-family",
    title: "Neelum Valley Family Trip",
    location: "Neelum Valley, Azad Kashmir",
    category: "Family",
    duration: "4 Days / 3 Nights",
    startDate: "2026-06-18",
    startingPrice: 32000,
    shortDescription: "Lush meadows, waterfalls, and cozy riverside stays for the whole family.",
    description:
      "A gentle introduction to the Himalayas: Keran's emerald river, Arang Kel's cable car ride, Sharda's ruins, and Ratti Gali Lake. Easy walks, family-friendly hotels, and unforgettable photo stops.",
    heroImage: img("photo-1470071459604-3b5ec3a7fe05"),
    gallery: [
      img("photo-1470071459604-3b5ec3a7fe05"),
      img("photo-1441974231531-c6227db76b6e"),
      img("photo-1500530855697-b586d89ba3ee"),
      img("photo-1455218873509-8097305ee378"),
    ],
    tiers: defaultTiers(32000),
  },
  {
    id: "honeymoon-in-swat",
    title: "Honeymoon in Swat",
    location: "Swat & Kalam, KPK",
    category: "Honeymoon",
    duration: "5 Days / 4 Nights",
    startDate: "2026-09-12",
    startingPrice: 55000,
    shortDescription: "Pine forests, Mahodand Lake, and private candlelit dinners under the stars.",
    description:
      "A romantic escape into the Switzerland of the East. Stay in chalets above the Swat River, picnic at Mahodand Lake, explore Ushu Forest, and enjoy a private candlelit dinner overlooking the valley.",
    heroImage: img("photo-1464822759023-fed622ff2c3b"),
    gallery: [
      img("photo-1464822759023-fed622ff2c3b"),
      img("photo-1454496522488-7a8e488e8606"),
      img("photo-1418065460487-3e41a6c84dc5"),
      img("photo-1431794062232-2a99a5431c6c"),
    ],
    tiers: defaultTiers(55000),
  },
  {
    id: "fairy-meadows-family",
    title: "Fairy Meadows Family Trek",
    location: "Nanga Parbat Base, GB",
    category: "Family",
    duration: "5 Days / 4 Nights",
    startDate: "2026-07-22",
    startingPrice: 42000,
    shortDescription: "Wake up to Nanga Parbat at your tent door — magic for kids and parents alike.",
    description:
      "A guided family-friendly trek into Fairy Meadows. Stay in wooden cottages, gather around bonfires, and let the kids run wild across alpine meadows beneath the world's 9th-highest peak.",
    heroImage: img("photo-1486916856361-1ad27e26a82f"),
    gallery: [
      img("photo-1486916856361-1ad27e26a82f"),
      img("photo-1454942901704-3c44c11b2ad1"),
      img("photo-1444090542259-0af8fa96557e"),
      img("photo-1465311530779-5241f5a29892"),
    ],
    tiers: defaultTiers(42000),
  },
  {
    id: "naran-kaghan-friends",
    title: "Naran Kaghan Road Trip",
    location: "Naran & Kaghan, KPK",
    category: "Friends",
    duration: "4 Days / 3 Nights",
    startDate: "2026-08-20",
    startingPrice: 28000,
    shortDescription: "Saif-ul-Malook, Lulusar, and the legendary Babusar Top loop.",
    description:
      "Pack the playlist and chase waterfalls — Saif-ul-Malook by jeep, freezing dips at Lulusar, and a sunrise crossing of Babusar Pass at 13,700 ft. Built for road-trip crews.",
    heroImage: img("photo-1519681393784-d120267933ba"),
    gallery: [
      img("photo-1519681393784-d120267933ba"),
      img("photo-1464822759023-fed622ff2c3b"),
      img("photo-1454496522488-7a8e488e8606"),
      img("photo-1469474968028-56623f02e42e"),
    ],
    tiers: defaultTiers(28000),
  },
];

export const getPackage = (id: string) => packages.find((p) => p.id === id);
export const featuredByCategory = () => ({
  Family: packages.find((p) => p.category === "Family")!,
  Friends: packages.find((p) => p.category === "Friends")!,
  Honeymoon: packages.find((p) => p.category === "Honeymoon")!,
});

export const formatPKR = (n: number) =>
  new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 }).format(n);