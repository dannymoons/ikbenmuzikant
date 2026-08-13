// Mock data for the static preview. In phase 2 this is replaced by Payload/Postgres.

export type MusicianType = "individual" | "band";
export type Gender = "man" | "vrouw" | "anders";

export type Member = {
  id: string;
  slug: string;
  name: string;
  type: MusicianType;
  gender: Gender;
  city: string;
  region: string;
  country: "NL" | "BE";
  instruments: string[];
  genres: string[];
  experienceYears: number;
  isPro: boolean;
  available: boolean;
  tagline: string;
  bio: string;
  skills: string[];
  lookingFor: string;
  influences: string[];
  videos: { title: string; youtubeId: string }[];
  socials: { label: string; href: string }[];
  joinedAt: string;
  lastActive: string;
  friendsCount: number;
  accent: string;
  avatar?: string;
};

export const INSTRUMENTS = [
  "Zang",
  "Gitaar",
  "Basgitaar",
  "Drums",
  "Toetsen / Piano",
  "Viool",
  "Cello",
  "Saxofoon",
  "Trompet",
  "Dwarsfluit",
  "Mondharmonica",
  "DJ / Producer",
] as const;

export const GENRES = [
  "Akoestisch",
  "Blues",
  "Folk",
  "Funk",
  "Jazz",
  "Klassiek",
  "Latin",
  "Metal",
  "Pop",
  "Prog. Rock",
  "Punk",
  "Reggae",
  "Rock",
  "Singer-songwriter",
  "Soul",
  "Electronic",
  "Hiphop",
] as const;

export const REGIONS = [
  // Nederland
  "Groningen",
  "Friesland",
  "Drenthe",
  "Overijssel",
  "Flevoland",
  "Gelderland",
  "Utrecht",
  "Noord-Holland",
  "Zuid-Holland",
  "Zeeland",
  "Noord-Brabant",
  "Limburg (NL)",
  // België
  "Antwerpen",
  "Oost-Vlaanderen",
  "West-Vlaanderen",
  "Vlaams-Brabant",
  "Limburg (BE)",
  "Brussel",
] as const;

export const EXPERIENCE_OPTIONS = [
  { label: "Beginner (0-2 jaar)", value: "0-2", min: 0, max: 2 },
  { label: "Gevorderd (3-5 jaar)", value: "3-5", min: 3, max: 5 },
  { label: "Ervaren (6-10 jaar)", value: "6-10", min: 6, max: 10 },
  { label: "Pro (10+ jaar)", value: "10+", min: 10, max: 99 },
] as const;

export const GENDER_OPTIONS: { label: string; value: Gender }[] = [
  { label: "Man", value: "man" },
  { label: "Vrouw", value: "vrouw" },
  { label: "Anders", value: "anders" },
];

export const TYPE_OPTIONS: { label: string; value: MusicianType }[] = [
  { label: "Individuele muzikant", value: "individual" },
  { label: "Band / groep", value: "band" },
];

// Brand-aligned flat accent colors (coral / aqua / blue family).
const colors = [
  "bg-[#fe6f61]",
  "bg-[#2781b3]",
  "bg-[#34c79a]",
  "bg-[#fcb900]",
  "bg-[#fe9f5b]",
  "bg-[#2bb6c0]",
];

