import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { checks, exampleCode, origins, reviews } from "./shared";

/**
 * Cross-Origin Resource Sharing module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/cross-origin-resource-sharing.md (approved 2026-12-08).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Why the browser says no --------------------------------------------------------
  "same-house": step(
    "Same house or not?",
    "Each place shows its address: the shop’s page (“shop.example”), its API (“api.shop.example”) and another site’s page (“other.example”). The shop’s page wants something from the API. The browser compares the two addresses (“two different origins”).",
    {
      body: [
        p(
          "Ana lives at number 5. Grandma lives in number 5a, just behind. They’re the same family! But for the postman, they’re two houses, because the doors are different. Our browser is as strict as the postman.",
        ),
      ],
      example: [p("Your phone number and your mum’s. Same family, two numbers.")],
    },
    {
      body: [
        list(
          [
            "An origin is three things",
            "the scheme (https), the host (shop.example) and the port. If one differs, it’s another origin.",
          ],
          [
            "Not the same as a site",
            "api.shop.example is the same site as shop.example (the cookie module), but another origin.",
          ],
          [
            "The same-origin policy",
            "a page may send to other origins, and show things from them, such as pictures. But its scripts may not read their answers.",
          ],
          [
            "Why?",
            "Otherwise any page you open could read your mail in another tab, with your cookies.",
          ],
          ["CORS", "this is the way to make exceptions."],
        ),
      ],
      example: [code("text", "Same origin or not?", origins("compared with https://shop.example"))],
    },
  ),

  "kept-back": step(
    "The answer that isn’t handed over",
    "The shop’s page asks for the lamp’s price. The request reaches the API, and the API answers (“answered: 200”). The answer comes back, but the browser doesn’t hand it over (“keeps it back”). The page gets only an error (“CORS error”).",
    {
      body: [
        p(
          "Ana writes to the neighbours: “What does your lamp cost?” They write back. But Mum opens all the letters. She sees that this one isn’t from our house, and puts it away. Ana only hears: “Sorry, no.”",
        ),
      ],
      example: [p("A parcel that’s waiting at customs. It arrived, but you can’t have it.")],
    },
    {
      body: [
        list(
          [
            "The request did arrive",
            "the API did its work and answered 200. Only reading the answer is blocked. If it had been an order, it would now be placed.",
          ],
          [
            "It’s the browser’s rule, to protect Ana",
            "curl, Postman and other servers don’t have it. That’s why “it works in Postman”.",
          ],
          [
            "The page isn’t told why",
            "the script only gets “TypeError: Failed to fetch”. The reason is in the console (MDN).",
          ],
          ["So the fix isn’t in the page", "permission has to come from the API."],
        ),
      ],
      example: [code("text", "What the console says", exampleCode.keptBack)],
    },
  ),

  "permission-slip": step(
    "The permission slip",
    "The same question again. This time the API’s answer has a line for the browser (“shop.example may read”), so the browser hands it over (“price: 25 ✓”). Then another site’s page asks. It gets the same line, but its own name isn’t there (“CORS error”).",
    {
      body: [
        p(
          "The neighbours learn. Now they write on the envelope: “Ana may read this.” Mum sees it and says: “Oh, that’s for you!” When the boy from across the road asks, the envelope doesn’t say his name. So his mum keeps it.",
        ),
      ],
      example: [p("A slip from your parents, so you may go on the school trip.")],
    },
    {
      body: [
        list(
          [
            "One response header",
            "Access-Control-Allow-Origin. It holds one origin, exactly, or * for everyone.",
          ],
          ["* is fine for public data", "such as prices or fonts. Not with cookies (step 6)."],
          [
            "It can’t be a list",
            "with several pages, the API looks up the request’s Origin in its own list, and answers with that one. Then it must also send Vary: Origin (scenario “The mixed-up copy”).",
          ],
          [
            "Headers need permission too",
            "scripts can read only a few of the answer’s headers, unless Access-Control-Expose-Headers names more.",
          ],
        ),
      ],
      example: [code("http", "An answer with permission", exampleCode.permissionSlip)],
    },
  ),

  // ----- Chapter 2: Asking first -------------------------------------------------------------------
  "phones-first": step(
    "Mum phones first",
    "Ana writes a review, and the page sends it as JSON. The browser doesn’t send it yet: it asks the API first (“asks first”). The API agrees (“JSON: yes”). Only now does the review itself go out (“review saved ✓”).",
    {
      body: [
        p(
          "For a little postcard, Mum doesn’t ask. But today Ana wants to send a big parcel! So Mum phones the neighbours first: “May Ana send you a parcel?” “Yes, she may.” Only then does it go to the post.",
        ),
      ],
      example: [p("Ringing before you visit. You don’t just stand there with five suitcases.")],
    },
    {
      body: [
        list(
          [
            "The preflight",
            "an OPTIONS request that the browser sends by itself. It says what it’s about to do, and the server says what’s allowed.",
          ],
          [
            "When?",
            "For everything that an HTML form couldn’t send: PUT, PATCH, DELETE, JSON, or a header of your own, such as Authorization.",
          ],
          [
            "If the answer is no",
            "the real request is never sent. That’s the difference from step 2.",
          ],
          [
            "It carries no cookies, ever",
            "so don’t ask for a sign-in on OPTIONS: that’s a common cause of errors.",
          ],
          ["The real answer needs the header too", "Access-Control-Allow-Origin, as in step 3."],
        ),
      ],
      example: [code("http", "The question and the answer", exampleCode.phonesFirst)],
    },
  ),

  remembers: step(
    "Remembering the answer",
    "Ana sends a second review. The browser still knows the answer (“remembers: yes”), so the review goes out at once (“review saved ✓”). Ten minutes later it has forgotten (“asks again”), and phones once more (“JSON: yes”).",
    {
      body: [
        p(
          "Mum doesn’t phone for each parcel. The neighbours said: “Ana may send parcels all morning.” So she remembers that. In the afternoon, she phones again.",
        ),
      ],
      example: [p("A day ticket. You show it once, and then just walk in.")],
    },
    {
      body: [
        list(
          [
            "A preflight costs a whole extra round trip",
            "before the real one. On a slow phone connection, you can feel it.",
          ],
          [
            "Access-Control-Max-Age",
            "for how many seconds the browser may remember the answer. Without it: 5 seconds (MDN).",
          ],
          ["Browsers have a maximum of their own", "whatever you write (MDN)."],
          [
            "Or don’t need one",
            "a plain GET without special headers isn’t preflighted. Better still, share one origin (step 8).",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Ask once, send three times",
          reviews("1st review", "2nd review", "3rd review", "10 min later"),
        ),
      ],
    },
  ),

  "bringing-key": step(
    "Bringing the key",
    "The page asks for Ana’s orders, but her cookie isn’t sent (“who is this?”). It asks again, with the cookie. The API answers that everyone may read, and the browser refuses (“‘everyone’ won’t do”). At last the API names the page and allows cookies (“shop.example + cookie”), and it works (“Ana’s orders ✓”).",
    {
      body: [
        p(
          "Now Ana wants something from her own box at the neighbours’, so the letter needs her key. Mum becomes extra careful. “‘Everyone may read it’ isn’t good enough for a letter with a key! I want to see Ana’s name on it.”",
        ),
      ],
      example: [p("Anyone may read a poster. A letter from the bank is handed over only to you.")],
    },
    {
      body: [
        list(
          [
            "Cookies stay at home by default",
            'the page has to ask: fetch(url, { credentials: "include" }).',
          ],
          [
            "Then the API has to say two things",
            "the exact origin, not *, and Access-Control-Allow-Credentials: true. Otherwise the page can’t read the answer.",
          ],
          [
            "The request is sent either way",
            "with the cookie, even if a header is missing. It’s again only the reading that’s blocked.",
          ],
          [
            "The cookie’s own rules still count",
            "api.shop.example is the same site, so SameSite=Lax is fine. On a really different site it would need SameSite=None, and some browsers block that.",
          ],
        ),
      ],
      example: [code("http", "Permission for one page, with cookies", exampleCode.bringingKey)],
    },
  ),

  // ----- Chapter 3: In a real app ------------------------------------------------------------------
  "reading-error": step(
    "Reading the error",
    "The page shows a CORS error again (“CORS error”). But this time the API has crashed (“500: crashed”), and its error page has no permission slip. The browser’s Network tab shows the truth (“Network: 500”). The API is repaired, and from now on sends the slip with errors too (“slip on errors too”). The page gets its price (“price: 25 ✓”).",
    {
      body: [
        p(
          "Ana gets no letter. “Mum’s being strict again!” But no: the neighbours’ printer is broken, and it forgot to print “Ana may read this”. So before you’re cross with Mum, look at what’s in the envelope.",
        ),
      ],
      example: [
        p("The light doesn’t come on. Before you change the bulb, check if there’s a power cut."),
      ],
    },
    {
      body: [
        list(
          [
            "Look in the Network tab first",
            "a crash (500) or a sign-in page (401) without the header looks just like a CORS error.",
          ],
          [
            "Then check",
            "is OPTIONS answered without a sign-in? Is the origin written exactly (https, no / at the end)? Do error answers have the header too?",
          ],
          [
            "What doesn’t help",
            'mode: "no-cors" (you get an empty answer that you can’t read), a browser extension (it only works for you), a public CORS proxy (it sees all your data).',
          ],
          [
            "CORS doesn’t protect the API",
            "anyone can call it without a browser. It still needs sign-in, permission checks, and CSRF protection.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Where to look first",
          checks({
            status: "Network tab: what status?",
            server: "fix the server",
            signIn: "sign-in on OPTIONS?",
            goOn: "go on",
            header: "Allow-Origin there? Exact?",
            cookies: "Cookies? Then no *",
          }),
        ),
      ],
    },
  ),

  "no-need": step(
    "No need to ask",
    "The page now asks for shop.example/api/lamp, which is its own address (“same origin ✓”). The request goes to the CDN at shop.example, which passes it on to the API (“/api → API”). The answer comes back the same way, and nobody has to give permission (“price: 25 ✓”).",
    {
      body: [
        p(
          "Ana’s family and the neighbours make a little door in the wall between them. Now a letter doesn’t have to go out of the house at all! So Mum doesn’t need to open it.",
        ),
      ],
      example: [p("A canteen inside the school. Nobody needs a slip to go there.")],
    },
    {
      body: [
        list(
          [
            "One origin for both",
            "whatever starts with /api is passed on to the API. To the browser, everything comes from shop.example.",
          ],
          ["What you save", "no CORS headers, no preflights, and cookies simply work."],
          [
            "How",
            "a CDN or a reverse proxy, a BFF, or in Next.js rewrites. That also helps on your own computer, where the page and the API often have different ports.",
          ],
          [
            "What it costs",
            "one more hop, and a server that passes things on. A purely static site needs a CDN for that.",
          ],
          ["When you do need CORS", "for an API that other people’s pages may use."],
        ),
      ],
      example: [code("text", "One origin in Next.js", exampleCode.noNeed)],
    },
  ),

  // ----- Scenario: the mixed-up copy ---------------------------------------------------------------
  "somebody-elses-slip": step(
    "Somebody else’s slip",
    "The API allows two pages: the shop’s, and a friendly other site’s. The shop’s page asks first, and the CDN keeps a copy of the answer (“copy: for shop.example”). Then the other page asks. It gets the copy, with the wrong name on it (“CORS error”). The API adds one line (“one copy for each”), and both pages can read (“price: 25 ✓”).",
    {
      body: [
        p(
          "The post office makes a copy of the letter, so it’s quicker next time. But the copy says: “For Ana.” Now Ben asks the same thing, and gets Ana’s copy. His mum says: “That isn’t your name.”",
        ),
      ],
      example: [p("A name badge that’s handed to the next visitor.")],
    },
    {
      body: [
        list(
          [
            "The answer differs for each origin",
            "the API repeats the name of whoever asked, if it’s on its list. A cache doesn’t know that.",
          ],
          ["The fix", "Vary: Origin tells the cache to keep one copy for each origin."],
          ["It’s hard to find", "whether it fails depends on who asked first."],
          ["For public data, * is simpler", "one copy fits everyone."],
        ),
      ],
      example: [code("text", "One line more", exampleCode.mixedUpCopy)],
    },
  ),

  // ----- Scenario: everyone may read it ------------------------------------------------------------
  "any-name": step(
    "Any name will do",
    "A partner’s page got a CORS error, so someone made the API repeat whatever origin asks, and allow cookies (“any name + cookie”). Ana opens another site’s page. It asks for her orders, and her cookie goes along. The API writes that site’s name on the slip, so the browser hands the answer over (“reads Ana’s orders!”). The API goes back to a short list (“only shop.example”).",
    {
      body: [
        p(
          "Mum wants to see a name on the envelope. So the neighbours just write down every name that asks. The stranger says: “I’m a stranger!” And they write: “The stranger may read this.” With Ana’s letter inside.",
        ),
      ],
      example: [p("A doorman who lets in everyone who can say their own name.")],
    },
    {
      body: [
        list(
          [
            "The same effect as *",
            "the browser doesn’t accept * with cookies. Repeating the Origin header gets around that, and every site may read Ana’s data.",
          ],
          [
            "It needs a cookie that’s sent across sites",
            "so SameSite=None. With Lax or Strict, only your own subdomains could do this.",
          ],
          ["The fix", "compare with a fixed list of whole origins."],
          [
            "Not “ends with shop.example”",
            "evilshop.example ends like that too. And never allow null.",
          ],
        ),
      ],
      example: [code("text", "Check the whole origin", exampleCode.anyName)],
    },
  ),
};
