# Module script: Stale-While-Revalidate, answer now and refresh in the background

- **Status:** Approved 2026-12-06 (Phase 7, checkpoint 1) with all ten review items.
- **Plan approved** 2026-12-06 with all seven recommendations:
  - chapters move from the browser to the CDN to the app;
  - scenarios "s-maxage turns it off" (from step 4) and "A price that's too stale" (from
    step 8);
  - the Product card as its own `widget` part in chapter 3;
  - code examples for both the SWR library and TanStack Query;
  - service-worker stale-while-revalidate as one line in step 8;
  - the branch made from `main` after the HTTP Cache-Control merge.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It builds on HTTP Cache-Control (fresh and stale, `max-age`, `Age`, `s-maxage`, revalidation)
  and uses the same scene, product and parts, plus the Product card.
- **Fact check, done before the plan (2026-12-05)** against:
  - RFC 5861 (`stale-while-revalidate` and `stale-if-error`; an Informational RFC) and RFC 9111
    §4.2.4 (when a cache may serve stale) and §5.2.2.10 (`s-maxage`);
  - MDN: the `Cache-Control` reference and its browser-compatibility data;
  - Cloudflare's cache docs ("Cache-Control" and "Revalidation");
  - the SWR README and API page, and TanStack Query's "Important Defaults";
  - web.dev, "Keeping things fresh with stale-while-revalidate".

  Values that aren't from a source are _illustrative_ (Review 1). What the check changed or
  sharpened is in Review 9.

- **Changes made while building:**
  - **Camera:** every step frames the whole scene; parts a step doesn't use stay dimmed.
  - **Timing:** every step plays in about 4–10 seconds at 1×; the slow server's 800 ms is shown
    as a longer pulse on the Shop server. The scenario "A price that's too stale" (three trips)
    is the longest.
  - **Badges that are replaced:** in step 2 the browser cache's "70 s later · stale" becomes
    "refreshed · v8 for next time"; in step 4 the CDN's "70 s later · stale" becomes "stale · 2
    shoppers at once"; in step 6 the card's "cached 39.00 · shown at once" becomes "re-rendered ·
    35.00"; in "A price that's too stale" the Shop server's "price now 45.00" becomes "charged
    45.00".
  - **Step 4:** "1 refresh in the background" is on the Shop server.
  - **Step 8:** the description's background refresh is answered by the CDN (`304`), so it
    doesn't reach the Shop server.
  - **Scenarios:** each scenario step has an everyday example too, like the main path.
  - **Sinhala badges** are kept short ("7 min later" reads "විනාඩි 7").

---

## Learning objectives

After this module, the learner can:

1. Explain what `stale-while-revalidate=N` allows: a stale copy served at once, a revalidation in
   the background, and what happens once the window has passed.
2. Say who benefits: in the browser, the refreshed copy is for the next visit; at a CDN, many
   shoppers are answered at once while one request refreshes the copy.
3. Use `stale-if-error` to keep serving an old copy while the server fails, and know its limits.
4. Avoid the `s-maxage` trap, which turns stale serving off at shared caches.
5. Explain how SWR and TanStack Query apply the same idea inside the page, and how their cache
   stacks on top of the HTTP cache.

## The running example

The same product as in HTTP Cache-Control, from a server that's sometimes slow (800 ms):

```http
GET /api/products/42 HTTP/1.1

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: max-age=60, stale-while-revalidate=300
ETag: "v7"

{"id":42,"name":"Kettle","price":"39.00"}
```

| Time after the copy was made | State of the copy        | What the next request gets                    |
| ---------------------------- | ------------------------ | --------------------------------------------- |
| 0–60 s                       | fresh                    | the copy, no request                          |
| 60–360 s                     | stale, inside the window | the copy at once; a refresh in the background |
| after 360 s                  | stale, past the window   | a wait for the server                         |

The price changes from 39.00 to 35.00 (`ETag "v8"`) during chapter 1, and to 45.00 in the
scenario "A price that's too stale".

**Illustrative values** (Review 1): product 42, the prices and `ETag`s, the 800 ms server, the
60 s and 300 s windows, "70 s later", "7 min later", "15 min later" and the `Age` values.
Playback compresses time, and badges show the real values.

## The scene

