# Module script: In-Memory Caching, the kitchen's walk-in fridge

- **Status:** Script approved (2026-12-10, all ten review items) and built (2026-12-10), Phase 7.
- **Plan approved** 2026-12-10, with all eight decisions:
  - the meaning: a shared, networked, in-memory store (Redis and Memcached), with Valkey and the licence changes in one dated line;
  - the analogy: the restaurant's shared walk-in fridge, in the same restaurant as Reverse Proxy Caching and Application Cache;
  - seven parts: Kai's browser, Mia's browser, Load balancer, App server 1, App server 2, Shared cache and Products DB;
  - eight steps;
  - two scenarios: "The full fridge" (from step 6) and "The cache went down" (from step 8);
  - code examples in TypeScript with node-redis;
  - **no live tryout (option C):** every claim comes from the downloaded docs, marked with its source, or is marked _(general)_. Nothing is marked _(tried out)_, and the code is not run against a server;
  - one-line pointers, not lessons, for Distributed Caching, Cache Invalidation, Cache Expiration, Rate Limiting, sessions and pub/sub.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- It's the sixth module of category 9 (Caching Architecture). Application Cache ended with a problem: every app server kept its own copy, and after a write the copies disagreed. One of its fixes was a shared cache. This module is that shared cache. Same shop, same product (product 42, the Kettle).
- **Fact check (2026-12-10)**, against sources saved in `.playwright-mcp/imc-facts/`:
  - **Redis docs:** key eviction, `SET`, `GET`, `MGET`, pipelining, persistence, security, ACL, data types, diagnosing latency and client-side caching; the default `redis.conf`.
  - **node-redis 6.4.0** (the `redis` package on npm): the README, the client configuration and command options guides and the FAQ, read at the `redis@6.4.0` tag.
  - **Memcached docs** (docs.memcached.org): the overview, configuring, the FAQ, warm restart, the LRU notes and the protocol.
  - **AWS:** "Comparing node-based Valkey, Memcached, and Redis OSS clusters" (ElastiCache). **Azure Architecture Center:** caching guidance. Application Cache's saved copies of Azure's Cache-Aside pattern and AWS's Caching Best Practices (`.playwright-mcp/ac-facts/`) cover step 5.
  - **Licences:** Redis's posts of 20 March 2024 and 1 May 2025, the Linux Foundation's Valkey announcement of 28 March 2024, and valkey.io.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

---

## Learning objectives

After this module, the learner can:

1. Say what an in-memory store is, why it's fast, and how it differs from a cache inside one app.
2. Write cache-aside code against Redis (`GET`, `SET … EX`, `DEL`), and turn objects into strings and back.
3. Explain why one shared copy fixes the "copies disagree" problem, and what it costs: a network trip, another server to run, and a new way to fail.
4. Set a memory limit and choose an eviction policy, and say what happens with the default.
5. Choose between Redis and Memcached, and keep the cache off the public internet.
6. Treat the cache as a copy that can vanish, and keep the shop working when the cache is down.

## The running example

| Thing        | Value (illustrative)                                                                                                                   |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| The shop     | the same shop. A load balancer in front of two app servers (Node), a shared cache, and a products database                             |
| The lookup   | `getProduct(42)`: the Kettle's row from the database, about 50 ms                                                                      |
| The key      | `product:42`, stored as JSON with a 5-minute lifetime (`EX 300`)                                                                       |
| The price    | 100. A sale later sets it to 80                                                                                                        |
| The cache    | one Redis server at `redis://cache:6379`, reached over the network, about 0.2 ms a trip; later `maxmemory 100mb`                       |
| In the story | the cooks are the app servers, the walk-in fridge is the shared cache, the storeroom is the database, the counter is the load balancer |

## The scene

