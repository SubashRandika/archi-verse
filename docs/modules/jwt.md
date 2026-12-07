# Module script: JWT, a token that carries its own proof

- **Status:** Approved 2026-12-07 (Phase 7, checkpoint 1) with all ten review items; built and
  approved at checkpoint 2 (2026-12-07).
- **Plan approved** 2026-12-07 with all seven recommendations:
  - the Price Tracker story continues, with an **access token that is a JWT**;
  - seven parts: the Price Tracker server, Shop Accounts, the Orders API, the token's header,
    payload and signature as three documents, and an attacker (scenarios only);
  - a real token, signed with ES256 by a throwaway key that is never saved;
  - HS256 compared with RS256 and ES256 in step 4, key pairs recommended when several services
    check tokens;
  - scenarios "alg: none" (from step 5) and "A guessable secret" (from step 4);
  - JWE, DPoP, refresh tokens and cookie storage get one line each at most;
  - the shorter browser test set, as long as the module is content only.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It follows OpenID Connect, whose ID token was shown already decoded, and prepares Access Tokens
  and Refresh Tokens, and Session and Cookie Authentication.
- **Fact check (2026-12-07)** against the saved texts in `.playwright-mcp/jwt-facts/`:
  - **RFC 7519**, JSON Web Token (overview §3, claims §4.1, validation §7.2, trust §11.1, privacy
    §12);
  - **RFC 7515**, JSON Web Signature (`kid` §4.1.4, validation §5.2);
  - **RFC 7518**, JSON Web Algorithms (HMAC §3.2, ECDSA §3.4, `none` §3.6);
  - **RFC 8725**, JWT Best Current Practices (§2.1, §2.2, §3.1, §3.2, §3.5, §3.8, §3.9, §3.11);
  - **RFC 9068**, JWT Profile for OAuth 2.0 Access Tokens (§2.1, §2.2, §4, §6);
  - from earlier modules: OpenID Connect Core §10.1.1 (key rotation) and the OAuth 2.1 draft (§1.4,
    §7.1.3.5).

  RFC 7517 (JSON Web Key) was also saved; nothing in it needed checking beyond `kid`. Values that
  aren't from a source are _illustrative_ (Review 1). What the check changed is in Review 9.

- **Changes made while building:**
  - **Camera:** every step frames the whole scene; parts a step doesn't use stay dimmed.
  - **Timing:** steps play in about 5–10 seconds at 1× (computed from the beats); step 5 is the
    longest, at 10.0 s.
  - **Real tokens, tested:** `jwt.test.ts` checks that the JWT on screen verifies with its public
    key, that the edited one doesn't, and that the scenarios' forged tokens are what they say.
  - **Step 3** lights only the three documents.
  - **Step 7** also shows the header's key changing ("kid 2027-01", then "kid 2026-12").
  - **"alg: none"** cancels an order (`POST /orders/1042/cancel`), because the forged payload says
    `orders:write`.
  - **List headings** carry no closing punctuation, because the panel adds a colon after each one;
    a few sentences were reworded to read well after it.
  - **Examples** are stacked to fit the panel's width, and the whole token is broken into lines.
  - **Badges that are replaced or cleared:** in steps 1, 6, 7 and 8, and the first half of step 5,
    each badge on the Orders API replaces the one before.
  - **Sinhala badges** on the three documents are kept short so that neighbours don't touch.

---

## Learning objectives

After this module, the learner can:

1. Explain why an API can trust a JWT without asking the server that issued it, and what it would
   do with an opaque token instead.
2. Name a JWT's three parts, decode the first two, and say why nothing secret belongs in them.
3. Explain how a signature is made and checked, and choose between a shared secret and a key pair.
4. List what an API must check before trusting a JWT: algorithm, signature, `typ`, `iss`, `aud`,
   `exp`.
5. Explain how signing keys are changed, why a JWT is hard to revoke, and what to do about it.

## The running example

