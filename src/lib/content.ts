// Mock content for static previews of feed, groups, listings and blog.
import { MEMBERS } from "@/lib/data";

const accents = [
  "bg-[#fe6f61]",
  "bg-[#2781b3]",
  "bg-[#34c79a]",
  "bg-[#fcb900]",
  "bg-[#fe9f5b]",
  "bg-[#2bb6c0]",
];

/* ----------------------------------- Ads --------------------------------- */

export type AdType = "zoekt-muzikant" | "biedt-aan";

export type Ad = {
  id: string;
  slug: string;
  type: AdType;
  title: string;
  instruments: string[];
  genres: string[];
  city: string;
  region: string;
  description: string;
  authorSlug: string;
  authorName: string;
  accent: string;
  createdAt: string;
};

export const ADS: Ad[] = [
  {
    id: "ad1",
    slug: "drummer-gezocht-voor-punkband-breda",
    type: "zoekt-muzikant",
    title: "Drummer gezocht voor punkband",
    instruments: ["Drums"],
    genres: ["Punk", "Rock"],
    city: "Breda",
    region: "Noord-Brabant",
    description:
      "We zijn een driekoppige punkband uit Breda en zoeken een drummer die minstens 1x per week kan repeteren. We hebben eigen nummers en willen richting optredens. Invloeden: Rise Against, Bad Religion, Pennywise. Ervaring is fijn maar niet vereist — drive wel.",
    authorSlug: "simon-de-vries",
    authorName: "Simon de Vries",
    accent: accents[1],
    createdAt: "2026-06-28",
  },
  {
    id: "ad2",
    slug: "toetsenist-gezocht-indie-rock",
    type: "zoekt-muzikant",
    title: "Toetsenist gezocht voor indie-rockband",
    instruments: ["Piano / Keyboard"],
    genres: ["Rock", "Pop"],
    city: "Antwerpen",
    region: "Antwerpen",
    description:
      "Wij zijn De Nachtvlinders, een vierkoppige indie-rockband met Nederlandstalige teksten. We staan regelmatig op podia in Vlaanderen en willen ons geluid uitbreiden met keys. Denk aan synths, piano en sfeerlagen. We repeteren wekelijks in Antwerpen.",
    authorSlug: "de-nachtvlinders",
    authorName: "De Nachtvlinders",
    accent: accents[4],
    createdAt: "2026-06-26",
  },
  {
    id: "ad3",
    slug: "percussionist-voor-zomerfestivals",
    type: "zoekt-muzikant",
    title: "Percussionist voor zomerfestivals",
    instruments: ["Drums"],
    genres: ["R&B / Funk", "Soul", "Latin"],
    city: "Den Haag",
    region: "Zuid-Holland",
    description:
      "Groove Collective zoekt een percussionist (congas, djembé, shaker) voor een reeks zomerfestivals in juli en augustus. Ervaring met latin en funk is een pre. Betaalde gigs.",
    authorSlug: "groove-collective",
    authorName: "Groove Collective",
    accent: accents[2],
    createdAt: "2026-06-25",
  },
  {
    id: "ad4",
    slug: "bassist-beschikbaar-regio-brabant",
    type: "biedt-aan",
    title: "Bassist beschikbaar in regio Brabant",
    instruments: ["Basgitaar"],
    genres: ["R&B / Funk", "Soul", "Pop", "Rock"],
    city: "Eindhoven",
    region: "Noord-Brabant",
    description:
      "8 jaar ervaring, vooral funk en soul. Heb in meerdere coverbands gespeeld en zoek nu een vast project met eigen werk. Kan 1-2x per week repeteren en ben flexibel voor optredens. Slap, fingerstyle, pick — alles.",
    authorSlug: "fleur-de-jong",
    authorName: "Fleur de Jong",
    accent: accents[2],
    createdAt: "2026-06-24",
  },
  {
    id: "ad5",
    slug: "zangeres-zoekt-begeleidingsband",
    type: "biedt-aan",
    title: "Zangeres zoekt begeleidingsband",
    instruments: ["Zang"],
    genres: ["Pop", "Indie", "Folk / Akoestisch"],
    city: "Tilburg",
    region: "Noord-Brabant",
    description:
      "Ik zing pop en singer-songwriter nummers en wil graag live gaan optreden. Zoek een gitarist, bassist en eventueel drummer/cajonist om een klein setje mee op te bouwen. Studio-ervaring aanwezig.",
    authorSlug: "isa-mertens",
    authorName: "Isa Mertens",
    accent: accents[4],
    createdAt: "2026-06-22",
  },
  {
    id: "ad6",
    slug: "saxofonist-beschikbaar-sessiewerk",
    type: "biedt-aan",
    title: "Saxofonist beschikbaar voor sessiewerk",
    instruments: ["Saxofoon", "Dwarsfluit"],
    genres: ["Jazz", "R&B / Funk", "Soul", "Latin"],
    city: "Amsterdam",
    region: "Noord-Holland",
    description:
      "Conservatorium-opgeleid, 18 jaar ervaring. Beschikbaar als invaller en sessiemuzikant voor studio-opnames, live gigs en blazerssecties. Eigen vervoer, professioneel en flexibel.",
    authorSlug: "amir-haddad",
    authorName: "Amir Haddad",
    accent: accents[5],
    createdAt: "2026-06-20",
  },
  {
    id: "ad7",
    slug: "vocalisten-gezocht-voor-beats",
    type: "zoekt-muzikant",
    title: "Vocalisten gezocht voor samenwerkingen",
    instruments: ["Zang"],
    genres: ["Electronic / Dance", "Hip-hop", "Pop"],
    city: "Gent",
    region: "Oost-Vlaanderen",
    description:
      "Producer uit Gent met thuisstudio zoekt zangers en rappers om samen tracks af te werken. Ik maak de beats en productie, jij levert toplijn of vocals. Splits op streaming. Remote samenwerken kan ook.",
    authorSlug: "noah-peeters",
    authorName: "Noah Peeters",
    accent: accents[1],
    createdAt: "2026-06-18",
  },
  {
    id: "ad8",
    slug: "gitarist-voor-folkduo",
    type: "zoekt-muzikant",
    title: "Gitarist/zanger voor folkduo of -trio",
    instruments: ["Gitaar", "Zang"],
    genres: ["Folk / Akoestisch"],
    city: "Groningen",
    region: "Groningen",
    description:
      "Violiste (klassiek geschoold, verliefd op folk) zoekt een gitarist/zanger om samen te spelen in huiskamersfeer en kleine optredens. Denk aan The Lumineers, Andrew Bird. Relaxed maar wel serieus over muziek.",
    authorSlug: "sanne-bakker",
    authorName: "Sanne Bakker",
    accent: accents[0],
    createdAt: "2026-06-15",
  },
];

