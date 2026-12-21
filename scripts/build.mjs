import { copyFile, mkdir, readFile, rm, stat } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const source = resolve(root, "index.html");
const outputDir = resolve(root, "dist");
const output = resolve(outputDir, "index.html");

const html = await readFile(source);
const text = html.toString("utf8");

if (!text.startsWith("<!doctype html>")) {
  throw new Error("index.html is missing the HTML5 doctype");
}
if (!text.includes("</html>")) {
  throw new Error("index.html is missing its closing html tag");
}
if (!text.includes('id="q"') || !text.includes('id="tbody"')) {
  throw new Error("index.html is missing required lookup elements");
}

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });
await copyFile(source, output);

const result = await stat(output);
if (result.size < 1000) {
  throw new Error("Built index.html is unexpectedly small");
}

console.log(`Built ${output} (${result.size} bytes)`);
