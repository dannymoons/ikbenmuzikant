// Server-only account helpers (not "use server": never callable from the browser).
import {
  commitTransaction,
  createLocalReq,
  initTransaction,
  killTransaction,
  type Payload,
} from "payload";

import type { Profile, User } from "@/payload-types";
import { slugify } from "@/collections/taxonomies";

export type NewMember = {
  name: string;
  email: string;
  password: string;
  type: Profile["type"];
};

/**
 * Creates a user, their profile, and the link between them in one MongoDB
 * transaction. If any step fails, nothing is stored, so a failed sign-up can
 * be retried with the same email address.
 */
export async function createMemberAccount(
  payload: Payload,
  input: NewMember
): Promise<{ user: User; profile: Profile }> {
  const req = await createLocalReq({}, payload);
  const ownsTransaction = await initTransaction(req);

  try {
    const user = await payload.create({
      collection: "users",
      data: { name: input.name, email: input.email, password: input.password, role: "member" },
      req,
    });

    const base = slugify(input.name) || "muzikant";
    const taken = await payload.count({
      collection: "profiles",
      where: { slug: { equals: base } },
      req,
    });
    const slug = taken.totalDocs > 0 ? `${base}-${user.id.slice(-4)}` : base;

    const profile = await payload.create({
      collection: "profiles",
      data: { name: input.name, slug, type: input.type, owner: user.id, available: true },
      req,
    });

    const linked = await payload.update({
      collection: "users",
      id: user.id,
      data: { profile: profile.id },
      depth: 0,
      req,
    });

    if (ownsTransaction) await commitTransaction(req);
    return { user: linked, profile };
  } catch (err) {
    await killTransaction(req);
    throw err;
  }
}
