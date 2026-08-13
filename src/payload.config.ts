import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import { buildConfig } from "payload";
import { sqliteD1Adapter } from "@payloadcms/db-d1-sqlite";
import { r2Storage } from "@payloadcms/storage-r2";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { resendAdapter } from "@payloadcms/email-resend";
import { seoPlugin } from "@payloadcms/plugin-seo";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { GetPlatformProxyOptions } from "wrangler";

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

const realpath = (value: string) =>
  fs.existsSync(value) ? fs.realpathSync(value) : value;

// Detect if Payload CLI is running (migrations, generate:types, etc.)
const isCLI = process.argv.some((value) =>
  realpath(value).endsWith(path.join("payload", "bin.js"))
);
const isProduction = process.env.NODE_ENV === "production";

// Get Cloudflare bindings:
// - In CLI or dev: use wrangler's getPlatformProxy (reads wrangler.jsonc, simulates D1/R2 locally)
// - In production: use the real Workers runtime context
const cloudflare =
  isCLI || !isProduction
    ? await import("wrangler").then(({ getPlatformProxy }) =>
        getPlatformProxy({
          environment: process.env.CLOUDFLARE_ENV,
        } satisfies GetPlatformProxyOptions)
      )
    : await getCloudflareContext({ async: true });

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const cfEnv = cloudflare.env as any;

const resendApiKey = process.env.RESEND_API_KEY;

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000",
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: "· ik ben muzikant",
    },
  },
  editor: lexicalEditor(),
  collections: [
    Users,
    Profiles,
    Follows,
    Messages,
    Ads,
    Instruments,
    Genres,
    Skills,
    Regions,
    Media,
  ],
  db: sqliteD1Adapter({ binding: cfEnv.D1 }),
  secret: process.env.PAYLOAD_SECRET || "",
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
    r2Storage({
      bucket: cfEnv.R2,
      collections: { media: true },
    }),
  ],
});
