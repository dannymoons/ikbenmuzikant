/**
 * Single source of truth for taxonomy names.
 * Imported by both src/seed.ts and src/lib/data.ts so the two stay in sync.
 */

export const SEED_INSTRUMENTS = [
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
] as const;

export const SEED_GENRES = [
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
] as const;

export const SEED_SKILLS = [
  "Optreden (live)",
  "Studio-opnames",
  "Arrangeren",
  "Componeren",
  "Songwriting",
  "Muziektheorie",
  "Lesgeven",
  "Koor / Ensemble",
  "Improviseren",
] as const;

export const SEED_REGIONS = [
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
] as const;
