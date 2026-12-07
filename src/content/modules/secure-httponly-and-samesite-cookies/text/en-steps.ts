import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode, whenSent } from "./shared";

const SENT = { sent: "sent", notSent: "not sent" };

/**
 * Secure, HttpOnly and SameSite Cookies module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/secure-httponly-and-samesite-cookies.md (approved 2026-12-07).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Keeping it secret --------------------------------------------------------------
  "no-rules": step(
    "A cookie with no rules",
    "Three things go wrong, one after the other. On café Wi-Fi without HTTPS, the cookie is overheard (“overheard: 8f3a”). A bad script in the page reads it and sends it away (“read: 8f3a”). And another site makes the browser send a request, which brings the cookie along (“sent for someone else”).",
    {
      body: [
        p(
          "Remember the sticker with your number, from the play centre? It has no rules yet. People can peek at it on the way. A naughty child can read it. And someone can push you to the desk, so that the lady does what they want, because she sees your sticker.",
        ),
      ],
      example: [p("A house key with your address written on it.")],
    },
    {
      body: [
        list(
          [
            "A cookie is as good as a password",
            "while the session lasts, whoever sends it is Ana.",
          ],
          [
            "Without rules it travels widely",
            "over plain HTTP too, readable by any script on the page, and, in browsers that don’t apply Lax by default, with requests that other sites cause.",
          ],
          [
            "Three attributes answer three dangers",
            "Secure (overheard), HttpOnly (read by a script) and SameSite (sent because of another site). They’re independent, so you need all three.",
          ],
        ),
      ],
      example: [code("http", "A cookie with nothing but a value", exampleCode.noRules)],
    },
  ),

  secure: step(
    "Secure",
    "Ana follows an old http:// link on the café Wi-Fi. This time the browser keeps the cookie back (“http: cookie stays here”), so there’s nothing to overhear (“nothing to overhear”). The shop moves her to HTTPS. Now the cookie goes along, but the Wi-Fi can’t read it (“sees only scramble”).",
    {
      body: [
        p(
          "Rule one: only show your sticker in the covered tunnel, where nobody can peek. If there’s no tunnel, keep your hand in your pocket.",
        ),
      ],
      example: [p("A letter in a sealed envelope, not on a postcard.")],
    },
    {
      body: [
        list(
          [
            "What it does",
            "the browser sends the cookie only over HTTPS (localhost usually counts as secure). That’s from 6265bis §4.1.2.5, the draft of the new cookie standard. An http: page can’t set such a cookie either.",
          ],
          [
            "An HTTPS-only site needs it too",
            "an attacker on the network can redirect any plain HTTP request to http://shop.example. Without Secure, the browser would add the cookie, even if your server doesn’t listen there (§8.3).",
          ],
          ["Add HSTS", "it tells the browser to use HTTPS for your site from the start."],
          [
            "What it doesn’t do",
            "it protects the cookie on its way, not in the browser. Scripts can still read it (step 3).",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Only over HTTPS",
          whenSent("Set-Cookie: id=8f3a…; Secure", SENT, [
            ["https://shop.example", true],
            ["http://shop.example", false],
          ]),
        ),
      ],
    },
  ),

  "http-only": step(
    "HttpOnly",
    "A bad script in the page tries to read the cookie, and finds nothing (“script reads: nothing”), so another site gets nothing (“got no cookie”). When Ana opens her orders, the cookie still goes along as usual (“8f3a = Ana ✓”).",
    {
      body: [
        p(
          "Rule two: your sticker goes in a sealed pocket that only the lady at the desk can open. You carry it everywhere, but you can’t look at it, and neither can a naughty child who plays with you.",
        ),
      ],
      example: [
        p("The chip in a bank card: the machine can use it, but you can’t read what’s inside."),
      ],
    },
    {
      body: [
        list(
          [
            "What it does",
            "the cookie is left out of document.cookie and other script APIs (6265bis §4.1.2.6). Scripts can’t read it, or overwrite it.",
          ],
          [
            "Your own code loses nothing",
            "the cookie still goes along with fetch() (MDN). To know who’s signed in, ask the server, for example GET /me.",
          ],
          [
            "Don’t keep the session id in localStorage",
            "any script on the page can read that, and there’s no HttpOnly for it (OWASP).",
          ],
          [
            "What it doesn’t do",
            "stop the script itself. It can still act as Ana while the page is open (scenario “The script that stayed”).",
          ],
        ),
      ],
      example: [code("text", "What a script can see", exampleCode.httpOnly)],
    },
  ),

  // ----- Chapter 2: When another site asks ---------------------------------------------------------
  "same-site": step(
    "Same site or not?",
    "The shop’s blog (“same site”) shows Ana a page with a picture from the shop. The browser fetches it, and the cookie goes along (“with the cookie”). Then another site shows the same picture (“not the same site”). This time there’s no cookie (“without the cookie”).",
    {
      body: [
        p(
          "Rule three depends on who sent you. The shop and its blog are two rooms in the same play centre, so they count as family. The place across the road isn’t family, even if it looks nice.",
        ),
      ],
      example: [
        p("Two flats in one building share a front door. The house across the road doesn’t."),
      ],
    },
    {
      body: [
        list(
          [
            "A site is the scheme plus the registrable domain",
            "https and shop.example. Subdomains and ports don’t matter; http and https are different sites here (MDN).",
          ],
          [
            "The registrable domain",
            "the Public Suffix List decides: it’s a suffix on that list plus one label. github.io is on it, so ana.github.io and ben.github.io are different sites.",
          ],
          [
            "Not the same as an origin",
            "that also includes the full host and the port. The blog is the same site as the shop, but another origin.",
          ],
          [
            "What counts is who caused the request",
            "the browser compares its target with the page in the address bar, and with every frame in between (6265bis §5.2).",
          ],
          [
            "SameSite doesn’t protect you from your own subdomains",
            "if the blog is hacked, its requests are same-site.",
          ],
        ),
      ],
      example: [code("text", "The same site as https://shop.example?", exampleCode.sites)],
    },
  ),

  strict: step(
    "Strict",
    "A friendly site has a link to Ana’s order, and she clicks it. The browser keeps the cookie back (“Strict: cookie stays here”), so the shop doesn’t know her (“who are you?”). Then she clicks something inside the shop. The cookie goes along, and she’s signed in after all (“8f3a = Ana ✓”).",
    {
      body: [
        p(
          "The strictest rule: if anyone from outside sends you, keep your hand in your pocket. Even if it’s a nice friend who only said: “Look, over there!” So the lady asks who you are. Walk in by yourself, and it works.",
        ),
      ],
      example: [
        p(
          "A doorman who turns away everyone who was sent by someone else, even by your best friend.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "SameSite=Strict",
            "the cookie is sent only with same-site requests. Links from search results, webmail and chat apps on the web arrive without it.",
          ],
          [
            "It only looks like a sign-out",
            "typing the address, a bookmark or the next click inside the shop brings the cookie.",
          ],
          [
            "Who recommends it?",
            "OWASP prefers Strict for session cookies; MDN calls Lax a reasonable default. Strict suits sites that people don’t reach through links, such as banks and admin tools.",
          ],
          [
            "Or use two cookies (6265bis §8.8.2)",
            "a Lax one to look around, and a Strict one that’s needed to change something.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "When Strict sends the cookie",
          whenSent("SameSite=Strict", SENT, [
            ["inside the shop", true],
            ["typed or bookmarked", true],
            ["link on another site", false],
            ["form on another site", false],
          ]),
        ),
      ],
    },
  ),

  lax: step(
    "Lax",
    "The same friendly link again. This time the cookie goes along, and Ana sees her order (“link: with the cookie”). Then a bad site has a hidden form that tries to change her email address. The browser keeps the cookie back (“form: without the cookie”), and the shop refuses.",
    {
      body: [
        p(
          "A friendlier rule: if someone outside just points the way, you may show your sticker and look around. But if they give you a note to hand in, keep your hand in your pocket.",
        ),
      ],
      example: [
        p("You open the door to see who’s there, but you don’t sign anything a stranger brings."),
      ],
    },
    {
      body: [
        list(
          [
            "SameSite=Lax",
            "like Strict, with one exception. The cookie is also sent when Ana goes to the shop from another site (a top-level navigation) with a safe method such as GET (6265bis §5.6.7.1). Not with a POST, fetch(), an image or a frame.",
          ],
          ["A good everyday choice", "links work, and hidden forms don’t."],
          [
            "Write it down",
            "without SameSite, Chromium browsers use Lax, and others vary (MDN). And that default is weaker: for two minutes, a new cookie is also sent with a POST.",
          ],
          [
            "It isn’t all of CSRF protection",
            "a GET that changes something is still open, and so are your own subdomains. Keep a CSRF token (OWASP; the CSRF module).",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "When Lax sends it, from another site",
          whenSent("SameSite=Lax", SENT, [
            ["<a href>", true],
            ["<form method=get>", true],
            ["<form method=post>", false],
            ["fetch(), <img>", false],
            ["<iframe>", false],
          ]),
        ),
      ],
    },
  ),

  // ----- Chapter 3: Where it belongs ---------------------------------------------------------------
  none: step(
    "None",
    "The shop’s page has a chat box from another site, which has a cookie of its own. With Lax, the chat doesn’t recognise Ana (“chat: who are you?”). With None, it does (“None: hello again”). But another browser blocks such cookies (“blocked here”). Partitioned asks for a separate jar, for this shop only (“Partitioned: own jar”).",
    {
      body: [
        p(
          "There’s an ice-cream van in the play centre. It belongs to someone else, and has stickers of its own. They only work inside the play centre if their rule says “show me everywhere”. Some play centres don’t allow that, because the van could follow you from place to place.",
        ),
      ],
      example: [p("A coffee stand inside a bookshop. Its loyalty card isn’t the bookshop’s.")],
    },
    {
      body: [
        list(
          [
            "SameSite=None; Secure",
            "sent with every request, whoever caused it. Without Secure, the browser ignores the cookie (6265bis §5.7).",
          ],
          [
            "It’s for embedded things",
            "such as chat, payment or video frames. Never for your own session.",
          ],
          [
            "You can’t count on it",
            "these are third-party cookies. Firefox keeps a separate jar for each site and Safari has similar protections, both by default; Chrome blocks them only in Incognito or if the user asks (MDN, June 2026).",
          ],
          [
            "Partitioned (CHIPS)",
            "this asks for a separate jar for each site the frame is on. The chat remembers Ana at this shop, but can’t follow her to the next.",
          ],
          [
            "If the embedded part is yours",
            "put it on a subdomain: then it’s the same site, and Lax is enough.",
          ],
        ),
      ],
      example: [code("http", "The chat’s cookie, not the shop’s", exampleCode.chat)],
    },
  ),

  "one-home": step(
    "One home only",
    "First, the cookie has Domain=shop.example. When Ana reads the blog, the blog gets it too (“gets 8f3a too”). Then the shop gives it a __Host- name. Now the blog gets nothing (“no cookie”) and the shop does (“only here ✓”). The cookie finally has all its rules (“all rules on ✓”).",
    {
      body: [
        p(
          "The last rule: your sticker works at one desk only, not in every room of the building. Now it has all its rules: only in the tunnel, only in the sealed pocket, not when strangers send you, and only at this desk.",
        ),
      ],
      example: [p("A key that opens your flat, and not the whole building.")],
    },
    {
      body: [
        list(
          [
            "Domain makes it wider",
            "leave it out, and only the exact host gets the cookie. With Domain=shop.example, every subdomain gets it (6265bis §4.1.2.3).",
          ],
          [
            "Subdomains can also write",
            "the blog may set a cookie for shop.example, and the shop can’t tell whose it is (§8.6). That’s one way to plant a session id (the Session and Cookie Authentication module).",
          ],
          [
            "__Host- in the name stops both",
            "the browser accepts such a cookie only with Secure, with Path=/, and without Domain (§4.1.3.2).",
          ],
          ["Path isn’t protection", "pages on other paths can get around it (§8.5)."],
          [
            "The whole line is below",
            "it doesn’t replace preventing XSS, a CSRF token, or ending sessions on the server.",
          ],
        ),
      ],
      example: [code("http", "The whole recipe", exampleCode.recipe)],
    },
  ),

  // ----- Scenario: the script that stayed ----------------------------------------------------------
  "no-need-to-read": step(
    "It doesn’t need to read it",
    "A bad script runs in the shop’s page. It can’t read the cookie (“script reads: nothing”). So it simply sends a request, and the browser adds the cookie (“email changed · 200 OK”). When Ana closes the page, the script is gone (“page closed”), and another site never got the cookie (“got no cookie”).",
    {
      body: [
        p(
          "The naughty child can’t see your sticker. But while they hold your hand, they can pull you to the desk and order things. When you go home, it’s over.",
        ),
      ],
      example: [p("Someone who can’t copy your house key, but is standing in your kitchen.")],
    },
    {
      body: [
        list(
          [
            "HttpOnly only keeps the cookie secret",
            "the attacker can’t take it away and use it elsewhere (OWASP).",
          ],
          [
            "Other rules don’t help here",
            "the script runs in the shop’s own page, so its requests are same-site, and it can read a CSRF token too.",
          ],
          [
            "The real answers",
            "keep such scripts out (the XSS and CSP modules), and ask for the password again before important changes.",
          ],
          [
            "It’s still worth it",
            "HttpOnly turns a stolen session into one that usually ends with the page.",
          ],
        ),
      ],
      example: [
        code("text", "What HttpOnly changes", [
          "read the cookie: no",
          "use it later, elsewhere: no",
          "use it now, in this page: yes",
        ]),
      ],
    },
  ),

  // ----- Scenario: signed out after paying ---------------------------------------------------------
  "way-back": step(
    "The way back without a cookie",
    "Ana pays on another site, and it sends her back to the shop with a form (a POST). Her Lax cookie stays behind (“POST: cookie stays here”). The shop doesn’t know her (“who are you?”) and starts a new guest session, and the new cookie replaces hers (“cookie: guest”). Now she really is signed out.",
    {
      body: [
        p(
          "You went across the road to pay, and they gave you a note to hand in. So you kept your hand in your pocket. The lady didn’t recognise you, and put a new guest sticker over your old one.",
        ),
      ],
      example: [p("The hotel gives away your room, because you came back through the side door.")],
    },
    {
      body: [
        list(
          [
            "Why it happens",
            "some payment and sign-in services return with a cross-site POST, and Lax holds the cookie back.",
          ],
          [
            "Why it sticks",
            "a top-level response may set any cookie (6265bis §5.7), so a new guest session can overwrite the real one.",
          ],
          [
            "Why tests miss it",
            "with no SameSite at all, some browsers still send a cookie that’s less than two minutes old.",
          ],
          [
            "The fix",
            "let /paid work without the session: check the payment’s own signature, set no cookie, and answer 303. The browser then makes a GET, and Lax sends the cookie.",
          ],
          [
            "Not the fix",
            "setting your session to None. If the service offers a GET return, ask for that instead.",
          ],
        ),
      ],
      example: [code("text", "A way back that works", exampleCode.afterPaying)],
    },
  ),
};
