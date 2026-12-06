# Module script: OAuth 2.0, letting an app act for you without your password

- **Status:** Approved 2026-12-06 (Phase 7, checkpoint 1) with all ten review items; built and
  approved at checkpoint 2 (2026-12-06).
- **Plan approved** 2026-12-06 with all seven recommendations:
  - a third-party **Price Tracker** web app that reads a shopper's order history from the shop;
  - five parts: the Price Tracker page, Shop Accounts (`identity`), the Orders API, the Price
    Tracker BFF (chapter 3) and the attacker's server (scenarios only);
  - the BFF pattern recommended;
  - scenarios "A stolen authorization code" (from step 4) and "Token in localStorage meets XSS"
    (from step 7);
  - OpenID Connect, ID tokens, JWT internals and DPoP/mTLS get one line each (their own modules);
  - real computed PKCE values;
  - the branch made from `main` after the Service Worker Cache merge.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It's the first module in Security Architecture. It prepares OpenID Connect, JWT, Access Tokens
  and Refresh Tokens, Session and Cookie Authentication, and XSS. It links back to Backend for
  Frontend (category 7), whose BFF is a different job (shaping data for one front end) from the
  OAuth BFF here (holding tokens).
- **Fact check, done before the plan (2026-12-06)** against the saved texts in
  `.playwright-mcp/oauth-facts/`:
  - **RFC 6749**, The OAuth 2.0 Authorization Framework (roles §1.1, the code flow §4.1, token
    responses §5.1–5.2, refreshing §6);
  - **RFC 7636**, PKCE (§4.1–4.6, and the Appendix B test vector);
  - **RFC 9700**, OAuth 2.0 Security Best Current Practice (BCP 240) (§2.1–2.4, §4.5, §4.7,
    §4.8, §4.14);
  - **RFC 10017**, OAuth 2.0 for Browser-Based Applications (BCP 212, August 2026) (§5, §6.1,
    §6.3.2.3, §7.1, §8);
  - **RFC 6750**, Bearer Token Usage (§2.1, §3.1, §5.3), fetched after checkpoint 1 approval;
  - **OAuth 2.1**, draft-ietf-oauth-v2-1-17 (access token validation §5.2, differences from
    OAuth 2.0 §10).

  Values that aren't from a source are _illustrative_ (Review 1). What the check changed or
  sharpened is in Review 9.

