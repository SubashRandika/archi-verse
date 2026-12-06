# Module script: Service Worker Cache, your own cache between the page and the network

- **Status:** Approved 2026-12-06 (Phase 7, checkpoint 1) with all ten review items.
- **Plan approved** 2026-12-06 with all seven recommendations:
  - the service worker as a `gateway` with three strategy stations (Cache first, Network first,
    Stale-while-revalidate);
  - five parts, with the HTTP cache used only in step 8;
  - one step per strategy, the dedicated strategy modules going deeper later;
  - scenarios "Stuck on the old version" (from step 3) and "Offline without a fallback" (from
    step 6);
  - plain service-worker code in chapter 1 and Workbox next to it in chapter 2;
  - the waiting worker in step 7 shown with badges;
  - the branch made from `main` after the Stale-While-Revalidate merge.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It follows HTTP Cache-Control and Stale-While-Revalidate: those caches follow the server's
  headers; this one follows your code. It prepares Cache-First Strategy, Network-First Strategy,
  Offline-First Architecture and Progressive Web Applications.
- **Fact check, done before the plan (2026-12-06)** against:
  - MDN: "Using Service Workers" (secure contexts, scope, install and activate, control,
    replacing a worker, `skipWaiting()`, `clients.claim()`, deleting old caches, navigation
    preload), the `Cache` interface, and "Storage quotas and eviction criteria";
  - web.dev: "The service worker lifecycle" (update checks, byte-different workers, the waiting
    phase, shift-reload) and "Service worker caching and HTTP caching" (the order of the cache
    layers);
  - Chrome for Developers: Workbox's `workbox-strategies` and `workbox-precaching`.

  Values that aren't from a source are _illustrative_ (Review 1). What the check changed or
  sharpened is in Review 9.

- **Changes made while building:**
  - **Camera:** every step frames the whole scene; parts a step doesn't use stay dimmed.
  - **Timing:** steps play in about 5–12 seconds at 1×; step 6 (three requests) and step 7 (an
    install, then the activation) are the longest.
  - **Badges that are replaced:** in step 2 the laptop's "not controlled yet" clears when the
    next load is controlled; in step 7 "v2 installed · waiting" becomes "v2 active · shop-v1
    deleted" and "this tab · still v1" becomes "all tabs closed".
  - **Offline (step 6 and its scenario):** requests to the Shop server travel halfway and vanish
    (the `lost` packet), with the network wire shown broken.
  - **The Shop server's Beginner summary** reads "the shop itself, where everything comes from"
    (the parts schema asks for at least 10 characters).
  - **Scenarios:** each scenario step has an everyday example too, like the main path.
  - **Sinhala badges** are kept short to fit the 32-character limit.

---

## Learning objectives

After this module, the learner can:

1. Explain what a service worker is (a script the browser runs between the page and the
   network) and how it installs, activates and takes control of pages.
2. Choose a strategy per kind of request: cache first, network first or stale-while-revalidate.
3. Keep a site usable offline with cached files, saved data and an offline fallback page.
4. Ship a new version safely: why a new worker waits, what `skipWaiting()` risks, and how to
   clean up old caches.
5. Place the service worker's cache next to the HTTP cache, and know its storage limits.

## The running example

The shop at `https://shop.example` registers a service worker:

```text
// In the page
navigator.serviceWorker.register("/sw.js");

// In sw.js: on install, pre-cache the app shell
const SHELL = ["/", "/app.css", "/app.js", "/offline.html"];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open("shop-v1").then((cache) => cache.addAll(SHELL)));
});
```

| Request                    | Strategy                    | Cache      |
| -------------------------- | --------------------------- | ---------- |
| `/`, `/app.css`, `/app.js` | cache first (precached)     | `shop-v1`  |
| `/api/products/42`         | network first               | `shop-api` |
| `/img/kettle-42.jpg`       | stale-while-revalidate      | `shop-img` |
| any page not cached        | `offline.html` when offline | `shop-v1`  |

