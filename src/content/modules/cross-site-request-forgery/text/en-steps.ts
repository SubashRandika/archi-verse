import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { arrows, exampleCode, rights } from "./shared";

/**
 * Cross-Site Request Forgery module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/cross-site-request-forgery.md (approved 2026-12-08).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: How it happens -----------------------------------------------------------------
  "not-ana": step(
    "A request Ana didn’t make",
    "Ana changes her address on the shop’s page, and the shop saves it (“address: Ana’s”). Then another site’s page sends the same request, without asking her. The shop obeys again (“address: changed!”).",
    {
      body: [
        p(
          "Ana’s dog carries her notes to the shopkeeper. He sees Ana’s name on its collar, so he does what the note says. One day a stranger slips a note into the dog’s bag: “Send Ana’s parcels to me.” The shopkeeper sees the collar, and does it.",
        ),
      ],
      example: [p("A letter on your own paper, posted by someone else.")],
    },
    {
      body: [
        list(
          [
            "Three things make it possible (MDN)",
            "a request changes something, only a cookie says who’s asking, and everything else in the request can be guessed.",
          ],
          ["Ana only has to open the page", "it can hold a hidden form that sends itself."],
          [
            "It does what Ana may do",
            "change an address, buy something. For an administrator, it can be far more (OWASP).",
          ],
          [
            "Here the cookie has no SameSite rule",
            "Chrome and Edge then treat it as Lax, but for two minutes after it’s set they still send it with a POST. Firefox and Safari don’t treat it as Lax (OWASP).",
          ],
        ),
      ],
      example: [code("http", "All that this shop looks at", exampleCode.notAna)],
    },
  ),

  believes: step(
    "Why the shop believes it",
    "The shop’s page sends a request, and the browser adds the cookie (“adds the cookie”). Then another site’s page sends one, and the browser adds it again (“adds it again”). To the shop, both are from Ana (“8f3a = Ana ✓”). Only the answer is kept from the other page (“can’t read the answer”).",
    {
      body: [
        p(
          "The shopkeeper looks at the collar, not at the handwriting. And the collar is always on the dog, whoever wrote the note. But the dog runs back to Ana with the answer. So the stranger can send a note, and never hears what happened.",
        ),
      ],
      example: [p("A company card that works for anyone who’s holding it.")],
    },
    {
      body: [
        list(
          [
            "The cookie proves which browser it is",
            "not which page asked, or that Ana wanted it. The browser adds it by itself (ambient authority).",
          ],
          [
            "The shop is a confused deputy",
            "it has the power to act, and uses it for the wrong person.",
          ],
          [
            "Sending isn’t reading",
            "the same-origin policy keeps the answer from the other page. So CSRF changes things; it doesn’t steal data.",
          ],
          [
            "Not like XSS",
            "there, bad code runs inside your page and can read everything. Here it stays outside.",
          ],
          [
            "A token in an Authorization header isn’t affected",
            "the browser doesn’t add that by itself.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Another site’s page",
          rights(
            ["sends a request to the shop", "has Ana’s cookie added to it"],
            ["reads the cookie", "reads the answer"],
          ),
        ),
      ],
    },
  ),

  forgeable: step(
    "What can be forged",
    "Another site’s page sends a plain form, and it arrives (“form: arrived”). Then it tries JSON. The browser asks the shop first (“asks first”). The shop doesn’t allow it, so the request is never sent (“JSON: never sent”).",
    {
      body: [
        p(
          "A little note fits in the dog’s bag, so the dog just takes it. But a big box? The dog has never carried one. It runs to the shopkeeper first: “May the stranger send a box?” He shakes his head. So the box stays where it is.",
        ),
      ],
      example: [
        p("Anyone can push a letter through your door. For a wardrobe, they have to ring first."),
      ],
    },
    {
      body: [
        list(
          [
            "Any site may send what a form can send",
            "this is a simple request: GET, or POST with one of three content types. Forms could always do that, so it has to keep working (MDN).",
          ],
          [
            "Everything else asks first",
            "JSON, a header of your own, PUT, DELETE: the browser sends a CORS preflight. If the server doesn’t agree, the real request is never sent.",
          ],
          [
            "So a JSON API is safer, if it’s strict",
            "refuse text/plain, and never allow every origin together with cookies.",
          ],
          [
            "A header of your own does the same",
            "even for requests without a body (RFC 10017 §6.1.3.3.2).",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "From another site’s page",
          arrows([
            ["<form method=post>", "sent"],
            ["POST, text/plain", "sent"],
            ["POST, JSON", "asks first"],
            ["your own header", "asks first"],
            ["PUT, DELETE", "asks first"],
          ]),
        ),
      ],
    },
  ),

  // ----- Chapter 2: Keeping it out -----------------------------------------------------------------
  looking: step(
    "Looking changes nothing",
    "At this shop, a mere link can change the address. Another site’s page uses it (“a link changed it!”). Then the shop fixes it: now a link only shows something (“only looked ✓”).",
    {
      body: [
        p(
          "Imagine that looking at a cake in the window means you’ve bought it! Anyone could point and shout: “Look, over there!” So here’s the rule: looking never changes anything.",
        ),
      ],
      example: [p("A door bell. Ringing it shouldn’t unlock the door.")],
    },
    {
      body: [
        list(
          ["GET must never change anything", "any page can cause one, with a link or a picture."],
          [
            "Lax doesn’t stop it",
            "the cookie goes along when Ana follows a link (the cookie module). OWASP calls this the most common way that SameSite fails.",
          ],
          [
            "Watch out for “method override”",
            "some frameworks let a GET count as a POST (MDN). Switch it off.",
          ],
          [
            "Other things follow links too",
            "browsers load pages in advance, and mail scanners open them.",
          ],
        ),
      ],
      example: [code("text", "Showing and changing, kept apart", exampleCode.looking)],
    },
  ),

  "secret-word": step(
    "A secret word",
    "The shop sends its page with a secret word in the form (“knows: k7Q2”). When Ana sends the form, the word comes back, and the shop accepts it (“k7Q2 ✓”). Another site’s page doesn’t know the word (“no word: refused”).",
    {
      body: [
        p(
          "Every morning, the shopkeeper whispers a secret word to Ana. She writes it on each note. The stranger doesn’t know it. So when his note comes, the shopkeeper says: “No word? No, thank you.”",
        ),
      ],
      example: [p("The code word that your parents agree with the person who picks you up.")],
    },
    {
      body: [
        list(
          [
            "A CSRF token is a random value",
            "the server puts it into its own pages, and expects it back. The other site can’t guess it, and can’t read it: the same-origin policy keeps the page from it.",
          ],
          [
            "Two ways to check it (OWASP)",
            "keep it in the session (synchronizer token), or, without server state, sign it together with the session (signed double-submit cookie).",
          ],
          [
            "Not in a cookie alone",
            "the browser would send that by itself. It has to come back in a field or a header. And never in the address, where it leaks.",
          ],
          ["Don’t build it yourself", "Django, Rails, Laravel and .NET have it."],
        ),
      ],
      example: [code("text", "The shop’s own form", exampleCode.secretWord)],
    },
  ),

  "where-from": step(
    "Where did it come from?",
    "The shop’s page sends a request, and the browser says where it came from (“from: same-origin”). The shop accepts it (“same-origin ✓”). Then another site’s page sends one (“from: cross-site”), and the shop refuses (“cross-site: refused”).",
    {
      body: [
        p(
          "This dog can’t lie. It tells the shopkeeper where it got the note: “From Ana’s house”, or “From a stranger in the street”. He only takes the notes from Ana’s house.",
        ),
      ],
      example: [p("A postmark. It shows where a letter was posted, whatever the letter says.")],
    },
    {
      body: [
        list(
          [
            "Sec-Fetch-Site says who caused the request",
            "same-origin, same-site, cross-site, or none (Ana herself, for example with a bookmark). Pages can’t set it. All the main browsers have sent it since March 2023.",
          ],
          [
            "If it’s missing, check Origin",
            "that’s an older header. OWASP says this fallback is a must. If that’s missing too, refuse.",
          ],
          [
            "Only for requests that change something",
            "or nobody could link to you. It needs HTTPS.",
          ],
          [
            "Token or sender check?",
            "OWASP’s order: what your framework has, then tokens, or, if you only support modern browsers, this check. It’s the least work, because the page doesn’t change.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Sec-Fetch-Site, for a POST",
          arrows([
            ["same-origin", "accept"],
            ["none", "accept"],
            ["same-site", "refuse"],
            ["cross-site", "refuse"],
            ["(missing)", "check Origin"],
          ]),
        ),
      ],
    },
  ),

  // ----- Chapter 3: In a real app ------------------------------------------------------------------
  "react-app": step(
    "In a React app",
    "The shop now runs on Next.js. Its own page calls a Server Action, and Next.js accepts it (“Origin = Host ✓”). Another site’s page tries the same, and is refused (“Origin ≠ Host: refused”). Then it tries an API route, where nobody checks (“API route: not checked”).",
    {
      body: [
        p(
          "Some dogs come from dog school, and already know: no notes from strangers! That’s lovely. But ask what it learned. Maybe it only watches the front door, and the back door is open.",
        ),
      ],
      example: [p("A new house with an alarm. Check which windows it covers.")],
    },
    {
      body: [
        list(
          [
            "Server Actions are protected",
            "they only accept POST, and Next.js compares Origin with Host.",
          ],
          [
            "Behind a proxy, the two may differ",
            "list your own hosts in serverActions.allowedOrigins. Don’t allow more than that.",
          ],
          [
            "API routes (route.ts) have no such check",
            "if they use cookies and change something, add one (step 6), or accept JSON and nothing else (step 3).",
          ],
          [
            "It’s not a permission check",
            "anyone can call a Server Action directly, so each one has to check who’s asking and what they may do.",
          ],
        ),
      ],
      example: [code("text", "A check for an API route", exampleCode.reactApp)],
    },
  ),

  layers: step(
    "All the layers",
    "Another site’s page tries once more. The browser keeps the cookie back (“SameSite: no cookie”), and the shop refuses as well (“cross-site: refused”). Then Ana really changes her address. Because it matters, the shop asks for her password (“password, please”) and saves it (“address: Ana’s”).",
    {
      body: [
        p(
          "Now we do it all. The dog doesn’t go near strangers. Notes need the secret word. The shopkeeper asks where they come from. And before something big, he rings Ana: “Is that really what you want?”",
        ),
      ],
      example: [p("A bank. It has a lock, a camera, and for a lot of money they call you.")],
    },
    {
      body: [
        list(
          ["First, one main defence", "your framework’s, a token, or the sender check."],
          [
            "Then SameSite",
            "it keeps the cookie at home. It’s a second layer: it trusts your subdomains, and not every browser treats it the same (OWASP).",
          ],
          [
            "For what matters most, the password again",
            "not a CAPTCHA: that only shows that somebody is human.",
          ],
          [
            "XSS breaks all of them (OWASP)",
            "a script in your own page can read the token, and its requests are same-origin.",
          ],
          [
            "Check every place that changes something",
            "also the old ones, and the sign-in (scenario “Signed in as someone else”).",
          ],
        ),
      ],
      example: [
        code("text", "The layers, in order", [
          "1. GET changes nothing",
          "2. token or sender check",
          "3. SameSite=Lax or Strict",
          "4. password for what matters",
        ]),
      ],
    },
  ),

  // ----- Scenario: signed in as someone else -------------------------------------------------------
  "wrong-name": step(
    "The wrong name on the collar",
    "Ana isn’t signed in. Another site’s page sends the shop’s sign-in form, with the attacker’s name and password. The shop answers with a cookie (“cookie: the attacker’s”). Ana doesn’t notice. She saves her card on the shop’s page, and it lands in the wrong account (“card: attacker’s account”).",
    {
      body: [
        p(
          "The stranger swaps the dog’s collar. Now it has his name on it! Ana sends her pocket money to the shopkeeper, and he puts it in the stranger’s box.",
        ),
      ],
      example: [p("Putting your coat in a locker, when somebody else has the key.")],
    },
    {
      body: [
        list(
          [
            "This is login CSRF",
            "the sign-in form is often left out, because “there’s no session yet”.",
          ],
          [
            "SameSite doesn’t help",
            "no cookie has to be sent, and the answer may set one (6265bis §5.7).",
          ],
          [
            "The fix",
            "protect the sign-in form as well, with the sender check, or with a token in a session for guests. After the sign-in, start a new session (the session module).",
          ],
          ["And show it clearly", "people should see which account they’re in."],
        ),
      ],
      example: [code("text", "The sign-in form, protected too", exampleCode.loginForm)],
    },
  ),

  // ----- Scenario: the blog next door --------------------------------------------------------------
  "wrong-page": step(
    "Same site, wrong page",
    "The shop’s blog has been hacked, and its page sends a request. For the browser it’s the same site, so the cookie goes along (“from: same-site”). The shop accepts anything from its own site (“same-site: accepted!”). Then the shop gets stricter, and only its own origin counts (“same-site: refused”).",
    {
      body: [
        p(
          "The dog says: “From Ana’s house.” But Ana lives in a big house with many doors. The note came from a neighbour! So the shopkeeper asks: “From which door?”",
        ),
      ],
      example: [p("A key that opens every flat in the building.")],
    },
    {
      body: [
        list(
          [
            "Same-site means every subdomain",
            "the blog, an old test server, a page that a customer hosts with you. If one is taken over, its requests pass.",
          ],
          ["So accept only same-origin for changes", "unless you control every subdomain (OWASP)."],
          ["A token works too", "the blog can’t read the shop’s pages."],
          [
            "Check the cookie’s Domain",
            "if it has one, the hacked blog even receives the cookie. Take it out (the cookie module).",
          ],
        ),
      ],
      example: [code("text", "Two checks, one hacked blog", exampleCode.sameSite)],
    },
  ),
};
