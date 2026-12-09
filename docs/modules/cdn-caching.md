# Module script: CDN Caching, the library branches

- **Status:** Script approved (2026-12-09, all ten review items) and built (2026-12-09), Phase 7.
- **Plan approved** 2026-12-09, with all six decisions:
  - the analogy: library branches (the main library, a branch in each town, a regional depot, recall notices);
  - seven parts: Kai's browser, Mia's phone, Colombo edge, London edge, Origin shield, Shop server and Deploy job, with the shield's wires drawn only from step 5;
  - two scenarios: "Every link is new" (from step 3) and "Purge everything at noon" (from step 6);
  - one-line pointers, not lessons, for Stale-While-Revalidate, category 6's Content Delivery Networks, Cache Invalidation and Edge Computing;
  - downloading the docs, and reading real CDN response headers from a few public files;
  - eight steps.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- It's the third module of category 9 (Caching Architecture). HTTP Cache-Control (step 4) introduced the CDN as a shared cache, and ETag (step 5) showed it checking its copies. This module opens the CDN up: many edges, the cache key, who sets the lifetime, shields, purging, and how to see what happened. Same shop, same product (`/api/products/42`, the Kettle).
- **Fact check (2026-12-09)**, against sources saved in `.playwright-mcp/cdn-facts/`:
  - **RFC 9211** (`Cache-Status`), **RFC 9213** (`CDN-Cache-Control`), and **RFC 9111** (HTTP Caching).
  - **Cloudflare docs:** default cache behavior, cache keys, Tiered Cache, purging, purge by cache-tags, cache responses (`CF-Cache-Status` values and `Age`), `CDN-Cache-Control`.
  - **Fastly docs:** surrogate keys, soft purges, shielding.
  - **Amazon CloudFront docs:** Origin Shield, invalidation, the cache key, expiration.
  - **MDN:** the HTTP caching guide.
  - _(seen)_ means read from real responses of public files on 2026-12-09 at 14:35 UTC, from Colombo: `.playwright-mcp/cdn-headers.log`. Headers depend on where and when you ask.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

---

## Learning objectives

After this module, the learner can:

1. Read a CDN response: `HIT` or `MISS`, `Age`, and which cache answered.
2. Explain why every edge has its own copy, and what that does to the origin.
3. Say what's in the cache key, and keep it small on purpose.
4. Set the lifetime at the CDN separately from the browser (`s-maxage`, `CDN-Cache-Control`), and know what a CDN won't cache by default.
5. Explain what an origin shield (tiered cache) saves.
6. Choose between purging by URL, by tag, everything, or not at all (versioned URLs).
7. Set up a front end's files, HTML, API reads and images on a CDN.

## The running example

| Thing         | Value (illustrative)                                                                                      |
| ------------- | --------------------------------------------------------------------------------------------------------- |
| The shop      | the same shop as HTTP Cache-Control and ETag. Its server is in Frankfurt                                  |
| Kai and Mia   | Kai shops from Colombo, Mia from London                                                                   |
| The product   | `/api/products/42`, the Kettle: `Cache-Control: max-age=60, s-maxage=600`, `Cache-Tag: product-42`        |
| The page      | `/index.html`: `Cache-Control: no-cache`, `CDN-Cache-Control: max-age=3600`, `Cache-Tag: html`            |
| The app files | `/assets/app.8c1d.js`, then `app.9f2e.js` after a deploy: `max-age=31536000, immutable`                   |
| The photo     | `/img/kettle.jpg`, sent as AVIF or WebP depending on the browser                                          |
| The campaign  | an email with links like `/?utm_source=mail&utm_id=8121`, a different `utm_id` per person                 |
| In the story  | the main library is the Shop server, each branch is an edge, the depot is the shield, a recall is a purge |

## The scene

| Part          | Shape   | Label         | Shown  | Role                                                                  |
| ------------- | ------- | ------------- | ------ | --------------------------------------------------------------------- |
| Kai's browser | client  | Kai's browser | always | A shopper in Colombo. Also where DevTools show the headers (step 7)   |
| Colombo edge  | cache   | Colombo edge  | always | The CDN's location near Kai                                           |
| Mia's phone   | mobile  | Mia's phone   | always | A shopper in London. Label below                                      |
| London edge   | cache   | London edge   | always | The CDN's location near Mia. Label below                              |
| Origin shield | cache   | Origin shield | always | An upper tier between the edges and the origin, used from step 5      |
| Shop server   | service | Shop server   | always | The origin. Sends the caching headers and tags. Label below           |
| Deploy job    | service | Deploy job    | always | The shop's deploy pipeline. Calls the CDN's purge API (steps 6 and 8) |

