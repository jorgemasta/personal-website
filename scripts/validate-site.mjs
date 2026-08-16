import { access, readFile } from "node:fs/promises";
import { constants } from "node:fs";

const requiredFiles = [
  "static/index.html",
  "static/404.html",
  "static/styles.css",
  "static/robots.txt",
  "static/sitemap.xml",
  "static/img/jorgemarrero.jpg",
  "static/img/developer-favicon.png",
];

await Promise.all(requiredFiles.map((file) => access(file, constants.R_OK)));

const html = await readFile("static/index.html", "utf8");
const css = await readFile("static/styles.css", "utf8");

const requiredHtml = [
  '<html lang="en">',
  "<title>Jorge Marrero",
  'name="description"',
  'rel="canonical"',
  'type="application/ld+json"',
  'id="main"',
  'id="work"',
  'id="about"',
  'id="contact"',
  "https://www.padelful.com/",
  "https://open.spotify.com/show/3FXdNAmADKiVtEiFCROwID",
];

for (const value of requiredHtml) {
  if (!html.includes(value)) {
    throw new Error(`Missing required HTML: ${value}`);
  }
}

if (!css.includes("prefers-reduced-motion")) {
  throw new Error("Reduced-motion styles are required");
}

const jsonLdMatch = html.match(
  /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
);

if (!jsonLdMatch) {
  throw new Error("Missing JSON-LD structured data");
}

JSON.parse(jsonLdMatch[1]);

console.log("Site validation passed");
