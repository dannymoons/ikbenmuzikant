import assert from "node:assert/strict";
import type { Payload } from "payload";

import type { Profile, User } from "@/payload-types";

export type TestContext = { payload: Payload };
export type Tests = Record<string, () => Promise<void>>;

let counter = 0;

/** A verified member with a linked profile, created like register() does. */
export async function createMember(payload: Payload, name: string) {
  const id = ++counter;
  const user = await payload.create({
    collection: "users",
    disableVerificationEmail: true,
    data: {
      name,
      email: `${name.toLowerCase()}-${id}@example.test`,
      password: "test-password-123",
      role: "member",
      _verified: true,
    },
  });
  const profile = await payload.create({
    collection: "profiles",
    data: { name, slug: `${name.toLowerCase()}-${id}`, type: "individual", owner: user.id },
  });
  const linked = await payload.update({
    collection: "users",
    id: user.id,
    data: { profile: profile.id },
    depth: 0,
  });
  return { user: linked as User, profile: profile as Profile };
}

export async function rejects(promise: Promise<unknown>, message: string) {
  await assert.rejects(promise, message);
}

export const asUser = (user: User) => ({ user, overrideAccess: false as const });
