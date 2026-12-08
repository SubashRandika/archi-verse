# Module script: Clickjacking, the paper underneath

- **Status:** Script approved and built (Phase 7, 2026-12-08).
- **Plan approved** 2026-12-08 with all six recommendations:
  - five parts: Ana's browser, the trick page, the shop in a frame, the shop and a friend's page;
  - show the layers apart, like an exploded drawing;
  - lead with `frame-ancestors`, with `X-Frame-Options` as the older fallback;
  - say clearly which cookies the trick needs;
  - no working attack code;
  - content only, so the shorter browser test set.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It continues the CSRF module (the same shop and the same Ana). There, somebody else sent the request. Here, Ana really clicks,
  but not on what she sees.
- **Fact check (2026-12-08)** against saved texts in `.playwright-mcp/cj-facts/`:
  - **MDN**: Clickjacking (February 2026), `X-Frame-Options` and `frame-ancestors`;
  - **OWASP**: the Clickjacking Defense Cheat Sheet;
  - **Paulos Yibelo**: "DoubleClickjacking" (December 2024), the original article;
  - also **RFC 9700** §4.16, and the **Next.js** 16.4 documentation that's installed with the app.

  The behaviour was also **tried out** in Chromium 159, on local pages only: `.playwright-mcp/cj-verify.mjs`. Values that aren't
  from a source are _illustrative_ (Review 1). What the check changed is in Review 9.

---

## Learning objectives

After this module, the learner can:

1. Explain how a click can land on something Ana can't see.
2. Say why a CSRF token doesn't help.
3. Keep a page out of other people's frames, or let in only some.
4. Say what `SameSite` cookies add, and what they don't.
5. Build something that has to be in a frame, so that a stolen click does no harm.
6. Add the header to a Next.js app, and check that it works.

## The running example

Ana is signed in to the shop. Her address and card are saved, so on the lamp's page **one click on "Order" is enough**.

| Place         | Address          | What it does                                    |
| ------------- | ---------------- | ----------------------------------------------- |
| Shop          | `shop.example`   | Sells the lamp                                  |
| Friend's page | `friend.example` | A blog that shows the shop's lamp, with consent |
| Trick page    | `other.example`  | Says "Win a balloon!"                           |

In steps 1 to 5, the shop's cookie is `SameSite=None`, so it's sent across sites too. Step 3 says so, and step 6 changes it.

## The scene

| Part             | Shape    | Label            | Role                                       |
| ---------------- | -------- | ---------------- | ------------------------------------------ |
| Ana's browser    | client   | Ana's browser    | Where Ana clicks                           |
| Trick page       | document | Trick page       | `other.example`: what Ana sees             |
| Friend's page    | document | Friend's page    | `friend.example`: shows the shop openly    |
| Shop, in a frame | widget   | Shop, in a frame | The shop's real page, inside another page  |
| Shop             | service  | Shop             | `shop.example`: gets the click as an order |

**Wires:** the browser → each of the two pages → the frame → the shop are always drawn. The browser's direct way to the shop is drawn
only when Ana visits the shop itself: in steps 7 and 8 and in the scenario "No frame at all".

**What you can see:** follow the click. It goes from the browser to the page Ana sees. The question is whether it goes on to the shop.

**Layout** (look-dev screenshots: `.playwright-mcp/cj/look-dark-end.png`, `look-light-end.png`, every wire drawn and a long badge on
every part): the browser on the left, the two pages in the middle, then the frame and the shop on the right. No labels, badges or
wires overlap in either theme.

**No engine change and no new shapes:** packets, statuses, badges and one hidden wire.

---

## Chapter 1: The trick

### Step 1. A page inside a page

**Scene:** Ana opens her friend's page (at that page: "a lamp blog"). It has a frame, and the frame fetches the shop's page (at the frame: "shows the shop").
Then Ana opens the trick page. It can do the same (amber, at the trick page: "me too!").

#### Beginner

> Ana's friend makes a scrapbook. She cuts a little window in a page, and puts a postcard from the shop behind it. Now you can see the postcard in her
> scrapbook! But it's still the shop's postcard.

> **Like in real life:** a shop window. You're in the street, but you see into the shop.

