# Service Worker Cache module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/service-worker-cache/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [service-worker-cache.md](service-worker-cache.md).

---

## Main path

## A proxy in the page · Page එක ඇතුළේ proxy එකක්

### 1. Register and install · Register කරලා install කරනවා

**Watch:** The laptop’s page calls register("/sw.js"). The service worker is fetched from the Shop server and installed (“registered · scope /”); its install event fetches the four app-shell files and stores them in Cache Storage (“shop-v1 · 4 files”).

**බලන්න:** Laptop එකේ page එක register("/sw.js") call කරනවා. Service worker එක Shop server එකෙන් fetch කරලා install කරනවා (“register කළා · scope /”); ඒකේ install event එක app-shell files හතර fetch කරලා Cache Storage එකේ තියනවා (“shop-v1 · files 4”).

#### Beginner

**In simple words**

The shop gives your browser a little helper who lives next to the page. On its first day, the helper fetches the shop’s most important pieces and puts them on its own shelf, so they’re always close by.

**Like in real life**

A new shop assistant who stocks the shelf behind the counter before the first customer arrives.

**සරලව කිව්වොත්**

කඩේ ඔයාගේ browser එකට page එක ළඟ ඉන්න පොඩි උදව්කාරයෙක් දෙනවා. පළවෙනි දවසේ, උදව්කාරයා කඩේ වැදගත්ම කෑලි අරගෙන ඒකේම shelf එකේ තියනවා, ඒ නිසා ඒවා හැමවෙලේම ළඟින්ම තියෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පළවෙනි customer එන්න කලින් counter එක පිටිපස්සේ shelf එක පුරවන අලුත් shop assistant කෙනෙක් වගේ.

#### Advanced

**How it works**

- **A service worker:** is a JavaScript file the browser runs in the background, off the main thread and without DOM access. It acts like a proxy for its pages.
- **Requirements::** a secure context (HTTPS, or localhost for development), and a script on the same origin. Its scope is the folder it lives in: /sw.js can control the whole site, /js/sw.js only /js/… (unless the server allows more with Service-Worker-Allowed).
- **install:** is always the first event. event.waitUntil() keeps it installing until the cache is filled; if anything fails, this version is thrown away. Filling the cache here is called precaching.

**Example**

_Register, then pre-cache on install_

```
navigator.serviceWorker.register("/sw.js");

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("shop-v1").then((cache) =>
      cache.addAll(["/", "/app.css", "/app.js", "/offline.html"]),
    ),
  );
});
```

**මෙය වැඩ කරන හැටි**

- **Service worker එකක්:** කියන්නේ browser එක background එකේ, main thread එකෙන් පිට, DOM access නැතුව run කරන JavaScript file එකක්. ඒක ඒකේ pages වලට proxy එකක් වගේ වැඩ කරනවා.
- **අවශ්‍යතා::** secure context එකක් (HTTPS, නැත්නම් development වලට localhost), සහ එකම origin එකේ script එකක්. ඒකේ scope එක ඒක තියෙන folder එක: /sw.js මුළු site එකම control කරන්න පුළුවන්, /js/sw.js /js/… විතරයි (server එක Service-Worker-Allowed එකෙන් වැඩිපුර ඉඩ දෙන්නේ නැත්නම්).
- **install:** හැමවෙලේම පළවෙනි event එක. event.waitUntil() cache එක පිරෙනකම් ඒක install වෙමින් තියනවා; මොනවා හරි fail වුණොත්, මේ version එක විසි කරනවා. මෙතන cache එක පුරවන එකට precaching කියනවා.

**උදාහරණය**

_Register කරලා, install එකේදී pre-cache කරනවා_

```
navigator.serviceWorker.register("/sw.js");

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("shop-v1").then((cache) =>
      cache.addAll(["/", "/app.css", "/app.js", "/offline.html"]),
    ),
  );
});
```

_Words to know:_ Service worker, Scope, Precaching, App shell · _Message:_ register("/sw.js")

---

### 2. Taking control · Control එක භාර ගන්නවා

**Watch:** The worker activates, but the page that registered it keeps loading without it (“not controlled yet”). The shopper opens the shop again: this time the page is controlled (“controls this tab”), and every request from it, here GET /api/products/42, goes first to the service worker’s fetch handler.

**බලන්න:** Worker එක activate වෙනවා, හැබැයි ඒක register කරපු page එක ඒක නැතුවම load වෙනවා (“තාම control කරන්නේ නැහැ”). Shopper ආයෙත් කඩේ open කරනවා: මේ පාර page එක control වෙනවා (“මේ tab එක control කරනවා”), ඒකේ හැම request එකක්ම, මෙතන GET /api/products/42, මුලින්ම යන්නේ service worker එකේ fetch handler එකට.

#### Beginner

**In simple words**

The helper starts work, but the page that was already open doesn’t know about it yet. From the next visit on, every question the page asks goes to the helper first, and the helper decides where the answer comes from.

**Like in real life**

The new assistant starts after lunch, so the morning customers were already served the old way.

**සරලව කිව්වොත්**

උදව්කාරයා වැඩ පටන් ගන්නවා, හැබැයි දැනටමත් open කරලා තිබ්බ page එක ඒ ගැන තාම දන්නේ නැහැ. ඊළඟ visit එකේ ඉඳන්, page එක අහන හැම ප්‍රශ්නයක්ම මුලින් උදව්කාරයාට යනවා, උත්තරය එන්නේ කොහෙන්ද කියලා උදව්කාරයා තීරණය කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් assistant වැඩ පටන් ගන්නේ දවල් කෑමෙන් පස්සේ, ඒ නිසා උදේ customers ලට සේවය කළේ පරණ විදිහට.

#### Advanced

**How it works**

- **The first worker activates at once,:** without waiting for pages to close.
- **A page keeps the worker it started with::** the page that registered the worker isn’t controlled until it’s reloaded. clients.claim() in activate takes control of open pages at once; it only matters on that first load.
- **The fetch event:** fires for every request from a controlled page in scope: pages, scripts, images, API calls. If the handler calls event.respondWith(), it decides the answer; if not, the browser goes to the network as usual.
- **Navigation preload:** can start a page’s network request while the worker is still starting up.

**Example**

_activate and fetch_

```
self.addEventListener("activate", (event) => {
  event.waitUntil(clients.claim()); // optional: control open pages now
});

self.addEventListener("fetch", (event) => {
  event.respondWith(/* a strategy, chosen per request */);
});
```

**මෙය වැඩ කරන හැටි**

- **පළවෙනි worker එක එතනම activate වෙනවා,:** pages වහනකම් බලන් ඉන්නේ නැතුව.
- **Page එකක් පටන් ගත්ත worker එකම තියාගන්නවා::** worker එක register කරපු page එක reload කරනකම් control වෙන්නේ නැහැ. activate එකේ clients.claim() open pages එතනම control කරනවා; ඒක වැදගත් වෙන්නේ ඒ පළවෙනි load එකේදී විතරයි.
- **fetch event එක:** scope එක ඇතුළේ control වෙන page එකක හැම request එකකටම fire වෙනවා: pages, scripts, images, API calls. Handler එක event.respondWith() call කළොත්, උත්තරය තීරණය කරන්නේ ඒක; නැත්නම්, browser එක සාමාන්‍ය විදිහට network එකට යනවා.
- **Navigation preload:** එකට worker එක තාම පටන් ගනිද්දීම page එකක network request එක පටන් ගන්න පුළුවන්.

**උදාහරණය**

_activate සහ fetch_

```
self.addEventListener("activate", (event) => {
  event.waitUntil(clients.claim()); // optional: control open pages now
});

self.addEventListener("fetch", (event) => {
  event.respondWith(/* a strategy, chosen per request */);
});
```