| Part          | Shape    | Label         | Shown  | Role                                                       |
| ------------- | -------- | ------------- | ------ | ---------------------------------------------------------- |
| Kai's browser | client   | Kai's browser | always | A shopper                                                  |
| Mia's browser | client   | Mia's browser | always | Another shopper. Label below                               |
| Load balancer | gateway  | Load balancer | always | Sends each request to one of the app servers, taking turns |
| App server 1  | service  | App server 1  | always | The shop's app. Runs the cache code                        |
| App server 2  | service  | App server 2  | always | A second copy of the app. Label below                      |
| Shared cache  | cache    | Shared cache  | always | One Redis server that both app servers use                 |
| Products DB   | database | Products DB   | always | Where the products really live                             |

**Wires:** all drawn: Kai's and Mia's browsers → Load balancer → both app servers; both app servers → Shared cache; both app servers → Products DB. The browsers have no wire to the cache: only the app talks to it (step 7).

**This time the wire to the cache is a network hop.** In Application Cache, the app-to-cache wire was memory inside one process. Here the cache is its own server, and every read is a trip over the network. The text says so in steps 1 and 4.

**What you can see:** on a hit, the packet goes from an app server to the Shared cache and back, and the database stays dark. A hit on App server 2 for something App server 1 loaded is the whole point of the module.