**Illustrative values** (Review 1): the file names, the cache names (`shop-v1`, `shop-v2`,
`shop-api`, `shop-img`), the four shell files, product 42, and the times in step 7. Playback
compresses time, and badges show the real values.

## The scene

| Part           | Shape   | Label          | Role                                                                                 |
| -------------- | ------- | -------------- | ------------------------------------------------------------------------------------ |
| Laptop         | client  | Laptop         | The shop's page in a browser tab                                                     |
| Service worker | gateway | Service worker | A proxy in the browser; stations: Cache first, Network first, Stale-while-revalidate |
| Cache Storage  | cache   | Cache Storage  | The service worker's own caches (`caches.open(…)`)                                   |
| HTTP cache     | cache   | HTTP cache     | The browser cache from the last two modules; step 8 only                             |
| Shop server    | service | Shop server    | The origin                                                                           |

**Wires:** laptop → service worker (every request in scope), service worker → Cache Storage, and
the service worker's network requests. In chapters 1 and 2 those are drawn straight to the Shop
server; in step 8 they go through the HTTP cache, as they really do (Review 3). The network
wires are drawn only while a step uses them.

**The stations** light up to show which strategy answered a request. Install and activate are
pulses on the service worker with badges.

**Layout** (look-dev screenshots: `.playwright-mcp/sw/look-dark-mid.png`,
`look-light-end.png`): the laptop on the left, the service worker to its right, Cache Storage
behind the service worker, the Shop server on the right, and the HTTP cache in front between
them, its label below. No labels overlap in either theme.

**No engine change and no new shapes:** packets, stations, statuses and badges; offline is the
`link(…, "broken")` state on the network wire.

---

## Chapter 1: A proxy in the page

### Step 1. Register and install

**Scene:** the laptop's page calls `register("/sw.js")`. The service worker is fetched from the
Shop server and installed ("registered · scope /"); its `install` event fetches the four
app-shell files and stores them in Cache Storage ("shop-v1 · 4 files").

#### Beginner

> The shop gives your browser a little helper who lives next to the page. On its first day, the
> helper fetches the shop's most important pieces and puts them on its own shelf, so they're
> always close by.

> **Like in real life:** a new shop assistant who stocks the shelf behind the counter before
> the first customer arrives.

#### Advanced

> - **A service worker** is a JavaScript file the browser runs in the background, off the main
>   thread and without DOM access. It acts like a proxy for its pages.
> - **Requirements:** a secure context (HTTPS, or `localhost` for development), and a script on
>   the same origin. Its **scope** is the folder it lives in: `/sw.js` can control the whole
>   site, `/js/sw.js` only `/js/…` (unless the server allows more with
>   `Service-Worker-Allowed`).
> - **`install`** is always the first event. `event.waitUntil()` keeps it installing until the
>   cache is filled; if anything fails, this version is thrown away. Filling the cache here is
>   called **precaching**.

> **Example:**
>
> ```text
> navigator.serviceWorker.register("/sw.js");
>
> self.addEventListener("install", (event) => {
>   event.waitUntil(
>     caches.open("shop-v1").then((cache) =>
>       cache.addAll(["/", "/app.css", "/app.js", "/offline.html"]),
>     ),
>   );
> });
> ```

**Terms:** Service worker · Scope · Precaching · App shell

### Step 2. Taking control

