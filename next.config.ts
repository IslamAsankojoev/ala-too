import type { NextConfig } from "next";

const isStatic = process.env.BUILD_TARGET === "static";

const nextConfig: NextConfig = {
  output: isStatic ? "export" : "standalone",
  trailingSlash: isStatic,
  images: {
    unoptimized: true,
  },
  experimental: {
    agentUpgrade: "security",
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