Price Tracker calls the Orders API for Ana, as in the OAuth 2.0 module. Shop Accounts now issues
its access tokens as JWTs, following RFC 9068.

| Thing         | Value (illustrative unless marked)                                         |
| ------------- | -------------------------------------------------------------------------- |
| Issuer        | Shop Accounts, `https://accounts.shop.example`                             |
| Audience      | Orders API, `https://api.shop.example`                                     |
| Client        | `price-tracker`                                                            |
| The shopper   | Ana, `sub` = `24400320` (as in the OpenID Connect module)                  |
| Scope         | `orders:read`                                                              |
| Times         | issued `1796637600` (2026-12-07 10:00 UTC), expires 10 minutes later       |
| Signing key   | `kid` `2026-12`, ES256 (a P-256 key pair); the next one is `kid` `2027-01` |
| The signature | 86 characters (**real**: 64 bytes, base64url)                              |
| Whole token   | 414 characters (**real**)                                                  |

**The token is real.** It was signed once with Node's `crypto`; the private key was never written
down. Anyone can check it with the public key below.

```text
eyJ0eXAiOiJhdCtqd3QiLCJhbGciOiJFUzI1NiIsImtpZCI6IjIwMjYtMTIifQ
.
eyJpc3MiOiJodHRwczovL2FjY291bnRzLnNob3AuZXhhbXBsZSIsInN1YiI6IjI0NDAwMzIwIiwiYXVkIjoiaHR0cHM6
Ly9hcGkuc2hvcC5leGFtcGxlIiwiY2xpZW50X2lkIjoicHJpY2UtdHJhY2tlciIsInNjb3BlIjoib3JkZXJzOnJlYWQi
LCJpYXQiOjE3OTY2Mzc2MDAsImV4cCI6MTc5NjYzODIwMCwianRpIjoiNWYxYzBhN2JlMmQ5NGMzZiJ9
.
xlLUguup4ScjoQJ5AdN78UHuNVrzPUZQHggw3yaqTqUxE6tCHl80pQq7oLOr44u7TMANqW8asByH7Bx2av9F3Q
```

```json
{ "typ": "at+jwt", "alg": "ES256", "kid": "2026-12" }
{
  "iss": "https://accounts.shop.example",
  "sub": "24400320",
  "aud": "https://api.shop.example",
  "client_id": "price-tracker",
  "scope": "orders:read",
  "iat": 1796637600,
  "exp": 1796638200,
  "jti": "5f1c0a7be2d94c3f"
}
```

The public key: `{"kty":"EC","crv":"P-256","kid":"2026-12","use":"sig","alg":"ES256",`
`"x":"tPZg2lYCu2CxlDS7zEyFXeKy5jw6rKv8apSaB1ExOLs","y":"ElZzL_4B6Hw-Ef0rs4G0srd7jFBxReYHfTVSu_OZQ14"}`

Checked with Node: the token verifies, and the same token with `orders:read` changed to
`orders:write` doesn't.

## The scene

| Part                 | Shape    | Label                | Role                                     |
| -------------------- | -------- | -------------------- | ---------------------------------------- |
| Price Tracker server | service  | Price Tracker server | The OAuth client: carries the token      |
| Shop Accounts        | identity | Shop Accounts        | The issuer: signs tokens, publishes keys |
| Orders API           | service  | Orders API           | The resource server: checks the token    |
| Header               | document | Header               | Part 1 of the token: how it's signed     |
| Payload              | document | Payload              | Part 2 of the token: the claims          |
| Signature            | document | Signature            | Part 3 of the token: the proof           |
| Attacker             | service  | Attacker             | Scenarios only                           |

