import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { bothBadges, certificate, exampleCode, twoViews } from "./shared";

/**
 * Secure API Communication module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/secure-api-communication.md (approved 2026-12-08).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: The way there ------------------------------------------------------------------
  postcard: step(
    "A postcard",
    "Ana’s browser asks the shop for the lamp’s price, without any protection. The Wi-Fi carries the request, and the attacker reads it (“reads: 8f3a”). The answer comes back. The attacker changes it on the way (“25 → 99”), and Ana gets the wrong price (“price: 99”).",
    {
      body: [
        p(
          "Ana sends the shop a postcard: “I’m Ana, my secret word is Banana. What does the lamp cost?” Many hands carry it. A naughty postman reads it: “Aha, Banana!” And when the answer comes, he crosses out 25 and writes 99.",
        ),
      ],
      example: [
        p(
          "Whispering a secret through ten children. Everyone hears it, and something else comes out.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "HTTP is plain text",
            "every machine on the way can read it: the Wi-Fi, the provider, and everyone in between.",
          ],
          ["They can change it, too", "Ana’s browser can’t notice."],
          ["Whoever reads the cookie is Ana", "until it expires."],
          [
            "It’s called a man-in-the-middle attack",
            "MITM for short. MDN says “manipulator in the middle”.",
          ],
          [
            "Public pages need protection as well",
            "a script could be added to any of them (OWASP).",
          ],
        ),
      ],
      example: [code("http", "Everyone on the way can read this", exampleCode.postcard)],
    },
  ),

  "locked-box": step(
    "The locked box",
    "First, the browser and the shop agree on a key, right in front of everyone (“key: agreed ✓”). Now the same request goes out, locked. The attacker gets a copy again, and can’t open it (“only sees: shop.example”). The answer arrives unchanged (“price: 25 ✓”).",
    {
      body: [
        p(
          "Now Ana and the shop have a box with a lock, and only they have a key. The postman shakes the box. He can’t look inside! And if he breaks it, the shop sees that and throws it away. He can only read the address on it.",
        ),
      ],
      example: [p("A diary with a little lock.")],
    },
    {
      body: [
        list(
          [
            "TLS is what puts the S into HTTPS",
            "it does three things (MDN): nobody else can read, nobody can change anything unnoticed, and you know who you’re talking to (step 3).",
          ],
          [
            "The key is new for each connection",
            "in the handshake, both sides exchange public values, and each works out the same key. Someone who only listens can’t.",
          ],
          ["Everything in the HTTP message is inside", "path, query, headers, cookies and body."],
          ["Still outside", "the server’s name and address, and how much is sent when."],
          ["Tampering is noticed", "one changed bit, and the connection breaks."],
          ["Use TLS 1.3", "and 1.2 only for older clients. Everything before that is off (OWASP)."],
        ),
      ],
      example: [code("text", "Two views", twoViews("the Wi-Fi sees", "only Ana and the shop see"))],
    },
  ),

  "really-the-shop": step(
    "Is it really the shop?",
    "Ana’s browser wants to agree on a key again. But this time, the attacker answers instead of the shop (“I’m the shop!”). The browser checks the badge, and it’s home-made (“badge: not real”). It stops, before anything was sent. Then the real shop answers (“badge ✓”), and the browser goes on (“it’s the shop ✓”).",
    {
      body: [
        p(
          "A locked box only helps if the right person has the other key! A man says: “I’m the shop. Let’s share a key!” Ana says: “Show me your badge.” A real badge has a stamp from the town hall. His has none: he painted it himself. “Go away!”",
        ),
      ],
      example: [p("A policewoman shows you her card before you open the door.")],
    },
    {
      body: [
        list(
          [
            "A certificate is the badge",
            "it says: this key belongs to shop.example. A certificate authority (CA), which browsers already trust, has signed it.",
          ],
          [
            "The browser checks",
            "the name, the dates and the signature. And the server has to prove that it has the matching private key.",
          ],
          ["If one of these is wrong, nothing is sent", "no path, no cookie."],
          [
            "Never switch the check off in code",
            "not even “just for testing”: rejectUnauthorized: false lets every attacker in.",
          ],
          [
            "The lock doesn’t mean “honest”",
            "it only says that this really is shop.example. Swindlers get certificates too.",
          ],
          ["They’re free", "for example from Let’s Encrypt. Many hosts do it for you (MDN)."],
        ),
      ],
      example: [
        code(
          "text",
          "What’s on the badge",
          certificate({
            name: "Name",
            valid: "Valid",
            key: "Key",
            signed: "Signed by a trusted authority",
          }),
        ),
      ],
    },
  ),

  // ----- Chapter 2: Keep it locked -----------------------------------------------------------------
  "always-the-box": step(
    "Always the box",
    "Ana types the shop’s address without “https”, so the browser starts with a postcard (“http://”). The shop answers: come back with the box. And it adds a rule (“HTTPS only, 1 year”). The browser remembers it (“remembers: HTTPS”). Next time, it takes the box at once (“can’t read it”).",
    {
      body: [
        p(
          "Sometimes Ana forgets the box and starts writing a postcard. So the shop says: “Ana, please always take the box, for a whole year!” Mum sticks a note on the fridge. From now on, Ana can’t forget.",
        ),
      ],
      example: [p("A car that doesn’t drive off before you’re buckled up.")],
    },
    {
      body: [
        list(
          [
            "A redirect alone isn’t enough",
            "the first request has already gone out in the open, and an attacker can stop the redirect (MDN).",
          ],
          [
            "HSTS is the rule",
            "Strict-Transport-Security: max-age=31536000. The browser then changes http: to https: by itself. It only counts if it came over HTTPS.",
          ],
          ["And there’s no more “continue anyway”", "when a certificate is wrong (MDN)."],
          [
            "An API shouldn’t redirect at all, but refuse (OWASP)",
            "otherwise the client has sent its token in the open, and nobody notices.",
          ],
          ["No mixed content", "browsers don’t let a secure page load scripts or data over HTTP."],
          ["Secure cookies", "they stay at home without HTTPS (the cookie module)."],
        ),
      ],
      example: [code("http", "First a redirect, then the rule", exampleCode.alwaysTheBox)],
    },
  ),

  "behind-the-door": step(
    "Behind the front door",
    "A locked request reaches the gateway, and is unlocked there (“unlocks here”). It travels on to the Orders service in the open (“no lock in here”). Then the shop uses locks inside as well. The gateway brings a badge (“shows its badge”), and the Orders service looks at it (“checks it ✓”).",
    {
      body: [
        p(
          "At the shop’s front door, the box is opened. Then the letter is carried through a big, big building, and everyone who works there can read it! So they use boxes inside as well. And both must show a badge: the one who brings the box, and the one who takes it.",
        ),
      ],
      example: [
        p("A hospital. You need a card for the front door, and for the medicine cupboard too."),
      ],
    },
    {
      body: [
        list(
          [
            "TLS ends where it’s unlocked",
            "at the gateway, the load balancer or the CDN. Whoever runs that can read everything.",
          ],
          [
            "Behind it, there’s often no protection",
            "if an attacker gets inside, they can listen to everything. So encrypt again.",
          ],
          [
            "Mutual TLS (mTLS)",
            "the caller shows a certificate, too. The Orders service then only answers those it knows.",
          ],
          [
            "A service mesh does that for you",
            "including new certificates (the API Gateway module).",
          ],
          ["Rare in browsers (MDN)", "every visitor would need a certificate."],
          [
            "It proves which service is calling, not for whom",
            "Ana’s token still has to be passed on and checked.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Who shows a badge?",
          bothBadges("the shop shows a certificate", "both show a certificate"),
        ),
      ],
    },
  ),

  // ----- Chapter 3: What the lock can't do ---------------------------------------------------------
  "not-on-the-slip": step(
    "Not on the slip",
    "Ana’s request is locked, and arrives safely. But the secret is in the address, and the gateway writes every address in its log (“log: ?token=8f3a”). Then the secret moves into a header. Now the log is harmless (“log: /orders”), and Ana gets her orders (“orders ✓”).",
    {
      body: [
        p(
          "In every box, there’s a little slip: “What is it about?” The shop pins all the slips on the wall, to count them. Ana wrote her secret word on the slip! Now it hangs there, and every visitor can read it.",
        ),
      ],
      example: [p("Writing your PIN on your bank card.")],
    },
    {
      body: [
        list(
          [
            "TLS protects the way, not the two ends",
            "an address is encrypted on its journey, and then kept: in server logs, the browser’s history and monitoring tools.",
          ],
          ["So no passwords, tokens or API keys in URLs (OWASP)", "use a header or the body."],
          ["Personal answers", "Cache-Control: no-store, so that no cache keeps them (OWASP)."],
          ["Errors", "say little to the outside. No stack traces (OWASP)."],
          ["Your own logs", "leave out cookies and Authorization headers."],
        ),
      ],
      example: [code("text", "Where the token goes", exampleCode.notOnTheSlip)],
    },
  ),

  "check-inside": step(
    "Check what’s inside",
    "The attacker now uses HTTPS, just like everyone else (“locked, too ✓”). Their order arrives safely: minus five lamps. The Orders service does as it’s told (“−5 lamps: pays 125!”). Then the shop adds a check. The same order comes again, and is refused (“1 to 10 only”).",
    {
      body: [
        p(
          "A box arrives. The lock is fine. Inside there’s a letter: “I want minus five lamps, so you have to give me money!” A good lock doesn’t make a letter sensible. So the shop reads every letter first, before it does anything.",
        ),
      ],
      example: [p("You have a ticket for the plane. Your bag is still checked.")],
    },
    {
      body: [
        list(
          ["Attackers have HTTPS as well", "it protects their request just as carefully."],
          [
            "The checks in your form are only for comfort",
            "anyone can call the API without it. That goes for Server Actions too (Next.js).",
          ],
          [
            "Check on the server",
            "type, length, range and format, and refuse everything else (OWASP). A schema does that in a few lines, for example with Zod.",
          ],
          [
            "Take only the fields you expect",
            "if you save whatever comes, somebody will send their own price along (OWASP: mass assignment).",
          ],
          ["Set limits", "too large is a 413, a wrong format is a 415."],
        ),
      ],
      example: [code("text", "A schema for an order", exampleCode.checkInside)],
    },
  ),

  "only-what-you-need": step(
    "Only what you need",
    "Ana asks for her order, number 1042, and gets it (“order 1042 ✓”). Then she tries 1043. The Orders service only checks that she’s signed in, and sends it (“Ben’s order!”). Now it also checks whose order it is (“only Ana’s own”), and she gets nothing (“404: nothing here”).",
    {
      body: [
        p(
          "Ana fetches her parcel, number 42. Then she gets curious: “And number 43?” But that’s Ben’s! It isn’t enough that the shopkeeper knows Ana. He has to look whose name is on the parcel.",
        ),
      ],
      example: [p("At the cloakroom, you only get your own coat.")],
    },
    {
      body: [
        list(
          [
            "Number 1 in OWASP’s list of API risks",
            "broken object level authorization (BOLA). You’re signed in and may use the function, but not for this order.",
          ],
          ["Check the record itself", "in every function that takes an ID from outside."],
          ["IDs that can’t be guessed", "a nice extra, and no replacement."],
          [
            "Send only what the page shows",
            "pick the fields one by one, not the whole record (OWASP, API3).",
          ],
          [
            "In Next.js",
            "one data access layer that runs only on the server, checks every time, and returns small objects.",
          ],
          ["Least privilege goes for machines too", "each service may do only what it needs."],
        ),
      ],
      example: [code("text", "Whose order is it?", exampleCode.onlyWhatYouNeed)],
    },
  ),

  // ----- Scenario: the very first visit ------------------------------------------------------------
  "before-the-rule": step(
    "Before the shop could say so",
    "Ana has never been to this shop, so her browser doesn’t know the rule. It starts with a postcard (“http://”). The attacker doesn’t pass on “come back with the box”. They talk to the shop with the box, and to Ana without (“in the middle”). Ana signs in, and the attacker reads along (“password: read!”). The shop joins a list that browsers have built in (“on the list ✓”). Now even the first visit uses the box (“can’t read it”).",
    {
      body: [
        p(
          "Mum’s note on the fridge says: always take the box. But it’s Ana’s first letter to this shop, so there isn’t a note yet! The postman says nothing, and reads along. That’s why there’s a big book in every house, with the names of all shops that always want the box.",
        ),
      ],
      example: [
        p("You learn the rules of the swimming pool at the entrance, not after you’ve slipped."),
      ],
    },
    {
      body: [
        list(
          ["This is SSL stripping", "HSTS only works after the first secure visit."],
          ["The preload list is built into browsers", "so it works before that (MDN)."],
          ["What it needs", "preload, includeSubDomains and at least one year."],
          ["Think first", "all subdomains must then have HTTPS, and it’s hard to undo."],
          ["It’s getting rarer", "many browsers now try HTTPS first by themselves."],
        ),
      ],
      example: [code("http", "Ready for the list", exampleCode.firstVisit)],
    },
  ),

  // ----- Scenario: the key in the window -----------------------------------------------------------
  "everyone-can-read": step(
    "Everyone can read it",
    "The shop’s page needs a secret key to call the Orders service, so somebody puts it into the page’s code (“key in the code”). The attacker opens the page like any visitor, and finds it (“found the key!”). They use it to fetch every order (“all orders!”). The shop cancels the key, and keeps the new one on the server (“key stays here”). The old one doesn’t work any more (“old key: 401”).",
    {
      body: [
        p(
          "The shopkeeper hangs the key to the storeroom in the shop window, so that his helper finds it quickly. What a good idea! Except that everybody who walks by finds it as well.",
        ),
      ],
      example: [p("Hiding the house key under the doormat.")],
    },
    {
      body: [
        list(
          [
            "Everything that’s sent to a browser is public",
            "minifying isn’t hiding. HTTPS doesn’t help either, because the visitor is at the end of the line.",
          ],
          [
            "NEXT_PUBLIC_",
            "in Next.js, every variable that starts like this is written into the page’s code.",
          ],
          [
            "The fix",
            'let the browser call your own server, and have that add the key. With import "server-only", the build fails if such code ends up in the browser.',
          ],
          ["If a key got out", "cancel it first, then tidy up."],
          ["Some keys are meant to be public", "limit what those may do."],
        ),
      ],
      example: [code("text", "Two lines in .env", exampleCode.keyInWindow)],
    },
  ),
};
