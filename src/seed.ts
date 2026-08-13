import { getPayload } from "payload";
import config from "./payload.config";
import {
  SEED_INSTRUMENTS,
  SEED_GENRES,
  SEED_SKILLS,
  SEED_REGIONS,
} from "./lib/taxonomy-constants";

const INSTRUMENTS = SEED_INSTRUMENTS;
const GENRES = SEED_GENRES;
const SKILLS = SEED_SKILLS;
const REGIONS = SEED_REGIONS;

type SeedableCollection = "instruments" | "genres" | "skills" | "regions";

async function seedCollection(
  payload: Awaited<ReturnType<typeof getPayload>>,
  collection: SeedableCollection,
  names: readonly string[]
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

async function main() {
  const payload = await getPayload({ config });
  console.log("Seeding taxonomies...");
  await seedCollection(payload, "instruments", INSTRUMENTS);
  await seedCollection(payload, "genres", GENRES);
  await seedCollection(payload, "skills", SKILLS);
  await seedCollection(payload, "regions", REGIONS);
  console.log("Done.");
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
