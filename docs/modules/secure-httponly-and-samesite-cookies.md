# Module script: Secure, HttpOnly and SameSite Cookies, the rules on the sticker

- **Status:** Approved and built (Phase 7, 2026-12-07).
- **Plan approved** 2026-12-07 with all six recommendations:
  - five parts: Ana's browser, café Wi-Fi, the shop, its blog, and one neutral "Another site" that plays
    the friendly link, the bad form, the chat box and the payment page;
  - **Lax as the everyday choice,** Strict for sensitive actions, and OWASP's preference for Strict is
    mentioned;
  - XSS and CSRF stay short, because each has its own module;
  - Domain and Path share step 8;
  - no working attack code;
  - content only, so the shorter browser test set.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It continues the Session and Cookie Authentication module (the same shop, cookie and play centre), and
  prepares XSS and CSRF.
- **Fact check (2026-12-07)** against saved texts in `.playwright-mcp/cookie-facts/`:
  - **6265bis**, the IETF's update to the cookie standard (draft 22, December 2025): attributes §4.1.2,
    prefixes §4.1.3, "same-site" §5.2, Strict and Lax §5.6.7, third-party cookies §7.1, security §8;
  - **MDN**: `Set-Cookie` (September 2026), Third-party cookies (June 2026), Site (January 2026);
  - from the last module: the **OWASP** Session Management Cheat Sheet.

  Values that aren't from a source are _illustrative_ (Review 1). What the check changed is in
  Review 9.

---

## Learning objectives

After this module, the learner can:

1. Name the three things that can go wrong with a cookie that has no rules.
2. Say what Secure and HttpOnly stop, and what they don't.
3. Tell whether two addresses are the same site.
4. Choose between Strict, Lax and None, and predict when the cookie is sent.
5. Write the full `Set-Cookie` line for a session, and explain each word.

## The running example

Ana is signed in at `https://shop.example`. The shop's blog is at `https://blog.shop.example`. Everything
else on the web is "another site", here `https://other.example`.

| Thing         | Value (illustrative)                                           |
| ------------- | -------------------------------------------------------------- |
| Bare cookie   | `id=8f3a…` (step 1)                                            |
| Good cookie   | `__Host-id=8f3a…; Secure; HttpOnly; SameSite=Lax; Path=/`      |
| Chat's cookie | `__Host-chat=5d20…`, which belongs to `other.example` (step 7) |

## The scene

| Part          | Shape   | Label         | Role                                             |
| ------------- | ------- | ------------- | ------------------------------------------------ |
| Ana's browser | client  | Ana's browser | Keeps the cookie and obeys its rules             |
| Café Wi-Fi    | hop     | Café Wi-Fi    | The network in between; someone may be listening |
| Shop          | service | Shop          | `shop.example`, which set the cookie             |
| Shop blog     | service | Shop blog     | `blog.shop.example`: the same site               |
| Another site  | service | Another site  | `other.example`: friendly or not                 |

**Wires:** the browser → the shop, the blog and another site are always drawn. The way through the café
Wi-Fi is drawn only in steps 1 and 2.

**How another site "asks":** its page arrives in Ana's browser, and then the browser sends a request to the
shop. The other site never talks to the shop itself.

**Layout** (look-dev screenshots: `.playwright-mcp/cookie/look-dark-end.png`, `look-light-end.png`, every
wire drawn and a long badge on every part): the browser on the left, the shop on the right, the Wi-Fi
above and between them, another site and the blog in front. No labels, badges or wires overlap in either
theme.

**No engine change and no new shapes:** packets, statuses, badges and hidden wires.

---

## Chapter 1: Keeping it secret

### Step 1. A cookie with no rules

**Scene:** three things go wrong, one after the other. On café Wi-Fi without HTTPS, the cookie is overheard
(red, at the Wi-Fi: "overheard: 8f3a"). A bad script in the page reads it and sends it away (red, at
another site: "read: 8f3a"). And another site makes the browser send a request, which brings the cookie
along (red, at the shop: "sent for someone else").

#### Beginner

> Remember the sticker with your number, from the play centre? It has no rules yet. People can peek at it
> on the way. A naughty child can read it. And someone can push you to the desk, so that the lady does
> what they want, because she sees your sticker.

> **Like in real life:** a house key with your address written on it.

#### Advanced

