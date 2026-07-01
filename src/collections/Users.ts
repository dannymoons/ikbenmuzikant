import type { CollectionConfig } from "payload";

import { anyone, isAdmin, isAdminOrSelf, isAdminFieldLevel } from "@/access";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Gebruiker", plural: "Gebruikers" },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "email", "role"],
    group: "Community",
  },
  auth: {
    tokenExpiration: 60 * 60 * 24 * 7,
    verify: Boolean(process.env.RESEND_API_KEY),
    maxLoginAttempts: 5,
    lockTime: 1000 * 60 * 10,
  },
  access: {
    read: anyone,
    create: anyone, // public sign-up
    update: isAdminOrSelf,
    delete: isAdmin,
    admin: ({ req: { user } }) => user?.role === "admin",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      label: "Naam",
    },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "member",
      options: [
        { label: "Lid", value: "member" },
        { label: "Pro", value: "pro" },
        { label: "Beheerder", value: "admin" },
      ],
      access: {
        // Only admins can set/change roles.
        create: isAdminFieldLevel,
        update: isAdminFieldLevel,
      },
      admin: { position: "sidebar" },
    },
    {
      name: "profile",
      type: "relationship",
      relationTo: "profiles",
      hasMany: false,
      admin: {
        position: "sidebar",
        description: "Het publieke muzikantenprofiel van deze gebruiker.",
      },
    },
    {
      name: "subscription",
      type: "group",
      admin: {
        position: "sidebar",
        description: "Toekomstbestendig voor betaalde Pro-abonnementen.",
      },
      fields: [
        {
          name: "status",
          type: "select",
          defaultValue: "none",
          options: [
            { label: "Geen", value: "none" },
            { label: "Actief", value: "active" },
            { label: "Verlopen", value: "expired" },
          ],
        },
        { name: "plan", type: "text" },
        { name: "provider", type: "text" },
        { name: "renewsAt", type: "date" },
      ],
    },
  ],
};