_Words to know:_ Controlled page, Fetch handler · _Message:_ GET product 42

---

## Strategies · Strategies

### 3. Cache first · Cache first

**Watch:** The page asks for /app.js. The service worker’s Cache first station lights up; it finds the file in Cache Storage and answers with it (“from Cache Storage · no network”). The Shop server isn’t asked.

**බලන්න:** Page එක /app.js ඉල්ලනවා. Service worker එකේ Cache first station එක පත්තු වෙනවා; ඒක Cache Storage එකේ file එක හොයාගෙන ඒකෙන් උත්තර දෙනවා (“Cache Storage · network නැහැ”). Shop server එකෙන් අහන්නේ නැහැ.

#### Beginner

**In simple words**

For the shop’s own pieces, the helper always looks on its shelf first. They’re there, so you get them straight away, even before the shop could have answered.

**Like in real life**

Grabbing the salt from your own cupboard instead of going to the shop.

**සරලව කිව්වොත්**

කඩේම කෑලි වලට, උදව්කාරයා හැමවෙලේම මුලින් බලන්නේ ඒකේ shelf එකේ. ඒවා එතන තියෙනවා, ඒ නිසා කඩේට උත්තර දෙන්න කලින්වත් ඔයාට ඒවා එතනම ලැබෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩේට යනවා වෙනුවට ඔයාගේම අල්මාරියෙන් ලුණු ගන්නවා වගේ.

#### Advanced

**How it works**

- **Cache first::** answer from the cache; go to the network only if it’s missing (and cache that answer). The network is never asked for what’s already there.
- **Good for files that don’t change under the same name::** hashed bundles, fonts, icons, the precached app shell.
- **Risky for files that do change under the same name,:** such as index.html: nothing ever replaces them unless a new worker version does (scenario “Stuck on the old version”).
- **Workbox::** new CacheFirst(); its precaching (precacheAndRoute) also serves cache-first, and updates files by their revision in a new worker version.

**Example**

_Cache first, by hand and with Workbox_

```
// By hand
event.respondWith(
  caches.match(event.request).then((cached) => cached ?? fetch(event.request)),
);

// Workbox
registerRoute(({ request }) => request.destination === "script", new CacheFirst());
```

**මෙය වැඩ කරන හැටි**

- **Cache first::** cache එකෙන් උත්තර දෙන්න; නැත්නම් විතරක් network එකට යන්න (ඒ උත්තරයත් cache කරන්න). දැනටමත් තියෙන දේකට network එකෙන් කවදාවත් අහන්නේ නැහැ.
- **එකම නමින් වෙනස් නොවෙන files වලට හොඳයි::** hashed bundles, fonts, icons, pre-cache කරපු app shell එක.
- **එකම නමින් වෙනස් වෙන files වලට අවදානම්,:** index.html වගේ: අලුත් worker version එකක් නොකර නම් ඒවා කවදාවත් replace වෙන්නේ නැහැ (scenario “පරණ version එකේ හිරවෙලා”).
- **Workbox::** new CacheFirst(); ඒකේ precaching (precacheAndRoute) එකත් cache-first විදිහට දෙනවා, අලුත් worker version එකක files ඒවායේ revision එකෙන් update කරනවා.

**උදාහරණය**

_Cache first, අතින් සහ Workbox එක්ක_

```
// By hand
event.respondWith(
  caches.match(event.request).then((cached) => cached ?? fetch(event.request)),
);

// Workbox
registerRoute(({ request }) => request.destination === "script", new CacheFirst());
```

_Words to know:_ Cache first · _Message:_ /app.js, from shop-v1

---

### 4. Network first · Network first

**Watch:** The page asks for /api/products/42. The Network first station lights up: the request goes to the Shop server, the answer comes back, and the worker keeps a copy in Cache Storage on the way (“network first · copy kept”).

**බලන්න:** Page එක /api/products/42 ඉල්ලනවා. Network first station එක පත්තු වෙනවා: request එක Shop server එකට යනවා, උත්තරය එනවා, worker එක එන ගමන් Cache Storage එකේ copy එකක් තියාගන්නවා (“network first · copy එකක්”).

#### Beginner

**In simple words**

For things that change, like prices, the helper asks the shop first. Every time it gets an answer, it also puts a copy on the shelf, just in case the shop can’t be reached next time.

**Like in real life**

Phoning the cinema for today’s times, and writing them on a note in case the phone line is down tomorrow.

**සරලව කිව්වොත්**

මිල වගේ වෙනස් වෙන දේවල් වලට, උදව්කාරයා මුලින් කඩෙන් අහනවා. උත්තරයක් ලැබෙන හැම පාරම, ඊළඟ පාර කඩේට යන්න බැරි වුණොත් කියලා, copy එකක් shelf එකෙත් තියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අද වෙලාවල් දැනගන්න සිනමා හලට call කරලා, හෙට phone line එක වැටුණොත් කියලා ඒවා note එකක ලියාගන්නවා වගේ.

#### Advanced

**How it works**

- **Network first::** try the network; on success, update the cache and answer; on failure, answer from the cache.
- **Good for data that should be current but is better old than missing::** product details, timelines, the HTML of pages.
- **A slow network makes it slow::** Workbox’s networkTimeoutSeconds falls back to the cache after a few seconds instead of waiting for the network to give up.
- **Workbox::** new NetworkFirst() caches successful (200) answers.

**Example**

_Network first with Workbox_

```
registerRoute(
  ({ url }) => url.pathname.startsWith("/api/"),
  new NetworkFirst({ cacheName: "shop-api", networkTimeoutSeconds: 3 }),
);
```

**මෙය වැඩ කරන හැටි**

- **Network first::** network එකෙන් try කරන්න; සාර්ථක නම්, cache එක update කරලා උත්තර දෙන්න; fail නම්, cache එකෙන් උත්තර දෙන්න.
- **අලුත්ම වෙන්න ඕනේ, හැබැයි නැති වෙනවට වඩා පරණ එක හොඳ data වලට හොඳයි::** product details, timelines, pages වල HTML.
- **හෙමින් network එකක් ඒක හෙමින් කරනවා::** Workbox එකේ networkTimeoutSeconds network එක අත්හරිනකම් බලන් ඉන්නේ නැතුව තත්පර කිහිපයකින් cache එකට වැටෙනවා.
- **Workbox::** new NetworkFirst() සාර්ථක (200) උත්තර cache කරනවා.

**උදාහරණය**

_Workbox එක්ක network first_

```
registerRoute(
  ({ url }) => url.pathname.startsWith("/api/"),
  new NetworkFirst({ cacheName: "shop-api", networkTimeoutSeconds: 3 }),
);
```

_Words to know:_ Network first · _Message:_ Keep a copy in shop-api

---

### 5. Stale-while-revalidate · Stale-while-revalidate

**Watch:** The page asks for /img/kettle-42.jpg. The Stale-while-revalidate station lights up: the worker answers at once from Cache Storage (“image at once”) and, at the same time, asks the Shop server; the new copy replaces the cached one (“refreshed in shop-img”).

**බලන්න:** Page එක /img/kettle-42.jpg ඉල්ලනවා. Stale-while-revalidate station එක පත්තු වෙනවා: worker එක Cache Storage එකෙන් එතනම උත්තර දෙනවා (“image එක එතනම”), ඒ වෙලාවෙම Shop server එකෙන් අහනවා; අලුත් copy එක cache කරපු එක replace කරනවා (“shop-img එකේ refresh කළා”).

#### Beginner

**In simple words**

For pictures, the helper hands you the one on the shelf straight away and, while you look at it, fetches a fresh one for next time.

**Like in real life**

The café pours you a cup from the pot while a fresh pot brews.

