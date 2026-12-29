import assert from 'node:assert/strict';
import {randomBytes,randomInt} from 'node:crypto';
import { handleAccess } from '../server/access.mjs';
// Generate ephemeral test credentials for this process; no deployed secrets.
const env={PORTFOLIO_PIN:String(randomInt(0,10000)).padStart(4,'0'),PORTFOLIO_SESSION_SECRET:randomBytes(32).toString('hex')};
const wrongPin=String((Number(env.PORTFOLIO_PIN)+1)%10000).padStart(4,'0');
const base='https://studio.example';
const request=(path,opts)=>new Request(base+path,opts);
const submit=(pin,next='/works/',ip='192.0.2.10',origin=base)=>request('/unlock',{method:'POST',headers:{origin,'content-type':'application/x-www-form-urlencoded','x-vercel-forwarded-for':ip},body:new URLSearchParams({pin,next})});
assert.equal(await handleAccess(request('/'),{}),null);
assert.match(await (await handleAccess(request('/unlock'),{})).text(),/Design preview only/);
assert.equal((await handleAccess(request('/'),{PORTFOLIO_PIN:'invalid'})).status,503);
for(const path of ['/','/index.html','/about/','/works/','/work/portrait-cut/01.webp','/_next/static/portfoli3/chunks/a.js','/features/portfolio.js']){
 const r=await handleAccess(request(path),env);assert.equal(r.status,303);assert.match(r.headers.get('location'),/^\/unlock\?next=/);
}
assert.equal(await handleAccess(request('/favicon.ico'),env),null);
assert.equal((await handleAccess(submit(wrongPin),env)).status,401);
assert.equal((await handleAccess(submit(env.PORTFOLIO_PIN,'/works/','192.0.2.11','https://foreign.example'),env)).status,403);
const login=await handleAccess(submit(env.PORTFOLIO_PIN),env);
assert.equal(login.status,303);assert.equal(login.headers.get('location'),'/works/');
const cookie=login.headers.get('set-cookie');assert.match(cookie,/HttpOnly; Secure; SameSite=Lax/);
const token=cookie.split(';')[0];
assert.equal(await handleAccess(request('/about/',{headers:{cookie:token}}),env),null);
assert.equal((await handleAccess(request('/works/',{headers:{cookie:token+'x'}}),env)).status,303);
assert.equal((await handleAccess(request('/works/',{headers:{cookie:token}}),{...env,PORTFOLIO_PIN:wrongPin})).status,303);
assert.equal((await handleAccess(submit(env.PORTFOLIO_PIN,'//evil.example','192.0.2.12'),env)).headers.get('location'),'/');
assert.match((await handleAccess(request('/lock',{headers:{cookie:token}}),env)).headers.get('set-cookie'),/Max-Age=0/);
for (let attempt=0; attempt<5; attempt++) assert.equal((await handleAccess(submit(wrongPin,'/','192.0.2.22'),env)).status,401);
assert.equal((await handleAccess(submit(env.PORTFOLIO_PIN,'/','192.0.2.22'),env)).status,429);
console.log('Access tests passed: rate limit, preview, missing config, deep links and assets, wrong PIN, origin, signed cookie, tampering, rotation, redirect, logout.');
