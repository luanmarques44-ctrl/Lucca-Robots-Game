// The build injects a content revision and the exact production files.
const revision = "a5dfc7106b3988cfae1707a8";
const files = ["assets/App-BqSByiSq.css","assets/App-Cvtr7WtI.js","assets/IMG_4573_1780875254934-DqEJK1sx.webp","assets/IMG_4574_1780875254934-r-TXLELR.webp","assets/IMG_4575_1780875254934-exwUvHTy.webp","assets/IMG_4576_1780875254934-B2FNCpyL.webp","assets/IMG_4577_1780875254934-DRZOoaeW.webp","assets/IMG_4578_1780875254934-DPlkIXSO.webp","assets/IMG_4579_1780875254934-Ca9_MXFX.webp","assets/IMG_4581_1780875254934-DkvQlPQk.webp","assets/IMG_4586_1780875254934-Bwfnirox.webp","assets/cabecaDura-costas-BFfxsQpV.webp","assets/cabecaDura-frente-CkpYON-u.webp","assets/cabecaDura-perfil-Bz8LJF_O.webp","assets/client-C_cnB8fX.js","assets/espinhoso-costas-CNJnv356.webp","assets/espinhoso-frente-ByY0elcb.webp","assets/espinhoso-perfil-goBpusqu.webp","assets/index-BaqtNuBJ.js","assets/index-BmYMCA4q.css","assets/index-CRfKnEgO.js","assets/index-CmdrYYXl.js","assets/lancaChamas-costas-oWxaHJcV.webp","assets/lancaChamas-frente-Dks7owKw.webp","assets/lancaChamas-perfil-DgagKi3s.webp","assets/magico-costas-DYPJXcfV.webp","assets/magico-frente-DY2lzfPk.webp","assets/magico-perfil-B-RDTwjc.webp","assets/martelaca-costas-B11d1_yl.webp","assets/martelaca-frente-BgCUYIyE.webp","assets/martelaca-perfil-N9UYhDNp.webp","assets/ostronauti-costas-C9-8g28C.webp","assets/ostronauti-frente-pZCPqgfy.webp","assets/ostronauti-perfil-BZ-K9iay.webp","assets/senhorTempo-costas-C19ozpgQ.webp","assets/senhorTempo-frente-CJg9Ud-j.webp","assets/senhorTempo-perfil-CWvrU9-k.webp","index.html","favicon.svg","manifest.webmanifest","apple-touch-icon.png","icon-192.png","icon-512.png"];
const scope = self.registration.scope;
const cachePrefix = 'lucca-offline:' + scope + ':';
const cacheName = cachePrefix + revision;
const shell = new URL('./', scope).href;
const indexPath = new URL('index.html', scope).pathname;
const urls = files.map(file => file === 'index.html' ? shell : new URL(file, scope).href);
const assets = new Set(urls);
let completed = 0;

async function announce() {
  const clients = await self.clients.matchAll({ type:'window', includeUncontrolled:true });
  for (const client of clients) client.postMessage({ type:'lucca-precache', completed, total:urls.length, revision });
}

self.addEventListener('message', event => {
  if (event.data?.type === 'lucca-progress') event.waitUntil(announce());
});

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    try {
      await announce();
      const saveFile = async url => {
        const response = await fetch(new Request(url, { cache:'reload', credentials:'same-origin' }));
        if (!response.ok || response.redirected) throw new Error('Arquivo indisponível');
        const type = response.headers.get('content-type') || '';
        if (url === shell) {
          if (!(await response.clone().text()).includes('id="launch-panel"')) throw new Error('Página inesperada');
        } else if (type.includes('text/html')) {
          throw new Error('Recurso inesperado');
        }
        await cache.put(url, response);
        completed += 1;
        await announce();
      };
      for (let start = 0; start < urls.length; start += 4) {
        const batch = await Promise.allSettled(urls.slice(start, start + 4).map(saveFile));
        if (batch.some(result => result.status === 'rejected')) throw new Error('Download incompleto');
      }
      await self.skipWaiting();
    } catch (error) {
      await caches.delete(cacheName);
      throw error;
    }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    // An already-open tab can still ask for a chunk from the preceding build.
    const previous = (await caches.keys()).filter(key => key.startsWith(cachePrefix) && key !== cacheName);
    await Promise.all(previous.slice(0, -1).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const navigation = request.mode === 'navigate' && (url.pathname === new URL(scope).pathname || url.pathname === indexPath);
  const priorChunk = url.href.startsWith(new URL('assets/', scope).href);
  if (!navigation && !assets.has(url.href) && !priorChunk) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if(navigation) {
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),2500);
      try {
        const fresh=await fetch(new Request(shell,{cache:'reload',credentials:'same-origin',signal:controller.signal}));
        if(fresh.ok && !fresh.redirected &&
           (await fresh.clone().text()).includes('id="launch-panel"')) return fresh;
      } catch {
        // A failed connection must not prevent an installed game from starting.
      } finally {
        clearTimeout(timeout);
      }
    }
    const cached = await cache.match(navigation ? shell : request);
    if (cached) return cached;
    if (priorChunk) {
      const older = (await caches.keys()).filter(key => key.startsWith(cachePrefix) && key !== cacheName);
      for (const key of older.reverse()) {
        const prior = await (await caches.open(key)).match(request);
        if (prior) return prior;
      }
    }
    return fetch(request);
  })());
});
