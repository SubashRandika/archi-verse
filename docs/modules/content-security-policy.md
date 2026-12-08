# Module script: Content Security Policy (CSP), the guest list at the party

- **Status:** Approved and built (Phase 7, 2026-12-08).
- **Plan approved** 2026-12-08 with all six recommendations:
  - five parts: Ana's browser, the product page, the shop, the helper site and the attacker's site;
  - recommend a strict policy (nonces or hashes) rather than a list of addresses: the sources confirm it;
  - clickjacking gets one line, because it has its own module;
  - no CSP for archi-verse itself; it's only an example in step 8;
  - harmless demo code only, and no list of ways around policies;
  - content only, so the shorter browser test set.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It continues the XSS module (the same shop, Ana and product page): that one keeps bad code out of the page, this one
  keeps it from running if it gets in.
- **Fact check (2026-12-08)** against saved texts in `.playwright-mcp/csp-facts/`:
  - **MDN**: the CSP guide and the `Content-Security-Policy` header page (both March 2026);
  - **OWASP**: the Content Security Policy Cheat Sheet;
  - **web.dev**: "Mitigate XSS with a strict CSP" (September 2024);
  - **Next.js**: the CSP guide (November 2026).

  The behaviour was also **tried out** in Chromium 159, with scripts that only set a flag:
  `.playwright-mcp/csp-verify.mjs`. Values that aren't from a source are _illustrative_ (Review 1). What the check
  changed is in Review 9.

---

## Learning objectives

After this module, the learner can:

1. Explain what a CSP does, and why it's a second lock and not the first.
2. Read a simple policy, and say what the browser will run and what it won't.
3. Say why a list of trusted addresses isn't enough.
4. Write a strict policy with a nonce or a hash, and choose between the two.
5. Add a policy to a running site without breaking it.
6. Say what a nonce costs in a Next.js app, and what to use instead.

## The running example

The lamp's page at `https://shop.example` should run two scripts: the shop's own, and a chat box from
`https://helper.example`. An attacker got a third one in, through a review that wasn't escaped (the XSS module). It points
to `https://bad.example`.

| Thing       | Value (illustrative)                                                |
| ----------- | ------------------------------------------------------------------- |
| Own script  | `<script src="/app.js">`                                            |
| Chat box    | `<script src="https://helper.example/chat.js">`                     |
| The bad one | `<script src="https://bad.example/x.js">` (it only shows a message) |
| Nonces      | `4Xb2…` on the first visit, `9Km7…` on the next                     |

## The scene

| Part            | Shape    | Label           | Role                                               |
| --------------- | -------- | --------------- | -------------------------------------------------- |
| Shop            | service  | Shop            | `shop.example`: sends the page and the policy      |
| Ana's browser   | client   | Ana's browser   | Reads the policy, and decides what runs            |
| Product page    | document | Product page    | Where the scripts run                              |
| Helper site     | service  | Helper site     | `helper.example`: a script that the shop wants     |
| Attacker's site | service  | Attacker's site | `bad.example`: a script that the shop doesn't want |

**Wires:** the browser → the shop, the page, the helper site and the attacker's site. All are always drawn.

**What you can see:** whether the browser even goes to fetch a script, and whether it then runs in the page.

**Layout** (look-dev screenshots: `.playwright-mcp/csp/look-dark-end.png`, `look-light-end.png`, every wire drawn and a
long badge on every part): the shop at the back, the browser in the middle; the attacker's site, the page and the helper
site in front. No labels, badges or wires overlap in either theme.

**No engine change and no new shapes:** packets, statuses and badges.

---

## Chapter 1: The guest list

### Step 1. Everyone gets in

**Scene:** Ana opens the lamp's page. The browser fetches the chat box from the helper site ("chat: runs"), and then the bad
script from the attacker's site (red, at the page: "bad script ran!"). To the browser, they're all the same.

#### Beginner

> It's Ana's birthday party, and the door is wide open. Her friends come in. The magician comes in. And a naughty child, who
> nobody invited, comes in too and eats the cake. The doorman doesn't know who's who.

> **Like in real life:** a school without a gate.

#### Advanced

