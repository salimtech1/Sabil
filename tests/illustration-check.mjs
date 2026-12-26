import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),args:['--no-sandbox','--disable-dev-shm-usage'],headless:true});
const base=process.env.SABIL_URL||'http://127.0.0.1:8765';
const page=await browser.newPage({viewport:{width:1280,height:900},colorScheme:'light'});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
for(const [guide,count] of [['wudu',7],['salah',8]]){
 await page.goto(base+'/#guide/'+guide);await page.locator('#guide-step[data-guide="'+guide+'"]').waitFor();
 for(let i=1;i<=count;i++){
  await page.getByRole('button',{name:'Step '+i,exact:true}).click();
  const art=page.locator('figure.step-image.detailed');
  assert.equal(await art.count(),1);
  assert.ok(await art.locator('svg[role=img]').getAttribute('aria-label'));
  assert.ok((await art.boundingBox()).width>=300);
  if(process.env.SABIL_REVIEW_DIR)await art.screenshot({path:process.env.SABIL_REVIEW_DIR+'/'+guide+'-'+i+'.png'});
  if(guide==='salah'&&i===8)await page.screenshot({path:'docs/salah-final-sitting.png',fullPage:false});
 }
}
await page.setViewportSize({width:390,height:844});
await page.goto(base+'/#guide/salah');await page.getByRole('button',{name:'Step 8',exact:true}).click();await page.locator('.step-image.detailed').waitFor();
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
await page.screenshot({path:'docs/mobile-salah.png',fullPage:false});
assert.deepEqual(errors,[]);
await browser.close();
console.log('PASS: 15 original worship illustrations render; desktop and mobile prayer guide checked.');
