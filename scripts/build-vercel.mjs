import { cp, readdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The original files stay in public/. Vercel rejects files under
// /_next/static/immutable/ without a framework-generated immutable manifest.
// The static build relocates that directory and updates all textual references.
// Both path segments have the same byte length, preserving length-prefixed
// Next.js Flight payloads, along with all original compiled functionality.
const project = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(project, "public");
const output = join(project, "dist");
const originalSegment = "static/immutable";
const deployedSegment = "static/portfolio";
if (Buffer.byteLength(originalSegment) !== Buffer.byteLength(deployedSegment)) {
  throw new Error("Asset path replacement must preserve byte lengths");
}

await rm(output, { recursive: true, force: true });
await cp(source, output, { recursive: true, errorOnExist: true, force: false });
await rename(join(output, "_next/static/immutable"), join(output, "_next/static/portfolio"));

const textExtensions = new Set([".html", ".js", ".mjs", ".css", ".json", ".txt", ".svg", ".xml", ".rsc"]);
let count = 0;
let changed = 0;
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(path);
    } else if (entry.isFile()) {
      count++;
      if (textExtensions.has(extname(path))) {
        const before = await readFile(path, "utf8");
        const after = before.replaceAll(originalSegment, deployedSegment);
        if (before !== after) {
          if (Buffer.byteLength(before) !== Buffer.byteLength(after)) throw new Error(`Changed serialized payload length: ${path}`);
          await writeFile(path, after, "utf8");
          changed++;
        }
        if (after.includes(originalSegment)) throw new Error(`Unrelocated asset reference: ${path}`);
      }
    }
  }
}
await walk(output);
// Add the independently mounted feature layer to the deployment HTML only.
// The original HTML and React Flight payload remain unchanged.
const entry = join(output, "index.html");
const entryHtml = await readFile(entry, "utf8");
const featureTags = '<link rel="stylesheet" href="/features/portfolio.css"><script type="module" src="/features/portfolio.js"></script>';
if (!entryHtml.includes("</head>")) throw new Error("Missing HTML head");
await writeFile(entry, entryHtml.replace("</head>", featureTags + "</head>"), "utf8");
if (!(await stat(join(output, "index.html"))).isFile()) throw new Error("Missing generated home page");
for (const path of [join(output, "_next/static/immutable"), join(output, "_vercel/immutable")]) {
  if (await stat(path).then(() => true, () => false)) throw new Error(`Reserved deployment directory: ${path}`);
}
console.log(`Prepared ${count} static files in dist; rewrote ${changed} text files. No reserved immutable paths remain.`);
