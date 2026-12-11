# Module script: Cache Invalidation, the price change

- **Status:** Script approved (2026-12-11, all ten review items) and built (2026-12-11), Phase 7.
- **Plan approved** 2026-12-11, with all eight decisions:
  - the meaning: keeping every copy right after a change, from the database to the screen;
  - the analogy: the restaurant changes a price. The price book is the database, the cooks' note is the shared cache, the board outside is the CDN, and the menu in Kai's hand is the page;
  - seven parts: Shop manager, Kai's browser, Query cache, CDN, App server, Shared cache and Products DB;
  - eight steps;
  - two scenarios: "The wrong order" (from step 6) and "The back door" (from step 2);
  - the concept stays in category 4 (State Management), and category 9 links to it. It's category 4's first module;
  - code in TypeScript with node-redis and TanStack Query, and two local tryouts. Nothing is added to the project's dependencies;
  - one-line pointers, not lessons, for CDN purging, ETags, Stale-While-Revalidate, Cache Expiration, Optimistic Updates, TanStack Query and State Synchronization.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- Every caching module so far answered "how do I keep a copy?". This one answers "when the real thing changes, how does every copy find out?". Same shop, same product (product 42, the Kettle).
- **Fact check (2026-12-11)**, against sources saved in `.playwright-mcp/ci-facts/` (and `ac-facts/`, `cdn-facts/`, `imc-facts/` from earlier modules):
  - **Facebook:** "Scaling Memcache at Facebook" (NSDI 2013), for deleting instead of updating, stale sets, leases and watching the database.
  - **TanStack Query docs:** query invalidation, invalidation from mutations, updates from mutation responses, important defaults, window focus refetching and polling. **Next.js docs:** `revalidateTag`, `updateTag` and `cacheTag`.
  - **Azure:** the Cache-Aside pattern. **AWS:** Caching Best Practices. **Debezium:** "Automating Cache Invalidation With Change Data Capture".
  - **HTTP:** RFC 9111, section 4.4. **Cloudflare and Fastly:** purging by tag. **Redis docs:** `SET` and Pub/Sub delivery. **Martin Fowler:** "TwoHardThings".
  - _(tried out)_ means checked here with **Node 22.23.4**: `.playwright-mcp/ci-tryout/races.mjs` (the races, with a `Map` as the cache and hand-ordered steps, so it shows what the order does, not real timings) and `query.mjs` (the real `@tanstack/query-core` 5.108.7). No Redis, CDN or browser was run.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

## Changes made while building

No approved explanation was changed. These details weren't in the script:

- **The back door, step 1:** the CDN answers Kai from its own copy, so the request doesn't reach the app server.
- **The back door, step 2:** the listener isn't a part of its own. The database's log message travels to the app server.
- **Tell everyone else's:** the live message travels through the CDN, back along Kai's own path.
- **Step 4** plays twice: once without a ticket and once with one. The badges are cleared in between.

---

## Learning objectives

After this module, the learner can:

1. Find every place a copy of the data lives.
2. Choose between waiting, asking and telling (expiry, revalidation and invalidation).
3. Explain why deleting a copy is usually safer than updating it.
4. Spot the race that puts an old value back, and fix it.
5. Work out what else shows the same data, and clear it with tags.
6. Clear copies in the right order, all the way to the screen.

## The running example

| Thing        | Value (illustrative)                                                                                                                                                |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The change   | the Kettle's price goes from 100 to 80                                                                                                                              |
| The request  | `GET /api/products/42`, from Kai's page, through the CDN, to the app server                                                                                         |
| The copies   | `product:42` in the shared cache (5 minutes), the answer in the CDN (tagged `product-42`), and `["products", 42]` in the memory of Kai's page                       |
| The way in   | the shop manager's admin page, which talks to the app server                                                                                                        |
| In the story | the owner's price book is the database, the cooks' note is the shared cache, the board outside is the CDN, Kai's menu is the page, and the waiter is the app server |

## The scene

