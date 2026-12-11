# Module script: Cache-First Strategy, the cupboard

- **Status:** Script approved (2026-12-11, all ten review items) and built (2026-12-11), Phase 7.
- **Plan approved** 2026-12-11, with all eight decisions:
  - eight steps, and two scenarios: "The error that stayed" (from step 4) and "Half old, half new" (from step 5);
  - the analogy: the cupboard at home, and the shop;
  - six parts: Kai's page, Service worker, two caches (`shop-v1` and `shop-v2`), the browser's HTTP cache and the Shop server;
  - a scene that Network-First Strategy can use again;
  - code in plain service worker JavaScript, with short Workbox versions. Nothing is added to the project's dependencies;
  - a tryout with a real service worker in Playwright's Chromium, against a server on this computer only;
  - one-line pointers, not lessons, for Service Worker Cache, HTTP Cache-Control, Cache Expiration, Network-First Strategy and Stale-While-Revalidate.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- Service Worker Cache introduced cache-first in one step. This module is about doing it well: what's safe to keep, what isn't, and what happens when it changes, fills up or is missing.
- **Fact check (2026-12-11)**, against sources saved in `.playwright-mcp/cf-facts/` (and `sw-facts/` from Service Worker Cache):
  - **MDN:** `Cache`, `Cache.put()`, `match()` and `addAll()`, using service workers, and storage quotas.
  - **Workbox docs:** strategies, precaching, cacheable responses and expiration.
  - **web.dev:** the Offline Cookbook, and service worker caching with HTTP caching.
  - _(tried out)_ means checked here with a real service worker in **Chromium 159** (the one Playwright uses), against a small local server: `.playwright-mcp/cf-tryout/run.mjs` and `run.log`. Firefox and Safari weren't tried.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

## Changes made while building

No approved explanation was changed. These details weren't in the script:

- **Step 5's example** calls each cache name `n`, because the line was one character too wide for its box.
- **Step 2** ends with Kai asking for the picture again, and the cache answering.
- **Step 7** breaks only the wire between the HTTP cache and the Shop server, because the HTTP cache is inside the browser.
- **Step 8's font request** stops at the HTTP cache. It's still drawn through the service worker, which leaves it alone.

---

## Learning objectives

After this module, the learner can:

1. Explain what cache-first saves, and what it gives up.
2. Keep a copy on a miss, or fill the cache in advance.
3. Say why cache-first is safe only when a file's name changes with its content.
4. Check an answer before keeping it, and name what should never be kept.
5. Move to a new version without mixing old files and new ones.
6. Limit a cache that never empties itself, and answer a miss with no network.
7. Choose which requests should go cache-first, and say when a service worker isn't needed.

## The running example

| Thing        | Value (illustrative)                                                                                                               |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| The page     | Kai has the shop's site open. A service worker is already installed and in control (Service Worker Cache)                          |
| The caches   | `shop-v1`, and `shop-v2` after a deploy, both in Cache Storage                                                                     |
| The files    | `app.1a2b.js` (its name includes a hash), `style.css` (its name doesn't), pictures, and `/api/me` (Kai's own account)              |
| In the story | Kai's home has a helper (the service worker) and a cupboard (the cache). The shop is the server, and the label is a file's address |

## The scene

| Part           | Shape   | Label          | Shown  | Role                                                                       |
| -------------- | ------- | -------------- | ------ | -------------------------------------------------------------------------- |
| Kai's page     | client  | Kai's page     | always | The shop's site, open in Kai's browser. Label below                        |
| Service worker | gateway | Service worker | always | Sits between the page and the network, and decides where answers come from |
| shop-v1        | cache   | shop-v1        | always | The cupboard: a cache in Cache Storage                                     |
| shop-v2        | cache   | shop-v2        | always | The next version's cupboard. Dimmed until step 5. Label below              |
| HTTP cache     | cache   | HTTP cache     | always | The browser's own cache, on the way to the network                         |
| Shop server    | service | Shop server    | always | Where the files really come from                                           |

**Wires:** Kai's page → Service worker → HTTP cache → Shop server; Service worker → `shop-v1`; Service worker → `shop-v2`, hidden until a step uses it.

**A request to the Shop server passes through the HTTP cache,** as it really does. Nothing is answered there until step 8, and the server's answers say `no-store` until then.