#### Advanced

> - **An `<iframe>` shows a whole page inside another one.** Maps, videos and payment forms often work like that.
> - **The inner page is real and alive.** Its own scripts run, its buttons work, and it talks to its own server.
> - **The outer page can't look inside.** They have different origins, so the same-origin policy keeps them apart (the CORS module).
> - **But it decides how the frame looks:** how big it is, where it is, and whether you can see it at all.
> - **By default, anyone may frame your page** (MDN).

> **Example:**
>
> ```text
> <h1>My favourite lamp</h1>
>
> <iframe
>   src="https://shop.example/lamp">
> </iframe>
> ```

**Terms:** Frame (iframe)

### Step 2. The paper underneath

**Scene:** the trick page shows a nice button (at the trick page: "win a balloon!"). It has also loaded the shop's page, and made it invisible (amber, at the
frame: "you can't see me"). Ana clicks on the balloon. The click goes right through to the shop's button (red, at the frame: "clicked: Order"), and the shop
gets an order (red, at the shop: "lamp ordered!").

#### Beginner

> A stranger gives Ana a birthday card: “Write your name here!” But under the card there's a special paper that copies, and under that a letter: “I want ten lamps.” Ana
> sees only the card. She writes her name, and now it's on the letter too.

> **Like in real life:** you press hard with your pen, and the writing is on the next page of your notebook as well.

#### Advanced

> - **Two layers:** the trick page puts the shop's real page into a frame, makes it see-through, and lays it exactly over its own button. Ana sees the lower layer and
>   clicks on the upper one.
> - **Nothing was broken into.** There's no bug in the shop's code and no foreign script in its page.
> - **Everything that takes one click is at risk:** ordering, deleting, following, or giving an app access. That's why OAuth sign-in pages must protect themselves
>   (RFC 9700).
> - **It's also called UI redressing:** the attacker dresses your page up as something else.

> **Example:**
>
> ```text
> Ana sees        Win a balloon!
> Ana clicks on   Order
> The shop gets   POST /order
> ```

**Terms:** Clickjacking

### Step 3. Why the shop believes it

**Scene:** the order arrives at the shop, and the shop checks it carefully. Is it Ana? ("cookie: Ana ✓") Does it have the secret token? ("token ✓") Did it come from the shop's own page?
("own page ✓") Everything's fine, so it sends the lamp (red, at the shop: "lamp ordered!").

#### Beginner

> The shop looks at the letter. Is Ana's sticker on it? Yes. Is it her own writing? Yes. Is it our paper? Yes! “Then it's all right.” Everything on it is real. Only Ana doesn't know
> about it.

> **Like in real life:** the bank checks your signature. But it can't know what was lying on top when you signed.

#### Advanced

> - **A CSRF token doesn't help.** The form in the frame is the shop's own, so it has the right token.
> - **Checking where it came from doesn't help either.** The browser says `Sec-Fetch-Site: same-origin`, because the shop's own page sent it (tried out).
> - **The difference from CSRF:** there, the request is forged. Here the request is real, and only Ana's intention is forged.
> - **The trick page can't read anything,** and doesn't have to.
> - **It needs Ana to be signed in, inside the frame.** Here the cookie has `SameSite=None`, so it's sent (step 6).

> **Example:**
>
> ```http
> POST /order HTTP/1.1
> Host: shop.example
> Origin: https://shop.example
> Sec-Fetch-Site: same-origin
> Cookie: session=8f3a…
>
> token=k7Qp…&lamps=1
> ```

**Terms:** CSRF token

---

## Chapter 2: Not in your frame

### Step 4. In nobody's frame

**Scene:** the shop now sends one more line with its page (at the shop: "in nobody's frame"). The trick page loads the shop again. The page arrives, but the browser doesn't show it (at the frame:
"stays empty"). Ana clicks on the balloon, and that's all she clicks on (at the trick page: "just a balloon").

#### Beginner

> The shop buys magic paper. As soon as something's lying on top of it, all the writing disappears! The stranger puts his card on it. Ana writes her name, but underneath there's
> nothing left to sign.

> **Like in real life:** a snail. Touch it, and it goes into its house.

#### Advanced

