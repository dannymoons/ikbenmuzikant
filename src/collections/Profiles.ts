import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionBeforeChangeHook,
  CollectionConfig,
} from "payload";

import { anyone, isAdmin, adminOrUserIn, isAdminFieldLevel } from "@/access";
import { CACHE_TAGS, revalidate } from "@/lib/revalidate";
import { slugify } from "./taxonomies";

const adminOnlyWrite = { create: isAdminFieldLevel, update: isAdminFieldLevel };

/**
 * Only profiles with something to show appear in /leden, the homepage and the
 * sitemap: a photo, or an instrument plus a place. Stored as a flag so lists
 * stay one indexed query (an empty hasMany list still counts as `exists`).
 */
const setListed: CollectionBeforeChangeHook = ({ data, originalDoc }) => {
  const doc = { ...originalDoc, ...data };
  const hasInstrument = Array.isArray(doc.instruments) && doc.instruments.length > 0;
  data.listed = Boolean(doc.avatar) || (hasInstrument && Boolean(doc.city || doc.region));
  return data;
};

const revalidateProfile: CollectionAfterChangeHook & CollectionAfterDeleteHook = ({ doc }) => {
  revalidate({ tags: [CACHE_TAGS.profiles], paths: ["/", `/leden/${doc.slug}`] });
  return doc;
};

export const Profiles: CollectionConfig = {
  slug: "profiles",
  labels: { singular: "Profiel", plural: "Profielen" },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "city", "type", "isPro"],
    group: "Community",
  },
  access: {
    read: anyone,
    // Profiles are created server-side at sign-up, one per user.
    create: isAdmin,
    update: adminOrUserIn("owner"),
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [setListed],
    afterChange: [revalidateProfile],
    afterDelete: [revalidateProfile],
  },
  fields: [
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true, label: "Naam / bandnaam" },
        {
          name: "slug",
          type: "text",
          unique: true,
          index: true,
          admin: { width: "40%" },
          hooks: {
            beforeValidate: [
              ({ value, data }) =>
                value || (data?.name ? slugify(data.name as string) : value),
            ],
          },
        },
      ],
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Basis",
          fields: [
            {
              type: "row",
              fields: [
                {
                  name: "type",
                  type: "select",
                  required: true,
                  defaultValue: "individual",
                  options: [
                    { label: "Individuele muzikant", value: "individual" },
                    { label: "Band / groep", value: "band" },
                  ],
                },
                {
                  name: "gender",
                  type: "select",
                  options: [
                    { label: "Man", value: "man" },
                    { label: "Vrouw", value: "vrouw" },
                    { label: "Anders", value: "anders" },
                  ],
                },
                {
                  name: "experienceYears",
                  type: "number",
                  label: "Jaren ervaring",
                  min: 0,
                  max: 80,
                },
              ],
            },
            { name: "tagline", type: "text", label: "Korte pitch" },
            { name: "bio", type: "richText", label: "Biografie" },
            {
              type: "row",
              fields: [
                { name: "city", type: "text", label: "Plaats" },
                {
                  name: "region",
                  type: "relationship",
                  relationTo: "regions",
                  label: "Provincie / regio",
                },
                {
                  name: "country",
                  type: "select",
                  defaultValue: "NL",
                  options: [
                    { label: "Nederland", value: "NL" },
                    { label: "België", value: "BE" },
                  ],
                },
              ],
            },
            {
              type: "group",
              name: "location",
              label: "Coördinaten (voor radius-zoeken)",
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "lat", type: "number" },
                    { name: "lng", type: "number" },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Muziek",
          fields: [
            {
              name: "instruments",
              type: "relationship",
              relationTo: "instruments",
              hasMany: true,
            },
            {
              name: "genres",
              type: "relationship",
              relationTo: "genres",
              hasMany: true,
            },
            {
              name: "skills",
              type: "relationship",
              relationTo: "skills",
              hasMany: true,
            },
            {
              name: "influences",
              type: "array",
              label: "Invloeden",
              labels: { singular: "Invloed", plural: "Invloeden" },
              fields: [{ name: "value", type: "text", required: true }],
            },
            {
              name: "lookingFor",
              type: "textarea",
              label: "Op zoek naar",
            },
          ],
        },
        {
          label: "Media",
          fields: [
            {
              name: "avatar",
              type: "upload",
              relationTo: "media",
              label: "Profielfoto",
            },
            {
              name: "cover",
              type: "upload",
              relationTo: "media",
              label: "Omslagfoto",
            },
            {
              name: "photos",
              type: "upload",
              relationTo: "media",
              hasMany: true,
              label: "Fotogalerij",
            },
            {
              name: "videos",
              type: "array",
              label: "YouTube video's",
              fields: [
                { name: "title", type: "text", required: true },
                {
                  name: "youtubeId",
                  type: "text",
                  required: true,
                  admin: { description: "Alleen de video-ID, bijv. dQw4w9WgXcQ" },
                },
              ],
            },
            {
              name: "socials",
              type: "array",
              label: "Social media",
              fields: [
                { name: "label", type: "text", required: true },
                { name: "href", type: "text", required: true },
              ],
            },
          ],
        },
      ],
    },
    // Sidebar
    {
      name: "owner",
      type: "relationship",
      relationTo: "users",
      hasMany: false,
      index: true,
      access: adminOnlyWrite,
      admin: { position: "sidebar" },
    },
    {
      name: "isPro",
      type: "checkbox",
      defaultValue: false,
      label: "Pro-profiel",
      access: adminOnlyWrite,
      admin: { position: "sidebar" },
    },
    {
      name: "listed",
      type: "checkbox",
      index: true,
      label: "Zichtbaar in ledenlijst",
      admin: {
        position: "sidebar",
        readOnly: true,
        description: "Automatisch: een foto, of een instrument en een plaats.",
      },
    },
    {
      name: "available",
      type: "checkbox",
      defaultValue: true,
      label: "Beschikbaar",
      admin: { position: "sidebar" },
    },
    {
      name: "accent",
      type: "text",
      access: adminOnlyWrite,
      admin: {
        position: "sidebar",
        description:
          "Tailwind achtergrondkleur-class voor de fallback-visuals, bijv. bg-[#fe6f61].",
      },
    },
  ],
};
