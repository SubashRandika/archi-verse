import { code, leadInList as list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * HTTP Cache-Control module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/http-cache-control.md (approved 2026-12-04).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Fresh or stale --------------------------------------------------------------
  "no-caching": step(
    "No caching",
    "The laptop asks for product 42. The request passes through the browser cache to the Shop server, and the answer comes back with Cache-Control: no-store, so the browser cache keeps nothing (“no-store · nothing kept”). The shopper opens the page again, and the whole trip happens again (“visit 2 · downloaded again”). The CDN at the back stays dark: it joins in step 4.",
    {
      body: [
        p(
          "Every time you want to read the shop’s catalogue, you walk all the way to the shop and get a brand-new copy, even if you got one five minutes ago. That’s slow, and the shop has to print a copy for everyone, every time.",
        ),
      ],
      example: [
        p(
          "Going to the library every evening for the same book, because you always give it back at the door.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Cache-Control",
            "is the response header that tells every cache on the way what it may do with this response: store it or not, for how long, and who may share it (RFC 9111).",
          ],
          [
            "no-store",
            "really means nothing is kept: every visit costs a full round trip and the whole body, for the shopper and for the server.",
          ],
          [
            "No header isn’t the same as “don’t cache”.",
            "A response without Cache-Control can still be stored and reused for a while: heuristic caching. RFC 9111 suggests at most about 10% of the time since Last-Modified, so a file last changed a year ago may be reused for weeks. Always send an explicit Cache-Control.",
          ],
        ),
      ],
      example: [code("http", "Nothing may be kept", exampleCode.noStore)],
    },
  ),

  "max-age": step(
    "A copy with an expiry time",
    "This time the answer carries Cache-Control: max-age=600, and the browser cache keeps it (“stored · fresh for 600 s”). The shopper opens the page again: the request stops at the browser cache, which answers at once (“from cache · no request”). Nothing goes to the Shop server.",
    {
      body: [
        p(
          "Now the shop says: “keep this copy, it’s good for ten minutes”. Your browser puts it in its own little cupboard. Next time, it takes the copy from the cupboard instead of walking to the shop.",
        ),
      ],
      example: [p("Milk with a “best before” date: until then, you just take it from the fridge.")],
    },
    {
      body: [
        list(
          ["A private cache", "belongs to one user: the browser’s HTTP cache."],
          [
            "Fresh vs stale:",
            "a stored response is fresh while its age is below max-age seconds, and may be reused without asking the server. After that it’s stale (step 3).",
          ],
          [
            "Zero requests:",
            "a fresh hit sends nothing at all, which is faster than any server. The other side of it: until the copy goes stale, the server can’t take it back.",
          ],
          [
            "Expires",
            "is the older way to say the same thing with a date; when both are present, max-age wins.",
          ],
        ),
      ],
      example: [
        code("http", "Fresh for ten minutes", exampleCode.maxAge),
        code("text", "The copy’s life", exampleCode.timeline),
      ],
    },
  ),

  "stale-then-checked": step(
    "Stale, then checked",
    'Ten minutes later the copy is stale (“10 min later · stale”). The laptop asks again; the browser cache doesn’t throw its copy away but asks the Shop server whether version "v7" is still current (If-None-Match: "v7"). It is: 304 Not Modified, no body. The browser cache uses its copy and counts it fresh again (“304 · fresh for 600 s again”).',
    {
      body: [
        p(
          "After ten minutes the copy might be old, so your browser asks the shop: “I have version 7, is it still the latest?” The shop says “yes, still the same”, which is a very short answer. Your browser keeps using its copy for another ten minutes.",
        ),
      ],
      example: [
        p(
          "Phoning the cinema to ask whether the times in your old flyer are still right, instead of picking up a new flyer.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Revalidation:",
            "a stale copy with a validator (ETag or Last-Modified) becomes a conditional request (If-None-Match, If-Modified-Since). See HTTP Protocol, step 3.",
          ],
          [
            "A 304 freshens the stored response:",
            "its headers update the stored ones, so the new max-age starts again from now. Only headers travel, not the body.",
          ],
          [
            "must-revalidate:",
            "caches may sometimes serve a stale copy (for example when the server can’t be reached). must-revalidate forbids that: if the check fails, the cache answers with an error (usually 504) instead.",
          ],
          [
            "Serving stale on purpose",
            "while checking in the background is stale-while-revalidate, its own module.",
          ],
        ),
      ],
      example: [code("http", "A conditional request and its 304", exampleCode.revalidate)],
    },
  ),

  // ----- Chapter 2: Who may keep a copy ---------------------------------------------------------
  "shared-cache": step(
    "A shared cache: the CDN",
    "The shop puts a CDN in front of its server. The product now comes with Cache-Control: max-age=60, s-maxage=600. The laptop’s request goes through the CDN to the Shop server; on the way back the CDN keeps a copy (“stored · shared for 600 s”) and the browser cache keeps one too (“browser keeps it 60 s”). Then the phone asks for the same product: the CDN answers from its copy with Age: 42 (“from the CDN · Age: 42”), and the Shop server isn’t asked at all (“1 request · 2 shoppers”).",
    {
      body: [
        p(
          "The shop opens a little kiosk near your street that keeps copies of the catalogue for everyone. The first person who asks makes the kiosk fetch one; everyone after that gets theirs from the kiosk, much closer and much faster. The shop only had to send one copy.",
        ),
      ],
      example: [
        p(
          "A newsstand: the newspaper is printed once, and everyone on your street buys their copy at the corner.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A shared cache",
            "stores responses for many users: a CDN, a reverse proxy. A response with max-age is already shareable; public is only needed in special cases, such as a response to a request with Authorization.",
          ],
          [
            "s-maxage",
            "gives shared caches their own lifetime, overriding max-age for them only: here the CDN keeps the product 10 minutes, browsers 1 minute. It also means a stale copy at the CDN must be checked before reuse.",
          ],
          [
            "Age",
            "says how long the copy has been in shared caches. The phone’s browser counts it: with max-age=60 and Age: 42, its copy is fresh for only 18 more seconds.",
          ],
          [
            "The cache key",
            "is the URL (and method). Vary adds request headers to it: Vary: Accept-Language keeps the English and Sinhala versions apart. Avoid Vary: User-Agent (thousands of variants, so almost no hits).",
          ],
          [
            "More at the CDN:",
            "identical requests arriving together may be collapsed into one; CDN-Cache-Control (RFC 9213) sets a lifetime for CDNs only; a CDN can usually be purged on demand (CDN Caching, Cache Invalidation). A successful POST, PUT or DELETE to a URL makes caches on the way drop their copy of it.",
          ],
        ),
      ],
      example: [code("http", "From the server, then from the CDN", exampleCode.shared)],
    },
  ),

  private: step(
    "Only for this browser: private",
    "The laptop asks for the shopper’s own account (GET /api/me, with the session cookie). The answer is Cache-Control: private, max-age=60: the CDN passes it on without keeping it (“private · not stored here”), and the browser cache keeps it (“kept for this browser only”).",
    {
      body: [
        p(
          "Your own shopping list is just for you. The kiosk passes it on to you but never keeps a copy for anyone else. Only your own cupboard at home may keep it.",
        ),
      ],
      example: [
        p(
          "A letter with your name on it: the post office delivers it, but doesn’t make copies for the neighbours.",
        ),
      ],
    },
    {
      body: [
        list(
          ["private:", "shared caches must not store the response; the browser’s cache may."],
          [
            "Cookies don’t protect you.",
            "A cookie isn’t part of the cache key, and its presence doesn’t make a response private: without private, a CDN that follows the origin’s headers may store the account page and give it to the next shopper (scenario “Personal data in a shared cache”). Use private rather than Vary: Cookie.",
          ],
          [
            "private isn’t secrecy:",
            "it only decides where copies may be stored; the content still needs HTTPS.",
          ],
          ["A common setting for personal pages:", "Cache-Control: no-cache, private (step 6)."],
        ),
      ],
      example: [code("http", "An account, kept only by the browser", exampleCode.private)],
    },
  ),

  "no-cache-vs-no-store": step(
    "no-cache vs no-store",
    "Two requests. The stock level comes with no-cache: the browser cache has a copy but must ask first. It checks through the CDN with the Shop server, gets 304, and uses its copy (“no-cache · asked · 304”). Then the saved cards come with no-store: the request goes all the way, the full answer comes back, and neither cache keeps it (“no-store · nothing kept”).",
    {
      body: [
        p(
          "Two different rules. “Keep it, but call me before you use it” is no-cache: you keep the paper, and every time you ask the shop whether it’s still right. “Don’t keep it at all” is no-store: you get a new one every time and throw it away after.",
        ),
      ],
      example: [
        p(
          "no-cache is a train timetable you keep but check online before every trip; no-store is a receipt with your card number that you shred at once.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "no-cache doesn’t mean “don’t cache”.",
            "Caches may store the response but must revalidate it before every reuse. With an ETag, most answers are a tiny 304.",
          ],
          [
            "no-store:",
            "no cache may store it. Use it for sensitive data. It has costs: every visit downloads everything, and pages sent with no-store may not get the browser’s back/forward cache.",
          ],
          [
            "no-store doesn’t delete",
            "a copy stored earlier under the same URL; only no-cache makes the browser check every time.",
          ],
          [
            "Skip the “kitchen-sink” header",
            "(no-store, no-cache, max-age=0, must-revalidate, proxy-revalidate): MDN recommends no-cache (with private for personal data) instead.",
          ],
        ),
      ],
      example: [code("http", "Checked every time, and never kept", exampleCode.noCacheNoStore)],
    },
  ),

  // ----- Chapter 3: In practice -----------------------------------------------------------------
  "hashed-files": step(
    "Hashed files and HTML that always checks",
    "The shop deploys a new version (“deployed · app.8c1d.js”). The laptop opens the shop: index.html is no-cache, so it’s checked through the CDN, and the new HTML comes back (“index.html checked · new”). It points to app.8c1d.js, which isn’t in any cache yet, so it’s downloaded once and kept for a year (“app.8c1d.js · kept a year”). The old app.3f9a.js simply isn’t asked for any more.",
    {
      body: [
        p(
          "The shop’s instructions page always gets checked, so you always know the latest version. The big pieces it points to have their version in their name: “app number 8c1d”. When the shop changes a piece, it gets a new name, so your browser can keep the old ones for a long time without ever getting confused.",
        ),
      ],
      example: [
        p(
          "A recipe book that says “use the sauce from jar 8c1d”: a new sauce gets a new jar number, so you never use the old one by mistake.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Cache busting:",
            "the build puts a content hash in each file name (app.8c1d.js). A changed file gets a new URL, so the old URL can safely be cached for a year: max-age=31536000, immutable.",
          ],
          [
            "immutable",
            "(RFC 8246) says the file won’t change while it’s fresh, so even a reload doesn’t revalidate it. (Chrome stopped revalidating subresources on reload anyway.)",
          ],
          [
            "The HTML can’t be renamed,",
            "so it gets no-cache (plus an ETag): every visit checks it, usually with a 304, and a deploy reaches users on their next visit.",
          ],
          [
            "Frameworks do this for you:",
            "Next.js sends public, max-age=31536000, immutable for its hashed files and doesn’t let you override it; Vite’s docs ask for no-cache on the HTML.",
          ],
        ),
      ],
      example: [code("http", "The page, then its new bundle", exampleCode.hashed)],
    },
  ),

  "front-end": step(
    "The front end’s side",
    'The shop’s code calls fetch("/api/products/42"). The copy is fresh, so the browser cache answers (“DevTools: (disk cache)”). Then the code asks with cache: "no-cache": the browser checks through the CDN with the Shop server and gets 304 (“cache: "no-cache" · 304”).',
    {
      body: [
        p(
          "The shop’s own code can say how it wants its copies: “use the cupboard if you can” or “check with the shop first, please”. And in the browser’s developer tools you can see where every answer came from: the shop, or the cupboard.",
        ),
      ],
      example: [
        p(
          "Telling your friend “if you’ve got today’s paper, give me that one, otherwise get a new one”.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "fetch() follows the HTTP cache",
            "by default. Its cache option changes that: no-cache (always revalidate), reload (skip the cache, then store), no-store, and force-cache (use any copy, even stale).",
          ],
          [
            "Reload vs force reload:",
            "a reload revalidates the page (Cache-Control: max-age=0 with validators); a force reload asks for everything again (Cache-Control: no-cache, no validators).",
          ],
          [
            "DevTools:",
            "Chrome’s Network panel shows “(disk cache)” or “(memory cache)” in the Size column for answers that never left the browser. “Disable cache” lets you test a first visit.",
          ],
          [
            "A data library’s cache is a different thing:",
            "TanStack Query and SWR keep answers in memory by their own rules (in TanStack Query, staleTime), on top of the HTTP cache. Know which one you’re tuning.",
          ],
        ),
      ],
      example: [code("text", "fetch() and the HTTP cache", exampleCode.fetchModes)],
    },
  ),

  // ----- Scenario: HTML cached for a day --------------------------------------------------------
  "old-page-new-server": step(
    "The old page, the new server",
    "index.html was served with max-age=86400 yesterday, so the browser cache still counts it fresh. Overnight the shop deployed: the old files were deleted from the server (“deploy · old files deleted”) and the CDN was purged (“purged on deploy”). The laptop opens the shop: the old HTML comes straight from the browser cache (“old index.html · fresh 1 day”). The shopper clicks Checkout: the page loads checkout.71ab.js, which was never loaded on this laptop. The request goes through the purged CDN to the Shop server, which no longer has it (“404 · checkout.71ab.js gone”).",
    {
      body: [
        p(
          "Your browser kept yesterday’s instructions page for a whole day. It still says “use the checkout from jar 71ab”, but the shop threw that jar away last night. You click Checkout and nothing happens.",
        ),
      ],
      example: [
        p(
          "An old shopping guide that sends you to a shop counter that closed last week: the guide still looks right, until you get there.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A stored response can’t be called back:",
            'the server never hears from that browser until the copy goes stale (Clear-Site-Data: "cache" only reaches a browser that makes some other request).',
          ],
          [
            "Lazily loaded chunks fail first,",
            "because they aren’t in the cache yet; the old main bundle still is, so the page opens. Vite’s docs describe exactly this after a deploy.",
          ],
          [
            "Fixes:",
            "no-cache on the HTML (step 7), keeping the previous build’s files online for a while (which also helps tabs left open), and reloading on a failed chunk (vite:preloadError).",
          ],
        ),
      ],
      example: [code("text", "What the laptop sees", exampleCode.oldPage)],
    },
  ),

  // ----- Scenario: personal data in a shared cache ----------------------------------------------
  "wrong-account": step(
    "The wrong account",
    "The account page is sent with Cache-Control: max-age=60, without private. The laptop (Shopper A) asks first; the CDN keeps a copy (“stored · for everyone 60 s”). Twelve seconds later the phone (Shopper B, with a different cookie) asks for /api/me. Same URL, so the CDN answers from its copy with Age: 12, and the phone shows Shopper A’s name and email (“shows Shopper A’s account”).",
    {
      body: [
        p(
          "The kiosk kept a copy of your shopping list as if it were the catalogue. When your neighbour asked for “my list”, the kiosk handed them yours.",
        ),
      ],
      example: [
        p(
          "A cloakroom that hands out coats by the hook number only: whoever asks for hook 12 gets the coat on it, whoever owns it.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "The cache key is the URL;",
            "the Cookie header isn’t part of it. RFC 9111 only stops shared caches from reusing responses to requests with Authorization (unless the response allows it), not with cookies.",
          ],
          [
            "The fix:",
            "private (or no-cache, private) on anything personal, and check what your CDN does with cookies and Set-Cookie by default.",
          ],
        ),
      ],
      example: [code("text", "Two shoppers, one copy", exampleCode.wrongAccount)],
    },
  ),
};