/* --------------------------------- Groups -------------------------------- */

export type Group = {
  id: string;
  slug: string;
  name: string;
  description: string;
  privacy: "public" | "private";
  members: number;
  posts: number;
  region: string;
  accent: string;
  category: string;
};

export const GROUPS: Group[] = [
  {
    id: "g1",
    slug: "session-musicians-nl",
    name: "Session Musicians NL",
    description:
      "Een netwerk van sessiemuzikanten voor studio- en liveklussen door heel Nederland.",
    privacy: "public",
    members: 312,
    posts: 184,
    region: "Heel NL",
    accent: accents[1],
    category: "Netwerk",
  },
  {
    id: "g2",
    slug: "jazz-jam-amsterdam",
    name: "Jazz Jam Amsterdam",
    description:
      "Wekelijkse jamsessies en aankondigingen voor jazzliefhebbers in de hoofdstad.",
    privacy: "public",
    members: 198,
    posts: 421,
    region: "Noord-Holland",
    accent: accents[5],
    category: "Jamsessies",
  },
  {
    id: "g3",
    slug: "metal-united-be",
    name: "Metal United BE",
    description:
      "Belgische metalbands en -muzikanten die samen optredens en repetities organiseren.",
    privacy: "private",
    members: 87,
    posts: 142,
    region: "Vlaanderen",
    accent: accents[0],
    category: "Genre",
  },
  {
    id: "g4",
    slug: "singer-songwriters",
    name: "Singer-songwriters",
    description:
      "Deel je nummers, krijg feedback en vind co-writers binnen de community.",
    privacy: "public",
    members: 256,
    posts: 309,
    region: "NL & BE",
    accent: accents[3],
    category: "Genre",
  },
  {
    id: "g5",
    slug: "producers-beatmakers",
    name: "Producers & Beatmakers",
    description: "Voor producers die samenwerkingen en vocalisten zoeken.",
    privacy: "public",
    members: 174,
    posts: 233,
    region: "NL & BE",
    accent: accents[2],
    category: "Productie",
  },
  {
    id: "g6",
    slug: "cover-bands-zuid",
    name: "Coverbands Zuid",
    description:
      "Coverbands en losse muzikanten uit Brabant en Limburg die invallers zoeken.",
    privacy: "public",
    members: 121,
    posts: 98,
    region: "Zuid-Nederland",
    accent: accents[4],
    category: "Regio",
  },
];

