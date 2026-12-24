import type { NextConfig } from "next";

const isStatic = process.env.BUILD_TARGET === "static";

const nextConfig: NextConfig = {
  output: isStatic ? "export" : "standalone",
  trailingSlash: isStatic,
  // *.node.ts — серверные обработчики (POST /api/lead): в статическом экспорте их нет.
  pageExtensions: isStatic ? ["tsx", "ts", "jsx", "js"] : ["tsx", "ts", "jsx", "js", "node.ts"],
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
