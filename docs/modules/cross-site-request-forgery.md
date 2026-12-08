# Module script: Cross-Site Request Forgery (CSRF), the dog with Ana's name on its collar

- **Status:** Approved and built (Phase 7, 2026-12-08).
- **Plan approved** 2026-12-08 with all six recommendations:
  - five parts: the shop's page, another site's page, the blog's page, Ana's browser and the shop. Pages are parts, so
    you can see the browser add the cookie to requests from any of them;
  - the token and the sender check get a step each, and the module recommends what OWASP currently puts first;
  - SameSite is only recapped in step 8, because the cookie module covers it;
  - CORS only as far as step 3 needs it;
  - no working attack code;
  - content only, so the shorter browser test set.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It continues the cookie and XSS modules (the same shop and the same Ana), and prepares CORS.
- **Fact check (2026-12-08)** against saved texts in `.playwright-mcp/csrf-facts/`:
  - **OWASP**: the CSRF Prevention Cheat Sheet;
  - **MDN**: CSRF (September 2026), `Sec-Fetch-Site` (September 2026), the CORS guide (October 2026);
  - **Next.js**: the data security guide;
  - from earlier modules: **6265bis** (draft 22) §8.8, **RFC 10017** §6.1.3.3.

  The behaviour was also **tried out** in Chromium 159, with two local sites and a request that changes nothing:
  `.playwright-mcp/csrf-verify.mjs`. Values that aren't from a source are _illustrative_ (Review 1). What the check
  changed is in Review 9.

---

## Learning objectives

After this module, the learner can:

1. Explain how another site can make a request in Ana's name without knowing her cookie.
2. Say what the other site can do (send) and what it can't (read).
3. Tell which requests any site can cause, and which need permission first.
4. Protect a form with a token, or by checking where the request came from, and choose between the two.
5. Say what Next.js protects, and what's left to check.
6. Name the layers, and what breaks all of them.

## The running example

Ana is signed in at `https://shop.example`. In another tab, a page from `https://other.example` tries to change her
delivery address. The shop's blog is at `https://blog.shop.example`.

| Thing          | Value (illustrative)                                         |
| -------------- | ------------------------------------------------------------ |
| Session cookie | `id=8f3a…`, with no SameSite rule at first (the bare cookie) |
| The request    | `POST /address` with a new street                            |
| CSRF token     | `k7Q2…`, which the shop puts into its own form (step 5)      |

## The scene

| Part                | Shape    | Label               | Role                                         |
| ------------------- | -------- | ------------------- | -------------------------------------------- |
| Shop's page         | document | Shop's page         | The real form, from `shop.example`           |
| Another site's page | document | Another site's page | A page that sends a request without asking   |
| Blog's page         | document | Blog's page         | `blog.shop.example`: same site, other origin |
| Ana's browser       | client   | Ana's browser       | Sends every request, and adds the cookie     |
| Shop                | service  | Shop                | Decides whether to obey                      |

**Wires:** each page → the browser, and the browser → the shop. All are always drawn.

**Every request goes through the browser.** That's the point of the scene: no page talks to the shop directly, and
the browser adds Ana's cookie whichever page asked.

**Layout** (look-dev screenshots: `.playwright-mcp/csrf/look-dark-end.png`, `look-light-end.png`, every wire drawn and
a long badge on every part): the three pages in a row in front, the browser in the middle, the shop at the back. No
labels, badges or wires overlap in either theme.

**No engine change and no new shapes:** packets, statuses and badges.

---

## Chapter 1: How it happens

### Step 1. A request Ana didn't make

**Scene:** Ana changes her address on the shop's page, and the shop saves it (at the shop: "address: Ana's"). Then
another site's page sends the same request, without asking her. The shop obeys again (red, "address: changed!").

#### Beginner

> Ana's dog carries her notes to the shopkeeper. He sees Ana's name on its collar, so he does what the note says. One
> day a stranger slips a note into the dog's bag: “Send Ana's parcels to me.” The shopkeeper sees the collar, and does
> it.

> **Like in real life:** a letter on your own paper, posted by someone else.

#### Advanced

