# Module script: Access Tokens and Refresh Tokens, two tokens with two jobs

- **Status:** Approved 2026-12-07 (Phase 7, checkpoint 1) with all ten review items; built and
  approved at checkpoint 2 (2026-12-07).
- **Plan approved** 2026-12-07 with all seven recommendations:
  - the **browser-only Price Tracker**, because the tab and theft problems show up there (step 7
    still recommends a BFF);
  - six parts: Tab 1, Tab 2, Shop Accounts, the Orders API, Token records and an attacker;
  - lifetimes of 10 minutes and 8 hours (RFC 10017's own example);
  - the Web Locks API for taking turns between tabs, with a short code example;
  - scenarios "The refresh loop" (from step 3) and "Signed out by mistake" (from step 5);
  - DPoP, cookie settings and JWT internals get one line each at most;
  - the shorter browser test set, as long as the module is content only.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It goes deeper into what OAuth 2.0 (one refresh, with rotation), JWT (a token can't be taken back)
  and API Gateway (sharing one refresh) only touched on. It prepares Session and Cookie
  Authentication.
- **Fact check (2026-12-07)** against saved texts in `.playwright-mcp/oauth-facts/` and
  `.playwright-mcp/rt-facts/`:
  - **RFC 6749**, OAuth 2.0 (refresh tokens §1.5, errors §5.2, refreshing §6);
  - **RFC 9700**, OAuth 2.0 Security Best Current Practice (§2.2.2, §4.14);
  - **RFC 10017**, OAuth 2.0 for Browser-Based Applications (theft §5.1.1–5.1.2, the BFF §6.1,
    refresh tokens §6.3.2.3);
  - **RFC 7009**, Token Revocation (§2.1, §2.2, §3);
  - **RFC 9068** §6 (clients don't read access tokens), from the JWT module;
  - **RFC 9449**, DPoP (§1);
  - **MDN**, Web Locks API.

  Values that aren't from a source are _illustrative_ (Review 1). What the check changed is in
  Review 9.

- **Changes made while building:**
  - **Camera:** every step frames the whole scene; parts a step doesn't use stay dimmed.
  - **Timing:** steps play in about 6–12 seconds at 1× (computed from the beats); step 3 is the
    longest, at 11.8 s.
  - **Step 5** doesn't draw Tab 2's wire to Shop Accounts, because Tab 2 makes no call; only the
    scenario does.
  - **Step 7** also shows the copy being made ("copied rt_9").
  - **Step 8** also shows "signed out" on Tab 1.
  - **Token records** stores a hash of each refresh token, as the SQL messages show.
  - **Tab 1 and Tab 2** share one description, with a different first sentence.
  - **Examples** are stacked to fit the panel's width.
  - **Badges that are replaced or cleared:** in steps 2, 3, 4 and 5, and on the attacker and Tab 1
    in steps 6 and 7, each badge replaces the one before.

---

## Learning objectives

After this module, the learner can:

1. Explain why there are two tokens, and where each one may be sent.
2. Choose lifetimes for both, and say what each choice costs.
3. Refresh without annoying the user: in time, once for many requests, and once for many tabs.
4. Explain how rotation catches a stolen refresh token, and when it doesn't.
5. End a session properly, and say what keeps working afterwards.

## The running example

Price Tracker runs entirely in the browser, as in chapter 2 of the OAuth 2.0 module: a public client
with PKCE. Ana has it open in two tabs. Both tabs share one pair of tokens, kept in the browser's
storage.

| Thing         | Value (illustrative unless marked)                                     |
| ------------- | ---------------------------------------------------------------------- |
| Access token  | `at_1`, `at_2`, …: good for 10 minutes (RFC 10017's example)           |
| Refresh token | `rt_1`, `rt_2`, …: good for 8 hours from sign-in (RFC 10017's example) |
| Client        | `client_id=price-tracker`, a public client (no secret)                 |
| Endpoints     | `https://accounts.shop.example/token` and `/revoke`                    |
| API           | `https://api.shop.example/orders`                                      |
| Rotation      | on: each refresh token works once                                      |
| Signed in at  | 09:00, so everything ends at 17:00                                     |

## The scene

| Part          | Shape    | Label         | Role                                                     |
| ------------- | -------- | ------------- | -------------------------------------------------------- |
| Tab 1         | client   | Tab 1         | Price Tracker in Ana's browser                           |
| Tab 2         | client   | Tab 2         | Price Tracker again, in the same browser                 |
| Shop Accounts | identity | Shop Accounts | The authorization server: issues and refreshes tokens    |
| Token records | database | Token records | Shop Accounts' list of refresh tokens: active or used up |
| Orders API    | service  | Orders API    | The resource server: takes access tokens only            |
| Attacker      | service  | Attacker      | Steps 2, 6 and 7                                         |

**Wires:** Tab 1 → Shop Accounts, Tab 1 → Orders API and Shop Accounts → Token records are always
drawn. Tab 2 → Shop Accounts (step 5 and its scenario), Tab 1 → Attacker and Attacker → Shop Accounts
(steps 6 and 7) are drawn only while a step uses them.

**Layout** (look-dev screenshots: `.playwright-mcp/rt/look-dark-end.png`, `look-light-end.png`, every
wire drawn and a long badge on every part): the two tabs on the left, Shop Accounts in the middle,
Token records on its right, the Orders API at the back right, the attacker in front. No labels or
badges overlap in either theme. The only crossing, Tab 2 → Shop Accounts with Tab 1 → Attacker, never
appears in the same step.

**No engine change and no new shapes:** packets, bursts, statuses, badges and hidden wires.

---

## Chapter 1: Two tokens, two jobs

### Step 1. Why two?

**Scene:** Tab 1 has both tokens ("access 10 min · refresh 8 h"). It calls the Orders API with the
access token ("gets: access token"). Ten minutes later it sends the refresh token to Shop Accounts
("gets: refresh token"), which finds it in Token records ("rt_1 · active") and answers with a new
access token.

#### Beginner

> At the fun fair you get two things: a wristband and a renewal card. You show the wristband at every
> ride, but it only works for ten minutes. You keep the renewal card in your pocket and show it only
> at the ticket desk, to get a fresh wristband.

> **Like in real life:** you show your bus ticket to every driver, but you only show your bank card at
> the ticket machine.

#### Advanced

> - **The access token is for APIs:** it's sent on every call, so it has many chances to leak. It's
>   short-lived, and limited to what the app was allowed.
> - **The refresh token is for the authorization server only** (RFC 6749 §1.5): it's never sent to an
>   API. It gets new access tokens without asking the user to sign in again.
> - **Why not one long-lived token?** Anything that stole it, anywhere, could use it for hours. With
>   two, the one that travels is worth little, and the one that's worth a lot hardly travels.
> - **Refresh tokens are optional:** the server MUST decide, based on risk, whether a client gets one
>   (RFC 9700 §4.14.2).

> **Example:**
>
> ```text
>                  access token     refresh token
> sent to          Orders API       Shop Accounts
> how often        every call       every 10 min
> good for         10 minutes       8 hours
> if it's stolen   a few minutes    hours
> ```

**Terms:** Access token · Refresh token

### Step 2. Choosing lifetimes

**Scene:** first with a long access token: the API shows "access token: 8 h", and a thief who copies
one can use it all day (red, "stolen: good for 8 h"). Then with a short one: "access token: 10 min",
and the same thief gets much less (amber, "stolen: good for 10 min"). The price shows at Shop Accounts
("about 48 refreshes in 8 h").

#### Beginner

> If wristbands lasted all day, anyone who found yours could go on rides all day. If they last ten
> minutes, a found one is soon useless. But then you walk to the ticket desk more often.

> **Like in real life:** a hotel changes your room card's code when you check out, so a lost card is
> only a problem for a day or two.

#### Advanced

> - **A short access token limits the damage** of a leak, and of rights that changed since it was
>   issued. The price is more refreshes. Minutes to an hour is usual.
> - **A refresh token needs an end,** too. For browser apps the server MUST set a maximum lifetime or
>   expire it when unused (RFC 10017 §6.3.2.3), and refresh tokens SHOULD expire after inactivity
>   (RFC 9700 §4.14.2).
> - **Rotation doesn't extend it:** if the refresh token has a fixed end, a new one MUST NOT outlive the
>   first (RFC 10017 §6.3.2.3). After 10 minutes the second one has 7 h 50 min left.
> - **Tie it to the sign-in:** the refresh token's life SHOULD follow the user's session at the
>   authorization server, so signing out there ends it.

> **Example:**
>
> ```text
> 09:00  sign in    at_1 to 09:10   rt_1 to 17:00
> 09:10  refresh    at_2 to 09:20   rt_2 to 17:00
> 09:20  refresh    at_3 to 09:30   rt_3 to 17:00
> …
> 17:00  sign in again
> ```

**Terms:** Token lifetime · Idle timeout · Maximum lifetime

---

## Chapter 2: Refreshing well

### Step 3. Refresh in time

**Scene:** Tab 1 refreshes before the access token runs out ("30 s left · refresh now"); the next call
just works. Later a call fails anyway (amber, "401 · token refused"). Tab 1 refreshes and tries again,
once ("refreshed · retry once"), and it works.

#### Beginner

> Look at your wristband before you queue for a ride. If it's about to run out, get a new one first, so
> you aren't sent away at the gate. And if you're sent away anyway, get a new one and try once more.

> **Like in real life:** filling up the car when the light comes on, not when the engine stops.

#### Advanced

> - **Before it expires:** note when the token arrived and its `expires_in`, and refresh a little early
>   (30–60 seconds) to allow for slow networks and clocks. Don't read the token itself for this: to the
>   client it's opaque (RFC 9068 §6).
> - **Check when you need it,** not only with a timer: background tabs slow timers down, and laptops
>   sleep.
> - **After a 401, too:** a token can be cancelled at any time, and a client must be prepared for that
>   (RFC 7009 §2.1). Refresh, then retry **once**. If it fails again, stop (scenario “The refresh
>   loop”).
> - **Not after a 403:** that means the token is fine but isn't allowed to do this. A new one won't
>   help.

> **Example:**
>
> ```text
> async function api(url) {
>   let res = await send(url, await freshToken());
>   if (res.status === 401) {
>     res = await send(url, await refresh());
>   }
>   return res;   // still 401? sign in again
> }
> ```

**Terms:** Proactive refresh

### Step 4. Five requests, one refresh

**Scene:** Tab 1 opens a page that sends five requests at once, just after the token expired. All five
come back ("5 × 401"). Instead of refreshing five times, Tab 1 refreshes once while the others wait ("1
refresh · 5 waiting"), then all five try again ("5 × 200").

#### Beginner

> Five friends are sent away from five rides at the same moment, because their shared wristband ran
> out. They don't all run to the ticket desk. One goes, the others wait, and they all use the new one.

> **Like in real life:** one person gets the drinks for the whole table.

#### Advanced

> - **Keep the refresh as one shared promise:** the first caller starts it, everyone else awaits the
>   same one, and it's cleared when it finishes (a “single-flight” refresh).
> - **With rotation it's not only tidier:** each refresh token works once, so a second refresh with the
>   same one looks like theft (step 6).
> - **If the refresh fails,** all the waiting requests fail together, and the user signs in once.
> - **Libraries do this:** OAuth client libraries and HTTP interceptors usually have it built in; check
>   before writing your own.

> **Example:**
>
> ```text
> let refreshing = null;
>
> function refresh() {
>   refreshing ??= requestNewTokens()
>     .finally(() => { refreshing = null; });
>   return refreshing;
> }
> ```

**Terms:** Single-flight refresh

### Step 5. Two tabs, one refresh

**Scene:** Tab 1 and Tab 2 share the same tokens, and both notice they've run out. Tab 1 takes a lock
("has the lock"); Tab 2 has to wait (amber, "waiting for the lock"). Tab 1 refreshes ("rt_1 → rt_2
saved") and lets go. Tab 2 gets the lock, looks in the shared storage, and finds new tokens already
there ("already fresh · no call").

#### Beginner

> You and your sister share one renewal card. If you both hand it in at the same time, the desk gets
> cross. So you make a rule: only whoever holds the teddy may go to the desk. The other one waits, then
> checks: is there a new wristband already?

> **Like in real life:** a shop with one fitting-room key: whoever has the key goes in.

#### Advanced

> - **A promise in one tab can't stop another tab.** Tabs that share stored tokens also share the
>   problem: both could send `rt_1` at the same moment.
> - **The Web Locks API** (`navigator.locks`) works across an origin's tabs and workers: only one holder
>   at a time, the rest queue, and the lock is released when the callback finishes. It's in all major
>   browsers since March 2022, on HTTPS pages.
> - **Look again once you have the lock.** Another tab may have refreshed while you waited; using the
>   old refresh token now would spend it twice.
> - **Shared storage has a price:** any script on the page can read it (step 6). Tokens kept only in
>   memory aren't shared, so each tab signs in on its own.
> - **A backend has the same race:** two requests can reach a BFF together, so it needs a lock too.

> **Example:**
>
> ```text
> navigator.locks.request("refresh", async () => {
>   const saved = loadTokens();
>   if (isFresh(saved)) return saved;
>   return saveTokens(await refresh(saved));
> });
> ```

**Terms:** Race condition · Web Locks API

---

## Chapter 3: Keeping them safe

### Step 6. Catching a thief

**Scene:** an injected script copies Tab 1's refresh token to the attacker (red, "copied rt_2"). The
attacker uses it first and gets new tokens; Token records shows "rt_2 used → rt_3". Later Tab 1 sends
the same `rt_2`. Shop Accounts sees it twice ("rt_2 again? · stop") and cancels everything that came
from it ("whole chain cancelled"). Tab 1 has to sign in again ("please sign in again"); the attacker's
`rt_3` is worthless too ("invalid_grant").

#### Beginner

> Someone secretly copied your renewal card and used the copy. Then you hand in yours. The desk says:
> “This number was already used! One of you isn't honest, and I can't tell who.” So it cancels both
> cards, and asks you to show who you are again.

> **Like in real life:** two people turn up with the same seat number, so the usher checks everyone's
> ticket again.

#### Advanced

> - **Rotation:** each refresh returns a new refresh token and uses up the old one; the server
>   remembers how they're related (RFC 9700 §4.14.2). Public clients MUST have this, or
>   sender-constrained tokens (§2.2.2).
> - **Reuse is the alarm:** if a used token comes back, two parties have it. The server can't tell which
>   is the real one, so it revokes the active token, and the user signs in again.
> - **It works whoever goes first:** if Ana's tab had refreshed first, the attacker's attempt would have
>   set off the alarm instead.
> - **Not instant:** access tokens the thief already got work until they expire.
> - **The client's duty:** once a new refresh token arrives, it MUST throw the old one away (RFC 6749
>   §6).

> **Example:**
>
> ```text
> rt_1  used    → rt_2
> rt_2  used    → rt_3   (the attacker)
> rt_2  again!  → cancel rt_1, rt_2, rt_3
> ```

**Terms:** Refresh token rotation · Reuse detection · Token family

### Step 7. What rotation misses

**Scene:** the script keeps copying the newest token, and waits. At 12:00 Ana closes Price Tracker
("12:00 · closed"), so her browser won't refresh again. The attacker uses the last copy, `rt_9`, and
nobody ever sends it twice (red, "no reuse · not noticed"). It keeps working until the limit ("17:00 ·
ends at last"). Then the better way: no tokens in the browser ("better: tokens on a server").

#### Beginner

> A clever thief waits until you've gone home. You won't hand in your card again today, so the desk
> never sees the same number twice and never notices. The card only stops when the fair closes. It's
> safer not to carry the card at all, and leave it with a grown-up.

> **Like in real life:** a burglar who waits until the family is on holiday.

#### Advanced

> - **Rotation needs two users of one token.** An attacker who always has the latest token can wait
>   until the app is closed or offline, or clear the app's copy; then there's no reuse to detect
>   (RFC 10017 §5.1.2).
> - **So the maximum lifetime matters:** here it's what ends the attack, at 17:00.
> - **Keep tokens out of the browser:** with a BFF there's no refresh token to steal (RFC 10017 §6.1,
>   and the OAuth 2.0 module).
> - **Or tie them to a key:** sender-constrained tokens (DPoP, RFC 9449) are useless without the
>   client's private key.
> - **And stop the script:** every one of these attacks starts with injected code (XSS).

> **Example:**
>
> ```text
> 11:50  script copies rt_9
> 12:00  Ana closes the tab
> 12:05  attacker uses rt_9   → rt_10
> …      nobody sends rt_9 again
> 17:00  maximum lifetime     → over
> ```

**Terms:** Sender-constrained token · Backend for Frontend (OAuth)

### Step 8. Ending it

**Scene:** Ana signs out. Tab 1 deletes its tokens and tells Shop Accounts to cancel the refresh token
("rt_7 cancelled"), which answers `200`. No new access tokens can be made. But the last one is still
good for a few minutes, wherever it is (amber, "at_7 · up to 10 min left").

#### Beginner

> When you leave the fair, you hand your renewal card back, and the desk tears it up. Nobody can get a
> new wristband with it. The wristband itself still works for a few minutes, until it runs out.

> **Like in real life:** handing back a library card: you can't borrow more, but the book in your bag
> is still in your bag.

#### Advanced

> - **Delete and revoke:** throwing away your own copy doesn't cancel a stolen one. `POST /revoke` with
>   the refresh token does (RFC 7009 §2.1).
> - **What happens to the access tokens?** The server SHOULD cancel them too, if it can. With JWTs it
>   usually can't, so they run out by themselves: one more reason to keep them short (§3).
> - **It answers 200 even for an unknown token** (§2.2), because the goal is already reached.
> - **Other endings:** the server may also revoke refresh tokens after a password change or a sign-out
>   at the provider (RFC 9700 §4.14.2).

> **Example:**
>
> ```http
> POST /revoke HTTP/1.1
> Host: accounts.shop.example
> Content-Type: application/x-www-form-urlencoded
>
> token=rt_7…&token_type_hint=refresh_token
> &client_id=price-tracker
>
> HTTP/1.1 200 OK
> ```

**Terms:** Token revocation

---

## Scenarios

### The refresh loop (branches from step 3)

This scenario has one step.

1. **Asking forever.**
   - _Scene:_ Ana's refresh token was cancelled. A call fails (`401`), so Tab 1 refreshes; that fails
     too (`400 invalid_grant`). This version of Price Tracker doesn't look at the reason and starts
     again, over and over ("401 → refresh → 400 → …"). Ana sees a spinner (red, "still loading…"), and
     Shop Accounts sees a flood (amber, "300 requests a minute").
   - _Beginner:_ your renewal card was cancelled, but you keep running between the ride and the desk,
     hoping someone says yes.
   - _Advanced:_ `invalid_grant` means the refresh token is invalid, expired or revoked (RFC 6749 §5.2);
     trying again can't help. Treat it as the end: delete the tokens and send the user to sign in. Retry
     a request once at most, and never refresh because a refresh failed. Network errors and `5xx` are
     different: those may be retried, with a growing wait.
   - _Everyday example:_ pressing the lift button again and again when the lift is out of order.

### Signed out by mistake (branches from step 5)

This scenario has one step.

1. **It looks like theft.**
   - _Scene:_ this version has no lock. Both tabs send `rt_1` at the same moment. Tab 1's arrives first
     and gets `rt_2`; Tab 2's arrives second, with a token that's already used up. Shop Accounts can't
     tell it from a thief (red, "rt_1 twice · theft?") and cancels the chain ("whole chain cancelled").
     Both tabs are signed out ("signed out").
   - _Beginner:_ you and your sister both handed in the same card at once, and the desk thought one of
     you had stolen it.
   - _Advanced:_ reuse detection can't tell a race from an attack, so the client has to prevent the race:
     a shared promise within a tab (step 4) and a lock across tabs (step 5). Some providers accept the
     previous token again for a few seconds; that's their own feature, not in the standards cited here,
     and it gives a thief the same few seconds. A lost response causes the same problem: the server has
     rotated, but the client never got the new token.
   - _Everyday example:_ a bank blocking your card because you and your partner both used it, in two
     cities, at the same time.

---

## Components

### Tab 1 and Tab 2 (client)

- **Purpose:**
  - _Beginner:_ Price Tracker, open twice on the same computer.
  - _Advanced:_ a public OAuth client. Both tabs run the same app on the same origin, so they share the
    browser's storage and the tokens in it.
- **Technologies:** any browser; oidc-client-ts.

### Shop Accounts (identity)

- **Purpose:**
  - _Beginner:_ the ticket desk that gives out wristbands and renewal cards.
  - _Advanced:_ the authorization server: issues, rotates and revokes tokens, and watches for reuse.
- **Technologies:** Keycloak, Auth0, Okta, Microsoft Entra ID, Amazon Cognito.

### Token records (database)

- **Purpose:**
  - _Beginner:_ the desk's notebook of renewal cards, with the used ones crossed out.
  - _Advanced:_ the issued refresh tokens, which sign-in each belongs to, and whether it's active, used
    or revoked.
- **Technologies:** PostgreSQL, Redis, any database.

### Orders API (service)

- **Purpose:**
  - _Beginner:_ the ride, where you show your wristband.
  - _Advanced:_ the resource server: accepts access tokens and never sees a refresh token.
- **Technologies:** any HTTP API with token validation.

### Attacker (service)

- **Purpose:**
  - _Beginner:_ someone with a secret copy of your card.
  - _Advanced:_ receives tokens copied by injected script and uses them from elsewhere.
- **Technologies:** anything that can send HTTP requests.

## Glossary (all terms used above)

Access token · Backend for Frontend (OAuth) · Idle timeout · Maximum lifetime · Proactive refresh · Race
condition · Refresh token · Refresh token rotation · Reuse detection · Sender-constrained token ·
Single-flight refresh · Token family · Token lifetime · Token revocation · Web Locks API

## Review

1. **Illustrative values:** the domains, the token names (`at_1`, `rt_1`, …), the clock times, "300
   requests a minute" and the five requests. The 10 minutes and 8 hours are RFC 10017's example.
   _Recommended._

2. **A new everyday picture:** a fun fair with a wristband (access token) and a renewal card (refresh
   token), instead of the hotel and front desk of the last modules. Two things you carry fit two tokens
   better. _Recommended._

3. **Both tabs share their tokens in browser storage.** That's what makes step 5 necessary, and it's also
   how the thief gets in at step 6; step 5 says so. _Recommended._

4. **Step 2 compares lifetimes** as two short "what if a thief had it?" moments, rather than a chart.
   _Recommended._

5. **Step 6 lets the thief go first,** because it's the more surprising order; Advanced says it works
   either way. _Recommended._

6. **Step 7 says plainly that rotation isn't enough** for a browser app, and recommends a BFF.
   _Recommended._

7. **The theft steps show no attack code,** only that a copy was made. _Recommended._

8. **Not covered** (one line each at most): DPoP and mutual TLS details, cookie settings, JWT internals,
   `offline_access`, silent sign-in with iframes, device flow. _Recommended._

9. **What the fact check changed or sharpened:**
   - **Tabs only share a refresh token through storage:** tokens kept in memory belong to one tab. The
     plan didn't say so; step 5 does.
   - **Rotation is openly called insufficient** in RFC 10017 §5.1.2, which names the "wait until it's
     closed" attack. That's step 7.
   - **A maximum lifetime _or_ an idle timeout** is what's required for browser apps (RFC 10017 §6.3.2.3),
     not both.
   - **The server _SHOULD_ also cancel access tokens** on revocation, if it supports that (RFC 7009 §2.1).
     Step 8 no longer says they always live on.
   - **A grace period for a reused token** isn't in the standards cited here, so it's described as some
     providers' own feature.

10. **Code examples use `text` and `http`,** in short lines that fit the panel. _Recommended._
