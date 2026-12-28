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
const deployedSegment = "static/portfoli2";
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
// The existing exported intro is intentionally shortened without changing its
// React state flow, session behavior or the original source bundle.
const introChunk = join(output,"_next",deployedSegment,"chunks/2ikn635c3d995.js");
let introCode = await readFile(introChunk,"utf8");
const introPatches = [
  ['let s=i?700:2700,o=e=>','let s=i?180:900,o=e=>'],
  ['A=Promise.all([o(s),document.fonts.ready,Promise.race([l,o(s+1200)])])','A=Promise.all([o(s),Promise.race([document.fonts.ready,o(700)])])'],
  ['Promise.race([A,o(6e3)])','Promise.race([A,o(1500)])'],
  ['ew(r,100,{duration:.35,ease:"easeOut"}),await o(420)','ew(r,100,{duration:.16,ease:"easeOut"}),await o(180)'],
  ['a("mount"),await o(260)','a("mount"),await o(80)'],
  ['value:n||i?0:.7','value:0'],
  ['transition:{duration:.95,ease:eS,delay:e}','transition:{duration:.24,ease:eS,delay:0}'],
];
for (const [before,after] of introPatches) {
  if (!introCode.includes(before)) throw new Error("Intro patch not found: " + before);
  introCode = introCode.replace(before,after);
}
// Pause the completed intro at a genuine user-operated entry control on the home page.
const entryPatches=[
  [
    "function eD({progress:e})",
    "function eD({progress:e,ready:ready,onEnter:onEnter})"
  ],
  [
    "children:(0,t.jsx)(eG,{year:a})})]}),(0,t.jsxs)(ex.f.div,{variants:eV,className:\"absolute bottom-0",
    "children:(0,t.jsx)(eG,{year:a})})]}),ready&&(0,t.jsxs)(\"button\",{type:\"button\",className:\"sp-enter-portfolio\",\"aria-label\":\"Enter studio\",autoFocus:!0,onClick:onEnter,children:[\"Enter Portfolio\",(0,t.jsx)(\"span\",{\"aria-hidden\":!0,children:\"→\"})]}),(0,t.jsxs)(ex.f.div,{variants:eV,className:\"absolute bottom-0"
  ],
  [
    "!e&&(a(\"mount\"),await o(80),e||a(\"exit\"))",
    "!e&&(location.hash&&location.hash!==\"#top\"?(a(\"mount\"),await o(80),e||a(\"exit\")):a(\"ready\"))"
  ],
  [
    "\"load\"!==s&&\"mount\"!==s&&",
    "\"load\"!==s&&\"ready\"!==s&&\"mount\"!==s&&"
  ],
  [
    "value:n||\"load\"!==s",
    "value:n||(\"load\"!==s&&\"ready\"!==s)"
  ],
  [
    "(\"load\"===s||\"mount\"===s)&&(0,t.jsx)(eD,{progress:r},\"intro\")",
    "(\"load\"===s||\"ready\"===s||\"mount\"===s)&&(0,t.jsx)(eD,{progress:r,ready:\"ready\"===s||\"mount\"===s,onEnter:()=>{if(\"ready\"!==s)return;document.documentElement.style.overflow=\"\";a(\"mount\");window.setTimeout(()=>a(\"exit\"),80)}},\"intro\")"
  ]
];
for (const [before,after] of entryPatches) {
  if (!introCode.includes(before)) throw new Error("Entry patch not found: " + before);
  introCode=introCode.replace(before,after);
}
// Preserve the old typography reveal and arcs at a quicker pace, only within the intro.
const introBeginning=introCode.indexOf("function eD({progress:e,ready:ready,onEnter:onEnter})");
const introEnding=introCode.indexOf('e.s(["Intro",0,function',introBeginning);
if(introBeginning<0||introEnding<0) throw new Error("Original intro animation not found");
const speed=.42;
const faster=n=>String(Math.round(Number(n)*speed*10000)/10000);
const introAnimation=introCode.slice(introBeginning,introEnding)
  .replace(/duration:([0-9]*\.?[0-9]+)(?=[,}])/g,(_,n)=>"duration:"+faster(n))
  .replace(/delay:([0-9]*\.?[0-9]+)(?:\+([0-9]*\.?[0-9]+)\*i)?/g,(_,n,stagger)=>"delay:"+faster(n)+(stagger?"+"+faster(stagger)+"*i":""))
  .replace("duration:a=.9","duration:a=.378");
