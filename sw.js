const prefix='sonic-vinyl:'+self.registration.scope+':', name=prefix+'9afd6f1cc4da7bff'
const files=["./","./groove-lab.html","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./mark.svg","./vinyl.webp","./assets/index-CKWtrkQT.js","./assets/index-MFdM2Clf.css","./assets/jsQR-DteXcAGb.js","./assets/pixels.worker-ZT3tflZ_.js","./assets/scan.worker-B6-ugS3A.js"]
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k))))))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(name).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))
})