> - **One response header:** `Content-Security-Policy: frame-ancestors 'none'`. The page says who may frame it, and the browser obeys.
> - **MDN and OWASP recommend `'none'`,** unless somebody really has to frame your page.
> - **Only as a header:** in a `<meta>` tag, it's ignored. And `default-src` doesn't cover it.
> - **On every HTML page,** not only on the home page.
> - **The shop still gets the request,** as with CORS (tried out). The browser just doesn't show the answer. So a `GET` must never change anything.

> **Example:**
>
> ```http
> HTTP/1.1 200 OK
> Content-Type: text/html
> Content-Security-Policy:
>   frame-ancestors 'none'
> ```

**Terms:** frame-ancestors

### Step 5. Only with friends

**Scene:** the friend's blog should still show the lamp. So the shop allows itself and that page (at the shop: "me + friend"). On the friend's page, the frame is filled (at the frame: "shows the shop"). On the trick
page, it isn't (at the frame: "stays empty").

#### Beginner

> But now the postcard in the scrapbook is empty too! So the shop tells its magic paper: “With Ana's friend, you may keep your writing.” With the stranger, it still disappears.

> **Like in real life:** a dog that barks at everyone except your family.

#### Advanced

> - **A list of whole origins:** `frame-ancestors 'self' https://friend.example`. `'self'` means your own origin, not your subdomains.
> - **Every page around it is checked.** If the friend's page is itself inside a stranger's, the frame stays empty (MDN).
> - **A friend on the list could trick Ana too.** So keep it short.
> - **`X-Frame-Options` is the older header.** It knows only `DENY` and `SAMEORIGIN`. If both are there, `frame-ancestors` counts.
> - **`ALLOW-FROM` is dead:** browsers ignore the whole header, and the page is open to everyone (tried out).

> **Example:**
>
> ```http
> Content-Security-Policy:
>   frame-ancestors 'self'
>     https://friend.example
> ```

**Terms:** Ancestor · X-Frame-Options

### Step 6. The sticker stays at home