**Wires:** Price Tracker → Shop Accounts, Price Tracker → Orders API, and Header → Payload →
Signature (the dots that join the token's parts) are always drawn. Orders API → Shop Accounts
(steps 1, 5 and 7) and Attacker → Orders API (scenarios) are drawn only while a step uses them.

**The token opened up:** the three documents in front are the token the packets carry, not three
more servers. They light up when a step talks about that part.

**Layout** (look-dev screenshots: `.playwright-mcp/jwt/look-dark-end.png`, `look-light-end.png`,
every wire drawn and a long badge on every part): Price Tracker on the left, Shop Accounts at the
back, the Orders API on the right, the three documents in a row in front, the attacker front left.
No labels, badges or wires overlap in either theme.

**No engine change and no new shapes:** packets, statuses, badges and hidden wires.

---

## Chapter 1: What's inside

### Step 1. Ask, or read it yourself

**Scene:** Price Tracker calls the Orders API with an opaque token ("token: 8xLOxBtZp8 · ?"). The
API can't read it, so it asks Shop Accounts ("asks on every call") and then answers. Price Tracker
calls again with a JWT: the API checks it on the spot and answers, with no call to Shop Accounts
("checked here · no call").

#### Beginner

> Imagine a ticket with only a number on it. The person at the door has to phone the office every
> time: “Is number 8 allowed in?” Now imagine a ticket that says “Ana, orders, until ten past ten”
> with the office's stamp on it. The person at the door can just read it.

> **Like in real life:** a cloakroom tag means nothing without the cloakroom; a stamped train ticket
> can be checked by any inspector.

#### Advanced

> - **An opaque token** is only a reference. The API asks the authorization server what it means
>   (token introspection, RFC 7662): a network call, and a dependency, on each request or each
>   cache miss.
> - **A JWT carries the facts by value** (RFC 7519): claims as JSON, signed by the issuer. The API
>   checks it with the issuer's public key, which it already has.
> - **OAuth allows both** (OAuth 2.1 §1.4): an access token's format is between the authorization
>   server and the API. RFC 9068 defines the JWT format used here.
> - **The trade:** no call per request, but no way to ask “is it still good?” either (step 8).

> **Example:**
>
> ```text
>            opaque token            JWT
> size       short                   414 characters here
> check      ask Shop Accounts       verify the signature
> revoke     at once                 not until it expires
> ```

**Terms:** JWT · Opaque token · Token introspection

### Step 2. Three parts

**Scene:** Shop Accounts gives Price Tracker a token. It opens up in front: the header lights up
("alg ES256 · kid 2026-12"), then the payload ("sub 24400320 · orders:read"), then the signature
("64 bytes of proof").

#### Beginner

> The ticket has three pieces. The first says what kind of stamp it has. The second says who it's
> for and what they may do. The third is the stamp itself.

> **Like in real life:** a letter with a letterhead, the message, and a signature at the bottom.

#### Advanced

> - **Three base64url parts joined by dots** (RFC 7519 §3, RFC 7515): `header.payload.signature`.
>   Base64url is an encoding that's safe in URLs and headers.
> - **The header** says how it's signed: `alg`, `kid` (which key) and `typ` (`at+jwt` for an access
>   token, RFC 9068 §2.1).
> - **The payload** holds the claims. RFC 7519 §4.1 registers `iss`, `sub`, `aud`, `exp`, `nbf`,
>   `iat` and `jti`, all optional there; RFC 9068 §2.2 requires `iss`, `exp`, `aud`, `sub`,
>   `client_id`, `iat` and `jti` in an access token.
> - **The signature** covers the first two parts exactly as they're sent.
> - **Strictly,** this is a JWT in the JWS format. A JWT can also be encrypted (JWE), in five parts.

> **Example:**
>
> ```text
> eyJ0eXAiOiJhdCtqd3Qi…    {"typ":"at+jwt","alg":"ES256","kid":"2026-12"}
> .
> eyJpc3MiOiJodHRwczov…    {"iss":"https://accounts.shop.example","sub":"24400320",…}
> .
> xlLUguup4ScjoQJ5AdN7…    64 bytes, made with Shop Accounts' private key
> ```

**Terms:** Header · Payload · Signature · Base64url

### Step 3. Readable, not secret

**Scene:** Price Tracker holds the token. The header and payload turn amber, readable by anyone
("anyone can read this"); no key is used. The signature stays as it was ("proves, doesn't hide").