> - **A browser runs every script it finds in a page.** It can't know which ones the shop meant to put there.
> - **The bad one got in through a bug:** text that wasn't escaped (the XSS module). It now has the rights of the shop's
>   own code.
> - **A Content Security Policy tells the browser the difference.**
> - **It's a second lock.** It doesn't remove the bug; it makes it much harder to use (OWASP). Escaping still comes first.

> **Example:**
>
> ```text
> <script src="/app.js"></script>
> <script src=
>   "https://helper.example/chat.js">
> </script>
>
> <!-- from a "review" -->
> <script src=
>   "https://bad.example/x.js">
> </script>
> ```

**Terms:** Content Security Policy (CSP) · Injected script

### Step 2. The list

**Scene:** now the shop sends a list along with the page (at the browser: "list: shop + helper"). The shop's script and the chat
box run ("chat: runs"). For the bad script, the browser doesn't even go to fetch it (at the attacker's site: "not on the
list").

#### Beginner

> Ana's mum writes a guest list and gives it to the doorman. “Ana's friends and the magician. Nobody else!” The naughty
> child comes to the door. The doorman looks at his list: “Sorry, you're not on it.”

> **Like in real life:** the list of people who may pick you up from kindergarten.

#### Advanced

> - **It's a response header.** Each rule (directive) names a kind of thing, and where it may come from.
> - **`script-src 'self' https://helper.example`** allows scripts from the shop's own origin and from the helper.
> - **Inline code is out, too:** with a `script-src`, the browser also refuses code inside the page itself, `onclick` and
>   `onerror` code, `javascript:` links and `eval()`. That matters most, because it's one of the most
>   common ways in (MDN).
> - **Send it with every response,** not only the home page (OWASP, MDN).

> **Example:**
>
> ```http
> Content-Security-Policy:
>   script-src 'self'
>     https://helper.example
> ```

**Terms:** Directive · Inline script

### Step 3. More than scripts

**Scene:** suppose a bad script runs after all (red, at the page: "one got in"). It wants to send what it read to the attacker's
site. The browser stops it (at the browser: "may not send there"). A picture from the helper site is fine ("picture: allowed").

#### Beginner

> The list also says what may go _out_ of the house. Friends may carry a balloon home. But the presents stay here! And the
> doorman checks every bag.

> **Like in real life:** a library. You're welcome to come in, but the books beep at the door.

#### Advanced

> - **There's a directive for each kind:** `img-src` (pictures), `style-src`, `font-src`, `frame-src`, and `connect-src` for where
>   `fetch()` may send things.
> - **`default-src` covers those you leave out.** Not all of them: `base-uri`, `form-action` and `frame-ancestors` need a line of
>   their own.
> - **Three lines that cost nothing:** `object-src 'none'` (no plug-ins), `base-uri 'none'` (nobody changes where your
>   scripts load from), `form-action 'self'` (forms go home).
> - **Don't count on it to keep data in.** A script that runs can find another way out. Stopping it from running matters more.
> - **`frame-ancestors`** says who may show your page in a frame (the Clickjacking module).

> **Example:**
>
> ```http
> Content-Security-Policy:
>   default-src 'self';
>   img-src 'self' https://helper.example;
>   connect-src 'self';
>   object-src 'none';
>   base-uri 'none'
> ```

**Terms:** Fetch directive

---

## Chapter 2: Who's on the list?

### Step 4. Addresses aren't enough

**Scene:** the list says "shop + helper", as before. This time, the attacker's review points to a script on the _helper_ site, which
anyone may upload to. The address is on the list, so the browser fetches it (amber, at the helper site: "address: on the list")
and it runs (red, at the page: "bad script ran!").

#### Beginner

> The list says: “Everyone from Hill Street may come in.” Ana's friend lives there, so that's nice. But the naughty child lives
> there too! The doorman only looks at the street.

> **Like in real life:** letting in everyone who comes by the school bus.

#### Advanced

> - **An address says where a script is, not what it does.** If anyone can upload to that server, as with a public library of
>   scripts, then so can an attacker.
> - **Such lists grow.** MDN quotes a case where one analytics service alone needed 187 addresses.
> - **Most can be got around** (web.dev). That's why MDN, OWASP and web.dev all recommend a **strict CSP** instead: mark the
>   script itself, not the address.
> - **Addresses are still fine for pictures and fonts,** which can't run anything.

