import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The dev badge covers toasts and sheet buttons. Errors still show.
  devIndicators: false,
  // The components are TypeScript source in packages/react: compiled as part of this app.
  transpilePackages: ["@tinyui/react"],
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
