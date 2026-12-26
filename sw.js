// Static assets only. No analytics, no external network caching.
const CACHE='sabil-v1-20261226';
const ASSETS=['./','./index.html','./style.css','./app.js','./data.js','./manifest.webmanifest','./assets/icon.svg','./assets/path.svg','./assets/icon-192.png','./assets/icon-512.png','./assets/fonts/CormorantGaramond_400Regular.ttf','./assets/fonts/CormorantGaramond_700Bold.ttf','./assets/fonts/DMSans_400Regular.ttf','./assets/fonts/DMSans_700Bold.ttf','./assets/fonts/NotoNaskhArabic-Regular.ttf'];
const scope=new URL(self.registration.scope);
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('sabil-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{
 const request=event.request;const url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 if(request.mode==='navigate'){
  event.respondWith(fetch(request).catch(()=>caches.open(CACHE).then(cache=>cache.match('./index.html'))));
 }else{
  event.respondWith(caches.open(CACHE).then(cache=>cache.match(request).then(found=>found||fetch(request))));
 }
});
