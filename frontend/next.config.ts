import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static files served by Nginx: no Node process for the frontend.
  output: "export",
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
