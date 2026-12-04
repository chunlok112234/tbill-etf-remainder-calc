import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components (Partial Prerendering) is not supported by the
  // Cloudflare Workers runtime yet: Next.js schedules its render tasks through
  // Node's `setTimeout`/`setImmediate` internals, which the Workers runtime does
  // not provide, so requests hang until the runtime cancels them.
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