| Part          | Shape   | Label         | Role                                                            |
| ------------- | ------- | ------------- | --------------------------------------------------------------- |
| Laptop        | client  | Laptop        | A shopper's browser                                             |
| Product card  | widget  | Product card  | The page's data hook (SWR or TanStack Query); chapter 3         |
| Browser cache | cache   | Browser cache | The laptop browser's own cache (private)                        |
| CDN           | cache   | CDN           | A shared cache in front of the Shop server; from chapter 2      |
| Shop server   | service | Shop server   | The origin server; sets `Cache-Control`; slow (800 ms) at times |
| Phone         | mobile  | Phone         | A second shopper; chapter 2                                     |

**Wires:** as in HTTP Cache-Control. The laptop's requests pass through its browser cache; in
chapter 1 the browser cache talks to the Shop server directly, and from chapter 2 through the
CDN. The phone talks to the CDN. In chapter 3 the Product card's requests go through the same
browser cache (Review 2). Every wire except laptop → browser cache is drawn only while a step
uses it.

**Layout** (look-dev screenshots: `.playwright-mcp/swr/look-dark-mid.png`,
`look-light-end.png`): HTTP Cache-Control's layout, with the Product card in front of the laptop
on the left, its label below. No labels overlap in either theme.

**No engine change and no new shapes:** the background refresh is a packet that keeps travelling
after the stale answer has been shown.

---

## Chapter 1: In the browser

### Step 1. The wait at expiry

**Scene:** the laptop's browser cache holds product 42 with `max-age=60`. Seventy seconds later
the copy is stale ("70 s later · stale"). The shopper opens the page: the browser cache asks the
Shop server (`If-None-Match: "v7"`), the slow server takes 800 ms, and the answer is a `304`
("waited 800 ms for a 304").

#### Beginner

> Your copy of the catalogue just went out of date. Before you can look at it, someone has to
> run to the shop and ask “is this still right?”, and you stand at the door until they're back.
> The answer was “yes, nothing changed”, but you still had to wait.

> **Like in real life:** a fridge that won't open until someone has phoned the dairy to ask if
> the milk is still good.

#### Advanced

> - **With only `max-age`,** a stale copy must be revalidated before it's used (HTTP
>   Cache-Control, step 3). The visitor who arrives first after expiry pays the whole round trip
>   plus the server's time.
> - **A `304` saves bytes, not time:** the body doesn't travel, but the wait is the same.
> - **Who pays:** on a busy site, a few visitors in every `max-age` period; on a quiet one,
>   almost every visitor.

> **Example:**
>
> ```text
> 0 s     200, Cache-Control: max-age=60        stored, fresh
> 70 s    stale → If-None-Match: "v7"           the page waits…
> 870 ms  304 Not Modified                      …800 ms for nothing new
> ```

**Terms:** Stale · Revalidation

### Step 2. Stale, but at once

