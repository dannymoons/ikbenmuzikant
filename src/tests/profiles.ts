import assert from "node:assert/strict";

import { LISTED_PROFILES } from "@/lib/profiles";
import { createMember, type TestContext, type Tests } from "./helpers";

export async function profileTests({ payload }: TestContext): Promise<Tests> {
  const instrument = await payload.create({
    collection: "instruments",
    data: { name: "Ukelele", slug: "ukelele" },
  });
  const listed = async (id: string) =>
    (
      await payload.count({
        collection: "profiles",
        where: { and: [LISTED_PROFILES, { id: { equals: id } }] },
      })
    ).totalDocs === 1;

  return {
    "an empty profile is not listed": async () => {
      const { profile } = await createMember(payload, "Leeg");
      assert.equal(await listed(profile.id), false);
    },

    "an instrument alone is not enough to be listed": async () => {
      const { profile } = await createMember(payload, "Halfvol");
      await payload.update({ collection: "profiles", id: profile.id, data: { instruments: [instrument.id] } });
      assert.equal(await listed(profile.id), false);
    },

    "an instrument plus a place lists the profile, across separate saves": async () => {
      const { profile } = await createMember(payload, "Vol");
      await payload.update({ collection: "profiles", id: profile.id, data: { instruments: [instrument.id] } });
      await payload.update({ collection: "profiles", id: profile.id, data: { city: "Utrecht" } });
      assert.equal(await listed(profile.id), true);

      await payload.update({ collection: "profiles", id: profile.id, data: { instruments: [] } });
      assert.equal(await listed(profile.id), false, "removing the instrument unlists it");
    },
  };
}