**සරලව කිව්වොත්**

පින්තූර වලට, උදව්කාරයා shelf එකේ තියෙන එක එතනම ඔයාට දෙනවා, ඔයා ඒක බලන ගමන් ඊළඟ පාරට අලුත් එකක් ගේනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් කේතලයක් හැදෙන ගමන් කෑම කඩේ තියෙන කේතලයෙන් ඔයාට කෝප්පයක් වත් කරනවා වගේ.

#### Advanced

**How it works**

- **Stale-while-revalidate in a service worker::** answer from the cache if there’s a copy, fetch from the network in parallel, and store the result for next time.
- **Unlike the HTTP directive,:** Workbox’s StaleWhileRevalidate “will always make a revalidation request, regardless of the age of the cached response”: there’s no window, and your code decides what happens.
- **Good for things where a slightly old copy is fine::** images, avatars, non-critical data.
- **Telling the page::** Workbox’s Broadcast Cache Update can tell the page when the refreshed copy is different.

**Example**

_Stale-while-revalidate with Workbox_

```
registerRoute(
  ({ url }) => url.pathname.startsWith("/img/"),
  new StaleWhileRevalidate({ cacheName: "shop-img" }),
);
```

**මෙය වැඩ කරන හැටි**

- **Service worker එකක stale-while-revalidate::** copy එකක් තියෙනවා නම් cache එකෙන් උත්තර දෙන්න, ඒ එක්කම network එකෙන් fetch කරන්න, ප්‍රතිඵලය ඊළඟ පාරට තියාගන්න.
- **HTTP directive එක වගේ නෙවෙයි,:** Workbox එකේ StaleWhileRevalidate “will always make a revalidation request, regardless of the age of the cached response”: window එකක් නැහැ, වෙන දේ තීරණය කරන්නේ ඔයාගේ code එක.
- **ටිකක් පරණ copy එකක් කමක් නැති දේවල් වලට හොඳයි::** images, avatars, එච්චර වැදගත් නැති data.
- **Page එකට කියන්න::** refresh කරපු copy එක වෙනස් නම් Workbox එකේ Broadcast Cache Update එකට page එකට කියන්න පුළුවන්.

**උදාහරණය**

_Workbox එක්ක stale-while-revalidate_

```
registerRoute(
  ({ url }) => url.pathname.startsWith("/img/"),
  new StaleWhileRevalidate({ cacheName: "shop-img" }),
);
```

_Words to know:_ Stale-while-revalidate (strategy) · _Message:_ Replace the copy in shop-img

---

### 6. Offline · Offline

**Watch:** The network drops (the wire to the Shop server breaks). The page still loads: the app shell comes from Cache Storage (Cache first). The product request fails on the network, so Network first answers with the copy kept in step 4 (“offline · last saved data”). The shopper opens /orders, which was never cached; the worker answers with offline.html (“offline.html shown”).

**බලන්න:** Network එක වැටෙනවා (Shop server එකට wire එක කැඩෙනවා). Page එක තාමත් load වෙනවා: app shell එක Cache Storage එකෙන් එනවා (Cache first). Product request එක network එකේ fail වෙනවා, ඒ නිසා Network first පියවර 4 දී තියාගත්තු copy එකෙන් උත්තර දෙනවා (“offline · save කරපු data”). Shopper කවදාවත් cache නොකරපු /orders open කරනවා; worker එක offline.html එකෙන් උත්තර දෙනවා (“offline.html පෙන්නුවා”).

#### Beginner

**In simple words**

The shop’s phone line is down. The helper still has the shop’s pieces and the last prices on its shelf, so the page works. For something it never kept, it shows a friendly “you’re offline” page instead of an error.

**Like in real life**

When the internet is down, your music app still plays the songs you downloaded.

**සරලව කිව්වොත්**

කඩේ phone line එක වැටිලා. උදව්කාරයාගේ shelf එකේ තාමත් කඩේ කෑලියි අන්තිම මිලයි තියෙනවා, ඒ නිසා page එක වැඩ කරනවා. කවදාවත් තියාගන්නැති දේකට, error එකක් වෙනුවට ලස්සන “ඔයා offline” page එකක් පෙන්නනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Internet එක නැති වෙලාවට, ඔයාගේ music app එක download කරපු සින්දු තාමත් play කරනවා.

#### Advanced

**How it works**

- **Offline is the payoff::** everything precached or kept by a strategy keeps working with no network at all.
- **A fallback for the rest::** when a page navigation fails and nothing is cached, answer with a precached offline.html. Without it, the shopper gets the browser’s own offline error page (scenario “Offline without a fallback”).
- **Writes need more::** a form submitted offline is lost unless the app stores it and sends it later (Background Sync, Offline-First Architecture).

**Example**

_An offline fallback for pages_

```
self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match("/offline.html")),
  );
});
```

**මෙය වැඩ කරන හැටි**

- **Offline තමයි ප්‍රතිලාභය::** pre-cache කරපු හරි strategy එකක් තියාගත්තු හරි හැම දෙයක්ම network එකක් නැතුවම වැඩ කරනවා.
- **ඉතුරු ඒවාට fallback එකක්::** page navigation එකක් fail වෙලා මුකුත් cache කරලා නැත්නම්, pre-cache කරපු offline.html එකකින් උත්තර දෙන්න. ඒක නැත්නම්, shopper ට browser එකේම offline error page එක ලැබෙනවා (scenario “Fallback එකක් නැතුව offline”).
- **Writes වලට තව දේවල් ඕනේ::** offline submit කරපු form එකක් app එක ඒක තියාගෙන පස්සේ යවන්නේ නැත්නම් නැති වෙනවා (Background Sync, Offline-First Architecture).

**උදාහරණය**

_Pages වලට offline fallback එකක්_

```
self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match("/offline.html")),
  );
});
```

_Words to know:_ Offline fallback · _Message:_ offline.html

---

## Updates and limits · Updates සහ සීමා

### 7. A new version waits · අලුත් version එකක් බලන් ඉන්නවා

**Watch:** The shop deploys a new sw.js (“sw.js v2 deployed”). When the shopper opens the shop, the browser fetches sw.js, sees it’s byte-different, and installs the new version, which fills shop-v2 (“v2 installed · waiting”). The open tab is still controlled by version 1 (“this tab · still v1”). When every tab of the shop is closed (“all tabs closed”), version 2 activates and deletes shop-v1 (“v2 active · shop-v1 deleted”).

**බලන්න:** කඩේ අලුත් sw.js එකක් deploy කරනවා (“sw.js v2 deploy කළා”). Shopper කඩේ open කරද්දී, browser එක sw.js fetch කරලා ඒක byte-different කියලා දැකලා, shop-v2 පුරවන අලුත් version එක install කරනවා (“v2 install කළා · බලන් ඉන්නවා”). Open tab එක තාම control කරන්නේ version 1 (“මේ tab එක · තාම v1”). කඩේ හැම tab එකක්ම වැහුවාම (“හැම tab එකක්ම වැහුවා”), version 2 activate වෙලා shop-v1 delete කරනවා (“v2 active · shop-v1 delete කළා”).

#### Beginner

**In simple words**

A new helper arrives with a new shelf. But the old helper is still serving you, and the shop doesn’t swap helpers in the middle of your visit. Once you’ve left, the new helper takes over and throws the old shelf away.

**Like in real life**

A new menu is printed, but tables that already ordered keep the old menu until they leave.

**සරලව කිව්වොත්**

