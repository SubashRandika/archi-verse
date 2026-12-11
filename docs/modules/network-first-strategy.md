# Module script: Network-First Strategy, fresh bread

- **Status:** Script approved (2026-12-11, all ten review items) and built (2026-12-11), Phase 7.
- **Plan approved** 2026-12-11, with all eight decisions:
  - eight steps, and two scenarios: "The page without its code" (from step 2) and "Someone else's orders" (from step 7);
  - the analogy: fresh bread from the shop, and yesterday's loaf in the cupboard. The helper, cupboard and shop are the same as in Cache-First Strategy;
  - Cache-First's six-part layout, with the caches renamed `shop-pages` and `shop-files`;
  - the module's own copy of that layout, so Cache-First isn't touched;
  - code in plain service worker JavaScript, with short Workbox versions. Nothing is added to the project's dependencies;
  - a fact check against saved and newly downloaded docs;
  - a tryout with a real service worker in Playwright's Chromium, against a server on this computer only;
  - one-line pointers, not lessons, for Service Worker Cache, Cache-First Strategy, Stale-While-Revalidate, HTTP Cache-Control, and Session and Cookie Authentication.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- Service Worker Cache introduced network-first in one step. This module is about doing it well: when the network is gone, slow, wrong, or not really the network at all.
- **Fact check (2026-12-11)**, against sources saved in `.playwright-mcp/nf-facts/` (and `cf-facts/` and `sw-facts/` from earlier modules):
  - **MDN:** `fetch()`, `AbortSignal.timeout()`, `Request.cache`, `waitUntil()`, navigation preload, `navigator.onLine` and `Clear-Site-Data`.
  - **Workbox:** its strategies docs, and the source of `NetworkFirst` (version 7).
  - **web.dev:** navigation preload, the Offline Cookbook, and service worker caching with HTTP caching.
  - _(tried out)_ means checked here with a real service worker in **Chromium 159** (the one Playwright uses), against a small local server: `.playwright-mcp/nf-tryout/`. Firefox and Safari weren't tried.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

## Changes made while building

No approved explanation was changed. These details are new since the script was approved:

- **Step 2's example** calls the offline page `OFFLINE`, because the line with its full address was too wide for its box.
- **Step 6** doesn't show a copy going into `shop-pages`, to keep the eye on the HTTP cache.
- **The scenarios** play their messages a little faster than the steps, because they have more trips to show.

---

## Learning objectives

After this module, the learner can:

1. Explain what network-first protects, and what it costs.
2. Answer offline from a kept copy, or with an offline page.
3. Put a time limit on a slow network, without throwing away the late answer.
4. Treat an error answer as a failure, and never keep one.
5. Make sure "the network" really means the server.
6. Tell people when they're looking at a saved copy.
7. Choose which requests should go network-first, and keep private copies from the next person.

## The running example