> **Example:**
>
> ```text
> script-src 'self' https://helper.example
>
> ✓ helper.example/chat.js
> ✓ helper.example/uploads/x.js   (oh no)
> ✗ bad.example/x.js
> ```

**Terms:** Allowlist · Strict CSP

### Step 5. A new wristband every time

**Scene:** the shop makes up a secret word, puts it on its own scripts, and tells the browser (at the browser: "wristband: 4Xb2"). The
marked scripts run ("chat: runs"). The bad script has no mark, so it stays out (at the attacker's site: "no wristband"). Ana opens
the page again, and the word is a new one ("wristband: 9Km7").

#### Beginner

> No more list. Now every guest gets a wristband from Ana's mum, and the doorman checks the colour. Today it's blue. Tomorrow
> it's green, so nobody can use an old one. The naughty child hasn't got one.

> **Like in real life:** a wristband at a swimming pool. It's a different colour each day.

#### Advanced

> - **A nonce is a random word,** new for every response. It's in the header, and on each script that the shop's own template
>   writes. If they match, the script runs.
> - **The attacker can't guess it,** because the review was written before the word existed. Use at least 128 random bits
>   (web.dev).
> - **It works for your own inline scripts too,** but not for `onclick` code: use `addEventListener`.
> - **Let the template add it.** A program that adds the word to _every_ script tag also adds it to the attacker's (OWASP).
> - **It needs a page that's built for each visit.** For ready-made pages there's a hash (step 8).

> **Example:**
>
> ```http
> HTTP/1.1 200 OK
> Content-Security-Policy:
>   script-src 'nonce-4Xb2…';
>   object-src 'none';
>   base-uri 'none'
>
> <script nonce="4Xb2…"
>   src="/app.js"></script>
> ```

**Terms:** Nonce

### Step 6. Guests who bring guests

**Scene:** the chat box runs, and wants to load a second script. That one has no wristband, so it's stopped (amber, at the helper site:
"2nd script: stopped"), and the chat doesn't work. The shop adds one word to the policy (at the browser: "guests may bring guests").
Now the second script runs ("chat: works ✓"), and the bad one still doesn't (at the attacker's site: "no wristband").

#### Beginner

> The magician has a wristband. But his rabbit hasn't! The doorman stops the rabbit, and there's no magic show. So Ana's mum
> says: “Whoever has a wristband may bring their own helpers.” The rabbit is in. The naughty child, who nobody brings, is
> still out.

> **Like in real life:** a plumber with a key card, who lets in a colleague.

#### Advanced

> - **`'strict-dynamic'` passes the trust on:** a script with the right nonce may load others.
> - **It switches address lists off.** `'self'`, hosts and `'unsafe-inline'` are then ignored in `script-src` (MDN).
> - **It's a trade-off** (MDN): if a trusted script builds script addresses out of other people's text, the attacker is in. So
>   invite only scripts that you trust.
> - **All modern browsers support it** (web.dev).

> **Example:**
>
> ```http
> Content-Security-Policy:
>   script-src 'nonce-4Xb2…'
>     'strict-dynamic';
>   object-src 'none';
>   base-uri 'none'
> ```

**Terms:** strict-dynamic

---

## Chapter 3: In a real app

### Step 7. Try it first

**Scene:** the shop sends its new policy as a _test_ (at the browser: "test: stops nobody"). Everything still runs, and the browser writes to
the shop what it would have stopped (amber, at the shop: "would stop: chat"). The shop had forgotten the chat box. It fixes the policy and
switches it on (at the browser: "for real ✓"). The chat box runs, and the bad script doesn't (at the attacker's site: "no wristband").

#### Beginner

> Before the party, they practise. The doorman stops nobody. He only writes down whom he _would_ have stopped. Ana's mum reads his
> notes: “Oh dear, Grandma! I forgot Grandma.” She gives her a wristband. Now the party can start.

> **Like in real life:** a fire drill. There's no fire, but you find out which door is stuck.

#### Advanced