#### Beginner

> The stamp doesn't hide the writing. Anyone who finds the ticket can read it, like a postcard. So
> we never write secrets on it.

> **Like in real life:** a postcard with a wax seal: everyone can read it, but nobody can change it
> without breaking the seal.

#### Advanced

> - **Encoding isn't encryption.** Decoding needs no key: one line in any browser console.
> - **Leave private data out:** RFC 7519 §12 calls it the simplest way to avoid privacy problems.
>   No passwords, card numbers or internal notes.
> - **Clients don't read access tokens.** RFC 9068 §6: the client MUST NOT inspect an access token,
>   because its format may change at any time. A front end that wants a name to show uses the ID
>   token's claims, or an API.
> - **Decoding isn't checking.** A front end may decode its own ID token to show a name, but hiding
>   a button isn't security: only the API's check counts.

> **Example:**
>
> ```text
> > const payload = token.split(".")[1]
> > atob(payload.replaceAll("-", "+").replaceAll("_", "/"))
> '{"iss":"https://accounts.shop.example","sub":"24400320",…,"scope":"orders:read",…}'
> ```

**Terms:** Encoding · Encryption

---

## Chapter 2: Trusting it

### Step 4. Signing

**Scene:** Shop Accounts takes the header and the payload (both light up), and works with its
private key ("private key · never leaves"). The signature lights up ("signed: ES256"), and the
finished token goes to Price Tracker.

#### Beginner

> The office has a special stamp that only it owns. It presses the stamp onto the ticket, and the
> stamp's picture depends on every letter of the writing. Everyone has a card showing how to check
> the stamp, but nobody else can make one.

> **Like in real life:** a wax seal: anyone can recognise the king's seal, but only the king has the
> ring.

#### Advanced

> - **What gets signed:** the ASCII text `base64url(header) + "." + base64url(payload)` (RFC 7515
>   §5.2). The payload can't change without changing the signature.
> - **A key pair (RS256, ES256):** the private key signs, the public key only checks. Any number of
>   APIs can hold the public key, and none of them can make a token. RFC 9068 §2.1 recommends it.
> - **A shared secret (HS256):** one secret both signs and checks, so everyone who can check can
>   also forge. It's fine when one service does both. The key MUST be at least 256 bits (RFC 7518
>   §3.2).
> - **ES256 or RS256?** ES256 signatures are 64 bytes; RS256's are at least 256. RFC 9068 requires
>   servers to support RS256.

> **Example:**
>
> ```text
>          signs with     checks with    signature
> HS256    the secret     the secret     32 bytes
> RS256    private key    public key     256 bytes (2048-bit key)
> ES256    private key    public key     64 bytes
> ```

**Terms:** Private key · Public key · Shared secret (HS256)

### Step 5. Checking the signature

**Scene:** the Orders API fetches Shop Accounts' public keys once ("keys cached"). Price Tracker
calls with the token; the API reads `kid` from the header and checks the signature ("kid 2026-12 ·
signature ✓"). Then someone edits the payload on the way: the payload turns red ("orders:write"),
the signature no longer fits ("doesn't match ✗"), and the API refuses it ("401 · invalid_token").

#### Beginner

> The person at the door looks at the stamp. If even one letter on the ticket was changed, the stamp
> doesn't fit the writing any more, and the ticket goes in the bin.

> **Like in real life:** a jigsaw piece: cut it a little differently and it won't fit.

#### Advanced

> - **Find the key:** `kid` is a hint (RFC 7515 §4.1.4) that picks one key from the issuer's JWKS.
> - **Choose the algorithm yourself:** the API decides which `alg` values it accepts, and each key
>   is used with exactly one (RFC 8725 §3.1). It doesn't just do what the header says (scenario
>   “alg: none”).
> - **Use the issuer's keys only:** the key MUST belong to `iss` (RFC 8725 §3.8). Don't follow
>   key URLs found in the token itself (§3.10).
> - **All or nothing:** if any check fails, the JWT MUST be rejected (RFC 7519 §7.2).
> - **Use a library** (jose, java-jwt, PyJWT, Microsoft.IdentityModel): this isn't code to write by
>   hand.

