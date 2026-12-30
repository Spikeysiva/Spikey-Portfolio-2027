import { next } from '@vercel/functions/middleware';
import { handleAccess, noStore } from './server/access.mjs';

// Vercel's built-in TypeScript build does not install Node's type definitions.
declare const process: { env: Record<string, string | undefined> };

// Temporary public holding page on the short domain ONLY. Change to false when the portfolio is ready;
// the existing server-side PIN protection then resumes without changing secrets.
const UNDER_CONSTRUCTION = true;
const HOLDING_ASSETS = new Set(['/favicon.ico', '/work/spikey-studio/sticker-lab-sprites.webp']);

function holdingPage(request: Request) {
  const path = new URL(request.url).pathname;
  if (HOLDING_ASSETS.has(path) || path.startsWith('/_vercel/insights/')) return next();
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { ...noStore, Allow: 'GET, HEAD' } });
  }
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Under construction — SPIKEY</title>
<link rel="icon" href="/favicon.ico">
<style>
*{box-sizing:border-box}html{color-scheme:light}body{margin:0;min-height:100svh;display:grid;place-items:center;background-color:#f8f5ec;background-image:linear-gradient(#201b1610 1px,transparent 1px),linear-gradient(90deg,#201b1610 1px,transparent 1px);background-size:36px 36px;color:#151515;font-family:Arial,Helvetica,sans-serif;padding:24px;text-align:center}
main{max-width:860px;width:100%}.brand{font:900 13px/1.4 monospace;letter-spacing:.14em;margin:0 0 22px}.brand b{color:#d40201}.ghost{width:132px;aspect-ratio:1;margin:0 auto 12px;background:url('/work/spikey-studio/sticker-lab-sprites.webp') 50% 0%/300% 200% no-repeat;filter:drop-shadow(0 5px 3px #0002);animation:float 3s ease-in-out infinite}
h1{font-size:clamp(26px,9vw,112px);letter-spacing:-.075em;line-height:.9;font-weight:950;margin:0}h1 span{display:block;color:#d40201}p{font-size:clamp(14px,2vw,18px);line-height:1.5;margin:24px 0 0;color:#56534f}.status{display:inline-flex;align-items:center;gap:9px;border:1px solid #151515;border-radius:99px;padding:8px 14px;font:700 11px monospace;letter-spacing:.07em;margin-top:26px}.status:before{content:'';width:8px;height:8px;border-radius:50%;background:#d40201;animation:pulse 1.8s ease-out infinite}
@keyframes float{50%{transform:translateY(-7px) rotate(4deg)}}@keyframes pulse{50%{box-shadow:0 0 0 5px #d4020120}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}@media(prefers-color-scheme:dark){html{color-scheme:dark}body{background-color:#151515;background-image:linear-gradient(#fff0e810 1px,transparent 1px),linear-gradient(90deg,#fff0e810 1px,transparent 1px);color:#f8f5ec}p{color:#bbb6ad}.status{border-color:#f8f5ec}h1 span,.brand b{color:#ff3935}}
</style></head><body><main><div class="brand">SPIKEY<b>.</b> / PORTFOLIO 2027</div><div class="ghost" aria-hidden="true"></div><h1>UNDER<span>CONSTRUCTION.</span></h1><p>Something creative is in the works. See you soon!</p><div class="status">STUDIO IN PROGRESS</div></main><script defer src="/_vercel/insights/script.js"></script></body></html>`;
  return new Response(request.method === 'HEAD' ? null : html, { headers: { ...noStore, 'Content-Type': 'text/html; charset=utf-8', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; script-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'" } });
}

export default async function proxy(request: Request) {
  if (UNDER_CONSTRUCTION && new URL(request.url).hostname === 'spikeyfolio.vercel.app') return holdingPage(request);
  const response = await handleAccess(request);
  if (response) return response;
  return process.env.PORTFOLIO_PIN ? next({ headers: noStore }) : next();
}