**Scene:** on one page, the shop forgot the header (amber, at the shop: "header forgotten"). But its cookie now has a rule. So the trick page can load the shop, but Ana's cookie doesn't go along (at the frame: "not
signed in"). Ana clicks on the balloon, the order reaches the shop, and the shop doesn't know who it's from (at the shop: "who is this?").

#### Beginner

> The shop only takes letters with Ana's sticker on them. At home, Ana sticks one on everything. But at a stranger's table, the stickers stay in the drawer. So the letter underneath has none, and
> the shop throws it away.

> **Like in real life:** you leave your house key at home when you go to the swimming pool.

#### Advanced

> - **`SameSite=Lax` or `Strict`:** when another site's page shows yours in a frame, the cookie isn't sent. So the frame isn't signed in, and there's nothing worth clicking.
> - **It's a second lock, not the first** (MDN: “partial mitigation”). The page is still shown.
> - **It doesn't help against your own subdomains.** They're the same site, so the cookie is sent (tried out).
> - **It doesn't help where nobody has to sign in.**
> - **Set it yourself.** Not every browser does it for you (the CSRF module).

> **Example:**
>
> ```http
> Set-Cookie: session=8f3a…;
>   Secure; HttpOnly; SameSite=Lax
> ```

**Terms:** SameSite

---

## Chapter 3: In a real app

### Step 7. When it has to be in a frame

**Scene:** the shop makes a little "Buy" button that everybody may put on their page (at the frame: "Buy button"). Even the trick page. Ana clicks on the balloon, and so on the hidden button. But it doesn't order anything. It opens
the shop's own window (at the browser: "order a lamp?"). Ana says no (at the shop: "no order").

#### Beginner

> Some papers have to lie in other people's books. So the shop doesn't write “I want a lamp” on them any more. It writes: “Please ask me!” Then the shop comes to Ana's door: “Do you want a lamp?” “No!”

> **Like in real life:** the doorbell. Anybody may press it, but the door isn't open yet.

#### Advanced

> - **If everyone may frame it, assume that the click is stolen.** So nothing that matters may happen with one click.
> - **Confirm in a window of your own,** which shows what will happen and can't be framed. Payment buttons and sign-in pages work like that.
> - **For big things, ask for more:** a passkey, or the password again, checked on the server (OWASP).
> - **A `confirm()` box inside the frame is weaker:** browsers can leave it out (OWASP).
> - **Split it:** the button gets its own small page that may be framed. All other pages keep `'none'`.

> **Example:**
>
> ```text
> /buy-button   frame-ancestors *
>               opens /confirm
> /confirm      frame-ancestors 'none'
>               "Order 1 lamp for 25?"
> ```

**Terms:** Top-level window

### Step 8. In a Next.js app

**Scene:** the shop sends the header with every page (at the shop: "on every page ✓"). Ana visits the shop herself, and everything's as before (at the browser: "shop: works ✓"). Then she opens the trick page (at the frame: "stays
empty").

#### Beginner

> The shop doesn't do magic on each letter by hand. It just buys a big box of magic paper. Now nobody can forget it.

> **Like in real life:** cars that switch their lights on by themselves.

#### Advanced

> - **In `next.config.js`:** `headers()` adds it to every page.
> - **If you already have a CSP** (the CSP module), add `frame-ancestors` to it there.
> - **A static export has no server,** so `headers()` doesn't work (Next.js). The host has to send it: a CDN, nginx, Vercel. archi-verse is such a site.
> - **Try it out:** put your page into a frame on another origin. The frame stays empty, and the console says why.
> - **Test it:** one automatic test that reads the header will notice if it ever goes missing.

> **Example:**
>
> ```text
> // next.config.js
> async headers() {
>   return [{
>     source: "/(.*)",
>     headers: [{
>       key: "Content-Security-Policy",
>       value: "frame-ancestors 'none'",
>     }],
>   }];
> }
> ```

**Terms:** frame-ancestors

---

## Scenarios

### The letter that guards itself (branches from step 4)

This scenario has one step.

1. **The guard falls asleep.**
   - _Scene:_ instead of the header, the shop puts a script into its page (at the shop: "a script guards it"). It's meant to break out of any frame. But the trick page's frame doesn't allow scripts (amber, at the frame: "scripts: off"). The guard never
     wakes up, Ana clicks on the balloon, and the order goes out (red, at the shop: "lamp ordered!"). The shop uses the header after all (at the shop: "in nobody's frame"), and the frame is empty (at the frame: "stays empty").
   - _Beginner:_ the letter has a tiny guard on it. “If anyone puts a card on me, I'll shout!” But the stranger sings him a lullaby, and the guard falls asleep. Magic paper doesn't need a guard. It can't fall asleep.
   - _Advanced:_ this is called frame busting. The script only works if it runs, and the outer page decides that: a frame's `sandbox` can switch scripts off and still allow forms (tried out). Even without it, Chromium didn't let the framed page
     move the outer one by itself (tried out). OWASP keeps such a script only for very old browsers.
   - _Everyday example:_ an alarm clock whose plug anyone can pull.
   - _Terms:_ Frame busting · Sandbox

### No frame at all (branches from step 7)

This scenario has one step.

1. **Two quick clicks.**
   - _Scene:_ the trick page says "double-click!" (at the trick page). Behind it, the shop's real page is already open in a window of its own, with Ana signed in (at the browser: "shop: behind it"). The first click makes the trick page disappear (at the
     trick page: "gone!"). The second lands on the shop's button (red, at the shop: "lamp ordered!"). From now on, the shop asks for Ana's passkey before it orders (at the shop: "asks Ana first").
   - _Beginner:_ “Tap this card twice, quickly!” says the stranger. Ana taps once, and whoosh, he pulls the card away. Her second tap lands on the letter that was behind it.
   - _Advanced:_ this is DoubleClickjacking (Paulos Yibelo, 2024). There are two windows and no frame, so `frame-ancestors` and `X-Frame-Options` can't help. The shop's page is opened in the normal way, so a Lax cookie goes along (tried out). The fix
     (OWASP): for things that matter, show what's about to happen, and have Ana confirm it properly, for example with a passkey that the server checks. Keeping buttons switched off until the mouse moves is extra, and not enough alone.
   - _Everyday example:_ somebody pulls the chair away just as you sit down.
   - _Terms:_ DoubleClickjacking · Top-level window

