import { getPayload } from "payload";
import config from "@payload-config";

const INSTRUMENTS = [
  "Gitaar",
  "Basgitaar",
  "Piano / Keyboard",
  "Drums",
  "Zang",
  "Viool",
  "Cello",
  "Altviool",
  "Contrabas",
  "Trompet",
  "Trombone",
  "Saxofoon",
  "Klarinet",
  "Dwarsfluit",
  "Hoorn",
  "Accordeon",
  "Banjo",
  "Mandoline",
  "Ukulele",
  "Harp",
  "Synthesizer",
  "DJ / Producer",
  "Percussie / Slagwerk",
];

const GENRES = [
  "Pop",
  "Rock",
  "Indie",
  "Alternative",
  "Metal",
  "Punk",
  "Jazz",
  "Blues",
  "Soul",
  "R&B / Funk",
  "Klassiek",
  "Kamermuziek",
  "Opera",
  "Folk / Akoestisch",
  "Country",
  "Americana",
  "Electronic / Dance",
  "Hip-hop",
  "Reggae",
  "Latin",
  "World / Fusion",
  "Musical / Theater",
];

const SKILLS = [
  "Optreden (live)",
  "Studio-opnames",
  "Arrangeren",
  "Componeren",
  "Songwriting",
  "Muziektheorie",
  "Lesgeven",
  "Koor / Ensemble",
  "Improviseren",
];

const REGIONS = [
  // Nederland — 12 provincies
  "Drenthe",
  "Flevoland",
  "Friesland",
  "Gelderland",
  "Groningen",
  "Limburg",
  "Noord-Brabant",
  "Noord-Holland",
  "Overijssel",
  "Utrecht",
  "Zeeland",
  "Zuid-Holland",
  // België — gewesten / provincies
  "Antwerpen",
  "Oost-Vlaanderen",
  "West-Vlaanderen",
  "Vlaams-Brabant",
  "Brussel",
  "Henegouwen",
  "Luik",
];

type SeedableCollection = "instruments" | "genres" | "skills" | "regions";

async function seedCollection(
  payload: Awaited<ReturnType<typeof getPayload>>,
  collection: SeedableCollection,
  names: string[]
) {
  const existing = await payload.find({ collection, limit: 1 });
  if (existing.docs.length > 0) {
    console.log(`  ⏭  ${collection}: already seeded, skipping`);
    return;
  }
  for (const name of names) {
    await payload.create({ collection, data: { name } });
  }
  console.log(`  ✅ ${collection}: seeded ${names.length} items`);
}

const payload = await getPayload({ config });
console.log("Seeding taxonomies...");
await seedCollection(payload, "instruments", INSTRUMENTS);
await seedCollection(payload, "genres", GENRES);
await seedCollection(payload, "skills", SKILLS);
await seedCollection(payload, "regions", REGIONS);
console.log("Done.");
process.exit(0);
