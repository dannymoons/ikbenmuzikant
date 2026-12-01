import type { CollectionConfig, CollectionBeforeChangeHook } from "payload";

import { authenticated, adminOrUserIn, setUserOnCreate } from "@/access";

const preventDuplicateFollow: CollectionBeforeChangeHook = async ({
  data,
  req,
  operation,
}) => {
  if (operation !== "create") return data;

  const existing = await req.payload.find({
    collection: "follows",
    where: {
      and: [
        { follower: { equals: data?.follower } },
        { following: { equals: data?.following } },
      ],
    },
    limit: 1,
    req,
  });

  if (existing.docs.length > 0) {
    const { APIError } = await import("payload");
    throw new APIError("Je volgt dit profiel al.", 409);
  }

  return data;
};

export const Follows: CollectionConfig = {
  slug: "follows",
  labels: { singular: "Volg-relatie", plural: "Volg-relaties" },
  admin: {
    useAsTitle: "id",
    defaultColumns: ["follower", "following", "createdAt"],
    group: "Community",
  },
  access: {
    read: authenticated,
    create: authenticated,
    update: () => false,
    delete: adminOrUserIn("follower"),
  },
  hooks: {
    beforeChange: [setUserOnCreate("follower"), preventDuplicateFollow],
  },
  // The database, not the hook, is the guarantee against double follows.
  indexes: [{ fields: ["follower", "following"], unique: true }],
  fields: [
    {
      name: "follower",
      type: "relationship",
      relationTo: "users",
      required: true,
      index: true,
      label: "Volger",
    },
    {
      name: "following",
      type: "relationship",
      relationTo: "profiles",
      required: true,
      index: true,
      label: "Volgt",
    },
  ],
  timestamps: true,
};
