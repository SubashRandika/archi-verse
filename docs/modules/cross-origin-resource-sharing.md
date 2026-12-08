# Module script: Cross-Origin Resource Sharing (CORS), the letters that Mum opens

- **Status:** Script approved and built (Phase 7, 2026-12-08).
- **Plan approved** 2026-12-08 with all six recommendations:
  - five parts: the shop's page, another site's page, Ana's browser, the shop's API and a CDN;
  - say clearly what CORS isn't: it doesn't protect the API, it loosens the browser's own rule;
  - preflight gets more depth than in the CSRF module;
  - Next.js for step 8, with the general idea beside it;
  - no working attack code;
  - content only, so the shorter browser test set.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It continues the CSRF module (the same shop and the same Ana): that one was about _sending_, this one is about _reading_.
- **Fact check (2026-12-08).** Nothing new was downloaded (Review 9). It uses:
  - **MDN**'s CORS guide (October 2026), saved for the CSRF module in `.playwright-mcp/csrf-facts/`;
  - the **Next.js** 16.4.6 documentation that's installed with the app (`rewrites`, Route Handlers);
  - **RFC 10017** §6.1.3.3 and the notes of the cookie and CSRF modules;
  - **tests** in Chromium 159 with three local origins: `.playwright-mcp/cors-verify.mjs`.

  Values that aren't from a source are _illustrative_ (Review 1).

---

## Learning objectives

After this module, the learner can:

1. Tell whether two addresses have the same origin.
2. Explain what the browser blocks (reading) and what it doesn't (sending).
3. Give a page permission with the right header, and say when `*` is fine.
4. Explain what a preflight is, what it costs, and how to keep the answer.
5. Make cookies work across origins, and say why `*` then isn't allowed.
6. Find the real cause of a CORS error, and know when to avoid CORS altogether.

## The running example

The shop's page is at `https://shop.example`. Its API is at `https://api.shop.example`. Another site is at
`https://other.example`.

| What             | Request                            | Needs                              |
| ---------------- | ---------------------------------- | ---------------------------------- |
| The lamp's price | `GET /lamp` (steps 2, 3)           | Permission to read                 |
| A review         | `POST /reviews`, JSON (steps 4, 5) | Asking first                       |
| Ana's orders     | `GET /orders` (step 6)             | Her cookie, and permission by name |

## The scene

| Part                | Shape    | Label               | Role                                             |
| ------------------- | -------- | ------------------- | ------------------------------------------------ |
| Shop's page         | document | Shop's page         | `shop.example`: wants to read an answer          |
| Another site's page | document | Another site's page | `other.example`: would like to read it too       |
| Ana's browser       | client   | Ana's browser       | Fetches for the pages, and decides who may read  |
| Shop API            | service  | Shop API            | `api.shop.example`: gives permission, or doesn't |
| CDN                 | cache    | CDN                 | In front of the API in step 8 and one scenario   |

**Wires:** each page → the browser, and the browser → the API, are always drawn. The way through the CDN is drawn only in step 8
and in the scenario "The mixed-up copy".

**What you can see:** the answer always reaches the browser. The question is whether it goes on to the page.

**Layout** (look-dev screenshots: `.playwright-mcp/cors/look-dark-end.png`, `look-light-end.png`, every wire drawn and a long badge
on every part): the two pages on the left, the browser in the middle, the API on the right, the CDN below. No labels, badges or
wires overlap in either theme.

**No engine change and no new shapes:** packets, statuses, badges and two hidden wires.

---

## Chapter 1: Why the browser says no

### Step 1. Same house or not?

**Scene:** each place shows its address: the shop's page ("shop.example"), the API ("api.shop.example") and another site's page
("other.example"). The shop's page wants something from the API, and the browser compares (amber, at the browser: "two different
origins").

#### Beginner

> Ana lives at number 5. Grandma lives in number 5a, just behind. They're the same family! But for the postman, they're two
> houses, because the doors are different. Our browser is as strict as the postman.

> **Like in real life:** your phone number and your mum's. Same family, two numbers.

#### Advanced

