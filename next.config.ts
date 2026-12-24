import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export: `pnpm build` writes the site to `out/`.
  // Cache Components / Partial Prefetching are not supported with export.
  output: "export",
  experimental: {
    agentFeedback: true,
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