> - **Three things make it possible** (MDN): a request changes something, only a cookie says who's asking, and everything
>   else in the request can be guessed.
> - **Ana only has to open the page.** It can hold a hidden form that sends itself.
> - **It does what Ana may do:** change an address, buy something. For an administrator, it can be far more (OWASP).
> - **Here the cookie has no SameSite rule.** Chrome and Edge then treat it as Lax, but for two minutes after it's set
>   they still send it with a `POST`. Firefox and Safari don't treat it as Lax (OWASP).

> **Example:**
>
> ```http
> POST /address HTTP/1.1
> Host: shop.example
> Cookie: id=8f3a…
>
> street=…
> ```

**Terms:** Cross-site request forgery (CSRF) · State-changing request

### Step 2. Why the shop believes it

**Scene:** the shop's page sends a request, and the browser adds the cookie ("adds the cookie"). Then another site's page
sends one, and the browser adds it again (amber, "adds it again"). To the shop, both are from Ana ("8f3a = Ana ✓").
Only the answer is kept from the other page (at that page: "can't read the answer").

#### Beginner

> The shopkeeper looks at the collar, not at the handwriting. And the collar is always on the dog, whoever wrote the
> note. But the dog runs back to Ana with the answer. So the stranger can _send_ a note, and never hears what happened.

> **Like in real life:** a company card that works for anyone who's holding it.

#### Advanced

> - **The cookie proves which browser it is,** not which page asked, or that Ana wanted it. The browser adds it by
>   itself (ambient authority).
> - **The shop is a confused deputy:** it has the power to act, and uses it for the wrong person.
> - **Sending isn't reading.** The same-origin policy keeps the answer from the other page. So CSRF _changes_ things; it
>   doesn't steal data.
> - **Not like XSS.** There, bad code runs inside your page and can read everything. Here it stays outside.
> - **A token in an `Authorization` header isn't affected:** the browser doesn't add that by itself.

> **Example:**
>
> ```text
> Another site's page
>
> ✓ sends a request to the shop
> ✓ has Ana's cookie added to it
> ✗ reads the cookie
> ✗ reads the answer
> ```

**Terms:** Ambient authority · Confused deputy

### Step 3. What can be forged

**Scene:** another site's page sends a plain form, and it arrives (red, at the shop: "form: arrived"). Then it tries JSON.
The browser asks the shop first (amber, at the browser: "asks first"). The shop doesn't allow it, so the request is never
sent (at that page: "JSON: never sent").

#### Beginner

> A little note fits in the dog's bag, so the dog just takes it. But a big box? The dog has never carried one. It
> runs to the shopkeeper first: “May the stranger send a box?” He shakes his head. So the box stays where it is.

> **Like in real life:** anyone can push a letter through your door. For a wardrobe, they have to ring first.

#### Advanced

> - **Any site may send what a form can send** (a simple request): `GET`, or `POST` with one of three content types. Forms
>   could always do that, so it has to keep working (MDN).
> - **Everything else asks first** (a CORS preflight): JSON, a header of your own, `PUT`, `DELETE`. If the server doesn't
>   agree, the real request is never sent.
> - **So a JSON API is safer, if it's strict.** Refuse `text/plain`, and never allow every origin together with cookies.
> - **A header of your own does the same,** even for requests without a body (RFC 10017 §6.1.3.3.2).

> **Example:**
>
> ```text
> from another site's page
>
> <form method=post>  → sent
> POST, text/plain    → sent
> POST, JSON          → asks first
> your own header     → asks first
> PUT, DELETE         → asks first
> ```

**Terms:** Simple request · Preflight request

---

## Chapter 2: Keeping it out

### Step 4. Looking changes nothing

**Scene:** at this shop, a mere link can change the address. Another site's page uses it (red, at the shop: "a link changed
it!"). Then the shop fixes it: now a link only shows something (at the shop: "only looked ✓").

#### Beginner

> Imagine that looking at a cake in the window means you've bought it! Anyone could point and shout: “Look, over there!”
> So here's the rule: looking never changes anything.

> **Like in real life:** a door bell. Ringing it shouldn't unlock the door.

#### Advanced

