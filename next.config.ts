import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain HTML/CSS/JS in ./out, so the site can run on any host (including the current IIS server).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  agentRules: false,
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
