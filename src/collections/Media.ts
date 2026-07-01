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
    // When BLOB_READ_WRITE_TOKEN is set the storage plugin takes over;
    // otherwise files are written to this local directory.
    staticDir: "media",
    mimeTypes: ["image/*"],
    imageSizes: [
      { name: "thumbnail", width: 300, height: 300, position: "centre" },
      { name: "card", width: 640, height: 480, position: "centre" },
      { name: "cover", width: 1600, height: 600, position: "centre" },
    ],
    adminThumbnail: "thumbnail",
    focalPoint: true,
  },
  fields: [{ name: "alt", type: "text", label: "Alt-tekst" }],
};