අලුත් shelf එකක් එක්ක අලුත් උදව්කාරයෙක් එනවා. හැබැයි පරණ උදව්කාරයා තාම ඔයාට සේවය කරනවා, කඩේ ඔයාගේ visit එක මැද්දේ උදව්කාරයෝ මාරු කරන්නේ නැහැ. ඔයා ගියාට පස්සේ, අලුත් උදව්කාරයා භාර අරගෙන පරණ shelf එක විසි කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් menu එකක් print කළා, හැබැයි දැනටමත් order කරපු මේස යනකම් පරණ menu එකමයි.

#### Advanced

**How it works**

- **Update checks:** happen on navigation to a page in scope (and on events like push, at most once a day). The worker counts as new if sw.js is byte-different. Most browsers (including Chrome 68 and later) ignore caching headers when checking sw.js itself.
- **The new worker waits:** until no page uses the old one. A refresh isn’t enough, because the old and new page overlap; all tabs must close.
- **skipWaiting():** activates it at once, but then pages loaded by version 1 are served by version 2. Do it only if that can’t break anything, or ask the user first (“A new version is available: reload”).
- **activate:** is the place to delete old caches, so they don’t fill the user’s disk.

**Example**

_Delete old caches on activate_

```
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== "shop-v2").map((key) => caches.delete(key))),
    ),
  );
});
```

**මෙය වැඩ කරන හැටි**

- **Update checks:** වෙන්නේ scope එකේ page එකකට navigation එකකදී (සහ push වගේ events වලදී, දවසකට එක පාරක් උපරිමයෙන්). sw.js byte-different නම් worker එක අලුත් කියලා ගණන් කරනවා. ගොඩක් browsers (Chrome 68 සහ පස්සේ ඒවත් එක්ක) sw.js එකම check කරද්දී caching headers නොසලකා හරිනවා.
- **අලුත් worker එක බලන් ඉන්නවා:** කිසිම page එකක් පරණ එක පාවිච්චි නොකරනකම්. Refresh එකක් මදි, මොකද පරණ page එකයි අලුත් එකයි අතිච්ඡාදනය වෙනවා; හැම tab එකක්ම වහන්න ඕනේ.
- **skipWaiting():** ඒක එතනම activate කරනවා, හැබැයි එතකොට version 1 load කරපු pages වලට version 2 සේවය කරනවා. ඒකෙන් මුකුත් කැඩෙන්නේ නැත්නම් විතරක් කරන්න, නැත්නම් මුලින් user ගෙන් අහන්න (“අලුත් version එකක් තියෙනවා: reload කරන්න”).
- **activate:** කියන්නේ පරණ caches delete කරන තැන, ඒ නිසා ඒවා user ගේ disk එක පුරවන්නේ නැහැ.

**උදාහරණය**

_activate එකේදී පරණ caches delete කරනවා_

```
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== "shop-v2").map((key) => caches.delete(key))),
    ),
  );
});
```

_Words to know:_ Waiting worker, skipWaiting, Activate event · _Message:_ sw.js, version 2: byte-different

---

### 8. Layers and limits · Layers සහ සීමා

**Watch:** The service worker’s network request for /api/products/42 goes through the HTTP cache, which still has a fresh copy and answers it without reaching the Shop server (“answered by the HTTP cache”). Cache Storage shows it’s best-effort storage (“best-effort · may be evicted”).

**බලන්න:** /api/products/42 සඳහා service worker එකේ network request එක HTTP cache එක හරහා යනවා, ඒකේ තාම fresh copy එකක් තියෙනවා, Shop server එකට නොගිහින්ම උත්තර දෙනවා (“HTTP cache එකෙන් උත්තර”). Cache Storage එක ඒක best-effort storage කියලා පෙන්නනවා (“best-effort · evict වෙයි”).

#### Beginner

**In simple words**

The helper’s shelf isn’t the only cupboard: when the helper goes out to the shop, it passes the browser’s own cupboard first, which may answer instead. And if the computer runs out of space, the browser may empty the helper’s shelf.

**Like in real life**

Your fridge and the corner shop both have milk; the fridge gets checked first, and both can run out.

**සරලව කිව්වොත්**

උදව්කාරයාගේ shelf එක එකම අල්මාරිය නෙවෙයි: උදව්කාරයා කඩේට යද්දී, මුලින්ම browser එකේම අල්මාරිය පහු කරනවා, ඒකට ඒ වෙනුවට උත්තර දෙන්න පුළුවන්. Computer එකේ ඉඩ ඉවර වුණොත්, browser එකට උදව්කාරයාගේ shelf එක හිස් කරන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ fridge එකේයි හන්දියේ කඩේයි දෙකේම කිරි තියෙනවා; මුලින් check කරන්නේ fridge එක, දෙකේම ඉවර වෙන්න පුළුවන්.

#### Advanced

**How it works**

- **The order::** a controlled page’s request goes to the service worker first; its own fetch() goes through the HTTP cache, then the network. A long max-age can answer a “network first” request from the HTTP cache.
- **Cache Storage follows your code, not HTTP::** the Cache API “doesn’t honor HTTP caching headers”, and its entries don’t expire unless you delete them. Workbox’s expiration plugin limits age and count.
- **Storage is best-effort:** by default: under storage pressure the browser deletes the least recently used site’s data, all of it at once. navigator.storage.persist() asks to keep it; navigator.storage.estimate() shows usage; a full quota throws QuotaExceededError. Limits differ: Chromium allows up to 60% of the disk per site, Firefox 10% (and a 10 GiB group limit), and Safari also deletes script-written data after 7 days without user interaction when tracking prevention is on.
- **Shift-reload bypasses the service worker,:** and DevTools (Application → Service workers) offers “Update on reload” and “Skip waiting” for development.

**Example**

_How much space, and keeping it_

```
const { usage, quota } = await navigator.storage.estimate();
const kept = await navigator.storage.persist(); // true if granted
```

**මෙය වැඩ කරන හැටි**

- **පිළිවෙළ::** control වෙන page එකක request එක මුලින්ම service worker එකට යනවා; ඒකේම fetch() එක HTTP cache එක හරහා, ඊට පස්සේ network එකට යනවා. දිගු max-age එකකට “network first” request එකකට HTTP cache එකෙන් උත්තර දෙන්න පුළුවන්.
- **Cache Storage පිළිපදින්නේ ඔයාගේ code එක, HTTP නෙවෙයි::** Cache API එක “doesn’t honor HTTP caching headers”, ඔයා delete කරන්නේ නැත්නම් ඒකේ entries expire වෙන්නේ නැහැ. Workbox එකේ expiration plugin එක age සහ ගණන සීමා කරනවා.
- **Storage best-effort:** default විදිහට: storage pressure එකේදී browser එක අඩුවෙන්ම පාවිච්චි කරපු site එකේ data, ඔක්කොම එකපාරට delete කරනවා. navigator.storage.persist() ඒක තියාගන්න අහනවා; navigator.storage.estimate() usage පෙන්නනවා; quota එක පිරුණාම QuotaExceededError එකක් එනවා. සීමා වෙනස්: Chromium site එකකට disk එකෙන් 60% වෙනකම් ඉඩ දෙනවා, Firefox 10% (සහ 10 GiB group limit එකක්), Safari tracking prevention on නම් user interaction නැතුව දවස් 7කට පස්සේ script එකෙන් ලියපු data delete කරනවා.
- **Shift-reload service worker එක පනිනවා,:** development වලට DevTools (Application → Service workers) “Update on reload” සහ “Skip waiting” දෙනවා.

**උදාහරණය**

_ඉඩ කොච්චරද, ඒක තියාගන්නේ කොහොමද_

```
const { usage, quota } = await navigator.storage.estimate();
const kept = await navigator.storage.persist(); // true if granted
```

_Words to know:_ Cache layers, Best-effort storage, Eviction · _Message:_ Product 42, from the HTTP cache

---

## Scenarios

## Scenario: Stuck on the old version · පරණ version එකේ හිරවෙලා

