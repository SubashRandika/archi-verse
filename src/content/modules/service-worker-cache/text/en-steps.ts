import { code, leadInList as list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Service Worker Cache module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/service-worker-cache.md (approved 2026-12-06).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: A proxy in the page ---------------------------------------------------------
  "register-install": step(
    "Register and install",
    'The laptop’s page calls register("/sw.js"). The service worker is fetched from the Shop server and installed (“registered · scope /”); its install event fetches the four app-shell files and stores them in Cache Storage (“shop-v1 · 4 files”).',
    {
      body: [
        p(
          "The shop gives your browser a little helper who lives next to the page. On its first day, the helper fetches the shop’s most important pieces and puts them on its own shelf, so they’re always close by.",
        ),
      ],
      example: [
        p(
          "A new shop assistant who stocks the shelf behind the counter before the first customer arrives.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A service worker",
            "is a JavaScript file the browser runs in the background, off the main thread and without DOM access. It acts like a proxy for its pages.",
          ],
          [
            "Requirements:",
            "a secure context (HTTPS, or localhost for development), and a script on the same origin. Its scope is the folder it lives in: /sw.js can control the whole site, /js/sw.js only /js/… (unless the server allows more with Service-Worker-Allowed).",
          ],
          [
            "install",
            "is always the first event. event.waitUntil() keeps it installing until the cache is filled; if anything fails, this version is thrown away. Filling the cache here is called precaching.",
          ],
        ),
      ],
      example: [code("text", "Register, then pre-cache on install", exampleCode.install)],
    },
  ),

  "taking-control": step(
    "Taking control",
    "The worker activates, but the page that registered it keeps loading without it (“not controlled yet”). The shopper opens the shop again: this time the page is controlled (“controls this tab”), and every request from it, here GET /api/products/42, goes first to the service worker’s fetch handler.",
    {
      body: [
        p(
          "The helper starts work, but the page that was already open doesn’t know about it yet. From the next visit on, every question the page asks goes to the helper first, and the helper decides where the answer comes from.",
        ),
      ],
      example: [
        p(
          "The new assistant starts after lunch, so the morning customers were already served the old way.",
        ),
      ],
    },
    {
      body: [
        list(
          ["The first worker activates at once,", "without waiting for pages to close."],
          [
            "A page keeps the worker it started with:",
            "the page that registered the worker isn’t controlled until it’s reloaded. clients.claim() in activate takes control of open pages at once; it only matters on that first load.",
          ],
          [
            "The fetch event",
            "fires for every request from a controlled page in scope: pages, scripts, images, API calls. If the handler calls event.respondWith(), it decides the answer; if not, the browser goes to the network as usual.",
          ],
          [
            "Navigation preload",
            "can start a page’s network request while the worker is still starting up.",
          ],
        ),
      ],
      example: [code("text", "activate and fetch", exampleCode.control)],
    },
  ),

  // ----- Chapter 2: Strategies ------------------------------------------------------------------
  "cache-first": step(
    "Cache first",
    "The page asks for /app.js. The service worker’s Cache first station lights up; it finds the file in Cache Storage and answers with it (“from Cache Storage · no network”). The Shop server isn’t asked.",
    {
      body: [
        p(
          "For the shop’s own pieces, the helper always looks on its shelf first. They’re there, so you get them straight away, even before the shop could have answered.",
        ),
      ],
      example: [p("Grabbing the salt from your own cupboard instead of going to the shop.")],
    },
    {
      body: [
        list(
          [
            "Cache first:",
            "answer from the cache; go to the network only if it’s missing (and cache that answer). The network is never asked for what’s already there.",
          ],
          [
            "Good for files that don’t change under the same name:",
            "hashed bundles, fonts, icons, the precached app shell.",
          ],
          [
            "Risky for files that do change under the same name,",
            "such as index.html: nothing ever replaces them unless a new worker version does (scenario “Stuck on the old version”).",
          ],
          [
            "Workbox:",
            "new CacheFirst(); its precaching (precacheAndRoute) also serves cache-first, and updates files by their revision in a new worker version.",
          ],
        ),
      ],
      example: [code("text", "Cache first, by hand and with Workbox", exampleCode.cacheFirst)],
    },
  ),

  "network-first": step(
    "Network first",
    "The page asks for /api/products/42. The Network first station lights up: the request goes to the Shop server, the answer comes back, and the worker keeps a copy in Cache Storage on the way (“network first · copy kept”).",
    {
      body: [
        p(
          "For things that change, like prices, the helper asks the shop first. Every time it gets an answer, it also puts a copy on the shelf, just in case the shop can’t be reached next time.",
        ),
      ],
      example: [
        p(
          "Phoning the cinema for today’s times, and writing them on a note in case the phone line is down tomorrow.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Network first:",
            "try the network; on success, update the cache and answer; on failure, answer from the cache.",
          ],
          [
            "Good for data that should be current but is better old than missing:",
            "product details, timelines, the HTML of pages.",
          ],
          [
            "A slow network makes it slow:",
            "Workbox’s networkTimeoutSeconds falls back to the cache after a few seconds instead of waiting for the network to give up.",
          ],
          ["Workbox:", "new NetworkFirst() caches successful (200) answers."],
        ),
      ],
      example: [code("text", "Network first with Workbox", exampleCode.networkFirst)],
    },
  ),

  "stale-while-revalidate": step(
    "Stale-while-revalidate",
    "The page asks for /img/kettle-42.jpg. The Stale-while-revalidate station lights up: the worker answers at once from Cache Storage (“image at once”) and, at the same time, asks the Shop server; the new copy replaces the cached one (“refreshed in shop-img”).",
    {
      body: [
        p(
          "For pictures, the helper hands you the one on the shelf straight away and, while you look at it, fetches a fresh one for next time.",
        ),
      ],
      example: [p("The café pours you a cup from the pot while a fresh pot brews.")],
    },
    {
      body: [
        list(
          [
            "Stale-while-revalidate in a service worker:",
            "answer from the cache if there’s a copy, fetch from the network in parallel, and store the result for next time.",
          ],
          [
            "Unlike the HTTP directive,",
            "Workbox’s StaleWhileRevalidate “will always make a revalidation request, regardless of the age of the cached response”: there’s no window, and your code decides what happens.",
          ],
          [
            "Good for things where a slightly old copy is fine:",
            "images, avatars, non-critical data.",
          ],
          [
            "Telling the page:",
            "Workbox’s Broadcast Cache Update can tell the page when the refreshed copy is different.",
          ],
        ),
      ],
      example: [
        code("text", "Stale-while-revalidate with Workbox", exampleCode.staleWhileRevalidate),
      ],
    },
  ),

  offline: step(
    "Offline",
    "The network drops (the wire to the Shop server breaks). The page still loads: the app shell comes from Cache Storage (Cache first). The product request fails on the network, so Network first answers with the copy kept in step 4 (“offline · last saved data”). The shopper opens /orders, which was never cached; the worker answers with offline.html (“offline.html shown”).",
    {
      body: [
        p(
          "The shop’s phone line is down. The helper still has the shop’s pieces and the last prices on its shelf, so the page works. For something it never kept, it shows a friendly “you’re offline” page instead of an error.",
        ),
      ],
      example: [
        p("When the internet is down, your music app still plays the songs you downloaded."),
      ],
    },
    {
      body: [
        list(
          [
            "Offline is the payoff:",
            "everything precached or kept by a strategy keeps working with no network at all.",
          ],
          [
            "A fallback for the rest:",
            "when a page navigation fails and nothing is cached, answer with a precached offline.html. Without it, the shopper gets the browser’s own offline error page (scenario “Offline without a fallback”).",
          ],
          [
            "Writes need more:",
            "a form submitted offline is lost unless the app stores it and sends it later (Background Sync, Offline-First Architecture).",
          ],
        ),
      ],
      example: [code("text", "An offline fallback for pages", exampleCode.offline)],
    },
  ),

  // ----- Chapter 3: Updates and limits ----------------------------------------------------------
  "new-version": step(
    "A new version waits",
    "The shop deploys a new sw.js (“sw.js v2 deployed”). When the shopper opens the shop, the browser fetches sw.js, sees it’s byte-different, and installs the new version, which fills shop-v2 (“v2 installed · waiting”). The open tab is still controlled by version 1 (“this tab · still v1”). When every tab of the shop is closed (“all tabs closed”), version 2 activates and deletes shop-v1 (“v2 active · shop-v1 deleted”).",
    {
      body: [
        p(
          "A new helper arrives with a new shelf. But the old helper is still serving you, and the shop doesn’t swap helpers in the middle of your visit. Once you’ve left, the new helper takes over and throws the old shelf away.",
        ),
      ],
      example: [
        p(
          "A new menu is printed, but tables that already ordered keep the old menu until they leave.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Update checks",
            "happen on navigation to a page in scope (and on events like push, at most once a day). The worker counts as new if sw.js is byte-different. Most browsers (including Chrome 68 and later) ignore caching headers when checking sw.js itself.",
          ],
          [
            "The new worker waits",
            "until no page uses the old one. A refresh isn’t enough, because the old and new page overlap; all tabs must close.",
          ],
          [
            "skipWaiting()",
            "activates it at once, but then pages loaded by version 1 are served by version 2. Do it only if that can’t break anything, or ask the user first (“A new version is available: reload”).",
          ],
          ["activate", "is the place to delete old caches, so they don’t fill the user’s disk."],
        ),
      ],
      example: [code("text", "Delete old caches on activate", exampleCode.activate)],
    },
  ),

  "layers-limits": step(
    "Layers and limits",
    "The service worker’s network request for /api/products/42 goes through the HTTP cache, which still has a fresh copy and answers it without reaching the Shop server (“answered by the HTTP cache”). Cache Storage shows it’s best-effort storage (“best-effort · may be evicted”).",
    {
      body: [
        p(
          "The helper’s shelf isn’t the only cupboard: when the helper goes out to the shop, it passes the browser’s own cupboard first, which may answer instead. And if the computer runs out of space, the browser may empty the helper’s shelf.",
        ),
      ],
      example: [
        p(
          "Your fridge and the corner shop both have milk; the fridge gets checked first, and both can run out.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "The order:",
            "a controlled page’s request goes to the service worker first; its own fetch() goes through the HTTP cache, then the network. A long max-age can answer a “network first” request from the HTTP cache.",
          ],
          [
            "Cache Storage follows your code, not HTTP:",
            "the Cache API “doesn’t honor HTTP caching headers”, and its entries don’t expire unless you delete them. Workbox’s expiration plugin limits age and count.",
          ],
          [
            "Storage is best-effort",
            "by default: under storage pressure the browser deletes the least recently used site’s data, all of it at once. navigator.storage.persist() asks to keep it; navigator.storage.estimate() shows usage; a full quota throws QuotaExceededError. Limits differ: Chromium allows up to 60% of the disk per site, Firefox 10% (and a 10 GiB group limit), and Safari also deletes script-written data after 7 days without user interaction when tracking prevention is on.",
          ],
          [
            "Shift-reload bypasses the service worker,",
            "and DevTools (Application → Service workers) offers “Update on reload” and “Skip waiting” for development.",
          ],
        ),
      ],
      example: [code("text", "How much space, and keeping it", exampleCode.storage)],
    },
  ),

  // ----- Scenario: stuck on the old version -----------------------------------------------------
  "page-never-updates": step(
    "The page never updates",
    "A hand-written worker caches /index.html cache-first in shop-v1. The shop deploys a new index.html and app.8c1d.js (“deployed: new index.html”), but sw.js is unchanged (“sw.js unchanged · no update”). The browser checks sw.js, finds it byte-identical, and installs nothing. The page keeps getting the old index.html from Cache Storage (“old index.html · from shop-v1”).",
    {
      body: [
        p(
          "The helper keeps handing out the old instructions page from its shelf, and nobody ever tells it there’s a new one.",
        ),
      ],
      example: [
        p(
          "A shop assistant who keeps giving out last year’s price list because nobody brought the new one to the counter.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Only a byte-different sw.js installs a new worker,",
            "and only the new worker replaces precached files.",
          ],
          [
            "Fixes:",
            "generate the precache list with revisions at build time (Workbox), so any changed file changes sw.js; or serve HTML network first.",
          ],
          [
            "A worker that serves its own old HTML",
            "can trap users until the worker itself changes.",
          ],
        ),
      ],
      example: [code("text", "Why nothing updates, and the fix", exampleCode.stuck)],
    },
  ),

  // ----- Scenario: offline without a fallback ---------------------------------------------------
  "browser-offline-page": step(
    "The browser’s offline page",
    "The worker’s handler for pages is only event.respondWith(fetch(event.request)). The network drops; the shopper opens /orders. The fetch fails, nothing catches it, and the tab shows the browser’s own offline error (“no fallback · browser error”).",
    {
      body: [
        p(
          "The phone line is down, and the helper has nothing on the shelf for this page and no “sorry, you’re offline” note either, so you get the browser’s error screen.",
        ),
      ],
      example: [
        p("A shop with its shutters down and no sign on the door saying when it opens again."),
      ],
    },
    {
      body: [
        list(
          [
            "If the promise given to respondWith() rejects,",
            "the request fails as a network error.",
          ],
          [
            "The fix:",
            "precache an offline.html and return it from a .catch() for navigations (step 6), or use Workbox’s offline fallback recipe.",
          ],
        ),
      ],
      example: [code("text", "Without and with a fallback", exampleCode.noFallback)],
    },
  ),
};