**Layout** (look-dev screenshots: `.playwright-mcp/cf/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): Kai's page, Service worker, HTTP cache and Shop server run left to right along the middle; `shop-v1` is above and `shop-v2` below, between the worker and the HTTP cache. No wires cross and nothing overlaps.

**No engine change and no new shapes:** packets, statuses, badges and broken links.

---

## Chapter 1: Look here first

### Step 1. Check the cupboard

**Scene:** Kai's page needs a file (at Kai's page: “needs app.1a2b.js”). The service worker looks in the cache first (at the Service worker: “cache first”), and finds it (at shop-v1: “here it is: HIT”). Kai gets it at once (at Kai's page: “there in 2 ms ✓”), and the Shop server hears nothing about it (at the Shop server: “not asked”).

#### Beginner

> You'd like sugar in your tea. Do you run to the shop? No! You look in the cupboard first, and there it is. You only put your shoes on if the cupboard hasn't got any.

> **Like in real life:** checking your pockets for your keys before you phone a locksmith.

#### Advanced

> - **On a hit,** "the network will not be used at all" (Workbox docs). On a miss, cache-first asks the network, and usually keeps a copy.
> - **It's fast.** From a server that took 300 ms to answer, the first read took 325 ms and the next ones 1 or 2 ms. The server was asked once _(tried out)_.
> - **The price:** it never asks whether the copy is still right. The rest of this module is about paying that safely.
> - **It usually lives in a service worker** (Service Worker Cache). Application Cache's "look, then load" is the same idea on a server.

> **Example:**
>
> ```text
> async function cacheFirst(req) {
>   const hit = await caches.match(req);
>   return hit ?? fetch(req);
> }
> self.addEventListener("fetch", (e) =>
>   e.respondWith(cacheFirst(e.request))
> );
> ```

**Terms:** Cache-first

### Step 2. The first time

**Scene:** Kai opens a product whose picture has never been needed before (at Kai's page: “needs kettle.png”). It isn't in the cache (amber, at shop-v1: “not here: MISS”), so the service worker asks the Shop server (at the Shop server: “asked, just once”). It keeps one copy and gives Kai the other (at the Service worker: “one to keep, one to give”; at shop-v1: “copy kept ✓”).

#### Beginner

> Oh no, the cupboard has no jam! So you walk to the shop. And since you're there, you get two jars: one to eat now, and one for the cupboard. Next time, no walk.

> **Like in real life:** buying a spare light bulb while you're buying one anyway.

#### Advanced

> - **Keep it as you go (runtime caching):** only the first visit waits for the network.
> - **Or fill it in advance (precaching):** `addAll()` fetches a list of files while the service worker installs. It's all or nothing: with one 404 in three files, nothing was stored _(tried out)_, and the install fails (web.dev).
> - **Use `clone()`.** A body can be read only once, and `put()` reads it (MDN). Without `clone()`, the page got "Failed to fetch" _(tried out)_.
> - **Two misses at once ask twice.** The server got two requests _(tried out)_. Request Deduplication has the fix.

> **Example:**
>
> ```text
> const res = await fetch(req);
> const cache = await caches.open(NAME);
> // put() uses the body up, so copy it
> await cache.put(req, res.clone());
> return res;
> ```

**Terms:** Runtime caching · Precaching

### Step 3. Same name, same thing

**Scene:** the shop changes how it looks, but keeps the file's name (at the Shop server: “style.css, changed”). The cache still has the old one, and keeps giving it out (red, at shop-v1: “old style.css, forever ✗”). Then the shop puts a hash in the name (at the Shop server: “style.8c1d.css”). The cache has nothing by that name (at shop-v1: “new name: not here”), so it's fetched, and Kai sees the new look (at Kai's page: “new look ✓”).

#### Beginner

> The cupboard goes by the label. The shop changes its biscuits, but the packet still says "biscuits". You look in the cupboard: "I've already got biscuits!" So you never taste the new ones. But if the new packet says "biscuits 2", you look, you haven't got any of those, and off you go to the shop.

> **Like in real life:** a page on the fridge that says "Timetable" could be from any year. "Timetable, spring 2027" couldn't.

#### Advanced

> - **The key is the URL** (and the `Vary` header, if there is one) (MDN). Cache-first trusts it completely.
> - **So put a hash of the content in the name.** Workbox calls cache-first "useful for assets that have been revisioned" (Workbox docs). Build tools do it for you (HTTP Cache-Control, step 7).
> - **It matters.** After a deploy, `style.css` was still version 1, and a hashed name got version 2 _(tried out)_.
> - **Query strings count too.** `?utm=1` and `?utm=2` were two copies of one file _(tried out)_. `ignoreSearch: true` treats them as one (MDN).

> **Example:**
>
> ```text
> ✗ /style.css       same name: old file
> ✓ /style.8c1d.css  new name: new file
> /app.js?utm=1   two copies
> /app.js?utm=2   of one file
> ```

**Terms:** Cache key · Content hash

## Chapter 2: Getting it right

### Step 4. What to keep

**Scene:** three answers come back, and the service worker looks at each one before keeping it. A picture is fine (at the Service worker: “200 OK: keep it ✓”). The second is an error, so Kai gets it but the cache doesn't (amber, at the Service worker: “500: don’t keep it”). The third is Kai's own account, which isn't for keeping either (amber, at the Service worker: “/api/me: don’t keep it”). The cache holds only the picture (at shop-v1: “only good ones in here ✓”).

#### Beginner

> Look at things before you put them in the cupboard! Is the milk sour? Don't keep it, or you'll have sour milk every morning. Is it somebody's private letter? Don't put it in there either, because other people open that cupboard too.

> **Like in real life:** checking the eggs for cracks before they go in the fridge.

#### Advanced

> - **An error is still an answer.** `fetch()` doesn't fail on a 404 or a 500, and `put()` "lets you store any request/response pair" (MDN). So check `response.ok` first.
> - **Cache Storage ignores HTTP's rules** (MDN), even `no-store` and `private`. A cache-first `/api/me` showed the next person the first one's data _(tried out)_. Never do that with personal data.
> - **Answers from other sites can be opaque:** status 0, so you can't tell whether they worked. By default, Workbox's `CacheFirst` keeps only a 200 (Workbox docs). And one of 100 bytes used up 9 MB of quota _(tried out)_.
> - **Some can't be stored at all:** a POST, a 206, or `Vary: *` _(tried out)_.

> **Example:**
>
> ```text
> const personal =
>   req.url.includes("/api/");
> if (res.ok && !personal) {
>   await cache.put(req, res.clone());
> }
> return res;
> ```

**Terms:** Opaque response

### Step 5. A new version arrives

**Scene:** the shop deploys version 2 (at the Shop server: “version 2 is out”). A new service worker fills a new cache (at shop-v2: “filling up…”), while the old one still serves Kai (at shop-v1: “still in use”). When no page needs the old one any more, the new worker takes over (at the Service worker: “version 2 takes over”), the old cache is deleted (at shop-v1: “deleted”), and the new one answers (at shop-v2: “in use now ✓”).

#### Beginner

> It's time for new things in the kitchen. You don't swap the jars one at a time while you're cooking. You fill a whole new cupboard first, and keep using the old one. When the new one's ready and dinner's over, you switch, and throw the old cupboard out.

> **Like in real life:** moving house. You get the new kitchen ready before you give back the keys to the old one.

#### Advanced

> - **Put the version in the cache's name.** The new worker fills `shop-v2` while it installs, when the old version is still serving pages, and deletes `shop-v1` when it activates (web.dev; Service Worker Cache, step 7).
> - **Say which cache you mean.** `caches.match()` looks in all of them, the oldest first. With both there, it returned the old file _(tried out)_. Use `match()` on the cache you opened.
> - **Be careful what you delete.** Caches are shared by the whole origin (web.dev), so delete only names you know are yours.
> - **Workbox's precaching does all this** from a list of files with revisions (Workbox docs).

> **Example:**
>
> ```text
> // when version 2 activates
> const names = await caches.keys();
> for (const n of names) {
>   const ours = n.startsWith("shop-");
>   if (ours && n !== "shop-v2") {
>     await caches.delete(n);
>   }
> }
> ```

**Terms:** Versioned cache

### Step 6. The cupboard fills up

**Scene:** Kai looks at lots of products, and every picture is kept (amber, at shop-v1: “500 pictures, and rising”). Nothing is ever thrown out, until there's no more room (red, at shop-v1: “full ✗”). So the service worker sets a limit (at the Service worker: “keep only 60”), and the pictures nobody has asked for lately go (at shop-v1: “60 pictures ✓”).

#### Beginner

> You keep every jar you've ever bought. One day, the cupboard door won't shut! So you make a rule: sixty jars, and no more. When a new one comes in, the one nobody has touched for the longest time goes out.

> **Like in real life:** photos on your phone. You never delete any, until it says "Storage full" just when you want to take one.

#### Advanced

> - **Nothing leaves by itself.** Items "don't expire unless deleted" (MDN). A copy sent with `max-age=1` was still served two seconds later _(tried out)_.
> - **Set a limit.** Workbox's `ExpirationPlugin` has `maxEntries`, which removes the least recently requested first, and `maxAgeSeconds` (Workbox docs).
> - **Don't let a full cache break the page.** `put()` can fail with a `QuotaExceededError` (MDN). Catch it, and return the answer anyway (general).
> - **The cache can also vanish.** A browser short of space may delete everything a site has stored (MDN; Service Worker Cache, step 8). So a miss must always be survivable.

> **Example:**
>
> ```text
> new CacheFirst({
>   cacheName: "shop-img",
>   plugins: [
>     new ExpirationPlugin({
>       maxEntries: 60,
>       purgeOnQuotaError: true,
>     }),
>   ],
> });
> ```

**Terms:** Storage quota

## Chapter 3: In a real app

### Step 7. Not here, and no shop

**Scene:** Kai is on a train, with no signal (the wires to the network break; red, at the Shop server: “can’t be reached ✗”). The app's own files still come from the cache (at shop-v1: “app.1a2b.js: HIT”). But the Mug's picture was never kept (amber, at shop-v1: “mug.png: MISS”), and there's no network to ask. So the service worker gives Kai a stand-in (at the Service worker: “use the stand-in”; at Kai's page: “a blank picture ✓”).

#### Beginner

> There's no jam in the cupboard, and the shop is shut! Do you go without breakfast? No, you have honey instead. It isn't jam, but it's much better than nothing. So always keep one pot of honey for emergencies.

> **Like in real life:** a hotel that lends you a toothbrush when you've forgotten yours.

#### Advanced

> - **A hit doesn't notice.** With the server switched off, a kept file came back in 4 ms _(tried out)_.
> - **A miss fails.** The page got "Failed to fetch" _(tried out)_. Workbox's `CacheFirst` throws too (Workbox docs).
> - **So keep a stand-in:** a small picture, or an `offline.html` page, saved during install. The Offline Cookbook calls it a generic fallback (web.dev).
> - **Only where it makes sense.** A blank picture is fine. A made-up price isn't, so let data fail, and let the page say so (general).

> **Example:**
>
> ```text
> try {
>   return await fetch(req);
> } catch (err) {
>   if (req.destination === "image") {
>     return caches.match("/blank.svg");
>   }
>   throw err;
> }
> ```

**Terms:** Fallback

### Step 8. Which files go first?

**Scene:** Kai's page asks for three things. Its code never changes under the same name, so it comes from the cache (at shop-v1: “app.1a2b.js: from here”). The page itself does change, so the Shop server is asked (at the Shop server: “the page: from here”). And there's another way: the HTTP cache can do cache-first with no service worker at all (at the HTTP cache: “font: kept for a year”).

#### Beginner

> Sugar from the cupboard? Yes! Yesterday's newspaper from the cupboard? No, you want today's. So ask of each thing: "Will it ever change?" If not, look in the cupboard first. If it will, go to the shop first.

> **Like in real life:** look up a word in the dictionary on your shelf, but look up today's bus times at the bus stop.

#### Advanced

> - **Cache-first** suits files whose name changes with their content: hashed JavaScript and CSS, fonts and icons.
> - **Other requests need other rules.** Pages suit Network-First. Avatars suit Stale-While-Revalidate. Sign-in and payments shouldn't be cached at all (general).
> - **Leave the rest alone.** If the worker doesn't call `respondWith()`, the browser carries on as if it weren't there (MDN).
> - **You may not need a service worker.** With `max-age=31536000, immutable`, the HTTP cache is cache-first too. The server was asked once, even after a reload _(tried out)_.
> - **What a service worker adds:** files fetched before they're needed, your own rules, and answers offline. The HTTP cache "is not reliable when the network is unstable or down" (web.dev).

> **Example:**
>
> ```text
> app.1a2b.js, fonts  cache first
> the page (HTML)     network first
> avatars             stale, refreshed
> sign-in, payments   network only
> anything else       leave it alone
> ```

**Terms:** Immutable

---

## Scenarios

### The error that stayed (branches from step 4)

This scenario has two steps.

1. **One bad moment.**
   - _Scene:_ for one second, the shop is broken. The logo comes back as an error (red, at the Shop server: “500, for a second”), and the service worker keeps it without looking (red, at shop-v1: “the error, kept ✗”). The shop is fixed straight away (at the Shop server: “fixed ✓”), but Kai never finds out (red, at Kai's page: “no logo, for weeks ✗”).
   - _Beginner:_ The shop sold you one bad egg, by accident. You put it in the cupboard. The next day the shop has lovely fresh eggs, but you never go and get one. Why would you? You've got an egg!
   - _Advanced:_ **One request is enough.** The error was stored, and came back after the server was fixed _(tried out)_. **Cache-first makes it worse:** Workbox warns that the effects are "more severe" when the first response is reused indefinitely (Workbox docs). **It's hard to find:** only some people have it, and the server's logs look fine (general).
   - _Example:_

     ```text
     10:00:00  /logo.svg → 500, kept
     10:00:01  the shop is fixed
     10:00:02  /logo.svg → 500, from cache
     next week /logo.svg → 500, from cache
     ```

   - _Everyday example:_ writing down a wrong phone number. You never ask for it again, because you've got it written down.
   - _Terms:_ Cache-first

2. **Check before you keep.**
   - _Scene:_ this time, the service worker looks first. The error goes to Kai, but not into the cache (at the Service worker: “500: not kept”). Next time, the Shop server is asked again (at the Shop server: “asked again: 200 ✓”), and that answer is kept (at shop-v1: “the real logo, kept ✓”). Kai's logo is back (at Kai's page: “logo’s back ✓”).
   - _Beginner:_ Now you crack each egg into a cup first. A bad one goes in the bin, and tomorrow you go back to the shop for another.
   - _Advanced:_ **`if (res.ok)` is all it takes.** With the check, the answers were 500, then 200, then 200 _(tried out)_. **Workbox's `CacheFirst` does it for you:** it "will refuse to save a response unless it has a status code of 200" (Workbox docs). **To rescue people who already have the error,** change the cache's name, so that the old one is deleted (step 5).
   - _Example:_

     ```text
     if (res.ok) {
       await cache.put(req, res.clone());
     }
     // and, to clear errors already kept:
     const NAME = "shop-v2"; // was shop-v1
     ```

   - _Everyday example:_ checking your change before you leave the till.
   - _Terms:_ Versioned cache

### Half old, half new (branches from step 5)

This scenario has two steps.

1. **Two files that don't match.**
   - _Scene:_ the shop has a new design, with the same file names as before (at the Shop server: “new design, old names”). Kai already has the styles, so the cache gives out the old ones (amber, at shop-v1: “style.css: old”). But Kai has never opened the checkout, so its code is fetched, and it's new (at the Service worker: “checkout.js: new”). Together, they don't work (red, at Kai's page: “looks broken ✗”).
   - _Beginner:_ You bought a new lid, but the pot in the cupboard is the old one. They're different sizes, so the lid falls in!
   - _Advanced:_ **Each file is kept on its own,** so each can be a different age. After a deploy, the kept `style.css` was version 1 and a new file was version 2 _(tried out)_. **It looks random:** what breaks depends on what each person had opened before (general).
   - _Example:_

     ```text
     /style.css     kept last week: old
     /checkout.js   not kept: new
     new code + old styles = broken
     ```

   - _Everyday example:_ putting on one shoe from your old pair and one from the new pair.
   - _Terms:_ Cache key

2. **One set, all together.**
   - _Scene:_ now every file has a hash in its name, and each version is fetched as a whole set (at shop-v2: “new set, complete”). The old set stays until then (at shop-v1: “old set, still whole”). Kai gets one or the other, never a mix (at the Service worker: “one set at a time”; at Kai's page: “everything matches ✓”).
   - _Beginner:_ Buy the pot and the lid together, in one box. Use the old set until the new box is complete, and never mix them.
   - _Advanced:_ **Hashed names can't mix.** A page asks for exactly the files it was built with (general). **All or nothing:** `addAll()` stores the whole set or none of it _(tried out)_, and if the install fails, the old version carries on (web.dev). **Keep old files on the server for a while,** for pages that are still open (HTTP Cache-Control, "The old page, the new server").
   - _Example:_

     ```text
     await cache.addAll([
       "/style.8c1d.css",
       "/checkout.2f9e.js",
     ]); // both, or neither
     ```

   - _Everyday example:_ a jigsaw in one box, instead of pieces from two different puzzles.
   - _Terms:_ Content hash · Precaching

---

## Components

### Kai's page (client)

- **Purpose:**
  - _Beginner:_ Kai at home, who'd like something now.
  - _Advanced:_ the shop's site, open in Kai's browser. Its requests go to the service worker first, and it can't tell where an answer came from unless it looks.
- **Technologies:** any modern browser.

### Service worker (gateway)

- **Purpose:**
  - _Beginner:_ the helper at home, who looks in the cupboard before going to the shop.
  - _Advanced:_ a script the browser runs between the page and the network. It decides, for each request, where the answer comes from, and what's kept.
- **Technologies:** the Service Worker API, Workbox.

### shop-v1, shop-v2 (cache)

- **Purpose:**
  - _Beginner:_ the cupboard, and the new cupboard that will replace it.
  - _Advanced:_ caches in the browser's Cache Storage, one for each version of the site. They hold whatever the service worker puts in, for as long as it leaves it there.
- **Technologies:** Cache Storage (the Cache API).

### HTTP cache (cache)

- **Purpose:**
  - _Beginner:_ a little shelf by the front door. The helper passes it on the way to the shop.
  - _Advanced:_ the browser's own cache, which follows `Cache-Control`. The service worker's requests go through it.
- **Technologies:** every browser has one.

### Shop server (service)

- **Purpose:**
  - _Beginner:_ the shop, which always has the newest of everything.
  - _Advanced:_ where the files really come from. With cache-first, it's only asked for what isn't in the cache.
- **Technologies:** any web server, or a CDN.

## Glossary (all terms used above)

Cache-first · Cache key · Content hash · Fallback · Immutable · Opaque response · Precaching · Runtime caching · Storage quota · Versioned cache

## Review

1. **Sources.** All six new docs were downloaded. Points marked _(general)_: catching a full cache and letting data fail (steps 6 and 7), which other strategies suit what (step 8), the errors being hard to find, and hashed names never mixing. _Recommended: keep them._

2. **Illustrative values:** the file names, the 500 and 60 pictures, the 500 error, and the weeks. "2 ms" was measured on this computer, so real times will differ. _Recommended._

3. **Most behaviour was tried out in Chromium 159.** The text says _(tried out)_, and Firefox and Safari aren't claimed. The 9 MB for an opaque answer is Chromium's, and differs between browsers. _Recommended: keep it, as a surprising real number._

4. **Step 4 shows another person's data being leaked** by a cache-first `/api/me`. It's a warning about a common mistake, in one bullet, with no attack details. _Recommended._

5. **`shop-v2` is visible but dimmed from the start,** because parts can't be hidden. Its wire appears only when it's used, from step 5. _Recommended._

6. **Pictures are kept in `shop-v1` in the scene,** though step 6's example names a `shop-img` cache, which is how it's usually done. One cache keeps the scene simple. _Recommended._

7. **The examples build up.** Step 1's short version uses `caches.match()`, and step 5 explains why a real one should name its cache. _Recommended._

8. **Step 8 says a service worker isn't always needed.** It's honest, and worth knowing, though it makes the module's own subject smaller. _Recommended._

9. **Boundaries:** Service Worker Cache has installing, waiting and storage limits; HTTP Cache-Control has `immutable` and hashed files; Cache Expiration has lifetimes; Network-First Strategy and Stale-While-Revalidate have the other strategies. _Recommended._

10. **Not covered** (one line at most, or not at all): racing the cache against the network, cache-only, range requests for video, navigation preload, Background Sync, IndexedDB, the static routing API, and Workbox's build tools. _Recommended._
