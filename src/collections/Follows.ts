import type { CollectionConfig } from "payload";

import { authenticated, adminOrUserIn, setUserOnCreate } from "@/access";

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
    beforeChange: [setUserOnCreate("follower")],
  },
  // The unique index is the guarantee against double follows. No read-then-write
  // hook: it raced, and querying inside the create transaction aborted it.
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