> - **`GET` must never change anything.** Any page can cause one, with a link or a picture.
> - **Lax doesn't stop it:** the cookie goes along when Ana follows a link (the cookie module). OWASP calls this the most
>   common way that SameSite fails.
> - **Watch out for “method override”,** where a framework lets a `GET` count as a `POST` (MDN). Switch it off.
> - **Other things follow links too:** browsers load pages in advance, and mail scanners open them.

> **Example:**
>
> ```text
> // unsafe: a link is enough
> app.get("/address/change", change);
>
> // better
> app.get("/address", show);
> app.post("/address", change);
> ```

**Terms:** Safe method

### Step 5. A secret word

**Scene:** the shop sends its page with a secret word in the form (at the shop's page: "knows: k7Q2"). When Ana sends the
form, the word comes back, and the shop accepts it ("k7Q2 ✓"). Another site's page doesn't know the word (at the shop:
"no word: refused").

#### Beginner

> Every morning, the shopkeeper whispers a secret word to Ana. She writes it on each note. The stranger doesn't know it. So
> when his note comes, the shopkeeper says: “No word? No, thank you.”

> **Like in real life:** the code word that your parents agree with the person who picks you up.

#### Advanced

> - **A CSRF token is a random value** that the server puts into its own pages, and expects back. The other site can't
>   guess it, and can't read it: the same-origin policy keeps the page from it.
> - **Two ways to check it** (OWASP): keep it in the session (synchronizer token), or, without server state, sign it
>   together with the session (signed double-submit cookie).
> - **Not in a cookie alone:** the browser would send that by itself. It has to come back in a field or a header. And
>   never in the address, where it leaks.
> - **Don't build it yourself.** Django, Rails, Laravel and .NET have it.

> **Example:**
>
> ```text
> <form method="post" action="/address">
>   <input type="hidden" name="csrf"
>     value="k7Q2…">
>   <input name="street">
> </form>
> ```

**Terms:** CSRF token

### Step 6. Where did it come from?

**Scene:** the shop's page sends a request, and the browser says where it came from (at the browser: "from: same-origin").
The shop accepts it ("same-origin ✓"). Then another site's page sends one ("from: cross-site"), and the shop refuses
("cross-site: refused").

#### Beginner

> This dog can't lie. It tells the shopkeeper where it got the note: “From Ana's house”, or “From a stranger in the
> street”. He only takes the notes from Ana's house.

> **Like in real life:** a postmark. It shows where a letter was posted, whatever the letter says.

#### Advanced

> - **`Sec-Fetch-Site`** says who caused the request: `same-origin`, `same-site`, `cross-site`, or `none` (Ana herself, for
>   example with a bookmark). Pages can't set it. All the main browsers have sent it since March 2023.
> - **If it's missing, check `Origin`** (an older header); OWASP says that this fallback is a must. If that's missing too,
>   refuse.
> - **Only for requests that change something,** or nobody could link to you. It needs HTTPS.
> - **Token or sender check?** OWASP: use what your framework has; otherwise tokens; or, if you only support modern
>   browsers, this check. It's less work, because the page doesn't change.

> **Example:**
>
> ```text
> Sec-Fetch-Site, for a POST
>
> same-origin  → accept
> none         → accept
> same-site    → refuse
> cross-site   → refuse
> missing      → check Origin
> ```

**Terms:** Fetch metadata · Origin

---

## Chapter 3: In a real app

### Step 7. In a React app

**Scene:** the shop now runs on Next.js. Its own page calls a Server Action, and Next.js accepts it (at the shop: "Origin =
Host ✓"). Another site's page tries the same, and is refused ("Origin ≠ Host: refused"). Then it tries an API route, where
nobody checks (amber, "API route: not checked").

#### Beginner

> Some dogs come from dog school, and already know: no notes from strangers! That's lovely. But ask what it learned. Maybe
> it only watches the front door, and the back door is open.

> **Like in real life:** a new house with an alarm. Check which windows it covers.

#### Advanced

> - **Server Actions are protected:** they only accept `POST`, and Next.js compares `Origin` with `Host`.
> - **Behind a proxy,** the two may differ. List your own hosts in `serverActions.allowedOrigins`; don't switch the check
>   off.
> - **API routes (`route.ts`) have no such check.** If they use cookies and change something, add one (step 6), or ask for
>   JSON and nothing else (step 3).
> - **It's not a permission check.** Anyone can call a Server Action directly, so each one has to check who's asking and
>   what they may do.

> **Example:**
>
> ```text
> // route.ts
> const SHOP = "https://shop.example";
>
> export async function POST(req) {
>   const from = req.headers.get("origin");
>   if (from !== SHOP) {
>     return new Response("", { status: 403 });
>   }
>   // …
> }
> ```

**Terms:** Server Action

### Step 8. All the layers

**Scene:** another site's page tries once more. The browser keeps the cookie back (at the browser: "SameSite: no cookie"),
and the shop refuses as well ("cross-site: refused"). Then Ana really changes her address. Because it matters, the shop asks
for her password ("password, please") and saves it ("address: Ana's").

#### Beginner

> Now we do it all. The dog doesn't go near strangers. Notes need the secret word. The shopkeeper asks where they come from.
> And before something big, he rings Ana: “Is that really what you want?”

> **Like in real life:** a bank. It has a lock, a camera, and for a lot of money they call you.

#### Advanced

> - **First, one main defence:** your framework's, a token, or the sender check.
> - **Then `SameSite`,** which keeps the cookie at home. It's a second layer: it trusts your subdomains, and not every
>   browser treats it the same (OWASP).
> - **For what matters most,** ask for the password again. Not a CAPTCHA: that only shows that _somebody_ is human.
> - **XSS breaks all of them** (OWASP). A script in your own page can read the token, and it's same-origin.
> - **Check every place that changes something,** also the old ones, and the sign-in (scenario “Signed in as someone
>   else”).

> **Example:**
>
> ```text
> 1. GET changes nothing
> 2. token or sender check
> 3. SameSite=Lax or Strict
> 4. password for what matters
> ```

**Terms:** Defence in depth · Re-authentication

---

## Scenarios

### Signed in as someone else (branches from step 5)

This scenario has one step.

1. **The wrong name on the collar.**
   - _Scene:_ Ana isn't signed in. Another site's page sends the shop's sign-in form with the _attacker's_ name and password.
     The shop answers with a cookie (red, at the browser: "cookie: the attacker's"). Ana doesn't notice. She saves her card
     on the shop's page, and it lands in the wrong account (red, at the shop: "card: attacker's account").
   - _Beginner:_ the stranger swaps the dog's collar. Now it has his name on it! Ana sends her pocket money to the shopkeeper, and
     he puts it in the stranger's box.
   - _Advanced:_ this is login CSRF. The sign-in form is often left out, because “there's no session yet”. SameSite doesn't help:
     no cookie has to be sent, and the answer may set one. The fix: protect the sign-in form as well, with the sender check, or a
     token in a session for guests. After the sign-in, start a new session (the session module). And show people clearly which
     account they're in.
   - _Everyday example:_ putting your coat in a locker, when somebody else has the key.

### The blog next door (branches from step 6)

This scenario has one step.

1. **Same site, wrong page.**
   - _Scene:_ the shop's blog has been hacked, and its page sends a request. For the browser it's the same site, so the cookie goes
     along (amber, at the browser: "from: same-site"). The shop accepts anything from its own site (red, "same-site: accepted!").
     Then the shop gets stricter, and only its own origin counts ("same-site: refused").
   - _Beginner:_ the dog says: “From Ana's house.” But Ana lives in a big house with many doors. The note came from a neighbour! So
     the shopkeeper asks: “From _which_ door?”
   - _Advanced:_ SameSite and a check that allows `same-site` both trust every subdomain: the blog, an old test server, a page that
     a customer hosts with you. If one of them is taken over, its requests pass. So accept only `same-origin` for changes, unless you
     control every subdomain (OWASP). A token works too, because the blog can't read the shop's pages. And if the shop's cookie has
     a `Domain`, take it out (the cookie module).
   - _Everyday example:_ a key that opens every flat in the building.

---

## Components

### Shop's page (document)

- **Purpose:**
  - _Beginner:_ Ana's own note.
  - _Advanced:_ a page from the shop's own origin. It can read the token, and its requests are `same-origin`.
- **Technologies:** HTML forms, `fetch()`, React.

### Another site's page (document)

- **Purpose:**
  - _Beginner:_ the stranger's note.
  - _Advanced:_ any page from another site. It can make the browser send requests to the shop, but it can't read the answers.
- **Technologies:** any web page.

### Blog's page (document)

- **Purpose:**
  - _Beginner:_ a note from a neighbour in the same house.
  - _Advanced:_ a page from a subdomain: the same site as the shop, but another origin.
- **Technologies:** WordPress, or any other web server.

### Ana's browser (client)

- **Purpose:**
  - _Beginner:_ the dog that carries every note.
  - _Advanced:_ sends the requests, adds the cookies, and tells the server where each request came from.
- **Technologies:** any browser.

### Shop (service)

- **Purpose:**
  - _Beginner:_ the shopkeeper, who has to find out who really wrote the note.
  - _Advanced:_ the server. Before it changes something, it checks more than the cookie.
- **Technologies:** Next.js, Express, Django, Rails, or any other web framework.

## Glossary (all terms used above)

Ambient authority · Confused deputy · Cross-site request forgery (CSRF) · CSRF token · Defence in depth · Fetch metadata ·
Origin · Preflight request · Re-authentication · Safe method · Server Action · Simple request · State-changing request

## Review

1. **Illustrative values:** the domains, the address `/address`, the shortened cookie `8f3a…` and token `k7Q2…`.
   _Recommended._

2. **The dog runs through all the steps:** the collar is the cookie, the stranger's note is the forged request, the whispered word is the
   token, and “where did you get it?” is the sender check. _Recommended._

3. **Step 1 uses a cookie without SameSite,** and says so. With today's `SameSite=Lax` the first attack would fail, and there'd be nothing to
   explain. _Recommended._

4. **Step 2 compares CSRF with XSS** (outside and inside), because they're easily mixed up. _Recommended._

5. **Token first (step 5), sender check second (step 6).** OWASP's order is: what your framework has, then tokens, then the sender check if you
   only support modern browsers. The module gives that order, and says that the last is the least work. _Recommended._

6. **"The blog next door" follows OWASP, not MDN's example.** MDN's sample code accepts `same-site`; OWASP accepts it only if you trust every
   subdomain. _Recommended._

7. **No attack code:** the hidden form is only described. _Recommended._

8. **Not covered** (one line at most): CORS in detail, clickjacking, client-side CSRF, the details of signed tokens, OAuth's `state` (in the
   OAuth 2.0 module). _Recommended._

9. **What the fact check changed or sharpened:**
   - **The sender check is now a full defence:** OWASP accepts it instead of tokens for modern browsers, with a check of `Origin` as a
     fallback.
   - **JSON alone isn't enough:** an API that also accepts `text/plain` can still be reached from a form.
   - **Chrome's two-minute gap is real** (tried out): a new cookie without SameSite was sent with another site's `POST`.
   - **An image or `fetch()` from another site carried no cookie at all** (tried out), so step 4's scene uses a link.
   - **Login CSRF is worth a scenario:** OWASP's own example is a card saved in the attacker's account.

10. **Not from the five documents:** two facts about Next.js come from its installed code (16.4.6), not from its guide: `route.ts` has no origin check, and a Server Action
    call without any `Origin` is let through with a warning. The module uses only the first. And one claim is general knowledge: browsers load pages in advance, and mail
    scanners open links (step 4). _Recommended: keep both._

## Changes made while building

- **The examples in steps 5 and 7 are shorter or wrapped,** so that they fit the panel.
- **The scenarios have an example too:** a sign-in form that's protected, and a loose and a strict check.
- **Step 7 says "Don't allow more than that"** about `allowedOrigins`, instead of "don't switch the check
  off", because a long list of hosts is the likelier mistake.
- **Scenario "The blog next door" explains the cookie's `Domain`:** with one, the hacked blog even receives the cookie.
- **Some headings were reworded,** because the panel puts a colon after them.
