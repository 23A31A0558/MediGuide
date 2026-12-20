// Build only the static visitor site for Netlify. No server runs in Node.
import { build } from "esbuild";
import { copyFileSync, cpSync } from "node:fs";
await build({
  entryPoints: ["src/main.jsx"],
  bundle: true,
  minify: true,
  outfile: "site/app.js",
  define: { "import.meta.env.DEMO": "true" },
});
copyFileSync("index.html", "site/index.html");
cpSync("sample", "site/sample", { recursive: true });
