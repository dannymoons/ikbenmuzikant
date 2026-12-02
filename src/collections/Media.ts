import type { CollectionConfig } from "payload";

import { anyone, authenticated, adminOrUserIn, setUserOnCreate } from "@/access";

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Media", plural: "Media" },
  admin: { group: "Content" },
  access: {
    read: anyone,
    create: authenticated,
    update: adminOrUserIn("owner"),
    delete: adminOrUserIn("owner"),
  },
  hooks: {
    beforeChange: [setUserOnCreate("owner")],
  },
  upload: {
    // When BLOB_READ_WRITE_TOKEN is set the storage plugin takes over;
    // otherwise files are written to this local directory.
    staticDir: "media",
    // Explicit raster types: `image/*` would allow SVG, which can carry scripts.
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
    imageSizes: [
      { name: "thumbnail", width: 300, height: 300, position: "centre" },
      { name: "card", width: 640, height: 480, position: "centre" },
      { name: "cover", width: 1600, height: 600, position: "centre" },
    ],
    adminThumbnail: "thumbnail",
    focalPoint: true,
  },
  fields: [
    { name: "alt", type: "text", label: "Alt-tekst" },
    {
      name: "owner",
      type: "relationship",
      relationTo: "users",
      index: true,
      access: { update: () => false },
      admin: { position: "sidebar", readOnly: true },
    },
  ],
};
