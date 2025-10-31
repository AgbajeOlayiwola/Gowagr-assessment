import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.squads.game',
      },
      {
        protocol: 'https',
        hostname: 'cdn.opticodds.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sportmonks.com',
      },
    ],
  },
};

export default nextConfig;