- **Changes made while building:**
  - **Camera:** every step frames the whole scene; parts a step doesn't use stay dimmed.
  - **Layout:** the BFF moved from the centre to `[2, 0, 0]`, so the attacker's wire in the
    scenarios no longer runs through its (dimmed) label.
  - **Timing:** steps play in about 4–9 seconds at 1× (computed from the beats); steps 7 and 8
    (calls through the BFF) are the longest, at 8.6 s.
  - **Badges that are replaced or cleared:** in step 1 "401 · no token" becomes "resource server ·
    your orders"; in step 2 "redirect_uri exact match ✓" becomes "code_challenge saved (S256)";
    in step 4 "state matches ✓" becomes "code · one use, short-lived"; in step 8 "401 ·
    invalid_token (expired)" clears when the retry succeeds, and "rt_1 used up → rt_2 issued"
    becomes "refresh ends at 8 h, no later".
  - **Step 7's BFF** uses its own callback (`/bff/callback`) and client credentials
    (`Authorization: Basic …`) in the token request; the step text says the redirects are
    skipped.
  - **Scenarios:** each scenario step has an everyday example too, like the main path.
  - **Sinhala badges** are kept short to fit the 32-character limit ("verifier ළඟ · challenge
    ගියා", "verifier නැහැ · invalid_grant").

---

## Learning objectives

After this module, the learner can:

1. Explain the problem OAuth solves (an app acting for you without your password) and name the
   four roles: resource owner, client, authorization server and resource server.
2. Walk through the authorization code flow with PKCE: the authorization request, login and
   consent, the redirect with a code, the token request, and the API call.
3. Explain what `state`, `redirect_uri` exact matching and PKCE each protect against.
4. Choose where a browser app keeps its tokens: a BFF, a token-mediating backend, or the browser
   itself, and what each leaves open to an XSS attack.
5. Explain access token expiry, refresh tokens, rotation and a maximum lifetime, and which old
   grants are gone.

## The running example

**Price Tracker** (`https://pricetracker.example`) is someone else's app. It wants to read your
order history from the shop to tell you when things you bought get cheaper. It must not see
your shop password, and it must not be able to order anything.

| Thing                  | Value (illustrative unless marked)                                       |
| ---------------------- | ------------------------------------------------------------------------ |
| Authorization server   | Shop Accounts, `https://accounts.shop.example`                           |
| Authorization endpoint | `https://accounts.shop.example/authorize`                                |
| Token endpoint         | `https://accounts.shop.example/token`                                    |
| Resource server        | Orders API, `https://api.shop.example/orders`                            |
| Client                 | `client_id=price-tracker` (registered with Shop Accounts)                |
| Redirect URI           | `https://pricetracker.example/callback` (registered exactly)             |
| Scope                  | `orders:read`                                                            |
| `state`                | `wZwQ6UWeUwb38kbsA5g_AA` (16 random bytes, base64url)                    |
| `code_verifier`        | `iyqwonIq4zyDwD1Oz9t11D1cZPHYkfoFJhW04-dXlCk` (**real**, 43 chars)       |
| `code_challenge`       | `ZcSWdvQgvMFZIMChtZcIFsJQHBStVl3Dy3abep3R-ks` (**real**, S256)           |
| Lifetimes              | access token 10 minutes, refresh token 8 hours (RFC 10017's own example) |

**The PKCE values are real,** computed with Node's `crypto` (32 random bytes → base64url gives
43 characters, inside RFC 7636 §4.1's 43–128):

```text
node -e "const c=require('crypto');
  const v=c.randomBytes(32).toString('base64url');
  const ch=c.createHash('sha256').update(v,'ascii').digest('base64url');
  console.log(v, ch)"
```

The same command gives `E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM` for RFC 7636 Appendix B's
verifier `dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk`, matching the RFC.

**Illustrative values** (Review 1): the domains, `client_id`, `state`, the authorization code
`SplxlOBeZQQYbYS6WxSbIA` (RFC 6749's own example code), tokens shortened to `at_…` and `rt_…`,
the 12 orders, and the attacker's domain `evil.example`. Playback compresses time, and badges
show the real values.

## The scene

| Part               | Shape    | Label              | Role                                                     |
| ------------------ | -------- | ------------------ | -------------------------------------------------------- |
| Price Tracker page | client   | Price Tracker page | The app in your browser: the OAuth client in chapter 2   |
| Shop Accounts      | identity | Shop Accounts      | The authorization server: login, consent, tokens         |
| Orders API         | service  | Orders API         | The resource server: your orders                         |
| Price Tracker BFF  | service  | Price Tracker BFF  | Chapter 3: the confidential client that keeps the tokens |
| Attacker's server  | service  | Attacker's server  | Scenarios only                                           |

**Wires:** the page → Shop Accounts (redirects and the token request) and the page → Orders API
are always drawn. The BFF's wires (page → BFF, BFF → Shop Accounts, BFF → Orders API) are drawn
only in chapter 3, and the attacker's (page → attacker, attacker → Shop Accounts, attacker →
Orders API) only in the scenarios.

**The resource owner is you,** the shopper at the browser; there's no separate part for a person
(Review 2).

**Redirects are drawn as page ↔ Shop Accounts trips** (Review 3): in reality the page navigates
the whole tab to Shop Accounts and Shop Accounts redirects it back.

**Layout** (look-dev screenshots: `.playwright-mcp/oauth/look-dark-end.png`,
`look-light-end.png`, every wire drawn; `look-dark-xss-wires.png`, `look-light-xss-wires.png`,
the scenario wires only): the page on the left, Shop Accounts at the back, the BFF in the
middle, the Orders API in front (label below) and the attacker's server back right. The page's
wires fan out to the three servers. No labels or badges overlap in either theme.

**No engine change and no new shapes:** packets, statuses, badges and hidden wires.

---

## Chapter 1: Why OAuth

### Step 1. Delegation, not passwords

**Scene:** the Price Tracker page asks the Orders API for your orders with nothing to prove it
may: the API answers `401` ("401 · no token"). Then each part shows its role: the page "client
· wants orders:read", Shop Accounts "authorization server", the Orders API "resource server ·
your orders".

#### Beginner

> Price Tracker wants to look at your shop orders. It could ask for your shop password, but then
> it could do anything you can, like buy things or change your address. Instead, the shop gives
> Price Tracker a special pass that only lets it look at your orders, and you can take the pass
> back any time.

> **Like in real life:** a valet key. It starts the car and opens the door, but not the boot or
> the glovebox, and it isn't your house key.

#### Advanced

> - **OAuth 2.0 is delegated authorization:** a client gets limited access to a protected
>   resource on behalf of its owner, without the owner's credentials. Sharing passwords gives
>   full, unrevokable access and trains users to type passwords into other sites.
> - **The four roles** (RFC 6749 §1.1): the **resource owner** (you), the **client** (Price
>   Tracker), the **authorization server** (Shop Accounts: authenticates you, asks for consent,
>   issues tokens) and the **resource server** (the Orders API: accepts access tokens).
> - **Scope** names what's being asked for: `orders:read`, not `orders:write`. RFC 9700 §2.3:
>   tokens SHOULD carry the least privilege needed.
> - **OAuth is about access, not about who you are.** Logging in with an identity on top of it
>   is OpenID Connect (its own module).
> - **Not every app needs it.** RFC 10017 §7.1: a first-party app on one domain can often use a
>   plain session cookie; OAuth was made for third-party and federated access.

> **Example:**
>
> ```http
> GET /orders HTTP/1.1
> Host: api.shop.example
>
> HTTP/1.1 401 Unauthorized
> WWW-Authenticate: Bearer
> ```

**Terms:** OAuth 2.0 · Resource owner · Client · Authorization server · Resource server · Scope

---

## Chapter 2: Authorization code with PKCE

### Step 2. Off to Shop Accounts

**Scene:** the page makes a secret `code_verifier`, keeps it, and hashes it into a
`code_challenge` ("verifier kept · challenge sent"). It sends the tab to Shop Accounts'
`/authorize` with the request below. Shop Accounts finds the `redirect_uri` registered exactly
("redirect_uri exact match ✓") and stores the challenge with the request ("code_challenge
saved (S256)").

#### Beginner

> Price Tracker sends you to the shop's own front desk to ask for the pass. It writes down a
> secret word and keeps it, and gives the desk only a scrambled version of it. Later, only
> whoever knows the real secret word can collect the pass.

> **Like in real life:** a cloakroom where you keep half of a torn ticket; only the matching half
> gets the coat back.

#### Advanced

> - **The authorization request** (RFC 6749 §4.1.1, RFC 7636 §4.3) is a browser navigation, so
>   you log in on Shop Accounts' own page, never on Price Tracker's:
>   - `response_type=code`: ask for a code, not a token;
>   - `client_id`, `redirect_uri`, `scope`;
>   - `state`: a one-time random value bound to this browser, checked on the way back;
>   - `code_challenge` and `code_challenge_method=S256`.
> - **PKCE** (RFC 7636): the client makes a random `code_verifier` of 43–128 characters (§4.1)
>   and sends `BASE64URL(SHA256(ASCII(code_verifier)))` as the challenge (§4.2). RFC 9700
>   §2.1.1: public clients MUST use PKCE, and S256 is the only method that doesn't expose the
>   verifier; OAuth 2.1 removes `plain`.
> - **Exact matching:** RFC 9700 §2.1: authorization servers MUST compare redirect URIs by exact
>   string match (localhost ports for native apps aside). Wildcards and prefixes have leaked
>   codes to attacker-controlled pages.

> **Example:**
>
> ```http
> GET /authorize?response_type=code
>     &client_id=price-tracker
>     &redirect_uri=https%3A%2F%2Fpricetracker.example%2Fcallback
>     &scope=orders%3Aread
>     &state=wZwQ6UWeUwb38kbsA5g_AA
>     &code_challenge=ZcSWdvQgvMFZIMChtZcIFsJQHBStVl3Dy3abep3R-ks
>     &code_challenge_method=S256 HTTP/1.1
> Host: accounts.shop.example
> ```

**Terms:** Authorization code flow · PKCE · Code verifier · Code challenge · Redirect URI ·
State

### Step 3. Log in and say yes

**Scene:** Shop Accounts works: you log in on its page and see "Price Tracker wants to: read
your orders". You allow it ("login ✓ · allow orders:read").

#### Beginner

> At the shop's front desk, you show who you are. The desk asks: “Price Tracker wants to look at
> your orders. Is that OK?” You say yes. Price Tracker never saw your password.

> **Like in real life:** the bank asks you, not the shop, before it lets the shop take money.

#### Advanced

> - **Authentication happens only at the authorization server.** How (password, passkey,
>   multi-factor) is Shop Accounts' business; the client never sees credentials. That's why the
>   password grant is gone (step 8).
> - **Consent** shows the client's name and the requested scopes. The server may grant fewer
>   scopes than asked; the token response then lists the granted `scope` (RFC 6749 §5.1).
> - **Remembered consent:** many servers skip the screen next time for the same client and
>   scopes, so the flow can finish in one quick redirect.

> **Example:**
>
> ```text
> Price Tracker (pricetracker.example) wants to:
>   ✓ Read your order history          orders:read
> [ Deny ]  [ Allow ]
> ```

**Terms:** Consent

### Step 4. The code comes back

**Scene:** Shop Accounts redirects the tab to the registered `redirect_uri` with a code and the
same `state`. The page compares `state` with the one it saved ("state matches ✓") and holds the
code ("code · one use, short-lived").

#### Beginner

> The desk sends you back to Price Tracker with a small claim ticket. Price Tracker first checks
> the ticket comes from the visit it started, not from someone else. The ticket alone isn't the
> pass yet, and it stops working very soon.

> **Like in real life:** a coat-check ticket that's only good tonight, and only with your half.

#### Advanced

> - **The authorization response** (RFC 6749 §4.1.2) goes to the exact `redirect_uri`, with
>   `code` and the unchanged `state`.
> - **The code is short-lived and single-use:** it MUST expire shortly (a maximum of 10 minutes
>   is RECOMMENDED) and the client MUST NOT use it twice.
> - **CSRF:** clients MUST stop an attacker from feeding their own code into your session (RFC
>   9700 §2.1). A one-time `state` bound to the browser does it; PKCE does it too, if the client
>   has made sure the server supports PKCE (§4.7.1). Keeping `state` is still common, and it can
>   carry where to go back to in the app.
> - **The code travels in a URL,** which is why it's useless on its own (scenario "A stolen
>   authorization code").

> **Example:**
>
> ```http
> HTTP/1.1 302 Found
> Location: https://pricetracker.example/callback?code=SplxlOBeZQQYbYS6WxSbIA&state=wZwQ6UWeUwb38kbsA5g_AA
> ```

**Terms:** Authorization code · CSRF (in OAuth)

### Step 5. Swap the code for tokens

**Scene:** the page sends `POST /token` with the code and its secret `code_verifier`. Shop
Accounts hashes the verifier and compares it with the challenge from step 2 ("SHA-256(verifier)
= challenge ✓"), then answers with tokens ("access 10 min · refresh 8 h").

#### Beginner

> Price Tracker goes back to the desk with the claim ticket and the secret word it kept. The desk
> scrambles the secret word the same way and checks it matches the scrambled one from before.
> It does, so Price Tracker gets the pass, plus a second ticket for getting a new pass later.

> **Like in real life:** a parcel locker: the text message tells you which locker, but only the
> PIN opens it.

#### Advanced

> - **The token request** (RFC 6749 §4.1.3, RFC 7636 §4.5) is a back-channel `POST` with
>   `grant_type=authorization_code`, the `code`, `client_id`, the `redirect_uri` (required in
>   OAuth 2.0 if it was in the authorization request; OAuth 2.1 drops it, §10.2) and the
>   `code_verifier`.
> - **The server checks** `BASE64URL-ENCODE(SHA256(ASCII(code_verifier))) == code_challenge`;
>   if not, it MUST answer `invalid_grant` (RFC 7636 §4.6). It also MUST NOT accept a verifier
>   for a code that had no challenge, so PKCE can't be switched off (RFC 9700 §4.8).
> - **A public client** (code in a browser) can't keep a secret, so it has no client
>   authentication; PKCE is what ties the code to it. A **confidential client** (a server, like
>   the BFF in step 7) also authenticates itself.
> - **The response** (RFC 6749 §5.1): `access_token`, `token_type` (`Bearer`), `expires_in`, and
>   optionally `refresh_token` and `scope`. It's sent with `Cache-Control: no-store`.

> **Example:**
>
> ```http
> POST /token HTTP/1.1
> Host: accounts.shop.example
> Content-Type: application/x-www-form-urlencoded
>
> grant_type=authorization_code&code=SplxlOBeZQQYbYS6WxSbIA
> &client_id=price-tracker
> &redirect_uri=https%3A%2F%2Fpricetracker.example%2Fcallback
> &code_verifier=iyqwonIq4zyDwD1Oz9t11D1cZPHYkfoFJhW04-dXlCk
>
> HTTP/1.1 200 OK
> Content-Type: application/json
> Cache-Control: no-store
>
> {"access_token": "at_8Qm…", "token_type": "Bearer", "expires_in": 600,
>  "refresh_token": "rt_1…", "scope": "orders:read"}
> ```

**Terms:** Token endpoint · Access token · Refresh token · Public client · Confidential client

### Step 6. Call the API with the token

**Scene:** the page calls `GET /orders` with `Authorization: Bearer at_8Qm…`. The Orders API
checks the token: not expired, meant for this API, with the scope `orders:read` ("orders:read ·
audience ✓"). It answers with 12 orders.

#### Beginner

> Price Tracker shows the pass at the orders counter. The counter checks the pass is real, still
> valid, made for this counter, and allows looking at orders. It is, so Price Tracker gets your
> order list. It still can't buy anything.

> **Like in real life:** a wristband at a festival gets you into the area it's for, and only
> until it expires.

#### Advanced

> - **Bearer tokens** go in the `Authorization` header (RFC 6750 §2.1). Whoever holds one can
>   use it, so it must be kept secret. They SHOULD NOT go in page URLs (§5.3), and OAuth 2.1
>   drops the query-string option altogether.
> - **The resource server MUST check** that the token hasn't expired and was issued with the
>   right scope for this resource (OAuth 2.1 §5.2). It checks it either by asking the
>   authorization server (introspection, RFC 7662) or by verifying a signed, self-contained
>   token such as a JWT (RFC 9068; JWT internals are their own module).
> - **Audience:** RFC 9700 §2.3: tokens SHOULD be restricted to one API, and the API MUST refuse
>   tokens that weren't meant for it, so a token leaked from another API can't be replayed here.
> - **Errors** (RFC 6750 §3.1): `invalid_token` → `401` (expired, revoked, bad), and
>   `insufficient_scope` → `403`.
> - **Sender-constrained tokens** (DPoP, mutual TLS) bind a token to a key the client holds, so
>   a stolen one is useless; RFC 9700 §2.2.1 says they SHOULD be used (their own topic).

> **Example:**
>
> ```http
> GET /orders HTTP/1.1
> Host: api.shop.example
> Authorization: Bearer at_8Qm…
>
> HTTP/1.1 200 OK
> Content-Type: application/json
>
> {"orders": [{"id": 1042, "item": "Kettle", "price": 4999}, …]}
> ```

**Terms:** Bearer token · Audience

---

## Chapter 3: In the browser

### Step 7. Where the tokens live

**Scene:** Price Tracker adds a BFF on its own domain. The BFF runs the code flow from chapter 2
as a confidential client: it swaps the code at Shop Accounts with its own client secret and PKCE,
and keeps the tokens ("tokens kept here"). The page gets only a session cookie ("only an
HttpOnly cookie"). When the page asks for orders, it calls the BFF with the cookie; the BFF adds
the access token and forwards the call to the Orders API.

#### Beginner

> Instead of carrying the pass in its pocket, where a pickpocket could take it, Price Tracker
> leaves it with its own guard at home. The page only gets a wristband that the guard
> recognises. When the page wants your orders, it asks the guard, and the guard shows the pass.

> **Like in real life:** a hotel keeps your passport in the safe and gives you a room card
> instead.

#### Advanced

> - **RFC 10017 §6 ranks three patterns, in decreasing order of security:**
>   1. **Backend for Frontend (BFF):** a backend is the confidential client, keeps the tokens
>      and forwards every API call; the browser never sees a token.
>   2. **Token-mediating backend:** a backend gets the tokens but hands the access token to the
>      browser, which calls APIs directly.
>   3. **Browser-based client:** everything happens in the browser (chapter 2).
> - **The BFF's cookie** (§6.1.3.2): `Secure` and `HttpOnly` MUST be set; `SameSite=Strict`,
>   `Path=/` and a `__Host-Http-` name SHOULD be. `HttpOnly` means no script, including an
>   injected one, can read it.
> - **What it doesn't stop:** injected script can still make requests through the page while
>   it's open, and the BFF will add the token to them (§5.1.4). It can't take the tokens away
>   and use them later from elsewhere.
> - **Same name, different job:** the Backend for Frontend module's BFF shapes data for one
>   front end; this BFF exists to hold OAuth tokens. One backend can do both.
> - **OpenID Connect** fits on top: with `scope=openid` the BFF also gets an ID token telling it
>   who logged in (§6.1.2.4; its own module).

> **Example:**
>
> ```http
> HTTP/1.1 302 Found
> Location: /
> Set-Cookie: __Host-Http-session=6f1c…; Secure; HttpOnly; SameSite=Strict; Path=/
>
> GET /bff/orders HTTP/1.1
> Host: pricetracker.example
> Cookie: __Host-Http-session=6f1c…
> ```

**Terms:** Backend for Frontend (OAuth) · Token-mediating backend · HttpOnly cookie

### Step 8. Expiry and refresh

**Scene:** ten minutes later the access token has expired: the Orders API answers `401` ("401 ·
invalid_token (expired)"). The BFF sends its refresh token to Shop Accounts and gets a new access
token and a new refresh token; the old one is now used up ("rt_1 used up → rt_2 issued"). The
retry succeeds. Shop Accounts shows the limit ("refresh ends at 8 h, no later").

#### Beginner

> The pass only works for a short time, so a stolen one isn't worth much. When it runs out, the
> guard uses the second ticket to get a new pass, and gets a new ticket too, because each ticket
> only works once. After a whole day, even the tickets stop, and you'll be asked again.

> **Like in real life:** a day ticket at the pool: you can go in and out with a new stamp each
> time, but it ends at closing time.

#### Advanced

> - **Refreshing** (RFC 6749 §6): `grant_type=refresh_token` at the token endpoint. The BFF is a
>   confidential client, so it also authenticates itself (RFC 10017 §6.1.2.2).
> - **Public clients** (a browser-based client) need more, because their refresh tokens are
>   bearer tokens a script could steal. The authorization server (RFC 9700 §2.2.2, RFC 10017
>   §6.3.2.3):
>   - MUST rotate refresh tokens on each use, or sender-constrain them. With rotation, if both
>     the attacker and the app use the same token, the server sees the reuse and revokes the
>     whole chain (RFC 9700 §4.14.2);
>   - MUST set a maximum lifetime, or an idle expiry;
>   - MUST NOT let rotation stretch that lifetime: with 10-minute access tokens and an 8-hour
>     refresh token, the second refresh token lasts 7 h 50 min, and after 8 hours the user logs
>     in again.
> - **What's gone:** the implicit grant (tokens straight in the redirect URL) SHOULD NOT be used
>   and the password grant MUST NOT be (RFC 9700 §2.1.2, §2.4); OAuth 2.1 omits both and makes
>   PKCE the default (§10).

> **Example:**
>
> ```http
> POST /token HTTP/1.1
> Host: accounts.shop.example
> Authorization: Basic cHJpY2UtdHJhY2tlci1iZmY6…
> Content-Type: application/x-www-form-urlencoded
>
> grant_type=refresh_token&refresh_token=rt_1…
>
> HTTP/1.1 200 OK
> Cache-Control: no-store
>
> {"access_token": "at_Zp2…", "token_type": "Bearer", "expires_in": 600,
>  "refresh_token": "rt_2…"}
> ```

**Terms:** Token expiry · Refresh token rotation · Implicit grant · Password grant

---

## Scenarios

### A stolen authorization code (branches from step 4)

This scenario has one step.

1. **Redeemed without the verifier.**
   - _Scene:_ the code from step 4 leaks: it's in a URL, so browser history, a log or a
     `Referer` header can expose it ("code leaked"). The attacker's server sends it to `POST
/token` with Price Tracker's public `client_id`, but without the `code_verifier`, which
     never left the page. Shop Accounts refuses (error tone, "no code_verifier · invalid_grant").
   - _Beginner:_ Someone picks up the claim ticket and tries to collect the pass. The desk asks
     for the secret word. They don't know it, so they get nothing.
   - _Advanced:_ A public client has no secret, so without PKCE a leaked code is enough to get
     tokens (RFC 9700 §4.5). The challenge from step 2 binds the code to whoever holds the
     verifier; the server MUST require it (RFC 9700 §2.1.1) and answers `400` with
     `invalid_grant` (RFC 7636 §4.6, RFC 6749 §5.2). RFC 9700 §4.2–4.3 lists how codes leak.

### Token in localStorage meets XSS (branches from step 7)

This scenario has one step.

1. **The token leaves the browser.**
   - _Scene:_ a browser-based version of Price Tracker keeps its tokens in `localStorage`. An
     injected script runs in the page (error tone, "script read localStorage"), sends the access
     and refresh tokens to the attacker's server, which calls the Orders API with them and gets
     your orders ("stolen token · 200 OK"). The API can't tell it isn't Price Tracker.
   - _Beginner:_ The pass was in the page's pocket, and a pickpocket got into the page. Now the
     thief uses the pass from their own home, and keeps renewing it with the ticket.
   - _Advanced:_ Injected script has the same rights as the app's own code, and `localStorage` is
     readable by any script on the origin (RFC 10017 §5, §8.5). A stolen refresh token keeps
     working until it expires or the server spots reuse (§5.2.1). With the BFF there's no token
     in the browser to take. The script can still call the BFF through the page while it's open
     (§5.1.4), so preventing XSS (output encoding, CSP) still matters.

---

## Components

### Price Tracker page (client)

- **Purpose:**
  - _Beginner:_ the Price Tracker app, open in your browser.
  - _Advanced:_ a browser app. In chapter 2 it's the OAuth client itself (a public client); in
    chapter 3 it's the front end of a BFF and holds only a session cookie.
- **Technologies:** any browser; libraries such as oidc-client-ts for browser-based clients.

### Shop Accounts (identity)

- **Purpose:**
  - _Beginner:_ the shop's front desk, where you show who you are and give permission.
  - _Advanced:_ the authorization server: the authorization and token endpoints, login, consent,
    PKCE checks, token issuing, refresh token rotation.
- **Technologies:** Keycloak, Auth0, Okta, Microsoft Entra ID, Amazon Cognito, Spring
  Authorization Server, Duende IdentityServer.

### Orders API (service)

- **Purpose:**
  - _Beginner:_ the counter that has your order list and checks the pass.
  - _Advanced:_ the resource server: validates the access token (expiry, audience, scope) on
    every request.
- **Technologies:** any HTTP API with a token-validation middleware (introspection or JWT
  verification).

### Price Tracker BFF (service)

- **Purpose:**
  - _Beginner:_ Price Tracker's own guard, who keeps the pass safe at home.
  - _Advanced:_ a confidential OAuth client on the app's own domain: runs the code flow, keeps
    the tokens in a session, sets an `HttpOnly` cookie, and forwards API calls with the access
    token.
- **Technologies:** a small server (Node, .NET, Java), or a ready-made BFF such as Duende.BFF;
  frameworks such as Auth.js / NextAuth keep tokens on the server side.

### Attacker's server (service)

- **Purpose:**
  - _Beginner:_ a thief's hideout, where stolen tickets and passes are sent.
  - _Advanced:_ the attacker's own machine, which tries to redeem a leaked code or replay
    stolen tokens from outside your browser.
- **Technologies:** anything that can send HTTP requests.

## Glossary (all terms used above)

Access token · Audience · Authorization code · Authorization code flow · Authorization server ·
Backend for Frontend (OAuth) · Bearer token · Client · Code challenge · Code verifier ·
Confidential client · Consent · CSRF (in OAuth) · HttpOnly cookie · Implicit grant · OAuth 2.0 ·
Password grant · PKCE · Public client · Redirect URI · Refresh token · Refresh token rotation ·
Resource owner · Resource server · Scope · State · Token endpoint · Token expiry ·
Token-mediating backend

## Review

1. **Illustrative values:** the domains, `client_id`, `state`, the code (RFC 6749's example),
   the shortened tokens, the 12 orders and the attacker's domain. The PKCE verifier and
   challenge are real and computed by the recorded command. The 10-minute and 8-hour lifetimes
   are RFC 10017's own example. _Recommended._

2. **No part for the resource owner:** you, the shopper, are the person at the browser. Step 1's
   text names you as the resource owner; a fifth "person" part would add a wire that carries
   nothing. _Recommended._

3. **Redirects drawn as page ↔ Shop Accounts trips:** steps 2–4 show the authorization request,
   the login and the redirect back as packets on one wire, though really the whole tab navigates
   there and back. The step text says so. _Recommended._

4. **Step 7 shortens the BFF's code flow:** it shows only the BFF's token request (code, PKCE
   and client secret) and the tokens coming back, not the redirects through the browser again
   (they're the same as chapter 2, now ending at the BFF). _Recommended._

5. **Step 8 refreshes through the BFF,** the recommended pattern, and the Advanced text gives
   the stricter rules for browser-based (public) clients: rotation or sender-constraining, a
   maximum lifetime, no stretching. _Recommended._ Alternative: show the refresh from the browser
   to make rotation's MUST visible, but that contradicts step 7's advice.

6. **`state` kept alongside PKCE:** RFC 9700 lets PKCE replace `state` for CSRF if the server
   supports PKCE; step 4 says so, but the example keeps `state` (common practice, and it carries
   app state). _Recommended._

7. **The XSS scenario is honest about the BFF:** it says the BFF removes token theft, not every
   effect of XSS (RFC 10017 §5.1.4). _Recommended._

8. **Not covered** (one line each at most): OpenID Connect and ID tokens, JWT internals, DPoP and
   mutual TLS, the client credentials and device grants, native apps, token introspection and
   revocation endpoints, PAR, mix-up attacks. _Recommended._

9. **What the fact check changed or sharpened:**
   - **RFC 10017 is now an RFC** (BCP 212, August 2026), not a draft; it's cited by section.
   - **It ranks the token-mediating backend in the middle,** and a single-domain first-party app
     may not need OAuth at all (§7.1), in step 1.
   - **The OAuth 2.0 token request still carries `redirect_uri`** when the authorization request
     had one (RFC 6749 §4.1.3); OAuth 2.1 removes it. Step 5's example keeps it and says so.
   - **PKCE downgrade:** a verifier for a code without a challenge MUST be refused (RFC 9700
     §4.8), in step 5.
   - **Rotation must not extend a refresh token's lifetime** (RFC 10017 §6.3.2.3), in step 8.
   - **Bearer header and error codes** were first cited from OAuth 2.1 §5; after approval
     RFC 6750 was fetched and agrees (§2.1, §3.1, §5.3), and step 6 now cites it.

10. **Code examples use the `http` label,** and `text` for the consent screen and the command.
    _Recommended._