> **Example:**
>
> ```text
> import { createRemoteJWKSet, jwtVerify } from "jose";
>
> const keys = createRemoteJWKSet(new URL("https://accounts.shop.example/jwks"));
> const { payload } = await jwtVerify(token, keys, {
>   algorithms: ["ES256"],
>   typ: "at+jwt",
>   issuer: "https://accounts.shop.example",
>   audience: "https://api.shop.example",
> });
> ```

**Terms:** Key ID (kid) · Signature verification

### Step 6. Checking the claims

**Scene:** the signature is fine; now the API reads the claims one by one: "typ at+jwt ✓", then "iss
✓ · aud ✓", then "exp ✓ · 10 min left", then "scope orders:read ✓". It answers with the orders.

#### Beginner

> A real stamp isn't enough. The person at the door also checks: is this ticket from our office, for
> this door, and not out of date? And does it let you do what you're asking?

> **Like in real life:** a genuine train ticket still has to be for this train, today.

#### Advanced

> - **A valid signature says who wrote it, not that it's for you.** RFC 9068 §4 requires an API to
>   check that `typ` is `at+jwt` (so an ID token can't pass), `iss` matches exactly, `aud` names this
>   API, and the time is before `exp` (a few minutes' leeway is allowed).
> - **`alg: none` MUST be rejected** (RFC 9068 §4).
> - **Then authorise:** `scope` says what the client may do; whether Ana may see _this_ order is
>   still the API's decision.
> - **Errors:** a failed check is `401` with `invalid_token`; too little scope is `403` with
>   `insufficient_scope` (RFC 6750 §3.1).

> **Example:**
>
> ```text
> typ    at+jwt                          an access token ✓
> iss    https://accounts.shop.example   the issuer I trust ✓
> aud    https://api.shop.example        me ✓
> exp    1796638200 (10:10 UTC)          later than now (10:00 UTC) ✓
> scope  orders:read                     enough for GET /orders ✓
> ```

**Terms:** Registered claims · Explicit typing (typ)

---

## Chapter 3: Living with it

### Step 7. Changing keys

**Scene:** Shop Accounts makes a new key and publishes both ("keys: 2026-12 + 2027-01"). It signs
the next token with the new one. The API doesn't know that `kid` ("kid 2027-01 · unknown"), fetches
the keys again ("keys refreshed"), and accepts it. A token signed with the old key still works too
("old key · still ✓").

#### Beginner

> Every so often the office gets a new stamp, in case someone copied the old one. For a little while
> both stamps are good, so nobody with yesterday's ticket is turned away.

> **Like in real life:** new banknotes come out, and the shops take the old ones for a while too.

#### Advanced

> - **The method** (OpenID Connect Core §10.1.1): add the new key to the JWKS, start signing with
>   it, and show the change with `kid`. An API that meets an unknown `kid` fetches the JWKS again.
> - **Keep the old public key** for a while (SHOULD): at least until the last token signed with it
>   has expired.
> - **Limit the refetching:** made-up `kid` values could make the API hammer Shop Accounts, so
>   libraries wait between fetches.
> - **In an emergency** (a leaked private key), remove the key at once: every token it signed stops
>   working, as soon as the APIs' caches refresh.

> **Example:**
>
> ```text
> 09:00  JWKS: [2026-12]            signing with 2026-12
> 10:00  JWKS: [2026-12, 2027-01]   publish the new key first
> 11:00  JWKS: [2026-12, 2027-01]   signing with 2027-01
> 11:10                             the last 2026-12 token expires
> 12:00  JWKS: [2027-01]            remove the old key
> ```

**Terms:** Key rotation

### Step 8. You can't take it back

**Scene:** Ana signs out at 10:03 ("10:03 · signed out"). Price Tracker sends the same token again:
it's still properly signed and not expired, so the API accepts it (amber, "10:05 · still valid").
At 10:10 it finally stops ("10:10 · expired", `401`). Then the remedy: the API keeps a short list
("denylist: jti 5f1c…").

#### Beginner

> Once a stamped ticket is out, the office can't reach out and tear it up. It works until the time
> printed on it. So the office makes tickets that only last ten minutes, and you get a fresh one
> when you need it.

> **Like in real life:** a day pass at the zoo works all day, even if you change your mind about
> going.

#### Advanced

> - **No call means no news.** The API never asks Shop Accounts, so it can't learn that Ana signed
>   out, changed her password or lost her rights.
> - **Short lifetimes** are the main answer (OAuth 2.1 §7.1.3.5: servers SHOULD issue short-lived
>   tokens), with a refresh token to get new ones (its own module).
> - **A denylist** of `jti` values, kept only until each token's `exp`, gives instant revocation,
>   but brings back a lookup on every request.
> - **Or don't use a JWT:** if you need instant sign-out and have one server, a session cookie or an
>   opaque token is simpler. JWTs pay off when many services check tokens on their own.

> **Example:**
>
> ```text
> 10:00  token issued, exp 10:10
> 10:03  Ana signs out at Shop Accounts
> 10:05  GET /orders → 200   (nothing told the API)
> 10:10  GET /orders → 401   invalid_token (expired)
> ```

**Terms:** Token revocation · Denylist · Stateless

---

## Scenarios

### alg: none (branches from step 5)

This scenario has one step.

1. **The token that checks itself.**
   - _Scene:_ this version of the Orders API reads `alg` from the token and does what it says. An
     attacker writes a token: header `alg: none` (red, "alg: none"), payload `orders:write` ("sub
     24400320 · orders:write"), and an empty signature ("empty"). The API skips the check and
     accepts it (error tone, "no check · 200 OK").
   - _Beginner:_ the ticket says “please don't look at my stamp”, and the person at the door didn't
     look.
   - _Advanced:_ the header is written by whoever made the token, so it can't be trusted to choose
     the check. RFC 7518 §3.6: implementations MUST NOT accept unsigned tokens by default; RFC 9068
     §4: an API MUST reject `alg: none`. RFC 8725 §2.1 describes a relative: changing RS256 to
     HS256, so the public key gets used as the secret. One fix covers both: the API lists the
     algorithms it accepts, and each key works with exactly one (§3.1).
   - _Everyday example:_ a visitor's badge that says “no need to check me”.

### A guessable secret (branches from step 4)

This scenario has one step.

1. **Cracked at home.**
   - _Scene:_ this version of the shop signs with HS256 and the secret `shop2026`. The attacker is
     an ordinary customer with a real token of their own. At home, with no request to anyone, they
     try secrets until one makes the same signature ("secret found: shop2026"). They sign a new
     token as Ana ("sub 24400320 · signature ✓") and the API accepts it (error tone, "can't tell ·
     200 OK").
   - _Beginner:_ the office's stamp was a potato with a star cut into it. Someone at home looked at
     their own ticket and carved the same potato.
   - _Advanced:_ one token is enough to test guesses against, offline, with no rate limit and
     nothing in the logs (RFC 8725 §2.2). Passwords a person can remember MUST NOT be used as an
     HS256 key (§3.5); the key MUST be at least 256 bits (RFC 7518 §3.2), from a random generator.
     Or use a key pair, where there's no shared secret to guess. If it leaks, change it: every token
     signed with it becomes worthless.
   - _Everyday example:_ a lock you can take home and try every combination on.

---

## Components

### Price Tracker server (service)

- **Purpose:**
  - _Beginner:_ the helper that carries the ticket.
  - _Advanced:_ the OAuth client: gets the token, sends it as a Bearer token, and treats it as
    opaque.
- **Technologies:** any HTTP client.

### Shop Accounts (identity)

- **Purpose:**
  - _Beginner:_ the office that writes and stamps tickets.
  - _Advanced:_ the issuer: holds the private key, signs JWTs and publishes the public keys.
- **Technologies:** Keycloak, Auth0, Okta, Microsoft Entra ID, Amazon Cognito.

### Orders API (service)

- **Purpose:**
  - _Beginner:_ the door where tickets are checked.
  - _Advanced:_ the resource server: verifies the signature and the claims on every request.
- **Technologies:** jose (JavaScript), java-jwt, Spring Security, PyJWT,
  Microsoft.IdentityModel (.NET).

### Header (document)

- **Purpose:**
  - _Beginner:_ the piece that says what kind of stamp this is.
  - _Advanced:_ a JSON object with `alg`, `kid` and `typ`, base64url-encoded. Covered by the
    signature, but read before it's checked.
- **Technologies:** JOSE header (RFC 7515).

### Payload (document)

- **Purpose:**
  - _Beginner:_ the piece that says who you are and what you may do.
  - _Advanced:_ the claims, as a JSON object, base64url-encoded: readable by anyone.
- **Technologies:** JWT claims set (RFC 7519).

### Signature (document)

- **Purpose:**
  - _Beginner:_ the stamp.
  - _Advanced:_ proof that the issuer wrote the first two parts and nobody changed them since.
- **Technologies:** ES256, RS256, HS256 (RFC 7518).

### Attacker (service)

- **Purpose:**
  - _Beginner:_ someone trying to get in with a made-up ticket.
  - _Advanced:_ forges tokens, using a careless check or a weak secret.
- **Technologies:** anything that can send HTTP requests.

## Glossary (all terms used above)

Base64url · Denylist · Encoding · Encryption · Explicit typing (typ) · Header · JWT · Key ID (kid) ·
Key rotation · Opaque token · Payload · Private key · Public key · Registered claims · Shared secret
(HS256) · Signature · Signature verification · Stateless · Token introspection · Token revocation

## Review

1. **Illustrative values:** the domains, the opaque token `8xLOxBtZp8`, the key ids, `jti`, the
   times and the weak secret `shop2026`. The JWT, its public key and both forged tokens are real
   (computed). _Recommended._

2. **The three documents are the token, opened up.** They're drawn in front of the servers that
   pass it around, joined by wires that stand for the dots. _Recommended._

3. **Step 1 compares both kinds of token** with two calls in one step, instead of starting with the
   JWT. _Recommended._

4. **Step 5 shows a good check and an edited token** in one step, so the broken signature is on
   the main path and not only in a scenario. _Recommended._

5. **Step 6 is kept short,** because the OpenID Connect module already checks an ID token's claims.
   It adds `typ` and `scope`, which are new. _Recommended._

6. **Step 8 says plainly when not to use a JWT** (one server, instant sign-out). _Recommended._

7. **"A guessable secret" shows no cracking tool or method,** only that guesses can be tested
   offline. _Recommended._

8. **Not covered** (one line each at most): JWE, DPoP, refresh tokens, where a browser keeps tokens
   (the OAuth 2.0 module), nested JWTs, `jku`/`x5u` headers, and other formats such as PASETO.
   _Recommended._

9. **What the fact check changed or sharpened:**
   - **Clients MUST NOT read access tokens** (RFC 9068 §6). The plan's "what front-end code may do"
     is now: decode an ID token to show a name, never an access token (step 3).
   - **`typ` is a required check** for access tokens (RFC 9068 §4), so it's in step 6.
   - **Every registered claim is optional in RFC 7519;** RFC 9068 is what makes seven of them
     required (step 2).
   - **RS256 is the algorithm servers must support** (RFC 9068 §2.1). ES256 is used here because it's
     short enough to show; step 4 says both.
   - **`none` isn't always wrong:** RFC 8725 §3.2 accepts it when something else protects the token.
     For access tokens it's forbidden, which is what the scenario says.

10. **Code examples use `text`, plus `http` and `json`** where they fit. _Recommended._
