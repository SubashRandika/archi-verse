import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Cache-First Strategy module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/cache-first-strategy.md (approved 2026-12-11).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Look here first -------------------------------------------------------------
  "check-cupboard": step(
    "Check the cupboard",
    "Kai’s page needs a file (“needs app.1a2b.js”). The service worker looks in the cache first (“cache first”), and finds it (“here it is: HIT”). Kai gets it at once (“there in 2 ms ✓”), and the Shop server hears nothing about it (“not asked”).",
    {
      body: [
        p(
          "You’d like sugar in your tea. Do you run to the shop? No! You look in the cupboard first, and there it is. You only put your shoes on if the cupboard hasn’t got any.",
        ),
      ],
      example: [p("Checking your pockets for your keys before you phone a locksmith.")],
    },
    {
      body: [
        leadInList(
          [
            "On a hit,",
            "“the network will not be used at all” (Workbox docs). On a miss, cache-first asks the network, and usually keeps a copy.",
          ],
          [
            "It’s fast.",
            "From a server that took 300 ms to answer, the first read took 325 ms and the next ones 1 or 2 ms. The server was asked once (tried out).",
          ],
          [
            "The price:",
            "it never asks whether the copy is still right. The rest of this module is about paying that safely.",
          ],
          [
            "It usually lives in a service worker",
            "(Service Worker Cache). Application Cache’s “look, then load” is the same idea on a server.",
          ],
        ),
      ],
      example: [code("text", "Cache-first, the short version", exampleCode.checkCupboard)],
    },
  ),

  "first-time": step(
    "The first time",
    "Kai opens a product whose picture has never been needed before (“needs kettle.png”). It isn’t in the cache (“not here: MISS”), so the service worker asks the Shop server (“asked, just once”). It keeps one copy and gives Kai the other (“one to keep, one to give”, “copy kept ✓”).",
    {
      body: [
        p(
          "Oh no, the cupboard has no jam! So you walk to the shop. And since you’re there, you get two jars: one to eat now, and one for the cupboard. Next time, no walk.",
        ),
      ],
      example: [p("Buying a spare light bulb while you’re buying one anyway.")],
    },
    {
      body: [
        leadInList(
          ["Keep it as you go (runtime caching):", "only the first visit waits for the network."],
          [
            "Or fill it in advance (precaching):",
            "addAll() fetches a list of files while the service worker installs. It’s all or nothing: with one 404 in three files, nothing was stored (tried out), and the install fails (web.dev).",
          ],
          [
            "Use clone().",
            "A body can be read only once, and put() reads it (MDN). Without clone(), the page got “Failed to fetch” (tried out).",
          ],
          [
            "Two misses at once ask twice.",
            "The server got two requests (tried out). Request Deduplication has the fix.",
          ],
        ),
      ],
      example: [code("text", "One to keep, one to give", exampleCode.firstTime)],
    },
  ),

  "same-name": step(
    "Same name, same thing",
    "The shop changes how it looks, but keeps the file’s name (“style.css, changed”). The cache still has the old one, and keeps giving it out (“old style.css, forever ✗”). Then the shop puts a hash in the name (“style.8c1d.css”). The cache has nothing by that name (“new name: not here”), so it’s fetched, and Kai sees the new look (“new look ✓”).",
    {
      body: [
        p(
          "The cupboard goes by the label. The shop changes its biscuits, but the packet still says “biscuits”. You look in the cupboard: “I’ve already got biscuits!” So you never taste the new ones. But if the new packet says “biscuits 2”, you look, you haven’t got any of those, and off you go to the shop.",
        ),
      ],
      example: [
        p(
          "A page on the fridge that says “Timetable” could be from any year. “Timetable, spring 2027” couldn’t.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The key is the URL",
            "(and the Vary header, if there is one) (MDN). Cache-first trusts it completely.",
          ],
          [
            "So put a hash of the content in the name.",
            "Workbox calls cache-first “useful for assets that have been revisioned” (Workbox docs). Build tools do it for you (HTTP Cache-Control, step 7).",
          ],
          [
            "It matters.",
            "After a deploy, style.css was still version 1, and a hashed name got version 2 (tried out).",
          ],
          [
            "Query strings count too.",
            "?utm=1 and ?utm=2 were two copies of one file (tried out). ignoreSearch: true treats them as one (MDN).",
          ],
        ),
      ],
      example: [code("text", "The name is the key", exampleCode.sameName)],
    },
  ),

  // ----- Chapter 2: Getting it right ------------------------------------------------------------
  "what-to-keep": step(
    "What to keep",
    "Three answers come back, and the service worker looks at each one before keeping it. A picture is fine (“200 OK: keep it ✓”). The second is an error, so Kai gets it but the cache doesn’t (“500: don’t keep it”). The third is Kai’s own account, which isn’t for keeping either (“/api/me: don’t keep it”). The cache holds only the picture (“only good ones in here ✓”).",
    {
      body: [
        p(
          "Look at things before you put them in the cupboard! Is the milk sour? Don’t keep it, or you’ll have sour milk every morning. Is it somebody’s private letter? Don’t put it in there either, because other people open that cupboard too.",
        ),
      ],
      example: [p("Checking the eggs for cracks before they go in the fridge.")],
    },
    {
      body: [
        leadInList(
          [
            "An error is still an answer.",
            "fetch() doesn’t fail on a 404 or a 500, and put() “lets you store any request/response pair” (MDN). So check response.ok first.",
          ],
          [
            "Cache Storage ignores HTTP’s rules",
            "(MDN), even no-store and private. A cache-first /api/me showed the next person the first one’s data (tried out). Never do that with personal data.",
          ],
          [
            "Answers from other sites can be opaque:",
            "status 0, so you can’t tell whether they worked. By default, Workbox’s CacheFirst keeps only a 200 (Workbox docs). And one of 100 bytes used up 9 MB of quota (tried out).",
          ],
          ["Some can’t be stored at all:", "a POST, a 206, or Vary: * (tried out)."],
        ),
      ],
      example: [code("text", "Check before you keep", exampleCode.whatToKeep)],
    },
  ),

  "new-version": step(
    "A new version arrives",
    "The shop deploys version 2 (“version 2 is out”). A new service worker fills a new cache (“filling up…”), while the old one still serves Kai (“still in use”). When no page needs the old one any more, the new worker takes over (“version 2 takes over”), the old cache is deleted (“deleted”), and the new one answers (“in use now ✓”).",
    {
      body: [
        p(
          "It’s time for new things in the kitchen. You don’t swap the jars one at a time while you’re cooking. You fill a whole new cupboard first, and keep using the old one. When the new one’s ready and dinner’s over, you switch, and throw the old cupboard out.",
        ),
      ],
      example: [
        p(
          "Moving house. You get the new kitchen ready before you give back the keys to the old one.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Put the version in the cache’s name.",
            "The new worker fills shop-v2 while it installs, when the old version is still serving pages, and deletes shop-v1 when it activates (web.dev; Service Worker Cache, step 7).",
          ],
          [
            "Say which cache you mean.",
            "caches.match() looks in all of them, the oldest first. With both there, it returned the old file (tried out). Use match() on the cache you opened.",
          ],
          [
            "Be careful what you delete.",
            "Caches are shared by the whole origin (web.dev), so delete only names you know are yours.",
          ],
          [
            "Workbox’s precaching does all this",
            "from a list of files with revisions (Workbox docs).",
          ],
        ),
      ],
      example: [code("text", "Delete the old versions", exampleCode.newVersion)],
    },
  ),

  "fills-up": step(
    "The cupboard fills up",
    "Kai looks at lots of products, and every picture is kept (“500 pictures, and rising”). Nothing is ever thrown out, until there’s no more room (“full ✗”). So the service worker sets a limit (“keep only 60”), and the pictures nobody has asked for lately go (“60 pictures ✓”).",
    {
      body: [
        p(
          "You keep every jar you’ve ever bought. One day, the cupboard door won’t shut! So you make a rule: sixty jars, and no more. When a new one comes in, the one nobody has touched for the longest time goes out.",
        ),
      ],
      example: [
        p(
          "Photos on your phone. You never delete any, until it says “Storage full” just when you want to take one.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Nothing leaves by itself.",
            "Items “don’t expire unless deleted” (MDN). A copy sent with max-age=1 was still served two seconds later (tried out).",
          ],
          [
            "Set a limit.",
            "Workbox’s ExpirationPlugin has maxEntries, which removes the least recently requested first, and maxAgeSeconds (Workbox docs).",
          ],
          [
            "Don’t let a full cache break the page.",
            "put() can fail with a QuotaExceededError (MDN). Catch it, and return the answer anyway (general).",
          ],
          [
            "The cache can also vanish.",
            "A browser short of space may delete everything a site has stored (MDN; Service Worker Cache, step 8). So a miss must always be survivable.",
          ],
        ),
      ],
      example: [code("text", "A limit, with Workbox", exampleCode.fillsUp)],
    },
  ),

  // ----- Chapter 3: In a real app ---------------------------------------------------------------
  "no-shop": step(
    "Not here, and no shop",
    "Kai is on a train, with no signal: the wire to the Shop server breaks (“can’t be reached ✗”). The app’s own files still come from the cache (“app.1a2b.js: HIT”). But the Mug’s picture was never kept (“mug.png: MISS”), and there’s no network to ask. So the service worker gives Kai a stand-in (“use the stand-in”, “a blank picture ✓”).",
    {
      body: [
        p(
          "There’s no jam in the cupboard, and the shop is shut! Do you go without breakfast? No, you have honey instead. It isn’t jam, but it’s much better than nothing. So always keep one pot of honey for emergencies.",
        ),
      ],
      example: [p("A hotel that lends you a toothbrush when you’ve forgotten yours.")],
    },
    {
      body: [
        leadInList(
          [
            "A hit doesn’t notice.",
            "With the server switched off, a kept file came back in 4 ms (tried out).",
          ],
          [
            "A miss fails.",
            "The page got “Failed to fetch” (tried out). Workbox’s CacheFirst throws too (Workbox docs).",
          ],
          [
            "So keep a stand-in:",
            "a small picture, or an offline.html page, saved during install. The Offline Cookbook calls it a generic fallback (web.dev).",
          ],
          [
            "Only where it makes sense.",
            "A blank picture is fine. A made-up price isn’t, so let data fail, and let the page say so (general).",
          ],
        ),
      ],
      example: [code("text", "A stand-in for pictures", exampleCode.noShop)],
    },
  ),

  "which-first": step(
    "Which files go first?",
    "Kai’s page asks for three things. Its code never changes under the same name, so it comes from the cache (“app.1a2b.js: from here”). The page itself does change, so the Shop server is asked (“the page: from here”). And there’s another way: the HTTP cache can do cache-first with no service worker at all (“font: kept for a year”).",
    {
      body: [
        p(
          "Sugar from the cupboard? Yes! Yesterday’s newspaper from the cupboard? No, you want today’s. So ask of each thing: “Will it ever change?” If not, look in the cupboard first. If it will, go to the shop first.",
        ),
      ],
      example: [
        p(
          "Look up a word in the dictionary on your shelf, but look up today’s bus times at the bus stop.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Cache-first",
            "suits files whose name changes with their content: hashed JavaScript and CSS, fonts and icons.",
          ],
          [
            "Other requests need other rules.",
            "Pages suit Network-First. Avatars suit Stale-While-Revalidate. Sign-in and payments shouldn’t be cached at all (general).",
          ],
          [
            "Leave the rest alone.",
            "If the worker doesn’t call respondWith(), the browser carries on as if it weren’t there (MDN).",
          ],
          [
            "You may not need a service worker.",
            "With max-age=31536000, immutable, the HTTP cache is cache-first too. The server was asked once, even after a reload (tried out).",
          ],
          [
            "What a service worker adds:",
            "files fetched before they’re needed, your own rules, and answers offline. The HTTP cache “is not reliable when the network is unstable or down” (web.dev).",
          ],
        ),
      ],
      example: [code("text", "A rule for each kind of request", exampleCode.whichFirst)],
    },
  ),

  // ----- Scenario: the error that stayed --------------------------------------------------------
  "one-bad-moment": step(
    "One bad moment",
    "For one second, the shop is broken. The logo comes back as an error (“500, for a second”), and the service worker keeps it without looking (“the error, kept ✗”). The shop is fixed straight away (“fixed ✓”), but Kai never finds out (“no logo, for weeks ✗”).",
    {
      body: [
        p(
          "The shop sold you one bad egg, by accident. You put it in the cupboard. The next day the shop has lovely fresh eggs, but you never go and get one. Why would you? You’ve got an egg!",
        ),
      ],
      example: [
        p(
          "Writing down a wrong phone number. You never ask for it again, because you’ve got it written down.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "One request is enough.",
            "The error was stored, and came back after the server was fixed (tried out).",
          ],
          [
            "Cache-first makes it worse:",
            "Workbox warns that the effects are “more severe” when the first response is reused indefinitely (Workbox docs).",
          ],
          [
            "It’s hard to find:",
            "only some people have it, and the server’s logs look fine (general).",
          ],
        ),
      ],
      example: [code("text", "A second long, and still there", exampleCode.oneBadMoment)],
    },
  ),

  "check-first": step(
    "Check before you keep",
    "This time, the service worker looks first. The error goes to Kai, but not into the cache (“500: not kept”). Next time, the Shop server is asked again (“asked again: 200 ✓”), and that answer is kept (“the real logo, kept ✓”). Kai’s logo is back (“logo’s back ✓”).",
    {
      body: [
        p(
          "Now you crack each egg into a cup first. A bad one goes in the bin, and tomorrow you go back to the shop for another.",
        ),
      ],
      example: [p("Checking your change before you leave the till.")],
    },
    {
      body: [
        leadInList(
          [
            "if (res.ok) is all it takes.",
            "With the check, the answers were 500, then 200, then 200 (tried out).",
          ],
          [
            "Workbox’s CacheFirst does it for you:",
            "it “will refuse to save a response unless it has a status code of 200” (Workbox docs).",
          ],
          [
            "To rescue people who already have the error,",
            "change the cache’s name, so that the old one is deleted (step 5).",
          ],
        ),
      ],
      example: [code("text", "One line, and a new name", exampleCode.checkFirst)],
    },
  ),

  // ----- Scenario: half old, half new -----------------------------------------------------------
  "two-files": step(
    "Two files that don’t match",
    "The shop has a new design, with the same file names as before (“new design, old names”). Kai already has the styles, so the cache gives out the old ones (“style.css: old”). But Kai has never opened the checkout, so its code is fetched, and it’s new (“checkout.js: new”). Together, they don’t work (“looks broken ✗”).",
    {
      body: [
        p(
          "You bought a new lid, but the pot in the cupboard is the old one. They’re different sizes, so the lid falls in!",
        ),
      ],
      example: [p("Putting on one shoe from your old pair and one from the new pair.")],
    },
    {
      body: [
        leadInList(
          [
            "Each file is kept on its own,",
            "so each can be a different age. After a deploy, the kept style.css was version 1 and a new file was version 2 (tried out).",
          ],
          [
            "It looks random:",
            "what breaks depends on what each person had opened before (general).",
          ],
        ),
      ],
      example: [code("text", "Different ages", exampleCode.twoFiles)],
    },
  ),

  "one-set": step(
    "One set, all together",
    "Now every file has a hash in its name, and each version is fetched as a whole set (“new set, complete”). The old set stays until then (“old set, still whole”). Kai gets one or the other, never a mix (“one set at a time”, “everything matches ✓”).",
    {
      body: [
        p(
          "Buy the pot and the lid together, in one box. Use the old set until the new box is complete, and never mix them.",
        ),
      ],
      example: [p("A jigsaw in one box, instead of pieces from two different puzzles.")],
    },
    {
      body: [
        leadInList(
          [
            "Hashed names can’t mix.",
            "A page asks for exactly the files it was built with (general).",
          ],
          [
            "All or nothing:",
            "addAll() stores the whole set or none of it (tried out), and if the install fails, the old version carries on (web.dev).",
          ],
          [
            "Keep old files on the server for a while,",
            "for pages that are still open (HTTP Cache-Control, “The old page, the new server”).",
          ],
        ),
      ],
      example: [code("text", "Both, or neither", exampleCode.oneSet)],
    },
  ),
};
