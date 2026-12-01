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
  // Public member URLs are /leden/<slug>, matching the old WordPress site.
  async redirects() {
    return [
      { source: "/profile", destination: "/profiel", permanent: true },
      { source: "/profile/:slug", destination: "/leden/:slug", permanent: true },
      { source: "/inschrijven", destination: "/aanmelden", permanent: true },
    ];
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