> - **`Content-Security-Policy-Report-Only`** reports and blocks nothing. So it doesn't protect you either: the bad script still runs
>   during the test.
> - **Where do the reports go?** Name an address with `report-to`, and add the older `report-uri` for browsers that don't know it yet.
> - **Expect noise:** browser extensions cause reports as well (web.dev).
> - **You can send both headers:** a loose policy that's on, and a stricter one that's being tested (OWASP).
> - **Check the result** with CSP Evaluator or Lighthouse.

> **Example:**
>
> ```http
> Reporting-Endpoints: csp="/reports"
> Content-Security-Policy-Report-Only:
>   script-src 'nonce-4Xb2…';
>   report-to csp; report-uri /reports
> ```

**Terms:** Report-only mode · Violation report

### Step 8. In a Next.js app

**Scene:** first, a page that's built for each visit. The shop makes a new nonce, and Next.js puts it on the scripts (at the shop: "built now:
nonce"; at the browser: "nonce matches ✓"). Then a ready-made page, which is the same for everybody. It can't have a new nonce, so the
shop sends fingerprints instead (at the shop: "ready-made: hash"; at the browser: "hash matches ✓"). The bad script's fingerprint isn't there
(at the attacker's site: "no match").

#### Beginner

> At a small party, Ana's mum ties a wristband on every guest. At a very big one, there's no time. So she gives the doorman photos of all
> her guests. He looks at each face: “Yes, I know you. Come in!”

> **Like in real life:** a ticket with your name on it, or a guard who knows your face.

#### Advanced

> - **Nonce:** create it in `proxy.ts`. Next.js reads it from the header and puts it on its own scripts. The price: every page has to be
>   rendered per visit, so no static pages, no ISR and, by default, no CDN cache.
> - **Hash:** a fingerprint of the script's content. It stays the same, so it fits static pages. But if one letter of the script changes, so
>   does the hash.
> - **Next.js can write fingerprints** (`experimental.sri`), but that's still experimental.
> - **Read the examples carefully:** the one “without nonces” in the Next.js guide allows `'unsafe-inline'`. It's a start, but it doesn't stop
>   injected inline code.
> - **This app is an example:** archi-verse is static and has inline scripts, so it would need hashes.

> **Example:**
>
> ```text
> built for each visit → nonce
> ready-made, cached   → hash
>
> script-src 'sha256-V9k1…'
>   'strict-dynamic'
> ```

**Terms:** Hash · Subresource Integrity (SRI)

---

## Scenarios

### The quick fix (branches from step 2)

This scenario has one step.

1. **Just make it work.**
   - _Scene:_ the chat box has a bit of inline code, which the list doesn't allow (amber, at the page: "chat: broken"). Someone looks it up and adds
     `'unsafe-inline'` (at the browser: "inline: all allowed"). The chat works. And so does a bad review's inline code (red, at the page: "bad code
     ran!").
   - _Beginner:_ the clown was stopped at the door. “He's in a costume, that's fine,” says Dad. “Just let in everyone with a costume!” Guess what the
     naughty child is wearing.
   - _Advanced:_ the browser can't tell the chat's inline code from the attacker's, so `'unsafe-inline'` allows both. MDN says it defeats much of the
     purpose of having a CSP. The fix: give that one script a nonce or a hash, or move it into a file. If there's a nonce or a hash as well, modern
     browsers ignore `'unsafe-inline'`, so it can stay for very old ones. `'unsafe-eval'` is different: that one still counts.
   - _Everyday example:_ taking the battery out of the smoke alarm, because it beeps when you cook.

### The wristband that never changed (branches from step 5)

This scenario has one step.

1. **The same word every day.**
   - _Scene:_ a new word for each visit means that pages can't be cached, and the shop is slow. So it uses the same word for everybody (amber, at the
     shop: "always: 4Xb2"). The attacker opens the page, looks at its source, and copies the word into a review. Now the bad script has the right mark
     (red, at the browser: "wristband: 4Xb2?"), and runs (red, at the page: "bad script ran!").
   - _Beginner:_ the wristbands are always blue, because Mum bought a big bag of them. The naughty child sees that, goes to the shop, and buys a blue
     wristband.
   - _Advanced:_ a nonce only works because the attacker can't know it. If it's in the settings, in a cached page, or calculated from the date, then
     anyone can read it. So create it for each response, and don't let a cache keep the page. If you need the cache, use hashes: they're no secret, so
     it doesn't matter who reads them.
   - _Everyday example:_ a secret knock that the whole street knows.

