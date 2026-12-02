/**
 * Integration tests against a real MongoDB, run through the Payload CLI so no
 * test runner dependency is needed:
 *
 *   DATABASE_URI="mongodb://localhost:27027/ikbenmuzikant-test?directConnection=true" pnpm test
 *
 * Every Local API call passes `user` + `overrideAccess: false`, which is exactly
 * what the REST and GraphQL APIs do for a signed-in member.
 */
import assert from "node:assert/strict";
import { getPayload } from "payload";
import config from "@payload-config";

import { accessTests } from "./access";
import { accountTests } from "./accounts";
import type { TestContext } from "./helpers";

const dbName = (process.env.DATABASE_URI ?? "").split("?")[0].split("/").pop() ?? "";
assert.ok(dbName.endsWith("-test"), `Refusing to run: database "${dbName}" must end with -test.`);

const payload = await getPayload({ config });

// Wipe data, keep indexes (they are part of what we test). On a fresh database
// Mongoose builds indexes in the background; a transaction that hits a
// collection mid-build is aborted, so wait for every index first.
for (const collection of Object.keys(payload.collections)) {
  const model = payload.db.collections[collection];
  await model?.ensureIndexes();
  await model?.deleteMany({});
}

const ctx: TestContext = { payload };
const suites = [accessTests, accountTests];

let failed = 0;
let passed = 0;
for (const suite of suites) {
  for (const [name, fn] of Object.entries(await suite(ctx))) {
    try {
      await fn();
      passed++;
      console.log(`  ok   ${name}`);
    } catch (err) {
      failed++;
      console.log(`  FAIL ${name}\n       ${(err as Error).message}`);
    }
  }
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
