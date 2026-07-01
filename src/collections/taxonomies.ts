import type { CollectionConfig, Field } from "payload";

import { anyone, isAdmin } from "@/access";

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function taxonomy(
  slug: string,
  singular: string,
  plural: string,
  extraFields: Field[] = []
): CollectionConfig {
  return {
    slug,
    labels: { singular, plural },
    admin: {
      useAsTitle: "name",
      defaultColumns: ["name", "slug"],
      group: "Taxonomie",
    },
    access: {
      read: anyone,
      create: isAdmin,
      update: isAdmin,
      delete: isAdmin,
    },
    fields: [
      { name: "name", type: "text", required: true, label: "Naam" },
      {
        name: "slug",
        type: "text",
        unique: true,
        index: true,
        admin: { position: "sidebar" },
        hooks: {
          beforeValidate: [
            ({ value, data }) =>
              value || (data?.name ? slugify(data.name as string) : value),
          ],
        },
      },
      ...extraFields,
    ],
  };
}

export const Instruments = taxonomy("instruments", "Instrument", "Instrumenten");
export const Genres = taxonomy("genres", "Genre", "Genres");
export const Skills = taxonomy("skills", "Vaardigheid", "Vaardigheden");
export const Regions = taxonomy("regions", "Regio", "Regio's", [
  {
    name: "country",
    type: "select",
    defaultValue: "NL",
    options: [
      { label: "Nederland", value: "NL" },
      { label: "België", value: "BE" },
    ],
  },
]);
