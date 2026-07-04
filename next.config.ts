import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next 16: `qualities` must be explicitly allowlisted (default is [75]).
    qualities: [70, 75, 85],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        // NOTE: intentionally NO `search` key. Unsplash URLs carry
        // `?auto=format&fit=crop&...`; setting search:"" would reject any
        // query string (Next 16 behavior). Omitting it allows query params.
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
