import { randomBytes } from "node:crypto";
import type { CollectionConfig } from "payload";

import {
  anyone,
  authenticated,
  adminOrProfileIn,
  isAdminFieldLevel,
  setProfileOnCreate,
} from "@/access";
import { CACHE_TAGS, revalidate } from "@/lib/revalidate";
import { slugify } from "./taxonomies";

const revalidateAds = ({ doc }: { doc: { slug?: string | null } }) => {
  revalidate({ tags: [CACHE_TAGS.ads], paths: ["/", `/oproepen/${doc.slug}`] });
  return doc;
};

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
    afterChange: [revalidateAds],
    afterDelete: [revalidateAds],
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
        // Titles repeat ("Drummer gezocht"), so add a short suffix when the slug is taken.
        beforeValidate: [
          async ({ value, data, originalDoc, req }) => {
            if (value) return value;
            const base = slugify(String(data?.title ?? "")) || "oproep";
            const taken = await req.payload.count({
              collection: "ads",
              where: { and: [{ slug: { equals: base } }, { id: { not_equals: originalDoc?.id } }] },
              req,
            });
            return taken.totalDocs ? `${base}-${randomBytes(2).toString("hex")}` : base;
          },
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
