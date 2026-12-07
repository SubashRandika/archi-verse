import { code, leadInList as list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Stale-While-Revalidate module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/stale-while-revalidate.md (approved 2026-12-06).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: In the browser --------------------------------------------------------------
  "wait-at-expiry": step(
    "The wait at expiry",
    'The laptop’s browser cache holds product 42 with max-age=60. Seventy seconds later the copy is stale (“70 s later · stale”). The shopper opens the page: the browser cache asks the Shop server (If-None-Match: "v7"), the slow server takes 800 ms, and the answer is a 304 (“waited 800 ms for a 304”).',
    {
      body: [
        p(
          "Your copy of the catalogue just went out of date. Before you can look at it, someone has to run to the shop and ask “is this still right?”, and you stand at the door until they’re back. The answer was “yes, nothing changed”, but you still had to wait.",
        ),
      ],
      example: [
        p(
          "A fridge that won’t open until someone has phoned the dairy to ask if the milk is still good.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "With only max-age,",
            "a stale copy must be revalidated before it’s used (HTTP Cache-Control, step 3). The visitor who arrives first after expiry pays the whole round trip plus the server’s time.",
          ],
          ["A 304 saves bytes, not time:", "the body doesn’t travel, but the wait is the same."],
          [
            "Who pays:",
            "on a busy site, a few visitors in every max-age period; on a quiet one, almost every visitor.",
          ],
        ),
      ],
      example: [code("text", "Waiting for a 304", exampleCode.waitAtExpiry)],
    },
  ),

  "stale-at-once": step(
    "Stale, but at once",
    'The answer now says Cache-Control: max-age=60, stale-while-revalidate=300. Seventy seconds later the shopper opens the page: the browser cache hands over its stale copy at once (“stale · shown at once”, price 39.00) and, at the same time, asks the Shop server in the background. The price has changed: a new 200 with 35.00 (ETag "v8") is stored (“refreshed · v8 for next time”). The page still shows 39.00 this time.',
    {
      body: [
        p(
          "Now the shop says: “if your copy is a bit old, use it anyway, and we’ll swap it for a new one while you read”. You start reading at once. While you read, a new copy arrives and goes in the cupboard. You’ll see it next time you look.",
        ),
      ],
      example: [
        p(
          "Reading yesterday’s newspaper over breakfast while today’s is being delivered to the doorstep.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "stale-while-revalidate=N",
            "(RFC 5861) lets a cache serve a stale response for up to N seconds after it expires, provided it revalidates it in the background, without blocking.",
          ],
          [
            "In the browser, the refresh is for next time:",
            "the response the page gets is the stale one; the background request only updates the stored copy (web.dev). The page doesn’t learn about 35.00 until its next request.",
          ],
          [
            "The budget:",
            "max-age plus stale-while-revalidate is the longest a visitor may see an old copy: here 6 minutes.",
          ],
          [
            "Support:",
            "Chrome 75, Firefox 68, Safari 14 (MDN). Browsers that don’t support it ignore it and fall back to max-age. RFC 5861 is Informational, not a standard, but it’s widely implemented.",
          ],
        ),
      ],
      example: [
        code("http", "The header", exampleCode.swrHeader),
        code("text", "What happens 70 s later", exampleCode.swrTimeline),
      ],
    },
  ),

  "past-the-window": step(
    "Past the window",
    "The shopper comes back seven minutes after the copy was stored: past max-age plus the window (“7 min later · past the window”). The browser cache may no longer use its copy, so the page waits for the Shop server again (“waited 800 ms”).",
    {
      body: [
        p(
          "The “use it anyway” promise has a time limit. If your copy is far too old, the shop wants you to wait for a new one, just like before.",
        ),
      ],
      example: [p("Yesterday’s newspaper is fine with breakfast; last week’s isn’t.")],
    },
    {
      body: [
        list(
          [
            "After max-age + stale-while-revalidate,",
            "the copy is “truly stale” (RFC 5861): the next request blocks and is handled normally.",
          ],
          [
            "The window and the traffic decide who waits.",
            "A background refresh only happens when a request arrives inside the window. On a quiet page, many visits fall outside it; a longer window helps them, at the cost of older content.",
          ],
          [
            "Choose both numbers together:",
            "RFC 5861’s example is that with both set to 600, the server must accept a copy up to 20 minutes old.",
          ],
        ),
      ],
      example: [code("text", "Three states of one copy", exampleCode.window)],
    },
  ),

  // ----- Chapter 2: At the CDN ------------------------------------------------------------------
  "many-shoppers": step(
    "Many shoppers, one refresh",
    "The CDN holds the product with max-age=60, stale-while-revalidate=300. Seventy seconds later the laptop and the phone ask for it, both on their first visit today (“empty · first visit”). The CDN answers both at once from its stale copy (“stale · 2 shoppers at once”) and sends one request to the Shop server in the background (“1 refresh in the background”). The next shoppers get the new copy.",
    {
      body: [
        p(
          "The kiosk’s copy of the catalogue just went out of date. Instead of making everyone in the queue wait, the kiosk hands out the old copy and sends one helper to fetch a new one. Nobody waits, and the shop only has to answer one helper.",
        ),
      ],
      example: [p("A café that keeps serving from the pot while one fresh pot brews.")],
    },
    {
      body: [
        list(
          [
            "At a CDN the gain multiplies:",
            "every shopper inside the window gets an instant answer, and one revalidation refreshes the copy for all of them.",
          ],
          [
            "Asynchronous at the edge:",
            "Cloudflare, for example, serves the first request after expiry stale with status UPDATING, keeps doing so until the origin answers, then serves HIT.",
          ],
          [
            "Use max-age with stale-while-revalidate, not s-maxage:",
            "s-maxage forbids shared caches from serving stale (scenario “s-maxage turns it off”). For a longer lifetime at the edge than in browsers, set it in the CDN’s own settings.",
          ],
          [
            "The window doesn’t change correctness, only who waits:",
            "content may be up to max-age + stale-while-revalidate old either way.",
          ],
        ),
      ],
      example: [code("text", "Two shoppers, one refresh", exampleCode.cdn)],
    },
  ),

  "stale-if-error": step(
    "When the server fails: stale-if-error",
    "The answer also says stale-if-error=3600. Fifteen minutes later, past the stale-while-revalidate window, the phone asks. The CDN tries the Shop server, which answers 500 (“500 · server error”). Instead of passing the error on, the CDN serves its old copy (“stale-if-error · Age: 900”), and the phone shows the product (“product shown · not an error”).",
    {
      body: [
        p(
          "The shop is closed for a while. Instead of telling you “sorry, nothing today”, the kiosk gives you its old copy of the catalogue. It’s a bit out of date, but much better than nothing.",
        ),
      ],
      example: [
        p(
          "The radio replays yesterday’s weather forecast when the weather station is off the air.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "stale-if-error=N",
            "(RFC 5861): when revalidation meets an error, the cache may serve the stale copy for up to N seconds after it expired. Errors here are 500, 502, 503 and 504 (and a server it can’t reach); a 404 is a real answer and replaces the copy.",
          ],
          [
            "After N,",
            "the error goes through. Here: up to 60 + 3600 seconds after the copy was made.",
          ],
          [
            "Mostly a CDN feature:",
            "MDN’s browser-compatibility data has no entry for it. Cloudflare documents it, and ignores it when s-maxage, must-revalidate or no-cache apply.",
          ],
          [
            "It hides outages from users, not from you:",
            "watch the origin’s errors, or the CDN can quietly serve old content for an hour.",
          ],
        ),
      ],
      example: [code("http", "An error, answered with the old copy", exampleCode.staleIfError)],
    },
  ),

  // ----- Chapter 3: In the app ------------------------------------------------------------------
  "data-library": step(
    "The same idea in a data library",
    "The shopper comes back to the tab. The Product card already has the product in the library’s memory cache and shows it at once (“cached 39.00 · shown at once”). Because the data counts as stale, the card refetches through the browser cache and the CDN to the Shop server (the API is no-cache here, so the request goes all the way). The new price comes back and the card re-renders (“re-rendered · 35.00”), on the same visit.",
    {
      body: [
        p(
          "The card on the page remembers what it showed last time and shows it straight away. Then it quietly asks the shop again, and if anything changed, it updates itself while you watch. No blank card, no spinner.",
        ),
      ],
      example: [
        p(
          "A scoreboard that shows the last score at once, then changes the number when the new score comes in.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "SWR",
            "is named after the HTTP directive: it “first returns the data from cache (stale), then sends the request (revalidate), and finally comes with the up-to-date data again”. It revalidates on focus by default and dedupes identical requests within 2 seconds.",
          ],
          [
            "TanStack Query",
            "treats cached data as stale by default (staleTime: 0) and refetches stale queries in the background when a component mounts, the window is refocused or the network reconnects. Unused queries are dropped after 5 minutes (gcTime).",
          ],
          [
            "The difference from the HTTP directive:",
            "the library updates the page on the same visit; the browser’s HTTP cache only updates its stored copy for next time.",
          ],
        ),
      ],
      example: [code("text", "SWR and TanStack Query", exampleCode.libraries)],
    },
  ),

  "two-caches": step(
    "Two caches stacked",
    "The API now sends max-age=60. Twenty seconds later the shopper refocuses the tab, and the Product card refetches. Its fetch() goes through the browser cache, which still has a fresh copy and answers it without any request (“answered by the HTTP cache”). The card “refetched”, but the price didn’t change (“refetch · same old 39.00”).",
    {
      body: [
        p(
          "The card asks for a new copy, but the cupboard says: “I’ve got one that’s still good, here you go”. The card thinks it got a fresh answer. Nobody actually asked the shop.",
        ),
      ],
      example: [
        p(
          "Asking a friend to check the train times online, and they read them off the screenshot they took a minute ago.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "fetch() uses the HTTP cache by default,",
            "so a library’s refetch can be answered from a fresh HTTP copy without reaching the network. The library’s staleTime and the server’s max-age add up.",
          ],
          [
            "Pick one place to tune freshness:",
            'for data a library manages, send no-cache (with an ETag, so most checks are a small 304) and set staleTime in the app; or pass { cache: "no-cache" } to fetch() in the query function.',
          ],
          [
            "In DevTools,",
            "a refetch answered from the HTTP cache shows “(disk cache)” or “(memory cache)” in Chrome’s Size column.",
          ],
        ),
      ],
      example: [code("text", "A refetch that never left the browser", exampleCode.twoCaches)],
    },
  ),

  "choosing-windows": step(
    "Choosing the windows",
    "The laptop opens the product page. The description, sent with max-age=3600, stale-while-revalidate=86400, comes straight from the browser cache although it’s stale (“description · stale is fine”). The price, sent with no-cache, is checked with the Shop server first (“price · checked · 304”).",
    {
      body: [
        p(
          "Some things can be a bit old and nobody minds: the description of a kettle hardly ever changes. Other things must be right every time: the price you’ll pay. So the shop gives each one its own rule.",
        ),
      ],
      example: [p("A printed menu can be a week old, but the waiter tells you today’s specials.")],
    },
    {
      body: [
        list(
          [
            "Ask “how old may this be?”",
            "and set max-age + stale-while-revalidate to that. Good fits: descriptions, images, headlines, recommendations, weather.",
          ],
          [
            "Poor fits:",
            "prices at checkout, stock levels, balances, anything a user has just changed. Use no-cache with an ETag, or keep the window short and confirm on the server (scenario “A price that’s too stale”).",
          ],
          [
            "Personal data",
            "still needs private; stale-while-revalidate doesn’t change who may store a copy.",
          ],
          [
            "In a service worker,",
            "the same strategy is Workbox’s StaleWhileRevalidate: you control the cache and can tell the page when a newer copy arrives (the Service Worker Cache module).",
          ],
        ),
      ],
      example: [code("http", "One rule per resource", exampleCode.windows)],
    },
  ),

  // ----- Scenario: s-maxage turns it off --------------------------------------------------------
  "everyone-waits": step(
    "Everyone waits",
    "The Shop server sends Cache-Control: s-maxage=60, stale-while-revalidate=300, meaning to give the CDN its own lifetime. Seventy seconds later the laptop and the phone ask. The CDN may not serve its stale copy, so both wait while it checks with the Shop server (“EXPIRED · everyone waits”; “waited 800 ms” on both shoppers).",
    {
      body: [
        p(
          "The shop wrote “kiosk: keep it for one minute” on the catalogue, and that special kiosk rule also says “never hand out an old one”. So when it goes out of date, the whole queue waits again.",
        ),
      ],
      example: [
        p(
          "A café rule that says “throw the pot away the minute it’s old”: everyone waits for the next one to brew.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "s-maxage carries proxy-revalidate’s meaning:",
            "a shared cache must not reuse a stale copy without revalidating it, and RFC 9111 §4.2.4 forbids serving stale when that applies.",
          ],
          [
            "Cloudflare lists",
            "s-maxage, must-revalidate, proxy-revalidate and no-cache as directives that turn stale serving off (EXPIRED instead of UPDATING).",
          ],
          [
            "The fix:",
            "max-age=60, stale-while-revalidate=300, and the CDN’s own settings for a longer edge lifetime.",
          ],
        ),
      ],
      example: [code("text", "Off and on", exampleCode.sMaxage)],
    },
  ),

  // ----- Scenario: a price that's too stale -----------------------------------------------------
  "price-mismatch": step(
    "The page says 39.00, checkout charges 45.00",
    "The price is sent with max-age=3600, stale-while-revalidate=86400. The shop raises the kettle to 45.00 (“price now 45.00”). Two hours later the shopper opens the page: the stale copy shows 39.00 at once (“page shows 39.00”), and the background refresh stores 45.00 for next time. The shopper checks out: POST /api/checkout isn’t cached, and the Shop server charges the real price (“charged 45.00”).",
    {
      body: [
        p(
          "The price tag on the shelf was from yesterday. At the till you pay today’s price, and that’s a nasty surprise.",
        ),
      ],
      example: [
        p(
          "A menu outside a café with old prices: you only find out at the till that they went up.",
        ),
      ],
    },
    {
      body: [
        list(
          ["A day-long window on a price", "lets any visitor see a price up to 25 hours old."],
          [
            "The server must always use its own current price at checkout",
            "(it does here), and the page should show the price it will charge: a short or no window on prices, no-cache, or a “price changed” message when the checkout answer differs.",
          ],
        ),
      ],
      example: [code("text", "What the shopper sees and pays", exampleCode.priceMismatch)],
    },
  ),
};
