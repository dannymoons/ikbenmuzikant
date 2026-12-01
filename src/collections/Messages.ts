import type { CollectionConfig } from "payload";

import { authenticated, isAdmin, setUserOnCreate } from "@/access";

export const Messages: CollectionConfig = {
  slug: "messages",
  labels: { singular: "Bericht", plural: "Berichten" },
  admin: {
    useAsTitle: "subject",
    defaultColumns: ["sender", "recipient", "subject", "createdAt"],
    group: "Community",
  },
  access: {
    read: isAdmin,
    create: authenticated,
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [setUserOnCreate("sender")],
  },
  fields: [
    {
      name: "sender",
      type: "relationship",
      relationTo: "users",
      required: true,
      index: true,
      label: "Afzender",
    },
    {
      name: "recipient",
      type: "relationship",
      relationTo: "profiles",
      required: true,
      index: true,
      label: "Ontvanger",
    },
    {
      name: "subject",
      type: "text",
      required: true,
      label: "Onderwerp",
      maxLength: 200,
    },
    {
      name: "body",
      type: "textarea",
      required: true,
      label: "Bericht",
      maxLength: 2000,
    },
    {
      name: "emailSent",
      type: "checkbox",
      defaultValue: false,
      label: "E-mail verstuurd",
      admin: { position: "sidebar", readOnly: true },
    },
  ],
  timestamps: true,
};