> - **A cookie is as good as a password** while the session lasts: whoever sends it is Ana.
> - **Without attributes it travels widely:** over plain HTTP too, readable by any script on the page, and,
>   in browsers that don't apply Lax by default, with requests that other sites cause.
> - **Three attributes answer three dangers:** `Secure` (overheard), `HttpOnly` (read by a script),
>   `SameSite` (sent because of another site). They're independent, so you need all three.

> **Example:**
>
> ```http
> HTTP/1.1 303 See Other
> Location: /cart
> Set-Cookie: id=8f3a…
> ```

**Terms:** Cookie attribute

### Step 2. Secure

**Scene:** Ana follows an old `http://` link on the café Wi-Fi. This time the browser keeps the cookie back
("http: cookie stays here"), so there's nothing to overhear ("nothing to overhear"). The shop moves her to
HTTPS, and now the cookie goes along, but the Wi-Fi sees only scrambled data ("sees only scramble").

#### Beginner

> Rule one: only show your sticker in the covered tunnel, where nobody can peek. If there's no tunnel, keep
> your hand in your pocket.

> **Like in real life:** a letter in a sealed envelope, not on a postcard.

#### Advanced

> - **What it does:** the browser sends the cookie only over HTTPS (6265bis §4.1.2.5; `localhost` usually
>   counts as secure). An `http:` page can't set such a cookie either.
> - **“But our site is HTTPS only” isn't enough.** An attacker on the network can redirect any plain HTTP
>   request to `http://shop.example`. The browser would add the cookie, even if your server doesn't listen
>   there (§8.3).
> - **Add HSTS,** which tells the browser to use HTTPS for your site from the start.
> - **What it doesn't do:** it protects the cookie on its way, not in the browser. Scripts can still read it
>   (step 3).

> **Example:**
>
> ```http
> Set-Cookie: id=8f3a…; Secure
> ```
>
> ```text
> https://shop.example  → cookie sent
> http://shop.example   → no cookie
> ```

**Terms:** Secure cookie · Eavesdropper

### Step 3. HttpOnly

**Scene:** a bad script in the page tries to read the cookie, and finds nothing (amber, at the browser:
"script reads: nothing"), so another site gets nothing ("got no cookie"). When Ana opens her orders, the
cookie still goes along as usual (at the shop: "8f3a = Ana ✓").

#### Beginner

> Rule two: your sticker goes in a sealed pocket that only the lady at the desk can open. You carry it
> everywhere, but you can't look at it, and neither can a naughty child who plays with you.

> **Like in real life:** the chip in a bank card: the machine can use it, but you can't read what's inside.

#### Advanced

> - **What it does:** the cookie is left out of `document.cookie` and other script APIs (6265bis §4.1.2.6).
>   Scripts can't read it, or overwrite it.
> - **Your own code loses nothing:** the cookie still goes along with `fetch()` (MDN). To know who's signed
>   in, ask the server, for example `GET /me`.
> - **So don't keep the session id in `localStorage`:** any script on the page can read that, and there's no
>   HttpOnly for it (OWASP).
> - **What it doesn't do:** stop the script itself. It can still act as Ana while the page is open (scenario
>   “The script that stayed”).

> **Example:**
>
> ```text
> // Set-Cookie: theme=dark
> // Set-Cookie: id=8f3a…; HttpOnly
>
> document.cookie
> → "theme=dark"
> ```

**Terms:** HttpOnly cookie · Injected script

---

## Chapter 2: When another site asks

### Step 4. Same site or not?

**Scene:** the shop's blog shows Ana a page with a picture from the shop. The browser fetches it, and the
cookie goes along (at the blog: "same site"; at the shop: "with the cookie"). Another site shows the same
picture. This time there's no cookie (at another site: "another site"; at the shop: "without the cookie").

#### Beginner

> Rule three depends on who sent you. The shop and its blog are two rooms in the same play centre, so they
> count as family. The place across the road isn't family, even if it looks nice.

> **Like in real life:** two flats in one building share a front door. The house across the road doesn't.

#### Advanced

> - **A site is the scheme plus the registrable domain:** `https` and `shop.example`. Subdomains and ports
>   don't matter; `http` and `https` are different sites here (MDN).
> - **The registrable domain** comes from the Public Suffix List: the suffix plus one label. `github.io` is on
>   the list, so `ana.github.io` and `ben.github.io` are different sites.
> - **Not the same as an origin,** which also includes the full host and the port. The blog is the same site
>   as the shop, but another origin.
> - **What counts is who caused the request,** not where it goes. The browser compares the target with the
>   page in the address bar, and with every frame in between (6265bis §5.2).
> - **So SameSite doesn't protect you from your own subdomains.** If the blog is hacked, its requests are
>   same-site.

