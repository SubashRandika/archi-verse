# Module script: HTTP Cache-Control, how long a copy may be used

- **Status:** Approved 2026-12-04 (Phase 7, checkpoint 1) with all ten review items.
- **Plan approved** 2026-12-04 with all seven recommendations:
  - two shoppers (a laptop and a phone), so sharing at the CDN is visible;
  - the browser cache as its own part next to the laptop;
  - scenarios "HTML cached for a day" and "Personal data in a shared cache";
  - `Vary` in step 4's Advanced text only;
  - heuristic caching mentioned in the Advanced text;
  - the branch made from `main` after the gRPC-Web merge;
  - facts checked against the RFCs and MDN before writing.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It's the first module of category 9 (Caching Architecture). It picks up where HTTP Protocol
  stopped (`ETag`, `If-None-Match`, `304`) and uses the same product (`/api/products/42`,
  `ETag: "v7"`). ETag, CDN Caching, Stale-While-Revalidate, Cache Invalidation and the
  service-worker strategies stay their own modules and get one line each here.
- **Fact check, done before writing (2026-12-04)** against:
  - RFC 9111 (HTTP Caching): heuristic freshness (4.2.2), cache keys and `Vary` (4.1), reuse
    and `Age` (4, 5.1), invalidation by unsafe methods (4.4), storing responses to requests with
    `Authorization` (3.5), and every response directive (5.2.2), including `max-age` over
    `Expires` (5.3);
  - RFC 8246 (`immutable`) and RFC 9213 (`CDN-Cache-Control`);
  - MDN: the HTTP caching guide (private and shared caches, heuristic caching, `Age`, `Vary`,
    "Don't cache", reload and force reload, deleting stored responses, request collapse, common
    patterns), the `Cache-Control` reference and `Request.cache`;
  - the Next.js docs (`headers`: hashed assets get `public, max-age=31536000, immutable`, which
    can't be overridden) and the Vite docs (`vite:preloadError`: assets deleted by a new
    deployment, and `Cache-Control: no-cache` on the HTML);
  - Chrome DevTools' Network reference ("Disable cache").

  Values that aren't from a source are _illustrative_ (Review 1). What the check changed or
  sharpened is in Review 9.

- **Changes made while building:**
  - **Camera:** every step frames the whole scene; parts a step doesn't use stay dimmed.
  - **Layout:** the laptop moved to the left (x −12) and the browser cache to x −5, so the
    browser cache's badges no longer run into the laptop; the Shop server's label is below it,
    because the CDN's wire comes down onto it from the back.
  - **Timing:** every step plays in about 6–10 seconds at 1×; steps 6 and 7 (two requests each)
    are the longest.
  - **Step 6:** the browser cache's "no-cache · asked · 304" is replaced by "no-store · nothing
    kept" when the saved cards come back.
  - **Steps 7 and 8:** "index.html checked · new" and "DevTools: (disk cache)" are on the laptop;
    "app.8c1d.js · kept a year" and 'cache: "no-cache" · 304' on the browser cache.
  - **Scenario "HTML cached for a day":** the deploy is shown first (the Shop server and the CDN
    turn amber), then the laptop opens the old page.
  - **Scenarios:** each scenario step has an everyday example too, like the main path.
  - **Sinhala badges** are kept short so they don't run into the next part.
  - **No-WebGL drawing (approved at checkpoint 2):** the static drawing used to skip every
    hidden wire, so here the Shop server and the CDN looked unconnected. It now also draws the
    hidden wires the current step uses (its packets, signals and links), as the 3D scene does.
    This also fixes the GraphQL and REST APIs drawings.

---

## Learning objectives

After this module, the learner can:

1. Say whether a stored copy is fresh or stale (`max-age`, `Age`) and what happens when it's
   stale (revalidation with `If-None-Match`, `304`).
2. Tell a private cache from a shared one, and use `private` and `s-maxage` on purpose.
3. Choose between `no-cache` ("keep it, but ask every time") and `no-store` ("never keep it").
4. Set up a front end's files for safe deploys: hashed files with a long `max-age` and
   `immutable`, HTML with `no-cache`.
5. See and control caching from the front end: DevTools, reload, and `fetch()`'s `cache`
   option.

