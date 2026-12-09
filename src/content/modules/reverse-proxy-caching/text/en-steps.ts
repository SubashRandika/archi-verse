import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Reverse Proxy Caching module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/reverse-proxy-caching.md (approved 2026-12-09).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: In front of your servers --------------------------------------------------------
  "a-counter": step(
    "A counter in front of the kitchen",
    "Kai opens the shop. His request reaches one public address (“one address for the shop”), and the proxy passes it to an app server, which builds the Kettle’s page (“builds the page: 300 ms”). Mia opens the same page; the proxy takes turns (“sends to app 1, then 2”), and App server 2 builds it all over again (“and again: 300 ms”). The cache is still empty (“empty for now”).",
    {
      body: [
        p(
          "In a restaurant, you don’t walk into the kitchen. You talk to the person at the counter. They take your order to one of the cooks, and bring your food back. Right now, every bowl of soup is cooked fresh, even if ten people order the same soup.",
        ),
      ],
      example: [
        p(
          "The reception desk of a big office: you never need to know which room the person you want is in.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A reverse proxy",
            "it stands in front of your servers. Clients talk only to it, and it forwards each request to an app server (nginx’s proxy_pass). A forward proxy is the other way round, in front of clients (general).",
          ],
          [
            "Its other jobs",
            "ending TLS, spreading requests over servers (round robin by default in an nginx upstream), compressing, and caching (general; spreading load is Load Balancing).",
          ],
          [
            "Not a CDN",
            "it’s yours, in your data center, next to your servers. A CDN sits near users, in many places (CDN Caching).",
          ],
          [
            "Tried out",
            "two requests to the same address went to app 1 and then app 2 (nginx 1.30.8).",
          ],
        ),
      ],
      example: [code("text", "One address, two app servers", exampleCode.aCounter)],
    },
  ),

  "miss-stored-hit": step(
    "MISS, stored, HIT",
    "The shop turns on caching. Kai asks for the Kettle’s data; the proxy files it under a key (“key: scheme+host+URI”) and looks in its cache (“MISS · not stored yet”). App server 1 answers, with max-age=60, and the proxy keeps a copy (“stored for 60 s”, “X-Cache-Status: MISS”). Mia asks for the same thing; the proxy answers from its cache (“X-Cache-Status: HIT”), and no app server is asked (“not asked ✓”).",
    {
      body: [
        p(
          "Now the counter has a warming shelf. The first bowl of today’s soup comes from the kitchen, and the person at the counter puts a second bowl on the shelf, with a label. When the next person orders the same soup, they hand over the bowl from the shelf. The cooks don’t even look up.",
        ),
      ],
      example: [
        p(
          "A bakery that keeps the most popular bread on the shelf instead of baking each loaf to order.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "proxy_cache",
            "turns it on, with a zone from proxy_cache_path. The default key is $scheme$proxy_host$request_uri. The query is part of it, exactly as sent, so ?a=1&b=2 and ?b=2&a=1 were two misses (tried out).",
          ],
          [
            "Lifetimes come from the app’s headers",
            "X-Accel-Expires first, then Expires or Cache-Control (nginx docs). max-age=60 gave MISS, then HIT, with one app request (tried out).",
          ],
          [
            "See it",
            "add_header X-Cache-Status $upstream_cache_status shows MISS, HIT, BYPASS, EXPIRED, STALE, UPDATING or REVALIDATED (nginx caching guide).",
          ],
          [
            "Varnish",
            "does the same with its own language, VCL, and a key from the URL and host (general).",
          ],
        ),
      ],
      example: [code("text", "Caching on, with a status header", exampleCode.missStoredHit)],
    },
  ),

  "one-cache-for-all": step(
    "One cache for every app server",
    "App server 2 builds the Kettle’s page once (“built once, by app 2”), and the proxy keeps it. When Kai asks, the proxy answers from its cache, though App server 1 never built that page (“HIT, app 1 not asked”). Then the shop deploys, and the app servers restart (“restarting for deploy”). The proxy keeps serving its copies (“HIT during the deploy”).",
    {
      body: [
        p(
          "There’s only one warming shelf, at the counter. It doesn’t matter which cook made the soup: the shelf is for everyone. And when the cooks change their aprons, the soup on the shelf is still there, still warm.",
        ),
      ],
      example: [
        p("A shared fridge in an office kitchen: anyone’s lunch put in it can be found by anyone."),
      ],
    },
    {
      body: [
        list(
          [
            "One cache, shared",
            "a copy made by any app server serves requests that would have gone to any other. A cache inside each app process fills separately on every server (Application Cache) (general).",
          ],
          [
            "It outlives app restarts",
            "the copies are files on the proxy’s disk, not in the app’s memory (nginx docs).",
          ],
          [
            "App servers down",
            "with both stopped, a fresh cached copy was still served as 200 HIT; an address that wasn’t cached got 502 (tried out). Serving stale copies when the app fails is proxy_cache_use_stale error timeout (Stale-While-Revalidate).",
          ],
          ["More app servers, same hit ratio", "adding servers doesn’t split the cache (general)."],
        ),
      ],
      example: [code("text", "Any server’s copy, for everyone", exampleCode.oneCacheForAll)],
    },
  ),

  // ----- Chapter 2: Rules in your config ------------------------------------------------------------
  "wont-keep": step(
    "What the proxy won’t keep",
    "Some answers aren’t kept. The cart sets a cookie (“Set-Cookie → not kept”), the account page says private (“private → not kept”), and an order is a POST (“POST → never cached”). The Kettle’s page has no caching headers at all, so the shop gives it a lifetime in the proxy’s config (“proxy_cache_valid 10m”, “kept 10 min by config”).",
    {
      body: [
        p(
          "Some things never go on the warming shelf. A dish with someone’s name on it. A dish the cook says is “just for this table”. And you can’t put a phone call on a shelf! If the cook forgets to say how long a dish may wait, the restaurant has its own rule: ten minutes, then it goes.",
        ),
      ],
      example: [
        p(
          "A café keeps sandwiches in the display, but your custom order with your name on the cup is made just for you.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "nginx won’t cache",
            "a response with Set-Cookie, or with Vary: * (nginx docs); and, by default, responses with private, no-cache or no-store (nginx caching guide). Only GET and HEAD are cached by default (proxy_cache_methods). All five were tried, and none were stored (tried out).",
          ],
          [
            "No headers, no caching",
            "without Expires or Cache-Control: max-age, nginx doesn’t store the answer (caching guide). proxy_cache_valid 200 10m gives such answers a lifetime, and then it was MISS, then HIT (tried out).",
          ],
          [
            "Overriding is risky",
            "proxy_ignore_headers Set-Cookie Cache-Control makes nginx cache answers the app meant to keep personal (nginx docs; general).",
          ],
          [
            "Varnish is stricter about requests",
            "its built-in VCL doesn’t use the cache when the request has a cookie, or when the response sets one (Varnish docs).",
          ],
          [
            "Request cookies don’t change the nginx key",
            "so a personal answer without Set-Cookie or private would be shared (HTTP Cache-Control, scenario “Personal data in a shared cache”) (general).",
          ],
        ),
      ],
      example: [code("text", "Kept, or not", exampleCode.wontKeep)],
    },
  ),

  "logged-in": step(
    "Logged-in users",
    "Kai logs in. His requests carry a session cookie, so the proxy skips the cache for him (“session cookie → BYPASS”), and App server 1 builds his own page (“builds Kai’s own page”). Mia is a guest and still gets the cached page (“guest page: HIT”). Next, the shop caches one page for everyone and lets the browser fetch Kai’s name on its own (“shell cached, name live”).",
    {
      body: [
        p(
          "Kai has a special order: no nuts! So his soup never comes from the shelf; a cook makes it just for him. Mia has no special order, so she gets the soup from the shelf. And the restaurant gets clever: everyone gets the same bowl from the shelf, and Kai’s name tag is added at the table.",
        ),
      ],
      example: [
        p(
          "A bakery sells the same cake to everyone, and writes your name on it with icing while you wait.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Skip the cache for logged-in users",
            "proxy_cache_bypass $cookie_session sends their requests to the app, and proxy_no_cache $cookie_session stops their answers being stored. Guests got MISS, then HIT; with the cookie, both were BYPASS (tried out).",
          ],
          [
            "Hole-punching",
            "cache the page for everyone, and fill in the personal part separately. Varnish can build a page from fragments with their own cache rules (ESI, esi:include) (Varnish docs). Or the browser fetches /api/me and fills in the name (general).",
          ],
          [
            "Watch the hit ratio",
            "if most users are logged in, bypassing them leaves little to cache. Then cache the shared parts (general).",
          ],
        ),
      ],
      example: [code("text", "Bypass for a session cookie", exampleCode.loggedIn)],
    },
  ),

  microcaching: step(
    "Microcaching",
    "The flash sale starts, and the Kettle’s page gets about a thousand requests a second. The shop caches it for just one second (“page cached for 1 s”). Nearly every request is answered from the cache (“hits this second ×999”), while the app builds the page about once a second (“1 build per second”). The price on the page is at most a second old (“at most 1 s old”).",
    {
      body: [
        p(
          "At lunchtime, everyone orders the soup of the day. So the counter keeps one bowl on the shelf for just one second at a time. Every second, the cook makes one new bowl, and everyone in that second gets a scoop. The soup is never more than a second old, and the cook isn’t run off their feet.",
        ),
      ],
      example: [p("A news ticker that updates once a second, not once per person watching it.")],
    },
    {
      body: [
        list(
          [
            "Microcaching",
            "caching dynamic, non-personal content “for a very short period of time, perhaps as little as 1 second” (NGINX microcaching article). Updates show up within a second.",
          ],
          [
            "The effect",
            "200 requests in 3 seconds reached the app 20 times with a 1-second lifetime, 10 of them in the first moment, before anything was cached (tried out). With a lock (scenario “Rush hour at expiry”), the first moment is 1 request.",
          ],
          [
            "Whole seconds",
            "nginx counts lifetimes in whole seconds, so “1 s” really means one to two seconds (general; seen in the tryout).",
          ],
          [
            "Only for non-personal pages",
            "with the bypass from step 5 for logged-in users (NGINX microcaching article).",
          ],
        ),
      ],
      example: [code("text", "A one-second lifetime", exampleCode.microcaching)],
    },
  ),

  // ----- Chapter 3: Running it -----------------------------------------------------------------------
  "size-memory-disk": step(
    "Size, memory and disk",
    "The cache has two halves: keys in memory, pages on disk (“RAM: keys · disk: pages”). When the disk part is full, the least used pages go first (“full? least used goes”), and pages nobody asks for are cleared out (“unused 10 min → removed”). To drop a page on purpose, open-source nginx has no purge command (“purge: Varnish or Plus”).",
    {
      body: [
        p(
          "The warming shelf has a little notebook that lists every bowl, and the bowls themselves sit on the shelf. When the shelf is full, the bowl nobody has asked for in the longest time is taken away first. And a bowl nobody wants for ten minutes is cleared away anyway.",
        ),
      ],
      example: [p("A fridge where you throw out what’s been at the back longest when it’s full.")],
    },
    {
      body: [
        list(
          [
            "keys_zone=shop:10m",
            "keeps the keys and metadata in shared memory, where “one megabyte zone can store about 8 thousand keys” (nginx docs). The pages themselves are files on disk.",
          ],
          [
            "max_size",
            "when the cache grows past it, the cache manager “removes the least recently used data” (nginx docs).",
          ],
          [
            "inactive",
            "pages not requested for this long are removed, expired or not. “By default, inactive is set to 10 minutes” (nginx docs). Expired pages stay until then, ready to be refreshed (nginx caching guide).",
          ],
          [
            "Purging",
            "NGINX Plus has proxy_cache_purge; open-source nginx doesn’t (nginx caching guide). Varnish has PURGE (one object) and bans (a filter on many objects) (Varnish docs). Without either, use short lifetimes or new URLs (CDN Caching, step 6).",
          ],
        ),
      ],
      example: [code("text", "Sizing the cache", exampleCode.sizeMemoryDisk)],
    },
  ),

  "the-layers": step(
    "The layers together",
    "Kai’s request first meets his browser cache (“browser cache: 60 s”), then the CDN, which misses (“via CDN: MISS”). It reaches the proxy, which has it (“CDN miss → proxy HIT”). The app servers only see what every cache missed (“sees only proxy misses”).",
    {
      body: [
        p(
          "Before the counter, there’s your own lunchbox, and a food stall on your street. If your lunchbox is empty, you try the stall. If the stall has run out, you go to the restaurant counter. Only if the counter’s shelf is empty too does a cook start cooking.",
        ),
      ],
      example: [
        p(
          "Asking at home, then the corner shop, then the supermarket, before anything is ordered from the factory.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Layers",
            "browser cache (private) → CDN (shared, near users) → reverse proxy (shared, near the app) → the app itself. Each layer only sees the misses of the one before (general).",
          ],
          [
            "Why keep the proxy if you have a CDN",
            "the CDN’s many edges each miss on their own, and the proxy turns those misses into one app request. It also caches what isn’t public on the CDN, like internal APIs, and protects the app when the CDN is bypassed (general).",
          ],
          [
            "Debugging",
            "read each layer’s header, the CDN’s (CF-Cache-Status, X-Cache) and the proxy’s (X-Cache-Status). Cache-Status (RFC 9211) can list them all (CDN Caching, step 7).",
          ],
          [
            "Keep lifetimes consistent",
            "a long lifetime at one layer and a short one at another make changes appear at odd times (general).",
          ],
        ),
      ],
      example: [code("text", "Four layers, one answer", exampleCode.theLayers)],
    },
  ),

  // ----- Scenario: an unkeyed header ----------------------------------------------------------------
  "one-odd-request": step(
    "One odd request",
    "The app builds its links from the X-Forwarded-Host header, which isn’t in the cache key. One request arrives with an odd value in it (“someone’s odd request”, “odd X-Forwarded-Host”). The app writes that host into the page (“links to other.example”), and the proxy stores it under the normal key (“stored under normal key”). Now everyone gets that page (“same bad page: HIT”).",
    {
      body: [
        p(
          "Someone at the counter says “and write ‘Pizza Palace’ on the bowl!” The cook does, and the bowl goes on the shelf as plain “soup of the day”. Now everyone who orders soup gets a bowl that says “Pizza Palace”, and nobody knows why.",
        ),
      ],
      example: [p("A misprinted batch of menus that every table gets until someone notices.")],
    },
    {
      body: [
        list(
          [
            "Unkeyed inputs",
            "request parts that aren’t in the cache key but change the answer. If one is reflected in a cached page, every later visitor with the same key gets it. This is web cache poisoning (PortSwigger, OWASP).",
          ],
          [
            "Tried out with a harmless value",
            "one request with X-Forwarded-Host: other.example made the next normal visitor get a link to https://other.example/products/42, as a HIT.",
          ],
          [
            "Why it matters",
            "broken links at best; at worst, pages that load scripts from somewhere else (PortSwigger).",
          ],
        ),
      ],
      example: [code("text", "One request, every visitor", exampleCode.oneOddRequest)],
    },
  ),

  "proxy-decides-host": step(
    "The proxy decides the host",
    "The proxy now sets the header itself, from the real host (“sets X-Forwarded-Host”). The odd value has no effect (“odd header: no effect”), and everyone gets the right page (“correct links ✓”).",
    {
      body: [
        p(
          "Now the person at the counter writes the restaurant’s own name on every bowl, whatever customers shout. The shelf only ever holds the real soup.",
        ),
      ],
      example: [p("The restaurant prints its own menus instead of using ones customers bring in.")],
    },
    {
      body: [
        list(
          [
            "Don’t pass on client headers the app trusts",
            "set them at the proxy (proxy_set_header X-Forwarded-Host $host) or drop them. With that, the odd request no longer changed the cached page (tried out).",
          ],
          [
            "If a header must change the answer, put it in the key",
            "or in Vary. And if a header isn’t needed, disable it (PortSwigger).",
          ],
          [
            "Test with a cache buster",
            "a unique query, so a test never reaches real users (PortSwigger).",
          ],
        ),
      ],
      example: [code("text", "The proxy sets the host", exampleCode.proxyDecidesHost)],
    },
  ),

  // ----- Scenario: rush hour at expiry --------------------------------------------------------------
  "fifty-at-once": step(
    "Fifty at once",
    "The one-second copy expires in the middle of the sale, and fifty requests arrive in the same moment. Each one finds an expired copy (“EXPIRED ×50”), and each one goes to an app server (“25 builds at once”). The pages arrive late (“slow: waited for a build”).",
    {
      body: [
        p(
          "The soup on the shelf is a second too old, and fifty people order at that exact moment. The counter sends all fifty orders to the kitchen! The cooks make fifty bowls of the same soup, and everyone waits.",
        ),
      ],
      example: [
        p("A lift that arrives just as fifty people press the button, and fifty lifts are called."),
      ],
    },
    {
      body: [
        list(
          [
            "A stampede at expiry",
            "without a lock, every request that finds the copy expired goes to the app. 50 requests at once gave 50 EXPIRED and 50 app builds (tried out).",
          ],
          [
            "Worst for slow pages and short lifetimes",
            "which is exactly microcaching (general). The idea in general is in Stale-While-Revalidate.",
          ],
        ),
      ],
      example: [code("text", "An expiry under load", exampleCode.fiftyAtOnce)],
    },
  ),

  "one-refresh": step(
    "One refresh, the rest get the old copy",
    "The proxy now lets only one request refresh the page, and gives everyone else the old copy meanwhile (“lock + serve stale”). One request refreshes it (“STALE ×1 · UPDATING ×49”, “1 build”), and everyone gets an answer at once (“old copy, then new”).",
    {
      body: [
        p(
          "Now the counter sends just one order to the kitchen. While the new bowl is cooking, everyone else gets a scoop from the old pot, which is only a second old. Then the new pot goes on the shelf.",
        ),
      ],
      example: [
        p("One person goes to refill the coffee pot while everyone else finishes the last cups."),
      ],
    },
    {
      body: [
        list(
          [
            "proxy_cache_lock on",
            "“only one request at a time will be allowed to populate a new cache element”; the others wait (nginx docs). With a cold cache and 50 at once, it was 1 MISS, 49 HIT and 1 app build (tried out).",
          ],
          [
            "Serving stale while updating",
            "proxy_cache_use_stale updating with proxy_cache_background_update on serves the stale copy while one request updates it in the background (nginx caching guide). With an expired copy and 50 at once, it was 1 STALE, 49 UPDATING and 1 app build (tried out).",
          ],
          [
            "Varnish does this by default",
            "it coalesces requests, and its grace mode serves stale copies while it fetches (Varnish docs).",
          ],
        ),
      ],
      example: [code("text", "A lock and a stale copy", exampleCode.oneRefresh)],
    },
  ),
};
