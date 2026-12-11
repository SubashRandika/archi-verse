# Module script: Distributed Caching, a row of walk-in fridges

- **Status:** Script approved (2026-12-11, all ten review items) and built (2026-12-11), Phase 7.
- **Plan approved** 2026-12-11, with all eight decisions:
  - the meaning: one cache spread over many servers, with Redis Cluster as the main example and Memcached's client-side hashing as the contrast;
  - the analogy: several walk-in fridges and a chart on the wall, in the same restaurant as the last three modules;
  - eight parts: Kai's browser, App server, Cache A, Cache B, Cache C, Cache D, one cache's replica and Products DB;
  - eight steps;
  - two scenarios: "The hot key" (from step 4) and "No spare fridge" (from step 7);
  - code examples in TypeScript with node-redis's cluster client;
  - a tryout of the hashing maths only, in Node, with no Redis server. Redis's behaviour comes from the docs;
  - one-line pointers, not lessons, for Sharding, Replication, CAP Theorem, Eventual Consistency, Cache Invalidation and Cache Expiration.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- It's the seventh module of category 9 (Caching Architecture). In-Memory Caching ended with one shared cache server. This module is what happens when one isn't enough. Same shop, same product (product 42, the Kettle).
- **Fact check (2026-12-11)**, against sources saved in `.playwright-mcp/dc-facts/`:
  - **Redis docs:** the Redis Cluster specification, scaling, replication, Sentinel, `WAIT`, `HOTKEYS` and redis-cli; the default `redis.conf`; and `cluster.c` from Redis's source, for the exact error messages.
  - **node-redis 6.4.0:** the clustering guide, read at the `redis@6.4.0` tag.
  - **AWS ElastiCache:** "Configuring your ElastiCache client for efficient load balancing (Memcached)", with the numbers for consistent hashing. **Memcached docs:** the overview.
  - **Azure:** caching guidance (saved for In-Memory Caching, in `.playwright-mcp/imc-facts/`).
  - _(tried out)_ means calculated here with **Node 22.23.4**: `.playwright-mcp/dc-tryout/hashing.mjs` (results in `hashing.log`). It's real hashing over 100,000 keys, and its CRC16 matches the specification's test value, but no Redis server was run.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

---

## Learning objectives

After this module, the learner can:

1. Say why one cache server runs out: memory, traffic, and being a single point of failure.
2. Explain how every app server finds the same key on the same cache server.
3. Say why adding a server can empty most of the cache, and how consistent hashing or hash slots prevent it.
4. Describe how Redis Cluster routes a request, and why some multi-key commands fail.
5. Explain replicas and failover, and what can still be lost.
6. Spot a hot key and a missing replica, and fix both.

## The running example

| Thing        | Value (illustrative, except the slots)                                                                                                               |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| The shop     | the same shop: app servers (one is drawn), a cache spread over several Redis servers, and a products database                                        |
| The keys     | `product:42` (the Kettle), `product:43` (the Mug), `product:44` (the Toaster), each with a 5-minute lifetime                                         |
| The slots    | real ones: `product:42` is in slot 12456 (Cache C), `product:43` in 8329 (Cache B), `product:44` in 4206 (Cache A)                                   |
| The ranges   | Cache A has slots 0–5460, Cache B 5461–10922 and Cache C 10923–16383. From step 5, Cache D takes a quarter of them, including 7500–8864 from Cache B |
| The price    | 100. A sale later sets it to 80                                                                                                                      |
| In the story | the cooks are the app servers, the walk-in fridges are the cache servers, the chart on the wall is the slot map, the storeroom is the database       |

## The scene

| Part            | Shape    | Label           | Shown  | Role                                                            |
| --------------- | -------- | --------------- | ------ | --------------------------------------------------------------- |
| Kai's browser   | client   | Kai's browser   | always | A shopper                                                       |
| App server      | service  | App server      | always | The shop's app. Works out which cache server to ask             |
| Cache A         | cache    | Cache A         | always | A Redis server with the first third of the keys                 |
| Cache B         | cache    | Cache B         | always | The second third                                                |
| Cache C         | cache    | Cache C         | always | The last third, including the Kettle. Label below               |
| Cache D         | cache    | Cache D         | always | Added in step 3. Dimmed when a step doesn't use it. Label below |
| Cache C replica | cache    | Cache C replica | always | A copy of Cache C, from step 7. Dimmed before that              |
| Products DB     | database | Products DB     | always | Where the products really live. Label below                     |

