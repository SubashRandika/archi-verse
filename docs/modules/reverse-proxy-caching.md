# Module script: Reverse Proxy Caching, the restaurant counter

- **Status:** Script approved (2026-12-09, all ten review items) and built (2026-12-09), Phase 7.
- **Plan approved** 2026-12-09, with all six decisions:
  - the analogy: the restaurant counter (the cooks, the person at the counter, the warming shelf, special orders);
  - seven parts: Kai's browser, Mia's browser, Reverse proxy, Proxy cache, App server 1, App server 2 and Products DB, with the proxy and its cache as two parts;
  - two scenarios: "An unkeyed header" (from step 2, defensive only) and "Rush hour at expiry" (from step 6);
  - one-line pointers, not lessons, for HTTP Cache-Control, CDN Caching, Stale-While-Revalidate, Application Cache and Load Balancing;
  - downloading the docs, and running the official nginx for Windows locally to try the claims out;
  - eight steps.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- It's the fourth module of category 9 (Caching Architecture). HTTP Cache-Control set the rules, ETag the checks, CDN Caching the caches near users. This one is the cache the shop runs itself, right in front of its own app servers. Same shop, same product (`/api/products/42`, the Kettle).
- **Fact check (2026-12-09)**, against sources saved in `.playwright-mcp/rpc-facts/`:
  - **nginx:** the `ngx_http_proxy_module` reference, the NGINX content caching guide, "A Guide to Caching with NGINX" and "The Benefits of Microcaching with NGINX".
  - **Varnish:** the users' guide on the built-in VCL, grace mode, ESI, purging and bans, and increasing your hit rate.
  - **PortSwigger Web Security Academy** and **OWASP** on web cache poisoning (defensive points only), and **RFC 9111**.
  - _(tried out)_ means checked here against **nginx 1.30.8 for Windows** (the official zip, signature verified) in front of two small Node app servers, all on 127.0.0.1: `.playwright-mcp/rpc-verify.mjs`, config `.playwright-mcp/rpc-tryout/nginx.conf`, results in `rpc-verify.log`.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

---

## Learning objectives

After this module, the learner can:

1. Say what a reverse proxy does, and where its cache sits next to the browser cache and the CDN.
2. Read the proxy's cache status (`MISS`, `HIT`, `BYPASS`, `EXPIRED`, `STALE`, `UPDATING`) and its cache key.
3. Explain why one shared cache in front of many app servers beats a cache in each server.
4. Say what nginx and Varnish won't cache by default, and change it safely.
5. Keep logged-in pages out of the cache while guests still get cached pages.
6. Use microcaching for busy dynamic pages, with a lock so an expiry doesn't flood the app.
7. Size the cache, know how entries leave it, and spot an unkeyed header.

## The running example

| Thing          | Value (illustrative)                                                                                        |
| -------------- | ----------------------------------------------------------------------------------------------------------- |
| The shop       | the same shop. In its Frankfurt data center, nginx sits in front of two app servers and a products database |
| The page       | `/products/42`, the Kettle's page, built by the app in about 300 ms, with no caching headers                |
| The API        | `/api/products/42`: `Cache-Control: max-age=60`                                                             |
| Personal pages | `/account`, and a cart that sets a cookie                                                                   |
| The sale       | a flash sale: about 1,000 requests a second for the Kettle's page                                           |
| The cache      | `proxy_cache_path … keys_zone=shop:10m max_size=1g inactive=10m`                                            |
| In the story   | the cooks are the app servers, the counter is the proxy, the warming shelf is the cache                     |

## The scene

| Part          | Shape    | Label         | Shown  | Role                                                                     |
| ------------- | -------- | ------------- | ------ | ------------------------------------------------------------------------ |
| Kai's browser | client   | Kai's browser | always | A shopper. Later logged in                                               |
| Mia's browser | client   | Mia's browser | always | Another shopper, a guest. Label below                                    |
| Reverse proxy | gateway  | Reverse proxy | always | nginx: one public address, picks an app server, looks in its cache first |
| Proxy cache   | cache    | Proxy cache   | always | The proxy's store: keys in memory, pages on disk. Label below            |
| App server 1  | service  | App server 1  | always | Builds pages and API answers                                             |
| App server 2  | service  | App server 2  | always | The same app, a second copy. Label below                                 |
| Products DB   | database | Products DB   | always | The products the app reads                                               |