## The running example

A shop's product API, the same one as in HTTP Protocol:

```http
GET /api/products/42 HTTP/1.1

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: max-age=600
ETag: "v7"

{"id":42,"name":"Kettle","price":3900}
```

Other responses in the module:

| URL                            | `Cache-Control`               | Why                                 |
| ------------------------------ | ----------------------------- | ----------------------------------- |
| `/api/products/42` (step 4 on) | `max-age=60, s-maxage=600`    | Shared at the CDN for longer        |
| `/api/me`                      | `private, max-age=60`         | The shopper's own account           |
| `/api/products/42/stock`       | `no-cache`                    | Must always be checked              |
| `/api/payment-methods`         | `no-store`                    | Saved cards: never kept             |
| `/index.html`                  | `no-cache`                    | Must point to the latest files      |
| `/assets/app.8c1d.js`          | `max-age=31536000, immutable` | The name changes when the file does |

**Illustrative values** (Review 1): product 42 and its `ETag "v7"`, the 600 s and 60 s
lifetimes, `Age: 42`, the file hashes (`3f9a`, `8c1d`, `71ab`) and "10 minutes later".
Playback compresses time, and badges show the real values.

## The scene

| Part          | Shape   | Label         | Role                                                         |
| ------------- | ------- | ------------- | ------------------------------------------------------------ |
| Laptop        | client  | Laptop        | A shopper's browser                                          |
| Browser cache | cache   | Browser cache | The laptop browser's own cache (private)                     |
| CDN           | cache   | CDN           | A shared cache the shop puts in front of its server (step 4) |
| Shop server   | service | Shop server   | The origin server; it sets `Cache-Control`                   |
| Phone         | mobile  | Phone         | A second shopper, so sharing at the CDN is visible           |

**Wires:** the laptop's requests always pass through its browser cache, which answers them
itself when it can. In chapter 1 the browser cache talks to the Shop server directly; from
step 4 on, the shop has put a CDN in front of its server, and requests go browser cache → CDN →
Shop server. The phone talks to the CDN. Every wire except laptop → browser cache is drawn only
while a step uses it, so each step shows one path (Review 2).

**Layout** (look-dev screenshots: `.playwright-mcp/cc/look-dark-mid.png`,
`look-light-end.png`): the laptop on the left, its browser cache to the right of it, the Shop
server on the right; the CDN at the back between them; the phone in front on the left, its
label below. No labels overlap in either theme.

**No engine change and no new shapes:** packets, statuses and badges. The browser cache and the
CDN share the `cache` shape; their labels and roles tell them apart (Review 10).

---

## Chapter 1: Fresh or stale

### Step 1. No caching

**Scene:** the laptop asks for product 42. The request passes through the browser cache to the
Shop server, and the answer comes back with `Cache-Control: no-store`, so the browser cache
keeps nothing ("no-store · nothing kept"). The shopper opens the page again, and the whole trip
happens again ("visit 2 · downloaded again"). The CDN at the back stays dark: it joins in
step 4.

#### Beginner

> Every time you want to read the shop's catalogue, you walk all the way to the shop and get a
> brand-new copy, even if you got one five minutes ago. That's slow, and the shop has to print
> a copy for everyone, every time.

> **Like in real life:** going to the library every evening for the same book, because you
> always give it back at the door.

#### Advanced

> - **`Cache-Control`** is the response header that tells every cache on the way what it may
>   do with this response: store it or not, for how long, and who may share it (RFC 9111).
> - **`no-store`** really means nothing is kept: every visit costs a full round trip and the
>   whole body, for the shopper and for the server.
> - **No header isn't the same as "don't cache".** A response without `Cache-Control` can still
>   be stored and reused for a while: _heuristic caching_. RFC 9111 suggests at most about 10%
>   of the time since `Last-Modified`, so a file last changed a year ago may be reused for
>   weeks. Always send an explicit `Cache-Control`.

> **Example:**
>
> ```http
> GET /api/products/42 HTTP/1.1
>
> HTTP/1.1 200 OK
> Content-Type: application/json
> Cache-Control: no-store
>
> {"id":42,"name":"Kettle","price":3900}
> ```

**Terms:** Cache-Control · Heuristic caching

