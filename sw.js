const C = "furniture-trial-v6";
const SHELL = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png"];
const SCOPE = self.registration.scope;
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then((c) => Promise.all(SHELL.map((u) => fetch(u, { cache: "no-store" }).then((r) => { if (r.ok) return c.put(u === "./" ? SCOPE : new URL(u, SCOPE).href, r); }).catch(() => {})))));
});
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== C).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  const nav = r.mode === "navigate", key = nav ? SCOPE : r.url;
  e.respondWith((async () => {
    const c = await caches.open(C);
    let hit = await c.match(key, { ignoreSearch: true }), old = hit ? hit.clone() : null;
    const net = fetch(nav ? SCOPE : r, { cache: "no-store" }).then(async (res) => {
      if (res && res.ok) {
        if (nav && hit) { try { if ((await old.text()) !== (await res.clone().text())) { await new Promise((r) => setTimeout(r, 2000)); (await self.clients.matchAll()).forEach((cl) => cl.postMessage({ t: "upd" })); } } catch (x) {} }
        await c.put(key, res.clone());
        if (nav) await c.put(new URL("index.html", SCOPE).href, res.clone());
        return res;
      }
      return res;
    }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    const res = await net;
    return res || (nav ? (await c.match(new URL("index.html", SCOPE).href)) : null) || new Response("لا يوجد اتصال بالإنترنت ولم يتم تخزين هذه الصفحة بعد.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  })());
});