**Wires:** all drawn: Kai's and Mia's browsers → Reverse proxy → Proxy cache, Reverse proxy → both app servers, both app servers → Products DB.

**What you can see:** on a hit, the packet goes from the proxy to its cache and straight back; the app servers and the database stay dark.

**Layout** (look-dev screenshots: `.playwright-mcp/rpc/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): the two browsers on the left, one above the other; the Reverse proxy in the middle, with its Proxy cache just below; the two app servers to the right, one above the other; the Products DB on the far right. Nothing overlaps in either theme.

**No engine change and no new shapes:** packets, statuses and badges; the proxy uses the gateway shape. Two badges use a count: "hits this second ×{count}" and "EXPIRED ×{count}".

---

## Chapter 1: In front of your servers

### Step 1. A counter in front of the kitchen

**Scene:** Kai opens the shop. His request reaches one public address (at the Reverse proxy: “one address for the shop”), and the proxy passes it to an app server, which builds the Kettle's page (at App server 1: “builds the page: 300 ms”). Mia opens the same page; the proxy takes turns (at the Reverse proxy: “sends to app 1, then 2”), and App server 2 builds it all over again (at App server 2: “and again: 300 ms”). The cache is still empty (at the Proxy cache: “empty for now”).

#### Beginner

> In a restaurant, you don't walk into the kitchen. You talk to the person at the counter. They take your order to one of the cooks, and bring your food back. Right now, every bowl of soup is cooked fresh, even if ten people order the same soup.

> **Like in real life:** the reception desk of a big office: you never need to know which room the person you want is in.

#### Advanced

> - **A reverse proxy** stands in front of your servers: clients talk only to it, and it forwards each request to an app server (nginx's `proxy_pass`). A forward proxy is the other way round, in front of clients (general).
> - **Its other jobs:** ending TLS, spreading requests over servers (round robin by default in an nginx `upstream`), compressing, and caching (general; spreading load is Load Balancing).
> - **Not a CDN:** it's yours, in your data center, next to your servers. A CDN sits near users, in many places (CDN Caching).
> - **Tried out:** two requests to the same address went to app 1 and then app 2 _(tried out)_.

> **Example:**
>
> ```text
> upstream app {
>   server 10.0.0.11:8080;
>   server 10.0.0.12:8080;
> }
> server {
>   listen 443 ssl;
>   location / { proxy_pass http://app; }
> }
> ```

**Terms:** Reverse proxy · Upstream

### Step 2. MISS, stored, HIT

**Scene:** the shop turns on caching. Kai asks for the Kettle's data; the proxy files it under a key (at the Reverse proxy: “key: scheme+host+URI”) and looks in its cache (at the Proxy cache: “MISS · not stored yet”). App server 1 answers, with `max-age=60`, and the proxy keeps a copy (at the Proxy cache: “stored for 60 s”; at Kai's browser: “X-Cache-Status: MISS”). Mia asks for the same thing; the proxy answers from its cache (at Mia's browser: “X-Cache-Status: HIT”), and no app server is asked (at App server 2: “not asked ✓”).

#### Beginner

> Now the counter has a warming shelf. The first bowl of today's soup comes from the kitchen, and the person at the counter puts a second bowl on the shelf, with a label. When the next person orders the same soup, they hand over the bowl from the shelf. The cooks don't even look up.

> **Like in real life:** a bakery that keeps the most popular bread on the shelf instead of baking each loaf to order.

#### Advanced

> - **`proxy_cache`** turns it on, with a zone from `proxy_cache_path`. The default key is `$scheme$proxy_host$request_uri`; the query is part of it, as sent: `?a=1&b=2` and `?b=2&a=1` were two misses _(tried out)_.
> - **Lifetimes come from the app's headers:** `X-Accel-Expires` first, then `Expires` or `Cache-Control` (nginx docs). `max-age=60` gave `MISS`, then `HIT` with one app request _(tried out)_.
> - **See it:** `add_header X-Cache-Status $upstream_cache_status` shows `MISS`, `HIT`, `BYPASS`, `EXPIRED`, `STALE`, `UPDATING` or `REVALIDATED` (nginx caching guide).
> - **Varnish** does the same with its own language, VCL, and a key from the URL and host (general).

> **Example:**
>
> ```text
> proxy_cache_path /var/cache/nginx
>   keys_zone=shop:10m;
> location /api/ {
>   proxy_cache shop;
>   proxy_pass http://app;
>   add_header X-Cache-Status
>     $upstream_cache_status;
> }
> ```

**Terms:** Cache key · Cache status

### Step 3. One cache for every app server

**Scene:** App server 2 builds the Kettle's page once (at App server 2: “built once, by app 2”), and the proxy keeps it. When Kai asks, the proxy answers from its cache, though App server 1 never built that page (at Kai's browser: “HIT, app 1 not asked”). Then the shop deploys, and the app servers restart (amber, at App server 1 and App server 2: “restarting for deploy”). The proxy keeps serving its copies (at the Proxy cache: “HIT during the deploy”).

#### Beginner

> There's only one warming shelf, at the counter. It doesn't matter which cook made the soup: the shelf is for everyone. And when the cooks change their aprons, the soup on the shelf is still there, still warm.

> **Like in real life:** a shared fridge in an office kitchen: anyone's lunch put in it can be found by anyone.

#### Advanced

> - **One cache, shared:** a copy made by any app server serves requests that would have gone to any other. A cache inside each app process fills separately on every server (Application Cache) (general).
> - **It outlives app restarts:** the copies are files on the proxy's disk, not in the app's memory (nginx docs).
> - **App servers down:** with both stopped, a fresh cached copy was still served as `200 HIT`; an address that wasn't cached got `502` _(tried out)_. Serving stale copies when the app fails is `proxy_cache_use_stale error timeout` (step 6, Stale-While-Revalidate).
> - **More app servers, same hit ratio:** adding servers doesn't split the cache (general).

> **Example:**
>
> ```text
> GET /products/42  → app 2  MISS
> GET /products/42  → HIT (no app)
> app 1, app 2 restarting …
> GET /products/42  → HIT
> ```

**Terms:** Shared cache

---

## Chapter 2: Rules in your config

### Step 4. What the proxy won't keep

**Scene:** some answers aren't kept. The cart sets a cookie (at the Proxy cache: “Set-Cookie → not kept”), the account page says `private` (at the Proxy cache: “private → not kept”), and an order is a `POST` (at the Proxy cache: “POST → never cached”). The Kettle's page has no caching headers at all, so the shop gives it a lifetime in the proxy's config (at the Reverse proxy: “proxy_cache_valid 10m”; at the Proxy cache: “kept 10 min by config”).

#### Beginner

> Some things never go on the warming shelf. A dish with someone's name on it. A dish the cook says is “just for this table”. And you can't put a phone call on a shelf! If the cook forgets to say how long a dish may wait, the restaurant has its own rule: ten minutes, then it goes.

> **Like in real life:** a café keeps sandwiches in the display, but your custom order with your name on the cup is made just for you.

#### Advanced

> - **nginx won't cache:** a response with `Set-Cookie`, or with `Vary: *` (nginx docs); and, by default, responses with `private`, `no-cache` or `no-store` (nginx caching guide). Only `GET` and `HEAD` are cached by default (`proxy_cache_methods`). All five were tried, and none were stored _(tried out)_.
> - **No headers, no caching:** without `Expires` or `Cache-Control: max-age`, nginx doesn't store the answer (caching guide). `proxy_cache_valid 200 10m` gives such answers a lifetime: then `MISS`, `HIT` _(tried out)_.
> - **Overriding is risky:** `proxy_ignore_headers Set-Cookie Cache-Control` makes nginx cache answers the app meant to keep personal (nginx docs; general).
> - **Varnish is stricter about requests:** its built-in VCL doesn't use the cache when the request has a cookie, or when the response sets one (Varnish docs).
> - **Request cookies don't change the nginx key:** a personal answer without `Set-Cookie` or `private` would be shared (HTTP Cache-Control, scenario "Personal data in a shared cache") (general).

> **Example:**
>
> ```text
> Set-Cookie: cart=3       not cached
> Cache-Control: private   not cached
> Cache-Control: no-store  not cached
> Vary: *                  not cached
> POST /orders             not cached
> (no headers)             not cached
>   + proxy_cache_valid 10m  cached
> ```

**Terms:** proxy_cache_valid

### Step 5. Logged-in users

**Scene:** Kai logs in. His requests carry a session cookie, so the proxy skips the cache for him (at the Reverse proxy: “session cookie → BYPASS”), and App server 1 builds his own page (at App server 1: “builds Kai's own page”). Mia is a guest and still gets the cached page (at Mia's browser: “guest page: HIT”). Next, the shop caches one page for everyone and lets the browser fetch Kai's name on its own (at Kai's browser: “shell cached, name live”).

#### Beginner

> Kai has a special order: no nuts! So his soup never comes from the shelf; a cook makes it just for him. Mia has no special order, so she gets the soup from the shelf. And the restaurant gets clever: everyone gets the same bowl from the shelf, and Kai's name tag is added at the table.

> **Like in real life:** a bakery sells the same cake to everyone, and writes your name on it with icing while you wait.

#### Advanced

> - **Skip the cache for logged-in users:** `proxy_cache_bypass $cookie_session` sends their requests to the app, and `proxy_no_cache $cookie_session` stops their answers being stored. Guests: `MISS`, `HIT`; with the cookie: `BYPASS`, `BYPASS` _(tried out)_.
> - **Hole-punching:** cache the page for everyone, and fill in the personal part separately. Varnish can build a page from fragments with their own cache rules (ESI, `esi:include`) (Varnish docs). Or the browser fetches `/api/me` and fills in the name (general).
> - **Watch the hit ratio:** if most users are logged in, bypassing them leaves little to cache. Then cache the shared parts (general).

> **Example:**
>
> ```text
> location / {
>   proxy_cache shop;
>   proxy_cache_valid 200 10m;
>   proxy_cache_bypass $cookie_session;
>   proxy_no_cache     $cookie_session;
>   proxy_pass http://app;
> }
> ```

**Terms:** Cache bypass · Hole-punching

### Step 6. Microcaching

**Scene:** the flash sale starts, and the Kettle's page gets about a thousand requests a second. The shop caches it for just one second (at the Reverse proxy: “page cached for 1 s”). Nearly every request is answered from the cache (at the Proxy cache: “hits this second ×999”, counting up), while the app builds the page about once a second (at App server 1: “1 build per second”). The price on the page is at most a second old (at Kai's browser: “at most 1 s old”).

#### Beginner

> At lunchtime, everyone orders the soup of the day. So the counter keeps one bowl on the shelf for just one second at a time. Every second, the cook makes one new bowl, and everyone in that second gets a scoop. The soup is never more than a second old, and the cook isn't run off their feet.

> **Like in real life:** a news ticker that updates once a second, not once per person watching it.

#### Advanced

> - **Microcaching:** caching dynamic, non-personal content "for a very short period of time, perhaps as little as 1 second" (NGINX microcaching article). Updates show up within a second.
> - **The effect:** 200 requests in 3 seconds reached the app 20 times with a 1-second lifetime, 10 of them in the first moment, before anything was cached _(tried out)_. With a lock (step 6's scenario), the first moment is 1 request.
> - **Lifetimes are counted in whole seconds** by nginx, so "1 s" really means one to two seconds (general; seen in the tryout).
> - **Only for non-personal pages,** with the bypass from step 5 for logged-in users (NGINX microcaching article).

> **Example:**
>
> ```text
> location /products/ {
>   proxy_cache shop;
>   proxy_cache_valid 200 1s;
>   proxy_pass http://app;
> }
> 1000 req/s → ~1 app build/s
> ```

**Terms:** Microcaching

---

## Chapter 3: Running it

### Step 7. Size, memory and disk

**Scene:** the cache has two halves: keys in memory, pages on disk (at the Proxy cache: “RAM: keys · disk: pages”). When the disk part is full, the least used pages go first (at the Proxy cache: “full? least used goes”), and pages nobody asks for are cleared out (at the Proxy cache: “unused 10 min → removed”). To drop a page on purpose, open-source nginx has no purge command (at the Reverse proxy: “purge: Varnish or Plus”).

#### Beginner

> The warming shelf has a little notebook that lists every bowl, and the bowls themselves sit on the shelf. When the shelf is full, the bowl nobody has asked for in the longest time is taken away first. And a bowl nobody wants for ten minutes is cleared away anyway.

> **Like in real life:** a fridge where you throw out what's been at the back longest when it's full.

#### Advanced

> - **`keys_zone=shop:10m`** keeps the keys and metadata in shared memory: "one megabyte zone can store about 8 thousand keys" (nginx docs). The pages themselves are files on disk.
> - **`max_size`:** when the cache grows past it, the cache manager "removes the least recently used data" (nginx docs).
> - **`inactive`:** pages not requested for this long are removed, expired or not. "By default, inactive is set to 10 minutes" (nginx docs). Expired pages stay until then, ready to be refreshed (nginx caching guide).
> - **Purging:** NGINX Plus has `proxy_cache_purge`; open-source nginx doesn't (nginx caching guide). Varnish has `PURGE` (one object) and bans (a filter on many objects) (Varnish docs). Otherwise: short lifetimes, or new URLs (CDN Caching, step 6).

> **Example:**
>
> ```text
> proxy_cache_path /var/cache/nginx
>   levels=1:2
>   keys_zone=shop:10m   # ~80,000 keys
>   max_size=1g          # then LRU
>   inactive=10m;        # unused → gone
> ```

**Terms:** Cache zone · LRU eviction

### Step 8. The layers together

**Scene:** Kai's request first meets his browser cache (at Kai's browser: “browser cache: 60 s”), then the CDN, which misses (at Kai's browser: “via CDN: MISS”). It reaches the proxy, which has it (at the Reverse proxy: “CDN miss → proxy HIT”). The app servers only see what every cache missed (at App server 1: “sees only proxy misses”).

#### Beginner

> Before the counter, there's your own lunchbox, and a food stall on your street. If your lunchbox is empty, you try the stall. If the stall has run out, you go to the restaurant counter. Only if the counter's shelf is empty too does a cook start cooking.

> **Like in real life:** asking at home, then the corner shop, then the supermarket, before anything is ordered from the factory.

#### Advanced

> - **Layers:** browser cache (private) → CDN (shared, near users) → reverse proxy (shared, near the app) → the app itself. Each layer only sees the misses of the one before (general).
> - **Why keep the proxy if you have a CDN:** the CDN's many edges each miss on their own, and the proxy turns those misses into one app request. It also caches what isn't public on the CDN, like internal APIs, and protects the app when the CDN is bypassed (general).
> - **Debugging:** read each layer's header: the CDN's (`CF-Cache-Status`, `X-Cache`) and the proxy's (`X-Cache-Status`). `Cache-Status` (RFC 9211) can list them all (CDN Caching, step 7).
> - **Keep lifetimes consistent:** a long lifetime at one layer and a short one at another make changes appear at odd times (general).

> **Example:**
>
> ```text
> browser   (60 s)      miss
> CDN       (600 s)     MISS
> nginx     (60 s)      HIT
> app                   not asked
> ```

**Terms:** Cache layers

---

## Scenarios

### An unkeyed header (branches from step 2)

This scenario has two steps.

1. **One odd request.**
   - _Scene:_ the app builds its links from the `X-Forwarded-Host` header, which isn't in the cache key. One request arrives with an odd value in it (amber, at Kai's browser: “someone's odd request”; at the Reverse proxy: “odd X-Forwarded-Host”). The app writes that host into the page (at App server 1: “links to other.example”), and the proxy stores it under the normal key (amber, at the Proxy cache: “stored under normal key”). Now everyone gets that page (red, at Mia's browser: “same bad page: HIT”).
   - _Beginner:_ Someone at the counter says “and write ‘Pizza Palace’ on the bowl!” The cook does, and the bowl goes on the shelf as plain “soup of the day”. Now everyone who orders soup gets a bowl that says “Pizza Palace”, and nobody knows why.
   - _Advanced:_ **Unkeyed inputs:** request parts that aren't in the cache key but change the answer. If one is reflected in a cached page, every later visitor with the same key gets it: web cache poisoning (PortSwigger, OWASP). **Tried out** with a harmless value: one request with `X-Forwarded-Host: other.example` made the next normal visitor get `<link … href="https://other.example/products/42">` as a `HIT` _(tried out)_. **Why it matters:** broken links at best; at worst, pages that load scripts from somewhere else (PortSwigger).
   - _Example:_

     ```text
     req 1: X-Forwarded-Host: other.example
       → MISS, page links to other.example
     req 2: (normal)
       → HIT, same page ✗
     ```

   - _Everyday example:_ a misprinted batch of menus that every table gets until someone notices.
   - _Terms:_ Unkeyed input · Cache poisoning

2. **The proxy decides the host.**
   - _Scene:_ the proxy now sets the header itself, from the real host (at the Reverse proxy: “sets X-Forwarded-Host”). The odd value has no effect (at the Proxy cache: “odd header: no effect”), and everyone gets the right page (at Mia's browser: “correct links ✓”).
   - _Beginner:_ Now the person at the counter writes the restaurant's own name on every bowl, whatever customers shout. The shelf only ever holds the real soup.
   - _Advanced:_ **Don't pass client headers the app trusts:** set them at the proxy (`proxy_set_header X-Forwarded-Host $host`) or drop them. With that, the odd request no longer changed the cached page _(tried out)_. **If a header must change the answer, put it in the key** (or `Vary`), and if a header isn't needed, disable it (PortSwigger). **Test with a cache buster**, a unique query, so a test never reaches real users (PortSwigger).
   - _Example:_

     ```text
     proxy_set_header X-Forwarded-Host
       $host;
     req 1: X-Forwarded-Host: other.example
       → page links to shop.example ✓
     ```

   - _Everyday example:_ the restaurant prints its own menus instead of using ones customers bring in.
   - _Terms:_ Cache key

### Rush hour at expiry (branches from step 6)

This scenario has two steps.

1. **Fifty at once.**
   - _Scene:_ the one-second copy expires in the middle of the sale, and fifty requests arrive in the same moment. Each one finds an expired copy (amber, at the Proxy cache: “EXPIRED ×{count}”, counting up to 50), and each one goes to an app server (amber, at App server 1 and App server 2: “25 builds at once”). The pages arrive late (amber, at Kai's browser: “slow: waited for a build”).
   - _Beginner:_ The soup on the shelf is a second too old, and fifty people order at that exact moment. The counter sends all fifty orders to the kitchen! The cooks make fifty bowls of the same soup, and everyone waits.
   - _Advanced:_ **A stampede at expiry:** without a lock, every request that finds the copy expired goes to the app. 50 requests at once gave 50 `EXPIRED` and 50 app builds _(tried out)_. It's worst for slow pages and short lifetimes, which is exactly microcaching (general). The idea in general is in Stale-While-Revalidate.
   - _Example:_

     ```text
     12:00:01.000  copy expires
     50 requests  → EXPIRED ×50
     app builds   → 50
     ```

   - _Everyday example:_ a lift that arrives just as fifty people press the button, and fifty lifts are called.
   - _Terms:_ Cache stampede

2. **One refresh, the rest wait or get stale.**
   - _Scene:_ the proxy now lets only one request refresh the page, and gives everyone else the old copy meanwhile (at the Reverse proxy: “lock + serve stale”). One request refreshes it (at the Proxy cache: “STALE ×1 · UPDATING ×49”; at App server 1: “1 build”), and everyone gets an answer at once (at Kai's browser: “old copy, then new”).
   - _Beginner:_ Now the counter sends just one order to the kitchen. While the new bowl is cooking, everyone else gets a scoop from the old pot, which is only a second old. Then the new pot goes on the shelf.
   - _Advanced:_ **`proxy_cache_lock on`:** "only one request at a time will be allowed to populate a new cache element"; the others wait (nginx docs). Cold cache, 50 at once: 1 `MISS`, 49 `HIT`, 1 app build _(tried out)_. **`proxy_cache_use_stale updating` with `proxy_cache_background_update on`:** the stale copy is served while one request updates it in the background (nginx caching guide). Expired, 50 at once: 1 `STALE`, 49 `UPDATING`, 1 app build _(tried out)_. **Varnish does this by default** (request coalescing), and its grace mode serves stale copies while it fetches (Varnish docs).
   - _Example:_

     ```text
     proxy_cache_lock on;
     proxy_cache_use_stale updating;
     proxy_cache_background_update on;
     50 requests → STALE 1, UPDATING 49
     app builds  → 1
     ```

   - _Everyday example:_ one person goes to refill the coffee pot while everyone else finishes the last cups.
   - _Terms:_ Cache lock · Stale while updating

---

## Components

### Kai's browser (client)

- **Purpose:**
  - _Beginner:_ Kai, ordering at the counter.
  - _Advanced:_ a shopper, later logged in with a session cookie. Its DevTools show `X-Cache-Status`.
- **Technologies:** any modern browser.

### Mia's browser (client)

- **Purpose:**
  - _Beginner:_ Mia, a guest, ordering the same soup.
  - _Advanced:_ a guest who gets cached pages, and who sees whatever the cache holds, good or bad.
- **Technologies:** any modern browser.

### Reverse proxy (gateway)

- **Purpose:**
  - _Beginner:_ the person at the restaurant counter.
  - _Advanced:_ the shop's one public address. Ends TLS, picks an app server, looks in its cache first, decides what may be cached, and sets the headers the app trusts.
- **Technologies:** nginx, Varnish, HAProxy, Apache HTTP Server (`mod_cache`), Envoy.

### Proxy cache (cache)

- **Purpose:**
  - _Beginner:_ the warming shelf, with its notebook.
  - _Advanced:_ the proxy's store: keys and metadata in shared memory (`keys_zone`), pages as files on disk, limited by `max_size` and `inactive`.
- **Technologies:** nginx `proxy_cache_path`; Varnish's memory or file storage.

### App server 1 (service)

- **Purpose:**
  - _Beginner:_ a cook in the kitchen.
  - _Advanced:_ the shop's app. Builds pages and API answers, and should say how long each may be cached.
- **Technologies:** Node.js, Next.js, Spring, Django, Rails.

### App server 2 (service)

- **Purpose:**
  - _Beginner:_ another cook, making the same dishes.
  - _Advanced:_ a second copy of the app. Shares the proxy's cache with App server 1.
- **Technologies:** the same as App server 1.

### Products DB (database)

- **Purpose:**
  - _Beginner:_ the pantry the cooks take ingredients from.
  - _Advanced:_ the products the app reads. Every cache hit is a query it doesn't have to run.
- **Technologies:** PostgreSQL, MySQL.

## Glossary (all terms used above)

Cache bypass · Cache key · Cache layers · Cache lock · Cache poisoning · Cache stampede · Cache status · Cache zone · Hole-punching · LRU eviction · Microcaching · proxy_cache_valid · Reverse proxy · Shared cache · Stale while updating · Unkeyed input · Upstream

## Review

1. **All the planned sources were downloaded.** The Varnish docs have moved from varnish-cache.org to varnish.org; the new pages were used. Points marked _(general)_: forward vs reverse proxy and the proxy's other jobs (step 1), a cache per app process (step 3), the risk of `proxy_ignore_headers` and request cookies not being in the key (step 4), hole-punching in the browser and hit ratio with logged-in users (step 5), whole-second lifetimes (step 6), the layers and why to keep the proxy with a CDN (step 8), and the stampede being worst for microcaching. _Recommended: keep them._

2. **Illustrative values:** Frankfurt, 300 ms per page, 1,000 requests a second, `keys_zone=shop:10m`, `max_size=1g`, the IP addresses, `other.example`, and the times. The tryout's numbers (20 app requests, 50, 1) are real but from one run on one laptop. _Recommended._

3. **The restaurant counter runs through all the steps:** cooks are app servers, the counter is the proxy, the warming shelf is the cache, a special order is a logged-in user, the notebook is the key zone. _Recommended._

4. **What trying things out confirmed** (nginx 1.30.8): `MISS` then `HIT` with `max-age=60`; `Set-Cookie`, `private`, `no-store`, `Vary: *`, `POST` and header-less answers not stored; `proxy_cache_valid` storing header-less answers; query order making a new key; `BYPASS` with the session cookie; the microcache numbers; the stampede with and without the lock; the unkeyed header and its fix; `200 HIT` and `502` with the app servers stopped. _Recommended: use them as written, marked (tried out)._

5. **The unkeyed-header scenario is defensive:** a harmless host name in links, how it happens, and how to prevent it. No payloads, no tool instructions; PortSwigger's advice to test with a cache buster is kept. The odd request is drawn from Kai's side, and the scene text says it comes from "someone". _Recommended._

6. **Open-source nginx has no purge command,** and the module says so (step 7), naming NGINX Plus and Varnish instead of implying one. _Recommended._

7. **Varnish appears alongside nginx,** not in its own steps: VCL (step 2), the cookie rule (step 4), ESI (step 5), purge and bans (step 7), coalescing and grace (second scenario). _Recommended._

8. **Step 8 has no CDN part in the scene:** the browser cache and the CDN appear as badges on Kai's browser, to keep the scene the same in every step. _Recommended._

9. **The second scenario's numbers are the tryout's numbers** (50 requests, 1 build), not rounded. _Recommended._

10. **Not covered** (one line at most, or not at all): load-balancing methods (Load Balancing), TLS settings, HTTP/2 and HTTP/3 to the proxy, `proxy_cache_revalidate` beyond one mention, slice caching for big files, Varnish's VCL in detail, Kubernetes ingress controllers, and service meshes. _Recommended._

## Changes made while building

- **The second scenario's second step is called "One refresh, the rest get the old copy",** which says more plainly what happens than "One refresh, the rest wait or get stale".
- **Some Advanced bullets were split or reworded** for the panel's colon. For example, "Whole seconds: nginx counts lifetimes in whole seconds…" (step 6), and the unkeyed-header tryout now has its own bullet, "Tried out with a harmless value". After the panel screenshots, nine more bullets in steps 2, 4, 5, 7, 8 and the scenarios lost a second colon, in both languages. For example, "Cold cache, 50 at once: 1 MISS…" became "With a cold cache and 50 at once, it was 1 MISS…", and "Otherwise: short lifetimes…" became "Without either, use short lifetimes…".
- **The badges "hits this second ×{count}" and "EXPIRED ×{count}" count up:** 250, 500, 750, 999 in step 6, and 10 to 50 in the first rush-hour step, where the requests are drawn arriving faster than the app can answer.
- **The odd request is drawn from Kai's browser** with the badge "someone's odd request", as Review 5 describes.
- **Every step frames all seven parts,** so the camera never jumps; parts a step doesn't use are dimmed.
- **Two Sinhala badges were shortened to fit 24 characters:** "full? least used goes" became "පිරුණා? අඩුම ඉල්ලුම යයි", and "stored under normal key" became "සාමාන්‍ය key එකේ දැම්මා".
- **The parts keep their English names in Sinhala,** as in the other modules.