A hand-written worker caches index.html cache-first. The shop deploys, but sw.js didn’t change, so no new worker installs and users keep the old page.

අතින් ලියපු worker එකක් index.html cache-first විදිහට cache කරනවා. කඩේ deploy කරනවා, හැබැයි sw.js වෙනස් වුණේ නැහැ, ඒ නිසා අලුත් worker එකක් install වෙන්නේ නැහැ, users ලට පරණ page එකමයි.

### 1. The page never updates · Page එක කවදාවත් update වෙන්නේ නැහැ

**Watch:** A hand-written worker caches /index.html cache-first in shop-v1. The shop deploys a new index.html and app.8c1d.js (“deployed: new index.html”), but sw.js is unchanged (“sw.js unchanged · no update”). The browser checks sw.js, finds it byte-identical, and installs nothing. The page keeps getting the old index.html from Cache Storage (“old index.html · from shop-v1”).

**බලන්න:** අතින් ලියපු worker එකක් /index.html cache-first විදිහට shop-v1 එකේ cache කරනවා. කඩේ අලුත් index.html සහ app.8c1d.js deploy කරනවා (“deploy: අලුත් index.html”), හැබැයි sw.js වෙනස් වෙලා නැහැ (“sw.js එකම · update නැහැ”). Browser එක sw.js check කරලා, ඒක byte-identical කියලා දැකලා, මුකුත් install කරන්නේ නැහැ. Page එකට දිගටම Cache Storage එකෙන් පරණ index.html ලැබෙනවා (“පරණ index.html · shop-v1 එකෙන්”).

#### Beginner

**In simple words**

The helper keeps handing out the old instructions page from its shelf, and nobody ever tells it there’s a new one.

**Like in real life**

A shop assistant who keeps giving out last year’s price list because nobody brought the new one to the counter.

**සරලව කිව්වොත්**

උදව්කාරයා ඒකේ shelf එකෙන් දිගටම පරණ උපදෙස් page එක දෙනවා, අලුත් එකක් තියෙනවා කියලා කවුරුත් ඒකට කවදාවත් කියන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් මිල ලැයිස්තුව counter එකට කවුරුත් ගෙනාවේ නැති නිසා දිගටම ගිය අවුරුද්දේ එක දෙන shop assistant කෙනෙක් වගේ.

#### Advanced

**How it works**

- **Only a byte-different sw.js installs a new worker,:** and only the new worker replaces precached files.
- **Fixes::** generate the precache list with revisions at build time (Workbox), so any changed file changes sw.js; or serve HTML network first.
- **A worker that serves its own old HTML:** can trap users until the worker itself changes.

**Example**

_Why nothing updates, and the fix_

```
// sw.js never changes, so no new worker is ever installed:
caches.open("shop-v1") → "/index.html" stored once, served cache-first forever

// Workbox: a build step writes the revisions into sw.js
precacheAndRoute([{ url: "/index.html", revision: "383676" }, …]);
```

**මෙය වැඩ කරන හැටි**

- **අලුත් worker එකක් install කරන්නේ byte-different sw.js එකක් විතරයි,:** pre-cache කරපු files replace කරන්නේත් අලුත් worker එක විතරයි.
- **විසඳුම්::** build කරද්දී revisions එක්ක precache list එක generate කරන්න (Workbox), එතකොට වෙනස් වුණු ඕනම file එකක් sw.js වෙනස් කරනවා; නැත්නම් HTML network first විදිහට දෙන්න.
- **තමන්ගේම පරණ HTML දෙන worker එකකට:** worker එකම වෙනස් වෙනකම් users හිර කරන්න පුළුවන්.

**උදාහරණය**

_මුකුත් update නොවෙන්නේ ඇයි, සහ විසඳුම_

```
// sw.js never changes, so no new worker is ever installed:
caches.open("shop-v1") → "/index.html" stored once, served cache-first forever

// Workbox: a build step writes the revisions into sw.js
precacheAndRoute([{ url: "/index.html", revision: "383676" }, …]);
```

_Words to know:_ Precaching, Cache first · _Message:_ sw.js, unchanged: byte-identical

---

## Scenario: Offline without a fallback · Fallback එකක් නැතුව offline

The network fails and the worker has nothing to fall back on, so the shopper sees the browser’s own offline error page.

Network එක fail වෙනවා, worker එකට වැටෙන්න තැනක් නැහැ, ඒ නිසා shopper ට browser එකේම offline error page එක පේනවා.

### 1. The browser’s offline page · Browser එකේ offline page එක

**Watch:** The worker’s handler for pages is only event.respondWith(fetch(event.request)). The network drops; the shopper opens /orders. The fetch fails, nothing catches it, and the tab shows the browser’s own offline error (“no fallback · browser error”).

**බලන්න:** Pages වලට worker එකේ handler එක event.respondWith(fetch(event.request)) විතරයි. Network එක වැටෙනවා; shopper /orders open කරනවා. Fetch එක fail වෙනවා, ඒක කිසිම දෙයක් අල්ලන්නේ නැහැ, tab එකේ browser එකේම offline error එක පේනවා (“fallback නැහැ · browser error”).

#### Beginner

**In simple words**

The phone line is down, and the helper has nothing on the shelf for this page and no “sorry, you’re offline” note either, so you get the browser’s error screen.

**Like in real life**

A shop with its shutters down and no sign on the door saying when it opens again.

**සරලව කිව්වොත්**

Phone line එක වැටිලා, උදව්කාරයාගේ shelf එකේ මේ page එකට මුකුත් නැහැ, “සමාවෙන්න, ඔයා offline” note එකකුත් නැහැ, ඒ නිසා ඔයාට browser එකේ error screen එක ලැබෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ආයෙ අරින්නේ කවදාද කියලා දොරේ board එකක්වත් නැතුව shutters වහපු කඩයක් වගේ.

#### Advanced

**How it works**

- **If the promise given to respondWith() rejects,:** the request fails as a network error.
- **The fix::** precache an offline.html and return it from a .catch() for navigations (step 6), or use Workbox’s offline fallback recipe.

**Example**

_Without and with a fallback_

```
// No fallback:
event.respondWith(fetch(event.request)); // offline: rejects → network error

// With a fallback:
event.respondWith(fetch(event.request).catch(() => caches.match("/offline.html")));
```

**මෙය වැඩ කරන හැටි**

- **respondWith() එකට දුන්න promise එක reject වුණොත්,:** request එක network error එකක් විදිහට fail වෙනවා.
- **විසඳුම::** offline.html එකක් pre-cache කරලා navigations වලට .catch() එකකින් ඒක return කරන්න (පියවර 6), නැත්නම් Workbox එකේ offline fallback recipe එක පාවිච්චි කරන්න.

**උදාහරණය**

_Fallback නැතුව සහ fallback එක්ක_

```
// No fallback:
event.respondWith(fetch(event.request)); // offline: rejects → network error

// With a fallback:
event.respondWith(fetch(event.request).catch(() => caches.match("/offline.html")));
```

_Words to know:_ Offline fallback, Fetch handler · _Message:_ No fallback: a network error

---

## Parts of the scene

### Laptop (laptop)

