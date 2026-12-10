# Module script: Application Cache, the cooks' own fridges

- **Status:** Script approved (2026-12-09, all ten review items) and built (2026-12-10), Phase 7.
- **Plan approved** 2026-12-09, with all eight decisions:
  - the meaning: caching data inside the server application's own code (cache-aside, memoization, a cache per process). The old HTML5 "AppCache" gets one line;
  - the analogy: each cook's own small fridge at their station, in the same restaurant as Reverse Proxy Caching;
  - eight parts: Kai's browser, Mia's browser, Load balancer, App server 1, App 1 cache, App server 2, App 2 cache and Products DB, with each app's cache as its own part;
  - eight steps;
  - two scenarios: "The shared object" (from step 2) and "Many misses at once" (from step 4);
  - code examples in TypeScript;
  - downloading the docs, and a local Node tryout (Node's built-ins, the `lru-cache` copy already in `node_modules`, and React 19's server build). Nothing is added to the project's dependencies;
  - one-line pointers, not lessons, for In-Memory Caching, Cache Invalidation, Cache Expiration, Distributed Caching, Request Deduplication and the HTTP caching modules.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- It's the fifth module of category 9 (Caching Architecture). HTTP Cache-Control, ETag, CDN Caching and Reverse Proxy Caching were about whole HTTP responses. This one is inside the app: the request has got past every HTTP cache, and now the code decides what to keep. Same shop, same product (product 42, the Kettle).
- **Fact check (2026-12-09)**, against sources saved in `.playwright-mcp/ac-facts/`:
  - **Microsoft Azure Architecture Center:** the Cache-Aside pattern.
  - **AWS:** Caching Best Practices (lazy caching, write-through, TTLs, evictions, the thundering herd).
  - **React docs:** `cache` and `useMemo`. **MDN:** `structuredClone()` and `Object.freeze()`. **web.dev:** "Preparing for AppCache removal".
  - **READMEs:** `lru-cache` 11.5.3 (README and type docs) and DataLoader.
  - _(tried out)_ means checked here with **Node 22.23.4**, **lru-cache 11.5.3** and **React 19.3**: `.playwright-mcp/ac-tryout/tryout.mjs` (results in `tryout.log`), `app.mjs` (two app processes), `react-cache.mjs` and `react-cache-render.mjs`. The database is **simulated** (a 50 ms timer and a call counter), so the tryout shows how the code behaves, not real database timings.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

---

## Learning objectives

After this module, the learner can:

1. Say what an application cache is, and how it differs from the HTTP caches in front of the app.
2. Write cache-aside code: look, load on a miss, store, and pick a good key.
3. Memoize a pure function, and say why impure functions and object arguments go wrong.
4. Give a cache a lifetime and a size limit, and say what happens without them.
5. Keep cached data right after a write, and explain why a cache per server can disagree.
6. Decide what not to cache, and cache for a single request with React `cache()` or DataLoader.
7. Spot the shared-object bug and the thundering herd, and fix both.

## The running example

| Thing         | Value (illustrative)                                                                                  |
| ------------- | ----------------------------------------------------------------------------------------------------- |
| The shop      | the same shop. A load balancer in front of two app servers (Node), and a products database            |
| The lookup    | `getProduct(42)`: the Kettle's row from the database, about 50 ms                                     |
| The price     | 100, with 8% tax worked out by `priceWithTax`. A sale later sets it to 80                             |
| The cache     | a `Map` at first, then `lru-cache` with `max: 1000` and a 5-minute `ttl`, one in each app server      |
| Personal data | Kai's cart                                                                                            |
| In the story  | the cooks are the app servers, each cook's small fridge is their cache, the storeroom is the database |

## The scene

| Part          | Shape    | Label         | Shown  | Role                                                       |
| ------------- | -------- | ------------- | ------ | ---------------------------------------------------------- |
| Kai's browser | client   | Kai's browser | always | A shopper, later a VIP with a cart                         |
| Mia's browser | client   | Mia's browser | always | Another shopper. Label below                               |
| Load balancer | gateway  | Load balancer | always | Sends each request to one of the app servers, taking turns |
| App server 1  | service  | App server 1  | always | The shop's app. Runs the cache code                        |
| App 1 cache   | cache    | App 1 cache   | always | App server 1's own cache, in its memory                    |
| App server 2  | service  | App server 2  | always | A second copy of the app. Label below                      |
| App 2 cache   | cache    | App 2 cache   | always | App server 2's own cache, in its memory. Label below       |
| Products DB   | database | Products DB   | always | Where the products really live                             |