export const MEMBERS: Member[] = [
  {
    id: "1",
    slug: "edwin-hellendoorn",
    name: "Edwin Hellendoorn",
    type: "individual",
    gender: "man",
    city: "Rotterdam",
    region: "Zuid-Holland",
    country: "NL",
    instruments: ["Gitaar", "Zang"],
    genres: ["Akoestisch", "Folk", "Jazz", "Klassiek", "Latin"],
    experienceYears: 14,
    isPro: true,
    available: true,
    tagline: "Akoestische gitarist met een zwak voor jazz en latin.",
    bio: "Al ruim 14 jaar speel ik gitaar in allerlei bezettingen, van intieme akoestische sets tot fingerstyle jazz. Ik zoek muzikanten om een vast project mee op te bouwen en regelmatig op te treden in de regio Rotterdam.",
    skills: ["Fingerstyle", "Improvisatie", "Bladmuziek lezen", "Songwriting"],
    lookingFor: "Een zanger(es) en percussionist voor een akoestisch trio.",
    influences: ["Antonio Carlos Jobim", "Pat Metheny", "Tommy Emmanuel"],
    videos: [
      { title: "Live @ Bird Rotterdam", youtubeId: "5qap5aO4i9A" },
      { title: "Fingerstyle sessie", youtubeId: "DWcJFNfaw9c" },
    ],
    socials: [
      { label: "Instagram", href: "#" },
      { label: "YouTube", href: "#" },
    ],
    joinedAt: "2024-09-12",
    lastActive: "2 uur geleden",
    friendsCount: 48,
    accent: colors[0],
  },
  {
    id: "2",
    slug: "simon-de-vries",
    name: "Simon de Vries",
    type: "individual",
    gender: "man",
    city: "Breda",
    region: "Noord-Brabant",
    country: "NL",
    instruments: ["Gitaar", "Mondharmonica", "Zang"],
    genres: ["Akoestisch", "Blues", "Pop", "Prog. Rock", "Rock"],
    experienceYears: 9,
    isPro: false,
    available: true,
    tagline: "Singer-songwriter & bluesgitarist uit Breda.",
    bio: "Ik schrijf eigen nummers met een bluesy randje en speel daarnaast graag covers. Op zoek naar een ritmesectie om mee te jammen en richting podium te werken.",
    skills: ["Slide gitaar", "Songwriting", "Zang", "Mondharmonica"],
    lookingFor: "Drummer en bassist in de regio West-Brabant.",
    influences: ["John Mayer", "The Black Keys", "Jeff Buckley"],
    videos: [{ title: "Eigen werk - demo", youtubeId: "5qap5aO4i9A" }],
    socials: [{ label: "Instagram", href: "#" }],
    joinedAt: "2025-01-03",
    lastActive: "gisteren",
    friendsCount: 21,
    accent: colors[1],
  },
  {
    id: "3",
    slug: "quinten-jansen",
    name: "Quinten Jansen",
    type: "individual",
    gender: "man",
    city: "Ede",
    region: "Gelderland",
    country: "NL",
    instruments: ["Drums"],
    genres: ["Rock", "Metal", "Punk"],
    experienceYears: 6,
    isPro: false,
    available: true,
    tagline: "Drummer die houdt van stevige gitaren.",
    bio: "Drummen is mijn uitlaatklep. Ik repeteer wekelijks en zoek een band die net zo gretig is. Geen 9-tot-5 muzikant, wel serieus over geluid en groove.",
    skills: ["Double bass", "Blast beats", "Click track", "Live ervaring"],
    lookingFor: "Een metal- of punkband met ambitie.",
    influences: ["Tool", "Gojira", "Rise Against"],
    videos: [{ title: "Drumcam - repetitie", youtubeId: "DWcJFNfaw9c" }],
    socials: [],
    joinedAt: "2025-02-20",
    lastActive: "3 dagen geleden",
    friendsCount: 12,
    accent: colors[2],
  },
  {
    id: "4",
    slug: "lotte-vermeer",
    name: "Lotte Vermeer",
    type: "individual",
    gender: "vrouw",
    city: "Utrecht",
    region: "Utrecht",
    country: "NL",
    instruments: ["Zang", "Toetsen / Piano"],
    genres: ["Pop", "Soul", "Singer-songwriter"],
    experienceYears: 11,
    isPro: true,
    available: false,
    tagline: "Soulvolle zangeres en pianiste.",
    bio: "Professioneel actief als zangeres en pianiste. Ik geef workshops en zoek incidenteel sessiemuzikanten voor studio-opnames.",
    skills: ["Lead vocals", "Harmonievorming", "Pianobegeleiding", "Studio"],
    lookingFor: "Sessiemuzikanten voor opnames in Utrecht.",
    influences: ["Alicia Keys", "Lianne La Havas", "Norah Jones"],
    videos: [{ title: "Studio sessie", youtubeId: "5qap5aO4i9A" }],
    socials: [
      { label: "Website", href: "#" },
      { label: "Spotify", href: "#" },
    ],
    joinedAt: "2024-06-18",
    lastActive: "1 week geleden",
    friendsCount: 96,
    accent: colors[3],
  },
  {
    id: "5",
    slug: "de-nachtvlinders",
    name: "De Nachtvlinders",
    type: "band",
    gender: "anders",
    city: "Antwerpen",
    region: "Antwerpen",
    country: "BE",
    instruments: ["Gitaar", "Basgitaar", "Drums", "Zang"],
    genres: ["Rock", "Pop", "Punk"],
    experienceYears: 7,
    isPro: true,
    available: true,
    tagline: "Vierkoppige indie-rockband uit Antwerpen.",
    bio: "Wij spelen energieke indie-rock met Nederlandstalige teksten. We staan regelmatig op podia in Vlaanderen en zoeken een toetsenist om ons geluid uit te breiden.",
    skills: ["Eigen repertoire", "Live ervaring", "Boekingen", "Promo"],
    lookingFor: "Een toetsenist die mee wil toeren.",
    influences: ["Arctic Monkeys", "Balthazar", "Editors"],
    videos: [{ title: "Officiële videoclip", youtubeId: "DWcJFNfaw9c" }],
    socials: [
      { label: "Instagram", href: "#" },
      { label: "Bandcamp", href: "#" },
    ],
    joinedAt: "2024-11-30",
    lastActive: "vandaag",
    friendsCount: 134,
    accent: colors[4],
  },
  {
    id: "6",
    slug: "amir-haddad",
    name: "Amir Haddad",
    type: "individual",
    gender: "man",
    city: "Amsterdam",
    region: "Noord-Holland",
    country: "NL",
    instruments: ["Saxofoon", "Dwarsfluit"],
    genres: ["Jazz", "Funk", "Latin", "Soul"],
    experienceYears: 18,
    isPro: true,
    available: true,
    tagline: "Saxofonist voor jazz, funk en alles ertussenin.",
    bio: "Conservatorium-opgeleide saxofonist. Ik speel in meerdere ensembles en ben beschikbaar als invaller en sessiemuzikant. Altijd op zoek naar een goede groove.",
    skills: ["Improvisatie", "Arrangeren", "Blazerssecties", "Lesgeven"],
    lookingFor: "Funk- of soulband met blazerssectie.",
    influences: ["Michael Brecker", "Maceo Parker", "Kamasi Washington"],
    videos: [{ title: "Jazzcafé live", youtubeId: "5qap5aO4i9A" }],
    socials: [{ label: "YouTube", href: "#" }],
    joinedAt: "2023-12-01",
    lastActive: "5 uur geleden",
    friendsCount: 210,
    accent: colors[5],
  },
  {
    id: "7",
    slug: "sanne-bakker",
    name: "Sanne Bakker",
    type: "individual",
    gender: "vrouw",
    city: "Groningen",
    region: "Groningen",
    country: "NL",
    instruments: ["Viool", "Zang"],
    genres: ["Folk", "Akoestisch", "Klassiek"],
    experienceYears: 4,
    isPro: false,
    available: true,
    tagline: "Violiste met een hart voor folk.",
    bio: "Klassiek geschoold maar verliefd op folk en singer-songwriter muziek. Ik zoek mensen om mee te spelen in een huiskamersfeer en kleine optredens.",
    skills: ["Bladmuziek", "Improvisatie", "Tweede stem"],
    lookingFor: "Gitarist/zanger voor een folkduo of -trio.",
    influences: ["The Lumineers", "Andrew Bird", "Agnes Obel"],
    videos: [],
    socials: [{ label: "Instagram", href: "#" }],
    joinedAt: "2025-03-09",
    lastActive: "2 dagen geleden",
    friendsCount: 8,
    accent: colors[0],
  },
  {
    id: "8",
    slug: "noah-peeters",
    name: "Noah Peeters",
    type: "individual",
    gender: "man",
    city: "Gent",
    region: "Oost-Vlaanderen",
    country: "BE",
    instruments: ["DJ / Producer", "Toetsen / Piano"],
    genres: ["Electronic", "Hiphop", "Pop"],
    experienceYears: 5,
    isPro: false,
    available: true,
    tagline: "Producer & beatmaker uit Gent.",
    bio: "Ik maak beats en produceer tracks in mijn thuisstudio. Op zoek naar zangers en rappers om samen nummers af te werken en uit te brengen.",
    skills: ["Productie", "Mixen", "Sounddesign", "Topline"],
    lookingFor: "Vocalisten en topliners voor samenwerkingen.",
    influences: ["FKJ", "Flume", "Disclosure"],
    videos: [{ title: "Beat tape vol. 1", youtubeId: "DWcJFNfaw9c" }],
    socials: [
      { label: "SoundCloud", href: "#" },
      { label: "Spotify", href: "#" },
    ],
    joinedAt: "2025-01-22",
    lastActive: "vandaag",
    friendsCount: 33,
    accent: colors[1],
  },
  {
    id: "9",
    slug: "fleur-de-jong",
    name: "Fleur de Jong",
    type: "individual",
    gender: "vrouw",
    city: "Eindhoven",
    region: "Noord-Brabant",
    country: "NL",
    instruments: ["Basgitaar"],
    genres: ["Funk", "Soul", "Pop", "Rock"],
    experienceYears: 8,
    isPro: false,
    available: true,
    tagline: "Bassist met een dikke groove.",
    bio: "De groove is mijn ding. Ik heb in meerdere coverbands gespeeld en zoek nu een vast project, het liefst met eigen werk richting funk en soul.",
    skills: ["Slap bass", "Gehoorspel", "Backing vocals"],
    lookingFor: "Funk/soul project met ambitie in Brabant.",
    influences: ["Pino Palladino", "Marcus Miller", "Thundercat"],
    videos: [],
    socials: [{ label: "Instagram", href: "#" }],
    joinedAt: "2024-08-14",
    lastActive: "4 dagen geleden",
    friendsCount: 41,
    accent: colors[2],
  },
  {
    id: "10",
    slug: "thomas-willems",
    name: "Thomas Willems",
    type: "individual",
    gender: "man",
    city: "Brussel",
    region: "Brussel",
    country: "BE",
    instruments: ["Toetsen / Piano", "Zang"],
    genres: ["Jazz", "Soul", "Klassiek"],
    experienceYears: 22,
    isPro: true,
    available: false,
    tagline: "Pianist en arrangeur, 20+ jaar ervaring.",
    bio: "Professioneel pianist, begeleider en arrangeur. Beschikbaar voor opnames, theaterproducties en als muzikaal leider.",
    skills: ["Arrangeren", "Begeleiding", "Muzikale leiding", "Compositie"],
    lookingFor: "Boeiende studio- en theaterprojecten.",
    influences: ["Bill Evans", "Robert Glasper", "Herbie Hancock"],
    videos: [{ title: "Solo piano", youtubeId: "5qap5aO4i9A" }],
    socials: [{ label: "Website", href: "#" }],
    joinedAt: "2023-05-02",
    lastActive: "1 week geleden",
    friendsCount: 178,
    accent: colors[3],
  },
  {
    id: "11",
    slug: "isa-mertens",
    name: "Isa Mertens",
    type: "individual",
    gender: "vrouw",
    city: "Tilburg",
    region: "Noord-Brabant",
    country: "NL",
    instruments: ["Zang"],
    genres: ["Pop", "Singer-songwriter", "Akoestisch"],
    experienceYears: 3,
    isPro: false,
    available: true,
    tagline: "Zangeres op zoek naar een band.",
    bio: "Ik zing graag pop en singer-songwriter nummers. Heb wat studio-ervaring en wil nu live gaan spelen met een vaste band.",
    skills: ["Lead vocals", "Tekstschrijven"],
    lookingFor: "Begeleidingsband voor optredens.",
    influences: ["Dotan", "Birdy", "Maggie Rogers"],
    videos: [],
    socials: [{ label: "TikTok", href: "#" }],
    joinedAt: "2025-04-01",
    lastActive: "gisteren",
    friendsCount: 5,
    accent: colors[4],
  },
  {
    id: "12",
    slug: "groove-collective",
    name: "Groove Collective",
    type: "band",
    gender: "anders",
    city: "Den Haag",
    region: "Zuid-Holland",
    country: "NL",
    instruments: ["Trompet", "Saxofoon", "Basgitaar", "Drums", "Toetsen / Piano"],
    genres: ["Funk", "Soul", "Jazz", "Latin"],
    experienceYears: 10,
    isPro: true,
    available: true,
    tagline: "Funk- en soulcollectief met blazers.",
    bio: "Wij zijn een los-vast collectief van ervaren muzikanten dat funk, soul en latin speelt op feesten en festivals. We breiden onze pool van muzikanten graag uit.",
    skills: ["Blazerssectie", "Dansbaar repertoire", "Bruiloften", "Festivals"],
    lookingFor: "Zangers en percussionisten voor invalbeurten.",
    influences: ["Jamiroquai", "Cory Wong", "Tower of Power"],
    videos: [{ title: "Festival aftermovie", youtubeId: "DWcJFNfaw9c" }],
    socials: [
      { label: "Instagram", href: "#" },
      { label: "Website", href: "#" },
    ],
    joinedAt: "2024-02-11",
    lastActive: "vandaag",
    friendsCount: 152,
    accent: colors[5],
  },
];

export function getMember(slug: string): Member | undefined {
  return MEMBERS.find((m) => m.slug === slug);
}

export function initials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function experienceLabel(years: number): string {
  if (years <= 2) return "Beginner";
  if (years <= 5) return "Gevorderd";
  if (years <= 10) return "Ervaren";
  return "Pro";
}