---

## Components

### Shop (service)

- **Purpose:**
  - _Beginner:_ Ana's mum. She decides who's invited.
  - _Advanced:_ sends the policy with every response, and marks its own scripts.
- **Technologies:** Next.js (`proxy.ts`), Express with Helmet, nginx, a CDN.

### Ana's browser (client)

- **Purpose:**
  - _Beginner:_ the doorman, who follows the list.
  - _Advanced:_ reads the policy, and checks every script, picture and connection against it.
- **Technologies:** any modern browser.

### Product page (document)

- **Purpose:**
  - _Beginner:_ the party.
  - _Advanced:_ the document that the policy protects. Scripts that pass run here, with all the shop's rights.
- **Technologies:** HTML, JavaScript, React.

### Helper site (service)

- **Purpose:**
  - _Beginner:_ the magician, whom Ana's mum invited.
  - _Advanced:_ a third party whose script the shop wants: chat, analytics, payment. It may load more scripts.
- **Technologies:** chat widgets, analytics, tag managers, public script CDNs.

### Attacker's site (service)

- **Purpose:**
  - _Beginner:_ the naughty child, whom nobody invited.
  - _Advanced:_ hosts the script that an injected tag points to. With a good policy, the browser never goes there.
- **Technologies:** any web server.

## Glossary (all terms used above)

Allowlist · Content Security Policy (CSP) · Directive · Fetch directive · Hash · Injected script · Inline script · Nonce · Report-only mode ·
strict-dynamic · Strict CSP · Subresource Integrity (SRI) · Violation report

## Review

1. **Illustrative values:** the domains, the file names, the shortened nonces `4Xb2…` and `9Km7…`, the shortened hash `V9k1…`, and the address
   `/reports`. _Recommended._

2. **The party runs through all the steps:** the doorman is the browser, the list is the policy, the wristband is the nonce, the rabbit is the second
   script, and the photos are the hashes. _Recommended._

3. **The bad script comes from its own site,** so you can see that the browser doesn't even go there. The XSS module's picture trick is mentioned, not
   repeated. _Recommended._

4. **Step 4 shows the allowlist failing,** right after step 2 praised it. That's on purpose: most policies on the web are still like that.
   _Recommended._

5. **`strict-dynamic` gets a step of its own,** because without it most chat boxes and tag managers break. _Recommended._

6. **"The wristband that never changed" has a small change from the plan.** There, a cache served an old page. But a review that's in an old page was written
   before the attacker could read its nonce. So the shop now uses the same nonce every day, in order to cache its pages. _Recommended._

7. **Harmless demo code:** scripts are named, and at most show a message. _Recommended._

8. **Not covered** (one line at most): Trusted Types (in the XSS module), clickjacking, the `sandbox` directive, `upgrade-insecure-requests`, styles in
   detail, the exact format of reports. _Recommended._

9. **What the fact check changed or sharpened:**
   - **All three sources prefer a strict CSP** over a list of addresses. MDN calls nonces the recommended approach.
   - **`strict-dynamic` isn't free:** MDN says that it makes the policy less secure, so step 6 shows it as a trade-off.
   - **The Next.js guide's own example without nonces uses `'unsafe-inline'`.** Step 8 says so, because it's easily copied.
   - **Report-only really doesn't protect** (tried out): the bad script ran, and a report was sent.
   - **A nonce or a hash cancels `'unsafe-inline'`** (tried out), but not `'unsafe-eval'` (MDN).

10. **Two claims come from general knowledge:** a running script can get data out despite `connect-src` (step 3), and pictures and fonts can't run
    anything (step 4). And archi-verse's inline scripts were counted in its own build. _Recommended: keep them._

## Changes made while building

- **The scenarios have an example too:** marking one script instead of allowing all, and a nonce made for each response.
- **Scenario "The wristband that never changed" also shows "copied: 4Xb2"** at the attacker's site, so you can see where the
  word went.
- **Step 4's watch line** explains that anyone may upload to the helper site.
- **Some headings and sentences were reworded,** because the panel puts a colon after each heading, and some examples wrap to
  fit it.
