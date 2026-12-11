# Module script: Cache Expiration, the use-by sticker

- **Status:** Script approved (2026-12-11, all ten review items) and built (2026-12-11), Phase 7.
- **Plan approved** 2026-12-11, with all eight decisions:
  - eight steps, and two scenarios: "The price that never changed" (from step 5) and "The product that isn't there" (from step 4);
  - the analogy: the restaurant's fridge, where every box has a use-by sticker;
  - seven parts: Kai's browser, CDN, App server, Products DB, and the shared cache drawn as three parts, one per product;
  - no engine change;
  - code in TypeScript with node-redis, plus short Redis commands. Nothing is added to the project's dependencies;
  - tryouts in scratch only. Redis isn't installed, so its behaviour comes from its docs;
  - one-line pointers, not lessons, for Stale-While-Revalidate, HTTP Cache-Control, Cache Invalidation, In-Memory Caching and Application Cache.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- Cache Invalidation was about _telling_ copies that something changed. This one is about _waiting_: how long a copy may live, and what really happens when its time is up. Same shop, same products (42 the Kettle, 43 the Mug, 44 the Toaster).
- **Fact check (2026-12-11)**, against sources saved in `.playwright-mcp/cx-facts/` (and `imc-facts/`, `ac-facts/`, `ci-facts/`, `cc-facts/`, `session-facts/` from earlier modules):
  - **Redis docs:** `TTL`, `EXPIRE` (how keys expire), `GETEX`, `INFO` and key eviction. **redis.conf:** the background sweep and the eviction settings.
  - **Microsoft docs:** in-memory caching in ASP.NET Core (sliding and absolute expiration). **lru-cache docs.**
  - **AWS:** Caching Best Practices. **Azure:** the Cache-Aside pattern. **Google docs:** negative caching in Cloud CDN.
  - **TanStack Query docs:** important defaults and caching. **OWASP:** session timeouts. **HTTP:** RFC 9111.
  - _(tried out)_ means checked here with **Node 22.23.4**: `.playwright-mcp/cx-tryout/sims.mjs` (simulations with a pretend clock, so they show what the rules do, not real timings) and `query.mjs` (the real `@tanstack/query-core`). No Redis, CDN or browser was run.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

## Changes made while building

No approved explanation was changed. These details weren't in the script:

- **Step 1** counts the Kettle's copy down in stages (300, 260, 220, 180, then 120, 60 and 1 second), because playback compresses time.
- **Step 5** shows four rounds of time passing. The Mug's clock drops to 240 seconds and jumps back to 300 at each read.
- **Step 7** plays twice: once with every cache starting its own clock, and once passing on the 12 seconds that are left. The copy's badge stays the same in between.
- **Step 8** shows LRU first, puts the Kettle back, and then shows LFU.
- **In Sinhala,** step 8's wardrobe example is about a special Vesak outfit, instead of a winter coat.

---

## Learning objectives

After this module, the learner can:

1. Explain what a lifetime (TTL) does, and what it doesn't promise.
2. Say when an expired copy really leaves memory.
3. Spot a write that wipes a copy's lifetime by accident.
4. Choose a lifetime from how wrong the copy may be.
5. Choose between a fixed and a sliding lifetime.
6. Stop lots of copies expiring together, and add up the lifetimes of stacked caches.
7. Tell expiry from eviction, and LRU from LFU.

## The running example

| Thing        | Value (illustrative)                                                                                                                                                                                                                     |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The copies   | `product:42` (the Kettle, 100), `product:43` (the Mug, 25) and `product:44` (the Toaster, 60), in one Redis server                                                                                                                       |
| The lifetime | five minutes (`EX 300`), unless a step says otherwise                                                                                                                                                                                    |
| The request  | `GET /api/products/42`, from Kai's page, through the CDN, to the app server. The CDN just passes requests on until step 7                                                                                                                |
| In the story | the cook is the app server, the boxes in the fridge are the copies, the use-by sticker is the lifetime, and the storeroom is the database. In step 7, the counter is the CDN, and the soup on Kai's table is the copy in Kai's open page |

## The scene

