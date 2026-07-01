import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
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
