import type { CollectionConfig } from "payload";

import { anyone, authenticated } from "@/access";

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Media", plural: "Media" },
  admin: { group: "Content" },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  upload: {
    // Cloudflare Workers do not support sharp — image resizing and focal point are disabled.
    mimeTypes: ["image/*"],
    crop: false,
    focalPoint: false,
  },
  fields: [{ name: "alt", type: "text", label: "Alt-tekst" }],
};