| Part           | Shape    | Label          | Shown  | Role                                               |
| -------------- | -------- | -------------- | ------ | -------------------------------------------------- |
| Kai's browser  | client   | Kai's browser  | always | A shopper, with a product's page open. Label below |
| CDN            | cache    | CDN            | always | Passes requests on. Keeps a copy only in step 7    |
| App server     | service  | App server     | always | The shop's app. Stores copies, and sets lifetimes  |
| Kettle's copy  | cache    | Kettle's copy  | always | `product:42` in the shared cache                   |
| Mug's copy     | cache    | Mug's copy     | always | `product:43` in the shared cache                   |
| Toaster's copy | cache    | Toaster's copy | always | `product:44` in the shared cache. Label below      |
| Products DB    | database | Products DB    | always | Where the products really live. Label below        |

**The three copies live in one Redis server.** They're drawn apart so each can show its own clock. The text says so in step 1 and in each part's details.

**Wires:** Kai's browser → CDN → App server; App server → each of the three copies; App server → Products DB.

**Layout** (look-dev screenshots: `.playwright-mcp/cx/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): Kai's browser, CDN, App server and the Mug's copy run left to right along the middle; the Kettle's copy is above right; the Toaster's copy is below right; the Products DB is below left. No wires cross and nothing overlaps.

**No engine change and no new shapes:** packets, statuses and badges. The countdown uses the number that badges can already show.

---

## Chapter 1: How a use-by date works

### Step 1. A use-by date

**Scene:** Kai asks for the Kettle. The app server reads it from the database, and stores a copy with a lifetime (at the Kettle's copy: “300 s left”). Two minutes later (at the Kettle's copy: “180 s left”), Kai asks again, and the copy answers (at the App server: “HIT: no trip”). Then time runs out (amber, at the Kettle's copy: “0 s left: expired”). The next request goes to the database (at the Products DB: “read again”), and a new lifetime starts (at the Kettle's copy: “a new 300 s”). The three copies live in one Redis server, drawn apart so you can see each clock.

#### Beginner

> When the cook puts soup in the fridge, a sticker goes on the box: "use by five past twelve". Until then, anyone who wants Kettle soup gets it straight from the fridge. After that? Nobody eats it. The cook fetches fresh soup from the storeroom, and sticks on a new sticker.

> **Like in real life:** a parking ticket. It's good until the time printed on it, and then you need a new one.

#### Advanced

> - **A lifetime (TTL)** says how long a copy may be used. `SET key value EX 300` sets one, and `TTL key` says how many seconds are left (Redis docs).
> - **It's a guess.** Nobody checks whether the real data has changed. A copy can be wrong before its time is up, or thrown away while it's still right (general).
> - **Without one, a key "will simply live forever"** (Redis docs). In `TTL`'s answer, -1 means no lifetime, and -2 means no such key.
> - **So set one nearly always.** AWS says every key needs one, except those you update on every write (AWS).

> **Example:**
>
> ```text
> SET product:42 '{…}' EX 300
> TTL product:42   → 300
>   (two minutes later)
> TTL product:42   → 180
>   (three more minutes)
> TTL product:42   → -2   it's gone
> ```

**Terms:** Time to live (TTL)

### Step 2. What happens at zero

**Scene:** all three copies run out (amber, at the Kettle's copy: “0 s left: expired”; at the Mug's copy: “expired, still here”; at the Toaster's copy: “this one too”). Kai asks for the Kettle, so Redis notices, and removes it (at the Kettle's copy: “touched: removed”). Nobody asks for the others. A sweep in the background finds the Mug's copy (at the Mug's copy: “swept away ✓”), and will find the Toaster's later (at the Toaster's copy: “not found yet”).

#### Beginner

> Does old soup vanish the very second its sticker says so? No! The box just sits there. There are two ways it goes. A cook reaches for it, reads the sticker, says "Yuck, too old!" and bins it. Or a helper walks past now and then, checks a few boxes, and bins the old ones. Either way, nobody ever eats it.

> **Like in real life:** old coupons in a drawer. They're no good any more, but they stay there until you reach for one, or have a tidy-up.

#### Advanced

> - **When it's touched (passive):** Redis removes an expired key when somebody asks for it (Redis docs). So you never get an expired value back.
> - **In the background (active):** it regularly tests a few random keys that have a lifetime, and deletes the expired ones (Redis docs). By default, it tries to keep expired keys below about 10% (redis.conf).
> - **So expired keys use memory for a while** (redis.conf).
> - **Other caches are lazier.** lru-cache removes an expired item only when it's next asked for, unless you set `ttlAutopurge` (lru-cache docs). ASP.NET Core's memory cache has no timer either: it scans when it's used (Microsoft docs).
> - **Redis goes by the clock.** It stores the time a key ends, so lifetimes run on even while Redis is off, and a wrong clock can end them early (Redis docs).

> **Example:**
>
> ```text
> 12:00:00  SET product:43 '{…}' EX 300
> 12:05:00  expired, still in memory
>           (a GET now returns nil)
> 12:05:02  a sweep finds it: removed
> ```

**Terms:** Passive expiration · Active expiration

### Step 3. What resets the clock

**Scene:** three changes, three different results. Storing the Kettle again with a lifetime starts a new one (at the Kettle's copy: “SET EX: a new 300 s”). Changing one field of the Mug's copy keeps the old clock running (at the Mug's copy: “HSET: still 120 s left”). And storing the Toaster without a lifetime wipes it off (red, at the Toaster's copy: “SET: no use-by ✗”).

#### Beginner

> A cook changes the soup in a box. What happens to the sticker? If it's a whole new box with a new sticker, you get five fresh minutes. If the cook just adds a pinch of salt, the old sticker stays on. But if the cook swaps the box and forgets the sticker… uh-oh! With no sticker, nobody will ever throw it out.

> **Like in real life:** moving leftovers into a new tub, and forgetting to copy the date across.

#### Advanced

> - **Replacing a value wipes its lifetime.** `SET` overwrites the key, and its lifetime goes too, unless the `SET` brings a new one (Redis docs).
> - **Changing part of it doesn't.** `HSET`, `INCR` and `LPUSH` leave the clock alone (Redis docs). The Mug is kept as a hash here, so `HSET` works.
> - **To keep the clock,** use `SET … KEEPTTL`. To give a key a new one, use `EXPIRE` (Redis docs).
> - **How to spot it:** `TTL` says -1. `INFO` shows `keys` and `expires` for each database, so if `expires` is smaller, some keys will live forever (Redis docs).

> **Example:**
>
> ```text
> SET product:42 '{…}' EX 300   → 300
> HSET product:43 price 20      → 120
> SET product:44 '{…}'          → -1 ✗
> SET product:44 '{…}' KEEPTTL  → kept
> ```

**Terms:** Volatile key

## Chapter 2: Choosing a lifetime

### Step 4. How long?

**Scene:** three lifetimes, for copies that are each read once a second (at the Kettle's copy: “10 s: 91% saved”; at the Mug's copy: “1 min: 98% saved”; at the Toaster's copy: “1 h: 99.97% saved”). Then the sale starts (at the Products DB: “sale: prices go down”), and every copy is wrong until its time is up (at the Kettle's copy: “wrong for ≤ 10 s”; at the Mug's copy: “wrong for ≤ 1 min”; red, at the Toaster's copy: “wrong for ≤ 1 hour ✗”).

#### Beginner

> What time should go on the sticker? Too soon, and the cooks run to the storeroom all day long. Too late, and people eat old soup. So ask: how bad is it if this is a bit old? Salt is fine for ages. Fish isn't!

> **Like in real life:** checking the weather. Every second is silly, and once a week is no use at all.

#### Advanced

> - **Start from how wrong it may be.** With one cache, the lifetime is the longest a copy can stay wrong (general; step 7 for more than one). A price might get a minute, a description an hour.
> - **Longer helps less and less.** At one read a second, 10 seconds already saves 91% of the trips, and a minute saves 98% _(tried out)_.
> - **Rarely read copies gain little.** At one read a minute, 10 seconds saves only 14% _(tried out)_.
> - **So even a few seconds helps a busy key.** AWS suggests 5 seconds around a query that's "getting hammered" (AWS).
> - **Then measure.** A low hit rate with a high `expired_keys` count may mean the lifetime is too short (Redis docs).

> **Example:**
>
> ```text
> one read a second, trips saved:
>   1 second     50%
>   10 seconds   91%
>   1 minute     98%
>   1 hour       99.97%
> saved = reads / (reads + 1)
>   (reads in one lifetime)
> ```

**Terms:** Hit rate · Staleness

### Step 5. Stored, or last used?

**Scene:** Kai keeps opening the Kettle and the Mug. The Kettle's clock runs down whatever happens (at the Kettle's copy: “fixed: 60 s left”). The Mug's starts again at every read (at the Mug's copy: “sliding: 300 s again”). The Toaster's slides too, but nobody opens it, so it runs out (at the Toaster's copy: “unused: gone”).

#### Beginner

> There are two kinds of sticker. One says "bin this at five past twelve", and that's that. The other is an egg timer: whenever someone takes a spoonful, you turn it over, and it starts again. It only runs out when nobody touches the box.

> **Like in real life:** a library book is due back on its date, however often you read it. A light with a motion sensor stays on as long as people keep walking past.

#### Advanced

> - **Fixed (absolute)** counts from when the copy was stored. Reading it changes nothing. `SET … EX` works like this (Redis docs).
> - **Sliding** starts again at each read. In Redis, `GETEX` reads a key and sets its lifetime in one command (Redis docs).
> - **They answer different questions.** Fixed asks, "Could this be out of date?" Sliding asks, "Is anyone still using this?" (general).
> - **Sliding suits sessions,** where OWASP wants an idle timeout and an absolute one too (OWASP).
> - **Sliding alone is risky for copies.** Such an item "is at risk of never expiring" (Microsoft docs). That's the scenario.

> **Example:**
>
> ```text
> # fixed: reading changes nothing
> GET product:42
> # sliding: reading starts it again
> GETEX product:43 EX 300
> ```

**Terms:** Absolute expiration · Sliding expiration

### Step 6. Not all at once

**Scene:** the shop restarts, and fills its cache in one go, so every copy has the same time left (at the Kettle's, Mug's and Toaster's copies: “300 s left”). Five minutes later, they all run out in the same second (amber, at all three: “0 s left: expired”), and the database is swamped (red, at the Products DB: “10,000 reads at once”). With a little randomness (at the App server: “adds a random bit”), each ends at its own time (at the Kettle's copy: “312 s left”; at the Mug's copy: “341 s left”; at the Toaster's copy: “327 s left”), and the database copes (at the Products DB: “about 200 a second ✓”).

#### Beginner

> The cook fills the whole fridge at twelve, and puts the same sticker on every box: five past twelve. And at five past twelve, everything is too old at once! All the cooks run to the storeroom together, and get stuck in the door. So write a slightly different time on each box.

> **Like in real life:** schools that let classes out to lunch a few minutes apart, so the queue never gets too long.

#### Advanced

> - **Copies stored together expire together:** after a restart, a deploy, or warming the cache (AWS; general).
> - **Add some randomness,** called jitter. AWS's example adds up to two minutes to an hour (AWS).
> - **The difference is huge.** Of 10,000 copies stored together, all 10,000 ended in one second. With up to a minute extra, no second had more than 199 _(tried out)_.
> - **One very popular copy** is a different problem: many requests miss it together. See Application Cache (one load, shared) and Stale-While-Revalidate (an old copy while it's refreshed).

> **Example:**
>
> ```text
> // 5 minutes, plus up to 1 more
> const extra = Math.random() * 60;
> const ttl = 300 + Math.floor(extra);
> await cache.set(key, json, {
>   expiration: {
>     type: "EX",
>     value: ttl,
>   },
> });
> ```

**Terms:** Jitter

## Chapter 3: In a real system

### Step 7. Lifetimes add up

**Scene:** the Kettle's copy is stored just before its price changes (at the Products DB: “price 100 → 80”), so it's old for its whole lifetime (amber, at the Kettle's copy: “old, for up to 300 s”). Just before that ends, the CDN takes a copy, with its own 60 seconds (amber, at the CDN: “+ 60 s”). Just before _that_ ends, Kai's page takes one, with 60 more (red, at Kai's browser: “+ 60 s: 7 min old ✗”). The fix: the app server says how much time is left (at the App server: “passes on time left”), so nothing starts again from the full time (at Kai's browser: “5 min old at most ✓”).

#### Beginner

> The soup sits in the fridge for five minutes. Just before it's too old, someone moves it to the counter, and puts on a new sticker: one more minute. Just before that runs out, it goes to Kai's table, with another new sticker: one more minute! Now it's seven minutes old, and every sticker said it was fine. So never write a new time. Copy the old one across.

> **Like in real life:** "The shop shuts in ten minutes!" If everyone who passes it on still says "ten minutes", the last person gets there too late.

#### Advanced

> - **Each cache starts its own clock,** so in the worst case the lifetimes add up: 300 + 60 + 60 seconds (general; about 7 minutes when _tried out_).
> - **HTTP caches avoid this.** They send an `Age` header, and the next cache takes that off the lifetime (RFC 9111). Redis and the page's memory aren't HTTP caches.
> - **So pass on the time left.** Ask Redis with `TTL`, and send that as the `max-age`, never more (general). The page can take its lifetime from the same number. The worst case was 5 minutes again _(tried out)_.
> - **In the page, there are two clocks.** In TanStack Query, `staleTime` is how long an answer is trusted (0 by default), and `gcTime` is how long it's kept once nothing on screen uses it (5 minutes by default) (TanStack docs).
> - **`staleTime` isn't an alarm.** A page left open doesn't refetch when it ends _(tried out)_. It waits for a focus, a mount or a reconnect (TanStack docs; Cache Invalidation, step 8).

> **Example:**
>
> ```text
> shared cache    300 s
> CDN            + 60 s
> Kai's page     + 60 s
> worst case      420 s = 7 minutes
>
> TTL product:42 → 12
> Cache-Control: max-age=12
> ```

**Terms:** staleTime · gcTime

### Step 8. Full before its time

**Scene:** the cache is full, and a new product needs room (at the App server: “full: one must go”). Nothing has expired. The Kettle is read most, but not just now (at the Kettle's copy: “900 reads, 2 min ago”); the Mug less (at the Mug's copy: “40 reads, 1 min ago”); the Toaster only once, but just now (at the Toaster's copy: “1 read, just now”). LRU removes the one used longest ago, which is everyone's favourite (red, at the Kettle's copy: “LRU: this one goes ✗”). LFU removes the one used least often (at the Toaster's copy: “LFU: this one goes ✓”).

#### Beginner

> The fridge is full, and a new box has to go in. Nothing is too old yet, but something has to go! Rule one: bin the box nobody has touched for the longest time. Rule two: bin the box that's hardly ever opened. Kettle soup is everybody's favourite, but nobody has had any for two minutes. Rule one would bin it!

> **Like in real life:** clearing out your wardrobe in summer. "Not worn lately" throws out your favourite winter coat. "Hardly ever worn" doesn't.

#### Advanced

> - **Expired** means its time was up. **Evicted** means there was no room. Redis counts them apart, as `expired_keys` and `evicted_keys` (Redis docs). So a lifetime is a maximum, not a promise (general).
> - **LRU** removes the least recently used, and `allkeys-lru` is "a good default option" (Redis docs). **LFU** removes the least often used.
> - **LRU can be fooled.** There was room for 100 copies. After a crawler read 1,000 pages once each, LRU had kept none of the 80 popular ones, and LFU all 80 _(tried out)_.
> - **LFU can hold a grudge.** It kept yesterday's favourites and got no hits on today's _(tried out)_. So Redis lets the counts fade (Redis docs).
> - **Read the numbers.** Lots of evictions: the wrong policy, or too little memory. Lots of expiries and few hits: lifetimes too short (Redis docs; general). More on memory limits in In-Memory Caching.

> **Example:**
>
> ```text
> INFO stats
>   keyspace_hits:9500
>   keyspace_misses:500   → 95% hits
>   expired_keys:480      time was up
>   evicted_keys:3        no room
> ```

**Terms:** Eviction · LRU · LFU

---

## Scenarios

### The price that never changed (branches from step 5)

This scenario has two steps.

1. **Every read starts it again.**
   - _Scene:_ the Kettle's copy has only a sliding lifetime, and someone reads it every 20 seconds (at the Kettle's copy: “sliding: 300 s again”). The price changes (at the Products DB: “price = 80”), but the copy never runs out (red, at the Kettle's copy: “a day later: still 100”), and Kai sees it (red, at Kai's browser: “sees 100 ✗”).
   - _Beginner:_ Everybody loves Kettle soup. Each time someone takes a spoonful, the egg timer gets turned over, so it never runs out. Tomorrow, it's still yesterday's soup. The most popular soup is the oldest soup!
   - _Advanced:_ **The busier the key, the older the copy.** Only quiet keys ever expire (general). **Nothing looks wrong:** there are no errors, and the hit rate is superb (general). **It really never ends:** read every 20 seconds for a day, the copy was loaded once and never saw the new price _(tried out)_.
   - _Example:_

     ```text
     12:00:00  GETEX … EX 300  → 100
     12:00:20  GETEX … EX 300  → 100
     (4,320 reads a day)
     the clock never gets below 280
     ```

   - _Everyday example:_ hitting snooze every time the alarm rings, so you never get up.
   - _Terms:_ Sliding expiration · Staleness

2. **A sliding lifetime with an end.**
   - _Scene:_ now the copy may slide, but only up to an hour (at the Kettle's copy: “1 hour at most”). When the hour is up (amber, at the Kettle's copy: “1 hour: time’s up”), the next read loads the new price (at the Products DB: “loads 80”), and Kai sees it (at Kai's browser: “sees 80 ✓”).
   - _Beginner:_ Put two stickers on the box: the egg timer, and one that says "bin this at one o'clock, whatever happens".
   - _Advanced:_ **Set both.** A fixed limit "sets an upper bound on how long the item can be cached" (Microsoft docs). With a limit of an hour, the new price was seen after an hour _(tried out)_. **Redis has no single command for both,** so store the end time in the copy, and never slide past it (general). **Simpler still:** use a fixed lifetime for copies, and keep sliding for sessions (general).
   - _Example:_

     ```text
     // the copy remembers when to end
     const left = copy.endsAt - now;
     if (left <= 0) return load();
     const ttl = Math.min(300, left);
     ```

   - _Everyday example:_ a parking meter you can keep topping up, but never past two hours.
   - _Terms:_ Absolute expiration

### The product that isn't there (branches from step 4)

This scenario has two steps.

1. **Every lookup is a miss.**
   - _Scene:_ the shop has stopped selling the Mug, but old links still point to it. There's no copy (amber, at the Mug's copy: “nothing here: MISS”), and it isn't in the database either, so every request makes the whole trip (red, at the Products DB: “600 reads for nothing”). Kai gets nothing (at Kai's browser: “404 Not Found”).
   - _Beginner:_ "Mug soup, please!" It's not in the fridge, so the cook runs to the storeroom. It's not there either: it's off the menu. "Sorry!" Then the next customer wants Mug soup, and the cook runs again. And again. All day, for nothing.
   - _Advanced:_ **A "no" is never stored.** Look-then-load code usually keeps only what it finds; Azure's sample skips empty values on purpose (Azure). **So it never becomes a hit:** at ten lookups a second, that's 600 database reads a minute _(tried out)_. **Anyone can cause it:** broken links, or bots guessing ids. It's called cache penetration (general).
   - _Example:_

     ```text
     const p = await db.find(id); // null
     if (p) await cache.set(key, json);
     return p; // nothing was stored
     ```

   - _Everyday example:_ walking to the letterbox every five minutes on a Sunday.
   - _Terms:_ Cache penetration

2. **Remember the "no".**
   - _Scene:_ now the app server stores the "no" too, but not for long (at the Mug's copy: “no Mug, for 30 s”). The database is hardly asked (at the Products DB: “2 reads a minute ✓”), and Kai still gets a quick answer (at Kai's browser: “404, but quick ✓”).
   - _Beginner:_ The cook puts an empty box in the fridge, with a note: "No Mug soup. Ask again soon." Now nobody has to run.
   - _Advanced:_ **Negative caching** stores the "no" as a value of its own, so it can't be mistaken for a miss (general). **Keep it short:** if the Mug comes back, the "no" is wrong. 30 seconds turned 600 reads a minute into 2 _(tried out)_. **CDNs do it too:** Google's Cloud CDN has a default of two minutes for a 404 (Google docs). **Made-up ids still get through,** because each one is new. Check ids first, and limit requests (general; Rate Limiting).
   - _Example:_

     ```text
     const p = await db.find(id);
     const json = JSON.stringify(p);
     // null is stored too, as "null"
     const value = p ? 300 : 30;
     await cache.set(key, json, {
       expiration: { type: "EX", value },
     });
     ```

   - _Everyday example:_ a "Sold out" sign in the shop window, taken down every evening.
   - _Terms:_ Negative caching

---

## Components

### Kai's browser (client)

- **Purpose:**
  - _Beginner:_ Kai, who'd like some soup.
  - _Advanced:_ a shopper with a product's page open. In step 7, the page keeps a copy in its own memory, with its own lifetime.
- **Technologies:** any modern browser.

### CDN (cache)

- **Purpose:**
  - _Beginner:_ the counter at the front, where soup can wait for a minute.
  - _Advanced:_ passes requests on to the app server. In step 7 it keeps a copy too, for as long as `Cache-Control` says.
- **Technologies:** Cloudflare, Fastly, Amazon CloudFront, Google Cloud CDN.

### App server (service)

- **Purpose:**
  - _Beginner:_ the cook, who writes the stickers.
  - _Advanced:_ loads the copies, and chooses every lifetime. Redis only does what it's told.
- **Technologies:** Node.js with node-redis, Spring, ASP.NET Core, Django.

### Kettle's copy, Mug's copy, Toaster's copy (cache)

- **Purpose:**
  - _Beginner:_ a box of soup in the fridge, with its own sticker.
  - _Advanced:_ one key in the shared Redis server, with its own clock. The three are drawn apart, but they share one server and its memory.
- **Technologies:** Redis, Valkey, Memcached.
- **What each shows:** the Kettle is the popular one; the Mug is the one that slides, and goes off sale; the Toaster is the one hardly anybody reads.

### Products DB (database)

- **Purpose:**
  - _Beginner:_ the storeroom, where the soup really comes from.
  - _Advanced:_ where the products really live. Every expired copy costs it a read, so lifetimes decide how busy it is.
- **Technologies:** PostgreSQL, MySQL.

## Glossary (all terms used above)

Absolute expiration · Active expiration · Cache penetration · Eviction · gcTime · Hit rate · Jitter · LFU · LRU · Negative caching · Passive expiration · Sliding expiration · Staleness · staleTime · Time to live (TTL) · Volatile key

## Review

1. **Sources.** All six new docs were downloaded. Points marked _(general)_: a lifetime being a guess and a maximum (steps 1 and 8), the two questions behind fixed and sliding (step 5), lifetimes adding up and passing on the time left (step 7), and parts of both scenarios. _Recommended: keep them._

2. **Illustrative values:** the prices, the lifetimes, the read counts in step 8, the `INFO` numbers and the CDN's 60 seconds. `db.find`, `load` and `cache` are stand-ins. _Recommended._

3. **Percentages come from a simple model** (steps 4 and 8): random reads at a steady rate, and exact LRU and LFU, where Redis's are approximate. _Recommended: keep them, marked "tried out"._

4. **The three copies in one Redis server** are drawn as three parts. Step 1 and each part's details say so, so they aren't mistaken for Distributed Caching's three servers. _Recommended._

5. **The CDN only passes requests on until step 7.** Otherwise it would answer Kai itself, and the copies' clocks would never matter. Its part details say so. _Recommended._

6. **"The product that isn't there" uses the Mug,** taken off sale, instead of an unknown product. It gives the missing product a place in the scene. _Recommended._

7. **Step 5's example and "The price that never changed" use raw Redis commands,** because one `GETEX` shows the whole idea. The TypeScript examples use node-redis's current `expiration` option. _Recommended._

8. **Step 7 carries the front-end part** (`staleTime` and `gcTime`), so it's the longest step. It stays in one step because it's the same idea: every cache has its own clock. _Recommended._

9. **Boundaries:** In-Memory Caching has memory limits and the eviction settings; Application Cache has the stampede on one key; Stale-While-Revalidate has refreshing in the background; HTTP Cache-Control has `max-age` and `Age`; Cache Invalidation has clearing on a change. _Recommended._

10. **Not covered** (one line at most, or not at all): refreshing early at random (XFetch), per-field lifetimes in Redis hashes, `EXPIRE`'s `NX`, `XX`, `GT` and `LT` options, Redis's `allkeys-lrm` policy, W-TinyLFU, how Memcached splits its LRU, and bloom filters against made-up ids. _Recommended._
