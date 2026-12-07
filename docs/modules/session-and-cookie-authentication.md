# Module script: Session and Cookie Authentication, the server remembers you

- **Status:** Approved and built (Phase 7, 2026-12-07).
- **Plan approved** 2026-12-07 with all seven recommendations:
  - the **shop's own website**, with a plain password sign-in;
  - six parts: Ana's browser, Shop server A, Shop server B, the session store, the Users DB and an
    attacker;
  - cookie settings (`HttpOnly`, `Secure`, `SameSite`) get one line each, because they're the next
    module in the list;
  - CSRF gets one line, because it has its own module;
  - step 6 takes a position: a session cookie for one website, tokens for many APIs or mobile apps,
    both together in a BFF;
  - scenarios "The planted session id" (from step 7) and "Only the cookie was deleted" (from step 8);
  - the shorter browser test set, as long as the module is content only.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It's the counterpart of the JWT and Access Tokens modules, and prepares Secure, HttpOnly and SameSite
  Cookies, and CSRF. REST APIs already shows a session lost when a server restarts; step 4 builds on
  that.
- **Fact check (2026-12-07)** against saved texts in `.playwright-mcp/session-facts/`:
  - **RFC 6265**, HTTP cookies (limits §6.1, ambient authority §8.2, session identifiers and fixation
    §8.4);
  - **OWASP** Session Management Cheat Sheet;
  - **NIST SP 800-63B-4** (timeouts §2.1.3 and §2.2.3, session secrets and cookies §5.1,
    reauthentication §5.2);
  - **MDN**, Using HTTP cookies;
  - from earlier modules: RFC 10017 §6.1.2.3 (server-side and client-side sessions).

  Values that aren't from a source are _illustrative_ (Review 1). What the check changed is in
  Review 9.

---

## Learning objectives

After this module, the learner can:

1. Explain why a website needs a session at all, and what the cookie does.
2. Follow a sign-in and the requests after it, and say who checks what.
3. Choose where sessions live: one server, a shared store, or the cookie itself.
4. Choose between a session and a token for a given app.
5. Protect a session at its start (a new id) and at its end (time limits and a real sign-out).

## The running example

Ana shops at `https://shop.example`, the shop's own website, and signs in with her email and password.

