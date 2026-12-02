import path from "path";
import { fileURLToPath } from "url";

import { buildConfig, type Config } from "payload";
import { mongooseAdapter } from "@payloadcms/db-mongodb";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { resendAdapter } from "@payloadcms/email-resend";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { seoPlugin } from "@payloadcms/plugin-seo";
import sharp from "sharp";

import { Users } from "@/collections/Users";
import { Media } from "@/collections/Media";
import { Profiles } from "@/collections/Profiles";
import { Follows } from "@/collections/Follows";
import { Messages } from "@/collections/Messages";
import { Ads } from "@/collections/Ads";
import {
  Instruments,
  Genres,
  Skills,
  Regions,
} from "@/collections/taxonomies";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
const resendApiKey = process.env.RESEND_API_KEY;

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000",
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: "· ik ben muzikant",
    },
  },
  editor: lexicalEditor(),
  collections: [Users, Profiles, Follows, Messages, Ads, Instruments, Genres, Skills, Regions, Media],
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || "",
  }),
  secret: process.env.PAYLOAD_SECRET || "",
  upload: { limits: { fileSize: 5 * 1024 * 1024 } },
  // sharp's overloaded type drifts from Payload's SharpDependency across versions.
  sharp: sharp as unknown as Config["sharp"],
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  // When RESEND_API_KEY is unset, Payload logs emails to the console in dev.
  email: resendApiKey
    ? resendAdapter({
        defaultFromName: process.env.RESEND_FROM_NAME || "ik ben muzikant",
        defaultFromAddress:
          process.env.RESEND_FROM_ADDRESS || "noreply@ikbenmuzikant.nl",
        apiKey: resendApiKey,
      })
    : undefined,
  plugins: [
    seoPlugin({
      collections: ["profiles"],
      uploadsCollection: "media",
      generateTitle: ({ doc }) =>
        `${(doc as { name?: string })?.name ?? "Profiel"} · ik ben muzikant`,
      generateDescription: ({ doc }) =>
        (doc as { tagline?: string })?.tagline ?? "",
    }),
    vercelBlobStorage({
      enabled: Boolean(blobToken),
      collections: { media: true },
      token: blobToken || "",
    }),
  ],
});
