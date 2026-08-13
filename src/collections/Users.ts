import type { CollectionConfig } from "payload";

import { anyone, isAdmin, isAdminOrSelf, isAdminFieldLevel } from "@/access";

const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000";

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
    verify: process.env.RESEND_API_KEY
      ? {
          generateEmailHTML: ({ token, user }) => {
            const url = `${BASE_URL}/verificatie?token=${token}`;
            return `
              <h1>Bevestig je e-mailadres</h1>
              <p>Hoi ${(user as { name?: string }).name ?? ""},</p>
              <p>Klik op de link hieronder om je e-mailadres te bevestigen:</p>
              <p><a href="${url}">${url}</a></p>
              <p>Deze link is 24 uur geldig.</p>
            `;
          },
          generateEmailSubject: () =>
            "Bevestig je e-mailadres — ik ben muzikant",
        }
      : false,
    maxLoginAttempts: 5,
    lockTime: 1000 * 60 * 10,
    forgotPassword: {
      generateEmailHTML: (args) => {
        const token = args?.token ?? "";
        const user = args?.user as { name?: string } | undefined;
        const url = `${BASE_URL}/wachtwoord-resetten?token=${token}`;
        return `
          <h1>Wachtwoord resetten</h1>
          <p>Hoi ${user?.name ?? ""},</p>
          <p>Je hebt een verzoek ingediend om je wachtwoord te resetten. Klik op de link hieronder:</p>
          <p><a href="${url}">${url}</a></p>
          <p>Deze link is 1 uur geldig. Heb je dit niet aangevraagd? Negeer deze e-mail.</p>
        `;
      },
      generateEmailSubject: () =>
        "Wachtwoord resetten — ik ben muzikant",
    },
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