### Step 2. A copy with an expiry time

**Scene:** this time the answer carries `Cache-Control: max-age=600`, and the browser cache
keeps it ("stored · fresh for 600 s"). The shopper opens the page again: the request stops at
the browser cache, which answers at once ("from cache · no request"). Nothing goes to the Shop
server.

#### Beginner

> Now the shop says: “keep this copy, it's good for ten minutes”. Your browser puts it in its
> own little cupboard. Next time, it takes the copy from the cupboard instead of walking to the
> shop.

> **Like in real life:** milk with a “best before” date: until then, you just take it from the
> fridge.

#### Advanced

> - **A private cache** belongs to one user: the browser's HTTP cache.
> - **Fresh vs stale:** a stored response is _fresh_ while its age is below `max-age` seconds,
>   and may be reused without asking the server. After that it's _stale_ (step 3).
> - **Zero requests:** a fresh hit sends nothing at all, which is faster than any server. The
>   other side of it: until the copy goes stale, the server can't take it back.
> - **`Expires`** is the older way to say the same thing with a date; when both are present,
>   `max-age` wins.

> **Example:**
>
> ```http
> HTTP/1.1 200 OK
> Content-Type: application/json
> Cache-Control: max-age=600
> ETag: "v7"
> ```
>
> ```text
> 0 s     stored, fresh
> 590 s   still fresh: used straight from the cache, no request
> 600 s   stale: must be checked first (step 3)
> ```

**Terms:** Private cache · Fresh · max-age

### Step 3. Stale, then checked

**Scene:** ten minutes later the copy is stale ("10 min later · stale"). The laptop asks again;
the browser cache doesn't throw its copy away but asks the Shop server whether version `"v7"` is
still current (`If-None-Match: "v7"`). It is: `304 Not Modified`, no body. The browser cache
uses its copy and counts it fresh again ("304 · fresh for 600 s again").

#### Beginner

> After ten minutes the copy might be old, so your browser asks the shop: “I have version 7,
> is it still the latest?” The shop says “yes, still the same”, which is a very short answer.
> Your browser keeps using its copy for another ten minutes.

> **Like in real life:** phoning the cinema to ask whether the times in your old flyer are
> still right, instead of picking up a new flyer.

#### Advanced

