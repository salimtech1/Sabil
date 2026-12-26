import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {practiceSteps,phrases,faq,extraSources} from '../practice.js';
import {sources} from '../data.js';
const refs={...sources,...extraSources};
for(const step of practiceSteps){assert.ok(step.refs.every(r=>refs[r]));assert.ok(step.words.every(r=>phrases[r]));}
assert.equal(practiceSteps.filter(s=>s.pose===4).length,4);
assert.equal(practiceSteps.filter(s=>s.quran).length,2);
assert.ok(Object.values(phrases).every(p=>refs[p.ref]));
assert.equal(Object.values(phrases).filter(p=>p.human).length,4);
assert.ok(faq.every(([,q,a,r])=>q&&a&&r.every(x=>refs[x])));
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),args:['--no-sandbox','--disable-dev-shm-usage','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'],headless:true});
const ctx=await browser.newContext({viewport:{width:1440,height:920},colorScheme:'light'});
const base=process.env.SABIL_URL||'http://127.0.0.1:8765';
const p=await ctx.newPage();const errors=[];
p.on('pageerror',e=>errors.push(e.message));
try{
 await p.goto(base+'/#home');await p.getByRole('link',{name:'Guided salah practice'}).click();
 await p.locator('#practice-heading').waitFor();
 for(let i=0;i<practiceSteps.length;i++){
  assert.equal(await p.locator('#practice-heading').textContent(),practiceSteps[i].title);
  assert.equal(await p.locator('.practice-meter [role=progressbar]').getAttribute('aria-valuenow'),String(i+1));
  await p.getByRole('button',{name:i===practiceSteps.length-1?'Finish practice':'Next step →',exact:true}).click();
 }
 await p.getByRole('heading',{name:'You reached the end of the two-unit sequence.'}).waitFor();
 await p.getByRole('button',{name:'Practice again'}).click();
 await p.locator('#practice-jump').selectOption('3');
 await p.getByRole('heading',{name:'Bow (ruku)',exact:true}).waitFor();
 await p.screenshot({path:'docs/salah-practice.png',fullPage:true});
 await p.getByRole('link',{name:'Practice phrase →'}).last().click();
 await p.getByRole('heading',{name:'Listen and repeat',exact:true}).waitFor();
 await p.getByRole('heading',{name:'In bowing'}).waitFor();
 await p.getByRole('button',{name:'Listen',exact:true}).click();
 assert.ok((await p.locator('.audio-status').textContent()).length);
 // Test supported-voice behavior without synthesizing or uploading test audio.
 await p.evaluate(()=>{
   const deviceVoice={lang:'ar-SA',localService:true,name:'Test local Arabic'};
   const cloudVoice={lang:'ar-SA',localService:false,name:'Test cloud Arabic'};
   Object.defineProperty(window.speechSynthesis,'getVoices',{configurable:true,value:()=>[cloudVoice,deviceVoice]});
   Object.defineProperty(window.speechSynthesis,'speak',{configurable:true,value:u=>{window._speechTest={text:u.text,rate:u.rate,lang:u.lang};u.onstart?.();u.onend?.()}});
   // A browser SpeechSynthesisUtterance requires a real platform voice object; use a stub for this test only.
   window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};
 });
 await p.getByRole('button',{name:'Slow',exact:true}).click();
 assert.deepEqual(await p.evaluate(()=>window._speechTest),{text:phrases.ruku.ar,rate:.72,lang:'ar-SA'});
 assert.match(await p.locator('.audio-status').textContent(),/Your turn/);
 await p.getByRole('button',{name:'Record my voice'}).click();
 await p.getByRole('button',{name:'Stop recording'}).waitFor();
 await p.waitForTimeout(900);await p.getByRole('button',{name:'Stop recording'}).click();
 await p.locator('audio.practice-recording:not([hidden])').waitFor();assert.match(await p.locator('audio.practice-recording').getAttribute('src'),/^blob:/);
 await p.locator('#phrase-select').selectOption('dua-0');
 await p.getByRole('link',{name:'Listen to human recitation ↗'}).waitFor();
 assert.equal(await p.getByRole('link',{name:'Listen to human recitation ↗'}).getAttribute('href'),'https://quran.com/20/114');
 assert.equal(await p.locator('[data-listen]').count(),0);
 assert.equal(await p.locator('audio.practice-recording').getAttribute('src'),null);
 await p.getByRole('button',{name:'Record my voice'}).click();await p.getByRole('button',{name:'Stop recording'}).waitFor();
 await p.locator('#phrase-select').selectOption('dua-1');await p.getByRole('heading',{name:'Good in both worlds'}).waitFor();assert.equal(await p.locator('audio.practice-recording').getAttribute('src'),null);
 await p.screenshot({path:'docs/pronunciation.png',fullPage:true});
 await p.goto(base+'/#faq');await p.locator('#faq-search').fill('cannot safely use water');assert.equal(await p.locator('.faq-row').count(),1);
 await p.locator('.faq-row summary').click();assert.match(await p.locator('.faq-answer').innerText(),/tayammum/);
 await p.locator('#faq-search').fill('');await p.screenshot({path:'docs/faq.png',fullPage:true});
 await p.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise(r=>navigator.serviceWorker.addEventListener('controllerchange',r,{once:true}));});
 await ctx.setOffline(true);await p.reload();await p.getByRole('heading',{name:'New Muslim questions'}).waitFor();
 await p.goto(base+'/#practice');await p.getByRole('heading',{name:'Practice a two-unit salah'}).waitFor();
 await ctx.setOffline(false);
 const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,colorScheme:'light'});const m=await mobile.newPage();m.on('pageerror',e=>errors.push(e.message));
 for(const route of ['practice','pronunciation/tashahhud','pronunciation/dua-0','faq']){
  await m.goto(base+'/#'+route);await m.locator('main h1').waitFor();await m.evaluate(()=>document.fonts.ready);
  assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+' overflow');
  if(route==='practice'){await m.locator('#practice-jump').selectOption('3');await m.screenshot({path:'docs/mobile-practice.png',fullPage:false})}
  await m.setViewportSize({width:320,height:780});assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+' 320px overflow');await m.setViewportSize({width:390,height:844});
 }
 assert.deepEqual(errors,[]);
 console.log('PASS: complete 17-step two-rakah flow, phrase links, local voice fallback, fake-mic record/playback, Quran human-audio path, FAQ, offline and responsive screens.');
}finally{await browser.close()}
