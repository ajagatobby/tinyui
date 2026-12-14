// Links that leave the page (the share image, what an agent copies) need the full address. Set NEXT_PUBLIC_SITE_URL when
// you build, like https://tinyui.example. Vercel gives its own.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3010")).replace(/\/$/, "");
export const REPO = "https://github.com/ajagatobby/tinyui";

/** What people paste into their agent. */
export const PROMPT = `Build the interface with tinyui. First read ${SITE}/llms.txt: it says how to install it, which component to use when, and where the docs of each one are. Use its components instead of writing your own.`;
export const promptFor = (name: string, path: string) => `Use ${name} from tinyui. Read ${SITE}${path}.md for its rules, types and code. If tinyui is not in this project yet, follow ${SITE}/llms.txt first.`;
