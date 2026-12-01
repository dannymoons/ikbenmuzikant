import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  // Profile photos are uploaded through a Server Action (Payload media limit is 5 MB too).
  experimental: {
    serverActions: { bodySizeLimit: "5mb" },
  },
  // Empty turbopack config silences the webpack/turbopack warning under Next 16.
  turbopack: {},
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
