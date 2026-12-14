import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

// The React, hooks and accessibility rules. The package itself knows nothing about Next.js.
export default defineConfig([...nextVitals, { rules: { "@next/next/no-html-link-for-pages": "off", "@next/next/no-img-element": "off" } }, globalIgnores(["dist/**"])]);
