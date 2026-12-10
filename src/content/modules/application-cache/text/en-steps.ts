import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Application Cache module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/application-cache.md (approved 2026-12-09).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Inside your app -----------------------------------------------------------------
  "same-work-twice": step(
    "The same work, twice",
    "Kai opens the Kettle’s page. The load balancer takes turns (“to app 1, then app 2”). App server 1 reads product 42 from the database (“reads product 42”, “query: 50 ms”). Mia opens the same page, and App server 2 runs the very same query (“same query again”). Both caches are unused (“not used yet”).",
    {
      body: [
        p(
          "In the restaurant kitchen, each cook has their own station. Every time someone orders the Kettle soup, the cook walks all the way to the big storeroom for the same jar of sauce, and walks back. Two orders, two long walks, for the very same jar.",
        ),
      ],
      example: [
        p(
          "Going to the shop for milk every time you want a cup of tea, instead of keeping some in your fridge.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "An application cache",
            "keeps results your code has already worked out (database rows, answers from other services, computed values) in the app’s own memory, so the next request can reuse them (general).",
          ],
          [
            "Not an HTTP cache",
            "browser, CDN and proxy caches store whole responses, and HTTP headers decide (HTTP Cache-Control, Reverse Proxy Caching). Here your code picks what to store, under which key, and for how long (general).",
          ],
          [
            "Where it sits",
            "after the browser cache, the CDN and the proxy have all missed, the request reaches your code. The application cache saves the trip from there to the database (general).",
          ],
          [
            "Not the old HTML5 “AppCache”",
            "a browser feature for offline pages. Chrome removed it by default in Chrome 85, and service workers replace it (web.dev; Service Worker Cache).",
          ],
        ),
      ],
      example: [code("text", "No cache yet", exampleCode.sameWorkTwice)],
    },
  ),

  "look-then-load": step(
    "Look, then load",
    "For now, both shoppers land on App server 1 (“both to app 1 for now”). Kai asks for the Kettle; App server 1 looks in its cache first (“MISS: product:42”), loads it from the database (“1 query”) and keeps a copy (“stored product:42”). Mia asks for the same thing, and the answer comes from memory (“HIT · 0 ms”). The database isn’t asked (“not asked ✓”).",
    {
      body: [
        p(
          "Now every cook has a small fridge at their station. Before walking to the storeroom, the cook looks in the fridge. Empty? Walk to the storeroom, bring the jar back, and keep it in the fridge. The next order for the same soup, and the jar is right there.",
        ),
      ],
      example: [
        p("Keeping milk in your fridge at home, so you only go to the shop when it runs out."),
      ],
    },
    {
      body: [
        list(
          [
            "Cache-aside",
            "also called lazy loading. Look in the cache; on a miss, read from the database, put it in the cache, and return it (Azure, AWS).",
          ],
          [
            "Tried out",
            "a Map in front of the simulated 50 ms database gave a MISS in 59 ms, then a HIT in 0 ms, with one database call (tried out).",
          ],
          [
            "The key",
            "names one thing, like product:42. Everything that changes the answer belongs in it. Azure’s example uses MyEntity:{id} (Azure; general).",
          ],
          ["Only what’s asked for gets cached", "that keeps the cache small (AWS)."],
        ),
      ],
      example: [code("text", "Cache-aside with a Map", exampleCode.lookThenLoad)],
    },
  ),

  memoization: step(
    "Memoization",
    "The page shows the price with tax, worked out by a function (“priceWithTax(100, 0.08)”). Calls with the same numbers reuse the answer (“3 calls, 2 runs”). A call with a new object that looks the same misses (“new {id:42}: MISS”).",
    {
      body: [
        p(
          "Some work isn’t fetching, it’s thinking. The cook works out how much salt goes in seven bowls, and writes the answer on a sticky note on the fridge door. Next time someone asks “salt for seven bowls?”, the cook just reads the note. It only helps for the very same question.",
        ),
      ],
      example: [p("A times-table chart on the classroom wall.")],
    },
    {
      body: [
        list(
          [
            "Memoization",
            "caches a function’s result by its arguments (React docs). It’s only safe for pure functions, which give the same result for the same arguments and change nothing else (React docs; general).",
          ],
          [
            "Tried out",
            "three calls, two of them with the same arguments, ran the function twice (tried out).",
          ],
          [
            "An impure function goes wrong",
            "a memoized tax function that read a global rate kept returning 10800 after the rate changed, instead of 11000 (tried out).",
          ],
          [
            "Objects as arguments compare by identity",
            "a Map key { id: 42 } didn’t match a new { id: 42 } (tried out; lru-cache README), and JSON.stringify keys changed with the field order (tried out). Use primitives, like the id.",
          ],
          [
            "In the UI",
            "useMemo does the same inside one component, and keeps only the last result (React docs).",
          ],
        ),
      ],
      example: [code("text", "A memoized function", exampleCode.memoization)],
    },
  ),

  // ----- Chapter 2: Keeping it right ----------------------------------------------------------------
  "lifetimes-limits": step(
    "Lifetimes and limits",
    "App server 1’s cache now has a lifetime and a size limit (“max 1,000 · TTL 5 min”). Lots of different searches arrive (“200,000 searches”); when the cache is full, the entry used least recently goes (“full? least used goes”). App server 2 still uses a plain Map with no limit, and it keeps growing (“no limit: +45 MB”).",
    {
      body: [
        p(
          "The little fridge is small. Every jar gets a “use by” sticker, and when the fridge is full, the jar nobody has touched for the longest time goes back to the storeroom. A cook who never throws anything away ends up with a fridge that won’t close.",
        ),
      ],
      example: [
        p(
          "A fridge with “use by” dates, where you clear out whatever you haven’t touched in ages.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A lifetime (TTL)",
            "makes each entry expire after a set time. AWS suggests one on every key, which also catches bugs where a key was never deleted (AWS). With ttl: 1000, the entry was gone after 1.1 s (tried out).",
          ],
          [
            "A size limit, LRU",
            "when the cache is full, the least recently used entry goes (Azure). With max: 3, setting a, b and c, reading a, then setting d removed b (tried out).",
          ],
          [
            "A plain Map has no limit",
            "200,000 different search keys grew the heap by 45 MB, while an LRU with max: 1000 stayed at 1,000 entries (tried out). lru-cache won’t even start without a limit, and says “At least one of max, maxSize, or ttl is required” (tried out).",
          ],
          [
            "Pick lifetimes by how old the data may be",
            "a few seconds for fast-changing data, longer for data that rarely changes (AWS). More in Cache Expiration.",
          ],
        ),
      ],
      example: [code("text", "A limit and a lifetime", exampleCode.lifetimesLimits)],
    },
  ),

  "changing-data": step(
    "Changing the data",
    "The sale starts, and someone sets the Kettle’s price to 80 through App server 1 (“price 100 → 80”). App server 1 writes it to the database first (“price = 80”), then deletes its own copy (“deleted product:42”). Kai’s next look loads the new price (“80 ✓”). Mia’s request goes to App server 2, and its cache still has the old copy (“still 100”, “sees 100”).",
    {
      body: [
        p(
          "The recipe changes in the storeroom. The cook who changed it throws the old jar out of their own fridge. But the other cook’s fridge still has the old jar, and nobody told them.",
        ),
      ],
      example: [
        p("You get a new phone number and tell one friend. Everyone else still calls the old one."),
      ],
    },
    {
      body: [
        list(
          [
            "Write, then delete",
            "update the database first, then delete the cached copy, and the next read loads the new value (Azure). In one process, the price read 100, still 100 with the cache untouched, then 80 after cache.delete (tried out).",
          ],
          [
            "The order matters",
            "delete first, and a read in between can put the old value back in the cache (Azure).",
          ],
          [
            "When unsure, delete",
            "rather than update, and the next read refills it (AWS). Write-through, which updates the cache on every write, is the other way (AWS).",
          ],
          [
            "The other server doesn’t know",
            "its copy stays old until its lifetime ends (the next step). More in Cache Invalidation.",
          ],
        ),
      ],
      example: [code("text", "Write, then delete", exampleCode.changingData)],
    },
  ),

  "copy-per-server": step(
    "One copy per server",
    "The two caches disagree (“80, fresh”, “100 until TTL ends”). App server 1 now tells every server about the change (“delete sent to both”), App server 2 drops its copy too (“deleted too ✓”), and Mia sees the new price (“80 ✓”).",
    {
      body: [
        p(
          "Two cooks, two fridges. Each fridge fills up on its own, so the storeroom gets twice the walks, and the two fridges can disagree. The fix is a bell that every cook hears when a recipe changes, so every cook throws the old jar away. Or the cooks could share one big fridge, which is the next lesson.",
        ),
      ],
      example: [p("A family group chat, so everyone hears about the new phone number at once.")],
    },
    {
      body: [
        list(
          [
            "A local cache is private",
            "each app instance keeps its own copy, and the copies can quickly disagree (Azure). With two processes and a 3 s lifetime, app 1 deleted its copy and showed 80, while app 2 showed 100 until its lifetime ended (tried out).",
          ],
          [
            "Each server fills its own",
            "with N servers, every key can miss N times and sit in memory N times, and a deploy or restart starts every cache empty (general).",
          ],
          [
            "The fixes",
            "short lifetimes for local copies (Azure), sending the delete to every server, for example over pub/sub (general), or a shared cache (Azure; In-Memory Caching, Distributed Caching). With the delete sent to both processes, both showed the new price (tried out).",
          ],
          [
            "Two levels are common",
            "a small local cache in front of a shared one. It’s the fastest, and it still has this problem (general).",
          ],
        ),
      ],
      example: [code("text", "Tell every server", exampleCode.copyPerServer)],
    },
  ),

  // ----- Chapter 3: Using it well -------------------------------------------------------------------
  "what-not-to-cache": step(
    "What not to cache",
    "Kai’s cart is cached under a key without his name (“key: cart (no user!)”), and Mia gets it (“Kai’s cart ✗”). With the user in the key, each gets their own (“key: cart:kai ✓”, “her own cart ✓”). At checkout, the app reads the real price (“checkout reads here”).",
    {
      body: [
        p(
          "Some things don’t go in the shared jar. Kai’s special order goes in a box with his name on it. And when it’s time to pay, the cook checks the real price list in the storeroom, not the note on the fridge.",
        ),
      ],
      example: [p("Lunchboxes with names on them.")],
    },
    {
      body: [
        list(
          [
            "Personal data needs the user in the key",
            "a cart cached as cart showed Kai’s cart to Mia, and cart:kai fixed it (tried out). Sensitive data may not belong in a cache at all (Azure).",
          ],
          [
            "Some reads need the real value",
            "at checkout, use the authoritative price; on other pages a few minutes old is fine (AWS).",
          ],
          [
            "Check with has, not “is it truthy”",
            "a missing product (null) checked with if (hit) went to the database on every read, 3 reads and 3 calls; with has() it was once (tried out). Azure’s example decides not to cache null at all. Either way, decide on purpose (Azure).",
          ],
          [
            "Sometimes it isn’t worth it",
            "when most requests would miss anyway, or the data changes all the time (Azure, AWS).",
          ],
        ),
      ],
      example: [code("text", "One cart per user", exampleCode.whatNotToCache)],
    },
  ),

  "one-request": step(
    "Caching for one request",
    "One page render needs product 42 in three places (“3 parts ask for 42”). React’s cache() runs the lookup once for the request (“1 lookup per request”, “1 query”). The next request starts fresh (“new request: fresh”).",
    {
      body: [
        p(
          "While cooking one order, the cook needs the same sauce for the soup, the bread and the dip. They fetch it once and use it for all three. When the order is done, the bowl is washed, and the next order starts clean.",
        ),
      ],
      example: [p("Buying everything for one recipe in a single trip to the shop.")],
    },
    {
      body: [
        list(
          [
            "A request-scoped cache",
            "lives for one request only, so it can’t go stale between requests and can’t mix up users (DataLoader README; React docs).",
          ],
          [
            "React’s cache()",
            "made for Server Components. React clears it for each server request (React docs). Three components asking for product 42 in one render ran the lookup once, and once again on the next request (tried out). Called outside a render, it doesn’t cache, so 2 calls made 2 runs (tried out).",
          ],
          [
            "Its arguments compare with Object.is",
            "so pass primitives like an id, not a new object each time (React docs).",
          ],
          [
            "DataLoader",
            "memoizes .load() for one request, and “does not replace Redis, Memcache, or any other shared application-level cache”. Make a new one for each request, so users never share it (DataLoader README). See Request Deduplication.",
          ],
        ),
      ],
      example: [code("text", "React’s cache()", exampleCode.oneRequest)],
    },
  ),

  // ----- Scenario: the shared object ----------------------------------------------------------------
  "one-change": step(
    "One change, everyone sees it",
    "Kai is a VIP. App server 1 takes the cached Kettle and lowers the price for him, right on the object it got back (“VIP: price × 0.8”). That changes the copy in the cache (“cached copy now 80”). Mia isn’t a VIP, but she gets 80 too (“80, not 100 ✗”).",
    {
      body: [
        p(
          "To make Kai’s special soup, the cook pours extra water straight into the jar from the fridge. Now every bowl from that jar is watery, not just Kai’s.",
        ),
      ],
      example: [p("Writing your notes in the library’s book instead of your own notebook.")],
    },
    {
      body: [
        list(
          [
            "The cache hands out the same object",
            "a Map returns a reference, not a copy. One request set price = price * 0.8 on what it got, and the next reader saw 80 (tried out).",
          ],
          [
            "It’s hard to find",
            "because what each user sees depends on who asked first (general).",
          ],
        ),
      ],
      example: [code("text", "A change to the cached object", exampleCode.oneChange)],
    },
  ),

  "copies-or-freeze": step(
    "Hand out copies, or freeze",
    "The cache now gives each request its own copy (“copy on every read”). Kai gets his VIP price (“VIP: 80”), and Mia gets the real one (“100 ✓”).",
    {
      body: [
        p(
          "Now the cook pours some into a bowl first, and changes only the bowl. The jar stays just as it was.",
        ),
      ],
      example: [p("Photocopying a page of the library book and writing on the copy.")],
    },
    {
      body: [
        list(
          [
            "Copy on read",
            "structuredClone makes a deep copy (MDN). Kai got 80 and Mia 100 (tried out).",
          ],
          [
            "Or freeze it",
            "with Object.freeze, changing a property throws a TypeError in strict mode (MDN; tried out). It’s only one level deep, and tags.push() still worked (tried out).",
          ],
          [
            "Or never change what you get",
            "and make a new object instead, like { ...p, price: 80 } (general). Copies cost time and memory for big objects (general).",
          ],
        ),
      ],
      example: [code("text", "A copy, or a new object", exampleCode.copiesOrFreeze)],
    },
  ),

  // ----- Scenario: many misses at once --------------------------------------------------------------
  "fifty-loads": step(
    "Fifty loads of the same thing",
    "In the middle of the sale, the Kettle’s entry expires, and fifty requests arrive at the same moment. Each one misses (“MISS ×50”), and each one runs the same query (“50 same queries”). The pages come back late (“slow: waited on DB”).",
    {
      body: [
        p(
          "The jar runs out just as fifty orders come in, and the cook sends fifty helpers to the storeroom for the very same jar!",
        ),
      ],
      example: [p("Fifty people each phoning for a taxi to the same street at the same moment.")],
    },
    {
      body: [
        list(
          [
            "A thundering herd",
            "or dog piling. Many requests miss the same key at once, and each runs the same query (AWS). Lifetimes can cause it when a popular key expires (AWS).",
          ],
          [
            "Tried out",
            "with plain cache-aside, 50 requests at once on an empty key made 50 database calls (tried out). Reverse Proxy Caching showed the same thing at the proxy.",
          ],
        ),
      ],
      example: [code("text", "An expiry under load", exampleCode.fiftyLoads)],
    },
  ),

  "wait-same-load": step(
    "Wait for the same load",
    "App server 1 now keeps the load that’s in progress in the cache (“share the pending load”). One query runs (“1 query”), and all fifty get the answer (“1 load, 50 answers”).",
    {
      body: [
        p(
          "Now the first helper goes to the storeroom, and everyone else waits for that helper to come back. One trip, fifty bowls.",
        ),
      ],
      example: [p("One person goes out to buy pizza for the whole office.")],
    },
    {
      body: [
        list(
          [
            "Cache the promise",
            "store the pending load under the key, so later callers wait for the same promise. 50 at once made 1 database call (tried out).",
          ],
          [
            "lru-cache’s fetch() does this for you",
            "calls for a key already being fetched resolve together (lru-cache docs), and 50 at once made 1 call (tried out).",
          ],
          [
            "Delete it if it fails",
            "a rejected promise kept in the cache failed every later call, and deleting it on rejection let the next call load again (tried out).",
          ],
          [
            "Also spread the lifetimes",
            "with a little randomness, so popular keys don’t all expire together, and warm the cache before new servers take traffic (AWS). Request Deduplication is the same idea for the browser’s requests.",
          ],
        ),
      ],
      example: [code("text", "One load, shared", exampleCode.waitSameLoad)],
    },
  ),
};