> **Example:**
>
> ```text
> compared with https://shop.example
>
> https://blog.shop.example  same site
> https://shop.example:8443  same site
> http://shop.example        another site
> https://other.example      another site
> ```

**Terms:** Site · Registrable domain · SameSite cookie

### Step 5. Strict

**Scene:** another site, a friendly one, has a link to Ana's order. She clicks it. The browser keeps the
cookie back ("Strict: cookie stays here"), so the shop doesn't know her (amber, "who are you?"). Then she
clicks something inside the shop, the cookie goes along, and she's signed in after all ("8f3a = Ana ✓").

#### Beginner

> The strictest rule: if anyone from outside sends you, keep your hand in your pocket. Even if it's a nice
> friend who only said: “Look, over there!” So the lady asks who you are. Walk in by yourself, and it
> works.

> **Like in real life:** a doorman who turns away everyone who was sent by someone else, even by your best
> friend.

#### Advanced

> - **`SameSite=Strict`:** the cookie is sent only with same-site requests. Links from search results, webmail
>   and chat apps on the web arrive without it.
> - **It only looks like a sign-out.** Typing the address, a bookmark or the next click inside the shop brings
>   the cookie.
> - **Who recommends it?** OWASP prefers Strict for session cookies; MDN calls Lax a reasonable default.
>   Strict suits sites that people don't reach through links, such as banks and admin tools.
> - **Or use both** (6265bis §8.8.2): a Lax cookie to look around, and a Strict one that's needed to change
>   something.

> **Example:**
>
> ```text
> SameSite=Strict
>
> inside the shop         → sent
> typed or bookmarked     → sent
> link from another site  → not sent
> form on another site    → not sent
> ```

**Terms:** Cross-site request

### Step 6. Lax

