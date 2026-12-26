import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { lessons, guides, duas, sources } from '../data.js';

const base=process.env.SABIL_URL||'http://127.0.0.1:8765';
for(const l of lessons){assert.ok(l.refs.length&&l.refs.every(k=>sources[k]));assert.ok(l.title&&l.read&&l.practice)}
assert.equal(lessons.length,30);assert.equal(new Set(lessons.map(l=>l.title)).size,30);
for(const g of guides)assert.ok(g.refs.every(k=>sources[k]));
assert.ok(duas.every(d=>sources[d.ref]));
const browser=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),args:['--no-sandbox','--disable-dev-shm-usage'],headless:true});
const ctx=await browser.newContext({viewport:{width:1440,height:1000},locale:'en-US',colorScheme:'light'});
const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
const path=hash=>base+hash;
await p.goto(path('/#home'));
await p.getByRole('heading',{name:'Your first steps.'}).waitFor();
await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:'docs/desktop.png',fullPage:true});
await p.getByRole('link',{name:'Begin learning'}).click();
await p.getByRole('heading',{name:'Begin with a sincere intention'}).waitFor();
await p.getByRole('button',{name:'Mark as read'}).click();
assert.equal(await p.locator('#mark-read').getAttribute('aria-pressed'),'true');
await p.reload();
assert.equal(await p.locator('#mark-read').getAttribute('aria-pressed'),'true');
await p.getByRole('link',{name:'Home',exact:true}).click();
await p.getByRole('heading',{name:'Who is Allah?'}).waitFor();
assert.equal(await p.getByRole('progressbar').getAttribute('aria-valuenow'),'1');
await p.getByRole('link',{name:'Learn',exact:true}).click();
await p.locator('.lesson-row').first().waitFor();assert.equal(await p.locator('.lesson-row').count(),30);
for(let i=1;i<=30;i++){await p.goto(path('/#day/'+i));await p.getByRole('heading',{name:lessons[i-1].title,exact:true}).waitFor();assert.equal(await p.locator('.reader-header h1').textContent(),lessons[i-1].title)}
await p.goto(path('/#guide/wudu'));
await p.getByRole('heading',{name:'Intention and hands'}).waitFor();
await p.getByRole('button',{name:'Next',exact:false}).click();await p.getByRole('heading',{name:'Mouth and nose'}).waitFor();
await p.getByRole('button',{name:'Step 7',exact:true}).click();await p.getByRole('heading',{name:'Check the basics'}).waitFor();
await p.screenshot({path:'docs/wudu-desktop.png',fullPage:true});
await p.goto(path('/#guide/salah'));await p.getByRole('heading',{name:'Prepare',exact:true}).waitFor();assert.equal(await p.locator('.daily-prayers tbody tr').count(),5);
await p.getByRole('button',{name:'Step 5',exact:true}).click();await p.getByRole('heading',{name:'Prostrate (sujud)'}).waitFor();
for(const g of guides){
 await p.goto(path('/#guide/'+g.id));await p.locator('#guide-step[data-guide="'+g.id+'"]').waitFor();
 for(let j=0;j<g.steps.length;j++){await p.getByRole('button',{name:'Step '+(j+1),exact:true}).click();await p.getByRole('heading',{name:g.steps[j][0],exact:true}).waitFor()}
}
await p.goto(path('/#duas'));await p.locator('.dua-row').first().waitFor();assert.equal(await p.locator('.dua-row').count(),7);
await p.goto(path('/#glossary'));await p.locator('#term-search').waitFor();await p.locator('#term-search').fill('tawhid');assert.equal(await p.locator('.glossary-row').count(),1);
await p.locator('#term-search').fill('zzzz');assert.match(await p.locator('#terms').innerText(),/No matching/);
await p.goto(path('/#about'));await p.getByRole('button',{name:'Clear my reading progress'}).waitFor();p.once('dialog',dialog=>dialog.accept());await p.getByRole('button',{name:'Clear my reading progress'}).click();assert.match(await p.locator('#reset-status').innerText(),/cleared/);
await p.getByRole('button',{name:'Switch to dark theme'}).click();assert.equal(await p.locator('html').getAttribute('data-theme'),'dark');await p.reload();assert.equal(await p.locator('html').getAttribute('data-theme'),'dark');
await p.goto(path('/#home'));await p.getByRole('heading',{name:'Your first steps.'}).waitFor();await p.screenshot({path:'docs/dark-desktop.png',fullPage:true});
await p.getByRole('button',{name:'Switch to light theme'}).click();
await p.goto(path('/#home'));
await p.evaluate(async()=>{await navigator.serviceWorker.ready; if(!navigator.serviceWorker.controller) await new Promise(r=>navigator.serviceWorker.addEventListener('controllerchange',r,{once:true}));});
await ctx.setOffline(true);await p.reload();await p.getByRole('heading',{name:'Your first steps.'}).waitFor();await p.getByRole('link',{name:'Begin learning'}).click();await p.getByRole('heading',{name:'Begin with a sincere intention'}).waitFor();await ctx.setOffline(false);
const mobile=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,colorScheme:'light'});const m=await mobile.newPage();m.on('pageerror',e=>errors.push(e.message));
for(const route of ['home','journey','day/1','guides','guide/wudu','guide/salah','duas','glossary','about']){
 await m.goto(path('/#'+route));await m.waitForTimeout(130);await m.locator('main h1').waitFor();await m.evaluate(()=>document.fonts.ready);assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+' horizontal overflow');
 if(['home','journey','guide/wudu','duas'].includes(route))await m.screenshot({path:'docs/mobile-'+route.replace('/','-')+'.png',fullPage:false});
}
await m.setViewportSize({width:320,height:740});for(const route of ['home','journey','guide/wudu','duas']){await m.goto(path('/#'+route));await m.waitForTimeout(120);assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'320px '+route+' overflow');} assert.deepEqual(errors,[]);await browser.close();console.log('PASS: 30 lessons, 4 guide flows, dua glossary search, persistent progress, theme, offline cache and 9 mobile route checks.');