**Layout** (look-dev screenshots: `.playwright-mcp/imc/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): the two browsers on the left, one above the other; the Load balancer to their right; App server 1 above and App server 2 below; the Shared cache between them, a little to the right; the Products DB further out on the far right. The four app-to-store wires make a dart shape, so none of them cross, and the cache sits closer to the apps than the database does. Nothing overlaps in either theme.

**No engine change and no new shapes:** packets, statuses and badges.

---

## Chapter 1: One fridge for everyone

### Step 1. A fridge everyone shares

**Scene:** the load balancer takes turns (at the Load balancer: “to app 1, then app 2”). Both app servers now connect to the same cache (at App server 1: “uses the shared cache”; at App server 2: “the same cache”), which holds one copy of everything (at the Shared cache: “one copy for everyone”). The database still holds the real data (at the Products DB: “still the real data”).

#### Beginner

> Remember the cooks' small fridges? Each cook kept their own jar of sauce, and after the recipe changed, the jars didn't match. Now the restaurant builds one big walk-in fridge, just off the kitchen. Every cook uses the same one. There's only one jar of each sauce, so there's only one jar to keep right.

> **Like in real life:** one shared fridge in the office kitchen, instead of a mini fridge under every desk.

#### Advanced

> - **An in-memory store** keeps data in RAM on its own server, and every app server reaches it over the network. Redis and Memcached are the best known (Azure; Memcached docs).
> - **Shared caching** gives every app instance the same view of the cached data, which fixes the "copies disagree" problem from Application Cache step 6 (Azure).
> - **It costs two things:** it's slower than memory inside your own process, because it's no longer local, and it's one more service to run (Azure).
> - **It lives in memory, not on disk:** fast, but if the server goes down, the data can be gone (Memcached docs). That's step 8.

> **Example:**
>
> ```text
> import { createClient } from "redis";
> // both app servers, one address
> const cache = await createClient({
>   url: "redis://cache:6379",
> })
>   .on("error", (e) => log.warn(e))
>   .connect();
> ```

**Terms:** In-memory store · Shared cache

### Step 2. Look, then load, over the wire

**Scene:** Kai's request lands on App server 1. It asks the shared cache first (amber, at the Shared cache: “MISS: product:42”), reads the database (at the Products DB: “1 query · 50 ms”), and stores the answer for five minutes (at the Shared cache: “SET … EX 300”). Mia's request lands on App server 2, and it's already there (at App server 2: “HIT from app 1’s load”). The database isn't asked again (at the Products DB: “not asked ✓”).

#### Beginner

> The first cook who needs the Kettle sauce checks the walk-in fridge: none there. They fetch it from the storeroom, and put a jar in the walk-in. When the second cook needs the same sauce, it's already waiting, even though that cook never went to the storeroom.

> **Like in real life:** one flatmate buys milk and puts it in the shared fridge, and everyone in the flat can use it.

#### Advanced

> - **The same cache-aside as before:** look in the cache; on a miss, read the database, store it with a lifetime, and return it (Azure). `GET` returns nothing (`null` in node-redis) when the key doesn't exist (Redis docs; node-redis docs).
> - **The win:** one server's load serves every server. Kai's load on App server 1 is a hit for Mia on App server 2 (general).
> - **`SET key value EX 300`** stores it for five minutes (Redis docs). **Careful:** a plain `SET` with no `EX` throws away the key's old lifetime, so the key would never expire (Redis docs).
> - **The key is the same idea as before:** `product:42`, with everything that changes the answer in it (Application Cache step 2).

> **Example:**
>
> ```text
> async function getProduct(id) {
>   const key = `product:${id}`;
>   const hit = await cache.get(key);
>   if (hit !== null) {
>     return JSON.parse(hit); // HIT
>   }
>   const p = await db.find(id); // MISS
>   const json = JSON.stringify(p);
>   await cache.set(key, json, {
>     expiration: {
>       type: "EX",
>       value: 300,
>     },
>   });
>   return p;
> }
> ```

**Terms:** Cache-aside · TTL

### Step 3. Strings in, strings out

**Scene:** App server 1 turns the Kettle into text before storing it (at App server 1: “JSON.stringify(p)”). The cache keeps only bytes (at the Shared cache: “bytes, not objects”). App server 2 reads it back, and the date has become text (amber, at App server 2: “updatedAt is a string”).

#### Beginner

> The walk-in fridge only takes closed boxes with a label on top. You can't put a bowl of soup in as it is. You pour it into a box first, and pour it back out when you need it. A few things don't come out quite the same: the cook's kitchen timer comes back as a note that says the time, not a timer that ticks.

> **Like in real life:** packing your lunch into a lunch box in the morning, and unpacking it at lunchtime.

#### Advanced

> - **The cache stores bytes.** A Redis string is "a sequence of bytes" (Redis docs). Memcached doesn't understand data structures, so "you must upload data that is pre-serialized" (Memcached docs).
> - **Serialize going in, parse coming out.** JSON is easy to read and works everywhere; MessagePack is smaller and quicker to process (Azure).
> - **JSON changes some types:** a `Date` comes back as a string, and `Map`, `Set`, `undefined` and functions don't survive the trip (general). Turn them back on the way out.
> - **Keep values small.** Memcached's item limit is 1 MB by default (Memcached docs), and every byte travels over the network on every read (general).

> **Example:**
>
> ```text
> const json = await cache.get(key);
> const p = JSON.parse(json);
> p.updatedAt instanceof Date; // false
> p.updatedAt = new Date(p.updatedAt);
> ```

**Terms:** Serialization

## Chapter 2: Fast, but not free

### Step 4. Memory is fast, the trip isn't

**Scene:** App server 1 compares three places (at App server 1: “in-process: ~0 ms”; at the Shared cache: “~0.2 ms a trip”; at the Products DB: “about 50 ms”). Then the page needs three products. Asked one by one, that's three trips (amber, at App server 2: “3 keys, 3 trips”). Asked together, it's one (at the Shared cache: “MGET: 1 trip”).

#### Beginner

> The walk-in fridge is much closer than the storeroom, but it's still a few steps away. A cook who walks to the walk-in for the cheese, then again for the butter, then again for the milk, wastes three walks. It's better to take a list and bring everything back in one go.

> **Like in real life:** writing a shopping list, instead of going to the shop three times in one afternoon.

#### Advanced

> - **Redis itself is quick:** its processing time is usually sub-microsecond. **The network is the slow part:** about 200 µs on a 1 Gbit/s network, and as low as 30 µs over a Unix socket (Redis docs).
> - **Compared with the rest:** far faster than a 50 ms database query (illustrative), but far slower than reading a `Map` inside your own process (general).
> - **Trips add up.** Each command waits for its reply. With a 250 ms round trip, a client sending one command at a time manages only four a second, however fast the server is (Redis docs).
> - **Batch them:** `MGET` reads many keys in one command, and pipelining sends several commands without waiting for each reply (Redis docs). node-redis pipelines commands made in the same tick, so start them together with `Promise.all` (node-redis docs).
> - **Two levels:** a small local cache in each app, checked before the shared one (Azure). Its copies can disagree again, as in Application Cache step 6 (general).

> **Example:**
>
> ```text
> // 3 round trips
> for (const k of keys) {
>   await cache.get(k);
> }
> // 1 round trip
> const ps = await cache.mGet(keys);
> ```

**Terms:** Round trip · Pipelining

### Step 5. One write, one delete

**Scene:** the sale starts. Someone sets the Kettle's price through App server 1 (at App server 1: “price 100 → 80”). App server 1 writes the database first (at the Products DB: “price = 80”), then deletes the one cached copy (at the Shared cache: “DEL product:42”). Mia's next request lands on App server 2, which misses and loads the new price (at App server 2: “MISS → loads 80”; at Mia's browser: “80 ✓”).

#### Beginner

> The recipe changes. The cook writes the new recipe in the big book in the storeroom first, then throws away the jar in the walk-in fridge. There's only one walk-in, so there's only one jar to throw away. The next cook who needs the sauce makes a fresh jar from the new recipe.

> **Like in real life:** when the bus times change, there's one board at the bus stop to update, not a copy in everyone's pocket.

#### Advanced

> - **Write, then delete:** update the database, then `DEL` the key, and the next read loads the new value (Azure).
> - **One delete reaches every server,** because there's only one copy. In Application Cache step 6, every server had to be told (general).
> - **Keep the lifetime anyway.** If a delete is ever missed, the old value still ends when its lifetime does (AWS).
> - **The details are in Cache Invalidation.**

> **Example:**
>
> ```text
> async function setPrice(id, price) {
>   await db.update(id, { price });
>   await cache.del(`product:${id}`);
> }
> // app 1 and app 2: both see 80
> ```

**Terms:** Cache invalidation

### Step 6. When memory is full

**Scene:** lots of different searches arrive (at Kai's browser: “200,000 searches”). The cache now has a size limit (at the Shared cache: “maxmemory 100mb”). When it fills up, the key used least recently goes (at the Shared cache: “allkeys-lru: old keys go”). A search that was removed is just loaded again (at the Products DB: “gone? load it again”).

#### Beginner

> The walk-in fridge is big, but it isn't endless. You tell it how much it may hold. When it's full, it throws out the box nobody has opened for the longest time, to make room for the new one. Anything it throws out is still in the storeroom.

> **Like in real life:** a library that moves the books nobody borrows to the basement when the shelves are full.

#### Advanced

> - **`maxmemory`** sets the limit, like `maxmemory 100mb`. Zero means no limit, which is the default on 64-bit systems (Redis docs).
> - **`maxmemory-policy`** chooses what goes when it's full. `allkeys-lru` removes the least recently used keys, and is "a good default option" (Redis docs). `allkeys-lfu` removes the least often used (Redis docs).
> - **The `volatile-*` policies** only remove keys that have a lifetime, and act like `noeviction` if none do (Redis docs).
> - **The default is `noeviction`:** nothing is removed, and commands that need more memory, like `SET`, return an error, while reads like `GET` still work (redis.conf; Redis docs). That's the first scenario.
> - **The LRU is approximate:** Redis checks a sample of keys (`maxmemory-samples 5`) and removes the best match among them (Redis docs). **Memcached** is an LRU cache by default; "forgetting is a feature" (Memcached docs).

> **Example:**
>
> ```text
> # redis.conf
> maxmemory 100mb
> maxmemory-policy allkeys-lru
> ```

**Terms:** Eviction policy · LRU eviction

## Chapter 3: Choosing and running it

### Step 7. Redis or Memcached

**Scene:** with the Kettle kept as a hash, App server 1 changes just one field (at App server 1: “HSET: just the price”), and App server 2 counts a page view (at App server 2: “INCR views:42”). The cache holds more than strings (at the Shared cache: “strings, hashes, sets…”). And the browsers can't reach it at all, only the app servers can (at Kai's browser: “can’t reach the cache ✓”).

#### Beginner

> There are two famous kinds of walk-in fridge. One is plain: labelled boxes, and that's it, but it's very good at boxes. The other has shelves for different things: a list of orders, a tally counter on the door, a box with little compartments. Both have a lock on the door. Only the cooks have the key, never the customers.

> **Like in real life:** a plain chest freezer, next to a fridge with shelves, drawers and an ice maker.

#### Advanced

> - **Memcached** stores keys and pre-serialized values, and uses several threads. Its servers don't know about each other: the client picks a server by hashing the key (Memcached docs; AWS). AWS suggests it when you need "the simplest model possible" or want to cache objects (AWS).
> - **Redis** has data types: strings, hashes, lists, sets, sorted sets and more (Redis docs), counters with `INCR`, and optional saving to disk (step 8). It's mostly single-threaded (Redis docs). It's also used for session state (Azure) and rate-limit counters (see Rate Limiting).
> - **One key, one type.** Here the Kettle is kept as a hash, instead of the JSON string from before. `GET` on a key that holds a hash is an error (Redis docs).
> - **Keep it private.** Redis is "designed to be accessed by trusted clients inside trusted environments". Don't expose its port to the internet: firewall it, use ACL users (Redis 6 and later) or a password, and TLS (Redis docs). Since 3.2, protected mode only answers local connections when no password is set (Redis docs).
> - **Licences changed.** From 7.4 (March 2024), Redis moved from the BSD licence to RSALv2 or SSPLv1 (Redis). On 28 March 2024 the Linux Foundation launched Valkey, an open-source (BSD) fork (Linux Foundation; valkey.io). Redis 8 added AGPLv3 as an option in May 2025 (Redis). Check what your company allows (general).

> **Example:**
>
> ```text
> // Redis: fields and counters
> await cache.hSet(
>   "product:42", "price", "80",
> );
> await cache.incr("views:42");
> // Memcached: one blob per key
> // set product:42 0 300 <bytes>
> ```

**Terms:** Hash · Access control list (ACL)

### Step 8. When the cache goes away

**Scene:** the shared cache restarts, and comes back empty (red, at the Shared cache: “restarted: empty”). Every read misses (amber, at App server 1: “MISS, MISS, MISS”), and the database takes them all (amber, at the Products DB: “every read, for now”). As pages load, cache-aside fills the cache again (at the Shared cache: “refilled by reads”).

#### Beginner

> One night the power goes out, and in the morning the walk-in fridge is empty. That's all right, because everything is still in the storeroom. The cooks are slower until the walk-in fills up again. The one thing you must never do: keep something only in the walk-in.

> **Like in real life:** the whiteboard in an office. It's handy, but you wouldn't keep the only copy of a contract on it.

#### Advanced

> - **Memcached is ephemeral:** after a crash, a reboot or "cloud burps", the data is gone (Memcached docs). Since 1.5.18, a warm restart can keep it across a clean restart (Memcached docs).
> - **Redis can save to disk** with RDB snapshots or an AOF log, or not at all, which "is sometimes used when caching" (Redis docs). Even with snapshots, a crash can lose the last few minutes (Redis docs).
> - **Never the only copy:** "think of the cache as a transient data store that could disappear at any time", and keep the real data in the original store (Azure).
> - **A cold cache sends every read to the database,** which "could be swamped" while the cache fills again (Azure). The fixes for many misses at once are in Application Cache.

> **Example:**
>
> ```text
> // a copy, never the source
> // DB:    product 42  (always there)
> // cache: product:42  (maybe there)
> ```

**Terms:** Ephemeral data · Cold cache

---

## Scenarios

### The full fridge (branches from step 6)

This scenario has two steps.

1. **No room, and no rule.**
   - _Scene:_ the cache has a limit but keeps the default policy (amber, at the Shared cache: “noeviction: full”). App server 1 tries to store a new search, and the cache refuses (red, at App server 1: “SET → OOM error”). The code wasn't expecting an error from the cache, so the whole page fails (red, at Kai's browser: “page failed ✗”). Reads still work (at App server 2: “GET still works”).
   - _Beginner:_ The walk-in is full, and nobody told it what to throw away, so it says "no room". The cook wasn't ready for that, and drops the whole order. Kai gets nothing, even though the soup was ready!
   - _Advanced:_ **`noeviction` is the default** (redis.conf). Once the limit is reached, Redis returns errors to commands that need more memory, like `SET`, and still answers `GET` (redis.conf; Redis docs). **A cache write that didn't matter broke the request,** because `await cache.set(...)` threw and nothing caught it (general). **The same happens with a `volatile-*` policy** when no key has a lifetime (Redis docs).
   - _Example:_

     ```text
     // noeviction (the default)
     await cache.set(key, json);
     // ✗ OOM error → page fails
     ```

   - _Everyday example:_ a full in-tray where the clerk hands back every new letter, and the sender gives up.
   - _Terms:_ Out of memory (OOM)

2. **Make room, and don't let it matter.**
   - _Scene:_ the policy is now `allkeys-lru` (at the Shared cache: “allkeys-lru: room made”), and the app treats a failed cache write as a warning (at App server 1: “set failed? log, go on”). Kai's page loads (at Kai's browser: “page loads ✓”).
   - _Beginner:_ Now the walk-in has a rule: throw out the box nobody has touched for the longest time. And the cook has a rule too: if the walk-in ever says "no room", serve the soup anyway.
   - _Advanced:_ **For a pure cache, use `allkeys-lru`,** a good default (Redis docs). **Make cache writes optional:** catch the error, log it and return the data, because the app should keep working when the cache can't help (Azure; general).
   - _Example:_

     ```text
     try {
       await cache.set(key, json, {
         expiration: {
           type: "EX",
           value: 300,
         },
       });
     } catch (err) {
       log.warn("cache set failed", err);
     }
     return p;
     ```

   - _Everyday example:_ an in-tray where the oldest letters are filed away to make room.
   - _Terms:_ Eviction policy

### The cache went down (branches from step 8)

This scenario has two steps.

1. **Everyone waits for the cache.**
   - _Scene:_ the shared cache stops answering (red, at the Shared cache: “not answering ✗”). Every request waits for it (amber, at App server 1: “waits 5 s, then fails”), and the pages fail (red, at Kai's browser: “page timed out ✗”; at Mia's browser: “page timed out ✗”). The database is fine, but nobody asks it (at the Products DB: “up, but not asked”).
   - _Beginner:_ The walk-in fridge door is stuck. Every cook stands at the door, waiting. The storeroom is open and full of food, but nobody goes there, because the rule says "always check the walk-in first". No one gets any food.
   - _Advanced:_ **The cache has become a critical dependency.** Azure says the app "should be able to continue functioning if the shared cache is unavailable" (Azure). **What node-redis 6.4 does by default,** according to its docs: commands queue in memory while the connection is down, and each one fails after 5 s (`commandOptions.timeout`). A command that was already sent has no time limit, so it waits for its reply (node-redis docs). **And with no `error` listener,** a connection error is thrown and the Node.js process exits (node-redis docs).
   - _Example:_

     ```text
     const hit = await cache.get(key);
     // cache down → waits, then throws
     // → the whole page fails
     ```

   - _Everyday example:_ a shop that won't sell anything because the card machine is down, even though you have cash.
   - _Terms:_ Critical dependency

2. **A short wait, then the database.**
   - _Scene:_ the app now gives the cache a short time and no queue (at App server 1: “cache: 50 ms, then DB”). The cache is still down, so the database serves the reads (amber, at the Products DB: “serving every read”). The pages load, a little slower (at Kai's browser: “page ✓, a bit slower”).
   - _Beginner:_ Now the rule is: try the walk-in door once, quickly. Stuck? Go to the storeroom. It's a longer walk, but everyone gets their soup.
   - _Advanced:_ **Treat a cache error like a miss:** give cache calls a short timeout, catch the error, and read the database (Azure; general). **Don't queue while it's down:** `disableOfflineQueue: true` makes commands fail at once instead (node-redis docs). **Time out slow replies too:** on its own, `timeout` only covers commands that haven't been sent yet; `rejectInFlight: true`, still experimental, makes it cover the wait for a reply (node-redis docs). **A circuit breaker** stops trying the cache for a while after repeated failures (Azure; see Circuit Breaker). **Watch the database:** while the cache is down, it gets every read (Azure).
   - _Example:_

     ```text
     const cache = createClient({
       disableOfflineQueue: true,
       commandOptions: {
         timeout: 50,
         rejectInFlight: true,
       },
     });
     let hit = null;
     try {
       hit = await cache.get(key);
     } catch {
       // cache down: treat as a miss
     }
     ```

   - _Everyday example:_ paying with cash when the card machine is down.
   - _Terms:_ Fallback · Circuit breaker

---

## Components

### Kai's browser (client)

- **Purpose:**
  - _Beginner:_ Kai, ordering the Kettle soup.
  - _Advanced:_ a shopper. It talks to the load balancer, never to the cache.
- **Technologies:** any modern browser.

### Mia's browser (client)

- **Purpose:**
  - _Beginner:_ Mia, ordering the same soup.
  - _Advanced:_ a second shopper, who shows that a load on one server is a hit on the other.
- **Technologies:** any modern browser.

### Load balancer (gateway)

- **Purpose:**
  - _Beginner:_ the person at the counter, sending each order to one of the cooks.
  - _Advanced:_ spreads requests over the app servers. With a shared cache, it no longer matters which server a request lands on.
- **Technologies:** nginx, HAProxy, AWS Application Load Balancer, Envoy.

### App server 1 (service)

- **Purpose:**
  - _Beginner:_ a cook at their station.
  - _Advanced:_ the shop's app. Runs the cache code: get, load on a miss, set with a lifetime, delete after a write, and carry on when the cache fails.
- **Technologies:** Node.js with node-redis, Spring, ASP.NET Core, Django.

### App server 2 (service)

- **Purpose:**
  - _Beginner:_ another cook, using the same walk-in fridge.
  - _Advanced:_ a second copy of the app. It reads the same cache as App server 1, so it sees the same data.
- **Technologies:** the same as App server 1.

### Shared cache (cache)

- **Purpose:**
  - _Beginner:_ the walk-in fridge that every cook shares.
  - _Advanced:_ an in-memory store on its own server. One copy of each key for every app server; a trip over the network; a memory limit and an eviction policy; empty after a restart unless it saves to disk.
- **Technologies:** Redis, Valkey, Memcached; managed services such as Amazon ElastiCache and Azure Managed Redis.

### Products DB (database)

- **Purpose:**
  - _Beginner:_ the big storeroom, a long walk away.
  - _Advanced:_ where the products really live, and the copy that always wins. It serves the misses, and every read while the cache is cold or down.
- **Technologies:** PostgreSQL, MySQL.

## Glossary (all terms used above)

Access control list (ACL) · Cache invalidation · Cache-aside · Circuit breaker · Cold cache · Critical dependency · Ephemeral data · Eviction policy · Fallback · Hash · In-memory store · LRU eviction · Out of memory (OOM) · Pipelining · Round trip · Serialization · Shared cache · TTL

## Review

1. **Sources (option C, no live tryout).** All the planned docs were downloaded once you allowed it. The Memcached wiki has moved to docs.memcached.org, which was used instead. Nothing is marked _(tried out)_. Points marked _(general)_: the win of one load serving every server (step 2), how JSON changes types and why small values matter (step 3), a local `Map` being faster than the network and two-level caches disagreeing (step 4), one delete reaching every server (step 5), checking your company's licence rules (step 7), and a cache write breaking the request (first scenario). _Recommended: keep them._

2. **Illustrative values:** 50 ms per query, ~0.2 ms a trip (from the Redis docs' 1 Gbit/s figure), the price 100 and the sale price 80, the 5-minute lifetime, `maxmemory 100mb` (the Redis docs' own example), 200,000 searches, the 50 ms cache timeout, and `redis://cache:6379`. _Recommended._

3. **The restaurant runs through all the steps:** the cooks are the app servers, the walk-in fridge is the shared cache, the storeroom is the database, the counter is the load balancer, the boxes with labels are serialized values, and the lock on the door is network security. It's the same restaurant as Reverse Proxy Caching (the warming shelf) and Application Cache (each cook's small fridge). _Recommended._

