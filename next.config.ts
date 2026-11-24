import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Let phones and other computers on the office network open the dev server.
  allowedDevOrigins: ["192.168.101.13", "192.168.*.*"],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 90 is used for the zoomable product gallery.
    qualities: [75, 90],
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