|                   | English                                                                                                                                                                         | සිංහල                                                                                                                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                                          | Client                                                                                                                                                                                          |
| Simple summary    | The shop’s page in a browser tab.                                                                                                                                               | Browser tab එකක තියෙන කඩේ page එක.                                                                                                                                                               |
| Like in real life | Like a customer at the counter, asking for things.                                                                                                                              | Counter එකේ දේවල් ඉල්ලන customer කෙනෙක් වගේ.                                                                                                                                                       |
| What it does      | Asks for pages, files and data; Shows the shop                                                                                                                                  | Pages, files සහ data ඉල්ලනවා; කඩේ පෙන්නනවා                                                                                                                                                        |
| Talks to          | Service worker                                                                                                                                                                  | Service worker                                                                                                                                                                                  |
| Technical summary | A page that registers the service worker and, once controlled, sends every request through it.                                                                                  | Service worker එක register කරන, control වුණාට පස්සේ හැම request එකක්ම ඒක හරහා යවන page එකක්.                                                                                                        |
| How it works      | It calls navigator.serviceWorker.register(). The page that registered isn’t controlled; the next load is, and from then on its requests in scope fire the worker’s fetch event. | ඒක navigator.serviceWorker.register() call කරනවා. Register කරපු page එක control වෙන්නේ නැහැ; ඊළඟ load එක control වෙනවා, එතැන් ඉඳන් scope එක ඇතුළේ ඒකේ requests worker එකේ fetch event එක fire කරනවා. |
| Responsibilities  | Register the worker; Tell the user when a new version is waiting                                                                                                                | Worker එක register කරන්න; අලුත් version එකක් බලන් ඉන්නවා නම් user ට කියන්න                                                                                                                               |
| Inputs            | Answers from the service worker                                                                                                                                                 | Service worker එකේ උත්තර                                                                                                                                                                         |
| Outputs           | Requests, through the service worker                                                                                                                                            | Service worker එක හරහා requests                                                                                                                                                                 |
| Examples          | not controlled yet; offline · last saved data                                                                                                                                   | තාම control කරන්නේ නැහැ; offline · save කරපු data                                                                                                                                                 |
| Advantages        | Keeps working offline once the worker is in place                                                                                                                               | Worker එක ආවට පස්සේ offline වැඩ කරනවා                                                                                                                                                            |
| Limitations       | Keeps the worker it started with until it’s reloaded                                                                                                                            | Reload කරනකම් පටන් ගත්ත worker එකමයි                                                                                                                                                                |
| Technologies      | Any modern browser, over HTTPS (or localhost)                                                                                                                                   |                                                                                                                                                                                                 |

### Service worker (worker)

|                   | English                                                                                                                                                                                                           | සිංහල                                                                                                                                                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Proxy in the browser                                                                                                                                                                                              | Proxy in the browser                                                                                                                                                                                                          |
| Simple summary    | The shop’s helper that lives next to the page and decides where answers come from.                                                                                                                                | Page එක ළඟ ඉඳන් උත්තර එන්නේ කොහෙන්ද කියලා තීරණය කරන කඩේ උදව්කාරයා.                                                                                                                                                                   |
| Like in real life | Like a shop assistant who stocks a shelf behind the counter.                                                                                                                                                      | Counter එක පිටිපස්සේ shelf එක පුරවන shop assistant කෙනෙක් වගේ.                                                                                                                                                                     |
| What it does      | Keeps the shop’s pieces on its shelf; Picks the best place to get each answer                                                                                                                                     | කඩේ කෑලි ඒකේ shelf එකේ තියාගන්නවා; හැම උත්තරයක්ම ගන්න හොඳම තැන තෝරනවා                                                                                                                                                               |
| Talks to          | Laptop; Cache Storage; HTTP cache; Shop server                                                                                                                                                                    | Laptop; Cache Storage; HTTP cache; Shop server                                                                                                                                                                                |
| Technical summary | A script that intercepts requests in its scope and answers them with a strategy; installs, waits and activates as versions change.                                                                                | Scope එක ඇතුළේ requests අල්ලගෙන strategy එකකින් උත්තර දෙන script එකක්; versions වෙනස් වෙද්දී install වෙනවා, බලන් ඉන්නවා, activate වෙනවා.                                                                                                 |
| How it works      | It runs off the main thread with no DOM. install pre-caches files, activate cleans up old caches, and fetch answers each request: cache first, network first or stale-while-revalidate, with an offline fallback. | ඒක main thread එකෙන් පිට, DOM නැතුව run වෙනවා. install files pre-cache කරනවා, activate පරණ caches අයින් කරනවා, fetch හැම request එකකටම උත්තර දෙනවා: cache first, network first හරි stale-while-revalidate, offline fallback එකක් එක්ක. |
| Responsibilities  | Pre-cache the app shell; Choose a strategy per request; Fall back when offline; Delete old caches on activate                                                                                                     | App shell එක pre-cache කරන්න; Request එකකට strategy එකක් තෝරන්න; Offline වුණාම fallback වෙන්න; activate එකේදී පරණ caches delete කරන්න                                                                                                |
| Inputs            | Requests from controlled pages; Its own sw.js, checked for updates                                                                                                                                                | Control කරන pages වල requests; Updates වලට check කරන ඒකේම sw.js                                                                                                                                                               |
| Outputs           | Answers from Cache Storage or the network                                                                                                                                                                         | Cache Storage එකෙන් හරි network එකෙන් හරි උත්තර                                                                                                                                                                                    |
| Examples          | network first · copy kept; v2 installed · waiting                                                                                                                                                                 | network first · copy එකක්; v2 install කළා · බලන් ඉන්නවා                                                                                                                                                                          |
| Advantages        | Works offline; Instant answers for cached files; A strategy per request                                                                                                                                           | Offline වැඩ කරනවා; Cache කරපු files වලට ක්ෂණික උත්තර; Request එකකට strategy එකක්                                                                                                                                                   |
| Limitations       | HTTPS only; A new version waits until every tab closes; Bugs can trap users on an old version                                                                                                                     | HTTPS විතරයි; අලුත් version එකක් හැම tab එකක්ම වහනකම් බලන් ඉන්නවා; Bugs නිසා users පරණ version එකක හිරවෙන්න පුළුවන්                                                                                                                          |
| Technologies      | The Service Worker API, Workbox                                                                                                                                                                                   |                                                                                                                                                                                                                               |

### Cache Storage (storage)

|                   | English                                                                                                                                                                  | සිංහල                                                                                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Service worker cache                                                                                                                                                     | Service worker cache                                                                                                                                                               |
| Simple summary    | The helper’s own shelf.                                                                                                                                                  | උදව්කාරයාගේම shelf එක.                                                                                                                                                              |
| Like in real life | Like the shelf behind the counter, which only the assistant uses.                                                                                                        | Assistant විතරක් පාවිච්චි කරන, counter එක පිටිපස්සේ shelf එක වගේ.                                                                                                                          |
| What it does      | Keeps whatever the helper puts on it; Hands it back when asked                                                                                                           | උදව්කාරයා තියන ඕනම දෙයක් තියාගන්නවා; ඉල්ලුවාම ආපහු දෙනවා                                                                                                                                   |
| Talks to          | Service worker                                                                                                                                                           | Service worker                                                                                                                                                                     |
| Technical summary | Named caches of request/response pairs (caches.open()), managed by your code; no HTTP expiry; best-effort storage.                                                       | ඔයාගේ code එක manage කරන, request/response pairs වල නම් දාපු caches (caches.open()); HTTP expiry නැහැ; best-effort storage.                                                          |
| How it works      | caches.open(name) gives a cache; put(), addAll(), match() and delete() manage it. Entries stay until your code deletes them or the browser evicts the whole site’s data. | caches.open(name) cache එකක් දෙනවා; put(), addAll(), match() සහ delete() ඒක manage කරනවා. ඔයාගේ code එක delete කරනකම් හරි browser එක මුළු site එකේම data evict කරනකම් හරි entries තියෙනවා. |
| Responsibilities  | Keep versioned caches (shop-v1, shop-v2); Answer match() for the worker                                                                                                  | Version දාපු caches තියාගන්න (shop-v1, shop-v2); Worker එකට match() වලට උත්තර දෙන්න                                                                                                     |
| Inputs            | Responses the worker stores                                                                                                                                              | Worker එක තියන responses                                                                                                                                                            |
| Outputs           | Cached responses                                                                                                                                                         | Cache කරපු responses                                                                                                                                                                |
| Examples          | shop-v1 · 4 files; best-effort · may be evicted                                                                                                                          | shop-v1 · files 4; best-effort · evict වෙයි                                                                                                                                         |
| Advantages        | Fully under your control; Available offline                                                                                                                              | මුළුමනින්ම ඔයාගේ පාලනයේ; Offline ලැබෙනවා                                                                                                                                               |
| Limitations       | Ignores HTTP caching headers; Never expires entries by itself; Can be evicted under storage pressure                                                                     | HTTP caching headers නොසලකා හරිනවා; තනියම කවදාවත් entries expire කරන්නේ නැහැ; Storage pressure එකේදී evict වෙන්න පුළුවන්                                                                    |
| Technologies      | The Cache API                                                                                                                                                            |                                                                                                                                                                                    |

