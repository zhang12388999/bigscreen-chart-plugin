import esbuild from "esbuild";
import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
fs.mkdirSync(distDir, { recursive: true });

await esbuild.build({
  entryPoints: ["src/code.ts"],
  bundle: true,
  outfile: "dist/code.js",
  format: "iife",
  target: ["es2017"],
  platform: "browser",
  logLevel: "info"
});

const uiHtml = fs.readFileSync(path.resolve("src/ui.html"), "utf8");
const logoDataUri = "data:image/jpeg;base64," + fs.readFileSync(path.resolve("assets/logo-ui.jpg")).toString("base64");
fs.writeFileSync(
  path.resolve("dist/ui.html"),
  uiHtml.split("{{PLUGIN_LOGO_DATA_URI}}").join(logoDataUri),
  "utf8"
);
console.log("Built dist/ui.html (embedded logo)");
