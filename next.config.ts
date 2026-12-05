import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  cacheComponents: true,
  devIndicators: false,
  images: {
    qualities: [75, 85],
  },
  partialPrefetching: true,
  async rewrites() {
    const api = process.env.PIGZAS_API_URL?.replace(/\/$/, "");
    return api ? [
      { source: "/api/orders", destination: `${api}/api/orders` },
      { source: "/api/media/:id", destination: `${api}/api/media/:id` },
    ] : [];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