### HTTP cache (http-cache)

|                   | English                                                                                                                                          | සිංහල                                                                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser cache                                                                                                                                    | Browser cache                                                                                                                                                    |
| Simple summary    | The browser’s own cupboard, which the helper passes on its way out.                                                                              | උදව්කාරයා එළියට යන ගමන් පහු කරන browser එකේම අල්මාරිය.                                                                                                                 |
| Like in real life | Like the fridge you check before going to the shop.                                                                                              | කඩේට යන්න කලින් check කරන fridge එක වගේ.                                                                                                                            |
| What it does      | Answers the helper’s requests when it has a fresh copy                                                                                           | Fresh copy එකක් තියෙනවා නම් උදව්කාරයාගේ requests වලට උත්තර දෙනවා                                                                                                      |
| Talks to          | Service worker; Shop server                                                                                                                      | Service worker; Shop server                                                                                                                                      |
| Technical summary | The browser cache from HTTP Cache-Control; the service worker’s fetch() goes through it.                                                         | HTTP Cache-Control module එකේ browser cache එක; service worker එකේ fetch() එක ඒක හරහා යනවා.                                                                      |
| How it works      | When the worker calls fetch(), the HTTP cache answers fresh copies as usual (max-age), so a “network first” request may never reach the network. | Worker එක fetch() call කරද්දී, HTTP cache එක සාමාන්‍ය විදිහටම fresh copies වලට උත්තර දෙනවා (max-age), ඒ නිසා “network first” request එකක් කවදාවත් network එකට නොයන්න පුළුවන්. |
| Responsibilities  | Follow Cache-Control for the worker’s fetches                                                                                                    | Worker එකේ fetches වලට Cache-Control පිළිපදින්න                                                                                                                      |
| Inputs            | The worker’s fetch() requests                                                                                                                    | Worker එකේ fetch() requests                                                                                                                                      |
| Outputs           | Fresh copies, or requests to the network                                                                                                         | Fresh copies, නැත්නම් network එකට requests                                                                                                                         |
| Examples          | answered by the HTTP cache                                                                                                                       | HTTP cache එකෙන් උත්තර                                                                                                                                             |
| Advantages        | Saves network requests for the worker too                                                                                                        | Worker එකටත් network requests ඉතුරු කරනවා                                                                                                                           |
| Limitations       | Can hide a newer version from a network-first worker                                                                                             | Network-first worker එකකින් අලුත් version එකක් හංගන්න පුළුවන්                                                                                                             |
| Technologies      | The HTTP cache built into every browser                                                                                                          |                                                                                                                                                                  |

### Shop server (server)

|                   | English                                                                                                                                               | සිංහල                                                                                                                                                         |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Origin server                                                                                                                                         | Origin server                                                                                                                                                |
| Simple summary    | The shop itself, where everything comes from.                                                                                                         | කඩේම, හැම දෙයක්ම එන තැන.                                                                                                                                      |
| Like in real life | Like the warehouse the assistant phones for stock.                                                                                                    | Assistant stock ඉල්ලලා call කරන ගබඩාව වගේ.                                                                                                                    |
| What it does      | Sends pages, files and data; Sends the helper’s own instructions (sw.js)                                                                              | Pages, files සහ data යවනවා; උදව්කාරයාගේම උපදෙස් (sw.js) යවනවා                                                                                                  |
| Talks to          | Service worker; HTTP cache                                                                                                                            | Service worker; HTTP cache                                                                                                                                   |
| Technical summary | The origin; serves sw.js (whose bytes decide when users update), the app shell, the API and images.                                                   | Origin එක; sw.js (ඒකේ bytes තමයි users update වෙන්නේ කවදාද කියලා තීරණය කරන්නේ), app shell එක, API එක සහ images දෙනවා.                                             |
| How it works      | Serves everything over HTTPS. A deploy that changes any precached file should change sw.js too, or the new files never reach users of the old worker. | ඔක්කොම HTTPS හරහා දෙනවා. Pre-cache කරපු ඕනම file එකක් වෙනස් කරන deploy එකක් sw.js එකත් වෙනස් කරන්න ඕනේ, නැත්නම් අලුත් files පරණ worker එකේ users ලට කවදාවත් ලැබෙන්නේ නැහැ. |
| Responsibilities  | Serve sw.js and the app; Change sw.js on every relevant deploy                                                                                        | sw.js සහ app එක දෙන්න; අදාළ හැම deploy එකකදීම sw.js වෙනස් කරන්න                                                                                                  |
| Inputs            | Requests from the worker                                                                                                                              | Worker එකේ requests                                                                                                                                          |
| Outputs           | sw.js, the app shell, data and images                                                                                                                 | sw.js, app shell එක, data සහ images                                                                                                                          |
| Examples          | sw.js v2 deployed; deployed: new index.html                                                                                                           | sw.js v2 deploy කළා; deploy: අලුත් index.html                                                                                                                  |
| Advantages        | Decides when users get a new worker                                                                                                                   | Users ලට අලුත් worker එකක් ලැබෙන්නේ කවදාද කියලා තීරණය කරනවා                                                                                                        |
| Limitations       | Can’t reach a page whose worker answers everything from its cache                                                                                     | හැම දෙයකටම cache එකෙන් උත්තර දෙන worker එකක් තියෙන page එකකට යන්න බැහැ                                                                                            |
| Technologies      | Any web server over HTTPS                                                                                                                             |                                                                                                                                                              |

## Words to know