> - **An origin is three things:** the scheme (`https`), the host (`shop.example`) and the port. If one differs, it's another
>   origin.
> - **Not the same as a site** (the cookie module): `api.shop.example` is the same _site_ as `shop.example`, but another _origin_.
> - **The same-origin policy:** a page may _send_ to other origins and _show_ things from them, such as pictures. But its scripts
>   may not _read_ their answers.
> - **Why?** Otherwise any page you open could read your mail in another tab, with your cookies.
> - **CORS is the way to make exceptions.**

> **Example:**
>
> ```text
> compared with https://shop.example
>
> ✓ https://shop.example/lamp
> ✗ https://api.shop.example
> ✗ http://shop.example
> ✗ https://shop.example:8443
> ```

**Terms:** Origin · Same-origin policy

### Step 2. The answer that isn't handed over

**Scene:** the shop's page asks for the lamp's price. The request goes to the API, and the API answers (at the API: "answered: 200"). The
answer comes back, but the browser doesn't hand it over (amber, at the browser: "keeps it back"). The page gets only an error (red, at
the page: "CORS error").

#### Beginner

> Ana writes to the neighbours: “What does your lamp cost?” They write back. But Mum opens all the letters. She sees that this one isn't
> from our house, and puts it away. Ana only hears: “Sorry, no.”

> **Like in real life:** a parcel that's waiting at customs. It arrived, but you can't have it.

#### Advanced

> - **The request did arrive.** The API did its work and answered 200. Only _reading_ the answer is blocked. If it had been an order, it
>   would now be placed.
> - **It's the browser's rule,** to protect Ana. `curl`, Postman and other servers don't have it. That's why “it works in Postman”.
> - **The page isn't told why.** The script only gets `TypeError: Failed to fetch`. The reason is in the console (MDN).
> - **So the fix isn't in the page.** Permission has to come from the API.

> **Example:**
>
> ```text
> Access to fetch at
> 'https://api.shop.example/lamp' from
> origin 'https://shop.example' has been
> blocked by CORS policy: No
> 'Access-Control-Allow-Origin' header…
> ```

**Terms:** Cross-origin request · CORS error

### Step 3. The permission slip

**Scene:** the same question again. This time the API's answer has a line for the browser (at the API: "shop.example may read"). The browser
hands it over (at the shop's page: "price: 25 ✓"). Then another site's page asks, gets the same line, and isn't in it (red, at that page:
"CORS error").

#### Beginner

> The neighbours learn. Now they write on the envelope: “Ana may read this.” Mum sees it and says: “Oh, that's for you!” When the boy from
> across the road asks, the envelope doesn't say _his_ name. So his mum keeps it.

> **Like in real life:** a slip from your parents, so you may go on the school trip.

#### Advanced

> - **One response header:** `Access-Control-Allow-Origin`. It holds one origin, exactly, or `*` for everyone.
> - **`*` is fine for public data,** such as prices or fonts. Not with cookies (step 6).
> - **It can't be a list.** With several pages, the API looks up the request's `Origin` in its own list, and answers with that one. Then
>   it must also send `Vary: Origin` (scenario “The mixed-up copy”).
> - **Headers need permission too:** scripts can read only a few of the answer's headers, unless `Access-Control-Expose-Headers` names more.

> **Example:**
>
> ```http
> HTTP/1.1 200 OK
> Access-Control-Allow-Origin:
>   https://shop.example
> Vary: Origin
>
> { "lamp": 25 }
> ```

**Terms:** Access-Control-Allow-Origin

---

## Chapter 2: Asking first

### Step 4. Mum phones first

**Scene:** Ana writes a review, and the page sends it as JSON. The browser doesn't send it yet. It asks the API first (amber, at the browser:
"asks first"). The API agrees (at the API: "JSON: yes"). Only now does the review itself go out, and it's saved ("review saved ✓").

#### Beginner

> For a little postcard, Mum doesn't ask. But today Ana wants to send a big parcel! So Mum phones the neighbours first: “May Ana send
> you a parcel?” “Yes, she may.” Only then does it go to the post.

> **Like in real life:** ringing before you visit. You don't just stand there with five suitcases.

#### Advanced

> - **The preflight** is an `OPTIONS` request that the browser sends by itself. It says what it's about to do, and the server says what's
>   allowed.
> - **When?** For everything that an HTML form couldn't send: `PUT`, `PATCH`, `DELETE`, JSON, or a header of your own, such as
>   `Authorization`.
> - **If the answer is no, the real request is never sent.** That's the difference from step 2.
> - **It carries no cookies,** ever. So don't ask for a sign-in on `OPTIONS`: that's a common cause of errors.
> - **The real answer needs `Access-Control-Allow-Origin` as well.**

