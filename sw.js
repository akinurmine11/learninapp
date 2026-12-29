// Cache only LexiLab's static app shell. Learning data remains in localStorage.
const CACHE='lexilab-learninapp-shell-v1-1';
const SHELL=['./','./index.html','./style.css','./words.js','./app.js','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{const cache=await caches.open(CACHE);for(const path of SHELL){const response=await fetch(path,{cache:'reload',credentials:'same-origin'});if(!response.ok||new URL(response.url).origin!==self.location.origin)throw Error('Missing app asset');await cache.put(path,response)}await self.skipWaiting()})());
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('lexilab-learninapp-shell-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==self.location.origin)return;
  if(event.request.mode==='navigate'){
    event.respondWith((async()=>{try{return await fetch(event.request)}catch{return await caches.match('./index.html')||Response.error()}})());return;
  }
  const asset=SHELL.find(path=>new URL(path,self.registration.scope).href===url.href);
  if(asset)event.respondWith((async()=>await caches.match(asset)||await fetch(event.request))());
});
