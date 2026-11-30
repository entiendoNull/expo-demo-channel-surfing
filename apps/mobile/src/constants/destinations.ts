export type Destination = {
  id: string;
  name: string;
  region: string;
  country: string;
  image: number;
  rating: number;
  reviews: number;
  fromPrice: number;
  bestTime: string;
  idealTrip: string;
  trending: boolean;
  tagline: string;
  description: string;
  traits: string[];
};

export const destinations: Destination[] = [
  {
    id: "santorini",
    name: "Santorini",
    region: "Cyclades",
    country: "Greece",
    image: require("@/assets/images/travel/beach1.jpg"),
    rating: 4.96,
    reviews: 3180,
    fromPrice: 640,
    bestTime: "April - October",
    idealTrip: "4-6 days",
    trending: true,
    tagline: "Cliffside sunsets over the Aegean",
    description:
      "A crescent of whitewashed villages perched on the rim of a flooded volcano. Santorini is famous for its blue-domed churches, black-sand beaches, and sunsets that turn the caldera gold - best chased from the cliffside lanes of Oia.",
    traits: ["Caldera sunsets", "Whitewashed villages", "Volcanic beaches", "Aegean wine country"],
  },
  {
    id: "maldives",
    name: "The Maldives",
    region: "North Malé Atoll",
    country: "Indian Ocean",
    image: require("@/assets/images/travel/beach2.jpg"),
    rating: 4.91,
    reviews: 2040,
    fromPrice: 980,
    bestTime: "November - April",
    idealTrip: "5-7 days",
    trending: true,
    tagline: "Coral atolls and glass-clear lagoons",
    description:
      "Hundreds of low-lying coral islands scattered across the Indian Ocean. The Maldives is a diver's dream - vivid reefs, manta rays, and lagoons so clear the line between sea and sky disappears at the horizon.",
    traits: ["Coral reefs", "Turquoise lagoons", "World-class diving", "Bioluminescent shores"],
  },
  {
    id: "sahara",
    name: "The Sahara",
    region: "Erg Chebbi",
    country: "Morocco",
    image: require("@/assets/images/travel/desert.jpg"),
    rating: 4.88,
    reviews: 1560,
    fromPrice: 420,
    bestTime: "October - April",
    idealTrip: "3-5 days",
    trending: false,
    tagline: "Endless dunes and desert silence",
    description:
      "At Erg Chebbi the Sahara rises into dunes hundreds of metres high, rippling from amber to rose as the sun moves. Days are for camel caravans and Berber villages; nights belong to one of the clearest skies on Earth.",
    traits: ["Towering dunes", "Desert stargazing", "Berber culture", "Camel caravans"],
  },
  {
    id: "redwoods",
    name: "The Redwoods",
    region: "Mendocino Coast",
    country: "United States",
    image: require("@/assets/images/travel/forest.jpg"),
    rating: 4.93,
    reviews: 2710,
    fromPrice: 380,
    bestTime: "May - October",
    idealTrip: "3-4 days",
    trending: false,
    tagline: "Among the tallest trees on Earth",
    description:
      "Northern California's coast is cloaked in ancient redwoods - some older than 2,000 years and taller than a 30-storey building. Fog drifts through the canopy, ferns carpet the floor, and the silence is total.",
    traits: ["Ancient redwoods", "Foggy coastline", "Forest hiking", "Dark-sky nights"],
  },
  {
    id: "tulum",
    name: "Tulum",
    region: "Quintana Roo",
    country: "Mexico",
    image: require("@/assets/images/travel/jungle.jpg"),
    rating: 4.85,
    reviews: 1890,
    fromPrice: 460,
    bestTime: "November - March",
    idealTrip: "4-6 days",
    trending: true,
    tagline: "Jungle, cenotes and Mayan ruins",
    description:
      "Where the Yucatán jungle meets the Caribbean. Tulum pairs clifftop Mayan ruins with cenotes - freshwater sinkholes hidden in the forest where you can swim through shafts of light in cathedral-quiet caves.",
    traits: ["Sacred cenotes", "Mayan ruins", "Jungle canopy", "Caribbean coast"],
  },
  {
    id: "como",
    name: "Lake Como",
    region: "Lombardy",
    country: "Italy",
    image: require("@/assets/images/travel/lake.jpg"),
    rating: 4.97,
    reviews: 3420,
    fromPrice: 720,
    bestTime: "April - September",
    idealTrip: "4-5 days",
    trending: false,
    tagline: "Alpine lake ringed by pastel towns",
    description:
      "A glacial lake shaped like an inverted Y, framed by steep wooded mountains and pastel villages. Lake Como has drawn travellers for centuries with its grand villas, lakeside gardens, and slow boat rides between Bellagio and Varenna.",
    traits: ["Alpine lake", "Lakeside villages", "Botanical gardens", "Mountain backdrop"],
  },
  {
    id: "tromso",
    name: "Tromsø",
    region: "Arctic Circle",
    country: "Norway",
    image: require("@/assets/images/travel/northernlights.jpg"),
    rating: 4.94,
    reviews: 2280,
    fromPrice: 690,
    bestTime: "September - March",
    idealTrip: "3-5 days",
    trending: true,
    tagline: "Northern lights above the fjords",
    description:
      "Deep inside the Arctic Circle, Tromsø is one of the best places on Earth to witness the aurora borealis. Between light shows, days are filled with husky sledding, snow-draped fjords, and the long blue Arctic dusk.",
    traits: ["Aurora borealis", "Arctic fjords", "Husky sledding", "Midnight sun"],
  },
  {
    id: "queenstown",
    name: "Queenstown",
    region: "Otago",
    country: "New Zealand",
    image: require("@/assets/images/travel/plane.jpg"),
    rating: 4.82,
    reviews: 1340,
    fromPrice: 540,
    bestTime: "December - February",
    idealTrip: "5-7 days",
    trending: false,
    tagline: "Adventure capital of the south",
    description:
      "Cradled between Lake Wakatipu and the jagged Remarkables, Queenstown is New Zealand's adventure capital - bungee jumping, jet boats and ski fields by day, with some of the Southern Hemisphere's clearest night skies above.",
    traits: ["Alpine lakes", "Bungee & jet boats", "Ski fields", "Stargazing reserve"],
  },
  {
    id: "atacama",
    name: "Atacama Desert",
    region: "San Pedro de Atacama",
    country: "Chile",
    image: require("@/assets/images/travel/stars.jpg"),
    rating: 4.9,
    reviews: 1670,
    fromPrice: 580,
    bestTime: "March - May",
    idealTrip: "4-5 days",
    trending: false,
    tagline: "The clearest skies on Earth",
    description:
      "The driest non-polar desert on the planet, and the world's premier stargazing destination. The Atacama serves up salt flats, geysers, and flamingo lagoons by day - then a galaxy so bright it casts shadows by night.",
    traits: ["Stargazing capital", "Salt flats", "Geyser fields", "Flamingo lagoons"],
  },
  {
    id: "hokkaido",
    name: "Hokkaido",
    region: "Niseko",
    country: "Japan",
    image: require("@/assets/images/travel/winter.jpg"),
    rating: 4.89,
    reviews: 2510,
    fromPrice: 620,
    bestTime: "December - February",
    idealTrip: "5-7 days",
    trending: true,
    tagline: "Powder snow and natural hot springs",
    description:
      "Japan's northern island is legendary for the lightest, deepest powder snow in the world. Beyond the slopes of Niseko lie steaming onsen, volcanic lakes, and a quiet, food-obsessed culture all its own.",
    traits: ["Powder snow", "Natural onsen", "Volcanic lakes", "Winter festivals"],
  },
];

export function getDestination(id: string | undefined): Destination | undefined {
  return destinations.find((d) => d.id === id);
}