| Part          | Shape    | Label         | Shown  | Role                                                            |
| ------------- | -------- | ------------- | ------ | --------------------------------------------------------------- |
| Kai's browser | client   | Kai's browser | always | A shopper, with the Kettle's page open. Label below             |
| Query cache   | cache    | Query cache   | always | The data held in the memory of Kai's open page (TanStack Query) |
| CDN           | cache    | CDN           | always | Keeps copies of the shop's answers, close to Kai                |
| App server    | service  | App server    | always | The shop's app. Makes the changes, and clears the copies        |
| Shared cache  | cache    | Shared cache  | always | One Redis server, next to the app                               |
| Products DB   | database | Products DB   | always | The source of truth                                             |
| Shop manager  | client   | Shop manager  | always | Changes prices on an admin page. Label below                    |

**Wires:** all drawn: Kai's browser → Query cache; Kai's browser → CDN → App server; App server → Shared cache; App server → Products DB; Shop manager → App server; Shop manager → Products DB (used only in "The back door").

**The wire to the Query cache isn't a network hop.** It's memory inside Kai's page, drawn as its own part so the learner can see it's one more copy. The text says so in steps 1 and 7.

**Layout** (look-dev screenshots: `.playwright-mcp/ci/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): the main path runs left to right along the middle (Kai's browser, CDN, App server, Products DB); the Query cache is above Kai's browser; the Shared cache is above the App server; the Shop manager is below it. No wires cross and nothing overlaps, in either theme.

**No engine change and no new shapes:** packets, statuses and badges.

---

## Chapter 1: Copies everywhere

### Step 1. Where are the copies?

**Scene:** the shop manager lowers the price (at the Shop manager: “price 100 → 80”), and the app server saves it (at the Products DB: “80: the real price”). But three copies don't know (amber, at the Shared cache: “still 100”; at the CDN: “100 here too”; at the Query cache: “and 100 here”).

#### Beginner

> The restaurant makes the Kettle soup cheaper. The owner writes the new price in the big price book. Job done? No! The cooks have a note with the old price. The board outside has the old price. And Kai is holding a menu with the old price. One change, and three places that are now wrong.

> **Like in real life:** you move house. You tell the post office, but all your friends still have your old address.

#### Advanced

> - **A cache is a copy,** and the database is the source of truth. When it changes, every copy is wrong until it's removed, replaced, or runs out (general).
> - **This one page has three copies:** in the shared cache, in the CDN, and in the memory of Kai's open page. Real systems often have more, such as the browser's HTTP cache and each app server's own cache (general; HTTP Cache-Control, Application Cache).
> - **Clearing a copy is easy. Finding them all is hard.** So draw the path from the database to the screen first (general).
> - **It's famously hard:** "There are only two hard things in Computer Science: cache invalidation and naming things" (Phil Karlton, quoted by Martin Fowler).

> **Example:**
>
> ```text
> Products DB                 80 ✓
> shared cache: product:42   100 ✗
> CDN: /api/products/42      100 ✗
> Kai's page: products, 42   100 ✗
> ```

**Terms:** Cache invalidation · Source of truth

### Step 2. Wait, ask or tell

**Scene:** there are three ways to fix a copy. The shared cache waits for its copy to run out (at the Shared cache: “wait: up to 5 min”). The CDN asks the app server whether its copy is still right (at the CDN: “ask: still the same?”). Kai's page is told that it has changed (at the Query cache: “told: get it again”).

#### Beginner

> How can an old price get fixed? Three ways. **Wait:** the note says "good until Friday", and on Friday it goes in the bin. **Ask:** before reading out the price, the waiter checks the book every time. **Tell:** the owner runs round shouting "New price!", and everyone throws the old one away.

> **Like in real life:** milk in the fridge. You can wait for the date on the bottle, sniff it every time, or have the shop ring you when there's a problem.

#### Advanced

> - **Wait (expiration):** give each copy a lifetime. It's simple, but the copy can be wrong for that long. More in Cache Expiration.
> - **Ask (revalidation):** check with the source before using the copy. It's right every time, but every time costs a trip (ETag, HTTP Cache-Control).
> - **Tell (invalidation):** clear the copy when the data changes. It's right almost at once, but you have to know where every copy is, and the message can get lost (general).
> - **Most systems tell, and also wait.** AWS says to always set a lifetime, because it "catches application bugs, where you forget to update or delete a given cache key" (AWS).
> - **Stale-While-Revalidate** mixes waiting and asking.

> **Example:**
>
> ```text
> wait: EX 300       wrong ≤ 5 min
> ask:  ETag, 304    right, a trip each
> tell: DEL, purge   wrong for a moment
> ```

**Terms:** Expiration · Revalidation

### Step 3. Change it, or throw it away?

**Scene:** the price changes twice, quickly: first to 90, then to 80 (at the Shop manager: “90, then 80”). The database ends up right (at the Products DB: “price = 80”). But the two updates to the shared cache cross on the way, and the older one lands last (red, at the Shared cache: “left with 90 ✗”). Deleting instead can't go wrong like that (at the Shared cache: “deleted, twice ✓”): the next read loads the real price (at the App server: “loads 80”).

#### Beginner

> Two helpers run to the kitchen with new notes. One note says 90, and a newer one says 80. But the helper with 90 is slow, gets there last, and sticks 90 on top of 80! Wrong price. So here's a better plan: both helpers just tear the old note down. Whoever needs the price next looks in the price book.

> **Like in real life:** instead of texting everyone the new plan three times, you text "ignore the plan, check the calendar".

#### Advanced

> - **Updates can cross.** Two changes can reach the database in one order and the cache in the other, and the copy stays wrong. The database had 80 and the cache 90 _(tried out)_.
> - **Deletes can't.** Facebook wrote: "We choose to delete cached data instead of updating it because deletes are idempotent" (Facebook). Doing it twice, or in any order, gives the same result.
> - **Deleting is also less work:** updating fills the cache with things nobody may ask for (AWS).
> - **Updating (write-through) is right sometimes,** for data that will certainly be read, like a leaderboard. It saves the miss (AWS).

> **Example:**
>
> ```text
> // ✗ two changes can cross
> await db.update(42, { price });
> await cache.set(key, json);
> // ✓ the order can't matter
> await db.update(42, { price });
> await cache.del(key);
> ```

**Terms:** Idempotent · Write-through

## Chapter 2: Getting it right

### Step 4. The slow reader

**Scene:** Kai's request misses, and the app server reads the old price, slowly (at the App server: “read 100, slowly…”). Meanwhile the manager changes it (at the Products DB: “price = 80”) and the copy is deleted (at the Shared cache: “deleted”). Then the slow read finishes, and stores what it had (red, at the Shared cache: “100 is back ✗”). With a ticket, it can't (at the App server: “ticket torn up”; at the Shared cache: “100 refused ✓”).

#### Beginner

> A waiter looks in the price book: 100. On the way back, the waiter stops to tie a shoelace. Meanwhile, the owner changes the price to 80 and tears down the old note. Then the waiter arrives, and pins up… 100! The old price is back. The fix: every waiter takes a ticket before looking. When the owner changes a price, the tickets are torn up. No ticket, no pinning.

> **Like in real life:** a text message with no signal. "See you at 5" arrives an hour late, after everyone agreed on 6.

#### Advanced

> - **"Write, then delete" has one gap.** A reader that missed before the change can store its old value after the delete. Facebook calls that a stale set (Facebook).
> - **It's rare, but it lasts:** until the copy's lifetime ends. That's one more reason to set one (general).
> - **The fix is a lease.** On a miss, the cache hands out a token. A delete cancels it, and storing with a cancelled token is refused (Facebook).
> - **In Redis 8.4 and later,** `SET … IFEQ` can do it: leave a ticket on a miss, and store the value only if the ticket is still there. If the key was deleted, nothing is stored (Redis docs). Other readers treat a ticket as a miss. The old price was refused _(tried out, without Redis)_.
> - **Or compare versions,** and keep the newer one (general).

> **Example:**
>
> ```text
> a miss leaves a ticket for 10 s:
> SET product:42 ticket:7 NX EX 10
> the change deletes it:
> DEL product:42
> the slow reader is refused:
> SET product:42 '{…}' IFEQ ticket:7
>   EX 300
> → (nil)
> ```

**Terms:** Race condition · Lease

### Step 5. What else shows the price?

**Scene:** the Kettle's own copy is cleared (at the Shared cache: “product:42 gone ✓”), but the sale list is a separate copy, and it still has the old price (amber, at the CDN: “sale list: still 100”). So the app server labels every answer with the products in it (at the App server: “tag: product-42”), and one purge clears them all (at the CDN: “both gone ✓”).

#### Beginner

> The owner fixes the Kettle soup on the menu. But it's also on the "Today's specials" poster, and on the kids' menu, and on the leaflet by the door! Here's a trick: put a red sticker on everything that mentions Kettle soup. When the price changes, just shout, "Take down everything with a red sticker!"

> **Like in real life:** you change your phone number, and need to find every form you ever wrote it on.

#### Advanced

> - **One change, many copies:** the product's page, the lists it's in, search results, totals (general).
> - **Tags:** label each copy with what it's made from, and clear by label. Cloudflare uses `Cache-Tag` and Fastly uses `Surrogate-Key` (CDN Caching); Next.js has `cacheTag` with `revalidateTag` or `updateTag` (Next.js docs).
> - **Keys in levels do the same job in the page.** Clearing `["products"]` in TanStack Query clears every key that starts with it (TanStack docs). The detail and the sale list were refreshed, and the cart was left alone _(tried out)_.
> - **Lists are the tricky part.** At 80, the Kettle may now belong in "under 90", a list that never mentioned it. So clear all the product lists (general).
> - **When in doubt,** AWS says, "just delete a cache key" (AWS).

> **Example:**
>
> ```text
> /api/products/42
>   Cache-Tag: product-42
> /api/sale
>   Cache-Tag: product-42, product-43
> purge tag product-42 → both gone
> ```

**Terms:** Cache tag

### Step 6. In what order?

**Scene:** the app server works from the inside out. It saves the price (at the Products DB: “1. price = 80”), deletes the shared copy (at the Shared cache: “2. deleted”) and purges the CDN (at the CDN: “3. purged”). Then Kai's page asks again, and every layer fills up with the new price (at Kai's browser: “4. asks again: 80 ✓”).

#### Beginner

> Where do you start? At the price book, and then work outwards: first the book, then the cooks' note, then the board outside, then the menus. If you wiped the board first, a waiter might copy the old price onto it from the cooks' note!

> **Like in real life:** sweeping the stairs. Start at the top, or the dust just falls on the ones you've already cleaned.

#### Advanced

> - **Source first, then outwards.** Each layer refills from the one behind it, so clear the one behind first (general).
> - **Database before cache:** clear the cache first, and a read in between puts the old value back (Azure). It did _(tried out)_.
> - **You can't purge everyone's browser.** Give those copies `no-cache` or a short lifetime (HTTP Cache-Control). In HTTP, a successful `POST`, `PUT` or `DELETE` clears the copies of that URL, but only in the caches it passes through (RFC 9111).
> - **If a step fails, try it again.** Deleting twice does no harm (step 3).

> **Example:**
>
> ```text
> await db.update(42, { price: 80 });
> await cache.del("product:42");
> await cdn.purgeTag("product-42");
> // and then the page asks again
> ```

**Terms:** Purge

## Chapter 3: All the way to the screen

### Step 7. Tell your own screen

**Scene:** Kai posts a review (at Kai's browser: “posts a review”). The app server saves it and clears its copies (at the App server: “saved and cleared”). But the copy in Kai's own page doesn't know, so the page marks it as out of date (amber, at the Query cache: “now out of date”) and gets it again (at the Query cache: “1 review ✓”).

#### Beginner

> Kai writes "Yummy!" in the restaurant's guest book. But the page in Kai's hand is a copy from before, so it doesn't show up! Kai knows it has changed, because Kai changed it. So Kai asks for a fresh page straight away.

> **Like in real life:** you post a photo, and pull down to refresh, to see it there.

#### Advanced

> - **The page has its own cache.** Libraries like TanStack Query keep answers in the page's memory. They can't know about a change unless you tell them (general).
> - **`invalidateQueries`** marks the matching answers as stale, even if their `staleTime` says they're fresh, and refetches the ones on screen (TanStack docs). One that has left the screen is refetched when it comes back _(tried out)_.
> - **Do it in `onSuccess`,** and return the promise, so the button stays busy until the new data is in (TanStack docs).
> - **Or use the answer.** If the server sends back the new product, `setQueryData` puts it straight in, with no extra request (TanStack docs). The lists still need invalidating _(tried out)_.
> - **On the server,** Next.js's `updateTag` makes the next request wait for fresh data, so people see their own changes; `revalidateTag` may show the old data first (Next.js docs). Showing the change before the server confirms it is Optimistic Updates.

> **Example:**
>
> ```text
> useMutation({
>   mutationFn: postReview,
>   onSuccess: () =>
>     client.invalidateQueries({
>       queryKey: ["products", 42],
>     }),
> });
> ```

**Terms:** Query key · Read your own writes

### Step 8. Tell everyone else's

**Scene:** the manager changes the price again, and Kai's page has been open for an hour (amber, at the Query cache: “old price: 80”; at the Shop manager: “price 80 → 70”). The app server sends a small message to every open page (at the App server: “live: 42 changed”), Kai's page gets the product again (at Kai's browser: “70 ✓”), and a lifetime covers any message that gets lost (at the Query cache: “lifetime: 1 min”).

#### Beginner

> Kai has been sitting with the same menu for an hour. How will Kai hear about the new price? Kai could look again after coming back to the table. Or ask the waiter every few minutes. Or the waiter could walk over and say, "New price!" That's the quickest. And if Kai misses it, the date on the menu still helps.

> **Like in real life:** a football score. You can check now and then, or turn on notifications.

#### Advanced

> - **Refetch on focus:** by default, TanStack Query refetches stale data when the tab is focused, a component mounts or the network comes back (TanStack docs).
> - **Polling:** `refetchInterval` asks again every few seconds (TanStack docs). It's simple, but it asks even when nothing has changed (general).
> - **Push:** send "42 changed" over a WebSocket or Server-Sent Events, and let the page invalidate it. Sending the id instead of the data means one way to load it, with the same permission checks (general).
> - **Messages get lost.** Redis Pub/Sub is "fire and forget": anything sent while you're disconnected is gone (Redis docs). So refetch after reconnecting, and keep a lifetime (general).
> - **Decide how wrong is all right.** A list can be a minute old. A checkout reads the database (Application Cache, step 7). More in State Synchronization.

> **Example:**
>
> ```text
> socket.onmessage = (e) => {
>   const { id } = JSON.parse(e.data);
>   client.invalidateQueries({
>     queryKey: ["products", id],
>   });
> };
> ```

**Terms:** Polling · Refetch on focus

---

## Scenarios

### The wrong order (branches from step 6)

This scenario has two steps.

1. **The outside first.**
   - _Scene:_ the app server saves the price and purges the CDN first (at the CDN: “purged first”). Kai asks straight away. The shared cache hasn't been cleared yet (amber, at the Shared cache: “not cleared yet: 100”), so the CDN is filled with the old price again (red, at the CDN: “100 again ✗”), and Kai sees it (red, at Kai's browser: “sees 100 ✗”). Then the shared cache is cleared (at the Shared cache: “cleared, too late”).
   - _Beginner:_ The owner wipes the board outside first. Quick as a flash, a waiter fills it in again, from the cooks' note that nobody has changed yet. So the board says 100 again! Then the owner fixes the note. But nobody looks at the board again.
   - _Advanced:_ **The CDN refills from behind.** Its first miss goes to the app server, which answers from the shared cache, and that copy is still old. The CDN kept 100 _(tried out)_. **And it stays,** because nothing purges it again. It's wrong until its lifetime ends (general). **Clearing both at the same time isn't safe either:** either one can finish first (general).
   - _Example:_

     ```text
     1. purge the CDN
     2. Kai asks → CDN miss
        → shared cache: 100 → CDN: 100
     3. delete from the shared cache
     the CDN keeps 100 ✗
     ```

   - _Everyday example:_ mopping the floor while the tap is still dripping.
   - _Terms:_ Purge

2. **The inside first.**
   - _Scene:_ now the shared cache is cleared first (at the Shared cache: “1st: deleted”), and the CDN after it (at the CDN: “2nd: purged”). Kai's request misses both, and loads the new price from the database (at the Products DB: “loaded: 80”; at Kai's browser: “80 ✓”).
   - _Beginner:_ This time the owner fixes the cooks' note first, and then wipes the board. Now, when the waiter fills the board in, there's only the new price to copy.
   - _Advanced:_ **Wait for each step to finish** before starting the next: `await` them in order (general). **A tiny gap is left:** a request already on its way can still carry the old price to the CDN. A short CDN lifetime covers it, or a second purge a few seconds later (general).
   - _Example:_

     ```text
     await cache.del("product:42");
     await cdn.purgeTag("product-42");
     // not Promise.all: the order matters
     ```

   - _Everyday example:_ turning off the tap, then mopping the floor.
   - _Terms:_ Source of truth

### The back door (branches from step 2)

This scenario has two steps.

1. **Nobody told the app.**
   - _Scene:_ the manager changes the price directly in the database (at the Shop manager: “UPDATE, by hand”; at the Products DB: “price = 80”). The app server's code never runs (amber, at the App server: “nobody told me”), so nothing is cleared (amber, at the Shared cache: “still 100, for now”), and Kai sees the old price (red, at Kai's browser: “sees 100 ✗”).
   - _Beginner:_ Late at night, the owner sneaks in through the back door and changes the price book. No waiter sees it. So nobody takes the old note down, and in the morning everyone is still saying 100.
   - _Advanced:_ **The clearing happens in the app's code.** Anything that goes round it is invisible: a script, a migration, another service, someone at a database console (Debezium; general). **Only the lifetime saves you here.** That's why to always set one (AWS).
   - _Example:_

     ```text
     -- at a database console
     UPDATE products SET price = 80
     WHERE id = 42;
     -- no app code ran: nothing cleared
     ```

   - _Everyday example:_ someone moves the meeting in the office calendar, but doesn't tell anybody.
   - _Terms:_ Expiration

2. **Listen to the database.**
   - _Scene:_ now a small listener watches the database's own list of changes (at the Products DB: “log: 42 changed”). It tells the app server (at the App server: “heard it: clear 42”), the copies go (at the Shared cache: “cleared ✓”; at the CDN: “purged ✓”), and Kai gets the new price (at Kai's browser: “80 at last ✓”).
   - _Beginner:_ Now the price book has a bell. Whenever anyone writes in it, at any hour, through any door, the bell rings, and the waiters know to take the old notes down.
   - _Advanced:_ **Change data capture (CDC)** reads the database's own transaction log, so it sees every change, whoever made it (Debezium). **Facebook did it too:** a program on every database watched what was committed, and sent out the deletes (Facebook). **It's a moment late,** so the copies are right eventually, not instantly (Debezium). **The simpler rule:** let every change go through the app, and keep the lifetimes (general).
   - _Example:_

     ```text
     the database's log says:
       products, id 42, updated
     the listener does:
       cache.del("product:42")
       cdn.purgeTag("product-42")
     ```

   - _Everyday example:_ a calendar that sends everyone a message when anything in it changes.
   - _Terms:_ Change data capture (CDC)

---

## Components

### Kai's browser (client)

- **Purpose:**
  - _Beginner:_ Kai, reading the menu.
  - _Advanced:_ a shopper with the Kettle's page open. What it shows comes from the page's own memory first.
- **Technologies:** any modern browser.

### Query cache (cache)

- **Purpose:**
  - _Beginner:_ the menu in Kai's hand.
  - _Advanced:_ answers kept in the memory of Kai's open page, by key. Nothing on the server can reach in and clear it: the page has to be told, or to ask.
- **Technologies:** TanStack Query, SWR, Apollo Client, RTK Query.

### CDN (cache)

- **Purpose:**
  - _Beginner:_ the board outside the restaurant.
  - _Advanced:_ copies of the shop's answers close to the shoppers, cleared by URL or by tag. Anything it has lost, it fetches from the app server again.
- **Technologies:** Cloudflare, Fastly, Amazon CloudFront.

### App server (service)

- **Purpose:**
  - _Beginner:_ the waiter, who carries prices around and takes down the old ones.
  - _Advanced:_ the only place that knows both what changed and where the copies are. It saves the change, then clears the copies from the inside out.
- **Technologies:** Node.js, Next.js, Spring, ASP.NET Core, Django.

### Shared cache (cache)

- **Purpose:**
  - _Beginner:_ the cooks' note with the prices.
  - _Advanced:_ one Redis server next to the app. It's the first copy to clear, because the CDN refills from it.
- **Technologies:** Redis, Valkey, Memcached.

### Products DB (database)

- **Purpose:**
  - _Beginner:_ the owner's big price book.
  - _Advanced:_ the source of truth. Its log of changes is the one place that sees every change, whoever made it.
- **Technologies:** PostgreSQL, MySQL.

### Shop manager (client)

- **Purpose:**
  - _Beginner:_ the owner, who decides the prices.
  - _Advanced:_ changes prices on an admin page, through the app server. In "The back door", straight in the database.
- **Technologies:** an admin page, a script, or a database console.

## Glossary (all terms used above)

Cache invalidation · Cache tag · Change data capture (CDC) · Expiration · Idempotent · Lease · Polling · Purge · Query key · Race condition · Read your own writes · Refetch on focus · Revalidation · Source of truth · Write-through

## Review

1. **Sources.** All the approved docs were downloaded; one TanStack reference page has moved, and its guides covered the same points. Points marked _(general)_: the list of copies (step 1), messages getting lost (step 2), versions (step 4), lists being the tricky part (step 5), source first then outwards (step 6), sending the id instead of the data (step 8), and both scenarios' gaps. _Recommended: keep them._

2. **Illustrative values:** the prices (100, 90, 80, 70), the lifetimes, `product-42` as a tag, the review, and the open page's hour. `cdn.purgeTag` and `db.update` are stand-ins. _Recommended._

3. **The restaurant's price change runs through all the steps:** price book, cooks' note, board, menu and waiter. It's the same restaurant, with a new set of objects, because the fridges were about storing food and this is about news travelling. _Recommended._

4. **Step 4's fix is a ticket (a lease), not a version number** as the plan said. It's what Facebook built, Redis 8.4 has a command for it, and a torn-up ticket is easier to picture. Versions get one line. _Recommended._

5. **Step 7 uses Kai's own review,** not the price. "Your own screen" has to belong to the person who made the change, and the Query cache is Kai's. _Recommended._

6. **What was tried out:** the races, with a `Map` and hand-ordered steps, and TanStack Query's real core. Redis's `IFEQ`, the CDN and change data capture come from the docs. _Recommended._

7. **Raw Redis commands in step 4's example,** instead of node-redis, because the whole idea fits in three commands. _Recommended._

8. **The Query cache is a part of its own,** though it's memory inside Kai's page. Steps 1 and 7 say so, as Application Cache did. _Recommended._

9. **Boundaries:** CDN Caching has purging in detail, ETag has revalidation, and Stale-While-Revalidate and Cache Expiration have lifetimes. Optimistic Updates, TanStack Query and State Synchronization keep their depth for later. _Recommended._

10. **Not covered** (one line at most, or not at all): normalized caches (Apollo, Relay), two-phase or transactional invalidation, the outbox pattern by name, Redis keyspace notifications and client-side caching, double deletes by that name, ISR in detail, and cache stampedes after a big purge (Application Cache and CDN Caching have those). _Recommended._