> **Example:**
>
> ```http
> OPTIONS /reviews HTTP/1.1
> Origin: https://shop.example
> Access-Control-Request-Method: POST
> Access-Control-Request-Headers:
>   content-type
>
> HTTP/1.1 204 No Content
> Access-Control-Allow-Origin:
>   https://shop.example
> Access-Control-Allow-Headers:
>   content-type
> ```

**Terms:** Preflight request · Simple request

### Step 5. Remembering the answer

**Scene:** Ana sends a second review. The browser still knows the answer (at the browser: "remembers: yes"), so the review goes out at once
("review saved ✓"). After ten minutes, it has forgotten (amber, "asks again"), and phones once more ("JSON: yes").

#### Beginner

> Mum doesn't phone for each parcel. The neighbours said: “Ana may send parcels all morning.” So she remembers that. In the afternoon, she
> phones again.

> **Like in real life:** a day ticket. You show it once, and then just walk in.

#### Advanced

> - **A preflight costs a whole extra round trip,** before the real one. On a slow phone connection, you can feel it.
> - **`Access-Control-Max-Age`** says for how many seconds the browser may remember the answer. Without it: 5 seconds (MDN).
> - **Browsers have a maximum of their own,** whatever you write (MDN).
> - **Or don't need one:** a plain `GET` without special headers isn't preflighted. Better still, share one origin (step 8).

> **Example:**
>
> ```text
> Access-Control-Max-Age: 600
>
> 1st review   OPTIONS, POST
> 2nd review   POST
> 3rd review   POST
> 10 min later OPTIONS, POST
> ```

**Terms:** Access-Control-Max-Age

### Step 6. Bringing the key

**Scene:** the page asks for Ana's orders, but her cookie isn't sent (amber, at the API: "who is this?"). The page asks again, with the cookie. The
API answers “everyone may read”, and the browser refuses (amber, at the browser: "“everyone” won't do"). At last the API names the page and allows
cookies (at the API: "shop.example + cookie"), and it works (at the shop's page: "Ana's orders ✓").

#### Beginner

> Now Ana wants something from _her own box_ at the neighbours', so the letter needs her key. Mum becomes extra careful. “‘Everyone may read it’ isn't good
> enough for a letter with a key! I want to see Ana's name on it.”

> **Like in real life:** anyone may read a poster. A letter from the bank is handed over only to you.

#### Advanced

> - **Cookies stay at home by default.** The page has to ask: `fetch(url, { credentials: "include" })`.
> - **Then the API has to say two things:** the exact origin, not `*`, and `Access-Control-Allow-Credentials: true`. Otherwise the page can't read
>   the answer.
> - **In both cases, the request was sent, with the cookie.** It's again only the reading that's blocked.
> - **The cookie's own rules still count.** `api.shop.example` is the same site, so `SameSite=Lax` is fine. On a really different site it would need
>   `SameSite=None`, and some browsers block that.

> **Example:**
>
> ```http
> HTTP/1.1 200 OK
> Access-Control-Allow-Origin:
>   https://shop.example
> Access-Control-Allow-Credentials: true
> Vary: Origin
> ```

**Terms:** Credentialed request

---

## Chapter 3: In a real app

### Step 7. Reading the error

**Scene:** the page shows a CORS error again (red, "CORS error"). But this time the API has crashed (red, at the API: "500: crashed"), and its error page
doesn't have the permission slip. The browser's Network tab shows the truth (at the browser: "Network: 500"). The API is repaired, and sends the slip
with errors too ("slip on errors too"). Now the page could say what's wrong (at the page: "price: 25 ✓").

#### Beginner

> Ana gets no letter. “Mum's being strict again!” But no: the neighbours' printer is broken, and it forgot to print “Ana may read this”. So before you're
> cross with Mum, look at what's _in_ the envelope.

> **Like in real life:** the light doesn't come on. Before you change the bulb, check if there's a power cut.

#### Advanced

> - **Look in the Network tab first.** A crash (500) or a sign-in page (401) without the header looks just like a CORS error.
> - **Then check:** is `OPTIONS` answered without a sign-in? Is the origin written exactly (`https`, no `/` at the end)? Do error answers have the
>   header too?
> - **What doesn't help:** `mode: "no-cors"` (you get an empty answer that you can't read), a browser extension (it only works for you), a public CORS
>   proxy (it sees all your data).
> - **CORS doesn't protect the API.** Anyone can call it without a browser. It still needs sign-in, permission checks, and CSRF protection.

