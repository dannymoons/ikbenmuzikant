import type { CollectionConfig } from "payload";

import {
  anyone,
  authenticated,
  adminOrProfileIn,
  isAdminFieldLevel,
  setProfileOnCreate,
} from "@/access";
import { slugify } from "./taxonomies";

export const Ads: CollectionConfig = {
  slug: "ads",
  labels: { singular: "Oproep", plural: "Oproepen" },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "type", "city", "createdAt", "active"],
    group: "Community",
  },
  access: {
    read: anyone,
    create: authenticated,
    update: adminOrProfileIn("author"),
    delete: adminOrProfileIn("author"),
  },
  hooks: {
    beforeChange: [setProfileOnCreate("author")],
  },
  fields: [
    { name: "title", type: "text", required: true, label: "Titel", maxLength: 120 },
    {
      name: "slug",
      type: "text",
      unique: true,
      index: true,
      admin: { position: "sidebar" },
      hooks: {
        beforeValidate: [
          ({ value, data }) =>
            value || (data?.title ? slugify(data.title as string) : value),
        ],
      },
    },
    {
      name: "type",
      type: "select",
      required: true,
      label: "Type oproep",
      options: [
        { label: "Zoekt muzikant", value: "zoekt-muzikant" },
        { label: "Biedt zich aan", value: "biedt-aan" },
      ],
      index: true,
    },
    {
      name: "instruments",
      type: "relationship",
      relationTo: "instruments",
      hasMany: true,
      required: true,
      label: "Instrument(en)",
    },
    {
      name: "genres",
      type: "relationship",
      relationTo: "genres",
      hasMany: true,
      label: "Genres",
    },
    {
      type: "row",
      fields: [
        { name: "city", type: "text", required: true, label: "Plaats" },
        {
          name: "region",
          type: "relationship",
          relationTo: "regions",
          required: true,
          label: "Regio",
        },
      ],
    },
    {
      name: "description",
      type: "textarea",
      required: true,
      label: "Omschrijving",
      maxLength: 2000,
    },
    {
      name: "author",
      type: "relationship",
      relationTo: "profiles",
      required: true,
      index: true,
      label: "Geplaatst door",
      access: { update: isAdminFieldLevel },
      admin: { position: "sidebar" },
    },
    {
      name: "active",
      type: "checkbox",
      defaultValue: true,
      label: "Actief",
      admin: { position: "sidebar" },
    },
    {
      name: "expiresAt",
      type: "date",
      label: "Verloopt op",
      admin: {
        position: "sidebar",
        description: "Standaard 60 dagen na plaatsing.",
      },
      hooks: {
        beforeValidate: [
          ({ value, operation }) => {
            if (value) return value;
            if (operation === "create") {
              const d = new Date();
              d.setDate(d.getDate() + 60);
              return d.toISOString();
            }
            return value;
          },
        ],
      },
    },
  ],
  defaultSort: "-createdAt",
  timestamps: true,
};