| Thing         | Value (illustrative unless marked)                                    |
| ------------- | --------------------------------------------------------------------- |
| Session id    | `8f3a…` after signing in, `2c71…` before (shortened; 128 random bits) |
| Cookie        | `__Host-id=8f3a…; Secure; HttpOnly; SameSite=Lax; Path=/`             |
| Ana           | user 7                                                                |
| Idle timeout  | 30 minutes (the top of OWASP's range for low-risk sites)              |
| Overall limit | 24 hours (NIST's recommended maximum at assurance level 2)            |
| Servers       | Shop server A and B run the same code; a request may go to either     |

## The scene

| Part          | Shape    | Label         | Role                                |
| ------------- | -------- | ------------- | ----------------------------------- |
| Ana's browser | client   | Ana's browser | Keeps the cookie and sends it along |
| Shop server A | service  | Shop server A | One copy of the shop's web server   |
| Shop server B | service  | Shop server B | Another copy (steps 4–6, scenarios) |
| Session store | cache    | Session store | Session ids and who they belong to  |
| Users DB      | database | Users DB      | Accounts and password hashes        |
| Attacker      | service  | Attacker      | Scenarios only                      |

**Wires:** the browser → both servers, both servers → the session store, and server A → the Users DB
are always drawn. Attacker → the browser and Attacker → server B are drawn only in the scenarios.

**Layout** (look-dev screenshots: `.playwright-mcp/sess/look-dark-end.png`, `look-light-end.png`, every
wire drawn and a long badge on every part): the browser on the left, the two servers in the middle, the
Users DB and the session store on the right, the attacker front left. No labels, badges or wires
overlap in either theme.

**No engine change and no new shapes:** packets, statuses, badges and hidden wires.

---

## Chapter 1: Remembering you

### Step 1. HTTP forgets

**Scene:** Ana's browser asks for her cart. The server doesn't know who's asking (amber, "who are
you?"). It asks again a moment later, and the server still doesn't know ("who are you, again?").

#### Beginner

> Imagine a play centre where the lady at the desk can't remember faces. Every time you walk up, she
> says: “Hello! Who are you?” Even if you were there a minute ago.

> **Like in real life:** phoning a help line and having to explain everything again to a new person.

#### Advanced

> - **HTTP is stateless:** each request stands on its own, and nothing in the protocol says that two of
>   them come from the same person.
> - **So each request must bring something that says who it is.** It could be the password, but then
>   it would be kept and sent all the time. NIST SP 800-63B §5 prefers a session to presenting
>   credentials again and again.
> - **Two answers are common:** a session id, where the server keeps the facts (this module), or a
>   token that carries the facts itself (the JWT module).

> **Example:**
>
> ```http
> GET /cart HTTP/1.1
> Host: shop.example
>
> HTTP/1.1 302 Found
> Location: /login
> ```

**Terms:** Stateless

### Step 2. Signing in

**Scene:** Ana sends her password. Server A checks it in the Users DB ("password ✓"). It makes up a
random number and writes it down in the session store ("8f3a → Ana"). It sends the number back in a
cookie, and the browser keeps it ("cookie: 8f3a").

#### Beginner

> You tell the lady your name and the secret word, once. She writes in her notebook: “Sticker 8 is
> Ana”. Then she puts a sticker with the number 8 on your hand. Now you don't have to say the secret
> word any more.

> **Like in real life:** a coat check: you hand over your coat once, and from then on your number is
> enough.

#### Advanced

> - **The password is used once:** it's compared with a stored hash, and not kept in the browser.
> - **The session is a record on the server:** which user, since when, and whatever else is needed. The
>   cookie holds only its id.
> - **The id must be unguessable:** at least 64 bits of entropy, or 128 if you generate it yourself, from
>   a cryptographically secure generator (OWASP). Better still, use your framework's.
> - **It should mean nothing by itself:** a cookie SHOULD contain only an opaque string, and SHALL NOT
>   contain personal information in clear text (NIST SP 800-63B §5.1).
> - **Its settings** (`Secure`, `HttpOnly`, `SameSite`) are the next module.

> **Example:**
>
> ```http
> POST /login HTTP/1.1
> Host: shop.example
>
> email=ana@example.com&password=…
>
> HTTP/1.1 302 Found
> Location: /cart
> Set-Cookie: __Host-id=8f3a…; Secure;
>   HttpOnly; SameSite=Lax; Path=/
> ```

**Terms:** Session · Session ID · Cookie

### Step 3. The cookie comes along

**Scene:** Ana opens her orders. The browser adds the cookie without being asked ("sent by itself").
Server A looks the number up in the session store, finds Ana ("8f3a = Ana ✓"), and sends her orders.

#### Beginner

> Now, whenever you walk up to the desk, the sticker is simply there on your hand. The lady looks at
> the number, looks in her notebook, and says: “Ah, hello Ana!”

> **Like in real life:** a hospital wristband: nurses read the number and look up who you are.

#### Advanced

> - **The browser does it:** it stores the cookie and sends it with every matching request to that site.
>   No JavaScript is involved, and with `HttpOnly` none can even read it.
> - **The server looks it up** on each request. That's the cost of a session, and also its strength:
>   delete the record and the session is over at once (step 8).
> - **With `fetch`:** cookies go along to your own origin by default. For another origin you need
>   `credentials: "include"`, and that server must allow it (CORS).
> - **“By itself” has a danger:** the browser also sends the cookie when _another_ site causes the
>   request. RFC 6265 §8.2 calls this ambient authority; defending against it is the CSRF module.

> **Example:**
>
> ```http
> GET /orders HTTP/1.1
> Host: shop.example
> Cookie: __Host-id=8f3a…
> ```

**Terms:** Session lookup · Ambient authority

---

## Chapter 2: Where sessions live

### Step 4. Two servers, one store

**Scene:** first, server A keeps the session in its own memory ("8f3a: only here"). Ana's next request
happens to reach server B, which has never heard of it (amber, "8f3a? don't know"): she looks signed
out. Then both servers use the shared store. Server B looks there and finds her ("8f3a = Ana ✓").

#### Beginner

> The play centre gets a second desk. But the notebook is at the first desk, so the second lady
> doesn't know who sticker 8 is. They fix it by putting one notebook in the middle, where both can
> look.

> **Like in real life:** two doctors at the same surgery, sharing one set of patient files.

#### Advanced

> - **Several copies of a server** share the traffic, so a request may reach any of them. A session in
>   one copy's memory is lost to the others, and lost altogether when that copy restarts (the REST APIs
>   module).
> - **A shared store** (often Redis) is the usual answer: fast lookups, and records that expire by
>   themselves.
> - **The price:** it's one more system, and if it's down nobody is signed in. Run it redundantly.
> - **Sticky sessions** send each user to the same server every time. That hides the problem rather than
>   solving it.
> - **How far does it scale?** RFC 10017 §6.1.2.3 recommends server-side sessions only for small-scale
>   BFFs. Shared stores serve large sites too, but they do have to be sized and run with care.

> **Example:**
>
> ```text
> SET session:8f3a… '{"user": 7}' EX 1800
> GET session:8f3a…
> → {"user": 7}
> EXPIRE session:8f3a… 1800
> ```

**Terms:** Session store · Sticky session

### Step 5. Inside the cookie

**Scene:** a different way: server A writes the facts into the cookie itself and signs it ("signed: user
7"). Ana's next request reaches server B, which checks the signature and needs no store ("signature ✓ ·
no lookup"). But there's nothing on the server to delete (amber, at the session store: "nothing to
cancel").

#### Beginner

> Instead of a number, the lady writes “Ana” on your sticker and stamps it. Now any desk can read it,
> with no notebook. But if she wants to send you home, there's nothing to cross out.

> **Like in real life:** a paper concert ticket: easy to check at any door, hard to take back.

#### Advanced

> - **A client-side session** keeps the data in a signed, and often encrypted, cookie. The server stores
>   nothing.
> - **It's the same trade as a JWT:** no lookup, but little control over sessions that are already out
>   there (RFC 10017 §6.1.2.3). Keep them short, or keep a list of cancelled ones, which is a lookup
>   again.
> - **Encrypt it** if it holds anything private: a signature stops changes, not reading.
> - **Space is limited:** browsers support at least 4,096 bytes per cookie (RFC 6265 §6.1), often not
>   much more, and it's sent with every request.
> - **Examples:** iron-session, Rails' cookie store, Auth.js with JWT sessions.

> **Example:**
>
> ```text
> server-side session
>   cookie: 8f3a…
>   store:  8f3a… → user 7, since 09:00
>
> client-side session
>   cookie: {user 7, since 09:00} + signature
>   store:  (nothing)
> ```

**Terms:** Server-side session · Client-side session

### Step 6. Session or token?

**Scene:** the same request, both ways. With a session, server A looks it up in the store ("session:
looked up"), and the shop could end it at any moment ("can cancel at once"). With a token, server B
checks it alone ("token: checked here").

#### Beginner

> A sticker number is best when there's one play centre: the lady can cross you out of the notebook any
> time. A stamped ticket is best when there are lots of different places that should all let you in
> without phoning each other.

> **Like in real life:** a hotel key card for one hotel; a passport for many countries.

#### Advanced

> - **One website and its own backend: use a session cookie.** It's simpler, can be cancelled at once,
>   and puts nothing in JavaScript's reach. RFC 10017 §7.1 says such apps may not need OAuth at all.
> - **Many separate APIs, mobile apps or other companies' apps: use tokens.** Each service can check
>   them alone, and cookies don't travel between sites.
> - **A front end that needs those APIs: use both.** A BFF gives the browser a session cookie and keeps
>   the tokens behind it (the OAuth 2.0 module).
> - **Not a reason to choose tokens:** “sessions don't scale” (a shared store does), or “JWTs are more
>   modern”.

> **Example:**
>
> ```text
>                  session      token
> checked by       a lookup     a signature
> cancel           at once      when it expires
> other sites      no           yes
> in JavaScript    no           often
> ```

**Terms:** (none new)

---

## Chapter 3: Keeping sessions safe

### Step 7. A new number at sign-in

**Scene:** before signing in, Ana already has a session for her cart ("guest: 2c71"). She signs in.
Server A throws the old number away and makes a new one ("2c71 deleted · 8f3a = Ana"), and her cart moves
along. The browser gets the new cookie ("cookie: 8f3a").

#### Beginner

> You had a guest sticker, number 2. When you tell the lady who you are, she peels it off and gives you
> a brand-new one, number 8. So if anyone had seen your old number, it's no use to them now.

> **Like in real life:** changing the locks when you move into a new flat.

#### Advanced

> - **Why:** someone may already know the old id. If it simply becomes “Ana”, they become Ana too. That's
>   **session fixation** (RFC 6265 §8.4, and the scenario “The planted session id”).
> - **The rule:** renew the session id after any change of privilege, above all at sign-in (OWASP). NIST
>   says the session secret SHALL be generated in direct response to the authentication.
> - **Delete the old one,** and copy over only what should survive, such as the cart.
> - **Never accept an id you didn't create.** If an unknown one arrives, ignore it and make a new one.
> - **Frameworks do it,** but not always by default: look for `req.session.regenerate()`,
>   `session_regenerate_id(true)` or `changeSessionId()`.

> **Example:**
>
> ```text
> // Express
> req.session.regenerate(() => {
>   req.session.userId = user.id;
>   res.redirect("/cart");
> });
> ```

**Terms:** Session fixation · Session renewal

### Step 8. Ending it

**Scene:** every session has limits ("30 min idle · 24 h at most"). Ana signs out. Server A deletes the
session from the store ("8f3a deleted") and tells the browser to forget the cookie ("signed out"). If the
old number ever comes back, it means nothing ("8f3a? don't know").

#### Beginner

> When you go home, the lady crosses your number out of the notebook and takes off your sticker. And if
> you fall asleep in the ball pit, she crosses it out anyway after a while.

> **Like in real life:** a cash machine that gives your card back and ends the visit if you stop
> pressing buttons.

#### Advanced

> - **Two limits, both on the server** (OWASP, NIST SP 800-63B §5.2): an _idle_ timeout since the last
>   request, and an _overall_ one since signing in. For ordinary sites OWASP suggests 15–30 minutes idle;
>   at level 2, NIST recommends at most 1 hour idle and 24 hours overall.
> - **Don't rely on the cookie's own expiry** to enforce them (NIST), or on the browser being closed:
>   with “continue where you left off”, session cookies can come back (MDN).
> - **Signing out means deleting the session on the server.** Clearing the cookie is only good manners
>   (scenario “Only the cookie was deleted”).
> - **Sign out everywhere:** because sessions are records, you can list a user's devices and delete them
>   all, for example after a password change. That's hard to do with tokens.

> **Example:**
>
> ```http
> POST /logout HTTP/1.1
> Host: shop.example
> Cookie: __Host-id=8f3a…
>
> HTTP/1.1 303 See Other
> Location: /
> Set-Cookie: __Host-id=; Max-Age=0;
>   Secure; HttpOnly; SameSite=Lax; Path=/
> ```

**Terms:** Idle timeout · Overall timeout

---

## Scenarios

### The planted session id (branches from step 7)

This scenario has one step.

1. **The attacker's own number.**
   - _Scene:_ the attacker visits the shop and gets a guest number (amber, "guest: 2c71"). They send Ana a
     link that carries it ("shop.example/?id=2c71"). This version of the shop accepts ids from links, and
     keeps the same one when she signs in (red, "2c71 → Ana"). Now the attacker, who knew it all along, is
     Ana too ("2c71 = Ana · 200 OK").
   - _Beginner:_ someone gave you their own sticker before you reached the desk. The lady wrote “Ana” next
     to that number, and the other person has the same number.
   - _Advanced:_ session fixation in three steps (RFC 6265 §8.4): plant an id, wait for the victim to sign
     in with it, use it. It needs two mistakes, and fixing either stops it: accepting an id the server
     didn't hand to this browser (from a URL, or set by a sibling subdomain), and not renewing it at
     sign-in. Cookies named `__Host-…` can't be set from a subdomain.
   - _Everyday example:_ a burglar gives you a padlock as a present, and keeps the spare key.

### Only the cookie was deleted (branches from step 8)

This scenario has one step.

1. **Gone from the browser only.**
   - _Scene:_ someone copied Ana's cookie on a shared computer ("copied: 8f3a"). Ana signs out, but this
     version of the shop only clears her browser ("signed out"); the session is still in the store (amber,
     "8f3a → still Ana"). The attacker uses the copy, and it works (red, "8f3a = Ana · 200 OK").
   - _Beginner:_ you took your sticker off, but the lady forgot to cross it out of the notebook. Someone
     with a copy of your sticker can still be you.
   - _Advanced:_ deleting a cookie doesn't invalidate a copy of the session id (OWASP). The server must
     delete the session, and all ids that belong to it. Client-side sessions have nothing to delete, so
     they have this problem by design (step 5). The overall timeout is the safety net.
   - _Everyday example:_ throwing away your copy of a key instead of changing the lock.

---

## Components

### Ana's browser (client)

- **Purpose:**
  - _Beginner:_ where Ana looks at the shop; it wears the sticker.
  - _Advanced:_ stores the session cookie and attaches it to every request to the shop.
- **Technologies:** any browser.

### Shop server A and B (service)

- **Purpose:**
  - _Beginner:_ the two desks where you're served.
  - _Advanced:_ two copies of the same web server. Each reads the cookie, looks the session up and
    answers.
- **Technologies:** Express with express-session, Spring Session, Django, Rails, ASP.NET Core.

### Session store (cache)

- **Purpose:**
  - _Beginner:_ the notebook that says whose sticker is whose.
  - _Advanced:_ a shared, fast store of sessions, keyed by id, with an expiry on each.
- **Technologies:** Redis, Memcached, a database table.

### Users DB (database)

- **Purpose:**
  - _Beginner:_ the list of people and their secret words.
  - _Advanced:_ accounts and password hashes; only needed at sign-in.
- **Technologies:** PostgreSQL, MySQL; Argon2 or bcrypt for the hashes.

### Attacker (service)

- **Purpose:**
  - _Beginner:_ someone who wants to pretend to be you.
  - _Advanced:_ tries to know a valid session id, by planting it or copying it.
- **Technologies:** anything that can send HTTP requests.

## Glossary (all terms used above)

Ambient authority · Client-side session · Cookie · Idle timeout · Overall timeout · Server-side session ·
Session · Session fixation · Session ID · Session lookup · Session renewal · Session store · Stateless ·
Sticky session

## Review

1. **Illustrative values:** the domain, the shortened ids `8f3a…` and `2c71…`, user 7, Ana's email and the
   30-minute idle timeout (from OWASP's range). 24 hours is NIST's recommended maximum at level 2.
   _Recommended._

2. **A new everyday picture:** a play centre where the lady at the desk can't remember faces, so she uses
   numbered stickers (the cookie) and a notebook (the session store). _Recommended._

3. **Step 4 shows the problem and the fix in one step:** a session in one server's memory, then the shared
   store. The restart problem stays in REST APIs. _Recommended._

4. **Step 6 is a comparison** played as two requests, one after the other, with a small table in Advanced.
   It takes a clear position. _Recommended._

5. **Step 4 mentions the disagreement about scale** (RFC 10017 is cautious about server-side sessions for
   BFFs) instead of hiding it. _Recommended._

6. **"The planted session id" uses a link,** the easiest way to understand it, and Advanced names the
   modern route (a sibling subdomain). _Recommended._

7. **The scenarios show no attack code,** only what was planted or copied. _Recommended._

8. **Not covered** (one line each at most): cookie settings in detail, CSRF, XSS, password hashing,
   multi-factor sign-in, “remember me” cookies, device-bound sessions (DBSC). _Recommended._

9. **What the fact check changed or sharpened:**
   - **How random an id must be:** OWASP asks for at least 64 bits of entropy, and 128 if you make your own
     generator. NIST's minimum is also 64 bits.
   - **Time limits have real numbers:** NIST gives 24 hours overall and 1 hour idle at level 2 (30 days
     overall at level 1). The plan had none.
   - **Closing the browser isn't a sign-out:** session cookies can survive it (MDN, OWASP), so step 8 says
     so.
   - **A cookie's expiry mustn't be relied on** to end a session (NIST).
   - **NIST prefers opaque cookies,** so step 5 (data inside the cookie) is presented as an alternative, not
     a recommendation.

10. **Code examples use `text` and `http`,** in short lines that fit the panel. _Recommended._

## Changes made while building

- **The answers to `POST` requests are `303 See Other`,** at sign-in as well as at sign-out, and the form
  sends `%40` for the `@` in Ana's email, as a browser does.
- **Step 5's and step 6's examples are short lists** instead of a wide table, because the table didn't fit
  the panel. They say the same.
- **Step 7's example also copies the cart** and checks for an error.
- **Step 8's old cookie comes from Ana's browser again** (put back by hand), so that the attacker stays
  in the scenarios.
- **The scenarios have an example too:** what happened, in four lines.
- **Some headings were reworded,** because the panel puts a colon after them.
