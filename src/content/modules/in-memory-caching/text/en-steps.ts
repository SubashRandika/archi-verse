import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * In-Memory Caching module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/in-memory-caching.md (approved 2026-12-10).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: One fridge for everyone ---------------------------------------------------------
  "shared-fridge": step(
    "A fridge everyone shares",
    "The load balancer takes turns (“to app 1, then app 2”). Both app servers now connect to the same cache (“uses the shared cache”, “the same cache”), which holds one copy of everything (“one copy for everyone”). The database still holds the real data (“still the real data”).",
    {
      body: [
        p(
          "Remember the cooks’ small fridges? Each cook kept their own jar of sauce, and after the recipe changed, the jars didn’t match. Now the restaurant builds one big walk-in fridge, just off the kitchen. Every cook uses the same one. There’s only one jar of each sauce, so there’s only one jar to keep right.",
        ),
      ],
      example: [
        p("One shared fridge in the office kitchen, instead of a mini fridge under every desk."),
      ],
    },
    {
      body: [
        list(
          [
            "An in-memory store",
            "keeps data in RAM on its own server, and every app server reaches it over the network. Redis and Memcached are the best known (Azure; Memcached docs).",
          ],
          [
            "Shared caching",
            "gives every app instance the same view of the cached data. That fixes the “copies disagree” problem from Application Cache step 6 (Azure).",
          ],
          [
            "It costs two things",
            "it’s slower than memory inside your own process, because it’s no longer local, and it’s one more service to run (Azure).",
          ],
          [
            "It lives in memory, not on disk",
            "fast, but if the server goes down, the data can be gone (Memcached docs). That’s step 8.",
          ],
        ),
      ],
      example: [code("text", "One client, one address", exampleCode.sharedFridge)],
    },
  ),

  "over-the-wire": step(
    "Look, then load, over the wire",
    "Kai’s request lands on App server 1. It asks the shared cache first (“MISS: product:42”), reads the database (“1 query · 50 ms”), and stores the answer for five minutes (“SET … EX 300”). Mia’s request lands on App server 2, and it’s already there (“HIT from app 1’s load”). The database isn’t asked again (“not asked ✓”).",
    {
      body: [
        p(
          "The first cook who needs the Kettle sauce checks the walk-in fridge: none there. They fetch it from the storeroom, and put a jar in the walk-in. When the second cook needs the same sauce, it’s already waiting, even though that cook never went to the storeroom.",
        ),
      ],
      example: [
        p(
          "One flatmate buys milk and puts it in the shared fridge, and everyone in the flat can use it.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "The same cache-aside as before",
            "look in the cache; on a miss, read the database, store it with a lifetime, and return it (Azure). GET returns nothing (null in node-redis) when the key doesn’t exist (Redis docs; node-redis docs).",
          ],
          [
            "The win",
            "one server’s load serves every server. Kai’s load on App server 1 is a hit for Mia on App server 2 (general).",
          ],
          [
            "SET key value EX 300",
            "stores it for five minutes (Redis docs). A plain SET with no EX throws away the key’s old lifetime, so the key would never expire (Redis docs).",
          ],
          [
            "The key is the same idea as before",
            "product:42, with everything that changes the answer in it (Application Cache step 2).",
          ],
        ),
      ],
      example: [code("text", "Cache-aside with Redis", exampleCode.overTheWire)],
    },
  ),

  "strings-in-out": step(
    "Strings in, strings out",
    "App server 1 turns the Kettle into text before storing it (“JSON.stringify(p)”). The cache keeps only bytes (“bytes, not objects”). App server 2 reads it back, and the date has become text (“updatedAt is a string”).",
    {
      body: [
        p(
          "The walk-in fridge only takes closed boxes with a label on top. You can’t put a bowl of soup in as it is. You pour it into a box first, and pour it back out when you need it. A few things don’t come out quite the same: the cook’s kitchen timer comes back as a note that says the time, not a timer that ticks.",
        ),
      ],
      example: [
        p("Packing your lunch into a lunch box in the morning, and unpacking it at lunchtime."),
      ],
    },
    {
      body: [
        list(
          [
            "The cache stores bytes",
            "a Redis string is “a sequence of bytes” (Redis docs). Memcached doesn’t understand data structures, so “you must upload data that is pre-serialized” (Memcached docs).",
          ],
          [
            "Serialize going in, parse coming out",
            "JSON is easy to read and works everywhere; MessagePack is smaller and quicker to process (Azure).",
          ],
          [
            "JSON changes some types",
            "a Date comes back as a string, and Map, Set, undefined and functions don’t survive the trip (general). Turn them back on the way out.",
          ],
          [
            "Keep values small",
            "Memcached’s item limit is 1 MB by default (Memcached docs), and every byte travels over the network on every read (general).",
          ],
        ),
      ],
      example: [code("text", "A date comes back as text", exampleCode.stringsInOut)],
    },
  ),

  // ----- Chapter 2: Fast, but not free --------------------------------------------------------------
  "trip-cost": step(
    "Memory is fast, the trip isn’t",
    "App server 1 compares three places (“in-process: ~0 ms”, “~0.2 ms a trip”, “about 50 ms”). Then the page needs three products. Asked one by one, that’s three trips (“3 keys, 3 trips”). Asked together, it’s one (“MGET: 1 trip”).",
    {
      body: [
        p(
          "The walk-in fridge is much closer than the storeroom, but it’s still a few steps away. A cook who walks to the walk-in for the cheese, then again for the butter, then again for the milk, wastes three walks. It’s better to take a list and bring everything back in one go.",
        ),
      ],
      example: [
        p("Writing a shopping list, instead of going to the shop three times in one afternoon."),
      ],
    },
    {
      body: [
        list(
          [
            "Redis itself is quick",
            "its processing time is usually sub-microsecond. The network is the slow part: about 200 µs on a 1 Gbit/s network, and as low as 30 µs over a Unix socket (Redis docs).",
          ],
          [
            "Compared with the rest",
            "it’s far faster than a 50 ms database query (illustrative), but far slower than reading a Map inside your own process (general).",
          ],
          [
            "Trips add up",
            "each command waits for its reply. With a 250 ms round trip, a client sending one command at a time manages only four a second, however fast the server is (Redis docs).",
          ],
          [
            "Batch them",
            "MGET reads many keys in one command, and pipelining sends several commands without waiting for each reply (Redis docs). node-redis pipelines commands made in the same tick, so start them together with Promise.all (node-redis docs).",
          ],
          [
            "Two levels",
            "a small local cache in each app, checked before the shared one (Azure). Its copies can disagree again, as in Application Cache step 6 (general).",
          ],
        ),
      ],
      example: [code("text", "Three trips, or one", exampleCode.tripCost)],
    },
  ),

  "write-delete": step(
    "One write, one delete",
    "The sale starts. Someone sets the Kettle’s price through App server 1 (“price 100 → 80”). App server 1 writes the database first (“price = 80”), then deletes the one cached copy (“DEL product:42”). Mia’s next request lands on App server 2, which misses and loads the new price (“MISS → loads 80”, “80 ✓”).",
    {
      body: [
        p(
          "The recipe changes. The cook writes the new recipe in the big book in the storeroom first, then throws away the jar in the walk-in fridge. There’s only one walk-in, so there’s only one jar to throw away. The next cook who needs the sauce makes a fresh jar from the new recipe.",
        ),
      ],
      example: [
        p(
          "When the bus times change, there’s one board at the bus stop to update, not a copy in everyone’s pocket.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Write, then delete",
            "update the database, then DEL the key, and the next read loads the new value (Azure).",
          ],
          [
            "One delete reaches every server",
            "there’s only one copy to delete. In Application Cache step 6, every server had to be told (general).",
          ],
          [
            "Keep the lifetime anyway",
            "if a delete is ever missed, the old value still ends when its lifetime does (AWS).",
          ],
          "The details are in Cache Invalidation.",
        ),
      ],
      example: [code("text", "Write, then delete", exampleCode.writeDelete)],
    },
  ),

  "memory-full": step(
    "When memory is full",
    "Lots of different searches arrive (“200,000 searches”). The cache now has a size limit (“maxmemory 100mb”). When it fills up, the key used least recently goes (“allkeys-lru: old keys go”). A search that was removed is just loaded again (“gone? load it again”).",
    {
      body: [
        p(
          "The walk-in fridge is big, but it isn’t endless. You tell it how much it may hold. When it’s full, it throws out the box nobody has opened for the longest time, to make room for the new one. Anything it throws out is still in the storeroom.",
        ),
      ],
      example: [
        p(
          "A library that moves the books nobody borrows to the basement when the shelves are full.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "maxmemory",
            "sets the limit, like maxmemory 100mb. Zero means no limit, which is the default on 64-bit systems (Redis docs).",
          ],
          [
            "maxmemory-policy",
            "chooses what goes when it’s full. allkeys-lru removes the least recently used keys, and is “a good default option”; allkeys-lfu removes the least often used (Redis docs).",
          ],
          [
            "The volatile-* policies",
            "only remove keys that have a lifetime, and act like noeviction if none do (Redis docs).",
          ],
          [
            "The default is noeviction",
            "nothing is removed. Commands that need more memory, like SET, return an error, while reads like GET still work (redis.conf; Redis docs). That’s the first scenario.",
          ],
          [
            "The LRU is approximate",
            "Redis checks a sample of keys (maxmemory-samples 5) and removes the best match among them (Redis docs). Memcached is an LRU cache by default, and “forgetting is a feature” (Memcached docs).",
          ],
        ),
      ],
      example: [code("text", "A limit and a policy", exampleCode.memoryFull)],
    },
  ),

  // ----- Chapter 3: Choosing and running it ---------------------------------------------------------
  "redis-or-memcached": step(
    "Redis or Memcached",
    "With the Kettle kept as a hash, App server 1 changes just one field (“HSET: just the price”), and App server 2 counts a page view (“INCR views:42”). The cache holds more than strings (“strings, hashes, sets…”). And the browsers can’t reach it at all, only the app servers can (“can’t reach the cache ✓”).",
    {
      body: [
        p(
          "There are two famous kinds of walk-in fridge. One is plain: labelled boxes, and that’s it, but it’s very good at boxes. The other has shelves for different things: a list of orders, a tally counter on the door, a box with little compartments. Both have a lock on the door. Only the cooks have the key, never the customers.",
        ),
      ],
      example: [
        p("A plain chest freezer, next to a fridge with shelves, drawers and an ice maker."),
      ],
    },
    {
      body: [
        list(
          [
            "Memcached",
            "stores keys and pre-serialized values, and uses several threads. Its servers don’t know about each other: the client picks a server by hashing the key (Memcached docs; AWS). AWS suggests it when you need “the simplest model possible” or want to cache objects (AWS).",
          ],
          [
            "Redis",
            "has data types: strings, hashes, lists, sets, sorted sets and more (Redis docs), counters with INCR, and optional saving to disk (step 8). It’s mostly single-threaded (Redis docs). It’s also used for session state (Azure) and rate-limit counters (see Rate Limiting).",
          ],
          [
            "One key, one type",
            "here the Kettle is kept as a hash, instead of the JSON string from before. GET on a key that holds a hash is an error (Redis docs).",
          ],
          [
            "Keep it private",
            "Redis is “designed to be accessed by trusted clients inside trusted environments”. Don’t expose its port to the internet: firewall it, use ACL users (Redis 6 and later) or a password, and TLS. Since 3.2, protected mode only answers local connections when no password is set (Redis docs).",
          ],
          [
            "Licences changed",
            "from 7.4 (March 2024), Redis moved from the BSD licence to RSALv2 or SSPLv1 (Redis). On 28 March 2024 the Linux Foundation launched Valkey, an open-source (BSD) fork (Linux Foundation; valkey.io). Redis 8 added AGPLv3 as an option in May 2025 (Redis). Check what your company allows (general).",
          ],
        ),
      ],
      example: [code("text", "A hash, a counter, a blob", exampleCode.redisOrMemcached)],
    },
  ),

  "goes-away": step(
    "When the cache goes away",
    "The shared cache restarts, and comes back empty (“restarted: empty”). Every read misses (“MISS, MISS, MISS”), and the database takes them all (“every read, for now”). As pages load, cache-aside fills the cache again (“refilled by reads”).",
    {
      body: [
        p(
          "One night the power goes out, and in the morning the walk-in fridge is empty. That’s all right, because everything is still in the storeroom. The cooks are slower until the walk-in fills up again. The one thing you must never do: keep something only in the walk-in.",
        ),
      ],
      example: [
        p(
          "The whiteboard in an office. It’s handy, but you wouldn’t keep the only copy of a contract on it.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Memcached is ephemeral",
            "after a crash, a reboot or “cloud burps”, the data is gone (Memcached docs). Since 1.5.18, a warm restart can keep it across a clean restart (Memcached docs).",
          ],
          [
            "Redis can save to disk",
            "with RDB snapshots or an AOF log, or not at all, which “is sometimes used when caching” (Redis docs). Even with snapshots, a crash can lose the last few minutes (Redis docs).",
          ],
          [
            "Never the only copy",
            "“think of the cache as a transient data store that could disappear at any time”, and keep the real data in the original store (Azure).",
          ],
          [
            "A cold cache",
            "sends every read to the database, which “could be swamped” while the cache fills again (Azure). The fixes for many misses at once are in Application Cache.",
          ],
        ),
      ],
      example: [code("text", "A copy, not the source", exampleCode.goesAway)],
    },
  ),

  // ----- Scenario: the full fridge ------------------------------------------------------------------
  "no-room": step(
    "No room, and no rule",
    "The cache has a limit but keeps the default policy (“noeviction: full”). App server 1 tries to store a new search, and the cache refuses (“SET → OOM error”). The code wasn’t expecting an error from the cache, so the whole page fails (“page failed ✗”). Reads still work (“GET still works”).",
    {
      body: [
        p(
          "The walk-in is full, and nobody told it what to throw away, so it says “no room”. The cook wasn’t ready for that, and drops the whole order. Kai gets nothing, even though the soup was ready!",
        ),
      ],
      example: [
        p("A full in-tray where the clerk hands back every new letter, and the sender gives up."),
      ],
    },
    {
      body: [
        list(
          [
            "noeviction is the default",
            "once the limit is reached, Redis returns errors to commands that need more memory, like SET, and still answers GET (redis.conf; Redis docs).",
          ],
          [
            "A cache write that didn’t matter broke the request",
            "await cache.set(...) threw, and nothing caught it (general).",
          ],
          ["The same happens with a volatile-* policy", "when no key has a lifetime (Redis docs)."],
        ),
      ],
      example: [code("text", "An error from a cache write", exampleCode.noRoom)],
    },
  ),

  "make-room": step(
    "Make room, and don’t let it matter",
    "The policy is now allkeys-lru (“allkeys-lru: room made”), and the app treats a failed cache write as a warning (“set failed? log, go on”). Kai’s page loads (“page loads ✓”).",
    {
      body: [
        p(
          "Now the walk-in has a rule: throw out the box nobody has touched for the longest time. And the cook has a rule too: if the walk-in ever says “no room”, serve the soup anyway.",
        ),
      ],
      example: [p("An in-tray where the oldest letters are filed away to make room.")],
    },
    {
      body: [
        list(
          ["For a pure cache, use allkeys-lru", "a good default (Redis docs)."],
          [
            "Make cache writes optional",
            "catch the error, log it and return the data, because the app should keep working when the cache can’t help (Azure; general).",
          ],
        ),
      ],
      example: [code("text", "A cache write that may fail", exampleCode.makeRoom)],
    },
  ),

  // ----- Scenario: the cache went down --------------------------------------------------------------
  "everyone-waits": step(
    "Everyone waits for the cache",
    "The shared cache stops answering (“not answering ✗”). Every request waits for it (“waits 5 s, then fails”), and the pages fail (“page timed out ✗”). The database is fine, but nobody asks it (“up, but not asked”).",
    {
      body: [
        p(
          "The walk-in fridge door is stuck. Every cook stands at the door, waiting. The storeroom is open and full of food, but nobody goes there, because the rule says “always check the walk-in first”. No one gets any food.",
        ),
      ],
      example: [
        p(
          "A shop that won’t sell anything because the card machine is down, even though you have cash.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "The cache has become a critical dependency",
            "Azure says the app “should be able to continue functioning if the shared cache is unavailable” (Azure).",
          ],
          [
            "What node-redis 6.4 does by default",
            "according to its docs, commands queue in memory while the connection is down, and each one fails after 5 s (commandOptions.timeout). A command that was already sent has no time limit: it waits for its reply (node-redis docs).",
          ],
          [
            "With no error listener",
            "a connection error is thrown, and the Node.js process exits (node-redis docs).",
          ],
        ),
      ],
      example: [code("text", "A read that waits", exampleCode.everyoneWaits)],
    },
  ),

  "short-wait": step(
    "A short wait, then the database",
    "The app now gives the cache a short time and no queue (“cache: 50 ms, then DB”). The cache is still down, so the database serves the reads (“serving every read”). The pages load, a little slower (“page ✓, a bit slower”).",
    {
      body: [
        p(
          "Now the rule is: try the walk-in door once, quickly. Stuck? Go to the storeroom. It’s a longer walk, but everyone gets their soup.",
        ),
      ],
      example: [p("Paying with cash when the card machine is down.")],
    },
    {
      body: [
        list(
          [
            "Treat a cache error like a miss",
            "give cache calls a short timeout, catch the error, and read the database (Azure; general).",
          ],
          [
            "Don’t queue while it’s down",
            "disableOfflineQueue: true makes commands fail at once instead (node-redis docs).",
          ],
          [
            "Time out slow replies too",
            "on its own, timeout only covers commands that haven’t been sent yet. rejectInFlight: true, still experimental, makes it cover the wait for a reply (node-redis docs).",
          ],
          [
            "A circuit breaker",
            "stops trying the cache for a while after repeated failures (Azure; see Circuit Breaker).",
          ],
          ["Watch the database", "while the cache is down, it gets every read (Azure)."],
        ),
      ],
      example: [code("text", "A short wait, then a miss", exampleCode.shortWait)],
    },
  ),
};