**Wires:** all drawn: Kai's and Mia's browsers → Load balancer → both app servers; each app server → its own cache; both app servers → Products DB.

**The wire from an app server to its cache is not a network hop.** The cache is memory inside the same process; it is drawn as its own part so the learner can see there are two of them, and that they don't share anything. The text says so in step 1 and step 6.

**What you can see:** on a hit, the packet goes from the app server to its cache and straight back, and the database stays dark.

**Layout** (look-dev screenshots: `.playwright-mcp/ac/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): the two browsers on the left, one above the other; the Load balancer to their right; App server 1 above and App server 2 below, each with its cache further out to the right (App 1 cache up, App 2 cache down); the Products DB on the far right. Nothing overlaps in either theme.

**No engine change and no new shapes:** packets, statuses and badges. One badge uses a count: “MISS ×{count}”, counting up to 50 in the second scenario.

---

## Chapter 1: Inside your app

### Step 1. The same work, twice

**Scene:** Kai opens the Kettle's page. The load balancer takes turns (at the Load balancer: “to app 1, then app 2”). App server 1 reads product 42 from the database (at App server 1: “reads product 42”; at the Products DB: “query: 50 ms”). Mia opens the same page, and App server 2 runs the very same query (at App server 2: “same query again”). Both caches are unused (at App 1 cache and App 2 cache: “not used yet”).

#### Beginner

> In the restaurant kitchen, each cook has their own station. Every time someone orders the Kettle soup, the cook walks all the way to the big storeroom for the same jar of sauce, and walks back. Two orders, two long walks, for the very same jar.

> **Like in real life:** going to the shop for milk every time you want a cup of tea, instead of keeping some in your fridge.

#### Advanced

> - **An application cache** keeps results your code has already worked out (database rows, answers from other services, computed values) in the app's own memory, so the next request can reuse them (general).
> - **Not an HTTP cache:** browser, CDN and proxy caches store whole responses, and HTTP headers decide (HTTP Cache-Control, Reverse Proxy Caching). Here your code picks what to store, under which key, and for how long (general).
> - **Where it sits:** after the browser cache, the CDN and the proxy have all missed, the request reaches your code. The application cache saves the trip from there to the database (general).
> - **Not the old HTML5 "AppCache",** a browser feature for offline pages. Chrome removed it by default in Chrome 85, and service workers replace it (web.dev; Service Worker Cache).

> **Example:**
>
> ```text
> async function getProduct(id) {
>   // a database round trip, every call
>   return db.find(id);
> }
> // Kai: 50 ms · Mia: 50 ms
> ```

**Terms:** Application cache

### Step 2. Look, then load

**Scene:** for now, both shoppers land on App server 1 (at the Load balancer: “both to app 1 for now”). Kai asks for the Kettle; App server 1 looks in its cache first (at App 1 cache: “MISS: product:42”), loads it from the database (at the Products DB: “1 query”) and keeps a copy (at App 1 cache: “stored product:42”). Mia asks for the same thing, and the answer comes from memory (at App 1 cache: “HIT · 0 ms”). The database isn't asked (at the Products DB: “not asked ✓”).

#### Beginner

> Now every cook has a small fridge at their station. Before walking to the storeroom, the cook looks in the fridge. Empty? Walk to the storeroom, bring the jar back, and keep it in the fridge. The next order for the same soup: the jar is right there.

> **Like in real life:** keeping milk in your fridge at home, so you only go to the shop when it runs out.

#### Advanced

> - **Cache-aside** (also called lazy loading): look in the cache; on a miss, read from the database, put it in the cache, and return it (Azure, AWS).
> - **Tried out:** a `Map` in front of the simulated 50 ms database gave a `MISS` in 59 ms, then a `HIT` in 0 ms, with one database call _(tried out)_.
> - **The key** names one thing, like `product:42`. Everything that changes the answer belongs in it (Azure's example uses `MyEntity:{id}`) (Azure; general).
> - **Only what's asked for gets cached,** which keeps the cache small (AWS).

> **Example:**
>
> ```text
> const cache = new Map();
> async function getProduct(id) {
>   const key = `product:${id}`;
>   if (cache.has(key)) {
>     return cache.get(key); // HIT
>   }
>   const p = await db.find(id); // MISS
>   cache.set(key, p);
>   return p;
> }
> ```

**Terms:** Cache-aside · Cache key

### Step 3. Memoization

**Scene:** the page shows the price with tax, worked out by a function (at App server 1: “priceWithTax(100, 0.08)”). Calls with the same numbers reuse the answer (at App 1 cache: “3 calls, 2 runs”). A call with a new object that looks the same misses (amber, at App 1 cache: “new {id:42}: MISS”).

#### Beginner

> Some work isn't fetching, it's thinking. The cook works out how much salt goes in seven bowls, and writes the answer on a sticky note on the fridge door. Next time someone asks "salt for seven bowls?", the cook just reads the note. It only helps for the very same question.

> **Like in real life:** a times-table chart on the classroom wall.

#### Advanced

> - **Memoization** caches a function's result by its arguments (React docs). It's only safe for pure functions, which give the same result for the same arguments and change nothing else (React docs; general).
> - **Tried out:** three calls, two of them with the same arguments, ran the function twice _(tried out)_.
> - **An impure function goes wrong.** A memoized tax function that read a global rate kept returning 10800 after the rate changed, instead of 11000 _(tried out)_.
> - **Objects as arguments compare by identity.** A `Map` key `{ id: 42 }` didn't match a new `{ id: 42 }` _(tried out; lru-cache README)_, and `JSON.stringify` keys changed with the field order _(tried out)_. Use primitives, like the id.
> - **In the UI,** `useMemo` does the same inside one component, and keeps only the last result (React docs).

> **Example:**
>
> ```text
> const memo = new Map();
> function priceWithTax(c, r) {
>   const key = `${c}|${r}`;
>   if (!memo.has(key)) {
>     memo.set(key, c * (1 + r));
>   }
>   return memo.get(key);
> }
> ```

**Terms:** Memoization · Pure function

## Chapter 2: Keeping it right

### Step 4. Lifetimes and limits

**Scene:** App server 1's cache now has a lifetime and a size limit (at App 1 cache: “max 1,000 · TTL 5 min”). Lots of different searches arrive (at Kai's browser: “200,000 searches”); when the cache is full, the entry used least recently goes (at App 1 cache: “full? least used goes”). App server 2 still uses a plain `Map` with no limit, and it keeps growing (amber, at App 2 cache: “no limit: +45 MB”).

#### Beginner

> The little fridge is small. Every jar gets a "use by" sticker, and when the fridge is full, the jar nobody has touched for the longest time goes back to the storeroom. A cook who never throws anything away ends up with a fridge that won't close.

> **Like in real life:** a fridge with "use by" dates, where you clear out whatever you haven't touched in ages.

#### Advanced

> - **A lifetime (TTL)** makes each entry expire after a set time. AWS suggests one on every key, which also catches bugs where a key was never deleted (AWS). With `ttl: 1000`, the entry was gone after 1.1 s _(tried out)_.
> - **A size limit, LRU:** when the cache is full, the least recently used entry goes (Azure). With `max: 3`, setting a, b and c, reading a, then setting d removed b _(tried out)_.
> - **A plain `Map` has no limit.** 200,000 different search keys grew the heap by 45 MB, while an LRU with `max: 1000` stayed at 1,000 entries _(tried out)_. `lru-cache` won't even start without one: "At least one of max, maxSize, or ttl is required" _(tried out)_.
> - **Pick lifetimes by how old the data may be:** a few seconds for fast-changing data, longer for data that rarely changes (AWS). More in Cache Expiration.

> **Example:**
>
> ```text
> import { LRUCache } from "lru-cache";
> const cache = new LRUCache({
>   max: 1000, // entries
>   ttl: 5 * 60_000, // 5 minutes
> });
> ```

**Terms:** TTL · LRU eviction

### Step 5. Changing the data

**Scene:** the sale starts, and someone sets the Kettle's price to 80 through App server 1 (at App server 1: “price 100 → 80”). App server 1 writes it to the database first (at the Products DB: “price = 80”), then deletes its own copy (at App 1 cache: “deleted product:42”). Kai's next look loads the new price (at Kai's browser: “80 ✓”). Mia's request goes to App server 2, and its cache still has the old copy (amber, at App 2 cache: “still 100”; at Mia's browser: “sees 100”).

#### Beginner

> The recipe changes in the storeroom. The cook who changed it throws the old jar out of their own fridge. But the other cook's fridge still has the old jar, and nobody told them.

> **Like in real life:** you get a new phone number and tell one friend. Everyone else still calls the old one.

#### Advanced

> - **Write, then delete:** update the database first, then delete the cached copy, and the next read loads the new value (Azure). In one process, the price read 100, still 100 with the cache untouched, then 80 after `cache.delete` _(tried out)_.
> - **The order matters.** Delete first, and a read in between can put the old value back in the cache (Azure).
> - **When unsure, delete** rather than update; the next read refills it (AWS). Write-through, which updates the cache on every write, is the other way (AWS).
> - **The other server doesn't know.** Its copy stays old until its lifetime ends (step 6). More in Cache Invalidation.

> **Example:**
>
> ```text
> async function setPrice(id, price) {
>   await db.update(id, { price });
>   cache.delete(`product:${id}`);
> }
> ```

**Terms:** Cache invalidation · Write-through

### Step 6. One copy per server

**Scene:** the two caches disagree (at App 1 cache: “80, fresh”; amber, at App 2 cache: “100 until TTL ends”). App server 1 now tells every server about the change (at App server 1: “delete sent to both”), App server 2 drops its copy too (at App 2 cache: “deleted too ✓”), and Mia sees the new price (at Mia's browser: “80 ✓”).

#### Beginner

> Two cooks, two fridges. Each fridge fills up on its own, so the storeroom gets twice the walks, and the two fridges can disagree. The fix: when a recipe changes, ring a bell that every cook hears, and every cook throws the old jar away. Or the cooks could share one big fridge, which is the next lesson.

> **Like in real life:** a family group chat, so everyone hears about the new phone number at once.

#### Advanced

> - **A local cache is private.** Each app instance keeps its own copy, and the copies can quickly disagree (Azure). With two processes and a 3 s lifetime, app 1 deleted its copy and showed 80, while app 2 showed 100 until its lifetime ended _(tried out)_.
> - **Each server fills its own.** With N servers, every key can miss N times and sit in memory N times, and a deploy or restart starts every cache empty (general).
> - **The fixes** are short lifetimes for local copies (Azure), sending the delete to every server, for example over pub/sub (general), or a shared cache (Azure; In-Memory Caching, Distributed Caching). With the delete sent to both processes, both showed the new price _(tried out)_.
> - **Two levels are common:** a small local cache in front of a shared one. It's the fastest, and it still has this problem (general).

> **Example:**
>
> ```text
> // on every app server
> bus.on("product-changed", (id) =>
>   cache.delete(`product:${id}`),
> );
> // after a write
> bus.publish("product-changed", 42);
> ```

**Terms:** Local cache · Shared cache

## Chapter 3: Using it well

### Step 7. What not to cache

**Scene:** Kai's cart is cached under a key without his name (amber, at App 1 cache: “key: cart (no user!)”), and Mia gets it (red, at Mia's browser: “Kai's cart ✗”). With the user in the key, each gets their own (at App 1 cache: “key: cart:kai ✓”; at Mia's browser: “her own cart ✓”). At checkout, the app reads the real price (at the Products DB: “checkout reads here”).

#### Beginner

> Some things don't go in the shared jar. Kai's special order goes in a box with his name on it. And when it's time to pay, the cook checks the real price list in the storeroom, not the note on the fridge.

> **Like in real life:** lunchboxes with names on them.

#### Advanced

> - **Personal data needs the user in the key.** A cart cached as `cart` showed Kai's cart to Mia, and `cart:kai` fixed it _(tried out)_. Sensitive data may not belong in a cache at all (Azure).
> - **Some reads need the real value.** At checkout, use the authoritative price; on other pages a few minutes old is fine (AWS).
> - **Check with `has`, not "is it truthy".** A missing product (`null`) checked with `if (hit)` went to the database on every read, 3 reads and 3 calls; with `has()` it was once _(tried out)_. Azure's example decides not to cache `null` at all. Either way, decide on purpose (Azure).
> - **Sometimes it isn't worth it,** when most requests would miss anyway, or the data changes all the time (Azure, AWS).

> **Example:**
>
> ```text
> // ✗ everyone shares one cart
> cache.set("cart", cart);
> // ✓ one per user
> cache.set(`cart:${userId}`, cart);
> ```

**Terms:** Negative caching

### Step 8. Caching for one request

**Scene:** one page render needs product 42 in three places (at App server 1: “3 parts ask for 42”). React's `cache()` runs the lookup once for the request (at App 1 cache: “1 lookup per request”; at the Products DB: “1 query”). The next request starts fresh (at App 1 cache: “new request: fresh”).

#### Beginner

> While cooking one order, the cook needs the same sauce for the soup, the bread and the dip. They fetch it once and use it for all three. When the order is done, the bowl is washed, and the next order starts clean.

> **Like in real life:** buying everything for one recipe in a single trip to the shop.

#### Advanced

> - **A request-scoped cache** lives for one request only, so it can't go stale between requests and can't mix up users (DataLoader README; React docs).
> - **React `cache()`** is for Server Components, and React clears it for each server request (React docs). Three components asking for product 42 in one render ran the lookup once, and once again on the next request _(tried out)_. Called outside a render, it doesn't cache: 2 calls, 2 runs _(tried out)_.
> - **Its arguments compare with `Object.is`,** so pass primitives like an id, not a new object each time (React docs).
> - **DataLoader** memoizes `.load()` for one request, and "does not replace Redis, Memcache, or any other shared application-level cache". Make a new one for each request, so users never share it (DataLoader README). See Request Deduplication.

> **Example:**
>
> ```text
> import { cache } from "react";
> export const getProduct = cache(
>   (id: number) => db.find(id),
> );
> // 3 components → 1 query
> ```

**Terms:** Request-scoped cache

---

## Scenarios

### The shared object (branches from step 2)

This scenario has two steps.

1. **One change, everyone sees it.**
   - _Scene:_ Kai is a VIP. App server 1 takes the cached Kettle and lowers the price for him, right on the object it got back (at App server 1: “VIP: price × 0.8”). That changes the copy in the cache (amber, at App 1 cache: “cached copy now 80”). Mia isn't a VIP, but she gets 80 too (red, at Mia's browser: “80, not 100 ✗”).
   - _Beginner:_ To make Kai's special soup, the cook pours extra water straight into the jar from the fridge. Now every bowl from that jar is watery, not just Kai's.
   - _Advanced:_ **The cache hands out the same object.** A `Map` returns a reference, not a copy. One request set `price = price * 0.8` on what it got, and the next reader saw 80 _(tried out)_. **It's hard to find,** because what each user sees depends on who asked first (general).
   - _Example:_

     ```text
     const p = await getProduct(42);
     p.price = p.price * 0.8; // Kai only?
     // Mia: (await getProduct(42)).price
     //   → 80 ✗
     ```

   - _Everyday example:_ writing your notes in the library's book instead of your own notebook.
   - _Terms:_ Shared reference

2. **Hand out copies, or freeze.**
   - _Scene:_ the cache now gives each request its own copy (at App 1 cache: “copy on every read”). Kai gets his VIP price (at Kai's browser: “VIP: 80”), and Mia gets the real one (at Mia's browser: “100 ✓”).
   - _Beginner:_ Now the cook pours some into a bowl first, and changes only the bowl. The jar stays just as it was.
   - _Advanced:_ **Copy on read:** `structuredClone` makes a deep copy (MDN). Kai got 80 and Mia 100 _(tried out)_. **Or freeze it:** with `Object.freeze`, changing a property throws a `TypeError` in strict mode (MDN, tried out). It's only one level deep, and `tags.push()` still worked _(tried out)_. **Or never change what you get,** and make a new object instead, like `{ ...p, price: 80 }` (general). Copies cost time and memory for big objects (general).
   - _Example:_

     ```text
     return structuredClone(
       cache.get(key),
     );
     // or never mutate:
     const vip = { ...p, price: 80 };
     ```

   - _Everyday example:_ photocopying a page of the library book and writing on the copy.
   - _Terms:_ Deep copy

### Many misses at once (branches from step 4)

This scenario has two steps.

1. **Fifty loads of the same thing.**
   - _Scene:_ in the middle of the sale, the Kettle's entry expires, and fifty requests arrive at the same moment. Each one misses (amber, at App 1 cache: “MISS ×{count}”, counting up to 50), and each one runs the same query (amber, at the Products DB: “50 same queries”). The pages come back late (amber, at Kai's browser: “slow: waited on DB”).
   - _Beginner:_ The jar runs out just as fifty orders come in, and the cook sends fifty helpers to the storeroom for the very same jar!
   - _Advanced:_ **A thundering herd** (or dog piling): many requests miss the same key at once, and each runs the same query (AWS). Lifetimes can cause it when a popular key expires (AWS). With plain cache-aside, 50 requests at once on an empty key made 50 database calls _(tried out)_. Reverse Proxy Caching showed the same thing at the proxy.
   - _Example:_

     ```text
     key expires
     50 requests → MISS ×50
     DB queries  → 50
     ```

   - _Everyday example:_ fifty people each phoning for a taxi to the same street at the same moment.
   - _Terms:_ Thundering herd

2. **Wait for the same load.**
   - _Scene:_ App server 1 now keeps the load that's in progress in the cache (at App server 1: “share the pending load”). One query runs (at the Products DB: “1 query”), and all fifty get the answer (at App 1 cache: “1 load, 50 answers”).
   - _Beginner:_ Now the first helper goes to the storeroom, and everyone else waits for that helper to come back. One trip, fifty bowls.
   - _Advanced:_ **Cache the promise.** Store the pending load under the key, so later callers wait for the same promise. 50 at once made 1 database call _(tried out)_. **`lru-cache`'s `fetch()`** does this for you; calls for a key already being fetched resolve together (lru-cache docs), and 50 at once made 1 call _(tried out)_. **Delete it if it fails.** A rejected promise kept in the cache failed every later call, and deleting it on rejection let the next call load again _(tried out)_. **Also spread the lifetimes** with a little randomness, so popular keys don't all expire together, and warm the cache before new servers take traffic (AWS). Request Deduplication is the same idea for the browser's requests.
   - _Example:_

     ```text
     const loads = new Map();
     function load(key: string) {
       let p = loads.get(key);
       if (!p) {
         p = db.find(key);
         p.catch(() => loads.delete(key));
         loads.set(key, p);
       }
       return p;
     }
     ```

   - _Everyday example:_ one person goes out to buy pizza for the whole office.
   - _Terms:_ Request coalescing

---

## Components

### Kai's browser (client)

- **Purpose:**
  - _Beginner:_ Kai, ordering the Kettle soup.
  - _Advanced:_ a shopper; later a VIP with a cart. Every request it sends has already missed its own browser cache.
- **Technologies:** any modern browser.

### Mia's browser (client)

- **Purpose:**
  - _Beginner:_ Mia, ordering the same soup.
  - _Advanced:_ a second shopper, who shows whether data cached for someone else leaks to her.
- **Technologies:** any modern browser.

### Load balancer (gateway)

- **Purpose:**
  - _Beginner:_ the person at the counter, sending each order to one of the cooks.
  - _Advanced:_ spreads requests over the app servers, so two requests for the same thing can land on different servers, with different caches.
- **Technologies:** nginx, HAProxy, AWS Application Load Balancer, Envoy.

### App server 1 (service)

- **Purpose:**
  - _Beginner:_ a cook at their station.
  - _Advanced:_ the shop's app. Runs the cache code: look, load, store, delete on write.
- **Technologies:** Node.js, Next.js, Spring, ASP.NET Core, Django.

### App 1 cache (cache)

- **Purpose:**
  - _Beginner:_ the cook's own small fridge.
  - _Advanced:_ memory inside App server 1's process: a `Map`, or an LRU with a lifetime. Fast, but private to this server.
- **Technologies:** `lru-cache` (Node), Caffeine (Java), `IMemoryCache` (.NET), `functools.lru_cache` (Python).

### App server 2 (service)

- **Purpose:**
  - _Beginner:_ another cook, making the same dishes.
  - _Advanced:_ a second copy of the app, with its own cache. It doesn't see App server 1's cache.
- **Technologies:** the same as App server 1.

### App 2 cache (cache)

- **Purpose:**
  - _Beginner:_ the other cook's fridge.
  - _Advanced:_ App server 2's own in-process cache. It fills, expires and goes out of date separately.
- **Technologies:** the same as App 1 cache.

### Products DB (database)

- **Purpose:**
  - _Beginner:_ the big storeroom, a long walk away.
  - _Advanced:_ where the products really live. Every cache hit is a query it doesn't have to run, and checkout still reads from here.
- **Technologies:** PostgreSQL, MySQL.

## Glossary (all terms used above)

Application cache · Cache-aside · Cache invalidation · Cache key · Deep copy · Local cache · LRU eviction · Memoization · Negative caching · Pure function · Request coalescing · Request-scoped cache · Shared cache · Shared reference · Thundering herd · TTL · Write-through

## Review

1. **All the planned sources were downloaded** (after the first attempt was blocked, you allowed it). Chrome's old AppCache page has moved; web.dev's "Preparing for AppCache removal" was used. Points marked _(general)_: the definition and where the cache sits (step 1), a pure function's definition (step 3), the cost of N caches and a deploy emptying them, pub/sub for deletes, and two-level caches (step 6), why the shared-object bug is hard to find, and making new objects instead (first scenario). _Recommended: keep them._

2. **Illustrative values:** 50 ms per query, the price 100 and the sale price 80, 8% tax, `max: 1000`, the 5-minute lifetime, Kai's cart, `bus.publish`. The tryout's numbers (59 ms and 0 ms, 45 MB, 50 calls and 1) are real but from one run on one laptop, with a **simulated** database. _Recommended._

3. **The restaurant runs through all the steps:** the cooks are the app servers, each cook's small fridge is their cache, the storeroom is the database, the counter is the load balancer, the sticky note is memoization, the bell is a delete sent to every server. It's the same restaurant as Reverse Proxy Caching, where the warming shelf at the counter was the proxy cache. _Recommended._

4. **What trying things out confirmed** (Node 22, lru-cache 11.5.3, React 19.3): `MISS` then `HIT`; 3 calls and 2 runs; the impure function and object keys; LRU removing `b`; the lifetime; lru-cache refusing to start with no limit; 45 MB with a `Map`; delete after write in one process; two processes disagreeing until the lifetime ends, and agreeing with the delete sent to both; the shared object, `structuredClone` and `Object.freeze`; 50 calls versus 1 with a cached promise and with `fetch()`; the rejected promise; the cart key; `null` with `if (hit)` versus `has()`; React `cache()` per request and outside a render. _Recommended: use them as written, marked (tried out)._

5. **Each app's cache is its own part,** next to its server, though it's memory in the same process. The text says so in steps 1 and 6, and the app-to-cache wire is described as "inside the app", not a network call. _Recommended._

6. **Code is TypeScript,** with `db.find`, `db.update` and `bus` as stand-ins (illustrative). The `lru-cache` and React `cache` examples use their real APIs. _Recommended._

7. **Memoization in the UI is one bullet** (`useMemo`, step 3). `React.memo`, selectors and component memoization belong to categories 3 and 4. _Recommended._

8. **Step 8 covers React `cache()` and DataLoader,** with one line pointing to Request Deduplication, which is about the browser's requests. _Recommended._

9. **Boundaries:** In-Memory Caching gets Redis and Memcached as a shared store; Cache Invalidation and Cache Expiration get the depth; Distributed Caching gets clusters. Here they are one-line pointers. The HTML5 AppCache is one bullet in step 1. _Recommended._

10. **Not covered** (one line at most, or not at all): write-behind and read-through libraries, cache warming beyond one line, Russian-doll caching, semantic caching, Next.js's own data cache and `"use cache"` (still changing between versions), and cache metrics beyond the hit and miss counts. _Recommended._

## Changes made while building

- **The message to every server isn't drawn as a packet** (step 6). There is no message bus in the scene, so App server 1 and App server 2 each delete their own copy at the same moment, and the scene text and code say "over pub/sub".
- **In step 7, the fixed key is shown by App server 1 keeping Kai's cart under `cart:kai`** before Mia asks again; Kai doesn't send a second request.
- **Every step frames all eight parts,** so the camera never jumps; parts a step doesn't use are dimmed (for example, only App server 1 and its cache in step 3).
- **The panel screenshots now cover all eight steps,** not six, so every Advanced bullet is checked for a second colon.
- **Two English Advanced bodies were reworded for the panel's "heading: body" layout:** step 2 now reads "Only what's asked for gets cached: that keeps the cache small", and step 8 reads "React's cache(): made for Server Components. React clears it…". The Sinhala already read well.