4. **Behaviour stated from docs, not seen running:** `noeviction` returning errors on `SET` while `GET` still works; node-redis 6.4's 5 s command timeout, offline queue, and the process exiting without an `error` listener; `null` from `get` on a missing key. The text says "according to its docs" where it describes node-redis defaults. _Recommended._

5. **The licence bullet** (step 7) is one dated, neutral bullet with three sources, ending with "check what your company allows". _Recommended._

6. **Code is TypeScript with node-redis 6.4's real API:** `createClient`, `.on("error")`, `get`, `set` with `expiration`, `del`, `mGet`, `hSet(key, field, value)`, `incr`, `disableOfflineQueue` and `commandOptions.timeout`. `db.*` and `log` are stand-ins (illustrative). Memcached appears as one line of its text protocol (`set <key> <flags> <exptime> <bytes>`). _Recommended._

7. **Two scenarios as planned:** "The full fridge" and "The cache went down". "Open to the internet" became a bullet and a badge in step 7 (“can’t reach the cache ✓”), with no attack details. _Recommended._

8. **The scene has seven parts,** and the browsers have no wire to the cache. The text says in steps 1 and 4 that the app-to-cache wire is now a network hop, unlike in Application Cache. _Recommended._

9. **Boundaries:** Distributed Caching gets clusters, sharding, replication and client hashing beyond one line; Cache Invalidation and Cache Expiration get the depth; Rate Limiting gets `INCR` counters; sessions get one mention. The thundering herd points back to Application Cache's "Many misses at once". _Recommended._