> - **Revalidation:** a stale copy with a validator (`ETag` or `Last-Modified`) becomes a
>   conditional request (`If-None-Match`, `If-Modified-Since`). See HTTP Protocol, step 3.
> - **A `304` freshens the stored response:** its headers update the stored ones, so the new
>   `max-age` starts again from now. Only headers travel, not the body.
> - **`must-revalidate`:** caches may sometimes serve a stale copy (for example when the server
>   can't be reached). `must-revalidate` forbids that: if the check fails, the cache answers
>   with an error (usually `504`) instead.
> - **Serving stale on purpose** while checking in the background is `stale-while-revalidate`,
>   its own module.

> **Example:**
>
> ```http
> GET /api/products/42 HTTP/1.1
> If-None-Match: "v7"
>
> HTTP/1.1 304 Not Modified
> Cache-Control: max-age=600
> ETag: "v7"
> ```

**Terms:** Stale · Revalidation

---

## Chapter 2: Who may keep a copy

### Step 4. A shared cache: the CDN

**Scene:** the shop puts a CDN in front of its server. The product now comes with
`Cache-Control: max-age=60, s-maxage=600`. The laptop's request goes through the CDN to the
Shop server; on the way back the CDN keeps a copy ("stored · shared for 600 s") and the browser
cache keeps one too ("browser keeps it 60 s"). Then the phone asks for the same product: the CDN
answers from its copy with `Age: 42` ("from the CDN · Age: 42"), and the Shop server isn't asked
at all ("1 request · 2 shoppers").

#### Beginner

> The shop opens a little kiosk near your street that keeps copies of the catalogue for
> everyone. The first person who asks makes the kiosk fetch one; everyone after that gets theirs
> from the kiosk, much closer and much faster. The shop only had to send one copy.

> **Like in real life:** a newsstand: the newspaper is printed once, and everyone on your street
> buys their copy at the corner.

#### Advanced

> - **A shared cache** stores responses for many users: a CDN, a reverse proxy. A response with
>   `max-age` is already shareable; `public` is only needed in special cases, such as a
>   response to a request with `Authorization`.
> - **`s-maxage`** gives shared caches their own lifetime, overriding `max-age` for them only:
>   here the CDN keeps the product 10 minutes, browsers 1 minute. It also means a stale copy at
>   the CDN must be checked before reuse.
> - **`Age`** says how long the copy has been in shared caches. The phone's browser counts it:
>   with `max-age=60` and `Age: 42`, its copy is fresh for only 18 more seconds.
> - **The cache key** is the URL (and method). **`Vary`** adds request headers to it:
>   `Vary: Accept-Language` keeps the English and Sinhala versions apart. Avoid
>   `Vary: User-Agent` (thousands of variants, so almost no hits).
> - **More at the CDN:** identical requests arriving together may be collapsed into one;
>   `CDN-Cache-Control` (RFC 9213) sets a lifetime for CDNs only; a CDN can usually be purged
>   on demand (CDN Caching, Cache Invalidation). A successful `POST`, `PUT` or `DELETE` to a URL
>   makes caches on the way drop their copy of it.

> **Example:**
>
> ```http
> HTTP/1.1 200 OK                         (from the Shop server)
> Cache-Control: max-age=60, s-maxage=600
> ETag: "v7"
>
> HTTP/1.1 200 OK                         (to the phone, from the CDN)
> Cache-Control: max-age=60, s-maxage=600
> ETag: "v7"
> Age: 42
> ```

**Terms:** Shared cache · CDN · s-maxage · Age · Cache key · Vary

### Step 5. Only for this browser: `private`

**Scene:** the laptop asks for the shopper's own account (`GET /api/me`, with the session
cookie). The answer is `Cache-Control: private, max-age=60`: the CDN passes it on without
keeping it ("private · not stored here"), and the browser cache keeps it ("kept for this
browser only").

#### Beginner

> Your own shopping list is just for you. The kiosk passes it on to you but never keeps a copy
> for anyone else. Only your own cupboard at home may keep it.

> **Like in real life:** a letter with your name on it: the post office delivers it, but
> doesn't make copies for the neighbours.

#### Advanced

> - **`private`:** shared caches must not store the response; the browser's cache may.
> - **Cookies don't protect you.** A cookie isn't part of the cache key, and its presence
>   doesn't make a response private: without `private`, a CDN that follows the origin's headers
>   may store the account page and give it to the next shopper (scenario "Personal data in a
>   shared cache"). Use `private` rather than `Vary: Cookie`.
> - **`private` isn't secrecy:** it only decides where copies may be stored; the content still
>   needs HTTPS.
> - **A common setting for personal pages:** `Cache-Control: no-cache, private` (step 6).

> **Example:**
>
> ```http
> GET /api/me HTTP/1.1
> Cookie: session=a81f…
>
> HTTP/1.1 200 OK
> Cache-Control: private, max-age=60
>
> {"name":"Shopper A","email":"a@example.com"}
> ```

**Terms:** private

### Step 6. `no-cache` vs `no-store`

**Scene:** two requests. The stock level comes with `no-cache`: the browser cache has a copy but
must ask first. It checks through the CDN with the Shop server, gets `304`, and uses its copy
("no-cache · asked · 304"). Then the saved cards come with `no-store`: the request goes all the
way, the full answer comes back, and neither cache keeps it ("no-store · nothing kept").

#### Beginner

> Two different rules. “Keep it, but call me before you use it” is **no-cache**: you keep the
> paper, and every time you ask the shop whether it's still right. “Don't keep it at all” is
> **no-store**: you get a new one every time and throw it away after.

> **Like in real life:** no-cache is a train timetable you keep but check online before every
> trip; no-store is a receipt with your card number that you shred at once.

#### Advanced

> - **`no-cache` doesn't mean "don't cache".** Caches may store the response but must
>   revalidate it before every reuse. With an `ETag`, most answers are a tiny `304`.
> - **`no-store`:** no cache may store it. Use it for sensitive data. It has costs: every visit
>   downloads everything, and pages sent with `no-store` may not get the browser's
>   back/forward cache.
> - **`no-store` doesn't delete** a copy stored earlier under the same URL; only `no-cache`
>   makes the browser check every time.
> - **Skip the "kitchen-sink" header** (`no-store, no-cache, max-age=0, must-revalidate,
proxy-revalidate`): MDN recommends `no-cache` (with `private` for personal data) instead.

> **Example:**
>
> ```http
> GET /api/products/42/stock HTTP/1.1
> If-None-Match: "s3"
>
> HTTP/1.1 304 Not Modified
> Cache-Control: no-cache
> ETag: "s3"
>
> GET /api/payment-methods HTTP/1.1
>
> HTTP/1.1 200 OK
> Cache-Control: no-store
> ```

**Terms:** no-cache · no-store

---

## Chapter 3: In practice

### Step 7. Hashed files and HTML that always checks

**Scene:** the shop deploys a new version ("deployed · app.8c1d.js"). The laptop opens the shop:
`index.html` is `no-cache`, so it's checked through the CDN, and the new HTML comes back
("index.html checked · new"). It points to `app.8c1d.js`, which isn't in any cache yet, so it's
downloaded once and kept for a year ("app.8c1d.js · kept a year"). The old `app.3f9a.js` simply
isn't asked for any more.

#### Beginner

> The shop's instructions page always gets checked, so you always know the latest version. The
> big pieces it points to have their version in their name: “app number 8c1d”. When the shop
> changes a piece, it gets a new name, so your browser can keep the old ones for a long time
> without ever getting confused.

> **Like in real life:** a recipe book that says “use the sauce from jar 8c1d”: a new sauce
> gets a new jar number, so you never use the old one by mistake.

#### Advanced

> - **Cache busting:** the build puts a content hash in each file name (`app.8c1d.js`). A
>   changed file gets a new URL, so the old URL can safely be cached for a year:
>   `max-age=31536000, immutable`.
> - **`immutable`** (RFC 8246) says the file won't change while it's fresh, so even a reload
>   doesn't revalidate it. (Chrome stopped revalidating subresources on reload anyway.)
> - **The HTML can't be renamed,** so it gets `no-cache` (plus an `ETag`): every visit checks
>   it, usually with a `304`, and a deploy reaches users on their next visit.
> - **Frameworks do this for you:** Next.js sends `public, max-age=31536000, immutable` for
>   its hashed files and doesn't let you override it; Vite's docs ask for `no-cache` on the HTML.

> **Example:**
>
> ```http
> GET /index.html HTTP/1.1
> If-None-Match: "h41"
>
> HTTP/1.1 200 OK
> Cache-Control: no-cache
> ETag: "h42"
>
> GET /assets/app.8c1d.js HTTP/1.1
>
> HTTP/1.1 200 OK
> Cache-Control: max-age=31536000, immutable
> ```

**Terms:** Cache busting · immutable

### Step 8. The front end's side

**Scene:** the shop's code calls `fetch("/api/products/42")`. The copy is fresh, so the browser
cache answers ("DevTools: (disk cache)"). Then the code asks with `cache: "no-cache"`: the browser
checks through the CDN with the Shop server and gets `304` ('cache: "no-cache" · 304').

#### Beginner

> The shop's own code can say how it wants its copies: “use the cupboard if you can” or
> “check with the shop first, please”. And in the browser's developer tools you can see where
> every answer came from: the shop, or the cupboard.

> **Like in real life:** telling your friend “if you've got today's paper, give me that one,
> otherwise get a new one”.

#### Advanced

> - **`fetch()` follows the HTTP cache** by default. Its `cache` option changes that:
>   `no-cache` (always revalidate), `reload` (skip the cache, then store), `no-store`, and
>   `force-cache` (use any copy, even stale).
> - **Reload vs force reload:** a reload revalidates the page (`Cache-Control: max-age=0` with
>   validators); a force reload asks for everything again (`Cache-Control: no-cache`, no
>   validators).
> - **DevTools:** Chrome's Network panel shows "(disk cache)" or "(memory cache)" in the Size
>   column for answers that never left the browser. "Disable cache" lets you test a first visit.
> - **A data library's cache is a different thing:** TanStack Query and SWR keep answers in
>   memory by their own rules (in TanStack Query, `staleTime`), on top of the HTTP cache. Know
>   which one you're tuning.

> **Example:**
>
> ```ts
> // Fresh copy? Answered from the HTTP cache, no request.
> await fetch("/api/products/42");
>
> // Always check with the server first (a 304 if nothing changed).
> await fetch("/api/products/42", { cache: "no-cache" });
> ```

**Terms:** Cache mode

---

## Scenarios

### HTML cached for a day (branches from step 7)

This scenario has one step.

1. **The old page, the new server.**
   - _Scene:_ `index.html` was served with `max-age=86400` yesterday, so the browser cache still
     counts it fresh. Overnight the shop deployed: the old files were deleted from the server
     ("deploy · old files deleted") and the CDN was purged ("purged on deploy"). The laptop
     opens the shop: the old HTML and the old `app.3f9a.js` come straight from the browser
     cache ("old index.html · fresh 1 day"). The shopper clicks Checkout: the page loads
     `checkout.71ab.js`, which was never loaded on this laptop. The request goes through the
     purged CDN to the Shop server, which no longer has it: `404` (error tone,
     "404 · checkout.71ab.js gone").
   - _Beginner:_ Your browser kept yesterday's instructions page for a whole day. It still says
     “use the checkout from jar 71ab”, but the shop threw that jar away last night. You click
     Checkout and nothing happens.
   - _Advanced:_ A stored response can't be called back: the server never hears from that
     browser until the copy goes stale (`Clear-Site-Data: "cache"` only reaches a browser that
     makes some other request). Lazily loaded chunks fail first, because they aren't in the
     cache yet. Vite's docs describe exactly this after a deploy. Fixes: `no-cache` on the HTML
     (step 7), keeping the previous build's files online for a while (which also helps tabs
     left open), and reloading on a failed chunk (`vite:preloadError`).

### Personal data in a shared cache (branches from step 5)

This scenario has one step.

1. **The wrong account.**
   - _Scene:_ the account page is sent with `Cache-Control: max-age=60`, without `private`.
     The laptop (Shopper A) asks first; the CDN keeps a copy ("stored · for everyone 60 s").
     Twelve seconds later the phone (Shopper B, with a different cookie) asks for `/api/me`.
     Same URL, so the CDN answers from its copy with `Age: 12`, and the phone shows Shopper A's
     name and email (error tone, "shows Shopper A's account").
   - _Beginner:_ The kiosk kept a copy of your shopping list as if it were the catalogue. When
     your neighbour asked for “my list”, the kiosk handed them yours.
   - _Advanced:_ The cache key is the URL; the `Cookie` header isn't part of it. RFC 9111 only
     stops shared caches from reusing responses to requests with `Authorization` (unless the
     response allows it), not with cookies. Fix: `private` (or `no-cache, private`) on anything
     personal, and check what your CDN does with cookies and `Set-Cookie` by default.

---

## Components

### Laptop (client)

- **Purpose:**
  - _Beginner:_ a shopper using the shop's website on a laptop.
  - _Advanced:_ the browser: the page and its `fetch()` calls. Every request goes through the
    browser's HTTP cache first.
- **Technologies:** any browser; `fetch()` with its `cache` option; DevTools' Network panel.

### Browser cache (cache)

- **Purpose:**
  - _Beginner:_ the browser's own cupboard of copies, just for this shopper.
  - _Advanced:_ a private cache: stores responses by URL (and `Vary`), reuses fresh ones,
    revalidates stale ones, and may store `private` responses.
- **Technologies:** the HTTP cache built into every browser (on disk and in memory).

### CDN (cache)

- **Purpose:**
  - _Beginner:_ the kiosk near your street that keeps copies for everyone.
  - _Advanced:_ a shared, managed cache in front of the origin: follows `s-maxage`, `private`
    and `no-store` (unless it's set up to do otherwise), adds `Age`, collapses identical
    requests and can be purged on demand.
- **Technologies:** Cloudflare, Fastly, Akamai, Amazon CloudFront; a reverse proxy such as
  NGINX or Varnish works the same way.

### Shop server (service)

- **Purpose:**
  - _Beginner:_ the shop itself, which makes the pages and decides how long copies are good
    for.
  - _Advanced:_ the origin server: sets `Cache-Control`, `ETag` and `Vary` on every response and
    answers conditional requests with `304`.
- **Technologies:** any web framework or static host; Next.js and Vite builds set long-lived
  headers on hashed files.

### Phone (mobile)

- **Purpose:**
  - _Beginner:_ another shopper, on a phone.
  - _Advanced:_ a second browser with its own (here empty) cache; it shows what a shared cache
    gives other users, for better and for worse.
- **Technologies:** a mobile browser.

## Glossary (all terms used above)

Age · Cache busting · Cache key · Cache mode · Cache-Control · CDN · Fresh · Heuristic caching ·
immutable · max-age · no-cache · no-store · Private cache · private (directive) · Revalidation ·
s-maxage · Shared cache · Stale · Vary

## Review

1. **Illustrative values:** product 42 and its `ETag "v7"`, the 600 s and 60 s lifetimes,
   `Age: 42` and `Age: 12`, the file hashes and "10 minutes later". Time is compressed on
   screen. _Recommended._

2. **The shop adds a CDN in step 4.** Chapter 1 goes from the browser cache straight to the Shop
   server, and the CDN stays dark at the back until step 4. With a CDN in the path from step 1,
   it would also keep copies of the `max-age` product and blur the browser-cache lessons. Wires
   are drawn only while a step uses them. _Recommended._

3. **The phone's own browser cache isn't drawn.** The phone always arrives with an empty cache
   (a first visit); its part says it has a cache of its own. _Recommended._

4. **Step 4 uses `max-age=60, s-maxage=600`, not `public`** as the plan said. The fact check
   showed `public` is unnecessary for a response that already has `max-age`; it matters only
   for requests with `Authorization`, which the Advanced text says. _Recommended._

5. **Scenario "Personal data in a shared cache" is caused by a missing `private`** on a
   cookie-based response with `max-age=60`, not by `public` as in the plan. That's the more
   common real mistake: cookies aren't part of the cache key, and RFC 9111 protects only
   `Authorization` requests. _Recommended._

6. **Scenario "HTML cached for a day" breaks on a lazily loaded file** (`checkout.71ab.js`), not
   on the main bundle: the old bundle is still in the browser cache too, so the page opens and
   then fails at checkout. The CDN is purged on deploy, so it can't help either. Vite's docs
   describe this case. _Recommended._

7. **DevTools labels:** "(disk cache)" and "(memory cache)" are what Chrome shows in the Size
   column; the Chrome docs page I checked doesn't spell them out (its "Disable cache" checkbox
   is documented). Step 8 says "Chrome's Network panel shows…" and names no other browser.
   _Recommended._ Alternative: a neutral badge ("from cache · no request").

8. **Not covered** (one line each at most): `stale-while-revalidate` and `stale-if-error`,
   weak `ETag`s, CDN purging and `CDN-Cache-Control`, request collapse, service-worker caches,
   the back/forward cache, and the qualified forms `private="…"` / `no-cache="…"` (rarely
   implemented). _Recommended._

9. **What the fact check changed or sharpened:**
   - **`public` is rarely needed** (RFC 9111 5.2.2.9, MDN): Review 4.
   - **Cookies don't make a response private** (MDN), and only `Authorization` requests are
     protected in shared caches (RFC 9111 3.5): Review 5.
   - **The failing chunk after a deploy** comes from Vite's docs, with its fix
     (`no-cache` HTML, `vite:preloadError`): Review 6.
   - **`no-store` doesn't delete an older stored copy** and can cost the back/forward cache
     (MDN), in step 6.
   - **Heuristic freshness:** RFC 9111 gives no algorithm but suggests "no more than some
     fraction" of the time since `Last-Modified`, typically 10%, in step 1.
   - **Chrome doesn't revalidate subresources on reload** (MDN), so `immutable` mostly matters
     for other browsers, in step 7.
   - **`must-revalidate`** makes a cache answer with an error (`504`) rather than a stale copy
     when it can't check, in step 3.

10. **The browser cache and the CDN use the same `cache` shape** and colour; their labels and
    roles ("Private cache", "Shared cache") tell them apart, and that both are caches is the
    point of chapter 2. No new shape. _Recommended._