> **Example:**
>
> ```text
> 1. Network tab: what status?
>    500 → fix the server
>    401 → sign-in on OPTIONS?
>    200 → go on
> 2. Allow-Origin there? Exact?
> 3. Cookies? Then no *
> ```

**Terms:** Opaque response

### Step 8. No need to ask

**Scene:** the page now asks for `shop.example/api/lamp`, which is its own address (at the browser: "same origin ✓"). The request goes to the CDN at
`shop.example`, which passes it on to the API (at the CDN: "/api → API"). The answer comes back the same way, and nobody has to give permission (at the
shop's page: "price: 25 ✓").

#### Beginner

> Ana's family and the neighbours make a little door in the wall between them. Now a letter doesn't have to go out of the house at all! So Mum doesn't need
> to open it.

> **Like in real life:** a canteen inside the school. Nobody needs a slip to go there.

#### Advanced

> - **One origin for both:** whatever starts with `/api` is passed on to the API. To the browser, everything comes from `shop.example`.
> - **What you save:** no CORS headers, no preflights, and cookies simply work.
> - **How:** a CDN or a reverse proxy, a BFF, or in Next.js `rewrites`. That also helps on your own computer, where the page and the API often have
>   different ports.
> - **What it costs:** one more hop, and a server that passes things on. A purely static site needs a CDN for that.
> - **When you do need CORS:** for an API that other people's pages may use.

> **Example:**
>
> ```text
> // next.config.js
> rewrites() {
>   return [{
>     source: "/api/:path*",
>     destination:
>       "https://api.shop.example/:path*",
>   }];
> }
> ```

**Terms:** Reverse proxy

---

## Scenarios

### The mixed-up copy (branches from step 3)

This scenario has one step.

1. **Somebody else's slip.**
   - _Scene:_ the API allows two pages: the shop's, and a friendly other site's. Both ask for the lamp's price through the CDN. The shop's page is first, and the CDN keeps a
     copy of the answer (amber, at the CDN: "copy: for shop.example"). Then the other page asks. It gets the copy, with the wrong name on it (red, at that page: "CORS error"). The
     API adds one line (at the CDN: "one copy for each"), and both pages can read (at the other page: "price: 25 ✓").
   - _Beginner:_ the post office makes a copy of the letter, so it's quicker next time. But the copy says: “For Ana.” Now Ben asks the same thing, and gets Ana's copy. His mum
     says: “That isn't your name.”
   - _Advanced:_ when the API answers with the origin that asked, the answer differs for each origin. A cache doesn't know that, unless `Vary: Origin` tells it to keep one copy for
     each. It's hard to find, because it depends on who asked first. For public data, `*` is simpler: one copy fits everyone.
   - _Everyday example:_ a name badge that's handed to the next visitor.

### Everyone may read it (branches from step 6)

This scenario has one step.

1. **Any name will do.**
   - _Scene:_ a partner's page gets a CORS error, so someone makes the API repeat whatever origin asks, and allow cookies (amber, at the API: "any name + cookie"). Ana opens another
     site's page. It asks for her orders, and her cookie goes along. The API writes that site's name on the slip, the browser hands the answer over, and the other site reads it
     (red, at that page: "reads Ana's orders!"). The API goes back to a short list (at the API: "only shop.example").
   - _Beginner:_ Mum wants to see a name on the envelope. So the neighbours just write down _every_ name that asks. The stranger says: “I'm a stranger!” And they write: “The stranger
     may read this.” With Ana's letter inside.
   - _Advanced:_ the browser doesn't accept `*` with cookies. Repeating the `Origin` header gets around that, and has the same effect: every site may read Ana's data. It needs a cookie
     that's sent across sites, so `SameSite=None`; with Lax or Strict, only your own subdomains could do this. So compare with a fixed list of whole origins. Not “ends with
     `shop.example`”: `evilshop.example` ends like that too. And never allow `null`.
   - _Everyday example:_ a doorman who lets in everyone who can say their own name.

---

## Components

### Shop's page (document)

- **Purpose:**
  - _Beginner:_ Ana, who writes the letters.
  - _Advanced:_ a page from `https://shop.example`. Its scripts may read the API's answers if the API allows that origin.
- **Technologies:** `fetch()`, React, TanStack Query.

### Another site's page (document)

- **Purpose:**
  - _Beginner:_ someone else's child. Perhaps nice, perhaps not.
  - _Advanced:_ a page from any other origin. It may send requests, but reads only what the API allows.
- **Technologies:** any web page.

### Ana's browser (client)

- **Purpose:**
  - _Beginner:_ Mum, who opens the letters.
  - _Advanced:_ sends each request with its `Origin`, asks first when needed, and gives the answer to the page only if the headers allow it.
- **Technologies:** any browser.

### Shop API (service)

- **Purpose:**
  - _Beginner:_ the neighbours, who write the names on the envelopes.
  - _Advanced:_ decides which origins may read its answers, and says so in its headers. It must still check who's asking.
- **Technologies:** Express with `cors`, Spring, Next.js Route Handlers, an API gateway.

### CDN (cache)

- **Purpose:**
  - _Beginner:_ the post office, which sometimes keeps a copy.
  - _Advanced:_ stands in front of the API. It can cache answers, and put the page and the API under one origin.
- **Technologies:** Cloudflare, CloudFront, Fastly, Vercel.

## Glossary (all terms used above)

Access-Control-Allow-Origin · Access-Control-Max-Age · CORS error · Credentialed request · Cross-origin request · Opaque response · Origin · Preflight request ·
Reverse proxy · Same-origin policy · Simple request

## Review

1. **Illustrative values:** the domains, the addresses, the price 25, the 600 seconds. _Recommended._

2. **Mum and the letters run through all the steps:** Mum is the browser, the neighbours are the API, the name on the envelope is the header, phoning first is the preflight, the
   key is the cookie, and the door in the wall is the shared origin. _Recommended._

3. **Step 2 says loudly that the request arrived.** It's the most common misunderstanding, and it explains why CORS isn't a protection against CSRF. _Recommended._

4. **Three kinds of request:** a public price, a JSON review, and Ana's orders. So each step needs just one new thing. _Recommended._

5. **Step 7's error is a crash, not a CORS problem.** That's how it usually happens, and a crash without the header really does look the same (tried out). _Recommended._

6. **Step 8 uses the CDN as the shared front door,** with Next.js `rewrites` as the code example: the same idea in two places. _Recommended._

7. **No attack code:** the second scenario only describes what the page does. _Recommended._

8. **Not covered** (one line at most): `Origin: null`, fonts and canvas, CORB and ORB, `Cross-Origin-*-Policy` headers, local network access. _Recommended._

9. **Nothing was downloaded.** The plan listed five documents, but your approval didn't mention fetching. MDN's CORS guide, the installed Next.js documentation and the tests covered
   almost everything. Still from general knowledge: the reason for the same-origin policy (step 1), the advice on extensions and public proxies (step 7), and “ends with” and `null` in
   the second scenario. _Recommended: keep them._

10. **What the tests changed or sharpened:**
    - **"Everyone may read it" needs a `SameSite=None` cookie.** With Lax, the cookie didn't leave for the API from another site. The text now says so.
    - **`Access-Control-Allow-Origin` really can't be a list:** two origins in it gave an error.
    - **A blocked answer with cookies was still requested _with_ the cookies.** Step 6 says so.
    - **The second `DELETE` within the remembered time wasn't preflighted,** as step 5 says.
    - **`no-cors` gives status 0 and an empty text,** so it never fixes anything.

## Changes made while building

- **Step 5 plays to the end:** after asking again, the review is sent and saved too.
- **Step 6's badge** is "‘everyone’ won't do", with single quotation marks, because the watch line puts double ones around every badge.
- **Step 7's watch line** says what really happens at the end: the API is repaired, and the page gets its price.
- **Step 8's example** follows the Next.js documentation (`async rewrites()`), with the API's address on a line of its own.
- **The scenarios have an example too:** `Vary: Origin`, and checking the whole origin.
- **Some headings and sentences were reworded,** because the panel puts a colon after each heading, and some examples wrap to fit it.
