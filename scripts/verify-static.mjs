import { readFile, stat } from "node:fs/promises";
import { resolve, dirname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const directory = process.argv[2] || "public";
if (!["public", "dist"].includes(directory)) throw new Error("Unknown output directory: " + directory);
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", directory);
const html = await readFile(resolve(root, "index.html"), "utf8");
const localFiles = new Set(["index.html", "favicon.ico", "work/portrait-cut/01.webp", "work/portrait/t/02.webp"]);
for (const match of html.matchAll(/(?:src|href)="(\/[^"#?\s]+)(?:\?[^"]*)?"/g)) {
  if (match[1].startsWith("//")) continue;
  // This script is served by Vercel after Web Analytics is enabled.
  if (directory === "dist" && match[1] === "/_vercel/insights/script.js") continue;
  localFiles.add(match[1].slice(1));
}
for (const rel of localFiles) {
  const path = resolve(root, rel);
  if (!path.startsWith(root + sep)) throw new Error("Invalid local resource: " + rel);
  if (!(await stat(path)).isFile()) throw new Error("Missing resource: " + rel);
  if (rel.endsWith(".js")) execFileSync(process.execPath, ["--check", path], { stdio: "inherit" });
}
console.log("Verified " + localFiles.size + " frontend resources in " + directory + ".");
