/* sw.js: שומר את קבצי המשחק במחשב, כדי שייפתח מהר גם בפתיחה הבאה.
   שיטה: מציג מיד את מה ששמור, ובמקביל מעדכן ברקע. עדכון באתר מגיע בפתיחה הבאה.
   לא נוגע בבקשות שאינן מהאתר עצמו, בקבצי שמע גדולים ובבקשות חלקיות (Range). */
const CACHE = "yanshufi-v12";
const SKIP_AUDIO = /\/audio\/.*\.(mp3|ogg|wav|m4a|webm)$/i;

const PAGE = "המסע של ינשופי.html";

/** בהתקנה שומר מראש את העמוד ואת כל מה שהוא טוען (חבילות, עיצוב, מפת הקלטות), כדי שהמשחק יעבוד בלי רשת כבר אחרי הביקור הראשון.
    כשל כלשהו לא מפיל את ההתקנה. */
async function precache() {
  const cache = await caches.open(CACHE);
  const pageUrl = new URL(encodeURIComponent(PAGE), self.registration.scope).href;
  const res = await fetch(pageUrl);
  if (!res.ok) return;
  const html = await res.clone().text();
  await cache.put(pageUrl, res);
  const urls = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map((m) => m[1]).filter((u) => !/^(https?:|mailto:|tel:)/.test(u));
  await Promise.all(urls.map((u) => cache.add(new URL(u, pageUrl).href).catch(() => {})));
}

self.addEventListener("install", (e) => {
  e.waitUntil(precache().catch(() => {}));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  if (req.headers.has("range") || SKIP_AUDIO.test(url.pathname)) return;
  e.respondWith(serve(e, req));
});

/** מחזיר את הגרסה השמורה מיד, ומעדכן אותה ברקע. אם אין שמורה: מהרשת. */
async function serve(e, req) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(req);
  const refresh = fetch(req)
    .then((res) => { if (res.ok) cache.put(req, res.clone()); return res; })
    .catch(() => saved);
  if (saved) { e.waitUntil(refresh); return saved; }
  return refresh;
}