/* -------------------------------- Listings ------------------------------- */

export type ListingType = "oefenruimtes" | "docenten" | "winkels";

export type Listing = {
  id: string;
  slug: string;
  type: ListingType;
  name: string;
  city: string;
  region: string;
  summary: string;
  description: string;
  rating: number;
  reviews: number;
  price?: string;
  tags: string[];
  accent: string;
};

export const LISTING_TYPE_META: Record<
  ListingType,
  { title: string; singular: string; description: string }
> = {
  oefenruimtes: {
    title: "Oefenruimtes",
    singular: "Oefenruimte",
    description: "Repetitieruimtes om te huren bij jou in de buurt.",
  },
  docenten: {
    title: "Docenten",
    singular: "Docent",
    description: "Muziekdocenten en lessen per instrument.",
  },
  winkels: {
    title: "Muziekwinkels",
    singular: "Muziekwinkel",
    description: "Instrumentenwinkels, reparatie en verhuur.",
  },
};

export const LISTINGS: Listing[] = [
  {
    id: "l1",
    slug: "studio-de-loods",
    type: "oefenruimtes",
    name: "Studio de Loods",
    city: "Rotterdam",
    region: "Zuid-Holland",
    summary: "Vier ingerichte oefenruimtes met backline.",
    description:
      "Professionele repetitieruimtes met drumstel, versterkers en PA. Per uur of in dagdelen te huren, 7 dagen per week bereikbaar.",
    rating: 4.8,
    reviews: 64,
    price: "vanaf € 12 / uur",
    tags: ["Backline", "PA", "24/7"],
    accent: accents[1],
  },
  {
    id: "l2",
    slug: "rehearsal-hub-antwerpen",
    type: "oefenruimtes",
    name: "Rehearsal Hub Antwerpen",
    city: "Antwerpen",
    region: "Antwerpen",
    summary: "Akoestisch behandelde studio's in het centrum.",
    description:
      "Centraal gelegen studio's met goede akoestiek, parkeergelegenheid en een fijne loungeruimte.",
    rating: 4.6,
    reviews: 39,
    price: "vanaf € 14 / uur",
    tags: ["Centrum", "Parkeren", "Lounge"],
    accent: accents[5],
  },
  {
    id: "l3",
    slug: "gitaarles-van-dijk",
    type: "docenten",
    name: "Gitaarles van Dijk",
    city: "Utrecht",
    region: "Utrecht",
    summary: "Privéles gitaar voor alle niveaus.",
    description:
      "Ervaren docent voor akoestische en elektrische gitaar. Les op locatie of online, met focus op jouw eigen muziekstijl.",
    rating: 5.0,
    reviews: 28,
    price: "€ 30 / les",
    tags: ["Gitaar", "Online mogelijk", "Alle niveaus"],
    accent: accents[2],
  },
  {
    id: "l4",
    slug: "zangstudio-clara",
    type: "docenten",
    name: "Zangstudio Clara",
    city: "Gent",
    region: "Oost-Vlaanderen",
    summary: "Zangles pop, jazz en musical.",
    description:
      "Persoonlijke zanglessen met aandacht voor techniek, adem en podiumpresentatie.",
    rating: 4.9,
    reviews: 41,
    price: "€ 35 / les",
    tags: ["Zang", "Techniek", "Podium"],
    accent: accents[3],
  },
  {
    id: "l5",
    slug: "muziekhuis-de-noot",
    type: "winkels",
    name: "Muziekhuis de Noot",
    city: "Eindhoven",
    region: "Noord-Brabant",
    summary: "Instrumenten, snaren en reparatie.",
    description:
      "Brede collectie gitaren, toetsen en blaasinstrumenten. Eigen reparatiewerkplaats en verhuur.",
    rating: 4.7,
    reviews: 112,
    tags: ["Verkoop", "Reparatie", "Verhuur"],
    accent: accents[0],
  },
  {
    id: "l6",
    slug: "drumshop-breda",
    type: "winkels",
    name: "Drumshop Breda",
    city: "Breda",
    region: "Noord-Brabant",
    summary: "Alles voor drummers.",
    description:
      "Gespecialiseerd in drumstellen, cymbals en percussie. Deskundig advies en demo-mogelijkheden.",
    rating: 4.8,
    reviews: 57,
    tags: ["Drums", "Percussie", "Advies"],
    accent: accents[4],
  },
];