**Scene:** the answer now says `Cache-Control: max-age=60, stale-while-revalidate=300`. Seventy
seconds later the shopper opens the page: the browser cache hands over its stale copy at once
("stale · shown at once", price 39.00) and, at the same time, asks the Shop server in the
background. The price has changed: a new `200` with 35.00 (`ETag "v8"`) is stored ("refreshed ·
v8 for next time"). The page still shows 39.00 this time.

#### Beginner

> Now the shop says: “if your copy is a bit old, use it anyway, and we'll swap it for a new one
> while you read”. You start reading at once. While you read, a new copy arrives and goes in the
> cupboard. You'll see it next time you look.

> **Like in real life:** reading yesterday's newspaper over breakfast while today's is being
> delivered to the doorstep.

#### Advanced

> - **`stale-while-revalidate=N`** (RFC 5861) lets a cache serve a stale response for up to `N`
>   seconds after it expires, provided it revalidates it in the background, without blocking.
> - **In the browser, the refresh is for next time:** the response the page gets is the stale
>   one; the background request only updates the stored copy (web.dev). The page doesn't learn
>   about 35.00 until its next request.
> - **The budget:** `max-age` plus `stale-while-revalidate` is the longest a visitor may see an
>   old copy: here 6 minutes.
> - **Support:** Chrome 75, Firefox 68, Safari 14 (MDN). Browsers that don't support it ignore it
>   and fall back to `max-age`. RFC 5861 is Informational, not a standard, but it's widely
>   implemented.

> **Example:**
>
> ```http
> HTTP/1.1 200 OK
> Content-Type: application/json
> Cache-Control: max-age=60, stale-while-revalidate=300
> ETag: "v7"
> ```
>
> ```text
> 70 s   stale, inside the window → the page gets 39.00 at once
>        in the background: If-None-Match: "v7" → 200, ETag "v8", price 35.00 (stored)
> 90 s   the next visit gets 35.00, fresh
> ```

**Terms:** stale-while-revalidate · Background revalidation · Staleness budget

### Step 3. Past the window

**Scene:** the shopper comes back seven minutes after the copy was stored: past `max-age` plus
the window ("7 min later · past the window"). The browser cache may no longer use its copy, so
the page waits for the Shop server again ("waited 800 ms").

#### Beginner

> The “use it anyway” promise has a time limit. If your copy is far too old, the shop wants you
> to wait for a new one, just like before.

> **Like in real life:** yesterday's newspaper is fine with breakfast; last week's isn't.

#### Advanced

> - **After `max-age + stale-while-revalidate`,** the copy is "truly stale" (RFC 5861): the next
>   request blocks and is handled normally.
> - **The window and the traffic decide who waits.** A background refresh only happens when a
>   request arrives inside the window. On a quiet page, many visits fall outside it; a longer
>   window helps them, at the cost of older content.
> - **Choose both numbers together:** RFC 5861's example is that with both set to 600, the server
>   must accept a copy up to 20 minutes old.

> **Example:**
>
> ```text
> Cache-Control: max-age=60, stale-while-revalidate=300
>
> 0–60 s      fresh                  no request
> 60–360 s    stale, in the window   at once + background refresh
> 420 s       past the window        wait for the server
> ```

**Terms:** Staleness budget

---

## Chapter 2: At the CDN

### Step 4. Many shoppers, one refresh

**Scene:** the CDN holds the product with `max-age=60, stale-while-revalidate=300`. Seventy
seconds later the laptop and the phone ask for it, both on their first visit today ("empty ·
first visit"). The CDN answers both at once from its stale copy ("stale · 2 shoppers at once")
and sends one request to the Shop server in the background ("1 refresh in the background"). The
next shoppers get the new copy.

#### Beginner

> The kiosk's copy of the catalogue just went out of date. Instead of making everyone in the
> queue wait, the kiosk hands out the old copy and sends one helper to fetch a new one. Nobody
> waits, and the shop only has to answer one helper.

> **Like in real life:** a café that keeps serving from the pot while one fresh pot brews.

#### Advanced

> - **At a CDN the gain multiplies:** every shopper inside the window gets an instant answer, and
>   one revalidation refreshes the copy for all of them.
> - **Asynchronous at the edge:** Cloudflare, for example, serves the first request after expiry
>   stale with status `UPDATING`, keeps doing so until the origin answers, then serves `HIT`.
> - **Use `max-age` with `stale-while-revalidate`, not `s-maxage`:** `s-maxage` forbids shared
>   caches from serving stale (scenario "s-maxage turns it off"). For a longer lifetime at the
>   edge than in browsers, set it in the CDN's own settings.
> - **The window doesn't change correctness, only who waits:** content may be up to
>   `max-age + stale-while-revalidate` old either way.

> **Example:**
>
> ```text
> CDN copy: Cache-Control: max-age=60, stale-while-revalidate=300
>
> 70 s   laptop → CDN   200, Age: 70   (stale, at once)
> 70 s   phone  → CDN   200, Age: 70   (stale, at once)
>        CDN → Shop server: If-None-Match: "v7"   (one request, in the background)
> 72 s   anyone → CDN   200, Age: 1    (refreshed)
> ```

**Terms:** Background revalidation · Age

### Step 5. When the server fails: `stale-if-error`

**Scene:** the answer also says `stale-if-error=3600`. Fifteen minutes later, past the
stale-while-revalidate window, the phone asks. The CDN tries the Shop server, which answers
`500` ("500 · server error"). Instead of passing the error on, the CDN serves its old copy
("stale-if-error · Age: 900"), and the phone shows the product ("product shown · not an error").

#### Beginner

> The shop is closed for a while. Instead of telling you “sorry, nothing today”, the kiosk gives
> you its old copy of the catalogue. It's a bit out of date, but much better than nothing.

> **Like in real life:** the radio replays yesterday's weather forecast when the weather station
> is off the air.

#### Advanced

> - **`stale-if-error=N`** (RFC 5861): when revalidation meets an error, the cache may serve
>   the stale copy for up to `N` seconds after it expired. Errors here are `500`, `502`, `503`
>   and `504` (and a server it can't reach); a `404` is a real answer and replaces the copy.
> - **After `N`,** the error goes through. Here: up to `60 + 3600` seconds after the copy was
>   made.
> - **Mostly a CDN feature:** MDN's browser-compatibility data has no entry for it. Cloudflare
>   documents it, and ignores it when `s-maxage`, `must-revalidate` or `no-cache` apply.
> - **It hides outages from users, not from you:** watch the origin's errors, or the CDN can
>   quietly serve old content for an hour.

> **Example:**
>
> ```http
> Cache-Control: max-age=60, stale-while-revalidate=300, stale-if-error=3600
>
> GET /api/products/42           (from the CDN to the Shop server, 900 s later)
> HTTP/1.1 500 Internal Server Error
>
> HTTP/1.1 200 OK                (from the CDN to the phone)
> Age: 900
> ```

**Terms:** stale-if-error

---

## Chapter 3: In the app

### Step 6. The same idea in a data library

**Scene:** the shopper comes back to the tab. The Product card already has the product in the
library's memory cache and shows it at once ("cached 39.00 · shown at once"). Because the data
counts as stale, the card refetches through the browser cache and the CDN to the Shop server
(the API is `no-cache` here, so the request goes all the way). The new price comes back and the
card re-renders ("re-rendered · 35.00"), on the same visit.

#### Beginner

> The card on the page remembers what it showed last time and shows it straight away. Then it
> quietly asks the shop again, and if anything changed, it updates itself while you watch. No
> blank card, no spinner.

> **Like in real life:** a scoreboard that shows the last score at once, then changes the
> number when the new score comes in.

#### Advanced

> - **SWR** is named after the HTTP directive: it "first returns the data from cache (stale),
>   then sends the request (revalidate), and finally comes with the up-to-date data again". It
>   revalidates on focus by default and dedupes identical requests within 2 seconds.
> - **TanStack Query** treats cached data as stale by default (`staleTime: 0`) and refetches
>   stale queries in the background when a component mounts, the window is refocused or the
>   network reconnects. Unused queries are dropped after 5 minutes (`gcTime`).
> - **The difference from the HTTP directive:** the library updates the page on the same visit;
>   the browser's HTTP cache only updates its stored copy for next time.

> **Example:**
>
> ```text
> // SWR
> const { data } = useSWR("/api/products/42", fetcher);
>
> // TanStack Query
> const { data } = useQuery({
>   queryKey: ["product", 42],
>   queryFn: () => fetch("/api/products/42").then((r) => r.json()),
>   staleTime: 0, // the default: stale at once, refetched on focus
> });
> ```

**Terms:** Data library · staleTime · Refetch on focus

### Step 7. Two caches stacked

**Scene:** the API now sends `max-age=60`. Twenty seconds later the shopper refocuses the tab, and
the Product card refetches. Its `fetch()` goes through the browser cache, which still has a
fresh copy and answers it without any request ("answered by the HTTP cache"). The card
"refetched", but the price didn't change ("refetch · same old 39.00").

#### Beginner

> The card asks for a new copy, but the cupboard says: “I've got one that's still good, here you
> go”. The card thinks it got a fresh answer. Nobody actually asked the shop.

> **Like in real life:** asking a friend to check the train times online, and they read them off
> the screenshot they took a minute ago.

#### Advanced

> - **`fetch()` uses the HTTP cache by default,** so a library's refetch can be answered from a
>   fresh HTTP copy without reaching the network. The library's `staleTime` and the server's
>   `max-age` add up.
> - **Pick one place to tune freshness:** for data a library manages, send `no-cache` (with an
>   `ETag`, so most checks are a small `304`) and set `staleTime` in the app; or pass
>   `{ cache: "no-cache" }` to `fetch()` in the query function.
> - **In DevTools,** a refetch answered from the HTTP cache shows "(disk cache)" or "(memory
>   cache)" in Chrome's Size column.

> **Example:**
>
> ```text
> // The server: Cache-Control: max-age=60
> // The app:    staleTime: 0 → a refetch on focus…
> // …answered from the HTTP cache for up to 60 s, so nothing new appears.
>
> queryFn: () => fetch("/api/products/42", { cache: "no-cache" }).then((r) => r.json()),
> ```

**Terms:** Cache layers

### Step 8. Choosing the windows

**Scene:** the laptop opens the product page. The description, sent with `max-age=3600,
stale-while-revalidate=86400`, comes straight from the browser cache although it's stale
("description · stale is fine"). The price, sent with `no-cache`, is checked with the Shop server
first ("price · checked · 304").

#### Beginner

> Some things can be a bit old and nobody minds: the description of a kettle hardly ever
> changes. Other things must be right every time: the price you'll pay. So the shop gives each
> one its own rule.

> **Like in real life:** a printed menu can be a week old, but the waiter tells you today's
> specials.

#### Advanced

> - **Ask "how old may this be?"** and set `max-age + stale-while-revalidate` to that. Good fits:
>   descriptions, images, headlines, recommendations, weather.
> - **Poor fits:** prices at checkout, stock levels, balances, anything a user has just changed.
>   Use `no-cache` with an `ETag`, or keep the window short and confirm on the server (scenario
>   "A price that's too stale").
> - **Personal data** still needs `private`; `stale-while-revalidate` doesn't change who may
>   store a copy.
> - **In a service worker,** the same strategy is Workbox's `StaleWhileRevalidate`: you control
>   the cache and can tell the page when a newer copy arrives (the Service Worker Cache module).

> **Example:**
>
> ```http
> GET /api/products/42/description
> Cache-Control: max-age=3600, stale-while-revalidate=86400
>
> GET /api/products/42/price
> Cache-Control: no-cache
> ETag: "p12"
> ```

**Terms:** Staleness budget · stale-while-revalidate

---

## Scenarios

### s-maxage turns it off (branches from step 4)

This scenario has one step.

1. **Everyone waits.**
   - _Scene:_ the Shop server sends `Cache-Control: s-maxage=60, stale-while-revalidate=300`,
     meaning to give the CDN its own lifetime. Seventy seconds later the laptop and the phone
     ask. The CDN may not serve its stale copy, so both wait while it checks with the Shop server
     (warning tone, "EXPIRED · everyone waits"; "waited 800 ms" on both shoppers).
   - _Beginner:_ The shop wrote “kiosk: keep it for one minute” on the catalogue, and that
     special kiosk rule also says “never hand out an old one”. So when it goes out of date, the
     whole queue waits again.
   - _Advanced:_ `s-maxage` carries `proxy-revalidate`'s meaning: a shared cache must not reuse a
     stale copy without revalidating it, and RFC 9111 §4.2.4 forbids serving stale when that
     applies. Cloudflare lists `s-maxage`, `must-revalidate`, `proxy-revalidate` and `no-cache`
     as directives that turn stale serving off (`EXPIRED` instead of `UPDATING`). Fix:
     `max-age=60, stale-while-revalidate=300`, and the CDN's own settings for a longer edge
     lifetime.

### A price that's too stale (branches from step 8)

This scenario has one step.

1. **The page says 39.00, checkout charges 45.00.**
   - _Scene:_ the price is sent with `max-age=3600, stale-while-revalidate=86400`. The shop raises
     the kettle to 45.00. Two hours later the shopper opens the page: the stale copy shows 39.00
     at once ("page shows 39.00"), and the background refresh stores 45.00 for next time. The
     shopper checks out: `POST /api/checkout` isn't cached, and the Shop server charges the real
     price (error tone, "charged 45.00").
   - _Beginner:_ The price tag on the shelf was from yesterday. At the till you pay today's
     price, and that's a nasty surprise.
   - _Advanced:_ A day-long window on a price lets any visitor see a price up to 25 hours old.
     The server must always use its own current price at checkout (it does here), and the page
     should show the price it will charge: a short or no window on prices, `no-cache`, or a
     "price changed" message when the checkout answer differs.

---

## Components

### Laptop (client)

- **Purpose:**
  - _Beginner:_ a shopper using the shop's website on a laptop.
  - _Advanced:_ the browser; its requests go through the HTTP cache, which may answer with a
    stale copy and refresh it in the background.
- **Technologies:** any browser that supports `stale-while-revalidate` (Chrome 75+, Firefox
  68+, Safari 14+).

### Product card (widget)

- **Purpose:**
  - _Beginner:_ the box on the page that shows the kettle and its price.
  - _Advanced:_ a component using a data library: it shows cached data at once, refetches stale
    data in the background, and re-renders with the result.
- **Technologies:** SWR (`useSWR`), TanStack Query (`useQuery`).

### Browser cache (cache)

- **Purpose:**
  - _Beginner:_ the browser's own cupboard of copies.
  - _Advanced:_ a private HTTP cache that honours `stale-while-revalidate`: stale copies inside
    the window are served at once and refreshed in the background, for next time.
- **Technologies:** the HTTP cache built into every browser.

### CDN (cache)

- **Purpose:**
  - _Beginner:_ the kiosk that keeps copies for everyone.
  - _Advanced:_ a shared cache that serves many shoppers stale while one revalidation runs, and
    can serve stale on origin errors (`stale-if-error`).
- **Technologies:** Cloudflare, Fastly, Akamai, Amazon CloudFront; NGINX or Varnish as a reverse
  proxy.

### Shop server (service)

- **Purpose:**
  - _Beginner:_ the shop, which is sometimes slow and sometimes closed.
  - _Advanced:_ the origin: sets `max-age`, `stale-while-revalidate` and `stale-if-error` per
    resource, and answers revalidations (often with `304`).
- **Technologies:** any web framework or host.

### Phone (mobile)

- **Purpose:**
  - _Beginner:_ another shopper, on a phone.
  - _Advanced:_ a second browser that shares the CDN's copy with the laptop.
- **Technologies:** a mobile browser.

## Glossary (all terms used above)

Age · Background revalidation · Cache layers · Data library · Refetch on focus · Revalidation ·
Stale · stale-if-error · stale-while-revalidate · staleTime · Staleness budget

## Review

1. **Illustrative values:** product 42, the prices 39.00, 35.00 and 45.00, the `ETag`s, the 800
   ms server, the windows (60 s, 300 s, 3600 s, 86400 s), the times ("70 s later", "7 min
   later", "15 min later", "two hours later") and the `Age` values. Time is compressed on
   screen. _Recommended._

2. **The Product card's wire goes straight to the browser cache:** the hook's `fetch()` goes
   through the browser's HTTP cache, which is what step 7 shows. The card sits next to the
   laptop as part of its page. _Recommended._

3. **In step 4, both shoppers' browser caches are empty** ("first visit today"), so only the
   CDN's behaviour is in play. _Recommended._

4. **Step 2 says plainly that the page shows the stale price this time** and the refreshed copy
   is for next time (RFC 5861, web.dev). This is the key difference from SWR and TanStack Query
   (step 6). _Recommended._

5. **`stale-if-error` is taught as a CDN feature** (step 5): RFC 5861 defines it for any cache,
   but MDN's compatibility data has no browser entry, and Cloudflare documents its rules (only
   `500`–`504`; ignored with `s-maxage`, `must-revalidate` or `no-cache`). _Recommended._

6. **Scenario "s-maxage turns it off" shows both shoppers waiting** and doesn't claim how many
   requests the CDN sends to the server (that depends on the CDN). _Recommended._

7. **Code examples use the `text` label** (there's no TypeScript label) and show both libraries:
   `useSWR` and TanStack Query v5's `useQuery`. _Recommended._

8. **Not covered** (one line each at most): Workbox's `StaleWhileRevalidate` in detail (Service
   Worker Cache module), CDN-specific settings such as edge TTLs, the `max-stale` request
   directive, the `Warning` header (RFC 5861 mentions it, but RFC 9111 obsoleted it), and
   `keepPreviousData`/placeholder data in libraries. _Recommended._

9. **What the fact check changed or sharpened:**
   - **`s-maxage` turns stale serving off** at shared caches (RFC 9111 §4.2.4, Cloudflare): a new
     scenario, replacing "The server is down" from the plan.
   - **In the browser the refresh is for next time** (web.dev), in step 2.
   - **Browser support:** `stale-while-revalidate` in Chrome 75, Firefox 68, Safari 14 (MDN);
     no browser data for `stale-if-error`, in step 5.
   - **RFC 5861 is Informational,** in step 2.
   - **TanStack Query's defaults** (`staleTime: 0`, refetch on mount, focus and reconnect,
     `gcTime` 5 minutes) and **SWR's** (revalidate on focus, 2-second deduping), in step 6.
   - **Cloudflare's asynchronous revalidation** (`UPDATING`, then `HIT`), in step 4.

10. **The same scene as HTTP Cache-Control,** with the Product card added, so the two modules
    read as one story. _Recommended._