**Wires:** all drawn: Kai's browser → App server; App server → each of the four caches and the replica; Cache C → its replica; App server → Products DB.

**One app server stands for all of them.** They all do the same sum and read the same chart, so they all pick the same cache server. The text says so in step 2.

**The replica belongs to Cache C,** not Cache A as the plan said, because the Kettle's real slot is on Cache C.

**Layout** (look-dev screenshots: `.playwright-mcp/dc/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): Kai's browser on the left; the App server to its right, with the Products DB below it; the four caches in an arc on the right, A at the top and D at the bottom; the replica on the far right. No wires cross and nothing overlaps, in either theme.

**No engine change and no new shapes:** packets, statuses and badges.

---

## Chapter 1: Splitting the fridge

### Step 1. One fridge isn't enough

**Scene:** every read goes to one cache server, and it's overwhelmed (amber, at Cache A: “full, and busy”). Then the keys are split over three servers (at Cache A: “1/3 of the keys”; at Cache B: “another 1/3”; at Cache C: “the last 1/3”).

#### Beginner

> The restaurant got famous! The one big walk-in fridge is packed full, and there's a queue of cooks at its door. So the restaurant builds two more. Now there are three fridges, and each one holds some of the boxes. More room, and three doors instead of one.

> **Like in real life:** a supermarket that opens more checkouts when the queue gets too long.

#### Advanced

> - **One server runs out of three things:** memory, the traffic it can answer, and luck. It's a single point of failure (general).
> - **A distributed cache** splits the keys over several servers. Each key lives on one of them, which is called sharding (Redis docs). More in Sharding.
> - **It adds up:** a Redis Cluster with N servers can be expected to perform like one server "multiplied by N" (Redis Cluster spec).
> - **A bigger server helps for a while,** but it's still one server, and one day the biggest isn't big enough (general).

> **Example:**
>
> ```text
> keys to cache: 30 GB
> 1 server of 16 GB:   ✗ doesn't fit
> 3 servers of 16 GB:  ✓ 10 GB each
> ```

**Terms:** Distributed cache · Sharding

### Step 2. Which fridge?

**Scene:** Kai asks for the Kettle. The app server does a small sum on the key (at the App server: “hash(product:42) → C”) and goes straight to Cache C (at Cache C: “the Kettle: HIT”). Another page needs the Toaster, and the same sum points somewhere else (at Cache A: “the Toaster: HIT”).

#### Beginner

> Three fridges! How does a cook know which one to open? There's a secret rule: do a little sum with the letters on the label. The sum for "Kettle" always comes out as fridge C. Every cook knows the rule, so nobody ever has to ask, and nobody has to look in all three.

> **Like in real life:** school lockers given out by the first letter of your name. Anyone who knows your name can find your locker.

#### Advanced

> - **A hash function** turns a key into a number, and always the same number for the same key (general).
> - **The simplest rule** is `hash(key) mod n`, where `n` is the number of servers (AWS).
> - **Nobody keeps a list.** Every app server does the same sum and gets the same answer (general).
> - **With Memcached, this is all there is:** the client picks the server, and the servers "are unaware of each other" (Memcached docs).
> - **The keys spread evenly.** 100,000 product keys over three servers came out as 33.3%, 33.4% and 33.3% _(tried out, with Redis's own hash)_.

> **Example:**
>
> ```text
> const nodes = [cacheA, cacheB, …];
> const i = hash(key) % nodes.length;
> const p = await nodes[i].get(key);
> ```

**Terms:** Hash function

### Step 3. Adding a fridge

**Scene:** the sale is coming, so a fourth server joins (at Cache D: “new, and empty”). With the simple rule, almost every key now belongs somewhere else (amber, at the App server: “% 4: 75% of keys move”), and the database gets the misses (amber, at the Products DB: “a flood of misses”). A better rule moves only what it must (at the App server: “better: only 25% move”; at Cache D: “takes its 1/4”).

#### Beginner

> The restaurant buys a fourth fridge. But now the secret sum comes out different for almost everything! The cooks open fridge A for the soup, and it isn't there any more, so back to the storeroom they run. What a mess. A better rule: the new fridge takes a few boxes from each of the others, and everything else stays where it was.

> **Like in real life:** when a new pupil joins the class, you don't make everyone change seats. A few people shuffle up, and that's it.

#### Advanced

> - **`hash(key) mod n` breaks when `n` changes.** (n − 1)/n of the keys move: 75% when going from three servers to four (AWS). It came out as 75.0% _(tried out)_.
> - **It hurts at the worst time.** You add servers because you're busy, and the misses land on a database "which is already overloaded" (AWS).
> - **Consistent hashing** moves only about 1/n of the keys (AWS). Servers and keys sit around a ring, and each key belongs to the next server along, so a new server only takes keys from its neighbours (general). 24.5% moved, all of them to Cache D _(tried out)_.
> - **Check your client.** AWS recommends consistent hashing for Memcached, and some clients have it off by default (AWS).

> **Example:**
>
> ```text
> 3 → 4 servers, 100,000 keys
> hash mod n:         75.0% move
> consistent hashing: 24.5% move
> hash slots:         25.0% move
> ```

**Terms:** Consistent hashing

## Chapter 2: How Redis Cluster does it

### Step 4. 16,384 slots

**Scene:** back to three servers, this time as a Redis Cluster. Each one owns a range of numbered slots (at Cache A: “slots 0–5460”; at Cache B: “slots 5461–10922”; at Cache C: “slots 10923–16383”). The app server works out the Kettle's slot (at the App server: “product:42 → slot 12456”), sees on its map that Cache C has it, and asks there.

#### Beginner

> Now imagine 16,384 tiny numbered shelves, shared out between the fridges. The sum on the label gives a shelf number, and that never changes: the Kettle is always shelf 12456. A chart on the wall says which fridge has which shelves. If a new fridge comes, you move some shelves over, and fix the chart.

> **Like in real life:** house numbers and post vans. Your house number never changes, even when a different van takes over your street.

#### Advanced

> - **Two steps instead of one:** key → slot never changes, and slot → server can (Redis docs). Adding a server moves some slots to it, with no downtime (Redis docs).
> - **The sum:** `CRC16(key) mod 16384` (Redis Cluster spec). It isn't consistent hashing, "but a different form of sharding" (Redis docs).
> - **The client keeps the map** of slots to servers, so it normally asks the right server first time. There's no proxy in between (Redis Cluster spec).
> - **Real slots:** 42 is in 12456, 43 in 8329 and 44 in 4206, so these three live on three different servers _(tried out)_. Step 6 needs that.

> **Example:**
>
> ```text
> slot = CRC16(key) mod 16384
> product:44 →  4206 → Cache A
> product:43 →  8329 → Cache B
> product:42 → 12456 → Cache C
> ```

**Terms:** Hash slot · Redis Cluster

### Step 5. Asking the wrong one

**Scene:** some of Cache B's slots move to Cache D, and the Mug's slot is one of them (at Cache D: “slot 8329 lives here”). The app server's map is out of date, so it asks Cache B, which points the way (amber, at Cache B: “MOVED 8329 → D”). The app server fixes its map (at the App server: “map updated”) and asks Cache D (at Cache D: “the Mug: HIT”).

#### Beginner

> A cook opens fridge B for the Mug's box. "Not here any more," says a note on the shelf. "Shelf 8329 moved to fridge D!" The cook goes to fridge D, and fixes their copy of the chart, so next time they'll go straight there.

> **Like in real life:** a sign on a shop door that says "We've moved to number 12!"

#### Advanced

> - **`MOVED` is a signpost.** The server doesn't fetch the key for you. It answers with the slot and the right server, and the client asks again (Redis Cluster spec).
> - **Then the client refreshes its whole map,** because usually several slots moved at once (Redis Cluster spec).
> - **node-redis does this for you.** `createCluster` finds every server from a few `rootNodes`, and follows up to 16 redirects (node-redis docs).
> - **Nothing is lost:** moving a slot moves its keys too (Redis Cluster spec). While a slot is still on its way, a server may answer `ASK`, which means "ask there, just this once" (Redis Cluster spec).

> **Example:**
>
> ```text
> const cache = await createCluster({
>   rootNodes: [
>     { url: "redis://cache-a:6379" },
>     { url: "redis://cache-b:6379" },
>   ],
> })
>   .on("error", (e) => log.warn(e))
>   .connect();
> ```

**Terms:** Resharding · MOVED redirect

### Step 6. Keys that belong together

**Scene:** a page needs three products, so the app server asks for all three at once (at the App server: “MGET 42, 43, 44”). They live on three different servers, so Cache C refuses (red, at Cache C: “CROSSSLOT ✗”). Three separate requests, sent together, work fine (at the App server: “3 GETs, side by side”). Keys that share a tag do stay together (at Cache D: “{42}: one slot ✓”).

#### Beginner

> A cook wants the Kettle, the Mug and the Toaster boxes in one trip. But they're in three different fridges, so one trip to one fridge can't work! Instead, three helpers go at the same time. And for things that always go together, like a pot and its lid, you put the same sticker on both, so they're always in the same fridge.

> **Like in real life:** asking for shoes, bread and stamps in one shop. You can't, but three friends can each go to one.

#### Advanced

> - **One command, one slot.** If the keys are in different slots, Redis answers "CROSSSLOT Keys in request don't hash to the same slot" (Redis source). node-redis sends an `MGET` to the server of its first key (node-redis docs).
> - **For unrelated keys,** send one `GET` each, all at once. It takes about as long as one trip (general).
> - **Hash tags** keep related keys together: if a key has `{…}`, only that part is hashed (Redis Cluster spec). `product:{42}:info` and `product:{42}:reviews` are both in slot 8000 _(tried out)_.
> - **Don't tag everything the same.** It would all land on one server, which undoes the whole point (general).

> **Example:**
>
> ```text
> // ✗ different slots: CROSSSLOT
> await cache.mGet([
>   "product:42", "product:43",
> ]);
> // ✓ one GET each, all at once
> await Promise.all(
>   keys.map((k) => cache.get(k)),
> );
> // ✓ same tag, same slot
> await cache.mGet([
>   "product:{42}:info",
>   "product:{42}:reviews",
> ]);
> ```

**Terms:** Hash tag

## Chapter 3: When a fridge breaks

### Step 7. A spare copy

**Scene:** a replica keeps a copy of everything in Cache C (at the Cache C replica: “copies Cache C”). Cache C stops (red, at Cache C: “stopped ✗”). The other servers agree that it's gone (at Cache A: “C is gone: agreed”), and the replica takes over (at the Cache C replica: “in charge now ✓”). Kai's Kettle comes from there.

#### Beginner

> Next to fridge C stands a spare fridge, and a helper copies every box from C into it. One day fridge C breaks! The other fridges take a vote: "Is C really broken?" "Yes!" So the spare takes over, and the cooks hardly notice.

> **Like in real life:** an understudy in a play, who has learnt all the lines and steps in when the actor is ill.

#### Advanced

> - **A replica** copies its primary all the time. The Redis docs call the primary the "master" (Redis docs).
> - **Failover:** when most of the primaries can't reach one for the node timeout (15 seconds by default), one of its replicas is elected to replace it, usually within another second or two (redis.conf; Redis Cluster spec).
> - **Until then, those keys can't be read.** By default, the other servers may refuse for a moment too (redis.conf; the scenario "No spare fridge"). Treat it like any cache failure, with a fallback to the database (In-Memory Caching).
> - **It takes a vote,** so you need at least three primaries. Redis recommends six servers: three primaries with a replica each (Redis docs).
> - **Without Redis Cluster,** Redis Sentinel does the same job (Redis docs). More in Replication.

> **Example:**
>
> ```text
> # redis.conf, on all six servers
> cluster-enabled yes
> cluster-node-timeout 15000
> # 3 primaries + 3 replicas
> ```

**Terms:** Replica · Failover

### Step 8. What you can still lose

**Scene:** the sale starts. The app server writes the new price (at the Products DB: “price = 80”) and deletes the old copy (at Cache C: “DEL: OK”). Then Cache C stops before its replica hears about it (red, at Cache C: “stopped ✗”). The replica takes over with the old copy (amber, at the Cache C replica: “still has 100”), and Kai sees it (amber, at Kai's browser: “100, until TTL ends”).

#### Beginner

> A cook throws the old soup out of fridge C. But before the helper can throw it out of the spare fridge too, fridge C breaks! The spare takes over, and it still has the old soup. Luckily every box has a "use by" sticker, so the old soup doesn't stay for long.

> **Like in real life:** taking a photo of the whiteboard just before someone corrects it. Your photo still shows the mistake.

#### Advanced

> - **Copying happens afterwards.** The primary says OK first, and tells its replicas next. If it crashes in between, the change is gone, even though it was confirmed (Redis docs).
> - **For a cache, that's usually fine:** the real data is in the database, and the lifetime limits how long an old copy lasts (general). So always set one.
> - **`WAIT`** makes a loss less likely, by waiting for replicas to confirm. It doesn't make it impossible (Redis docs).
> - **A network split can lose changes too:** a primary that's cut off from the rest may keep saying OK until the node timeout (Redis Cluster spec). More in CAP Theorem and Eventual Consistency.

> **Example:**
>
> ```text
> app → C:  DEL product:42
> C → app:  OK
>           C crashes here ✗
> replica:  product:42 = 100 (old)
> EX 300:   gone within 5 minutes
> ```

**Terms:** Asynchronous replication

---

## Scenarios

### The hot key (branches from step 4)

This scenario has two steps.

1. **Everyone wants the Kettle.**
   - _Scene:_ the Kettle is on TV, and every request is for the same key (at Kai's browser: “the Kettle’s on TV!”). They all go to Cache C (red, at Cache C: “all for product:42”), while the other servers have nothing to do (at Cache A: “idle”; at Cache B: “idle”; at Cache D: “idle too”).
   - _Beginner:_ Suddenly everybody wants Kettle soup. There are four fridges, but the Kettle box is only in fridge C! So there's a huge queue at C, and nobody at the others. Buying a fifth fridge won't help one bit.
   - _Advanced:_ **One key lives on one server,** so all of its traffic goes there (Redis Cluster spec). **Adding servers doesn't help,** because splitting the keys can't split one key (general). **How to spot one:** Redis 8.6 and later have `HOTKEYS`, which tracks keys by CPU time and network use (Redis docs). On any version, one busy server next to idle ones is the clue (general).
   - _Example:_

     ```text
     product:42 → slot 12456 → Cache C
     Cache C:     all of the rush ✗
     Caches A, B, D: idle
     ```

   - _Everyday example:_ a theme park with ten rides, and everyone queuing for the new one.
   - _Terms:_ Hot key

2. **Share the rush.**
   - _Scene:_ each app server now keeps its own copy of the Kettle for one second (at the App server: “own copy, for 1 s”), so Cache C is hardly asked (at Cache C: “calm again ✓”). Its replica can answer some reads too (at the Cache C replica: “answers reads too”).
   - _Beginner:_ Each cook now keeps a little pot of Kettle soup at their own station. They only go to fridge C when the pot is empty, so the queue disappears. And the spare fridge opens its door too.
   - _Advanced:_ **A tiny local cache** in each app, checked first, with a lifetime of a second or so (Azure; general). It's the small fridge from Application Cache, back again. **Read from replicas:** `useReplicas: true` spreads reads over replicas too (node-redis docs), if slightly old data is all right (Redis Cluster spec). **Or keep several copies** under different keys, and read one at random. `product:42:1`, `:2` and `:3` land on Caches C, A and B _(tried out)_. A change must then delete every copy (general).
   - _Example:_

     ```text
     // checked before the shared cache
     const local = new LRUCache({
       max: 100,
       ttl: 1000, // one second
     });
     // and read from replicas too
     createCluster({
       rootNodes,
       useReplicas: true,
     });
     ```

   - _Everyday example:_ a teacher who hands out copies of the page, instead of everyone crowding round one book.
   - _Terms:_ Local cache

### No spare fridge (branches from step 7)

This scenario has two steps.

1. **One breaks, and all of them stop.**
   - _Scene:_ this cluster was set up with no replicas. Cache C stops (red, at Cache C: “stopped, no replica”). The app server asks Cache A for the Toaster, which is still there, but Cache A refuses (red, at Cache A: “CLUSTERDOWN ✗”). So does Cache B (red, at Cache B: “CLUSTERDOWN too ✗”), and Kai's page fails (red, at Kai's browser: “page failed ✗”).
   - _Beginner:_ Fridge C breaks, and there's no spare. But then something silly happens: fridges A and B lock their doors too! "If one of us is broken, nobody gets anything!" The Toaster box is right there, and no one can have it.
   - _Advanced:_ **It's the default.** If even one slot has no server, the whole Redis Cluster stops accepting queries (redis.conf, `cluster-require-full-coverage yes`). The error is "CLUSTERDOWN The cluster is down" (Redis source). **It makes sense for a database,** where half an answer can be worse than none, but it's harsh for a cache (general). **Memcached is different:** its servers don't know about each other, so the rest carry on (Memcached docs; general).
   - _Example:_

     ```text
     Cache C down, no replica
     GET product:44   (on Cache A)
     → CLUSTERDOWN The cluster is down
     ```

   - _Everyday example:_ one broken light on an old string of fairy lights, and the whole string goes dark.
   - _Terms:_ Full coverage

2. **Keep going with what's left.**
   - _Scene:_ the setting is changed, so the other servers keep answering (at Cache A: “still answering ✓”; at Cache B: “here too ✓”). Only Cache C's keys go to the database (amber, at the Products DB: “1/3 of the reads”). Kai's page loads (at Kai's browser: “page loads ✓”).
   - _Beginner:_ New rule: if one fridge breaks, the others stay open. For the boxes that were in C, the cooks walk to the storeroom. It's slower for some soups, but everyone gets to eat.
   - _Advanced:_ **`cluster-require-full-coverage no`** keeps the covered slots working (redis.conf). **Or just for reads:** `cluster-allow-reads-when-down yes`, where redis.conf gives a cache as an example (redis.conf). **In the app, treat the error as a miss** and read the database (Azure; In-Memory Caching). Cache C held 33.3% of the keys, so the database must cope with that share _(tried out)_. **Better still, add replicas,** so it rarely comes to this (Redis docs).
   - _Example:_

     ```text
     # redis.conf
     cluster-require-full-coverage no
     # and, better, a replica for each
     ```

   - _Everyday example:_ modern fairy lights, where one broken bulb goes dark and the rest keep shining.
   - _Terms:_ Fallback

---

## Components

### Kai's browser (client)

- **Purpose:**
  - _Beginner:_ Kai, ordering the Kettle soup.
  - _Advanced:_ a shopper. It talks to the app server, and never knows how many caches there are.
- **Technologies:** any modern browser.

### App server (service)

- **Purpose:**
  - _Beginner:_ a cook, with the chart of fridges on the wall.
  - _Advanced:_ the shop's app, standing for all of its copies. Its cluster client works out each key's slot, keeps the map of slots to servers, and follows redirects.
- **Technologies:** Node.js with node-redis's `createCluster`; cluster clients exist for most languages.

### Cache A (cache)

- **Purpose:**
  - _Beginner:_ the first walk-in fridge.
  - _Advanced:_ a primary with slots 0–5460, about a third of the keys. It also votes when another primary disappears.
- **Technologies:** Redis Cluster, Valkey Cluster, Memcached; managed services such as Amazon ElastiCache and Azure Managed Redis.

### Cache B (cache)

- **Purpose:**
  - _Beginner:_ the second walk-in fridge.
  - _Advanced:_ a primary with slots 5461–10922, until some of them move to Cache D.
- **Technologies:** the same as Cache A.

### Cache C (cache)

- **Purpose:**
  - _Beginner:_ the third walk-in fridge, where the Kettle lives.
  - _Advanced:_ a primary with slots 10923–16383, including the Kettle's. It's the one that gets the rush, and the one that breaks.
- **Technologies:** the same as Cache A.

### Cache D (cache)

- **Purpose:**
  - _Beginner:_ the new fridge.
  - _Advanced:_ a primary added later. It starts empty, and takes a quarter of the slots from the others.
- **Technologies:** the same as Cache A.

### Cache C replica (cache)

- **Purpose:**
  - _Beginner:_ the spare fridge that copies fridge C.
  - _Advanced:_ a replica of Cache C. It copies every change a moment later, can answer reads, and takes over if Cache C disappears.
- **Technologies:** the same as Cache A.

### Products DB (database)

- **Purpose:**
  - _Beginner:_ the big storeroom, a long walk away.
  - _Advanced:_ where the products really live. It gets the misses when keys move, and the share of reads a broken server used to answer.
- **Technologies:** PostgreSQL, MySQL.

## Glossary (all terms used above)

Asynchronous replication · Consistent hashing · Distributed cache · Failover · Fallback · Full coverage · Hash function · Hash slot · Hash tag · Hot key · Local cache · MOVED redirect · Redis Cluster · Replica · Resharding · Sharding

## Review

1. **Sources.** All the approved docs were downloaded. The exact `CROSSSLOT` and `CLUSTERDOWN` messages come from Redis's source code, because the docs don't quote them. AWS's pages didn't cover hot keys, so that scenario uses Redis's docs, the Redis Cluster spec and points marked _(general)_. Other _(general)_ points: what runs out on one server (step 1), what a hash function is (step 2), how the ring works (step 3), sending `GET`s together and over-tagging (step 6), and why loss is usually fine for a cache (step 8). _Recommended: keep them._

2. **Illustrative values:** 30 GB and 16 GB, the slots Cache D takes (an operator can pick any), the price 100 and 80, the 5-minute and 1-second lifetimes, and the server addresses. The slots, the percentages and which server each key lands on are real. _Recommended._

3. **The replica belongs to Cache C,** a change from the plan (Cache A), because the Kettle's real slot is on Cache C. _Recommended._

4. **The restaurant runs through all the steps:** the cooks are the app servers, the fridges are the cache servers, the little sum is the hash, the numbered shelves are slots, the chart on the wall is the slot map, the spare fridge is the replica. _Recommended._

5. **"Primary" instead of "master".** The module says "primary", and step 7 mentions once that the Redis docs say "master". _Recommended._

6. **What was tried out and what wasn't.** The hashing numbers were calculated here. Redirects, failover and the `CLUSTERDOWN` behaviour come from the docs and the source, and no cluster was run. _Recommended._

7. **Code:** node-redis 6.4's `createCluster`, with `rootNodes`, `useReplicas`, `get` and `mGet`. `hash`, `cacheA` and `log` are stand-ins. `LRUCache` is lru-cache's real API, as in Application Cache. _Recommended._

8. **One app server** stands for all of them, so this scene has no load balancer. Step 2 says why that's enough. _Recommended._

9. **Boundaries:** Sharding, Replication, CAP Theorem and Eventual Consistency keep their depth, and get one pointer each. The local cache and falling back to the database point back to Application Cache and In-Memory Caching. _Recommended._

10. **Not covered** (one line at most, or not at all): gossip and the cluster bus, how elections work in detail, configuration epochs, replica migration, `ASK` beyond one line, Sentinel beyond one line, multi-region caches, proxies such as Twemproxy and Envoy, rendezvous and jump hashing, and running or resizing a cluster with `redis-cli`. The plan promised one line on multi-region caches; I left it out, because nothing in the steps leads to it. _Recommended._

## Changes made while building

- **Added to step 7:** during a failover, the other servers may refuse requests for a moment too. The approved text said only Cache C's keys were affected, but with the default settings a Redis Cluster stops while any slot has no server, which is what the second scenario is about.
- **"No spare fridge" doesn't draw Cache C's replica as broken.** The part is always in the scene, so it stays dimmed, with its wire dimmed too.
- **A few Advanced bullets were reworded** to read well after the panel's "heading:".
- **In "No spare fridge", Cache B is asked for product 50,** a real key of its own, because the Mug has moved to Cache D by then.
