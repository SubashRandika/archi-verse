# Module script: OpenID Connect, signing in with an identity provider

- **Status:** Approved 2026-12-07 (Phase 7, checkpoint 1) with all ten review items and the step 8
  fix below; built and approved at checkpoint 2 (2026-12-07).
- **Plan approved** 2026-12-06 with all seven recommendations:
  - Price Tracker adds **"Sign in with Shop Accounts"** (the shop from the OAuth 2.0 module);
  - the Relying Party is a server-side confidential client (Price Tracker server), as RFC 10017
    recommends;
  - six parts: the Price Tracker page, Price Tracker server, Shop Accounts, Users DB, Orders API
    and Other Login;
  - scenarios "Matching accounts by email" (from step 7) and "The ID token sent to the API"
    (from step 6);
  - JWT internals, SSO, front-channel logout, the hybrid and implicit flows, FedCM and dynamic
    registration get one line each at most;
  - the ID token shown decoded, with illustrative values;
  - the branch made from `main` after the OAuth 2.0 merge.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It follows OAuth 2.0 (whose code flow, PKCE and BFF it reuses) and prepares JWT, Single Sign-On
  (SSO) and Session and Cookie Authentication.
- **Fact check, done before the plan (2026-12-06)** against the saved texts in
  `.playwright-mcp/oidc-facts/`:
  - **OpenID Connect Core 1.0** (overview §1.3, the ID token §2, the authentication request
    §3.1.2.1, ID token validation §3.1.3.7, UserInfo §5.3, scope claims §5.4, claim stability
    §5.7, nonce notes §15.5.2);
  - **OpenID Connect Discovery 1.0** (§3 metadata, §4 obtaining and validating the
    configuration);
  - **OpenID Connect RP-Initiated Logout 1.0** (§2) and **Back-Channel Logout 1.0** (§2.4–2.8);
  - from the OAuth 2.0 module's sources: RFC 9700 (§2.1, §2.1.1, §2.3) and RFC 10017
    (§6.1.2.4, §7.1).

  Values that aren't from a source are _illustrative_ (Review 1). What the check changed or
  sharpened is in Review 9.