/* ---------------------------------- Blog --------------------------------- */

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readingMins: number;
  accent: string;
  body: string[];
};

export const BLOG: BlogPost[] = [
  {
    slug: "een-band-vinden-in-2026",
    title: "Zo vind je in 2026 de juiste band",
    excerpt:
      "Van je profiel optimaliseren tot de eerste repetitie: een praktische gids om muzikanten te vinden die bij je passen.",
    category: "Tips",
    author: "Redactie",
    date: "2026-05-28",
    readingMins: 6,
    accent: accents[1],
    body: [
      "Een band vinden begint bij een duidelijk profiel. Laat zien welke instrumenten je speelt, in welke genres je je thuis voelt en waar je naar op zoek bent.",
      "Wees specifiek over je ambities: wil je wekelijks jammen, een vast project starten of incidenteel invallen? Hoe duidelijker je bent, hoe beter je matches.",
      "Gebruik de filters om muzikanten in jouw regio te vinden en stuur een persoonlijk bericht. Een korte, oprechte introductie werkt beter dan een standaardtekst.",
    ],
  },
  {
    slug: "profiel-dat-opvalt",
    title: "Een profiel dat opvalt: 7 tips",
    excerpt:
      "Je profiel is je visitekaartje. Met deze tips val je positief op bij andere muzikanten.",
    category: "Profiel",
    author: "Redactie",
    date: "2026-04-15",
    readingMins: 4,
    accent: accents[3],
    body: [
      "Voeg media toe. Een paar video's of opnames zeggen meer dan duizend woorden en geven anderen direct een idee van je niveau en stijl.",
      "Vul je vaardigheden en invloeden in. Dit maakt je beter vindbaar en geeft gesprekstof voor een eerste contact.",
      "Houd je beschikbaarheid actueel, zodat mensen weten of het zin heeft om je te benaderen.",
    ],
  },
  {
    slug: "samen-oefenen-tips",
    title: "Samen oefenen: haal meer uit je repetitie",
    excerpt:
      "Een goede repetitie is geen toeval. Zo maak je van je oefentijd echte vooruitgang.",
    category: "Tips",
    author: "Redactie",
    date: "2026-03-02",
    readingMins: 5,
    accent: accents[2],
    body: [
      "Spreek vooraf een doel af voor de repetitie. Werk je aan nieuw materiaal, of richting een optreden?",
      "Neem op. Een simpele telefoonopname laat haarscherp horen wat goed gaat en wat beter kan.",
      "Sluit positief af en plan meteen de volgende sessie in.",
    ],
  },
];

export function getAd(slug: string) {
  return ADS.find((a) => a.slug === slug);
}

export function getListing(slug: string) {
  return LISTINGS.find((l) => l.slug === slug);
}

export function getBlogPost(slug: string) {
  return BLOG.find((b) => b.slug === slug);
}

export function getGroup(slug: string) {
  return GROUPS.find((g) => g.slug === slug);
}

// Reference to members for cross-linking in previews.
export const FEATURED_MEMBERS = MEMBERS.slice(0, 4);
