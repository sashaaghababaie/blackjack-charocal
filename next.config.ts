import type { NextConfig } from "next";
import targets from "./deploy.config.json";

// Pick where the build will be hosted with DEPLOY_TARGET (see deploy.config.json).
const target = process.env.DEPLOY_TARGET || "cpanel";
if (!(target in targets)) {
  throw new Error(`Unknown DEPLOY_TARGET "${target}". Use one of: ${Object.keys(targets).join(", ")}`);
}
const basePath = targets[target as keyof typeof targets];

const nextConfig: NextConfig = {
  // Static HTML export: `pnpm build` writes the site to `out/`.
  // Cache Components / Partial Prefetching are not supported with export.
  output: "export",
  // Emits blog/index.html, so /blog works on any static host without rewrite rules.
  trailingSlash: true,
  basePath,
  // next/link and next/font get the prefix automatically; plain <img> URLs read it from here.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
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
