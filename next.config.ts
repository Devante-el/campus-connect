import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Aplikasi ini membaca cookie sesi dan database di setiap request.
  // cacheComponents (Next 16) sengaja mati supaya konsep caching tidak ikut dulu.
  cacheComponents: false,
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