---

## Components

### Ana's browser (client)

- **Purpose:**
  - _Beginner:_ Ana's hand, with the pen.
  - _Advanced:_ shows pages and frames, sends each click to whatever is on top, and obeys `frame-ancestors`.
- **Technologies:** any browser.

### Trick page (document)

- **Purpose:**
  - _Beginner:_ the stranger's birthday card.
  - _Advanced:_ shows Ana a harmless button, with somebody else's page lying invisibly over it.
- **Technologies:** any web page.

### Friend's page (document)

- **Purpose:**
  - _Beginner:_ the scrapbook with a window.
  - _Advanced:_ frames the shop's page openly, because the shop allows it.
- **Technologies:** blogs, partner sites, dashboards.

### Shop, in a frame (widget)

- **Purpose:**
  - _Beginner:_ the letter underneath.
  - _Advanced:_ the shop's real page, loaded inside another one. It works as always, and can't tell whether Ana sees it.
- **Technologies:** `<iframe>`, payment buttons, maps, video players.

### Shop (service)

- **Purpose:**
  - _Beginner:_ the one who gets the letters, and buys the magic paper.
  - _Advanced:_ sends the page with the header that says who may frame it, and receives the orders.
- **Technologies:** Next.js, Express with Helmet, nginx, a CDN.

## Glossary (all terms used above)

Ancestor · Clickjacking · CSRF token · DoubleClickjacking · Frame (iframe) · Frame busting · frame-ancestors · SameSite · Sandbox · Top-level window · X-Frame-Options

## Review

1. **Illustrative values:** the domains, the price 25, the cookie `8f3a…` and the token `k7Qp…`. _Recommended._

2. **Paper runs through all the steps:** the card is the trick page, the letter underneath is the frame, Ana's signature is the click, her sticker is the cookie, and the magic paper is the
   header. _Recommended._

3. **In the story, the letter lies under the card. In the browser, it's the other way round:** the invisible page lies on top. Step 2's Advanced text says so. Under is much easier to picture for a
   child. _Recommended._

4. **The scene shows the layers side by side,** as planned, so you can follow the click from one to the next. _Recommended._

5. **Step 3 is about why the usual checks pass.** After the CSRF module, people expect the token to help. _Recommended._

6. **Two names changed from the plan:** the "partner" is now a friend, which fits the story better, and the first scenario is called "The letter that guards itself". _Recommended._

7. **No attack code:** the examples show an ordinary frame and the defences. Nothing shows how to hide a frame or how to swap windows. _Recommended._

8. **Not covered** (one line at most): likejacking and drag-and-drop tricks, cross-site leaks, the visibility check of Intersection Observer v2, fenced frames, frames on phones.
   _Recommended._

9. **What the fact check changed or sharpened:**
   - **The stolen click passes the CSRF checks** (tried out): it was sent as `same-origin`, with the shop's own token. That's now step 3.
   - **A refused page was still requested** (tried out), just as with CORS. Step 4 says so.
   - **Frame busting failed even without `sandbox`** (tried out).
   - **The original article and OWASP disagree.** The article calls its button script “very effective”. OWASP calls it supplementary, and asks for proper confirmation on the server. The scenario
     follows OWASP.
   - **The article says that all modern browsers treat cookies as Lax.** That doesn't fit what OWASP says about Firefox and Safari (the CSRF module), so step 6 says: set it yourself.
   - **The article has moved** from `paulosyibelo.com` to `evil.blog`. It's the same author and text.

10. **Three claims come from general knowledge:** what frames are used for (step 1), that payment buttons and sign-in pages confirm in their own window, and splitting the button from the confirmation (both
    step 7). _Recommended: keep them._

## Changes made while building

- **The scenarios have an example too:** who decides whether a script or a header works, and what helps when there's no frame.
- **Step 6 shows a page for a guest** in the frame, so the message fits the badge "not signed in".
- **Three Sinhala badges were shortened,** because the shop stands near the right edge.
- **Some headings and sentences were reworded,** because the panel puts a colon after each heading, and some examples wrap to fit it.