**Scene:** the worker activates, but the page that registered it keeps loading without it ("not
controlled yet"). The shopper opens the shop again: this time the page is controlled ("controls
this tab"), and every request from it, here `GET /api/products/42`, goes first to the service
worker's `fetch` handler.

#### Beginner

> The helper starts work, but the page that was already open doesn't know about it yet. From the
> next visit on, every question the page asks goes to the helper first, and the helper decides
> where the answer comes from.

> **Like in real life:** the new assistant starts after lunch, so the morning customers were
> already served the old way.

#### Advanced

> - **The first worker activates at once,** without waiting for pages to close.
> - **A page keeps the worker it started with:** the page that registered the worker isn't
>   controlled until it's reloaded. `clients.claim()` in `activate` takes control of open pages
>   at once; it only matters on that first load.
> - **The `fetch` event** fires for every request from a controlled page in scope: pages,
>   scripts, images, API calls. If the handler calls `event.respondWith()`, it decides the
>   answer; if not, the browser goes to the network as usual.
> - **Navigation preload** can start a page's network request while the worker is still
>   starting up.

> **Example:**
>
> ```text
> self.addEventListener("activate", (event) => {
>   event.waitUntil(clients.claim()); // optional: control open pages now
> });
>
> self.addEventListener("fetch", (event) => {
>   event.respondWith(/* a strategy, chosen per request */);
> });
> ```

**Terms:** Controlled page · Fetch handler

---

## Chapter 2: Strategies

### Step 3. Cache first

**Scene:** the page asks for `/app.js`. The service worker's **Cache first** station lights up;
it finds the file in Cache Storage and answers with it ("from Cache Storage · no network"). The
Shop server isn't asked.

#### Beginner

> For the shop's own pieces, the helper always looks on its shelf first. They're there, so you
> get them straight away, even before the shop could have answered.

> **Like in real life:** grabbing the salt from your own cupboard instead of going to the shop.

#### Advanced

> - **Cache first:** answer from the cache; go to the network only if it's missing (and cache
>   that answer). The network is never asked for what's already there.
> - **Good for files that don't change under the same name:** hashed bundles, fonts, icons, the
>   precached app shell.
> - **Risky for files that do change under the same name,** such as `index.html`: nothing
>   ever replaces them unless a new worker version does (scenario "Stuck on the old version").
> - **Workbox:** `new CacheFirst()`; its precaching (`precacheAndRoute`) also serves
>   cache-first, and updates files by their revision in a new worker version.

> **Example:**
>
> ```text
> // By hand
> event.respondWith(
>   caches.match(event.request).then((cached) => cached ?? fetch(event.request)),
> );
>
> // Workbox
> registerRoute(({ request }) => request.destination === "script", new CacheFirst());
> ```

**Terms:** Cache first

### Step 4. Network first

**Scene:** the page asks for `/api/products/42`. The **Network first** station lights up: the
request goes to the Shop server, the answer comes back, and the worker keeps a copy in Cache
Storage on the way ("network first · copy kept").

#### Beginner

> For things that change, like prices, the helper asks the shop first. Every time it gets an
> answer, it also puts a copy on the shelf, just in case the shop can't be reached next time.

> **Like in real life:** phoning the cinema for today's times, and writing them on a note in
> case the phone line is down tomorrow.

#### Advanced

> - **Network first:** try the network; on success, update the cache and answer; on failure,
>   answer from the cache.
> - **Good for data that should be current but is better old than missing:** product details,
>   timelines, the HTML of pages.
> - **A slow network makes it slow:** Workbox's `networkTimeoutSeconds` falls back to the cache
>   after a few seconds instead of waiting for the network to give up.
> - **Workbox:** `new NetworkFirst()` caches successful (200) answers.

> **Example:**
>
> ```text
> registerRoute(
>   ({ url }) => url.pathname.startsWith("/api/"),
>   new NetworkFirst({ cacheName: "shop-api", networkTimeoutSeconds: 3 }),
> );
> ```

**Terms:** Network first

### Step 5. Stale-while-revalidate

**Scene:** the page asks for `/img/kettle-42.jpg`. The **Stale-while-revalidate** station lights
up: the worker answers at once from Cache Storage ("image at once") and, at the same time, asks
the Shop server; the new copy replaces the cached one ("refreshed in shop-img").

#### Beginner

> For pictures, the helper hands you the one on the shelf straight away and, while you look at
> it, fetches a fresh one for next time.

