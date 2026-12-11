import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Cache Expiration module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/cache-expiration.md (approved 2026-12-11).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: How a use-by date works -----------------------------------------------------
  "use-by": step(
    "A use-by date",
    "Kai asks for the Kettle. The app server reads it from the database, and stores a copy with a lifetime (“300 s left”). Two minutes later (“180 s left”), Kai asks again, and the copy answers (“HIT: no trip”). Then time runs out (“0 s left: expired”). The next request goes to the database (“read again”), and a new lifetime starts (“a new 300 s”). The three copies live in one Redis server, drawn apart so you can see each clock.",
    {
      body: [
        p(
          "When the cook puts soup in the fridge, a sticker goes on the box: “use by five past twelve”. Until then, anyone who wants Kettle soup gets it straight from the fridge. After that? Nobody eats it. The cook fetches fresh soup from the storeroom, and sticks on a new sticker.",
        ),
      ],
      example: [
        p("A parking ticket. It’s good until the time printed on it, and then you need a new one."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A lifetime (TTL)",
            "says how long a copy may be used. SET key value EX 300 sets one, and TTL key says how many seconds are left (Redis docs).",
          ],
          [
            "It’s a guess.",
            "Nobody checks whether the real data has changed. A copy can be wrong before its time is up, or thrown away while it’s still right (general).",
          ],
          [
            "Without one, a key “will simply live forever”",
            "(Redis docs). In TTL’s answer, -1 means no lifetime, and -2 means no such key.",
          ],
          [
            "So set one nearly always.",
            "AWS says every key needs one, except those you update on every write (AWS).",
          ],
        ),
      ],
      example: [code("text", "A copy’s clock", exampleCode.useBy)],
    },
  ),

  "at-zero": step(
    "What happens at zero",
    "All three copies run out (“0 s left: expired”, “expired, still here”, “this one too”). Kai asks for the Kettle, so Redis notices, and removes it (“touched: removed”). Nobody asks for the others. A sweep in the background finds the Mug’s copy (“swept away ✓”), and will find the Toaster’s later (“not found yet”).",
    {
      body: [
        p(
          "Does old soup vanish the very second its sticker says so? No! The box just sits there. There are two ways it goes. A cook reaches for it, reads the sticker, says “Yuck, too old!” and bins it. Or a helper walks past now and then, checks a few boxes, and bins the old ones. Either way, nobody ever eats it.",
        ),
      ],
      example: [
        p(
          "Old coupons in a drawer. They’re no good any more, but they stay there until you reach for one, or have a tidy-up.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "When it’s touched (passive):",
            "Redis removes an expired key when somebody asks for it (Redis docs). So you never get an expired value back.",
          ],
          [
            "In the background (active):",
            "it regularly tests a few random keys that have a lifetime, and deletes the expired ones (Redis docs). By default, it tries to keep expired keys below about 10% (redis.conf).",
          ],
          ["So expired keys use memory for a while", "(redis.conf)."],
          [
            "Other caches are lazier.",
            "lru-cache removes an expired item only when it’s next asked for, unless you set ttlAutopurge (lru-cache docs). ASP.NET Core’s memory cache has no timer either: it scans when it’s used (Microsoft docs).",
          ],
          [
            "Redis goes by the clock.",
            "It stores the time a key ends, so lifetimes run on even while Redis is off, and a wrong clock can end them early (Redis docs).",
          ],
        ),
      ],
      example: [code("text", "Expired first, removed later", exampleCode.atZero)],
    },
  ),

  resets: step(
    "What resets the clock",
    "Three changes, three different results. Storing the Kettle again with a lifetime starts a new one (“SET EX: a new 300 s”). Changing one field of the Mug’s copy keeps the old clock running (“HSET: still 120 s left”). And storing the Toaster without a lifetime wipes it off (“SET: no use-by ✗”).",
    {
      body: [
        p(
          "A cook changes the soup in a box. What happens to the sticker? If it’s a whole new box with a new sticker, you get five fresh minutes. If the cook just adds a pinch of salt, the old sticker stays on. But if the cook swaps the box and forgets the sticker… uh-oh! With no sticker, nobody will ever throw it out.",
        ),
      ],
      example: [p("Moving leftovers into a new tub, and forgetting to copy the date across.")],
    },
    {
      body: [
        leadInList(
          [
            "Replacing a value wipes its lifetime.",
            "SET overwrites the key, and its lifetime goes too, unless the SET brings a new one (Redis docs).",
          ],
          [
            "Changing part of it doesn’t.",
            "HSET, INCR and LPUSH leave the clock alone (Redis docs). The Mug is kept as a hash here, so HSET works.",
          ],
          [
            "To keep the clock,",
            "use SET … KEEPTTL. To give a key a new one, use EXPIRE (Redis docs).",
          ],
          [
            "How to spot it:",
            "TTL says -1. INFO shows keys and expires for each database, so if expires is smaller, some keys will live forever (Redis docs).",
          ],
        ),
      ],
      example: [code("text", "The TTL after each command", exampleCode.resets)],
    },
  ),

  // ----- Chapter 2: Choosing a lifetime ---------------------------------------------------------
  "how-long": step(
    "How long?",
    "Three lifetimes, for copies that are each read once a second (“10 s: 91% saved”, “1 min: 98% saved”, “1 h: 99.97% saved”). Then the sale starts (“sale: prices go down”), and every copy is wrong until its time is up (“wrong for ≤ 10 s”, “wrong for ≤ 1 min”, “wrong for ≤ 1 hour ✗”).",
    {
      body: [
        p(
          "What time should go on the sticker? Too soon, and the cooks run to the storeroom all day long. Too late, and people eat old soup. So ask: how bad is it if this is a bit old? Salt is fine for ages. Fish isn’t!",
        ),
      ],
      example: [
        p("Checking the weather. Every second is silly, and once a week is no use at all."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Start from how wrong it may be.",
            "With one cache, the lifetime is the longest a copy can stay wrong (general; step 7 for more than one). A price might get a minute, a description an hour.",
          ],
          [
            "Longer helps less and less.",
            "At one read a second, 10 seconds already saves 91% of the trips, and a minute saves 98% (tried out).",
          ],
          [
            "Rarely read copies gain little.",
            "At one read a minute, 10 seconds saves only 14% (tried out).",
          ],
          [
            "So even a few seconds helps a busy key.",
            "AWS suggests 5 seconds around a query that’s “getting hammered” (AWS).",
          ],
          [
            "Then measure.",
            "A low hit rate with a high expired_keys count may mean the lifetime is too short (Redis docs).",
          ],
        ),
      ],
      example: [code("text", "What a longer lifetime saves", exampleCode.howLong)],
    },
  ),

  "stored-or-used": step(
    "Stored, or last used?",
    "Kai keeps opening the Kettle and the Mug. The Kettle’s clock runs down whatever happens (“fixed: 60 s left”). The Mug’s starts again at every read (“sliding: 300 s again”). The Toaster’s slides too, but nobody opens it, so it runs out (“unused: gone”).",
    {
      body: [
        p(
          "There are two kinds of sticker. One says “bin this at five past twelve”, and that’s that. The other is an egg timer: whenever someone takes a spoonful, you turn it over, and it starts again. It only runs out when nobody touches the box.",
        ),
      ],
      example: [
        p(
          "A library book is due back on its date, however often you read it. A light with a motion sensor stays on as long as people keep walking past.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Fixed (absolute)",
            "counts from when the copy was stored. Reading it changes nothing. SET … EX works like this (Redis docs).",
          ],
          [
            "Sliding",
            "starts again at each read. In Redis, GETEX reads a key and sets its lifetime in one command (Redis docs).",
          ],
          [
            "They answer different questions.",
            "Fixed asks, “Could this be out of date?” Sliding asks, “Is anyone still using this?” (general).",
          ],
          [
            "Sliding suits sessions,",
            "where OWASP wants an idle timeout and an absolute one too (OWASP).",
          ],
          [
            "Sliding alone is risky for copies.",
            "Such an item “is at risk of never expiring” (Microsoft docs). That’s the scenario.",
          ],
        ),
      ],
      example: [code("text", "Two ways to read", exampleCode.storedOrUsed)],
    },
  ),

  "not-at-once": step(
    "Not all at once",
    "The shop restarts, and fills its cache in one go, so every copy has the same time left (“300 s left”). Five minutes later, they all run out in the same second (“0 s left: expired”), and the database is swamped (“10,000 reads at once”). With a little randomness (“adds a random bit”), each ends at its own time (“312 s left”, “341 s left”, “327 s left”), and the database copes (“about 200 a second ✓”).",
    {
      body: [
        p(
          "The cook fills the whole fridge at twelve, and puts the same sticker on every box: five past twelve. And at five past twelve, everything is too old at once! All the cooks run to the storeroom together, and get stuck in the door. So write a slightly different time on each box.",
        ),
      ],
      example: [
        p(
          "Schools that let classes out to lunch a few minutes apart, so the queue never gets too long.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Copies stored together expire together:",
            "after a restart, a deploy, or warming the cache (AWS; general).",
          ],
          [
            "Add some randomness,",
            "called jitter. AWS’s example adds up to two minutes to an hour (AWS).",
          ],
          [
            "The difference is huge.",
            "Of 10,000 copies stored together, all 10,000 ended in one second. With up to a minute extra, no second had more than 199 (tried out).",
          ],
          [
            "One very popular copy",
            "is a different problem: many requests miss it together. See Application Cache (one load, shared) and Stale-While-Revalidate (an old copy while it’s refreshed).",
          ],
        ),
      ],
      example: [code("text", "A random lifetime", exampleCode.notAtOnce)],
    },
  ),

  // ----- Chapter 3: In a real system ------------------------------------------------------------
  "add-up": step(
    "Lifetimes add up",
    "The Kettle’s copy is stored just before its price changes (“price 100 → 80”), so it’s old for its whole lifetime (“old, for up to 300 s”). Just before that ends, the CDN takes a copy, with its own 60 seconds (“+ 60 s”). Just before that ends, Kai’s page takes one, with 60 more (“+ 60 s: 7 min old ✗”). The fix: the app server says how much time is left (“passes on time left”), so nothing starts again from the full time (“5 min old at most ✓”).",
    {
      body: [
        p(
          "The soup sits in the fridge for five minutes. Just before it’s too old, someone moves it to the counter, and puts on a new sticker: one more minute. Just before that runs out, it goes to Kai’s table, with another new sticker: one more minute! Now it’s seven minutes old, and every sticker said it was fine. So never write a new time. Copy the old one across.",
        ),
      ],
      example: [
        p(
          "“The shop shuts in ten minutes!” If everyone who passes it on still says “ten minutes”, the last person gets there too late.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Each cache starts its own clock,",
            "so in the worst case the lifetimes add up: 300 + 60 + 60 seconds (general; about 7 minutes when tried out).",
          ],
          [
            "HTTP caches avoid this.",
            "They send an Age header, and the next cache takes that off the lifetime (RFC 9111). Redis and the page’s memory aren’t HTTP caches.",
          ],
          [
            "So pass on the time left.",
            "Ask Redis with TTL, and send that as the max-age, never more (general). The page can take its lifetime from the same number. The worst case was 5 minutes again (tried out).",
          ],
          [
            "In the page, there are two clocks.",
            "In TanStack Query, staleTime is how long an answer is trusted (0 by default), and gcTime is how long it’s kept once nothing on screen uses it (5 minutes by default) (TanStack docs).",
          ],
          [
            "staleTime isn’t an alarm.",
            "A page left open doesn’t refetch when it ends (tried out). It waits for a focus, a mount or a reconnect (TanStack docs; Cache Invalidation, step 8).",
          ],
        ),
      ],
      example: [code("text", "Added up, or passed on", exampleCode.addUp)],
    },
  ),

  "full-early": step(
    "Full before its time",
    "The cache is full, and a new product needs room (“full: one must go”). Nothing has expired. The Kettle is read most, but not just now (“900 reads, 2 min ago”); the Mug less (“40 reads, 1 min ago”); the Toaster only once, but just now (“1 read, just now”). LRU removes the one used longest ago, which is everyone’s favourite (“LRU: this one goes ✗”). LFU removes the one used least often (“LFU: this one goes ✓”).",
    {
      body: [
        p(
          "The fridge is full, and a new box has to go in. Nothing is too old yet, but something has to go! Rule one: bin the box nobody has touched for the longest time. Rule two: bin the box that’s hardly ever opened. Kettle soup is everybody’s favourite, but nobody has had any for two minutes. Rule one would bin it!",
        ),
      ],
      example: [
        p(
          "Clearing out your wardrobe in summer. “Not worn lately” throws out your favourite winter coat. “Hardly ever worn” doesn’t.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Expired",
            "means its time was up. Evicted means there was no room. Redis counts them apart, as expired_keys and evicted_keys (Redis docs). So a lifetime is a maximum, not a promise (general).",
          ],
          [
            "LRU",
            "removes the least recently used, and allkeys-lru is “a good default option” (Redis docs). LFU removes the least often used.",
          ],
          [
            "LRU can be fooled.",
            "There was room for 100 copies. After a crawler read 1,000 pages once each, LRU had kept none of the 80 popular ones, and LFU all 80 (tried out).",
          ],
          [
            "LFU can hold a grudge.",
            "It kept yesterday’s favourites and got no hits on today’s (tried out). So Redis lets the counts fade (Redis docs).",
          ],
          [
            "Read the numbers.",
            "Lots of evictions: the wrong policy, or too little memory. Lots of expiries and few hits: lifetimes too short (Redis docs; general). More on memory limits in In-Memory Caching.",
          ],
        ),
      ],
      example: [code("text", "Time was up, or no room?", exampleCode.fullEarly)],
    },
  ),

  // ----- Scenario: the price that never changed -------------------------------------------------
  "every-read": step(
    "Every read starts it again",
    "The Kettle’s copy has only a sliding lifetime, and someone reads it every 20 seconds (“sliding: 300 s again”). The price changes (“price = 80”), but the copy never runs out (“a day later: still 100”), and Kai sees it (“sees 100 ✗”).",
    {
      body: [
        p(
          "Everybody loves Kettle soup. Each time someone takes a spoonful, the egg timer gets turned over, so it never runs out. Tomorrow, it’s still yesterday’s soup. The most popular soup is the oldest soup!",
        ),
      ],
      example: [p("Hitting snooze every time the alarm rings, so you never get up.")],
    },
    {
      body: [
        leadInList(
          ["The busier the key, the older the copy.", "Only quiet keys ever expire (general)."],
          ["Nothing looks wrong:", "there are no errors, and the hit rate is superb (general)."],
          [
            "It really never ends:",
            "read every 20 seconds for a day, the copy was loaded once and never saw the new price (tried out).",
          ],
        ),
      ],
      example: [code("text", "A clock that never runs down", exampleCode.everyRead)],
    },
  ),

  "with-an-end": step(
    "A sliding lifetime with an end",
    "Now the copy may slide, but only up to an hour (“1 hour at most”). When the hour is up (“1 hour: time’s up”), the next read loads the new price (“loads 80”), and Kai sees it (“sees 80 ✓”).",
    {
      body: [
        p(
          "Put two stickers on the box: the egg timer, and one that says “bin this at one o’clock, whatever happens”.",
        ),
      ],
      example: [p("A parking meter you can keep topping up, but never past two hours.")],
    },
    {
      body: [
        leadInList(
          [
            "Set both.",
            "A fixed limit “sets an upper bound on how long the item can be cached” (Microsoft docs). With a limit of an hour, the new price was seen after an hour (tried out).",
          ],
          [
            "Redis has no single command for both,",
            "so store the end time in the copy, and never slide past it (general).",
          ],
          [
            "Simpler still:",
            "use a fixed lifetime for copies, and keep sliding for sessions (general).",
          ],
        ),
      ],
      example: [code("text", "Slide, but not past the end", exampleCode.withAnEnd)],
    },
  ),

  // ----- Scenario: the product that isn't there -------------------------------------------------
  "every-miss": step(
    "Every lookup is a miss",
    "The shop has stopped selling the Mug, but old links still point to it. There’s no copy (“nothing here: MISS”), and it isn’t in the database either, so every request makes the whole trip (“600 reads for nothing”). Kai gets nothing (“404 Not Found”).",
    {
      body: [
        p(
          "“Mug soup, please!” It’s not in the fridge, so the cook runs to the storeroom. It’s not there either: it’s off the menu. “Sorry!” Then the next customer wants Mug soup, and the cook runs again. And again. All day, for nothing.",
        ),
      ],
      example: [p("Walking to the letterbox every five minutes on a Sunday.")],
    },
    {
      body: [
        leadInList(
          [
            "A “no” is never stored.",
            "Look-then-load code usually keeps only what it finds; Azure’s sample skips empty values on purpose (Azure).",
          ],
          [
            "So it never becomes a hit:",
            "at ten lookups a second, that’s 600 database reads a minute (tried out).",
          ],
          [
            "Anyone can cause it:",
            "broken links, or bots guessing ids. It’s called cache penetration (general).",
          ],
        ),
      ],
      example: [code("text", "Only what’s found is stored", exampleCode.everyMiss)],
    },
  ),

  "remember-no": step(
    "Remember the “no”",
    "Now the app server stores the “no” too, but not for long (“no Mug, for 30 s”). The database is hardly asked (“2 reads a minute ✓”), and Kai still gets a quick answer (“404, but quick ✓”).",
    {
      body: [
        p(
          "The cook puts an empty box in the fridge, with a note: “No Mug soup. Ask again soon.” Now nobody has to run.",
        ),
      ],
      example: [p("A “Sold out” sign in the shop window, taken down every evening.")],
    },
    {
      body: [
        leadInList(
          [
            "Negative caching",
            "stores the “no” as a value of its own, so it can’t be mistaken for a miss (general).",
          ],
          [
            "Keep it short:",
            "if the Mug comes back, the “no” is wrong. 30 seconds turned 600 reads a minute into 2 (tried out).",
          ],
          [
            "CDNs do it too:",
            "Google’s Cloud CDN has a default of two minutes for a 404 (Google docs).",
          ],
          [
            "Made-up ids still get through,",
            "because each one is new. Check ids first, and limit requests (general; Rate Limiting).",
          ],
        ),
      ],
      example: [code("text", "Store the “no”, but briefly", exampleCode.rememberNo)],
    },
  ),
};