introCode=introCode.slice(0,introBeginning)+introAnimation+introCode.slice(introEnding);
// Keep the server-rendered loader intact until it is ready, then present the
// authored welcome artwork without a hydration mismatch.
const welcomeOld='children:(0,t.jsx)(eG,{year:a})';
const welcomeNew='children:ready?(0,t.jsxs)("div",{className:"sp-welcome-art",children:[(0,t.jsx)("span",{className:"sp-welcome-year",children:"2027"}),(0,t.jsx)("div",{className:"sp-welcome-ghost",role:"img","aria-label":"Spikey happy ghost mascot"}),(0,t.jsxs)("h1",{className:"sp-welcome-title",children:[(0,t.jsxs)("span",{className:"sp-welcome-line",children:[(0,t.jsx)("span",{className:"sp-welcome-sticker",children:"WELCOME"}),(0,t.jsx)("span",{className:"sp-welcome-small",children:"TO MY"})]}),(0,t.jsx)("span",{className:"sp-welcome-main",children:"PORTFOLIO"})]}),(0,t.jsx)("p",{className:"sp-welcome-sub",children:"GRAPHIC DESIGN  /  2D MOTION"})]}):(0,t.jsx)(eG,{year:a})';
if(!introCode.includes(welcomeOld))throw new Error("Welcome artwork patch not found");
introCode=introCode.replace(welcomeOld,welcomeNew).replace('["Enter Portfolio",(0,t.jsx)("span",{"aria-hidden":!0,children:"→"})]','["Enter studio",(0,t.jsx)("span",{"aria-hidden":!0,children:"↗"})]');
// Always wait for consent on every full page load. The old session flag and
// hash bypass were causing an automatic entry on returning visits.
const stableEntryPatches=[
 ['function eR(){try{return"1"===sessionStorage.getItem(ej)}catch{return!1}}','function eR(){return!1}'],
 ['if(n||eR())return;let e=!1,t=document.documentElement;history.scrollRestoration="manual",window.scrollTo(0,0),t.style.overflow="hidden";','let e=!1,t=document.documentElement;history.scrollRestoration="manual";t.classList.remove("sp-entry-open");t.classList.add("sp-entry-locked");t.style.removeProperty("overflow");window.scrollTo(0,0);'],
 ['!e&&(location.hash&&location.hash!=="#top"?(a("mount"),await o(80),e||a("exit")):a("ready"))','!e&&a("ready")'],
 ['()=>{e=!0,d.stop(),t.style.overflow=""}},[r,i,n]','()=>{e=!0,d.stop(),t.classList.remove("sp-entry-locked");t.style.removeProperty("overflow")}},[r]'],
 ['"load"!==s&&"ready"!==s&&"mount"!==s&&(document.documentElement.style.overflow="","exit"===s&&function(){try{sessionStorage.setItem(ej,"1")}catch{}}())','"load"!==s&&"ready"!==s&&(document.documentElement.classList.remove("sp-entry-locked"),document.documentElement.classList.add("sp-entry-open"),document.documentElement.style.removeProperty("overflow"))'],
 ['document.documentElement.style.overflow="";a("mount");window.setTimeout(()=>a("exit"),80)','document.documentElement.classList.remove("sp-entry-locked");document.documentElement.classList.add("sp-entry-open");document.documentElement.style.removeProperty("overflow");document.body.style.removeProperty("overflow");a("mount");window.setTimeout(()=>{a("exit");if(location.hash&&location.hash!=="#top"){try{document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({block:"start",behavior:"instant"})}catch{}}},80)'],
 ['autoFocus:!0,onClick:onEnter','onClick:onEnter'],
 ['children:["Loading ",(0,t.jsx)(ex.f.span','children:[ready?"spikey.portfolio ":"Loading ",(0,t.jsx)(ex.f.span']
];
for(const [from,to] of stableEntryPatches){
 if(!introCode.includes(from)) throw new Error("Stable entry patch not found: "+from);
 introCode=introCode.replace(from,to);
}
// Keep the original exit animation and entry state machine.
await writeFile(introChunk,introCode,"utf8");
const featureTags = '<link rel="preload" as="image" href="/work/portrait-cut/01.webp" fetchpriority="high"><link rel="preload" as="image" href="/work/spikey-studio/sticker-lab-sprites.webp"><script>try{if(localStorage.getItem("spikey-theme")==="dark")document.documentElement.classList.add("spikey-dark")}catch(e){}</script><link rel="stylesheet" href="/features/portfolio.css"><script type="module" src="/features/portfolio.js"></script>';
if (!entryHtml.includes("</head>")) throw new Error("Missing HTML head");
await writeFile(entry, entryHtml.replace('href="/enhancements.css"','href="/enhancements.css?v=entryfix2"').replace("</head>", featureTags + "</head>"), "utf8");
if (!(await stat(join(output, "index.html"))).isFile()) throw new Error("Missing generated home page");
for (const path of [join(output, "_next/static/immutable"), join(output, "_vercel/immutable")]) {
  if (await stat(path).then(() => true, () => false)) throw new Error(`Reserved deployment directory: ${path}`);
}
console.log(`Prepared ${count} static files in dist; rewrote ${changed} text files. No reserved immutable paths remain.`);

