/* ColdStock : l'appli s'ouvre sans réseau. Les données hors ligne sont gérées par Firebase (file d'attente envoyée au retour du réseau). */
const CACHE="coldstock-v27";            /* écran de l'appli : renouvelé à chaque mise à jour */
const LIBS="coldstock-libs-1";         /* bibliothèques : conservées d'une mise à jour à l'autre */
const SHELL=["./","index.html","config.js","manifest.json","icon-180.png","icon-192.png","icon-512.png"];
const LIB_URLS=[
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js",
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js",
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js",
  "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"
];
self.addEventListener("install",e=>{e.waitUntil(Promise.all([
  caches.open(CACHE).then(c=>c.addAll(SHELL)),
  caches.open(LIBS).then(c=>Promise.all(LIB_URLS.map(u=>c.match(u).then(hit=>hit||fetch(new Request(u,{mode:"no-cors"})).then(r=>c.put(u,r)).catch(()=>{})))))
]).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==LIBS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function timeout(ms){return new Promise((_,ko)=>setTimeout(()=>ko(new Error("timeout")),ms))}
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET")return;
  if(u.hostname.endsWith("googleapis.com")&&!u.hostname.startsWith("fonts"))return; /* Firestore / Auth : jamais en cache */
  if(u.origin===location.origin){ /* réseau d'abord (3 s max si le signal est faible), sinon la copie enregistrée */
    const net=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r});
    e.respondWith(Promise.race([net,timeout(3000)]).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html")).then(r=>r||net)));
    return}
  if(/gstatic\.com|cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.hostname)){ /* bibliothèques et polices : copie enregistrée d'abord */
    e.respondWith(caches.open(LIBS).then(c=>c.match(e.request,{ignoreVary:true}).then(r=>r||fetch(e.request).then(res=>{c.put(e.request,res.clone());return res}))))}
});
