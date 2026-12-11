import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Network-First Strategy module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/network-first-strategy.md (approved 2026-12-11).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Ask the shop first ----------------------------------------------------------
  fresh: step(
    "Fresh from the shop",
    "Kai wants today’s deals (“needs today’s deals”). The service worker doesn’t look in the cache. It asks the Shop server (“network first”, “here are today’s deals”). It keeps a copy (“copy kept, just in case”) and gives Kai the answer (“today’s deals ✓”).",
    {
      body: [
        p(
          "You want bread. There’s a loaf in the cupboard, but it’s yesterday’s. So your helper goes to the shop and gets you a fresh one! A second loaf goes in the cupboard, just in case the shop’s shut tomorrow.",
        ),
      ],
      example: [
        p(
          "Asking the driver where the bus goes, even though you’ve got an old timetable in your pocket.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Ask, keep, answer.",
            "Try the network. If it works, keep a copy and pass the answer on. If it fails, use the copy (Workbox docs).",
          ],
          [
            "The copy is the newest one Kai has seen.",
            "Each good answer replaces the last one, so after a change, the new version was the one kept (tried out).",
          ],
          [
            "It’s cache-first turned round.",
            "Cache-first is fast, but may be old. Network-first is up to date, but only as fast as the network.",
          ],
          [
            "This short version isn’t finished.",
            "It doesn’t handle a missing copy (step 2), a slow network (step 4) or an error (step 5).",
          ],
        ),
      ],
      example: [code("text", "Network-first, the short version", exampleCode.fresh)],
    },
  ),

  "shop-shut": step(
    "The shop is shut",
    "Kai’s train goes into a tunnel, and the wire to the Shop server breaks (“can’t be reached ✗”). The service worker asks anyway, and fails. So it uses the copy (“/deals: HIT”), and Kai gets that (“the last deals, saved ✓”). Then Kai opens a page for the first time (“/returns: MISS”). There’s no copy, so the service worker gets the offline page from the other cache (“offline.html: HIT”, “a polite sorry ✓”).",
    {
      body: [
        p(
          "Oh no, the shop’s shut! Never mind, there’s yesterday’s loaf in the cupboard. It isn’t as nice, but it’s much better than being hungry. And if there’s no loaf? Then your helper says, “Sorry, no bread today”, which is better than saying nothing at all.",
        ),
      ],
      example: [
        p("Your phone has no signal, so the map app shows you the map it saved this morning."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The copy steps in.",
            "With the server switched off, the kept answer came back in 3 ms (tried out).",
          ],
          [
            "Only what was opened before is there.",
            "Anything else failed with “Failed to fetch” (tried out). Workbox’s NetworkFirst throws an error too (Workbox docs).",
          ],
          [
            "So keep an offline page,",
            "saved while the worker installs, for pages that have no copy. Cache-First Strategy has more about stand-ins.",
          ],
          [
            "Don’t ask navigator.onLine first.",
            "MDN calls it “inherently unreliable”, and it said true with the server switched off (tried out). Just try the network, and see.",
          ],
        ),
      ],
      example: [code("text", "The copy, or a polite sorry", exampleCode.shopShut)],
    },
  ),

  price: step(
    "The price of asking",
    "The signal’s back. Kai opens the deals three times, and every time, the request goes all the way to the Shop server (“asked every time”). There’s a copy close by, but it isn’t used (“a copy, not used”), so Kai always waits (“300 ms, every time”). A file that goes cache-first doesn’t wait (“app.1a2b.js: 1 ms”).",
    {
      body: [
        p(
          "Fresh bread is lovely, but you have to walk to the shop every single time. Even if you were there five minutes ago! Even if the bread hasn’t changed! That’s the price of always being fresh.",
        ),
      ],
      example: [
        p(
          "Getting up to look out of the window, to see if it’s still raining. You’re always right, but you have to get up.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Every request waits.",
            "From a server that took 300 ms, three reads took 321, 311 and 308 ms. Cache-first took 306, then 1 and 1 (tried out).",
          ],
          [
            "The server isn’t spared either.",
            "It was asked three times, and once with cache-first (tried out). While the network’s working, the copy saves nothing.",
          ],
          [
            "A sleeping worker has to wake up first.",
            "That’s usually about 50 ms, and “more like 250ms” on a phone (web.dev). Navigation preload sends a page’s request while the worker’s still starting (web.dev).",
          ],
          [
            "Some browsers do that anyway.",
            "In Chromium 159, with the worker asleep and no preload, a page’s request reached the server within 10 ms (tried out).",
          ],
        ),
      ],
      example: [code("text", "Ask while the worker wakes up", exampleCode.price)],
    },
  ),

  // ----- Chapter 2: Getting it right ------------------------------------------------------------
  slow: step(
    "Slow is worse than shut",
    "Kai’s phone shows full signal, but hardly anything gets through. The request creeps along (“no answer yet…”), and Kai waits (“waiting, and waiting…”), with a good copy right there. So the service worker sets a time limit (“3 seconds, then give up”) and uses the copy (“the last deals, saved ✓”). The answer does arrive in the end, and it’s kept for next time (“late, but kept ✓”).",
    {
      body: [
        p(
          "If the shop’s shut, your helper comes straight home. But what if there’s a huge queue? Your helper stands in it, all day, and you get hungrier and hungrier. And there’s a loaf in the cupboard! So you make a rule: “If you’re not back in three minutes, I’ll eat yesterday’s.”",
        ),
      ],
      example: [
        p(
          "Waiting on the phone to ask when a shop closes. After five minutes, you hang up and look at the leaflet on the fridge.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A stuck request isn’t a failed one,",
            "so catch never runs. With a server that never answered, and a copy in the cache, the page was still waiting after 45 seconds (tried out). This is often called lie-fi.",
          ],
          [
            "So race the network against a clock.",
            "With a limit of 500 ms, the copy came after 507 ms (tried out). Workbox calls the limit networkTimeoutSeconds. With no copy, keep waiting.",
          ],
          [
            "Let the late answer finish.",
            "Kept alive with waitUntil(), it still updated the copy (tried out).",
          ],
          [
            "Don’t cut it off instead.",
            "AbortSignal.timeout() also stops an answer that’s arriving slowly: it began well, then broke off with an error (tried out).",
          ],
        ),
      ],
      example: [code("text", "The network against a clock", exampleCode.slow)],
    },
  ),

  "bad-answer": step(
    "A bad answer",
    "The Shop server is in trouble (“500: something broke”). But it did answer, so the service worker carries on as usual: it keeps the error over the good copy (“good copy lost ✗”), and gives it to Kai (“an error page ✗”). Now the same again, done properly. The service worker looks at the answer first (“500: use the copy”). The copy’s safe (“good copy, untouched ✓”), and Kai gets that (“the last deals, saved ✓”).",
    {
      body: [
        p(
          "The shop’s open today, but the baker burnt the bread! Don’t put a burnt loaf in the cupboard, where yesterday’s good one was. Leave it at the shop, go home, and eat the good one.",
        ),
      ],
      example: [
        p(
          "Somebody tells you a wrong phone number. You don’t cross out the right one in your address book.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "An error is still an answer.",
            "fetch() “does not reject if the server responds with HTTP status codes that indicate errors” (MDN), so a 500 never reaches catch.",
          ],
          [
            "Never keep one.",
            "Without a check, the 500 replaced the good copy, and was all Kai had offline (tried out). Workbox’s NetworkFirst keeps a 200, or an opaque answer (Workbox docs).",
          ],
          [
            "Then decide what to show.",
            "Checking alone still gave the page the 500 (tried out), and so does Workbox (its source). When the server’s in trouble, the copy is usually better (general).",
          ],
          [
            "But not for every error.",
            "A 404 says it’s gone, and a 401 says sign in again. An old copy would hide that (general).",
          ],
        ),
      ],
      example: [code("text", "Look before you keep, or show", exampleCode.badAnswer)],
    },
  ),

  "nearly-fresh": step(
    "Fresh, or nearly?",
    "The shop has new deals (“new deals, just out”). The service worker asks the network, but the HTTP cache answers instead, with a copy it was told to keep for ten minutes (“mine’s still good”). Kai gets the old deals, and nothing looks wrong (“old deals, no warning”). Next time, the service worker asks for the answer to be checked (“check it first, please”). The HTTP cache asks the Shop server (“checking…”), and Kai gets the new ones (“new deals ✓”).",
    {
      body: [
        p(
          "You send your helper for fresh bread. But there’s a little shelf by the front door, with a loaf from this morning. “That’ll do!” says your helper, and never goes out at all. You think it’s fresh from the shop, but it isn’t. So next time you say, “Ask the shop!”",
        ),
      ],
      example: [p("Asking for today’s newspaper, and being handed one from the pile by the door.")],
    },
    {
      body: [
        leadInList(
          [
            "A service worker’s fetch() goes through the HTTP cache",
            "(web.dev). If that has a fresh copy, the server isn’t asked (MDN).",
          ],
          [
            "Nothing looks wrong.",
            "With max-age=600, network-first gave the page version 1 while the server had version 2. The server was asked once in all (tried out).",
          ],
          [
            "Best: fix it at the server.",
            "Send Cache-Control: no-cache with pages and changing data, so that every browser checks first (HTTP Cache-Control).",
          ],
          [
            "Or fix it in the worker.",
            'fetch(req, { cache: "no-cache" }) gave version 2, for data and for whole pages (tried out).',
          ],
        ),
      ],
      example: [code("text", "Check first, in either place", exampleCode.nearlyFresh)],
    },
  ),

  // ----- Chapter 3: In a real app ---------------------------------------------------------------
  "how-old": step(
    "Say how old it is",
    "There’s no signal again (“can’t be reached ✗”). Kai gets the saved copy (“saved at 9:00”), and the page says so (“a copy, from 9:00”). Then the signal comes back (“back again ✓”). The page asks again by itself, and Kai’s up to date (“updated just now ✓”).",
    {
      body: [
        p(
          "When you give somebody yesterday’s bread, tell them! “This is yesterday’s, the shop was shut.” Then they know why it’s a bit hard, and they won’t think that’s how fresh bread tastes. And when the shop opens again, go and get a new one.",
        ),
      ],
      example: [p("Writing the date on the back of a photo.")],
    },
    {
      body: [
        leadInList(
          [
            "The page isn’t told.",
            "A copy is a 200 like any other (tried out), so Kai could trust a price that’s gone.",
          ],
          [
            "The date’s inside.",
            "A copy keeps its headers, so the page can read the Date the server sent (tried out).",
          ],
          [
            "Refresh when the network’s back.",
            "The online event says when (MDN). It isn’t always right, so have a “Try again” button too (general).",
          ],
          [
            "Looking is fine, buying isn’t.",
            "Never place an order from a saved copy without checking with the server (general).",
          ],
        ),
      ],
      example: [code("text", "Read the date, and say so", exampleCode.howOld)],
    },
  ),

  "which-requests": step(
    "Which requests?",
    "Kai’s page asks for three things. The deals change every day, so the Shop server’s asked first (“deals: ask here first”). The app’s code never changes under the same name, so it comes from the cache (“app.1a2b.js: from here”). And a payment goes straight to the Shop server, and nothing is kept (“payment: never kept”).",
    {
      body: [
        p(
          "Bread should be today’s, so go to the shop first. Sugar never goes off, so look in the cupboard first. And paying? That only works at the till. You can’t pay a cupboard!",
        ),
      ],
      example: [
        p("Check the weather every morning, but don’t check every morning when your birthday is."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Network-first suits things that change,",
            "and are still useful when a bit old: pages, and data such as articles and timelines (Offline Cookbook, web.dev).",
          ],
          [
            "Not files named by their content.",
            "They can’t be out of date, so waiting gains nothing. They go cache-first (Cache-First Strategy).",
          ],
          [
            "Not things that are only true now:",
            "sign-in, payments, or the last one in stock. Those go to the network only (general).",
          ],
          [
            "Is a little old always all right?",
            "Then Stale-While-Revalidate gives the copy at once, and refreshes it behind the scenes.",
          ],
        ),
      ],
      example: [code("text", "A rule for each kind of request", exampleCode.whichRequests)],
    },
  ),

  // ----- Scenario: the page without its code ----------------------------------------------------
  "new-page": step(
    "A new page, an old list",
    "The shop puts out a new version (“version 2 is out”). Kai opens it, and the page is kept (“page 2, kept”). The page needs new code, but only the old code was kept (“only has app.1a2b.js”). It’s fetched, so all’s well, but it isn’t kept (“app.7e4d.js: not kept”). Then the signal goes (“can’t be reached ✗”). Kai gets the new page, and no code to run it (“a page, but no code ✗”).",
    {
      body: [
        p(
          "You kept the new toy in the cupboard, but its new batteries are still at the shop. All you’ve got is the old batteries, and they don’t fit!",
        ),
      ],
      example: [p("Getting a new lock, and keeping only the old key.")],
    },
    {
      body: [
        leadInList(
          [
            "Two cupboards, two rules.",
            "Pages are kept as Kai opens them. Files are kept from a list, written when the worker was made.",
          ],
          [
            "It works online, and breaks offline.",
            "Version 2 of a page opened fine. With the server off, it came without its script (tried out).",
          ],
          ["If the app is drawn by JavaScript,", "that’s an empty page (general)."],
        ),
      ],
      example: [code("text", "A list nobody updated", exampleCode.newPage)],
    },
  ),

  "keep-together": step(
    "Keep them together",
    "This time, the service worker keeps the code as it goes past (“app.7e4d.js: keep it”, “app.7e4d.js: kept ✓”). Then the signal goes (“can’t be reached ✗”). The page and its code are both there (“page and code ✓”).",
    {
      body: [
        p(
          "When you get the new toy, put its batteries in the cupboard too. Then it doesn’t matter if the shop’s shut!",
        ),
      ],
      example: [p("Keeping the charger in the same bag as the camera.")],
    },
    {
      body: [
        leadInList(
          [
            "Keep files as they’re used.",
            "Cache-first for the app’s files also saves the ones Kai has just needed.",
          ],
          [
            "Or let a tool write the list.",
            "Workbox’s precaching builds it when the app is built, so a new version brings its own files (Workbox docs).",
          ],
          ["Don’t delete the old files too soon:", "a kept page may still need them (general)."],
          ["Then test it:", "deploy, open it once, go offline, and reload."],
        ),
      ],
      example: [code("text", "Keep each file as it’s used", exampleCode.keepTogether)],
    },
  ),

  // ----- Scenario: someone else's orders --------------------------------------------------------
  "mia-sits-down": step(
    "Kai signs out, Mia sits down",
    "Kai looks at their orders, and a copy is kept (“Kai’s orders, kept”). Kai signs out (“Kai signs out”), and lends Mia the laptop. There’s no signal (“can’t be reached ✗”). Mia opens the orders page, and the copy steps in (“Mia sees Kai’s orders ✗”).",
    {
      body: [
        p(
          "Kai put a private letter in the cupboard, and went home. Then Mia came to stay, looked in the cupboard for some bread, and found Kai’s letter!",
        ),
      ],
      example: [p("Leaving your letters in a hotel room drawer.")],
    },
    {
      body: [
        leadInList(
          [
            "The address is the same.",
            "It’s /orders for both of them, and a copy is found by its address, not by who’s asking.",
          ],
          [
            "private, no-store didn’t stop it",
            "(tried out), because Cache Storage ignores HTTP’s rules (MDN).",
          ],
          ["Signing out doesn’t clear it:", "the cookie goes, but the copy stays (general)."],
          ["It’s easy to miss in testing:", "it only shows when the copy steps in (general)."],
        ),
      ],
      example: [code("text", "Eleven minutes", exampleCode.miaSitsDown)],
    },
  ),

  "clear-up": step(
    "Clear up at the door",
    "This time, signing out empties the cupboard first (“Kai signs out”, “clear private copies”, “Kai’s orders: gone ✓”). The signal goes (“can’t be reached ✗”), and Mia opens the orders page. There’s nothing to find, so Mia gets the offline page (“offline.html: HIT”, “a polite sorry ✓”).",
    {
      body: [
        p(
          "Before you go home, take your letters out of the cupboard. Better still, never put them in there!",
        ),
      ],
      example: [p("Checking the drawers before you leave a hotel.")],
    },
    {
      body: [
        leadInList(
          ["Best: don’t keep private answers.", "Leave /orders to the network only."],
          [
            "Or give them a cache of their own,",
            "and delete it at sign-out. Do it in the page first, because it works even when the server can’t be reached.",
          ],
          [
            "The server can help:",
            'Clear-Site-Data: "storage" emptied every cache, but "cache" left the copy where it was (tried out).',
          ],
          ["Signing out has more to clear:", "see Session and Cookie Authentication."],
        ),
      ],
      example: [code("text", "Delete first, then sign out", exampleCode.clearUp)],
    },
  ),
};
