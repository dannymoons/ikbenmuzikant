import assert from "node:assert/strict";

import { createMemberAccount } from "@/lib/accounts";
import { rejects, type TestContext, type Tests } from "./helpers";

export async function accountTests({ payload }: TestContext): Promise<Tests> {
  return {
    "sign-up creates a user and a linked profile": async () => {
      const { user, profile } = await createMemberAccount(payload, {
        name: "Carla Conga",
        email: "carla@example.test",
        password: "test-password-123",
        type: "individual",
      });
      assert.equal(user.profile, profile.id);
      assert.equal(typeof profile.owner === "object" ? profile.owner?.id : profile.owner, user.id);
      assert.equal(profile.slug, "carla-conga");
    },

    "a duplicate name gets a unique profile slug": async () => {
      const { profile } = await createMemberAccount(payload, {
        name: "Carla Conga",
        email: "carla2@example.test",
        password: "test-password-123",
        type: "band",
      });
      assert.match(profile.slug ?? "", /^carla-conga-[a-f0-9]{4}$/);
    },

    "a failed sign-up leaves no orphan user behind": async () => {
      await rejects(
        createMemberAccount(payload, {
          name: "Orphan",
          email: "orphan@example.test",
          password: "test-password-123",
          // An invalid profile type makes the second write fail.
          type: "orchestra" as "band",
        }),
        "invalid profile type should fail"
      );
      const users = await payload.count({
        collection: "users",
        where: { email: { equals: "orphan@example.test" } },
      });
      assert.equal(users.totalDocs, 0);
    },
  };
}
