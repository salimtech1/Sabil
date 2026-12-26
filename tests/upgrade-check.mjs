// A regression test for a returning visitor who already cached v4.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve,join,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=resolve(fileURLToPath(new URL('..',import.meta.url)));
const prior=mkdtempSync(join(tmpdir(),'sabil-v4-'));
const archive=execFileSync('git',['-C',root,'archive','c764e27c29c8dee229d519bc40749e53d25caeb4'],{maxBuffer:20*1024*1024});
execFileSync('tar',['-x','-C',prior],{input:archive});
let version=prior;
const types={'.js':'text/javascript','.html':'text/html','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.ttf':'font/ttf','.webmanifest':'application/manifest+json'};
const server=createServer((req,res)=>{
 let name=new URL(req.url,'http://localhost').pathname;
 if(name==='/')name='/index.html';
 const file=resolve(version, '.'+name);
 if(!file.startsWith(version+'/')){res.writeHead(403);res.end();return}
 try{const bytes=readFileSync(file);res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(bytes)}catch{res.writeHead(404);res.end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),args:['--no-sandbox','--disable-dev-shm-usage'],headless:true});
try{
 const context=await browser.newContext({colorScheme:'light'});
 const p=await context.newPage();
 await p.goto(base+'/#home');
 await p.getByRole('heading',{name:'Your first steps.'}).waitFor();
 await p.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise(r=>navigator.serviceWorker.addEventListener('controllerchange',r,{once:true}));});
 await p.getByRole('link',{name:'Begin learning'}).click();
 await p.getByRole('button',{name:'Mark as read'}).click();
 assert.equal(await p.locator('#mark-read').getAttribute('aria-pressed'),'true');
 await p.getByRole('button',{name:'Switch to dark theme'}).click();
 version=root;
 await p.evaluate(async()=>{
  const registration=await navigator.serviceWorker.getRegistration();
  const changed=new Promise((resolve,reject)=>{setTimeout(()=>reject(Error('Worker update timeout')),15000);navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true})});
  await registration.update();await changed;
 });
 await p.goto(base+'/#home');await p.reload();
 await p.getByRole('heading',{name:'Your first steps.'}).waitFor();
 assert.equal(await p.getByRole('progressbar').getAttribute('aria-valuenow'),'1');
 assert.equal(await p.locator('html').getAttribute('data-theme'),'dark');
 assert.ok(await p.evaluate(async()=>!(await caches.keys()).includes('sabil-v4-20261226')&&(await caches.keys()).includes('sabil-v5-20261226')));
 await p.goto(base+'/#guide/wudu');await p.getByRole('button',{name:'Step 4',exact:true}).click();
 await p.getByRole('img',{name:'A person at a washbasin washing one forearm, including the elbow'}).waitFor();
 await p.goto(base+'/#practice');await p.getByRole('heading',{name:'Practice a two-unit salah'}).waitFor();
 await p.goto(base+'/#home');await p.getByRole('progressbar').waitFor();
 await context.setOffline(true);await p.reload();await p.getByRole('heading',{name:'Your first steps.'}).waitFor();
 assert.equal(await p.getByRole('progressbar').getAttribute('aria-valuenow'),'1');
 console.log('PASS: existing v4 profile updated to v5, dark theme and lesson progress retained, new design works offline.');
}finally{await browser.close();server.close();rmSync(prior,{recursive:true,force:true})}
