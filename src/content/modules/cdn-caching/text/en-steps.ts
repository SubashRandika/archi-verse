import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * CDN Caching module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/cdn-caching.md (approved 2026-12-09).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Edges and misses -------------------------------------------------------------
  "a-copy-near-you": step(
    "A copy near you",
    "Kai opens the Kettle’s page. The Colombo edge has no copy yet (“MISS · asks the origin”), so it fetches one from the Shop server in Frankfurt, which allows CDNs to keep it (“s-maxage=600 for CDNs”). The edge keeps it (“stored · 600 s”). Two minutes later Kai’s browser copy is stale and he asks again (“2 min later: asks again”). This time the edge answers itself (“HIT · Age: 120”, “served from Colombo”).",
    {
      body: [
        p(
          "The big main library is far away, in another country. So the library opens a little branch in Kai’s town. The first time Kai asks for the kettle book, the branch doesn’t have it, so it orders a copy from the main library. That takes a while. Now the branch keeps that copy on its shelf. Next time, Kai gets it right away.",
        ),
      ],
      example: [
        p(
          "A supermarket chain’s local shop: the first time it orders a new product from the warehouse, then it keeps some on the shelf.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "An edge",
            "a point of presence (PoP), one of the CDN’s locations, close to users. Requests go to a nearby edge, which answers from its cache or asks the origin (general; how users reach the nearest edge is category 6’s Content Delivery Networks).",
          ],
          [
            "MISS, then HIT",
            "the first request for a key at an edge goes to the origin. Later ones are answered from the edge’s copy while it’s fresh (RFC 9111).",
          ],
          [
            "Age",
            "how long the copy has been in the CDN. Cloudflare sets it on a HIT but not on a MISS (Cloudflare docs).",
          ],
          [
            "Recap",
            "s-maxage and shared caches are in HTTP Cache-Control (step 4). This module looks inside the CDN.",
          ],
          [
            "Seen",
            "a react file on cdnjs answered CF-Cache-Status: HIT from a Colombo location (CF-RAY: …-CMB), with Age: 3044361, about 35 days (seen 2026-12-09).",
          ],
        ),
      ],
      example: [code("text", "A miss, then a hit", exampleCode.aCopyNearYou)],
    },
  ),

  "every-edge-on-its-own": step(
    "Every edge on its own",
    "Mia asks for the same product in London. The London edge has its own shelf, and it’s empty (“MISS · own shelf empty”), even though Colombo has a copy. So the Shop server is asked again (“2nd fetch of product 42”). London keeps its copy too (“stored · 600 s”, “HIT for later Londoners”). The origin sees one fetch per edge (“1 fetch per edge”).",
    {
      body: [
        p(
          "The library has branches in lots of towns, and each branch has its own shelves. Kai’s branch has the kettle book now, but Mia’s branch in London doesn’t, so it orders its own copy from the main library. Every branch orders once.",
        ),
      ],
      example: [
        p(
          "Each supermarket in a chain orders its own stock, even if the shop in the next town has plenty.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Each location caches on its own",
            "a miss at one edge doesn’t use another edge’s copy. Fastly: “each POP acts independently”, so each one asks the origin (Fastly shielding docs).",
          ],
          [
            "More edges, more fetches",
            "with 300 edges, one popular file can mean up to 300 fetches from the origin, and again after each expiry (illustrative; step 5 fixes this).",
          ],
          [
            "Hit ratio is per edge",
            "a busy edge in a big city may answer 98% from cache, a quiet one far less, because its copies expire before anyone asks again (general).",
          ],
          [
            "The long tail",
            "rarely asked files are often a miss everywhere. Cached or not, they still travel through the CDN (general).",
          ],
        ),
      ],
      example: [code("text", "One fetch per edge", exampleCode.everyEdgeOnItsOwn)],
    },
  ),

  "the-cache-key": step(
    "The cache key",
    "The edge files each copy under a key (“key: host + path + query”). Kai opens a link with ?lang=en&cur=lkr; a friend’s link has the same two parameters the other way round. Different text, different key (“params swapped → MISS”). The shop tells the CDN to sort the query (“sorted query → HIT”). And Kai’s cookies aren’t part of the key (“cookies: not in the key”).",
    {
      body: [
        p(
          "The branch puts every book in a box with a label. To find a book, the librarian reads the exact label you asked for. If you say “English, rupees” and your friend says “rupees, English”, the librarian thinks those are two different books! So the library makes a rule: always say it in the same order.",
        ),
      ],
      example: [
        p(
          "A filing cabinet sorted by exact name: “Perera, Kai” and “Kai Perera” end up in different drawers.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "The cache key",
            "it decides whether two requests share a copy. A key that’s too big splits the cache into many copies (more misses). One that’s too small mixes up answers that should differ (general).",
          ],
          [
            "Defaults differ",
            "Cloudflare’s default key includes the scheme, the host, and the path with the query string. CloudFront’s default key is the distribution’s domain and the path only (both docs).",
          ],
          [
            "Normalizing",
            "sort the query, drop parameters the origin ignores (like utm_*), and lower-case where it’s safe. Cloudflare can ignore the query string, or include and exclude parameters (Cloudflare docs).",
          ],
          [
            "Vary",
            "adds request headers to the key (HTTP Cache-Control, step 4). Cloudflare bypasses the cache for Vary: * (Cloudflare docs).",
          ],
          [
            "Cookies aren’t in the key by default",
            "at either CDN, so a personal page must never be cached as shared (HTTP Cache-Control, scenario “Personal data in a shared cache”).",
          ],
          [
            "Seen",
            "cdnjs and jsDelivr returned the same cached copy, with the same Age, with or without a made-up query string. They’re set up to ignore it (seen 2026-12-09).",
          ],
        ),
      ],
      example: [code("text", "Same parameters, two keys", exampleCode.theCacheKey)],
    },
  ),

  // ----- Chapter 2: Rules at the edge -------------------------------------------------------------
  "what-gets-cached": step(
    "What gets cached, and for how long",
    "The Shop server sends its page with two lifetimes (“CDN-Cache-Control: 3600”). The edge keeps it for an hour (“HTML kept 1 h at edge”), while Kai’s browser checks every time (“browser checks each time”). Then the cart answer sets a cookie (“Set-Cookie on /api/cart”), so the edge doesn’t keep it (“BYPASS · not stored”).",
    {
      body: [
        p(
          "The main library puts two notes in the book. One says “Branches may keep this for an hour.” The other says “Readers, please check it’s still the newest before you read it.” And some things the branch never keeps on the shelf at all, like your own library card.",
        ),
      ],
      example: [
        p(
          "A shop keeps newspapers on the rack all day, but your own reserved copy stays behind the counter with your name on it.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Who sets the lifetime at the edge",
            "the origin’s Cache-Control (s-maxage beats max-age for shared caches), unless a CDN-only header or a rule says otherwise (RFC 9111).",
          ],
          [
            "CDN-Cache-Control",
            "works like Cache-Control but only for CDNs (RFC 9213). A CDN that uses it MUST ignore Cache-Control and Expires. The RFC’s example: Cache-Control: no-store with CDN-Cache-Control: max-age=600 lets only CDNs keep it. Cloudflare reads Cloudflare-CDN-Cache-Control, then CDN-Cache-Control, then Cache-Control (Cloudflare docs).",
          ],
          [
            "Edge TTL overrides",
            "CDN rules can set their own lifetime and ignore the origin’s headers (Cloudflare’s Edge Cache TTL, CloudFront’s minimum and maximum TTL).",
          ],
          [
            "Defaults to know",
            "Cloudflare doesn’t cache when the response has Set-Cookie, private, no-store, no-cache or max-age=0, or for methods other than GET. It caches by file extension, and “does not cache HTML or JSON by default”. Without a lifetime, it keeps a 200 for 120 minutes and a 404 for 3 (Cloudflare docs). CloudFront’s default TTL is 24 hours (CloudFront docs).",
          ],
          [
            "Age can look odd",
            "a copy with a long CDN lifetime can reach the browser already stale for it: RFC 9213 §2.3 shows Age: 1800 with max-age=600.",
          ],
        ),
      ],
      example: [code("http", "Two lifetimes for one page", exampleCode.whatGetsCached)],
    },
  ),

  "a-shield": step(
    "A shield in front of the origin",
    "The shop turns on an origin shield. Kai asks for a new product. The Colombo edge misses and asks the shield, not the origin (“MISS → asks the shield”). The shield misses too and makes the one origin fetch (“MISS → 1 origin fetch”, “stored for all edges”). Then Mia asks in London. London misses and asks the shield, which has it (“HIT · origin not asked”). The Shop server saw one request for two edges (“1 request, 2 edges”).",
    {
      body: [
        p(
          "Now the library builds a big depot between the branches and the main library. When a branch doesn’t have a book, it asks the depot first. Only the depot ever goes to the main library. So when Mia’s branch asks for the kettle book, the depot already has it from Kai’s branch, and the main library doesn’t even notice.",
        ),
      ],
      example: [
        p(
          "A supermarket’s regional warehouse. The shops order from the warehouse, and only the warehouse orders from the factory.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Tiered caching",
            "edges (the lower tier) ask an upper tier, and only the upper tier asks the origin. Cloudflare: this limits “the number of data centers that can ask the origin” (Tiered Cache docs). Fastly calls it shielding, CloudFront Origin Shield.",
          ],
          [
            "Fewer origin fetches",
            "CloudFront: requests not in Origin Shield’s cache “are consolidated”, with “as few as one request going to your origin” (CloudFront docs).",
          ],
          [
            "Pick the shield near the origin",
            "the shield’s own miss then has a short trip (Fastly, CloudFront docs).",
          ],
          [
            "The cost",
            "a miss at both tiers takes an extra hop, and hit-ratio dashboards can count an edge miss that the shield answered as a miss (Fastly docs).",
          ],
          [
            "Seen",
            "a jsDelivr response listed two caches, X-Served-By: cache-fra-…, cache-bom-… with X-Cache: HIT, HIT: Frankfurt and Mumbai, both hits (seen 2026-12-09).",
          ],
          [
            "Many requests at once",
            "for the same missing file can be collapsed into one, too (Stale-While-Revalidate, step 4).",
          ],
        ),
      ],
      example: [code("text", "Two edges, one origin fetch", exampleCode.aShield)],
    },
  ),

  purging: step(
    "Purging",
    "The Kettle’s price changes (“price changed → 3700”). The deploy job asks the CDN to drop everything tagged with the product (“purge tag: product-42”). The purge reaches the shield and every edge (“product-42: dropped”). Kai’s next request misses and gets the new price straight away (“new price at once”). A new app file needs no purge, because its name is new (“app.9f2e.js: no purge”).",
    {
      body: [
        p(
          "The main library finds a mistake in the kettle book. It sends a recall notice to every branch: “Take the kettle books off the shelf!” The next reader gets the fixed book. But when the library prints a brand-new book with a new name, it doesn’t need a recall at all. Nobody has the new one yet.",
        ),
      ],
      example: [p("A product recall: every shop takes the old batch off its shelves.")],
    },
    {
      body: [
        list(
          ["Purge by URL", "drop one address (and its variants)."],
          [
            "Purge by tag",
            "the origin labels answers (Cache-Tag at Cloudflare, Surrogate-Key at Fastly), and one call drops everything with that label. Both CDNs remove the header before it reaches users. Cloudflare: up to 100 tags per purge (both docs).",
          ],
          [
            "Purge everything",
            "drops the whole cache. Every location then misses at once (scenario “Purge everything at noon”).",
          ],
          [
            "Soft purge",
            "Fastly marks copies stale instead of deleting them, so they can still be served while a new copy is fetched (Fastly docs; Stale-While-Revalidate).",
          ],
          [
            "Or don’t purge",
            "a versioned name (app.9f2e.js) is a new key. CloudFront recommends versioning for files that change often, partly because purging can’t reach copies in browsers or other caches (CloudFront docs).",
          ],
          [
            "Purges only reach the CDN",
            "browsers keep their copies until their own max-age runs out (general). More on choosing a strategy: Cache Invalidation.",
          ],
        ),
      ],
      example: [code("http", "A tag, then a purge by tag", exampleCode.purging)],
    },
  ),

  // ----- Chapter 3: In practice ------------------------------------------------------------------
  "seeing-what-happened": step(
    "Seeing what the CDN did",
    "Kai opens DevTools and looks at the response headers. A file from one CDN says two caches answered (“x-cache: HIT, HIT”). Another says it had to ask the origin (“cf-cache-status: MISS”). The standard header would say it like this (“Cache-Status: CDN; hit”). The CDN’s dashboard shows how much traffic reaches the origin (“origin gets 6% of reqs”).",
    {
      body: [
        p(
          "Every book from the branch has a little stamp inside: “From our shelf” or “Ordered from the main library”. If you look at the stamp, you know where your book came from. And the library counts how many books it had to order.",
        ),
      ],
      example: [p("The “made in” label on a product tells you where it came from.")],
    },
    {
      body: [
        list(
          [
            "Vendor headers",
            "CF-Cache-Status at Cloudflare (HIT, MISS, EXPIRED, STALE, BYPASS, REVALIDATED, UPDATING, DYNAMIC), X-Cache and X-Served-By at Fastly, X-Cache at CloudFront (Cloudflare docs; general for the others).",
          ],
          [
            "BYPASS or DYNAMIC",
            "at Cloudflare, BYPASS means the origin’s answer said not to cache; DYNAMIC means it was never eligible, such as HTML by default (Cloudflare docs).",
          ],
          [
            "The standard, Cache-Status",
            "one entry per cache, the one nearest the origin first, with hit or fwd= and a reason such as uri-miss, vary-miss or stale (RFC 9211). None of the public files we read sent it (seen 2026-12-09).",
          ],
          [
            "Hit ratio",
            "the share of requests answered by the CDN. Watch the origin’s request count too, because a shield changes how hits are counted (Fastly docs).",
          ],
          [
            "Test from several places",
            "each edge has its own copy, so one HIT doesn’t mean everyone gets one (general).",
          ],
        ),
      ],
      example: [code("http", "Reading the headers", exampleCode.seeingWhatHappened)],
    },
  ),

  "a-front-end-on-a-cdn": step(
    "A front end on a CDN",
    "The shop deploys. The deploy job purges only the page (“deploy: purge tag html”). The new app file is a new name, kept for a year (“app.9f2e.js · 1 year”), and the page is fetched fresh once (“index.html · purged, new”). In London, Mia’s account page passes straight through (“/api/me → BYPASS”), and the Kettle’s photo comes in the format her phone reads (“kettle: avif or webp”).",
    {
      body: [
        p(
          "When the library changes things, it’s clever about it. New books get new names, so they never get mixed up with old ones. Only the list of books on the front door gets recalled. Your own library card is never put on the shelf. And each reader gets the kettle picture on the kind of paper they can read best.",
        ),
      ],
      example: [
        p(
          "A shop changes the poster in the window on sale day, but the products on the shelves keep their barcodes.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Hashed files",
            "max-age=31536000, immutable, never purged (HTTP Cache-Control, step 7).",
          ],
          [
            "HTML",
            "Cache-Control: no-cache for browsers, a CDN lifetime (CDN-Cache-Control or s-maxage), a Cache-Tag, and a purge by that tag in the deploy (general, built from steps 4 and 6). HTML usually needs a rule to be cached at all (Cloudflare docs).",
          ],
          [
            "API reads",
            "shared data (products, prices) can use s-maxage and tags. Anything personal is private and passes through (Cloudflare bypasses on Set-Cookie or private).",
          ],
          [
            "Images",
            "one URL, many formats with Vary: Accept, or a CDN image service that picks the format (general). Keep the key small: vary on what changes the answer, nothing else.",
          ],
          [
            "Platforms do some of this for you",
            "for example, Next.js sends a year-long immutable lifetime for its hashed files (HTTP Cache-Control, step 7). Check what your host’s CDN does with HTML and cookies (general).",
          ],
          [
            "Not here",
            "running code at the edge is Edge Computing; serving stale while refreshing is Stale-While-Revalidate.",
          ],
        ),
      ],
      example: [code("text", "One shop, four kinds of answer", exampleCode.aFrontEndOnACdn)],
    },
  ),

  // ----- Scenario: every link is new ---------------------------------------------------------------
  "a-key-for-every-email": step(
    "A key for every email",
    "The shop emails 50,000 people, and each link has its own utm_id. The CDN’s key includes the query, so every click is a new key and a miss (“utm_id=8121 → MISS”, “utm_id=8122 → MISS”). Every click reaches the origin (“origin requests ×4”), and the edges stop helping (“hit ratio: 0%”).",
    {
      body: [
        p(
          "The library sends a letter to everyone, and each letter has a different code on it. When you bring your letter to the branch, the librarian looks for a box with your exact code. There isn’t one! So every single reader makes the branch order from the main library.",
        ),
      ],
      example: [p("A coat check where every ticket has a new number, even for the same coat.")],
    },
    {
      body: [
        list(
          [
            "Tracking parameters split the cache",
            "with the query in the key (Cloudflare’s default), ?utm_id=8121 and ?utm_id=8122 are different keys, so each one misses and goes to the origin (Cloudflare docs; general).",
          ],
          ["The origin gets the campaign’s full traffic", "at the moment it’s busiest (general)."],
          [
            "Analytics doesn’t need the edge to keep them",
            "the page’s script reads utm_* in the browser (general).",
          ],
        ),
      ],
      example: [code("text", "Every click, a new key", exampleCode.aKeyForEveryEmail)],
    },
  ),

  "leave-utm-out": step(
    "Leave utm out of the key",
    "The shop tells the CDN to leave utm_* out of the key (“key ignores utm_*”). Now every click finds the same copy (“HIT · same key”), and the origin is quiet again (“origin quiet again”).",
    {
      body: [
        p(
          "Now the librarian ignores the code on the letter and just looks for the kettle book. Everyone gets the same book from the shelf.",
        ),
      ],
      example: [p("A coat check that goes by the coat, not the ticket.")],
    },
    {
      body: [
        list(
          [
            "Exclude what the origin ignores",
            "Cloudflare can ignore the query string or exclude chosen parameters from the key. CloudFront leaves the query out unless a cache policy adds it (both docs).",
          ],
          [
            "Check it",
            "cdnjs and jsDelivr returned the same copy with or without a made-up query (seen 2026-12-09).",
          ],
          [
            "Careful",
            "only drop parameters that really don’t change the answer, or two different pages share one copy (general).",
          ],
        ),
      ],
      example: [code("text", "One key for every click", exampleCode.leaveUtmOut)],
    },
  ),

  // ----- Scenario: purge everything at noon --------------------------------------------------------
  "every-shelf-empty": step(
    "Every shelf empty",
    "At noon, the busiest time, someone fixes a typo and presses “purge everything” (“purge everything, 12:00”). Every cache drops everything (“all dropped · MISS”). Every request now goes to the origin (“origin requests ×6000”). It can’t keep up (“503 Service Unavailable”).",
    {
      body: [
        p(
          "Someone at the main library sends a recall for every book, at lunchtime, when everyone is reading. Now every branch’s shelves are empty, and every branch phones the main library at the same moment. The phone lines jam, and nobody gets any book.",
        ),
      ],
      example: [
        p(
          "Every supermarket in the country emptying its shelves at once, then ordering from the factory at the same time.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A purge of everything turns every request into a miss",
            "at every location at once (Cloudflare: purged content is forced to MISS). The origin suddenly sees the traffic the CDN was absorbing, which can be many times its normal load (general).",
          ],
          [
            "The shield helps",
            "by turning the edges’ misses into fewer origin fetches (step 5), but it was emptied too (general).",
          ],
        ),
      ],
      example: [code("text", "One button at noon", exampleCode.everyShelfEmpty)],
    },
  ),

  "purge-by-tag-softly": step(
    "Purge by tag, softly",
    "Next time, the deploy job purges only the page’s tag, and softly (“soft purge: tag html”). The edges keep serving the old copy for a moment (“stale copy served”), while the shield fetches one new copy for everyone (“1 refresh for all”). The origin barely notices (“origin calm”).",
    {
      body: [
        p(
          "This time the library only recalls the one book with the typo. And the branches may keep lending the old one for a few minutes while the new one is on its way. The main library only has to send one new copy, to the depot.",
        ),
      ],
      example: [p("Swapping one poster in the window while the shop stays open.")],
    },
    {
      body: [
        list(
          [
            "Purge only what changed",
            "tags (Cache-Tag, Surrogate-Key) keep everything else cached (step 6).",
          ],
          [
            "Soft purge",
            "marks copies stale instead of deleting them. With stale-while-revalidate, users get the old copy while one fetch refreshes it (Fastly docs; Stale-While-Revalidate).",
          ],
          [
            "Avoid purge-everything",
            "at peak times, and prefer versioned names, which need no purge (CloudFront docs; general).",
          ],
        ),
      ],
      example: [code("text", "A calm purge", exampleCode.purgeByTagSoftly)],
    },
  ),
};
