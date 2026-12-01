import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "uxmagic.blob.core.windows.net",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/services/approach",
        destination: "/#approach",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
