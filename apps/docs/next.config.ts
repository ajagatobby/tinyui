import type { NextConfig } from "next";

const files = process.env.STATIC === "1";

const nextConfig: NextConfig = {
  // The dev badge covers toasts and sheet buttons. Errors still show.
  devIndicators: false,
  // The components are TypeScript source in packages/react: compiled as part of this app.
  transpilePackages: ["@tinyui/react"],
  // Every component and block also has a plain text version for agents: /button.md beside /button.
  // As plain files (STATIC=1) there is no server to rewrite: move out/md/button to out/button.md after the build.
  output: files ? "export" : undefined,
  rewrites: files ? undefined : async () => [
    { source: "/:slug([\\w-]+).md", destination: "/md/:slug" },
    { source: "/examples/:slug([\\w-]+).md", destination: "/md/examples/:slug" },
  ],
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