| Thing        | Value (illustrative)                                                                                                                                      |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The page     | Kai has the shop's site open. A service worker is already installed and in control (Service Worker Cache)                                                 |
| The caches   | `shop-pages` (pages and data, kept as Kai browses) and `shop-files` (the app's own files, kept in advance), both in Cache Storage                         |
| The requests | `/deals` (today's deals), `/returns`, `/orders` (Kai's own), and the app's code, `app.1a2b.js`                                                            |
| In the story | The helper (the service worker) goes to the shop (the server) for fresh bread every day. Yesterday's loaf is in the cupboard (`shop-pages`), just in case |

## The scene

| Part           | Shape   | Label          | Shown  | Role                                                                              |
| -------------- | ------- | -------------- | ------ | --------------------------------------------------------------------------------- |
| Kai's page     | client  | Kai's page     | always | The shop's site, open in Kai's browser. Label below                               |
| Service worker | gateway | Service worker | always | Sits between the page and the network, and decides where answers come from        |
| shop-pages     | cache   | shop-pages     | always | The bread cupboard: copies of pages and data                                      |
| shop-files     | cache   | shop-files     | always | The other cupboard: the app's own files. Dimmed until a step uses it. Label below |
| HTTP cache     | cache   | HTTP cache     | always | The browser's own cache, on the way to the network                                |
| Shop server    | service | Shop server    | always | Where the newest answers come from                                                |

**Wires:** Kai's page → Service worker → HTTP cache → Shop server; Service worker → `shop-pages`; Service worker → `shop-files`, hidden until a step uses it.

**A request to the Shop server passes through the HTTP cache,** as it really does. Nothing is answered there except in step 6. In the other steps, the server's answers say `no-store`.

**Layout** (look-dev screenshots: `.playwright-mcp/nf/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): the same as Cache-First Strategy. No wires cross and nothing overlaps.

**No engine change and no new shapes:** packets, statuses, badges and broken links. A slow network is drawn as a request that takes a long time, on a wire that isn't broken.

---

## Chapter 1: Ask the shop first

### Step 1. Fresh from the shop

**Scene:** Kai wants today's deals (at Kai's page: “needs today’s deals”). The service worker doesn't look in the cache. It asks the Shop server (at the Service worker: “network first”; at the Shop server: “here are today’s deals”). It keeps a copy (at shop-pages: “copy kept, just in case”) and gives Kai the answer (at Kai's page: “today’s deals ✓”).

#### Beginner

> You want bread. There's a loaf in the cupboard, but it's yesterday's. So your helper goes to the shop and gets you a fresh one! A second loaf goes in the cupboard, just in case the shop's shut tomorrow.

> **Like in real life:** asking the driver where the bus goes, even though you've got an old timetable in your pocket.

#### Advanced

> - **Ask, keep, answer.** Try the network. If it works, keep a copy and pass the answer on. If it fails, use the copy (Workbox docs).
> - **The copy is the newest one Kai has seen.** Each good answer replaces the last one, so after a change, the new version was the one kept _(tried out)_.
> - **It's cache-first turned round.** Cache-first is fast, but may be old. Network-first is up to date, but only as fast as the network.
> - **This short version isn't finished.** It doesn't handle a missing copy (step 2), a slow network (step 4) or an error (step 5).

> **Example:**
>
> ```text
> async function networkFirst(req) {
>   const c = await caches.open(NAME);
>   try {
>     const res = await fetch(req);
>     await c.put(req, res.clone());
>     return res;
>   } catch (err) {
>     return c.match(req);
>   }
> }
> ```

**Terms:** Network-first

### Step 2. The shop is shut

**Scene:** Kai's train goes into a tunnel (the wire to the Shop server breaks; red, at the Shop server: “can’t be reached ✗”). The service worker asks anyway, and fails. So it uses the copy (at shop-pages: “/deals: HIT”), and Kai gets that (at Kai's page: “the last deals, saved ✓”). Then Kai opens a page for the first time (amber, at shop-pages: “/returns: MISS”). There's no copy, so the service worker gets the offline page from the other cache (at shop-files: “offline.html: HIT”; at Kai's page: “a polite sorry ✓”).

#### Beginner

> Oh no, the shop's shut! Never mind, there's yesterday's loaf in the cupboard. It isn't as nice, but it's much better than being hungry. And if there's no loaf? Then your helper says, "Sorry, no bread today", which is better than saying nothing at all.

> **Like in real life:** your phone has no signal, so the map app shows you the map it saved this morning.

#### Advanced

> - **The copy steps in.** With the server switched off, the kept answer came back in 3 ms _(tried out)_.
> - **Only what was opened before is there.** Anything else failed with "Failed to fetch" _(tried out)_. Workbox's `NetworkFirst` throws an error too (Workbox docs).
> - **So keep an offline page,** saved while the worker installs, for pages that have no copy. Cache-First Strategy has more about stand-ins.
> - **Don't ask `navigator.onLine` first.** MDN calls it "inherently unreliable", and it said `true` with the server switched off _(tried out)_. Just try the network, and see.

> **Example:**
>
> ```text
> } catch (err) {
>   const copy = await c.match(req);
>   if (copy) return copy;
>   if (req.mode === "navigate") {
>     return caches.match(OFFLINE);
>   }
>   throw err;
> }
> ```

**Terms:** Fallback

### Step 3. The price of asking

**Scene:** the signal's back. Kai opens the deals three times, and every time, the request goes all the way to the Shop server (at the Shop server: “asked every time”). There's a copy close by, but it isn't used (amber, at shop-pages: “a copy, not used”), so Kai always waits (amber, at Kai's page: “300 ms, every time”). A file that goes cache-first doesn't wait (at shop-files: “app.1a2b.js: 1 ms”).

#### Beginner

> Fresh bread is lovely, but you have to walk to the shop every single time. Even if you were there five minutes ago! Even if the bread hasn't changed! That's the price of always being fresh.

> **Like in real life:** getting up to look out of the window, to see if it's still raining. You're always right, but you have to get up.

#### Advanced

> - **Every request waits.** From a server that took 300 ms, three reads took 321, 311 and 308 ms. Cache-first took 306, then 1 and 1 _(tried out)_.
> - **The server isn't spared either.** It was asked three times, and once with cache-first _(tried out)_. While the network's working, the copy saves nothing.
> - **A sleeping worker has to wake up first.** That's usually about 50 ms, and "more like 250ms" on a phone (web.dev). Navigation preload sends a page's request while the worker's still starting (web.dev).
> - **Some browsers do that anyway.** In Chromium 159, with the worker asleep and no preload, a page's request reached the server within 10 ms _(tried out)_.

> **Example:**
>
> ```text
> // when the worker activates
> await self.registration
>   .navigationPreload?.enable();
>
> // when a page is asked for
> const res =
>   (await e.preloadResponse) ??
>   (await fetch(e.request));
> ```

**Terms:** Navigation preload

## Chapter 2: Getting it right

### Step 4. Slow is worse than shut

**Scene:** Kai's phone shows full signal, but hardly anything gets through. The request creeps along (amber, at the Shop server: “no answer yet…”), and Kai waits (amber, at Kai's page: “waiting, and waiting…”), with a good copy right there. So the service worker sets a time limit (at the Service worker: “3 seconds, then give up”) and uses the copy (at Kai's page: “the last deals, saved ✓”). The answer does arrive in the end, and it's kept for next time (at shop-pages: “late, but kept ✓”).

#### Beginner

> If the shop's shut, your helper comes straight home. But what if there's a huge queue? Your helper stands in it, all day, and you get hungrier and hungrier. And there's a loaf in the cupboard! So you make a rule: "If you're not back in three minutes, I'll eat yesterday's."

> **Like in real life:** waiting on the phone to ask when a shop closes. After five minutes, you hang up and look at the leaflet on the fridge.

#### Advanced

> - **A stuck request isn't a failed one,** so `catch` never runs. With a server that never answered, and a copy in the cache, the page was still waiting after 45 seconds _(tried out)_. This is often called lie-fi.
> - **So race the network against a clock.** With a limit of 500 ms, the copy came after 507 ms _(tried out)_. Workbox calls the limit `networkTimeoutSeconds`. With no copy, keep waiting.
> - **Let the late answer finish.** Kept alive with `waitUntil()`, it still updated the copy _(tried out)_.
> - **Don't cut it off instead.** `AbortSignal.timeout()` also stops an answer that's arriving slowly: it began well, then broke off with an error _(tried out)_.

> **Example:**
>
> ```text
> const net = fetchAndKeep(req);
> e.waitUntil(net.catch(() => {}));
> const clock = sleep(3000)
>   .then(() => cache.match(req));
> try {
>   const first =
>     await Promise.race([net, clock]);
>   return first ?? (await net);
> } catch (err) {
>   return cache.match(req);
> }
> ```

**Terms:** Lie-fi · Timeout

### Step 5. A bad answer

**Scene:** the Shop server is in trouble (red, at the Shop server: “500: something broke”). But it did answer, so the service worker carries on as usual: it keeps the error over the good copy (red, at shop-pages: “good copy lost ✗”), and gives it to Kai (red, at Kai's page: “an error page ✗”). Now the same again, done properly. The service worker looks at the answer first (at the Service worker: “500: use the copy”). The copy's safe (at shop-pages: “good copy, untouched ✓”), and Kai gets that (at Kai's page: “the last deals, saved ✓”).

#### Beginner

> The shop's open today, but the baker burnt the bread! Don't put a burnt loaf in the cupboard, where yesterday's good one was. Leave it at the shop, go home, and eat the good one.

> **Like in real life:** somebody tells you a wrong phone number. You don't cross out the right one in your address book.

#### Advanced

> - **An error is still an answer.** `fetch()` "does not reject if the server responds with HTTP status codes that indicate errors" (MDN), so a 500 never reaches `catch`.
> - **Never keep one.** Without a check, the 500 replaced the good copy, and was all Kai had offline _(tried out)_. Workbox's `NetworkFirst` keeps a 200, or an opaque answer (Workbox docs).
> - **Then decide what to show.** Checking alone still gave the page the 500 _(tried out)_, and so does Workbox (its source). When the server's in trouble, the copy is usually better (general).
> - **But not for every error.** A 404 says it's gone, and a 401 says sign in again. An old copy would hide that (general).

> **Example:**
>
> ```text
> const res = await fetch(req);
> if (res.status >= 500) {
>   const copy = await c.match(req);
>   return copy ?? res;
> }
> if (res.ok) {
>   await c.put(req, res.clone());
> }
> return res;
> ```

**Terms:** 5xx error

### Step 6. Fresh, or nearly?

**Scene:** the shop has new deals (at the Shop server: “new deals, just out”). The service worker asks the network, but the HTTP cache answers instead, with a copy it was told to keep for ten minutes (amber, at the HTTP cache: “mine’s still good”). Kai gets the old deals, and nothing looks wrong (amber, at Kai's page: “old deals, no warning”). Next time, the service worker asks for the answer to be checked (at the Service worker: “check it first, please”). The HTTP cache asks the Shop server (at the HTTP cache: “checking…”), and Kai gets the new ones (at Kai's page: “new deals ✓”).

#### Beginner

> You send your helper for fresh bread. But there's a little shelf by the front door, with a loaf from this morning. "That'll do!" says your helper, and never goes out at all. You think it's fresh from the shop, but it isn't. So next time you say, "Ask the shop!"

> **Like in real life:** asking for today's newspaper, and being handed one from the pile by the door.

#### Advanced

> - **A service worker's `fetch()` goes through the HTTP cache** (web.dev). If that has a fresh copy, the server isn't asked (MDN).
> - **Nothing looks wrong.** With `max-age=600`, network-first gave the page version 1 while the server had version 2. The server was asked once in all _(tried out)_.
> - **Best: fix it at the server.** Send `Cache-Control: no-cache` with pages and changing data, so that every browser checks first (HTTP Cache-Control).
> - **Or fix it in the worker.** `fetch(req, { cache: "no-cache" })` gave version 2, for data and for whole pages _(tried out)_.

> **Example:**
>
> ```text
> // at the server, for pages and data
> Cache-Control: no-cache
>
> // or in the service worker
> const res = await fetch(req, {
>   cache: "no-cache",
> });
> ```

**Terms:** no-cache

## Chapter 3: In a real app

### Step 7. Say how old it is

**Scene:** there's no signal again (the wire breaks; red, at the Shop server: “can’t be reached ✗”). Kai gets the saved copy (at shop-pages: “saved at 9:00”), and the page says so (amber, at Kai's page: “a copy, from 9:00”). Then the signal comes back (at the Shop server: “back again ✓”). The page asks again by itself, and Kai's up to date (at Kai's page: “updated just now ✓”).

#### Beginner

> When you give somebody yesterday's bread, tell them! "This is yesterday's, the shop was shut." Then they know why it's a bit hard, and they won't think that's how fresh bread tastes. And when the shop opens again, go and get a new one.

> **Like in real life:** writing the date on the back of a photo.

#### Advanced

> - **The page isn't told.** A copy is a 200 like any other _(tried out)_, so Kai could trust a price that's gone.
> - **The date's inside.** A copy keeps its headers, so the page can read the `Date` the server sent _(tried out)_.
> - **Refresh when the network's back.** The `online` event says when (MDN). It isn't always right, so have a "Try again" button too (general).
> - **Looking is fine, buying isn't.** Never place an order from a saved copy without checking with the server (general).

> **Example:**
>
> ```text
> const res = await fetch("/api/deals");
> const at = Date.parse(
>   res.headers.get("Date")
> );
> if (Date.now() - at > 60_000) {
>   showNotice("Saved copy", at);
> }
> addEventListener("online", reload);
> ```

**Terms:** Stale copy

### Step 8. Which requests?

**Scene:** Kai's page asks for three things. The deals change every day, so the Shop server's asked first (at the Shop server: “deals: ask here first”). The app's code never changes under the same name, so it comes from the cache (at shop-files: “app.1a2b.js: from here”). And a payment goes straight to the Shop server, and nothing is kept (at the Service worker: “payment: never kept”).

#### Beginner

> Bread should be today's, so go to the shop first. Sugar never goes off, so look in the cupboard first. And paying? That only works at the till. You can't pay a cupboard!

> **Like in real life:** check the weather every morning, but don't check every morning when your birthday is.

#### Advanced

> - **Network-first suits things that change,** and are still useful when a bit old: pages, and data such as articles and timelines (Offline Cookbook, web.dev).
> - **Not files named by their content.** They can't be out of date, so waiting gains nothing. They go cache-first (Cache-First Strategy).
> - **Not things that are only true now:** sign-in, payments, or the last one in stock. Those go to the network only (general).
> - **Is a little old always all right?** Then Stale-While-Revalidate gives the copy at once, and refreshes it behind the scenes.

> **Example:**
>
> ```text
> pages, deals        network first, 3 s
> app.1a2b.js, fonts  cache first
> avatars             stale, refreshed
> sign-in, payments   network only
> ```

**Terms:** Network only

---

## Scenarios

### The page without its code (branches from step 2)

This scenario has two steps.

1. **A new page, an old list.**
   - _Scene:_ the shop puts out a new version (at the Shop server: “version 2 is out”). Kai opens it, and the page is kept (at shop-pages: “page 2, kept”). The page needs new code, but only the old code was kept (amber, at shop-files: “only has app.1a2b.js”). It's fetched, so all's well, but it isn't kept (amber, at the Service worker: “app.7e4d.js: not kept”). Then the signal goes (red, at the Shop server: “can’t be reached ✗”). Kai gets the new page, and no code to run it (red, at Kai's page: “a page, but no code ✗”).
   - _Beginner:_ You kept the new toy in the cupboard, but its new batteries are still at the shop. All you've got is the old batteries, and they don't fit!
   - _Advanced:_ **Two cupboards, two rules.** Pages are kept as Kai opens them. Files are kept from a list, written when the worker was made. **It works online, and breaks offline.** Version 2 of a page opened fine. With the server off, it came without its script _(tried out)_. **If the app is drawn by JavaScript,** that's an empty page (general).
   - _Example:_

     ```text
     // sw.js: nobody updated the list
     const FILES = ["/app.1a2b.js"];

     kept page:  needs app.7e4d.js
     kept files: app.1a2b.js
     offline:    no app.7e4d.js ✗
     ```

   - _Everyday example:_ getting a new lock, and keeping only the old key.
   - _Terms:_ Precaching

2. **Keep them together.**
   - _Scene:_ this time, the service worker keeps the code as it goes past (at the Service worker: “app.7e4d.js: keep it”; at shop-files: “app.7e4d.js: kept ✓”). Then the signal goes (red, at the Shop server: “can’t be reached ✗”). The page and its code are both there (at Kai's page: “page and code ✓”).
   - _Beginner:_ When you get the new toy, put its batteries in the cupboard too. Then it doesn't matter if the shop's shut!
   - _Advanced:_ **Keep files as they're used.** Cache-first for the app's files also saves the ones Kai has just needed. **Or let a tool write the list.** Workbox's precaching builds it when the app is built, so a new version brings its own files (Workbox docs). **Don't delete the old files too soon:** a kept page may still need them (general). **Then test it:** deploy, open it once, go offline, and reload.
   - _Example:_

     ```text
     const hit = await caches.match(req);
     if (hit) return hit;
     const res = await fetch(req);
     if (res.ok) {
       await files.put(req, res.clone());
     }
     return res;
     ```

   - _Everyday example:_ keeping the charger in the same bag as the camera.
   - _Terms:_ Runtime caching · Precaching

### Someone else's orders (branches from step 7)

This scenario has two steps.

1. **Kai signs out, Mia sits down.**
   - _Scene:_ Kai looks at their orders, and a copy is kept (amber, at shop-pages: “Kai’s orders, kept”). Kai signs out (at Kai's page: “Kai signs out”), and lends Mia the laptop. There's no signal (red, at the Shop server: “can’t be reached ✗”). Mia opens the orders page, and the copy steps in (red, at Kai's page: “Mia sees Kai’s orders ✗”).
   - _Beginner:_ Kai put a private letter in the cupboard, and went home. Then Mia came to stay, looked in the cupboard for some bread, and found Kai's letter!
   - _Advanced:_ **The address is the same.** It's `/orders` for both of them, and a copy is found by its address, not by who's asking. **`private, no-store` didn't stop it** _(tried out)_, because Cache Storage ignores HTTP's rules (MDN). **Signing out doesn't clear it:** the cookie goes, but the copy stays (general). **It's easy to miss in testing:** it only shows when the copy steps in (general).
   - _Example:_

     ```text
     9:00  Kai opens /orders   copy kept
     9:05  Kai signs out       copy stays
     9:10  the signal goes
     9:11  Mia opens /orders   Kai's copy
     ```

   - _Everyday example:_ leaving your letters in a hotel room drawer.
   - _Terms:_ Cache key

2. **Clear up at the door.**
   - _Scene:_ this time, signing out empties the cupboard first (at Kai's page: “Kai signs out”; at the Service worker: “clear private copies”; at shop-pages: “Kai’s orders: gone ✓”). The signal goes (red, at the Shop server: “can’t be reached ✗”), and Mia opens the orders page. There's nothing to find, so Mia gets the offline page (at shop-files: “offline.html: HIT”; at Kai's page: “a polite sorry ✓”).
   - _Beginner:_ Before you go home, take your letters out of the cupboard. Better still, never put them in there!
   - _Advanced:_ **Best: don't keep private answers.** Leave `/orders` to the network only. **Or give them a cache of their own,** and delete it at sign-out. Do it in the page first, because it works even when the server can't be reached. **The server can help:** `Clear-Site-Data: "storage"` emptied every cache, but `"cache"` left the copy where it was _(tried out)_. **Signing out has more to clear:** see Session and Cookie Authentication.
   - _Example:_

     ```text
     async function signOut() {
       await caches.delete("private");
       await fetch("/logout", {
         method: "POST",
       });
     }
     ```

   - _Everyday example:_ checking the drawers before you leave a hotel.
   - _Terms:_ Network only

---

## Components

### Kai's page (client)

- **Purpose:**
  - _Beginner:_ Kai at home, who'd like some fresh bread.
  - _Advanced:_ the shop's site, open in Kai's browser. Its requests go to the service worker first, and it isn't told whether an answer came from the network or from a copy.
- **Technologies:** any modern browser.

### Service worker (gateway)

- **Purpose:**
  - _Beginner:_ the helper at home, who goes to the shop first and only then looks in the cupboard.
  - _Advanced:_ a script the browser runs between the page and the network. It asks the network first, decides when to stop waiting, and answers from a copy when it has to.
- **Technologies:** the Service Worker API, Workbox.

### shop-pages (cache)

- **Purpose:**
  - _Beginner:_ the bread cupboard. Yesterday's loaf is in there, in case the shop's shut.
  - _Advanced:_ a cache in the browser's Cache Storage. It holds the last good answer for each page and piece of data Kai has opened.
- **Technologies:** Cache Storage (the Cache API).

### shop-files (cache)

- **Purpose:**
  - _Beginner:_ the other cupboard, for things that never go off, like sugar.
  - _Advanced:_ a second cache in Cache Storage. It holds the app's own files and the offline page, saved in advance and used cache-first.
- **Technologies:** Cache Storage (the Cache API).

### HTTP cache (cache)

- **Purpose:**
  - _Beginner:_ a little shelf by the front door. The helper passes it on the way to the shop.
  - _Advanced:_ the browser's own cache, which follows `Cache-Control`. The service worker's requests go through it, so it can answer before the server's asked.
- **Technologies:** every browser has one.

### Shop server (service)

- **Purpose:**
  - _Beginner:_ the shop, which always has the freshest bread.
  - _Advanced:_ where the newest answers come from. With network-first, it's asked every time.
- **Technologies:** any web server or API.

## Glossary (all terms used above)

5xx error · Cache key · Fallback · Lie-fi · Navigation preload · Network-first · Network only · no-cache · Precaching · Runtime caching · Stale copy · Timeout

## Review

1. **Sources.** All the listed docs were downloaded. Points marked _(general)_: which errors should use a copy (step 5), refreshing and buying (step 7), network only (step 8), and some details in the scenarios. _Recommended: keep them._

2. **Illustrative values:** the addresses and file names, 9:00, ten minutes, and the 3-second limit. The other times were measured on this computer, so real ones will differ. _Recommended._

3. **Most behaviour was tried out in Chromium 159.** The text says _(tried out)_, and Firefox and Safari aren't claimed. _Recommended._

4. **Navigation preload did nothing measurable in the tryout,** because this Chromium already sends page requests early. Step 3 explains preload, and says so. _Recommended: keep both, because other browsers may differ._

5. **`AbortSignal.timeout()` isn't the answer to a slow network.** It looks like the obvious tool, but it broke slow answers, so step 4 teaches a race instead. _Recommended._

6. **Step 5 goes further than Workbox,** which passes a 500 to the page even when there's a copy. The text says so, and marks using the copy as _(general)_. _Recommended._

7. **"The page without its code" blames a list nobody updated.** The plan said only that the saved code was older. This is the cause that was tried out, and a common one in hand-written workers. _Recommended._

8. **"Someone else's orders" shows private data on a shared laptop.** It's a warning about a common mistake, with no attack details, and the fix follows. The example deletes a cache called `private`, while the scene clears the copy from `shop-pages`, to keep the scene simple. _Recommended._

9. **Boundaries:** Service Worker Cache has installing and updating; Cache-First Strategy has stand-ins and hashed names; HTTP Cache-Control has `no-cache`; Stale-While-Revalidate has refreshing in the background; Session and Cookie Authentication has signing out. _Recommended._

10. **Not covered** (one line at most, or not at all): racing the cache against the network, "cache then network" from the Offline Cookbook, Background Sync, IndexedDB, streaming pages from several parts, and telling the page through `postMessage`. _Recommended._
