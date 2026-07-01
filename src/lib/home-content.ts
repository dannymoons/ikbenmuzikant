import {
  Building2,
  GraduationCap,
  Store,
  Users,
  Music,
  Mic2,
  MessageCircle,
  UserPlus,
  Search,
  HeartHandshake,
} from "lucide-react";

export const platformStory = {
  badge: "Ons verhaal",
  title: "Samen muziek maken begint met elkaar vinden",
  paragraphs: [
    {
      id: "origin",
      text: "ik ben muzikant ontstond uit een simpele frustratie: goede muzikanten vinden in je eigen regio is verrassend lastig. Of je nu een drummer zoekt voor je band, een zangeres voor een studiosessie of gewoon mensen om mee te jammen — de juiste match maakt het verschil.",
    },
    {
      id: "mission",
      text: "Daarom bouwden we één plek waar muzikanten in Nederland en België een compleet profiel maken, elkaar vinden op instrument, genre, ervaring en locatie, en direct contact leggen. Geen ruis, gewoon muziek.",
    },
  ],
  cta: { label: "Lees het volledige verhaal", href: "/het-verhaal" },
} as const;

export const listingsSection = {
  title: "Meer dan alleen muzikanten",
  subtitle: "Ontdek oefenruimtes, docenten en muziekwinkels in jouw regio.",
} as const;

export const homeStats = [
  { label: "Muzikanten", value: 3200, suffix: "+", icon: Users },
  { label: "Genres", value: 17, suffix: "", icon: Music },
  { label: "Steden", value: 240, suffix: "+", icon: Mic2 },
  { label: "Berichten p/m", value: 8500, suffix: "", icon: MessageCircle },
] as const;

export const homeSteps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Schrijf je gratis in",
    body: "Maak binnen 2 minuten een profiel aan. Vul je instrumenten, genres en ervaring in en je staat op de kaart.",
  },
  {
    icon: Search,
    step: "02",
    title: "Vind je muzikale match",
    body: "Zoek en filter op instrument, genre, ervaring, locatie en meer. Vind precies de muzikant die je zoekt.",
  },
  {
    icon: HeartHandshake,
    step: "03",
    title: "Speel samen op het podium",
    body: "Stuur een bericht, leg connecties en werk samen toe naar repetities, opnames en shows.",
  },
] as const;

export const listingTypes = [
  {
    icon: Building2,
    title: "Oefenruimtes",
    body: "Vind en boek repetitieruimtes bij jou in de buurt.",
    href: "/listings/oefenruimtes",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: GraduationCap,
    title: "Docenten",
    body: "Op zoek naar muziekles? Ontdek docenten per instrument.",
    href: "/listings/docenten",
    color: "from-accent/40 to-accent/10",
  },
  {
    icon: Store,
    title: "Muziekwinkels",
    body: "Lokale instrumentenwinkels en reparateurs op een rij.",
    href: "/listings/winkels",
    color: "from-brand-blue/20 to-brand-blue/5",
  },
] as const;

export const popularInstruments = [
  { name: "Gitaar", emoji: "🎸" },
  { name: "Drums", emoji: "🥁" },
  { name: "Zang", emoji: "🎤" },
  { name: "Toetsen / Piano", emoji: "🎹" },
  { name: "Basgitaar", emoji: "🎸" },
  { name: "Saxofoon", emoji: "🎷" },
  { name: "Viool", emoji: "🎻" },
  { name: "DJ / Producer", emoji: "🎧" },
] as const;

export const matchPrompts = [
  {
    question: "Ik zoek een...",
    answers: ["Gitarist", "Drummer", "Zanger(es)", "Bassist", "Toetsenist"],
  },
  {
    question: "Voor het genre...",
    answers: ["Rock", "Jazz", "Pop", "Folk", "Electronic", "Blues"],
  },
  {
    question: "In de regio...",
    answers: [
      "Noord-Holland",
      "Zuid-Holland",
      "Utrecht",
      "Noord-Brabant",
      "Gelderland",
    ],
  },
] as const;

