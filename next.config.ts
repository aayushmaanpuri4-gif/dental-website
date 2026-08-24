import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Admin-supplied image URLs can point anywhere until a dedicated upload
    // pipeline exists; allow any https host for next/image optimization.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