**Scene:** the same friendly link again. This time the cookie goes along, and Ana sees her order ("link: with
the cookie"). Then another site, a bad one, has a hidden form that tries to change her email address. The
browser keeps the cookie back ("form: without the cookie"), and the shop refuses.

#### Beginner

> A friendlier rule: if someone outside just points the way, you may show your sticker and look around. But if
> they give you a note to hand in, keep your hand in your pocket.

> **Like in real life:** you open the door to see who's there, but you don't sign anything a stranger brings.

#### Advanced

> - **`SameSite=Lax`:** like Strict, with one exception. The cookie is also sent when Ana _goes_ to the shop
>   from another site (a top-level navigation) with a safe method such as `GET` (6265bis §5.6.7.1). Not with a
>   `POST`, `fetch()`, an image or a frame.
> - **A good everyday choice:** links work, and hidden forms don't.
> - **Write it down.** Without `SameSite`, Chromium browsers use Lax, others vary (MDN). And that default is
>   weaker: for two minutes, a new cookie is also sent with a `POST`.
> - **It isn't all of CSRF protection.** A `GET` that changes something is still open, and so are your own
>   subdomains. Keep a CSRF token (OWASP; the CSRF module).

> **Example:**
>
> ```text
> SameSite=Lax, from another site
>
> <a href>            → sent
> <form method=get>   → sent
> <form method=post>  → not sent
> fetch(), <img>      → not sent
> <iframe>            → not sent
> ```

**Terms:** Top-level navigation · Safe method

---

## Chapter 3: Where it belongs

### Step 7. None

**Scene:** the shop's page has a chat box from another site, which has a cookie of its own. With Lax, the
chat doesn't recognise Ana (amber, at another site: "chat: who are you?"). With None, it does ("None: hello
again"). But another browser blocks such cookies (amber, at the browser: "blocked here"). Partitioned asks
for a separate jar, for this shop only ("Partitioned: own jar").

#### Beginner

> There's an ice-cream van in the play centre. It belongs to someone else, and has stickers of its own. They
> only work inside the play centre if their rule says “show me everywhere”. Some play centres don't allow
> that, because the van could follow you from place to place.

> **Like in real life:** a coffee stand inside a bookshop. Its loyalty card isn't the bookshop's.

#### Advanced

> - **`SameSite=None; Secure`:** sent with every request, whoever caused it. Without `Secure` the browser
>   ignores the cookie (6265bis §5.7).
> - **It's for embedded things,** such as chat, payment or video frames. Never for your own session.
> - **But you can't count on it.** These are third-party cookies. Firefox keeps a separate jar for each site and
>   Safari has similar protections, both by default; Chrome blocks them only in Incognito or if the user
>   asks (MDN, June 2026).
> - **`Partitioned` (CHIPS)** asks for a separate jar for each site the frame is on. The chat remembers Ana at
>   this shop, but can't follow her to the next.
> - **If the embedded part is yours,** put it on a subdomain: then it's the same site, and Lax is enough.

> **Example:**
>
> ```http
> Set-Cookie: __Host-chat=5d20…;
>   Secure; HttpOnly; Path=/;
>   SameSite=None; Partitioned
> ```

**Terms:** Third-party cookie · Partitioned cookie

### Step 8. One home only

**Scene:** first, the cookie has `Domain=shop.example`. When Ana reads the blog, the blog gets it too (amber,
"gets 8f3a too"). Then the shop gives it a `__Host-` name. Now the blog gets nothing ("no cookie") and the
shop does ("only here ✓"). The cookie finally has all its rules (at the browser: "all rules on ✓").

#### Beginner

> The last rule: your sticker works at one desk only, not in every room of the building. Now it has all its
> rules: only in the tunnel, only in the sealed pocket, not when strangers send you, and only at this desk.

> **Like in real life:** a key that opens your flat, and not the whole building.

#### Advanced

> - **`Domain` makes it wider.** Leave it out, and only the exact host gets the cookie. With
>   `Domain=shop.example`, every subdomain gets it (6265bis §4.1.2.3).
> - **Subdomains can also write.** The blog may set a cookie for `shop.example`, and the shop can't tell whose it
>   is (§8.6). That's one way to plant a session id (the last module).
> - **`__Host-` in the name stops both.** The browser accepts such a cookie only with `Secure`, with `Path=/`, and
>   without `Domain` (§4.1.3.2).
> - **`Path` isn't protection:** pages on other paths can get around it (§8.5).
> - **The whole line** is below. It doesn't replace preventing XSS, a CSRF token, or ending sessions on the
>   server.

> **Example:**
>
> ```http
> Set-Cookie: __Host-id=8f3a…;
>   Secure; HttpOnly;
>   SameSite=Lax; Path=/
> ```

**Terms:** Host-only cookie · Cookie prefix

---

## Scenarios

### The script that stayed (branches from step 3)

This scenario has one step.

1. **It doesn't need to read it.**
   - _Scene:_ a bad script runs in the shop's page. It can't read the cookie (at the browser: "script reads:
     nothing"). So it simply sends a request, and the browser adds the cookie (red, at the shop: "email
     changed · 200 OK"). When Ana closes the page, the script is gone ("page closed"), and another site never
     got the cookie ("got no cookie").
   - _Beginner:_ the naughty child can't see your sticker. But while they hold your hand, they can pull you to
     the desk and order things. When you go home, it's over.
   - _Advanced:_ HttpOnly only keeps the cookie secret: the attacker can't take it away and use it elsewhere
     (OWASP). But the script runs in the shop's own page, so its requests are same-site, and it can read a
     CSRF token too. The real answers are to keep such scripts out (the XSS and CSP modules), and to ask for
     the password again before important changes. HttpOnly is still worth it: it turns a stolen session into
     one that usually ends with the page.
   - _Everyday example:_ someone who can't copy your house key, but is standing in your kitchen.

### Signed out after paying (branches from step 6)

This scenario has one step.

1. **The way back without a cookie.**
   - _Scene:_ Ana pays on another site, and it sends her back to the shop with a form (`POST`). Her Lax cookie
     stays behind ("POST: cookie stays here"). The shop doesn't know her (amber, "who are you?"), starts a new
     guest session, and the new cookie replaces hers (red, at the browser: "cookie: guest"). Now she really
     is signed out.
   - _Beginner:_ you went across the road to pay, and they gave you a note to hand in. So you kept your hand in
     your pocket. The lady didn't recognise you, and put a new guest sticker over your old one.
   - _Advanced:_ some payment and sign-in services return with a cross-site `POST`, and Lax holds the cookie
     back. A top-level response may set any cookie (6265bis §5.7), so a new guest session can overwrite the
     real one. It's hard to find in tests: with no `SameSite` at all, some browsers still send a cookie that's
     less than two minutes old. The fix: let `/paid` work without the session, check the payment's own
     signature, set no cookie, and answer `303`. The browser then makes a `GET`, and Lax sends the cookie. Or
     ask for a `GET` return. Don't set your session to None.
   - _Everyday example:_ the hotel gives away your room, because you came back through the side door.

---

## Components

### Ana's browser (client)

- **Purpose:**
  - _Beginner:_ wears the sticker and follows the rules on it.
  - _Advanced:_ stores each cookie with its attributes, and decides for every request whether to send it.
- **Technologies:** any browser.

### Café Wi-Fi (hop)

- **Purpose:**
  - _Beginner:_ the open path between you and the desk, where others can look.
  - _Advanced:_ any network in between. Over HTTP it can read and change everything; over HTTPS it can't.
- **Technologies:** Wi-Fi hotspots, company networks, internet providers.

### Shop (service)

- **Purpose:**
  - _Beginner:_ the desk that gave you the sticker, and wrote the rules on it.
  - _Advanced:_ sets the session cookie and its attributes, and reads it on each request.
- **Technologies:** any web server or framework.

### Shop blog (service)

- **Purpose:**
  - _Beginner:_ another room in the same play centre.
  - _Advanced:_ a subdomain: the same site as the shop, but another origin.
- **Technologies:** WordPress, or any other web server.

### Another site (service)

- **Purpose:**
  - _Beginner:_ any other place. It may be friendly or not, and your sticker can't tell.
  - _Advanced:_ a different registrable domain. Links, forms, frames and scripts from it cause cross-site
    requests.
- **Technologies:** any website.

## Glossary (all terms used above)

Cookie attribute · Cookie prefix · Cross-site request · Eavesdropper · Host-only cookie · HttpOnly cookie ·
Injected script · Partitioned cookie · Registrable domain · Safe method · SameSite cookie · Secure cookie ·
Site · Third-party cookie · Top-level navigation

## Review

1. **Illustrative values:** the domains, the shortened ids `8f3a…` and `5d20…`, and the addresses `/me` and
   `/paid`. _Recommended._

2. **The play centre continues,** with rules written on the sticker: a covered tunnel (Secure), a sealed pocket
   (HttpOnly), who sent you (SameSite), and one desk only (`__Host-`). _Recommended._

3. **Step 4 explains “site” before Strict and Lax,** because they can't be understood without it.
   _Recommended._

4. **Step 5 shows Strict first, as the annoying one,** and step 6 shows Lax with the same link, so the difference
   is visible. _Recommended._

5. **Step 7 is about the chat's cookie, not Ana's session.** None is never right for a session.
   _Recommended._

6. **"Signed out after paying" includes the overwritten cookie,** because that's what makes it a real sign-out,
   and the hard-to-find kind of bug. _Recommended._

7. **No attack code:** scripts and forms are only described. _Recommended._

8. **Not covered** (one line at most): HSTS in detail, XSS, CSP, CSRF tokens, the Storage Access API, cookie
   consent, expiry and Max-Age (last module), the newer `__Http-` prefixes. _Recommended._

9. **What the fact check changed or sharpened:**
   - **Secure matters even if you only use HTTPS:** an attacker on the network can trigger a plain HTTP
     request, and the browser would add the cookie (6265bis §8.3, OWASP).
   - **Strict or Lax is a real disagreement:** OWASP prefers Strict, MDN suggests Lax. The module recommends Lax
     and says so.
   - **The default isn't the same as writing Lax:** it's weaker for two minutes, and only some browsers have
     it.
   - **The payment scenario is worse than planned:** the new guest cookie overwrites Ana's, and answering `303`
     fixes it.
   - **Third-party cookies:** Chrome doesn't block them by default after all (MDN, June 2026).

10. **The cookie standard is cited as a draft** (6265bis, draft 22, December 2025). I couldn't check whether it has
    become an RFC since: the lookup was blocked, and wasn't one of the four approved documents. The rules are
    the same; only the name would change. _Recommended: keep "6265bis"._

## Changes made while building

- **Step 4's badge at another site is "not the same site",** because "another site" repeated the label below
  it.
- **Step 4's example is a short list with ✓ and ✗,** and the lists in steps 2, 5 and 6 use arrows, so that they
  fit the panel.
- **Step 8's shop also deletes the old, wider cookie** when it sets the new one (in the message); otherwise the
  blog would keep getting it.
- **The scenarios have an example too:** what HttpOnly changes, and a way back from payment that works.
- **Some headings were reworded,** because the panel puts a colon after them.
