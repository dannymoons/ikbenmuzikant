/**
 * Seeds taxonomies and optional test accounts. Idempotent: safe to re-run.
 *
 *   pnpm seed
 *   SEED_USERS="you@example.com:admin,friend@example.com" pnpm seed
 *
 * Test accounts get a random password that is never printed. Use
 * "wachtwoord vergeten" on the site to set your own. Refuses to run against a
 * database named `test` (the old prod default) unless SEED_ALLOW_ANY_DB=1.
 */
import { randomBytes } from "node:crypto";
import { getPayload } from "payload";
import config from "@payload-config";

import { GENRES, INSTRUMENTS, REGIONS } from "@/lib/data";
import { slugify } from "@/collections/taxonomies";

const SKILLS = [
  "Improvisatie",
  "Songwriting",
  "Bladmuziek lezen",
  "Arrangeren",
  "Live ervaring",
  "Studio",
  "Productie",
  "Lesgeven",
];

const BELGIAN_REGIONS = new Set([
  "Antwerpen",
  "Oost-Vlaanderen",
  "West-Vlaanderen",
  "Vlaams-Brabant",
  "Limburg (BE)",
  "Brussel",
]);

type TaxonomySlug = "instruments" | "genres" | "skills" | "regions";

function databaseName(uri: string): string {
  const path = uri.split("?")[0].replace(/^mongodb(\+srv)?:\/\/[^/]+\/?/, "");
  return path || "test";
}

const uri = process.env.DATABASE_URI ?? "";
if (databaseName(uri) === "test" && process.env.SEED_ALLOW_ANY_DB !== "1") {
  throw new Error(
    "DATABASE_URI points at the `test` database. Add a database name (e.g. /dev) or set SEED_ALLOW_ANY_DB=1."
  );
}

const payload = await getPayload({ config });

async function upsertTaxonomy(collection: TaxonomySlug, name: string, extra = {}) {
  const slug = slugify(name);
  const found = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    limit: 1,
  });
  if (found.docs[0]) return false;
  await payload.create({ collection, data: { name, slug, ...extra } });
  return true;
}

let created = 0;
for (const name of INSTRUMENTS) created += Number(await upsertTaxonomy("instruments", name));
for (const name of GENRES) created += Number(await upsertTaxonomy("genres", name));
for (const name of SKILLS) created += Number(await upsertTaxonomy("skills", name));
for (const name of REGIONS) {
  const country = BELGIAN_REGIONS.has(name) ? "BE" : "NL";
  created += Number(await upsertTaxonomy("regions", name, { country }));
}
payload.logger.info(`Taxonomies: ${created} created.`);

const seedUsers = (process.env.SEED_USERS ?? "")
  .split(",")
  .map((entry) => entry.trim())
  .filter(Boolean)
  .map((entry) => {
    const [email, role = "member"] = entry.split(":");
    return { email: email.toLowerCase(), role: role as "member" | "admin" };
  });

for (const { email, role } of seedUsers) {
  const existing = await payload.find({
    collection: "users",
    where: { email: { equals: email } },
    limit: 1,
  });
  if (existing.docs[0]) {
    payload.logger.info(`User exists, skipped: ${email}`);
    continue;
  }

  const name = email.split("@")[0];
  const user = await payload.create({
    collection: "users",
    disableVerificationEmail: true,
    data: {
      name,
      email,
      role,
      password: randomBytes(24).toString("base64url"),
      _verified: true,
    },
  });

  const profile = await payload.create({
    collection: "profiles",
    data: {
      name,
      slug: `${slugify(name)}-${user.id.toString().slice(-4)}`,
      type: "individual",
      owner: user.id,
      available: true,
    },
  });

  await payload.update({
    collection: "users",
    id: user.id,
    data: { profile: profile.id },
  });
  payload.logger.info(`User created: ${email} (${role})`);
}

process.exit(0);