- **Changes made while building:**
  - **Step 8 (approved with checkpoint 1):** Ana signs in again between the two sign-outs ("signed
    in again"), so the back-channel logout has a session to end. The sign-in is two quick pulses,
    and the step starts with "signed in · session cookie" on the page.
  - **Camera:** every step frames the whole scene; parts a step doesn't use stay dimmed.
  - **Timing:** steps play in about 4–12 seconds at 1× (computed from the beats); steps 7 and 8
    are the longest, at 10.0 s and 11.7 s.
  - **Badges:** the two roles in step 1 say what each does ("OpenID Provider · says who",
    "Relying Party · asks who"); scenario A's "Other Login · email not verified" is only "email
    not verified", since it's already next to that part's name.
  - **Badges that are replaced or cleared:** in step 1 "signed in? who?" becomes "Relying Party ·
    asks who"; in step 4 "state ✓" becomes "id_token + access_token"; in step 5 each check
    replaces the one before; in step 7 "new user · …" becomes "same email · different user"; in
    step 8 "signed out at Shop Accounts" and both of the page's badges clear.
  - **Step 5** lights only the server: a waiting ID token packet was hidden inside it, so the
    token is shown under "Show the real message" instead.
  - **The ID token's header** has no `typ`, so it matches the encoded token on screen
    (`eyJhbGciOiJSUzI1NiIsImtpZCI6IjIwMjYtMTEifQ` is its real base64url).
  - **Two cookies:** the one that holds the `nonce` and `state` is `SameSite=Lax`, because the
    redirect back from Shop Accounts comes from another site, where a `Strict` cookie isn't sent.
    The session cookie is `Strict`, as in the OAuth 2.0 module.
  - **Front-channel logout:** "browsers increasingly block" third-party cookies, rather than "now
    block", since not every browser does by default.
  - **Scenarios:** each scenario step has an everyday example too, like the main path.

---

## Learning objectives

After this module, the learner can:

1. Explain what OpenID Connect adds to OAuth 2.0: the `openid` scope, the ID token, the OpenID
   Provider and the Relying Party, and why an access token isn't proof of a sign-in.
2. Find a provider's endpoints and keys with Discovery.
3. Walk through a sign-in with the authorization code flow, and validate an ID token: `iss`,
   `aud`, `exp`, `nonce` and the signature.
4. Get profile claims from UserInfo, and check its `sub`.
5. Store users by `iss` + `sub`, keep the app's own session, and sign out at both ends.

## The running example

Price Tracker (from the OAuth 2.0 module) now lets shoppers **sign in with Shop Accounts** to keep
a watch list. Its server is the Relying Party.

| Thing                    | Value (illustrative unless marked)                                        |
| ------------------------ | ------------------------------------------------------------------------- |
| Issuer (OpenID Provider) | `https://accounts.shop.example`                                           |
| Discovery document       | `https://accounts.shop.example/.well-known/openid-configuration`          |
| Endpoints                | `/authorize`, `/token`, `/userinfo`, `/jwks`, `/logout`                   |
| Client (Relying Party)   | `client_id=price-tracker`, a confidential client                          |
| Redirect URI             | `https://pricetracker.example/auth/callback`                              |
| Scope                    | `openid profile email`                                                    |
| `nonce`, `state`         | `yN82JNFMtZCX7_MAPvh08g`, `lOoLduz6MJcCdobU-Mrtig` (16 random bytes each) |
| The shopper              | Ana Perera, `sub` = `24400320` (Core §2's own example value)              |
| Signing key              | `kid` `2026-11`, RS256                                                    |
| Times                    | signed in at `1796551200` (2026-12-06 10:00 UTC); ID token valid 10 min   |
| Second provider          | Other Login, `https://login.other.example`                                |

**The ID token, decoded** (the token itself is three base64url parts, shortened to
`eyJhbGciOi…` on screen; their format is the JWT module's topic):

```json
{ "alg": "RS256", "kid": "2026-11" }
{
  "iss": "https://accounts.shop.example",
  "sub": "24400320",
  "aud": "price-tracker",
  "exp": 1796551800,
  "iat": 1796551200,
  "auth_time": 1796551190,
  "nonce": "yN82JNFMtZCX7_MAPvh08g"
}
```

PKCE is used as in the OAuth 2.0 module; its values aren't repeated here.

## The scene

| Part                 | Shape    | Label                | Role                                                  |
| -------------------- | -------- | -------------------- | ----------------------------------------------------- |
| Price Tracker page   | client   | Price Tracker page   | The browser                                           |
| Price Tracker server | service  | Price Tracker server | The Relying Party: signs users in, keeps the session  |
| Shop Accounts        | identity | Shop Accounts        | The OpenID Provider: login, ID tokens, UserInfo, keys |
| Users DB             | database | Users DB             | Price Tracker's accounts, keyed by `iss` + `sub`      |
| Orders API           | service  | Orders API           | Step 1 and scenario B                                 |
| Other Login          | identity | Other Login          | A second OpenID Provider: step 7 and scenario A       |

**Wires:** page → server, page → Shop Accounts (the redirects), server → Shop Accounts (Discovery,
tokens, UserInfo, logout), and server → Users DB are always drawn. Server → Orders API (step 1),
page → Other Login and server → Other Login (step 7, scenario A) and page → Orders API (scenario
B) are drawn only while a step uses them.

**Redirects** are drawn as trips between the page and the provider, as in the OAuth 2.0 module.

**Layout** (look-dev screenshots: `.playwright-mcp/oidc/look-dark-end.png`, `look-light-end.png`,
every wire drawn and the longest badge on every part): the page on the left, Shop Accounts at the
back, the server in the middle, the Users DB on the right, the Orders API in front (label below)
and Other Login front left (label below). No labels or badges overlap in either theme. The only
crossing, page → Orders API with server → Other Login, never appears in the same step.

**No engine change and no new shapes:** packets, statuses, badges and hidden wires.

---

## Chapter 1: Who signed in?

### Step 1. OAuth says what, OIDC says who

**Scene:** the shopper opens Price Tracker; the server doesn't know who it is ("signed in? who?").
The server still has the access token from the OAuth module and calls the Orders API with it
("access token · for this API"). Then the two OpenID Connect roles appear: Shop Accounts
("OpenID Provider") and the server ("Relying Party").

#### Beginner

> Price Tracker can already look at orders, but it doesn't know who you are. A key to a locker
> doesn't say whose hand it's in. So the shop's front desk also gives Price Tracker a signed name
> card: “this is Ana, she just showed me who she is”.

> **Like in real life:** a hotel room card opens doors, but the reception's guest list says who's
> staying.

#### Advanced

> - **OpenID Connect is an identity layer on top of OAuth 2.0** (Core §1.3): the Relying Party
>   (RP, the client) asks the OpenID Provider (OP, the authorization server) to authenticate the
>   user, and gets an **ID token** with claims about that sign-in, usually with an access token.
> - **Ask for it with `scope=openid`**: OpenID Connect requests MUST contain it (§3.1.2.1).
> - **An access token isn't a sign-in.** It's meant for an API, may not say who the user is, and
>   might have been issued to another app. Treating “I got a token” as “the user logged in” is
>   the classic OAuth mistake OIDC was made to fix.
> - **Not always needed:** RFC 10017 §7.1: a first-party app can use OIDC for sign-in and then
>   a plain session cookie, without access tokens between its own front end and back end.

> **Example:**
>
> ```text
> OAuth 2.0:      access token  → for the Orders API   (what Price Tracker may do)
> OpenID Connect: ID token      → for Price Tracker     (who signed in, when, how)
> ```

**Terms:** OpenID Connect · OpenID Provider · Relying Party · ID token

### Step 2. Discovery

**Scene:** the server fetches Shop Accounts' configuration from
`/.well-known/openid-configuration`, then its keys from `jwks_uri`, and keeps both ("endpoints +
keys cached"). Shop Accounts shows its issuer ("issuer: accounts.shop.example").

#### Beginner

> Before anyone signs in, Price Tracker reads the front desk's notice board: where to send people
> to log in, where to swap tickets, and what the desk's stamp looks like, so it can spot fake
> name cards later.

> **Like in real life:** checking a bank's real website for its phone number, instead of trusting
> a number in an email.

#### Advanced

> - **The configuration** lives at the issuer URL + `/.well-known/openid-configuration`
>   (Discovery §4). It lists `issuer`, `authorization_endpoint`, `token_endpoint`,
>   `userinfo_endpoint`, `jwks_uri`, supported scopes and algorithms (§3).
> - **Its `issuer` MUST be identical** to the URL it was fetched from, and to the `iss` in every
>   ID token (§4.3).
> - **`jwks_uri`** returns the provider's public signing keys (a JWK Set), each with a `kid`.
>   Providers rotate keys; clients cache the set and refetch it when a token names a `kid` they
>   don't know.
> - **Libraries do this for you** (openid-client, Spring Security, ASP.NET Core): you configure
>   the issuer URL and they read the rest.

> **Example:**
>
> ```http
> GET /.well-known/openid-configuration HTTP/1.1
> Host: accounts.shop.example
>
> HTTP/1.1 200 OK
> Content-Type: application/json
>
> {"issuer": "https://accounts.shop.example",
>  "authorization_endpoint": "https://accounts.shop.example/authorize",
>  "token_endpoint": "https://accounts.shop.example/token",
>  "userinfo_endpoint": "https://accounts.shop.example/userinfo",
>  "jwks_uri": "https://accounts.shop.example/jwks",
>  "end_session_endpoint": "https://accounts.shop.example/logout",
>  "scopes_supported": ["openid", "profile", "email"],
>  "id_token_signing_alg_values_supported": ["RS256"]}
> ```

**Terms:** Discovery · Issuer · JWKS

---

## Chapter 2: Signing in

### Step 3. The authentication request

**Scene:** Ana clicks "Sign in with Shop Accounts". The server makes a `nonce`, a `state` and a
PKCE verifier, saves them with her browser session ("nonce + state saved"), and redirects the tab
to `/authorize` with `scope=openid profile email`. Ana logs in and allows it ("login ✓ · allow
profile, email").

#### Beginner

> Price Tracker sends you to the front desk with a note: “please tell me who this is, and their
> name and email”. It also writes a secret number on the note and remembers it, so it can tell
> later that the name card was made for this visit.

> **Like in real life:** a numbered cloakroom tag: the coat you get back must have your number.

#### Advanced

> - **The same authorization code flow as OAuth** (Core §3.1.2.1), plus `openid` in the scope.
>   `profile` and `email` ask for those claims (§5.4).
> - **`nonce`** (§2, §15.5.2): a random value bound to the browser session (for example, the hash
>   of a value in an `HttpOnly` cookie). The provider copies it into the ID token; the RP checks
>   it to stop a token from another sign-in being replayed. In OIDC it also gives CSRF protection
>   (RFC 9700 §2.1).
> - **`state` and PKCE** work as in the OAuth 2.0 module; RFC 9700 §2.1.1 recommends PKCE for
>   confidential clients too.
> - **Useful extras:** `prompt=login` (log in again), `prompt=none` (no screens: fail if not
>   already signed in), `max_age` (how old the login may be; then `auth_time` comes back).

> **Example:**
>
> ```http
> GET /authorize?response_type=code
>     &client_id=price-tracker
>     &redirect_uri=https%3A%2F%2Fpricetracker.example%2Fauth%2Fcallback
>     &scope=openid%20profile%20email
>     &state=lOoLduz6MJcCdobU-Mrtig
>     &nonce=yN82JNFMtZCX7_MAPvh08g
>     &code_challenge=…&code_challenge_method=S256 HTTP/1.1
> Host: accounts.shop.example
> ```

**Terms:** openid scope · Nonce

### Step 4. Code for tokens

**Scene:** Shop Accounts redirects the tab back to `/auth/callback` with a code. The server checks
`state` ("state ✓"), then swaps the code at `/token` with its client secret and PKCE verifier.
The response now carries an ID token next to the access token ("id_token + access_token").

#### Beginner

> You come back with a claim ticket. Price Tracker takes it to the desk, and this time it gets
> two things: the pass for looking at orders, and the signed name card.

> **Like in real life:** at a conference desk you get both a badge with your name and a ticket
> for the workshops.

#### Advanced

> - **The token request** is the OAuth one (RFC 6749 §4.1.3) with client authentication.
> - **The token response** adds `id_token` (Core §3.1.3.3), a JWT signed by the provider.
> - **The ID token is for the RP only:** its `aud` is the RP's `client_id`. It's not sent to APIs
>   (scenario "The ID token sent to the API").
> - **Its `exp` isn't the session's end** (§2): it only limits how long the token may be
>   accepted for signing in. The RP keeps its own session (step 7).

> **Example:**
>
> ```http
> HTTP/1.1 200 OK
> Content-Type: application/json
> Cache-Control: no-store
>
> {"access_token": "at_Lp4…", "token_type": "Bearer", "expires_in": 600,
>  "id_token": "eyJhbGciOiJSUzI1NiIsImtpZCI6IjIwMjYtMTEifQ.eyJpc3Mi…"}
> ```

**Terms:** Token response (OIDC)

### Step 5. Validate the ID token

**Scene:** the server checks the ID token one rule at a time: "iss ✓ · aud ✓", then "exp ✓ ·
nonce ✓", then "signature ✓ (kid 2026-11)". It's valid; Ana is `sub` 24400320 ("ID token valid ·
sub 24400320").

#### Beginner

> Before believing the name card, Price Tracker checks it: made by the right desk, made for Price
> Tracker, not too old, carrying the secret number from the note, and stamped with the desk's real
> stamp. Only then does it believe it's you.

> **Like in real life:** a shop checking a banknote's watermark before taking it.

#### Advanced

> - **The rules** (Core §3.1.3.7):
>   - `iss` MUST exactly match the issuer from Discovery;
>   - `aud` MUST contain the RP's `client_id`, and tokens with untrusted extra audiences MUST be
>     rejected;
>   - the current time MUST be before `exp` (a few minutes' leeway for clock skew is allowed);
>   - if a `nonce` was sent, it MUST be present and equal;
>   - the signature is checked with the key whose `kid` matches, from the issuer's JWKS.
> - **A nuance:** an ID token received straight from the token endpoint over TLS MAY be trusted
>   without checking the signature (§3.1.3.7). ID tokens that arrive any other way MUST be checked,
>   and libraries usually check every one.
> - **`auth_time` and `acr`** say when and how the user logged in, for apps that need a recent or
>   strong login.

> **Example:**
>
> ```text
> header  {"alg": "RS256", "kid": "2026-11"}         → key 2026-11 from /jwks
> iss     https://accounts.shop.example               = issuer from Discovery ✓
> aud     price-tracker                               = our client_id ✓
> exp     1796551800 (10:10 UTC)                       > now (10:00 UTC) ✓
> nonce   yN82JNFMtZCX7_MAPvh08g                      = the one we sent ✓
> sub     24400320                                    → this is the user
> ```

**Terms:** ID token validation · Claim

### Step 6. UserInfo

**Scene:** the server calls `GET /userinfo` with the access token. Shop Accounts answers with Ana's
claims; the server checks that the `sub` matches the ID token's ("sub matches ✓ · Ana Perera").

#### Beginner

> The name card only says who you are. For your name and email, Price Tracker asks the desk once
> more, showing its pass, and the desk reads them out from your details.

> **Like in real life:** your library card number proves it's you; the librarian looks up your
> name and address from it.

#### Advanced

> - **UserInfo is an OAuth-protected resource** (Core §5.3): `GET` with `Authorization: Bearer`,
>   over TLS.
> - **Which claims** depends on the scopes: `profile` (name, picture, locale, …), `email` (`email`,
>   `email_verified`), `address`, `phone` (§5.4). In the code flow they come from UserInfo;
>   providers may also put some into the ID token.
> - **The `sub` MUST match** the ID token's; if not, the response MUST NOT be used (§5.3.2).
> - **`email_verified`** says whether the provider checked the address. It matters in scenario
>   "Matching accounts by email".

> **Example:**
>
> ```http
> GET /userinfo HTTP/1.1
> Host: accounts.shop.example
> Authorization: Bearer at_Lp4…
>
> HTTP/1.1 200 OK
> Content-Type: application/json
>
> {"sub": "24400320", "name": "Ana Perera", "email": "ana@example.com",
>  "email_verified": true, "locale": "en"}
> ```

**Terms:** UserInfo endpoint · Standard claims

---

## Chapter 3: Accounts and sessions

### Step 7. Who is this user?

**Scene:** the server looks Ana up in the Users DB by `iss` + `sub`, doesn't find her, and adds
her ("new user · iss + sub 24400320"). It sets its own session cookie ("signed in · session
cookie"). Later, Ana signs in through Other Login with the same email; the server looks up Other
Login's `iss` + `sub`, and that's a different user ("same email · different user").

#### Beginner

> Price Tracker writes you down as “the person the shop's desk calls number 24400320”, not by your
> email, because emails can change hands. If you come in through a different desk, that's a new
> visitor, until you connect the two yourself.

> **Like in real life:** a school knows you by your student number, not by your name; two
> children can share a name.

#### Advanced

> - **`iss` + `sub` together are the only stable identifier** (Core §5.7). `sub` is unique and
>   never reassigned within its issuer (§2); emails, phone numbers and usernames can change or be
>   reused, and MUST NOT be used as unique identifiers.
> - **Linking providers** (Ana signing in with Other Login too) is a separate, deliberate step:
>   while she's signed in, she signs in with the second provider, and the RP stores both pairs.
> - **The RP's own session:** after sign-in, the server sets an `HttpOnly`, `Secure`,
>   `SameSite` session cookie and keeps the tokens on the server (RFC 10017 §6.1.2.4, the BFF
>   pattern). The ID token's `exp` doesn't end this session.

> **Example:**
>
> ```sql
> CREATE TABLE user_logins (
>   issuer   text NOT NULL,      -- https://accounts.shop.example
>   subject  text NOT NULL,      -- 24400320
>   user_id  bigint NOT NULL REFERENCES users(id),
>   PRIMARY KEY (issuer, subject)
> );
> ```

**Terms:** Subject (sub) · Account linking · RP session

### Step 8. Signing out, both ways

**Scene:** Ana clicks "Sign out". The server ends its session and redirects the tab to Shop
Accounts' `end_session_endpoint` with `id_token_hint` and `post_logout_redirect_uri`; Shop Accounts
ends its own session and sends her back ("signed out at Shop Accounts"). Another day she's signed in
again ("signed in again") and signs out on the shop's own site: Shop Accounts POSTs a logout token to Price Tracker's back-channel endpoint,
and the server ends her session ("logout token ✓ · session ended").

#### Beginner

> Signing out of Price Tracker also tells the front desk you've gone home. And if you tell the
> desk first, the desk phones Price Tracker so it forgets you too.

> **Like in real life:** handing your visitor badge back at reception, which also tells the
> office you visited.

#### Advanced

> - **Two sessions:** the RP's and the provider's. Ending only the RP's leaves Ana signed in at
>   Shop Accounts, so the next "Sign in" finishes without a password.
> - **RP-initiated logout** (RP-Initiated Logout §2): redirect to `end_session_endpoint` with
>   `id_token_hint` (RECOMMENDED), `post_logout_redirect_uri` (registered in advance) and `state`.
> - **Back-channel logout** (Back-Channel Logout §2): the provider POSTs a **logout token** (a
>   signed JWT with `iss`, `aud`, `iat`, `exp`, `jti`, `sub` and/or `sid`, and an `events` claim) to the
>   RP's registered URI. It MUST NOT contain a `nonce`, so it can't pass as an ID token. The RP
>   validates it and ends the matching sessions.
> - **Front-channel logout** (hidden iframes) relies on third-party cookies, which browsers
>   increasingly block; back-channel works server to server.

> **Example:**
>
> ```http
> HTTP/1.1 302 Found
> Location: https://accounts.shop.example/logout?id_token_hint=eyJhbGciOi…
>   &post_logout_redirect_uri=https%3A%2F%2Fpricetracker.example%2F&state=…
>
> POST /auth/backchannel-logout HTTP/1.1
> Host: pricetracker.example
> Content-Type: application/x-www-form-urlencoded
>
> logout_token=eyJhbGciOi…
> (payload: {"iss": "https://accounts.shop.example", "aud": "price-tracker",
>  "sub": "24400320", "events": {"http://schemas.openid.net/event/backchannel-logout": {}}, …})
> ```

**Terms:** RP-initiated logout · Back-channel logout · Logout token

---

## Scenarios

### Matching accounts by email (branches from step 7)

This scenario has one step.

1. **Someone else gets Ana's account.**
   - _Scene:_ this version of Price Tracker looks users up by email. Someone opens Price Tracker
     and signs in with Other Login, where they made an account with Ana's address without proving
     it ("Other Login · email not verified"). The ID token from Other Login carries
     `email: ana@example.com`, `email_verified: false`. The server searches the Users DB by email,
     finds Ana's account and signs them in as her (error tone, "matched by email · Ana's
     account").
   - _Beginner:_ Price Tracker let someone in because the name card from another desk had Ana's
     email written on it. That desk never checked the email was really theirs.
   - _Advanced:_ Core §5.7: emails MUST NOT be used as unique identifiers; only `iss` + `sub`
     are stable. Fixes: key accounts by `iss` + `sub`; never link accounts automatically by
     email; if you link, require `email_verified: true` from a provider you trust for that
     domain, and the user's sign-in to the existing account first. Real account takeovers have
     happened this way when apps trusted unverified email claims.

### The ID token sent to the API (branches from step 6)

This scenario has one step.

1. **The API refuses it.**
   - _Scene:_ a browser-only version of Price Tracker sends its ID token to the Orders API as a
     Bearer token. The token is genuine, but its `aud` is `price-tracker`. The API refuses it
     (error tone, "aud = price-tracker · not me"), answering `401` with `invalid_token`.
   - _Beginner:_ Price Tracker showed its name card at the orders counter instead of its pass.
     The name card says who you are, but it was made for Price Tracker, so the counter says no.
   - _Advanced:_ the ID token is for the RP (`aud` = `client_id`, Core §2); APIs take access
     tokens. An API that checks only the signature and `iss` would accept it, which is why APIs
     MUST check the audience (RFC 9700 §2.3). Send the access token to APIs; keep the ID token
     to sign the user in.

---

## Components

### Price Tracker page (client)

- **Purpose:**
  - _Beginner:_ the Price Tracker app, open in your browser.
  - _Advanced:_ the front end; its tab is redirected to the provider and back, and it holds only
    the RP's session cookie.
- **Technologies:** any browser.

### Price Tracker server (service)

- **Purpose:**
  - _Beginner:_ Price Tracker's back office, which checks the name card and remembers you.
  - _Advanced:_ the Relying Party: a confidential client that runs the sign-in, validates ID
    tokens, calls UserInfo, stores users by `iss` + `sub`, keeps the session and handles logout.
- **Technologies:** openid-client (Node), Auth.js, Spring Security, ASP.NET Core
  OpenIdConnect, Authlib (Python).

### Shop Accounts (identity)

- **Purpose:**
  - _Beginner:_ the shop's front desk, which knows who you are.
  - _Advanced:_ the OpenID Provider: Discovery, login, ID tokens, UserInfo, JWKS and logout.
- **Technologies:** Keycloak, Auth0, Okta, Microsoft Entra ID, Amazon Cognito, Google Identity.

### Users DB (database)

- **Purpose:**
  - _Beginner:_ Price Tracker's list of the people it knows.
  - _Advanced:_ users, and their logins keyed by `(issuer, subject)`.
- **Technologies:** PostgreSQL, MySQL, any database.

### Orders API (service)

- **Purpose:**
  - _Beginner:_ the counter with your orders, which takes passes, not name cards.
  - _Advanced:_ a resource server that accepts access tokens meant for it and refuses ID tokens.
- **Technologies:** any HTTP API with token validation.

### Other Login (identity)

- **Purpose:**
  - _Beginner:_ another front desk you could sign in with.
  - _Advanced:_ a second OpenID Provider with its own `iss`; its `sub` values mean nothing at
    Shop Accounts.
- **Technologies:** any OpenID Provider.

## Glossary (all terms used above)

Account linking · Back-channel logout · Claim · Discovery · ID token · ID token validation · Issuer
· JWKS · Logout token · Nonce · OpenID Connect · OpenID Provider · openid scope · Relying Party ·
RP-initiated logout · RP session · Standard claims · Subject (sub) · Token response (OIDC) ·
UserInfo endpoint

## Review

1. **Illustrative values:** the domains, `client_id`, the `nonce` and `state` (real random values,
   but chosen once), Ana's name and email, the key id, the times and the shortened tokens. `sub`
   `24400320` is Core §2's own example. _Recommended._

2. **The ID token is shown decoded,** with the token string shortened (`eyJhbGciOi…`). A real
   signed token with its three parts explained belongs in the JWT module. _Recommended._

3. **Step 1 shows the access token going to the Orders API** with the server wire drawn only in
   that step, to contrast "what" with "who". _Recommended._

4. **Step 5 shows the checks as three badges in a row** on the server, with time compressed.
   _Recommended._

5. **Step 7 shows Other Login with the same email as a different user,** compressing Ana's second
   sign-in into one trip each way (no consent screen shown). _Recommended._

6. **Step 8 shows both kinds of logout** in one step: RP-initiated first, then back-channel when
   Ana signs out at the shop. Front-channel logout gets one line. _Recommended._

7. **Scenario A doesn't name any real provider or incident;** it describes the pattern (an
   unverified email trusted by an app that matches on email). _Recommended._

8. **Not covered** (one line each at most): JWT structure and algorithms (JWT module), SSO across
   many apps (SSO module), the hybrid and implicit flows, `request` objects and PAR, dynamic
   client registration, FedCM, pairwise subject identifiers, `acr` values and step-up.
   _Recommended._

9. **What the fact check changed or sharpened:**
   - **In the code flow, profile and email claims come from UserInfo** (Core §5.4); providers may
     also add them to the ID token. Step 6 says so, and the decoded ID token carries no email.
   - **Signature checking:** an ID token received straight from the token endpoint over TLS MAY
     skip it (§3.1.3.7); step 5 says so, and that libraries check anyway.
   - **The ID token's `exp` is unrelated to the session** (§2), in steps 4 and 7.
   - **`issuer` must be identical** to the Discovery URL prefix and to `iss` (Discovery §4.3).
   - **A logout token MUST NOT contain a `nonce`** (Back-Channel Logout §2.4), in step 8.
   - **In OIDC, `nonce` also protects against CSRF** (RFC 9700 §2.1), in step 3.

10. **Code examples use `http`, plus `json`, `sql` and `text`** where they fit. _Recommended._