> **Like in real life:** the café pours you a cup from the pot while a fresh pot brews.

#### Advanced

> - **Stale-while-revalidate in a service worker:** answer from the cache if there's a copy,
>   fetch from the network in parallel, and store the result for next time.
> - **Unlike the HTTP directive,** Workbox's `StaleWhileRevalidate` "will always make a
>   revalidation request, regardless of the age of the cached response": there's no window,
>   and your code decides what happens.
> - **Good for things where a slightly old copy is fine:** images, avatars, non-critical data.
> - **Telling the page:** Workbox's Broadcast Cache Update can tell the page when the refreshed
>   copy is different.

> **Example:**
>
> ```text
> registerRoute(
>   ({ url }) => url.pathname.startsWith("/img/"),
>   new StaleWhileRevalidate({ cacheName: "shop-img" }),
> );
> ```

**Terms:** Stale-while-revalidate (strategy)

### Step 6. Offline

**Scene:** the network drops (the wire to the Shop server breaks). The page still loads: the app
shell comes from Cache Storage (Cache first). The product request fails on the network, so
Network first answers with the copy kept in step 4 ("offline · last saved data"). The shopper
opens `/orders`, which was never cached; the worker answers with `offline.html` ("offline.html
shown").

#### Beginner

> The shop's phone line is down. The helper still has the shop's pieces and the last prices on
> its shelf, so the page works. For something it never kept, it shows a friendly “you're
> offline” page instead of an error.

> **Like in real life:** when the internet is down, your music app still plays the songs you
> downloaded.

#### Advanced

> - **Offline is the payoff:** everything precached or kept by a strategy keeps working with no
>   network at all.
> - **A fallback for the rest:** when a page navigation fails and nothing is cached, answer with
>   a precached `offline.html`. Without it, the shopper gets the browser's own offline error
>   page (scenario "Offline without a fallback").
> - **Writes need more:** a form submitted offline is lost unless the app stores it and sends it
>   later (Background Sync, Offline-First Architecture).

> **Example:**
>
> ```text
> self.addEventListener("fetch", (event) => {
>   if (event.request.mode !== "navigate") return;
>   event.respondWith(
>     fetch(event.request).catch(() => caches.match("/offline.html")),
>   );
> });
> ```

**Terms:** Offline fallback

---

## Chapter 3: Updates and limits

### Step 7. A new version waits

**Scene:** the shop deploys a new `sw.js`. When the shopper opens the shop, the browser fetches
`sw.js`, sees it's byte-different, and installs the new version, which fills `shop-v2` ("v2
installed · waiting"). The open tab is still controlled by version 1 ("this tab · still v1").
When every tab of the shop is closed, version 2 activates and deletes `shop-v1` ("v2 active ·
shop-v1 deleted").

#### Beginner

> A new helper arrives with a new shelf. But the old helper is still serving you, and the shop
> doesn't swap helpers in the middle of your visit. Once you've left, the new helper takes over
> and throws the old shelf away.

> **Like in real life:** a new menu is printed, but tables that already ordered keep the old
> menu until they leave.

#### Advanced

> - **Update checks** happen on navigation to a page in scope (and on events like `push`, at
>   most once a day). The worker counts as new if `sw.js` is byte-different. Most browsers
>   (including Chrome 68 and later) ignore caching headers when checking `sw.js` itself.
> - **The new worker waits** until no page uses the old one. A refresh isn't enough, because
>   the old and new page overlap; all tabs must close.
> - **`skipWaiting()`** activates it at once, but then pages loaded by version 1 are served by
>   version 2. Do it only if that can't break anything, or ask the user first ("A new version
>   is available: reload").
> - **`activate`** is the place to delete old caches, so they don't fill the user's disk.

> **Example:**
>
> ```text
> self.addEventListener("activate", (event) => {
>   event.waitUntil(
>     caches.keys().then((keys) =>
>       Promise.all(keys.filter((key) => key !== "shop-v2").map((key) => caches.delete(key))),
>     ),
>   );
> });
> ```

**Terms:** Waiting worker · skipWaiting · Activate event

### Step 8. Layers and limits

**Scene:** the service worker's network request for `/api/products/42` goes through the HTTP
cache, which still has a fresh copy and answers it without reaching the Shop server ("answered
by the HTTP cache"). Cache Storage shows it's best-effort storage ("best-effort · may be
evicted").

#### Beginner

> The helper's shelf isn't the only cupboard: when the helper goes out to the shop, it passes
> the browser's own cupboard first, which may answer instead. And if the computer runs out of
> space, the browser may empty the helper's shelf.

> **Like in real life:** your fridge and the corner shop both have milk; the fridge gets
> checked first, and both can run out.

#### Advanced

> - **The order:** a controlled page's request goes to the service worker first; its own
>   `fetch()` goes through the HTTP cache, then the network. A long `max-age` can answer a
>   "network first" request from the HTTP cache.
> - **Cache Storage follows your code, not HTTP:** the `Cache` API "doesn't honor HTTP caching
>   headers", and its entries don't expire unless you delete them. Workbox's expiration plugin
>   limits age and count.
> - **Storage is best-effort** by default: under storage pressure the browser deletes the
>   least recently used site's data, all of it at once. `navigator.storage.persist()` asks to
>   keep it; `navigator.storage.estimate()` shows usage; a full quota throws
>   `QuotaExceededError`. Limits differ: Chromium allows up to 60% of the disk per site, Firefox
>   10% (and a 10 GiB group limit), and Safari also deletes script-written data after 7 days
>   without user interaction when tracking prevention is on.
> - **Shift-reload bypasses the service worker**, and DevTools (Application → Service workers)
>   offers "Update on reload" and "Skip waiting" for development.

> **Example:**
>
> ```text
> const { usage, quota } = await navigator.storage.estimate();
> const kept = await navigator.storage.persist(); // true if granted
> ```

**Terms:** Cache layers · Best-effort storage · Eviction

---

## Scenarios

### Stuck on the old version (branches from step 3)

This scenario has one step.

1. **The page never updates.**
   - _Scene:_ a hand-written worker caches `/index.html` cache-first in `shop-v1`. The shop
     deploys a new `index.html` and `app.8c1d.js`, but `sw.js` is unchanged ("sw.js unchanged ·
     no update"). The browser checks `sw.js`, finds it byte-identical, and installs nothing. The
     page keeps getting the old `index.html` from Cache Storage (warning tone, "old index.html ·
     from shop-v1").
   - _Beginner:_ The helper keeps handing out the old instructions page from its shelf, and
     nobody ever tells it there's a new one.
   - _Advanced:_ Only a byte-different `sw.js` installs a new worker, and only the new worker
     replaces precached files. Fixes: generate the precache list with revisions at build time
     (Workbox), so any changed file changes `sw.js`; or serve HTML network first. A worker that
     serves its own old HTML can trap users until the worker itself changes.

### Offline without a fallback (branches from step 6)

This scenario has one step.

1. **The browser's offline page.**
   - _Scene:_ the worker's handler for pages is only `event.respondWith(fetch(event.request))`.
     The network drops; the shopper opens `/orders`. The fetch fails, nothing catches it, and
     the tab shows the browser's own offline error (error tone, "no fallback · browser error").
   - _Beginner:_ The phone line is down, and the helper has nothing on the shelf for this page
     and no “sorry, you're offline” note either, so you get the browser's error screen.
   - _Advanced:_ If the promise given to `respondWith()` rejects, the request fails as a network
     error. Precache an `offline.html` and return it from a `.catch()` for navigations (step 6),
     or use Workbox's offline fallback recipe.

---

## Components

### Laptop (client)

- **Purpose:**
  - _Beginner:_ the shop's page in a browser tab.
  - _Advanced:_ a page that registers the service worker and, once controlled, sends every
    request through it.
- **Technologies:** any browser with service workers (all modern browsers), over HTTPS.

### Service worker (gateway)

- **Purpose:**
  - _Beginner:_ the shop's helper that lives next to the page and decides where answers come
    from.
  - _Advanced:_ a script that intercepts requests in its scope and answers them with a strategy;
    installs, waits and activates as versions change.
- **Stations:** Cache first · Network first · Stale-while-revalidate.
- **Technologies:** the Service Worker API, Workbox.

### Cache Storage (cache)

- **Purpose:**
  - _Beginner:_ the helper's own shelf.
  - _Advanced:_ named caches of request/response pairs (`caches.open()`), managed by your code;
    no HTTP expiry; best-effort storage.
- **Technologies:** the Cache API.

### HTTP cache (cache)

- **Purpose:**
  - _Beginner:_ the browser's own cupboard, which the helper passes on its way out.
  - _Advanced:_ the browser cache from HTTP Cache-Control; the service worker's `fetch()` goes
    through it.
- **Technologies:** the HTTP cache built into every browser.

### Shop server (service)

- **Purpose:**
  - _Beginner:_ the shop itself, where everything comes from.
  - _Advanced:_ the origin; serves `sw.js` (whose bytes decide when users update), the app
    shell, the API and images.
- **Technologies:** any web server over HTTPS.

## Glossary (all terms used above)

Activate event · App shell · Best-effort storage · Cache first · Cache layers · Controlled page ·
Eviction · Fetch handler · Network first · Offline fallback · Precaching · Scope · Service worker
· skipWaiting · Stale-while-revalidate (strategy) · Waiting worker

## Review

1. **Illustrative values:** the file and cache names, the four shell files, product 42, the
   image, and the deploys. Time is compressed on screen. _Recommended._

2. **The service worker as a `gateway` with three stations,** one per strategy, lit when that
   strategy answers. Install and activate are shown as pulses and badges on the worker.
   _Recommended._

3. **Network wires:** in chapters 1 and 2 the worker's network requests are drawn straight to
   the Shop server; they really go through the HTTP cache, which step 8 shows. Drawing the HTTP
   cache in every step would add a part that does nothing until step 8. _Recommended._

4. **Step 7 uses badges and one tab:** "v2 installed · waiting", "this tab · still v1", then
   "v2 active · shop-v1 deleted" once the tab closes (time compressed). _Recommended._

5. **Stale-while-revalidate here differs from the HTTP directive** (Workbox always revalidates;
   no window), and step 5 says so, linking the two modules. _Recommended._

6. **Storage limits per browser** (step 8) are quoted from MDN as they stand today; they change
   between browser versions, and the text says "differ" before naming them. _Recommended._

7. **Code examples use the `text` label** (there's no JavaScript label): plain service-worker
   code in chapter 1 and step 6–7, Workbox in steps 3–5. _Recommended._

8. **Not covered** (one line each at most): push notifications, Background Sync (step 6
   mentions it), navigation preload (step 2), Workbox build tooling, IndexedDB, installing a
   PWA, and the strategies in depth (their own modules). _Recommended._

9. **What the fact check changed or sharpened:**
   - **A refresh doesn't activate a waiting worker** (old and new pages overlap); all tabs must
     close, in step 7.
   - **The `sw.js` update check skips the HTTP cache** by default (Chrome 68 and later), in
     step 7.
   - **Shift-reload bypasses the service worker,** in step 8.
   - **The `Cache` API ignores HTTP caching headers** and never expires entries by itself, in
     step 8.
   - **Eviction removes a site's data all at once,** and Safari deletes script-written data
     after 7 days without interaction, in step 8.
   - **Workbox's stale-while-revalidate always revalidates,** in step 5.

10. **The HTTP cache keeps its look from the previous modules** (the `cache` shape), and Cache
    Storage uses the same shape: both are caches; labels and roles tell them apart.
    _Recommended._