**Wires:** Kai's browser → Colombo edge and Mia's phone → London edge: always drawn. Colombo edge → Shop server and London edge → Shop server: drawn while steps 1–4 use them. Colombo edge → Origin shield, London edge → Origin shield and Origin shield → Shop server: drawn from step 5. Deploy job → Origin shield: drawn while a purge is sent.

**A simplification:** a purge goes to the CDN's API, which tells every location. The scene shows it going to the shield and spreading from there to the edges, over the CDN's own network.

**Layout** (look-dev screenshots: `.playwright-mcp/cdn/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): Kai's browser and the Colombo edge in a row at the top left, Mia's phone and the London edge below them; the Origin shield in the middle, higher up; the Shop server on the right; the Deploy job at the top right, next to the shield. The direct edge → server wires and the shield's wires cross, but they're never drawn in the same step. Nothing overlaps in either theme.

**No engine change and no new shapes:** packets, statuses, badges and hidden wires. One badge uses a count: "origin requests ×{count}".

---

## Chapter 1: Edges and misses

### Step 1. A copy near you

**Scene:** Kai opens the Kettle's page. The Colombo edge has no copy yet (at the Colombo edge: “MISS · asks the origin”), so it fetches one from the Shop server in Frankfurt, which allows CDNs to keep it (at the Shop server: “s-maxage=600 for CDNs”). The edge keeps it (at the Colombo edge: “stored · 600 s”). Two minutes later Kai's browser copy is stale and he asks again (at Kai's browser: “2 min later: asks again”). This time the edge answers itself (at the Colombo edge: “HIT · Age: 120”; at Kai's browser: “served from Colombo”).

#### Beginner

> The big main library is far away, in another country. So the library opens a little branch in Kai's town. The first time Kai asks for the kettle book, the branch doesn't have it, so it orders a copy from the main library. That takes a while. Now the branch keeps that copy on its shelf. Next time, Kai gets it right away.

> **Like in real life:** a supermarket chain's local shop: the first time it orders a new product from the warehouse, then it keeps some on the shelf.

#### Advanced

> - **An edge** (a point of presence, PoP) is one of the CDN's locations, close to users. Requests go to a nearby edge, which answers from its cache or asks the origin (general; how users reach the nearest edge is category 6's Content Delivery Networks).
> - **MISS, then HIT:** the first request for a key at an edge goes to the origin. Later ones are answered from the edge's copy while it's fresh (RFC 9111).
> - **`Age`** says how long the copy has been in the CDN. Cloudflare sets it on `HIT` but not on `MISS` (Cloudflare docs).
> - **Recap:** `s-maxage` and shared caches are in HTTP Cache-Control (step 4). This module looks inside the CDN.
> - **Seen:** a react file on cdnjs answered `CF-Cache-Status: HIT` from a Colombo location (`CF-RAY: …-CMB`), with `Age: 3044361`, about 35 days _(seen)_.

> **Example:**
>
> ```http
> GET /api/products/42 HTTP/1.1     (first)
> → 200, CF-Cache-Status: MISS
>
> GET /api/products/42 HTTP/1.1     (2 min later)
> → 200, CF-Cache-Status: HIT
>   Age: 120
> ```

**Terms:** Edge (PoP) · Cache hit and miss · Age

### Step 2. Every edge on its own

**Scene:** Mia asks for the same product in London. The London edge has its own shelf, and it's empty (at the London edge: “MISS · own shelf empty”), even though Colombo has a copy. So the Shop server is asked again (at the Shop server: “2nd fetch of product 42”). London keeps its copy too (at the London edge: “stored · 600 s”; “HIT for later Londoners”). The origin sees one fetch per edge (at the Shop server: “1 fetch per edge”).

#### Beginner

> The library has branches in lots of towns, and each branch has its own shelves. Kai's branch has the kettle book now, but Mia's branch in London doesn't, so it orders its own copy from the main library. Every branch orders once.

> **Like in real life:** each supermarket in a chain orders its own stock, even if the shop in the next town has plenty.

#### Advanced

> - **Each location caches on its own:** a miss at one edge doesn't use another edge's copy. Fastly: "each POP acts independently", so each one asks the origin (Fastly shielding docs).
> - **More edges, more fetches:** with 300 edges, one popular file can mean up to 300 fetches from the origin, and again after each expiry (illustrative; step 5 fixes this).
> - **Hit ratio is per edge:** a busy edge in a big city may answer 98% from cache, a quiet one far less, because its copies expire before anyone asks again (general).
> - **The long tail:** rarely asked files are often a miss everywhere. Cached or not, they still travel through the CDN (general).

> **Example:**
>
> ```text
> Colombo  /api/products/42  MISS → HIT
> London   /api/products/42  MISS → HIT
> origin   2 fetches, one per edge
> ```

**Terms:** Hit ratio

### Step 3. The cache key

**Scene:** the edge files each copy under a key (at the Colombo edge: “key: host + path + query”). Kai opens a link with `?lang=en&cur=lkr`; a friend's link has the same two parameters the other way round. Different text, different key (at the Colombo edge: “params swapped → MISS”). The shop tells the CDN to sort the query (at the Colombo edge: “sorted query → HIT”). And Kai's cookies aren't part of the key (at the Colombo edge: “cookies: not in the key”).

#### Beginner

> The branch puts every book in a box with a label. To find a book, the librarian reads the exact label you asked for. If you say “English, rupees” and your friend says “rupees, English”, the librarian thinks those are two different books! So the library makes a rule: always say it in the same order.

> **Like in real life:** a filing cabinet sorted by exact name: “Perera, Kai” and “Kai Perera” end up in different drawers.

#### Advanced

> - **The cache key** decides whether two requests share a copy. A key that's too big splits the cache into many copies (more misses). One that's too small mixes up answers that should differ (general).
> - **Defaults differ:** Cloudflare's default key includes the scheme, host, and the path _with_ the query string. CloudFront's default key is the distribution's domain and the path only (both docs).
> - **Normalizing:** sort the query, drop parameters the origin ignores (like `utm_*`), and lower-case where it's safe. Cloudflare can ignore the query string or include and exclude parameters (Cloudflare docs).
> - **`Vary`** adds request headers to the key (HTTP Cache-Control, step 4). Cloudflare bypasses the cache for `Vary: *` (Cloudflare docs).
> - **Cookies aren't in the key by default** at either CDN, so a personal page must never be cached as shared (HTTP Cache-Control, scenario "Personal data in a shared cache").
> - **Seen:** cdnjs and jsDelivr returned the same cached copy, with the same `Age`, with or without a made-up query string. They're set up to ignore it _(seen)_.

> **Example:**
>
> ```text
> /api/products/42?lang=en&cur=lkr
> /api/products/42?cur=lkr&lang=en
>   → two keys, two misses
> sorted: ?cur=lkr&lang=en
>   → one key
> ```

**Terms:** Cache key · Cache key normalization

---

## Chapter 2: Rules at the edge

### Step 4. What gets cached, and for how long

**Scene:** the Shop server sends its page with two lifetimes (at the Shop server: “CDN-Cache-Control: 3600”). The edge keeps it for an hour (at the Colombo edge: “HTML kept 1 h at edge”), while Kai's browser checks every time (at Kai's browser: “browser checks each time”). Then the cart answer sets a cookie (at the Shop server: “Set-Cookie on /api/cart”), so the edge doesn't keep it (at the Colombo edge: “BYPASS · not stored”).

#### Beginner

> The main library puts two notes in the book. One says “Branches may keep this for an hour.” The other says “Readers, please check it's still the newest before you read it.” And some things the branch never keeps on the shelf at all, like your own library card.

> **Like in real life:** a shop keeps newspapers on the rack all day, but your own reserved copy stays behind the counter with your name on it.

#### Advanced

> - **Who sets the lifetime at the edge:** the origin's `Cache-Control` (`s-maxage` beats `max-age` for shared caches), unless a CDN-only header or a rule says otherwise (RFC 9111).
> - **`CDN-Cache-Control`** (RFC 9213) works like `Cache-Control` but only for CDNs. A CDN that uses it MUST ignore `Cache-Control` and `Expires`. Example from the RFC: `Cache-Control: no-store` with `CDN-Cache-Control: max-age=600` lets only CDNs keep it. Cloudflare reads `Cloudflare-CDN-Cache-Control`, then `CDN-Cache-Control`, then `Cache-Control` (Cloudflare docs).
> - **Edge TTL overrides:** CDN rules can set their own lifetime and ignore the origin's headers (Cloudflare "Edge Cache TTL", CloudFront minimum and maximum TTL).
> - **Defaults to know:** Cloudflare doesn't cache when the response has `Set-Cookie`, `private`, `no-store`, `no-cache` or `max-age=0`, or for methods other than `GET`. It caches by file extension, and "does not cache HTML or JSON by default". Without a lifetime, it keeps a `200` for 120 minutes and a `404` for 3 (Cloudflare docs). CloudFront's default TTL is 24 hours (CloudFront docs).
> - **Age can look odd:** a CDN copy with a long CDN lifetime can reach the browser already "stale" for it (RFC 9213 §2.3: `Age: 1800` with `max-age=600`).

> **Example:**
>
> ```http
> HTTP/1.1 200 OK
> Content-Type: text/html
> Cache-Control: no-cache
> CDN-Cache-Control: max-age=3600
> Cache-Tag: html
> ```

**Terms:** CDN-Cache-Control · Edge TTL · Bypass

### Step 5. A shield in front of the origin

**Scene:** the shop turns on an origin shield. Kai asks for a new product. The Colombo edge misses and asks the shield, not the origin (at the Colombo edge: “MISS → asks the shield”). The shield misses too and makes the one origin fetch (at the Origin shield: “MISS → 1 origin fetch”; “stored for all edges”). Then Mia asks in London. London misses and asks the shield (at the London edge: “MISS → asks the shield”), which has it (at the Origin shield: “HIT · origin not asked”). The Shop server saw one request for two edges (at the Shop server: “1 request, 2 edges”).

#### Beginner

> Now the library builds a big depot between the branches and the main library. When a branch doesn't have a book, it asks the depot first. Only the depot ever goes to the main library. So when Mia's branch asks for the kettle book, the depot already has it from Kai's branch, and the main library doesn't even notice.

> **Like in real life:** a supermarket's regional warehouse. The shops order from the warehouse, and only the warehouse orders from the factory.

#### Advanced

> - **Tiered caching:** edges (lower tier) ask an upper tier, and only the upper tier asks the origin. Cloudflare: this limits "the number of data centers that can ask the origin" (Tiered Cache docs). Fastly calls it shielding, CloudFront Origin Shield.
> - **Fewer origin fetches:** CloudFront: requests not in Origin Shield's cache "are consolidated", with "as few as one request going to your origin" (CloudFront docs).
> - **Pick the shield near the origin:** the shield's own miss then has a short trip (Fastly, CloudFront docs).
> - **The cost:** a miss at both tiers takes an extra hop, and hit-ratio dashboards can count an edge miss that the shield answered as a miss (Fastly docs).
> - **Seen:** a jsDelivr response listed two caches, `X-Served-By: cache-fra-…, cache-bom-…` with `X-Cache: HIT, HIT`: Frankfurt and Mumbai, both hits _(seen)_.
> - **Many requests at once** for the same missing file can be collapsed into one, too (Stale-While-Revalidate, step 4).

> **Example:**
>
> ```text
> Kai → Colombo  MISS
>   Colombo → shield  MISS
>     shield → origin  1 fetch
> Mia → London   MISS
>   London → shield   HIT
> origin: 1 request
> ```

**Terms:** Origin shield (tiered cache) · Upper tier

### Step 6. Purging

**Scene:** the Kettle's price changes (at the Shop server: “price changed → 3700”). The deploy job asks the CDN to drop everything tagged with the product (at the Deploy job: “purge tag: product-42”). The purge reaches the shield and every edge (at the Origin shield, the Colombo edge and the London edge: “product-42: dropped”). Kai's next request misses and gets the new price straight away (at Kai's browser: “new price at once”). A new app file needs no purge, because its name is new (at the Deploy job: “app.9f2e.js: no purge”).

#### Beginner

> The main library finds a mistake in the kettle book. It sends a recall notice to every branch: “Take the kettle books off the shelf!” The next reader gets the fixed book. But when the library prints a brand-new book with a new name, it doesn't need a recall at all. Nobody has the new one yet.

> **Like in real life:** a product recall: every shop takes the old batch off its shelves.

#### Advanced

> - **Purge by URL:** drop one address (and its variants).
> - **Purge by tag:** the origin labels answers (`Cache-Tag` at Cloudflare, `Surrogate-Key` at Fastly), and one call drops everything with that label. Both CDNs remove the header before it reaches users. Cloudflare: up to 100 tags per purge (both docs).
> - **Purge everything:** drops the whole cache. Every location then misses at once (scenario "Purge everything at noon").
> - **Soft purge** (Fastly): marks copies stale instead of deleting them, so they can still be served while a new copy is fetched (Fastly docs; Stale-While-Revalidate).
> - **Or don't purge:** a versioned name (`app.9f2e.js`) is a new key. CloudFront recommends versioning for files that change often, partly because purging can't reach copies in browsers or other caches (CloudFront docs).
> - **Purges only reach the CDN:** browsers keep their copies until their own `max-age` runs out (general). More on choosing a strategy: Cache Invalidation.

> **Example:**
>
> ```http
> HTTP/1.1 200 OK
> Cache-Control: max-age=60, s-maxage=600
> Cache-Tag: product-42, kitchen
>
> POST /purge  {"tags": ["product-42"]}
> ```

**Terms:** Purge · Cache tag (surrogate key) · Soft purge

---

## Chapter 3: In practice

### Step 7. Seeing what the CDN did

**Scene:** Kai opens DevTools and looks at the response headers. A file from one CDN says two caches answered (at Kai's browser: “x-cache: HIT, HIT”). Another says it had to ask the origin (at Kai's browser: “cf-cache-status: MISS”). The standard header would say it like this (at Kai's browser: “Cache-Status: CDN; hit”). The CDN's dashboard shows how much traffic reaches the origin (at the Shop server: “origin gets 6% of reqs”).

#### Beginner

> Every book from the branch has a little stamp inside: “From our shelf” or “Ordered from the main library”. If you look at the stamp, you know where your book came from. And the library counts how many books it had to order.

> **Like in real life:** the “made in” label on a product tells you where it came from.

#### Advanced

> - **Vendor headers:** `CF-Cache-Status` at Cloudflare (`HIT`, `MISS`, `EXPIRED`, `STALE`, `BYPASS`, `REVALIDATED`, `UPDATING`, `DYNAMIC`), `X-Cache` and `X-Served-By` at Fastly, `X-Cache` at CloudFront (Cloudflare docs; general for the others).
> - **`BYPASS` vs `DYNAMIC`** at Cloudflare: `BYPASS` means the origin's answer said not to cache; `DYNAMIC` means it was never eligible, such as HTML by default (Cloudflare docs).
> - **The standard: `Cache-Status`** (RFC 9211). One entry per cache, the one nearest the origin first, with `hit` or `fwd=` and a reason such as `uri-miss`, `vary-miss` or `stale`. None of the public files we read sent it _(seen)_.
> - **Hit ratio:** the share of requests answered by the CDN. Watch the origin's request count too, because a shield changes how hits are counted (Fastly docs).
> - **Test from several places:** each edge has its own copy, so one `HIT` doesn't mean everyone gets one (general).

> **Example:**
>
> ```http
> Cache-Status: OriginShield; hit,
>   ColomboEdge; fwd=uri-miss
>
> CF-Cache-Status: MISS
> X-Cache: HIT, HIT
> ```

**Terms:** Cache-Status · Hit ratio

### Step 8. A front end on a CDN

**Scene:** the shop deploys. The deploy job purges only the page (at the Deploy job: “deploy: purge tag html”). The new app file is a new name, kept for a year (at the Colombo edge: “app.9f2e.js · 1 year”), and the page is fetched fresh once (at the Colombo edge: “index.html · purged, new”). In London, Mia's account page passes straight through (at the London edge: “/api/me → BYPASS”), and the Kettle's photo comes in the format her phone reads (at the London edge: “kettle: avif or webp”).

#### Beginner

> When the library changes things, it's clever about it. New books get new names, so they never get mixed up with old ones. Only the list of books on the front door gets recalled. Your own library card is never put on the shelf. And each reader gets the kettle picture in the kind of paper their reading glasses like best.

> **Like in real life:** a shop changes the poster in the window on sale day, but the products on the shelves keep their barcodes.

#### Advanced

> - **Hashed files:** `max-age=31536000, immutable`, never purged (HTTP Cache-Control, step 7).
> - **HTML:** `Cache-Control: no-cache` for browsers, a CDN lifetime (`CDN-Cache-Control` or `s-maxage`), a `Cache-Tag`, and a purge by that tag in the deploy (general, built from steps 4 and 6). HTML usually needs a rule to be cached at all (Cloudflare docs).
> - **API reads:** shared data (products, prices) can use `s-maxage` and tags; anything personal is `private` and passes through (Cloudflare bypasses on `Set-Cookie` or `private`).
> - **Images:** one URL, many formats with `Vary: Accept`, or a CDN image service that picks the format (general). Keep the key small: vary on what changes the answer, nothing else.
> - **Platforms do some of this for you:** for example, Next.js sends a year-long `immutable` lifetime for its hashed files (HTTP Cache-Control, step 7). Check what your host's CDN does with HTML and cookies (general).
> - **Not here:** running code at the edge is Edge Computing; serving stale while refreshing is Stale-While-Revalidate.

> **Example:**
>
> ```text
> /assets/app.9f2e.js
>   max-age=31536000, immutable
> /index.html
>   no-cache · CDN 1 h · tag html
> /api/products/42
>   s-maxage=600 · tag product-42
> /api/me
>   private (bypass)
> ```

**Terms:** Versioned URL · Cache tag (surrogate key)

---

## Scenarios

### Every link is new (branches from step 3)

This scenario has two steps.

1. **A key for every email.**
   - _Scene:_ the shop emails 50,000 people, and each link has its own `utm_id`. The CDN's key includes the query, so every click is a new key and a miss (amber, at the Colombo edge: “utm_id=8121 → MISS”; at the London edge: “utm_id=8122 → MISS”). Every click reaches the origin (amber, at the Shop server: “origin requests ×{count}”, counting up), and the edges stop helping (amber, at the Colombo edge: “hit ratio: 0%”).
   - _Beginner:_ The library sends a letter to everyone, and each letter has a different code on it. When you bring your letter to the branch, the librarian looks for a box with your exact code. There isn't one! So every single reader makes the branch order from the main library.
   - _Advanced:_ **Tracking parameters split the cache:** with the query in the key (Cloudflare's default), `?utm_id=8121` and `?utm_id=8122` are different keys, so each one misses and goes to the origin (Cloudflare docs; general). **The origin gets the campaign's full traffic** at the moment it's busiest (general). **Analytics doesn't need the edge to keep them:** the page's script reads `utm_*` in the browser (general).
   - _Example:_

     ```text
     /?utm_source=mail&utm_id=8121  MISS
     /?utm_source=mail&utm_id=8122  MISS
     /?utm_source=mail&utm_id=8123  MISS
     hit ratio: 0%
     ```

   - _Everyday example:_ a coat check where every ticket has a new number, even for the same coat.
   - _Terms:_ Cache key

2. **Leave utm out of the key.**
   - _Scene:_ the shop tells the CDN to leave `utm_*` out of the key (at the Colombo edge: “key ignores utm_*”). Now every click finds the same copy (at the London edge: “HIT · same key”), and the origin is quiet again (at the Shop server: “origin quiet again”).
   - _Beginner:_ Now the librarian ignores the code on the letter and just looks for the kettle book. Everyone gets the same book from the shelf.
   - _Advanced:_ **Exclude what the origin ignores:** Cloudflare can ignore the query string or exclude chosen parameters from the key; CloudFront leaves the query out unless a cache policy adds it (both docs). **Check it:** cdnjs and jsDelivr returned the same copy with or without a made-up query _(seen)_. **Careful:** only drop parameters that really don't change the answer, or two different pages share one copy (general).
   - _Example:_

     ```text
     key: /  (utm_* ignored)
     /?utm_id=8121  HIT
     /?utm_id=8122  HIT
     ```

   - _Everyday example:_ a coat check that goes by the coat, not the ticket.
   - _Terms:_ Cache key normalization

### Purge everything at noon (branches from step 6)

This scenario has two steps.

1. **Every shelf empty.**
   - _Scene:_ at noon, the busiest time, someone fixes a typo and presses "purge everything" (at the Deploy job: “purge everything, 12:00”). Every cache drops everything (at the Origin shield, the Colombo edge and the London edge: “all dropped · MISS”). Every request now goes to the origin (red, at the Shop server: “origin requests ×{count}”, counting up). It can't keep up (red, at Kai's browser: “503 Service Unavailable”).
   - _Beginner:_ Someone at the main library sends a recall for every book, at lunchtime, when everyone is reading. Now every branch's shelves are empty, and every branch phones the main library at the same moment. The phone lines jam, and nobody gets any book.
   - _Advanced:_ **A purge of everything turns every request into a miss** at every location at once (Cloudflare: purged content is forced to `MISS`). The origin suddenly sees the traffic the CDN was absorbing, which can be many times its normal load (general). **The shield helps** by turning the edges' misses into fewer origin fetches (step 5), but it was emptied too (general).
   - _Example:_

     ```text
     11:59  hit ratio 94%  origin   6%
     12:00  purge everything
     12:01  hit ratio  0%  origin 100%
     → 503
     ```

   - _Everyday example:_ every supermarket in the country emptying its shelves at once, then ordering from the factory at the same time.
   - _Terms:_ Purge

2. **Purge by tag, softly.**
   - _Scene:_ next time, the deploy job purges only the page's tag, and softly (at the Deploy job: “soft purge: tag html”). The edges keep serving the old copy for a moment (at the Colombo edge: “stale copy served”), while the shield fetches one new copy for everyone (at the Origin shield: “1 refresh for all”). The origin barely notices (at the Shop server: “origin calm”).
   - _Beginner:_ This time the library only recalls the one book with the typo. And the branches may keep lending the old one for a few minutes while the new one is on its way. The main library only has to send one new copy, to the depot.
   - _Advanced:_ **Purge only what changed:** tags (`Cache-Tag`, `Surrogate-Key`) keep everything else cached (step 6). **Soft purge** marks copies stale instead of deleting them; with `stale-while-revalidate`, users get the old copy while one fetch refreshes it (Fastly docs; Stale-While-Revalidate). **Avoid purge-everything** at peak, and prefer versioned names, which need no purge (CloudFront docs; general).
   - _Example:_

     ```text
     purge tag "html", soft
     edges: stale copy, then new
     origin: 1 fetch (via shield)
     ```

   - _Everyday example:_ swapping one poster in the window while the shop stays open.
   - _Terms:_ Soft purge

---

## Components

### Kai's browser (client)

- **Purpose:**
  - _Beginner:_ Kai, reading books from his town's branch.
  - _Advanced:_ a shopper near the Colombo edge. Its DevTools show the CDN's headers: `Age`, `CF-Cache-Status`, `X-Cache`, `Cache-Status`.
- **Technologies:** any modern browser; DevTools' Network panel.

### Colombo edge (cache)

- **Purpose:**
  - _Beginner:_ the library branch in Kai's town.
  - _Advanced:_ one of the CDN's locations. Answers from its cache when it has a fresh copy for the key, otherwise asks the origin (or, from step 5, the shield). Has its own copies, separate from every other edge.
- **Technologies:** Cloudflare, Fastly, Amazon CloudFront, Akamai.

### Mia's phone (mobile)

- **Purpose:**
  - _Beginner:_ Mia, reading books from her town's branch in London.
  - _Advanced:_ a shopper near the London edge. Shows that each edge fills its own cache, and gets images in the format her phone accepts.
- **Technologies:** any mobile browser.

### London edge (cache)

- **Purpose:**
  - _Beginner:_ the library branch in Mia's town.
  - _Advanced:_ another CDN location, with its own copies and its own hit ratio. Bypasses personal answers.
- **Technologies:** the same CDN as the Colombo edge.

### Origin shield (cache)

- **Purpose:**
  - _Beginner:_ the big depot between the branches and the main library.
  - _Advanced:_ an upper tier near the origin. Edges ask it on a miss, so the origin gets one fetch per file instead of one per edge. Called Tiered Cache, shielding or Origin Shield.
- **Technologies:** Cloudflare Tiered Cache, Fastly shielding, Amazon CloudFront Origin Shield.

### Shop server (service)

- **Purpose:**
  - _Beginner:_ the main library, far away.
  - _Advanced:_ the origin. Decides what the CDN may keep and for how long (`s-maxage`, `CDN-Cache-Control`), labels answers with tags, and must cope with the traffic the CDN doesn't absorb.
- **Technologies:** any web server or framework; object storage for files.

### Deploy job (service)

- **Purpose:**
  - _Beginner:_ the person who sends recall notices.
  - _Advanced:_ the shop's deploy pipeline. Uploads new files with new names and calls the CDN's purge API for the tags that changed.
- **Technologies:** GitHub Actions or another CI; the CDN's purge API.

## Glossary (all terms used above)

Age · Bypass · Cache hit and miss · Cache key · Cache key normalization · Cache tag (surrogate key) · Cache-Status · CDN-Cache-Control · Edge (PoP) · Edge TTL · Hit ratio · Origin shield (tiered cache) · Purge · Soft purge · Upper tier · Versioned URL

## Review

1. **All the planned sources were downloaded.** CloudFront's invalidation page didn't include its prices, so the module says only that CloudFront calls versioning "less expensive", not how much purges cost. Points marked _(general)_: how users reach an edge (step 1), per-edge hit ratios and the long tail (step 2), what a too-big or too-small key does (step 3), the vendor headers other than Cloudflare's (step 7), the HTML, image and platform advice (step 8), and the load in both scenarios. _Recommended: keep them._

2. **Illustrative values:** Frankfurt, the 600 s and 3600 s lifetimes, "2 min later", `Age: 120`, 300 edges, 98% and 94% hit ratios, 6% of requests, 50,000 emails, the `utm_id` numbers, the price 3700, `app.9f2e.js`, and noon. _Recommended._

3. **Library branches run through all the steps:** the main library is the origin, each branch is an edge, the depot is the shield, a recall notice is a purge, the label on the box is the cache key. _Recommended._

4. **The purge is drawn as going through the shield** to the edges, because a purge goes to the CDN's API, which isn't a part in the scene. The scene text says "the purge reaches the shield and every edge", and The scene section notes the simplification. _Recommended._

5. **What reading real headers showed** (2026-12-09, 14:35 UTC, from Colombo): jsDelivr listed two caches (Frankfurt and Mumbai), both `HIT`; cdnjs and unpkg answered from a Colombo location (`CF-RAY: …-CMB`) with `CF-Cache-Status: HIT` and ages of weeks to months; cdnjs and jsDelivr ignored a made-up query string; none of them sent the standard `Cache-Status`. _Recommended: use these as "seen", as written, with the date._

6. **Step 4 cites Cloudflare's defaults by name** (HTML and JSON not cached by default, `Set-Cookie` bypasses, 120 minutes for a `200` without a lifetime), because "a CDN" has no single default. CloudFront's 24-hour default TTL is the comparison. _Recommended._

7. **Steps 1 and 2 use the direct edge → origin wires;** the shield's wires appear from step 5. Steps 1–4 are what a CDN does without tiered caching. _Recommended._

8. **The first scenario's fix is "ignore `utm_*` in the key",** not "stop using utm", because marketing needs them and the browser can read them. _Recommended._

9. **The second scenario shows the fix as its own step,** "Purge by tag, softly", so the learner sees the calm version too. _Recommended._

10. **Not covered** (one line at most, or not at all): how users are routed to an edge (anycast, DNS: category 6), edge compute and Workers (Edge Computing), `stale-while-revalidate` and request collapsing (Stale-While-Revalidate), signed URLs and private content, cache poisoning and deception attacks, range requests and large-file slicing, and prices. _Recommended._

## Changes made while building

- **The origin's answers and the users' answers differ, as they would:** on the origin hop a packet carries `Cache-Tag` and the CDN lifetime; on the hop to the user it carries `CF-Cache-Status` (and `Age` on a hit) instead, because CDNs strip `Cache-Tag` before it reaches users.
- **"origin requests ×{count}" counts differently in the two scenarios:** 1 to 4 clicks in "Every link is new", and in thousands (1000 to 6000) in "Purge everything at noon", where the requests are drawn arriving faster than the origin can answer.
- **Every step frames all seven parts,** so the camera never jumps; parts a step doesn't use are dimmed. The engine hides wires, not parts.
- **The purge spreads from the shield to both edges** at the same moment, as The scene section describes.
- **The button name "purge everything" is quoted in the scene text,** like a UI label; it isn't a badge.
- **Three Sinhala badges were shortened to fit 24 characters:** "MISS · asks the origin" and "MISS → asks the shield" became "…එකට යනවා" ("goes to…"), and "index.html · purged, new" became "index.html: purge, අලුත්".
- **The parts keep their English names in Sinhala,** as in the other modules.
- **Step 1's first Advanced bullet was reworded** for the panel's colon: "An edge: a point of presence (PoP), one of the CDN's locations…", not two colons in a row.
