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
const deployedSegment = "static/portfoli3";
if (Buffer.byteLength(originalSegment) !== Buffer.byteLength(deployedSegment)) {
  throw new Error("Asset path replacement must preserve byte lengths");
}

await rm(output, { recursive: true, force: true });
await cp(source, output, { recursive: true, errorOnExist: true, force: false });
await rename(join(output, "_next/static/immutable"), join(output, "_next", deployedSegment));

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
// The original React entrance may still render on the server, but cannot
// control admission or scroll locking. The separate modal gate owns both.
const introChunk = join(output,"_next",deployedSegment,"chunks/2ikn635c3d995.js");
let introCode = await readFile(introChunk,"utf8");
const legacyFlag='function eR(){try{return"1"===sessionStorage.getItem(ej)}catch{return!1}}';
if(!introCode.includes(legacyFlag))throw new Error("Legacy loader not found");
introCode=introCode.replace(legacyFlag,'function eR(){return!0}').replace('value:n||i?0:.7','value:0');
await writeFile(introChunk,introCode,"utf8");
const gateCss=await readFile(join(output,"features/studio-gate.css"),"utf8");
const gateJs=await readFile(join(output,"features/studio-gate.js"),"utf8");
const gateTags='<style>'+gateCss+'</style><script>'+gateJs+'</script>';
const featureTags = '<link rel="preload" as="image" href="/work/portrait-cut/01.webp" fetchpriority="high"><link rel="preload" as="image" href="/work/spikey-studio/sticker-lab-sprites.webp"><script>try{if(localStorage.getItem("spikey-theme")==="dark")document.documentElement.classList.add("spikey-dark")}catch(e){}</script><link rel="stylesheet" href="/features/portfolio.css?v=studio-stability1"><script type="module" src="/features/portfolio.js?v=studio-stability1"></script>';
if (!entryHtml.includes("</head>")) throw new Error("Missing HTML head");
await writeFile(entry, entryHtml.replace('<meta charSet="utf-8"/>','<meta charSet="utf-8"/>'+gateTags).replace('href="/enhancements.css"','href="/enhancements.css?v=studio-stability1"').replace('src="/enhancements.js"','src="/enhancements.js?v=studio-stability1"').replace("</head>", featureTags + "</head>"), "utf8");
for (const sub of ["about/index.html","works/index.html"]) {
  const path=join(output,sub);
  const html=await readFile(path,"utf8");
  await writeFile(path,html.replace(/(href|src)="(\/(?:features|about|works)\/[^"?]+\.(?:css|js)|\/enhancements\.(?:css|js))(?:\?[^"]*)?"/g,'$1="$2?v=studio-stability1"'));
}
// Vercel-hosted analytics is opt-in in the project's dashboard. No PIN,
 // contact form data or button input is sent to analytics. Only page views.
if (process.env.VERCEL === "1") {
  const analyticsTags = '<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}</script><script defer src="/_vercel/insights/script.js"></script>';
  for (const sub of ["index.html","about/index.html","works/index.html"]) {
    const path=join(output,sub);
    const html=await readFile(path,"utf8");
    await writeFile(path,html.replace("</head>",analyticsTags+"</head>"));
  }
}
if (!(await stat(join(output, "index.html"))).isFile()) throw new Error("Missing generated home page");
for (const path of [join(output, "_next/static/immutable"), join(output, "_vercel/immutable")]) {
  if (await stat(path).then(() => true, () => false)) throw new Error(`Reserved deployment directory: ${path}`);
}
console.log(`Prepared ${count} static files in dist; rewrote ${changed} text files. No reserved immutable paths remain.`);

