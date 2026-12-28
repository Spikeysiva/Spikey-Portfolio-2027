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
  localFiles.add(match[1].slice(1));
}
for (const rel of localFiles) {
  let filePath = resolve(root, rel);
  if (!filePath.startsWith(root + sep)) throw new Error("Invalid local resource: " + rel);
  const info = await stat(filePath);
  if (info.isDirectory()) filePath = resolve(filePath, "index.html");
  if (!(await stat(filePath)).isFile()) throw new Error("Missing resource: " + rel);
  if (filePath.endsWith(".js")) execFileSync(process.execPath, ["--check", filePath], { stdio: "inherit" });
}
console.log("Verified " + localFiles.size + " frontend resources in " + directory + ".");