| Term                              | English                                                                                        | සිංහල                                                                                                  |
| --------------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Service worker                    | A script the browser runs in the background that can answer its pages’ requests, like a proxy. | Browser එක background එකේ run කරන, proxy එකක් වගේ ඒකේ pages වල requests වලට උත්තර දෙන්න පුළුවන් script එකක්. |
| Scope                             | The part of a site a service worker controls: by default, the folder sw.js is in.              | Service worker එක control කරන site එකේ කොටස: default විදිහට, sw.js තියෙන folder එක.                      |
| Precaching                        | Storing files in Cache Storage while the worker installs, before anyone asks.                  | කවුරුත් ඉල්ලන්න කලින්, worker එක install වෙද්දී Cache Storage එකේ files තියන එක.                                |
| App shell                         | The HTML, CSS and JavaScript a page needs to start, cached so it loads offline.                | Page එකකට පටන් ගන්න ඕනේ HTML, CSS සහ JavaScript, offline load වෙන්න cache කරලා.                          |
| Controlled page                   | A page whose requests go through a service worker; usually from its next load.                 | Requests service worker එකක් හරහා යන page එකක්; සාමාන්‍යයෙන් ඒකේ ඊළඟ load එකේ ඉඳන්.                        |
| Fetch handler                     | The worker’s code for the fetch event, which decides how to answer each request.               | හැම request එකකටම උත්තර දෙන්නේ කොහොමද කියලා තීරණය කරන, fetch event එකට worker එකේ code එක.                |
| Cache first                       | Answer from the cache; use the network only when nothing is cached.                            | Cache එකෙන් උත්තර දෙන්න; මුකුත් cache කරලා නැත්නම් විතරක් network එක පාවිච්චි කරන්න.                                |
| Network first                     | Ask the network and keep a copy; use the copy when the network fails.                          | Network එකෙන් අහලා copy එකක් තියාගන්න; network එක fail වුණාම copy එක පාවිච්චි කරන්න.                           |
| Stale-while-revalidate (strategy) | Answer from the cache at once and refresh it from the network in the background.               | Cache එකෙන් එතනම උත්තර දීලා background එකේ network එකෙන් ඒක refresh කරන්න.                                 |
| Offline fallback                  | A cached page, such as offline.html, shown when a page can’t be loaded.                        | Page එකක් load කරන්න බැරි වුණාම පෙන්නන, offline.html වගේ cache කරපු page එකක්.                               |
| Waiting worker                    | A new, installed version that waits until no tab uses the old one.                             | කිසිම tab එකක් පරණ එක පාවිච්චි නොකරනකම් බලන් ඉන්න, install කරපු අලුත් version එකක්.                                |
| skipWaiting                       | A call that lets a waiting worker activate at once, taking over open pages.                    | බලන් ඉන්න worker එකකට open pages අරගෙන එතනම activate වෙන්න ඉඩ දෙන call එකක්.                              |
| Activate event                    | The event a worker gets when it takes over; the place to delete old caches.                    | Worker එකක් භාර ගනිද්දී ලැබෙන event එක; පරණ caches delete කරන්න තැන.                                       |
| Cache layers                      | Caches in a row: the service worker’s cache, then the HTTP cache, then the network.            | පේළියට caches: service worker එකේ cache එක, ඊට පස්සේ HTTP cache එක, ඊට පස්සේ network එක.                 |
| Best-effort storage               | Site data the browser keeps only while it has room; the default.                               | Browser එකට ඉඩ තියෙනකම් විතරක් තියාගන්න site data; default එක.                                              |
| Eviction                          | The browser deleting a site’s stored data, all at once, to free space.                         | ඉඩ නිදහස් කරන්න browser එක site එකක තියාගත්තු data එකපාරටම delete කරන එක.                                   |

## Message captions

| Message            | English                               | සිංහල                                   |
| ------------------ | ------------------------------------- | -------------------------------------- |
| register-sw        | register("/sw.js")                    | register("/sw.js")                     |
| get-sw-js          | GET /sw.js                            | GET /sw.js                             |
| sw-js-v1           | sw.js, version 1                      | sw.js, version 1                       |
| get-shell          | install: fetch the app shell          | install: app shell එක fetch කරනවා      |
| shell-files        | The four app-shell files              | App-shell files හතර                    |
| put-shell          | Store them in shop-v1                 | ඒවා shop-v1 එකේ තියනවා                  |
| get-product        | GET product 42                        | Product 42 GET කරනවා                   |
| product-200        | Product 42                            | Product 42                             |
| get-app-js         | GET /app.js                           | GET /app.js                            |
| match-app-js       | Look for /app.js in Cache Storage     | Cache Storage එකේ /app.js හොයනවා       |
| app-js-cached      | /app.js, from shop-v1                 | /app.js, shop-v1 එකෙන්                  |
| put-product        | Keep a copy in shop-api               | shop-api එකේ copy එකක් තියනවා            |
| get-image          | GET the kettle image                  | Kettle image එක GET කරනවා              |
| match-image        | Look for the image in Cache Storage   | Cache Storage එකේ image එක හොයනවා      |
| image-cached       | The cached image, at once             | Cache කරපු image එක, එතනම               |
| image-200          | The image, from the network           | Network එකෙන් image එක                  |
| put-image          | Replace the copy in shop-img          | shop-img එකේ copy එක replace කරනවා     |
| get-index          | GET / (the app shell)                 | GET / (app shell එක)                   |
| match-index        | Look for / in Cache Storage           | Cache Storage එකේ / හොයනවා             |
| index-cached       | The app shell, from shop-v1           | App shell එක, shop-v1 එකෙන්             |
| match-product      | Network failed: look in Cache Storage | Network fail: Cache Storage එකේ හොයනවා |
| product-saved      | Product 42, the copy kept online      | Product 42, online තියාගත්තු copy එක      |
| get-orders         | GET /orders                           | GET /orders                            |
| match-offline      | Not cached: look for offline.html     | Cache කරලා නැහැ: offline.html හොයනවා   |
| offline-html       | offline.html                          | offline.html                           |
| get-page           | GET / (a navigation)                  | GET / (navigation එකක්)                 |
| check-sw           | Update check: GET /sw.js              | Update check: GET /sw.js               |
| sw-js-v2           | sw.js, version 2: byte-different      | sw.js, version 2: byte-different       |
| get-shell-v2       | install (v2): fetch the app shell     | install (v2): app shell එක fetch කරනවා |
| shell-files-v2     | The new app-shell files               | අලුත් app-shell files                    |
| put-shell-v2       | Store them in shop-v2                 | ඒවා shop-v2 එකේ තියනවා                  |
| delete-v1          | activate (v2): delete shop-v1         | activate (v2): shop-v1 delete කරනවා    |
| product-http-fresh | Product 42, from the HTTP cache       | Product 42, HTTP cache එකෙන්            |
| sw-js-same         | sw.js, unchanged: byte-identical      | sw.js, වෙනසක් නැහැ: byte-identical      |
| index-old          | The old index.html, from shop-v1      | පරණ index.html, shop-v1 එකෙන්           |
| network-error      | No fallback: a network error          | Fallback නැහැ: network error එකක්       |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge          | English                         | සිංහල                           |
| -------------- | ------------------------------- | ------------------------------ |
| registered     | registered · scope /            | register කළා · scope /         |
| shell-v1       | shop-v1 · 4 files               | shop-v1 · files 4              |
| not-controlled | not controlled yet              | තාම control කරන්නේ නැහැ         |
| controls-tab   | controls this tab               | මේ tab එක control කරනවා        |
| from-storage   | from Cache Storage · no network | Cache Storage · network නැහැ   |
| copy-kept      | network first · copy kept       | network first · copy එකක්       |
| image-at-once  | image at once                   | image එක එතනම                  |
| refreshed-img  | refreshed in shop-img           | shop-img එකේ refresh කළා       |
| offline-data   | offline · last saved data       | offline · save කරපු data        |
| offline-page   | offline.html shown              | offline.html පෙන්නුවා            |
| deployed-v2    | sw.js v2 deployed               | sw.js v2 deploy කළා            |
| v2-waiting     | v2 installed · waiting          | v2 install කළා · බලන් ඉන්නවා     |
| still-v1       | this tab · still v1             | මේ tab එක · තාම v1             |
| tabs-closed    | all tabs closed                 | හැම tab එකක්ම වැහුවා             |
| v2-active      | v2 active · shop-v1 deleted     | v2 active · shop-v1 delete කළා |
| http-answered  | answered by the HTTP cache      | HTTP cache එකෙන් උත්තර           |
| best-effort    | best-effort · may be evicted    | best-effort · evict වෙයි        |
| deployed-index | deployed: new index.html        | deploy: අලුත් index.html         |
| sw-unchanged   | sw.js unchanged · no update     | sw.js එකම · update නැහැ        |
| old-index      | old index.html · from shop-v1   | පරණ index.html · shop-v1 එකෙන්  |
| no-fallback    | no fallback · browser error     | fallback නැහැ · browser error  |
