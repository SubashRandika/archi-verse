import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Rate Limiting module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/rate-limiting.md (approved 2026-11-29).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Why limit --------------------------------------------------------------
  "no-limit": step(
    "No limit",
    "The Scraper bot sends request after request, and the gateway passes every one to Products, which slows down (“400 req/s · slow”). The Shopper’s one request comes back late too (“slow · 2.4 s”).",
    {
      body: [
        p(
          "There is one slide in the playground and lots of children. One big kid runs round and slides again, and again, and again. Everyone else waits and waits.",
        ),
      ],
      example: [
        p("One person at the buffet piling up ten plates while the queue behind them stops."),
      ],
    },
    {
      body: [
        p(
          "A service has a fixed capacity: threads, database connections, CPU. Without a limit, any one caller can use all of it, by accident (a bug in a loop) or on purpose (scraping, credential stuffing, a denial-of-service attack).",
        ),
        p("Everyone else’s latency rises with it, and requests start to time out."),
      ],
      example: [
        p("Products serves about 200 requests a second comfortably. The bot alone sends 400."),
        code("text", "Latency while the bot runs", exampleCode.latency),
      ],
    },
  ),

  "per-caller": step(
    "A limit per caller",
    "The gateway’s Rate limit station now checks each request. The bot’s first five pass (“bot: 5 of 5”); the rest come straight back as 429 and never reach Products. The Shopper’s request passes, and Products stays calm.",
    {
      body: [
        p(
          "Now a grown-up stands by the slide and counts: “Five turns each, then wait.” The big kid has to wait, and everyone else gets a turn.",
        ),
      ],
      example: [p("“Maximum two tickets per person” at a concert sale.")],
    },
    {
      body: [
        p(
          "A rate limiter counts requests per caller and rejects those over the limit. Rejecting at the edge, in the gateway, is cheap: no work for Products and no database query.",
        ),
        p("Who “the caller” is comes first. Each choice has a catch:"),
        list(
          ["API key", "clearest for partners and apps, but a leaked key works for anyone."],
          ["User ID", "fair per person, but only after authentication."],
          [
            "IP address",
            "works for anonymous traffic, but many people can share one address (an office, a mobile carrier) and attackers can switch addresses.",
          ],
        ),
        p(
          "Real systems combine them: a generous limit per IP before login, a limit per user or key after it, and a global ceiling that protects the service itself.",
        ),
      ],
      example: [code("text", "One limit per API key", exampleCode.perKey)],
    },
  ),

  // ----- Chapter 2: How to count -----------------------------------------------------------
  "fixed-window": step(
    "Fixed window",
    "The bot sends five requests and the gateway’s count climbs to “bot: 5 of 5 this window”; the sixth gets a 429. Then a new 10-second window starts at zero, and the bot’s next request passes.",
    {
      body: [
        p(
          "The grown-up has a sand timer. Each child gets five turns until the sand runs out. Then the timer is turned over, and everyone starts again from zero.",
        ),
      ],
      example: [p("Your phone plan’s 5 GB a month, which starts again on the 1st.")],
    },
    {
      body: [
        p(
          "A fixed-window counter keeps one number per caller per window. The window’s start time is part of the key, so each new window starts at zero by itself, and old keys expire. Redis documents this as its rate-limiter pattern: INCR and EXPIRE together in one MULTI/EXEC.",
        ),
        p(
          "It is simple and cheap: one number and one round trip per request. The 429 can say exactly when the window ends (Retry-After: 7).",
        ),
      ],
      example: [code("text", "A fixed window in Redis", exampleCode.fixedWindow)],
    },
  ),

  "window-edge": step(
    "The burst at the window edge",
    "The bot sends five requests in the last second of a window, and five more as the next one starts. All ten pass: Products gets “10 in 1 s · 2× the limit”.",
    {
      body: [
        p(
          "The big kid waits until the sand has almost run out and takes five quick turns. The timer turns over, and they take five more straight away. That’s ten turns in a row!",
        ),
      ],
      example: [
        p("Using your whole month’s data on the 31st, and a whole month’s worth again on the 1st."),
      ],
    },
    {
      body: [
        p(
          "A fixed window limits each window, not every 10-second stretch. A caller can send the full limit at the end of one window and again at the start of the next: twice the limit in a moment.",
        ),
        p("Sliding windows fix this:"),
        list(
          [
            "Sliding window log",
            "keep each request’s time and count those in the last 10 seconds. Exact, but it stores one entry per request.",
          ],
          [
            "Sliding window counter",
            "keep the current and previous windows' counts, and weight the previous one by how much of it still overlaps. Nearly exact, with two numbers. Cloudflare describes using this approach.",
          ],
        ),
      ],
      example: [code("text", "A sliding window counter at 10:00:12", exampleCode.slidingWindow)],
    },
  ),

  "token-bucket": step(
    "Token bucket",
    "The app’s bucket starts full (“app: tokens × 5”). A screen sends four requests at once: each takes a token, and all pass. One token comes back. The next screen gets two through; the other two get 429 (“app: empty”).",
    {
      body: [
        p(
          "Now each child has a jar that holds five tickets, and one slide costs one ticket. A grown-up drops in a new ticket every two minutes, but the jar never holds more than five.",
        ),
        p(
          "You can take a few slides in a row if you’ve saved tickets, but you can’t slide all day.",
        ),
      ],
      example: [p("A coffee loyalty card: you can save stamps, but the card only holds so many.")],
    },
    {
      body: [
        p("A token bucket has two numbers:"),
        list(
          ["Capacity b", "how big a burst is allowed (5 requests at once)."],
          ["Refill rate r", "the long-run rate (one token every 2 seconds, 5 per 10 seconds)."],
        ),
        p(
          "Bursts up to b pass, so a screen that loads four things at once isn’t punished, but the average can never go above r. Nothing ticks in the background: the bucket stores its token count and when it was last updated, and works out the refill when the next request arrives.",
        ),
        p(
          "AWS API Gateway throttles with a token bucket (a “rate” and a “burst”). NGINX’s limit_req is a leaky bucket instead: requests queue and leave at a fixed rate, which smooths the traffic for the service rather than allowing bursts.",
        ),
      ],
      example: [code("text", "Taking a token", exampleCode.tokenBucket)],
    },
  ),

  // ----- Chapter 3: In practice ------------------------------------------------------------
  "telling-the-client": step(
    "Telling the client",
    "The bot’s bucket is empty, so its request comes back as a 429 (“429 · Retry-After: 2”). Pause and click the packet to read the whole answer.",
    {
      body: [
        p(
          "The grown-up doesn’t just say “no!”. They say “No more tickets right now. Come back in two minutes.” Now the big kid knows exactly when to try again.",
        ),
      ],
      example: [p("A shop sign that says “Back in 10 minutes” instead of just a locked door.")],
    },
    {
      body: [
        p("A good rejection tells the client what to do next:"),
        list(
          [
            "429 Too Many Requests",
            "the caller sent too much (RFC 6585). Unlike 503, it is about this caller, not the server’s health.",
          ],
          ["Retry-After", "how long to wait, in seconds or as an HTTP date (RFC 9110)."],
          [
            "The allowance",
            "what is left, so clients slow down before they hit the limit. Many APIs use their own headers, such as GitHub’s x-ratelimit-remaining; the IETF’s RateLimit and RateLimit-Policy headers are still a draft.",
          ],
        ),
        p("A problem-details body (application/problem+json) adds a sentence a person can read."),
      ],
      example: [
        code("http", "The 429", [
          "HTTP/1.1 429 Too Many Requests",
          "Retry-After: 2",
          'RateLimit-Policy: "per-key";q=5;w=10',
          'RateLimit: "per-key";a=0;w=2',
          "Content-Type: application/problem+json",
        ]),
      ],
    },
  ),

  "many-copies": step(
    "Many gateway copies",
    "The bot’s requests take turns between the two gateway copies. Both ask the Counter store for a token from the same bucket, so the bot gets five through in total (“from the bot × 5”), not five each.",
    {
      body: [
        p(
          "Now there are two grown-ups, one at each end of the slide. If each kept their own list, the big kid could get five turns from each! So they share one list on a board in the middle, and both write on it.",
        ),
      ],
      example: [p("Two cashiers checking the same “one per customer” list.")],
    },
    {
      body: [
        p(
          "Gateways run as several copies behind a load balancer. A limit kept in each copy’s memory is really the limit times the number of copies (the scenario shows this). For one limit across every copy, the buckets live in a shared store such as Redis.",
        ),
        p(
          "The update must be atomic. INCR is atomic by itself; a token bucket’s refill, check and take run as one Lua script on the Redis server, so nothing can happen in between.",
        ),
        list(
          [
            "An extra round trip",
            "on every request, well under a millisecond inside one data centre.",
          ],
          [
            "When the store is down",
            "fail open (allow everything, protect availability) or fail closed (reject everything, protect the service). Most choose open, with a local limit as a backstop.",
          ],
          [
            "Local first",
            "some systems check a local limit in each copy and a global one in a central service, as Envoy’s local and global rate limiting do.",
          ],
        ),
      ],
      example: [code("text", "Without an atomic update", exampleCode.race)],
    },
  ),

  "front-end": step(
    "The front end’s side",
    "The app’s bucket is empty. Its “load more” gets a 429 with Retry-After: 2, so it shows a calm notice (“Busy, trying again in 2 s”), sends nothing while it waits, then tries once and gets its data.",
    {
      body: [
        p(
          "You were told “come back in two minutes”, so you go and play on the swings, and come back when the time is up. Then you get your turn straight away.",
        ),
      ],
      example: [
        p(
          "A parking machine that says “come back at 2 o’clock”, so you go for a walk instead of pressing the button again and again.",
        ),
      ],
    },
    {
      body: [
        p("The front end decides how a limit feels to the user:"),
        list(
          [
            "Honour Retry-After",
            "as the minimum wait, plus a little random jitter so many clients don’t return at the same moment (see Retry and Exponential Backoff).",
          ],
          [
            "Never retry a 429 in a tight loop",
            "each attempt costs a round trip and battery. GitHub warns that continuing to make requests while rate limited may get an integration banned.",
          ],
          [
            "Avoid making your own bursts",
            "batch requests, cache answers, debounce search boxes and cap how many requests run at once.",
          ],
          [
            "Tell the user calmly",
            "“Busy right now, trying again in 2 s”, with the button disabled while waiting, not a red error.",
          ],
        ),
      ],
      example: [code("text", "Waiting as told", exampleCode.frontEnd)],
    },
  ),

  // ----- Scenario: the client ignores 429 ---------------------------------------------------
  "retry-at-once": step(
    "Retrying straight away",
    "The app retries the moment each 429 arrives. The answers keep coming back as 429 (“429 × 6”) and the gateway keeps checking for nothing, until a token comes back and one request finally passes.",
    {
      body: [
        p(
          "You ask “can I go now? can I go now? can I go now?” The answer is still “not yet”, and now the grown-up is tired too.",
        ),
      ],
      example: [p("Pressing the lift button again and again: the lift doesn’t come any faster.")],
    },
    {
      body: [
        p(
          "With a token bucket, a rejected request takes no token, so hammering doesn’t make the wait longer by itself. It still wastes the client’s battery and data, and the gateway’s work.",
        ),
        p(
          "With a fixed window whose counter goes up before the check (step 3), every rejected attempt counts too. And some APIs go further: GitHub warns that continuing to make requests while rate limited may get an integration banned.",
        ),
      ],
      example: [code("text", "Six requests for nothing", exampleCode.retryLoop)],
    },
  ),

  "wait-as-told": step(
    "Waiting as told",
    "The same 429, but the app reads Retry-After: 2, shows a notice and waits. When it tries again, a token is there, and one request does the job.",
    {
      body: [
        p(
          "You wait until the grown-up’s timer is done, and then you get your turn straight away. One question instead of a dozen.",
        ),
      ],
      example: [p("Coming back when the shop sign said it would open.")],
    },
    {
      body: [
        p(
          "One request after the wait instead of a dozen during it. With many clients, jitter spreads the returns out, so they don’t all arrive the moment tokens come back.",
        ),
      ],
      example: [code("text", "One request after the wait", exampleCode.waited)],
    },
  ),

  // ----- Scenario: each copy counts alone ---------------------------------------------------
  "twice-the-limit": step(
    "Twice the limit",
    "No shared store: each gateway copy counts in its own memory. The bot’s requests take turns between them, each copy allows five (“allowed × 5”), and Products gets ten (“from the bot × 10”).",
    {
      body: [
        p(
          "The two grown-ups each keep their own list. The big kid gets five turns from one and five from the other: ten turns!",
        ),
      ],
      example: [
        p("Two cashiers with separate “one per customer” lists: you buy one at each till."),
      ],
    },
    {
      body: [
        p(
          "A limit per copy multiplies with the number of copies, and changes whenever the gateway scales up or down. Dividing the limit by the number of copies only works if the load balancer spreads each caller evenly.",
        ),
        p("That’s why limits that matter (billing, abuse) live in a shared store."),
      ],
      example: [code("text", "Two copies, two counts", exampleCode.perCopy)],
    },
  ),
};
