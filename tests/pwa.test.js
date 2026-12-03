/* Node.js 20+; tests the actual worker with real bytes and simulated browser APIs.
   No browser integration or physical-device install is claimed by this test. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {webcrypto}=require('node:crypto');
const root=path.join(__dirname,'..'),scope='https://example.test/chroniken/',store=new Map();
const code=fs.readFileSync(path.join(root,'sw.js'),'utf8');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const release=html.match(/<meta name="chroniken-release" content="([0-9.]+)">/)[1];
assert.equal(JSON.parse(code.match(/const RELEASE = ("[^"]+");/)[1]),release);
assert(html.includes('id="portal-release"'));
assert(fs.readFileSync(path.join(root,'README.md'),'utf8').includes('Aktuelle Version: '+release+' ·'));
assert(fs.readFileSync(path.join(root,'CHANGELOG.md'),'utf8').match(/^## Version ([0-9.]+)/m)[1]===release);
for(const name of ['portal-ui','tools-ui','path-ui','pwa-ui','lexicon-ui','academy-ui','concept-ui','origins-ui','app']){
  const ui=fs.readFileSync(path.join(root,'js',name+'.js'),'utf8');
  assert(!/Version \d+\.\d+(?:\.\d+)?/.test(name==='app'?ui:ui.replace(/\/\*[^]*?\*\//g,'')),name+' has a hardcoded release label');
  assert(ui.includes(name==='pwa-ui'?'Version ${RELEASE}':name==='lexicon-ui'?'${window.CHRONIKEN_RELEASE}':'Version ${window.CHRONIKEN_RELEASE}'));
}
const home=fs.readFileSync(path.join(root,'js/portal-ui.js'),'utf8');const pwa=fs.readFileSync(path.join(root,'js/pwa-ui.js'),'utf8');assert(home.includes('id="home-update"'));assert(home.includes('window.renderHomeUpdate?.()'));assert(pwa.includes('banner.hidden=!(waiting||state.changed)'));assert(pwa.includes('action.onclick=state.changed?reloadPage:activateUpdate'));
const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8'));
assert.equal(manifest.scope,'./');assert.equal(manifest.start_url,'./');assert.equal(manifest.display,'standalone');
for(const icon of manifest.icons){const buf=fs.readFileSync(path.join(root,icon.src));assert.equal(buf.readUInt32BE(16),Number(icon.sizes.split('x')[0]));assert.equal(buf.readUInt32BE(20),Number(icon.sizes.split('x')[1]));}
const caches={async keys(){return [...store.keys()]},async delete(key){return store.delete(key)},async open(key){if(!store.has(key))store.set(key,new Map());const map=store.get(key);return {async match(k){const v=map.get(k);return v?new Response(v.body,{status:v.status,headers:v.headers}):undefined},async put(k,r){map.set(k,{body:await r.arrayBuffer(),status:r.status,headers:[...r.headers]})}}}};
let offline=false,corrupt=false,networkCount=0;
function makeWorker(src){
  const handlers={};let claimed=false,skipped=false;
  const self={registration:{scope},location:new URL(scope),clients:{async claim(){claimed=true}},async skipWaiting(){skipped=true},addEventListener(k,f){handlers[k]=f}};
  const context=vm.createContext({self,caches,URL,Response,Uint8Array,crypto:webcrypto,fetch:async(url)=>{networkCount++;if(offline)throw new Error('offline');const rel=new URL(url).pathname.slice(new URL(scope).pathname.length);if(corrupt&&rel==='index.html')return new Response('wrong build');return new Response(fs.readFileSync(path.join(root,rel)));}});
  vm.runInContext(src,context);return {handlers,context,get claimed(){return claimed},get skipped(){return skipped}};
}
async function lifecycle(w,type){let promise;w.handlers[type]({waitUntil(p){promise=p}});await promise;}
async function request(w,url,mode='same-origin',method='GET'){let promise;w.handlers.fetch({request:{url,mode,method},respondWith(p){promise=p}});return promise?await promise:undefined;}
async function message(w,type){let promise,result;w.handlers.message({data:{type},ports:[{postMessage(v){result=v}}],waitUntil(p){promise=p}});await promise;return result;}
(async()=>{
  const w=makeWorker(code);const count=vm.runInContext('urls.size',w.context),key=vm.runInContext('cacheName',w.context);
  assert(count>90);await lifecycle(w,'install');assert(!w.skipped);assert.equal(store.get(key).size,count);
  store.set('other-application',new Map());store.set('chroniken-offline:https://example.test/other/:old',new Map());
  await lifecycle(w,'activate');assert(w.claimed);assert(store.has('other-application'));assert(store.has('chroniken-offline:https://example.test/other/:old'));
  let status=await message(w,'STATUS');assert.equal(status.present,count);assert.equal(status.total,count);assert.equal(status.release,release);
  offline=true;const before=networkCount;
  for(const [rel,hash] of Object.entries(vm.runInContext('FILES',w.context))){const res=await request(w,scope+rel);assert.equal(res.status,200);assert.equal(Buffer.from(await webcrypto.subtle.digest('SHA-256',await res.arrayBuffer())).toString('hex'),hash);}
  for(const url of [scope,scope+'index.html',scope+'?launch=1'])assert.equal((await request(w,url,'navigate')).status,200);
  assert.equal(networkCount,before);assert.equal(await request(w,'https://www.dndbeyond.com/spells'),undefined);assert.equal(await request(w,scope+'private.pdf'),undefined);assert.equal(await request(w,scope+'recovery.html','navigate'),undefined);assert.equal(await request(w,scope+'index.html?chroniken-check=diagnostic'),undefined);assert.equal(await request(w,scope+'index.html','same-origin','POST'),undefined);
  // Missing file can be detected, fails offline, then is repaired online.
  const missing=scope+'css/style.css';store.get(key).delete(missing);assert.equal((await message(w,'STATUS')).present,count-1);assert.equal((await request(w,missing)).status,503);
  offline=false;assert.equal((await message(w,'REPAIR')).present,count);
  // Failed new release must not delete existing cache. A successful update waits for approval.
  const newCode=code.replace(/const BUILD = "[^"]+";/,'const BUILD = "test-update";');const next=makeWorker(newCode),nextKey=vm.runInContext('cacheName',next.context);
  corrupt=true;await assert.rejects(lifecycle(next,'install'));assert(store.has(key));assert(!next.skipped);corrupt=false;
  await lifecycle(next,'install');assert(store.has(key));assert(store.has(nextKey));assert(!next.skipped);
  await message(next,'ACTIVATE_UPDATE');assert(next.skipped);await lifecycle(next,'activate');assert(!store.has(key));assert(store.has(nextKey));assert(store.has('other-application'));
  console.log(`PWA: manifest, ${count} verified files, offline navigation, missing-file repair, update consent, failed update and cache isolation passed (simulated worker).`);
})().catch(e=>{console.error(e);process.exitCode=1;});
