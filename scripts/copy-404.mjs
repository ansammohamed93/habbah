// GitHub Pages serves 404.html for any unknown path. Copy the built index into
// 404.html, and give every route its own directory so a direct hit answers 200.
import { copyFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { items } from "../src/content/items.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const docs = join(root, "docs");
const index = join(docs, "index.html");

if (!existsSync(index)) {
  console.error("docs/index.html is missing, run vite build first");
  process.exit(1);
}

copyFileSync(index, join(docs, "404.html"));

const routes = ["menu", "box", "story", "visit", ...items.map((i) => "menu/" + i.slug)];

for (const route of routes) {
  const dir = join(docs, route);
  mkdirSync(dir, { recursive: true });
  copyFileSync(index, join(dir, "index.html"));
}

console.log("docs/404.html plus " + routes.length + " route entries written");
