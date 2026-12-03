// Prints resume/design-engineering/index.html to a Letter-size PDF with Chromium.
// Usage: node resume/design-engineering/build.mjs
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");

const here = path.dirname(fileURLToPath(import.meta.url));
const source = path.join(here, "index.html");
const output = path.join(here, "..", "Adam-Rotmil-Resume-Design-Engineering.pdf");

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(source).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({
  path: output,
  format: "Letter",
  printBackground: true,
  preferCSSPageSize: true,
  tagged: true,
});
await browser.close();
console.log(`Wrote ${output}`);