10. **Not covered** (one line at most, or not at all): Redis Cluster and Sentinel, replication, pub/sub, streams, Lua scripts and functions, RedisJSON and search, vector search, Redis client-side caching (tracking), persistence tuning, Memcached slabs and its built-in proxy, LFU tuning, `BLESS` and the new LRM policies. _Recommended._

## Changes made while building

- **Updated later (2026-12-11): how the lifetime is set.** The examples used `{ EX: 300 }`, which node-redis 6.4's types mark as deprecated. They now use `expiration: { type: "EX", value: 300 }`, which sends the same Redis command.
- **Corrected: what node-redis's timeout covers** ("The cache went down"). The approved text said every command waits up to 5 s. The docs say the timeout only covers commands that haven't been sent yet, so a 50 ms timeout alone wouldn't help with a cache that hangs. Both steps now say so, and the example adds `rejectInFlight: true` (experimental).
- **Corrected: step 7's hash.** Steps 2 to 5 store `product:42` as a string, and `HSET` on a string is an error. The step now says the Kettle is kept as a hash here, with a new bullet, "One key, one type".
- **Corrected: step 6's memory limit** is shown on the Shared cache, where it's set, not on App server 1.

- **The cache's packets are Redis commands and replies,** as `redis-cli` prints them (`GET product:42`, `(nil)`, `OK`, `(integer) 1`). The out-of-memory reply is shown as `(error) OOM …`, because the docs name the error but the exact text wasn't checked against a running server.
- **In "The cache went down", the wires to the cache are drawn broken** in both steps, requests to it vanish halfway, and the cache keeps its “not answering ✗” badge in step 2 too, so it's clear it's still down.
- **Step 7's hash write replies `(integer) 0`,** because `HSET` on a field that already exists updates it rather than adding one.
- **Every step frames all seven parts,** so the camera never jumps; parts a step doesn't use are dimmed (for example, only the app servers and the cache in step 3).
