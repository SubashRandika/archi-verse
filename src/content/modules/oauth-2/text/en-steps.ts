import { code, leadInList as list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * OAuth 2.0 module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/oauth-2.md (approved 2026-12-06).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Why OAuth ------------------------------------------------------------------
  delegation: step(
    "Delegation, not passwords",
    "The Price Tracker page asks the Orders API for your orders with nothing to prove it may: the API answers 401 (“401 · no token”). Then each part shows its role: the page (“client · wants orders:read”), Shop Accounts (“authorization server”) and the Orders API (“resource server · your orders”).",
    {
      body: [
        p(
          "Price Tracker wants to look at your shop orders. It could ask for your shop password, but then it could do anything you can, like buy things or change your address. Instead, the shop gives Price Tracker a special pass that only lets it look at your orders, and you can take the pass back any time.",
        ),
      ],
      example: [
        p(
          "A valet key. It starts the car and opens the door, but not the boot or the glovebox, and it isn’t your house key.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "OAuth 2.0 is delegated authorization:",
            "a client gets limited access to a protected resource on behalf of its owner, without the owner’s credentials. Sharing passwords gives full access that can’t be taken back, and trains users to type passwords into other sites.",
          ],
          [
            "The four roles (RFC 6749 §1.1):",
            "the resource owner (you), the client (Price Tracker), the authorization server (Shop Accounts: authenticates you, asks for consent, issues tokens) and the resource server (the Orders API: accepts access tokens).",
          ],
          [
            "Scope",
            "names what’s being asked for: orders:read, not orders:write. RFC 9700 §2.3: tokens SHOULD carry the least privilege needed.",
          ],
          [
            "OAuth is about access, not about who you are.",
            "Logging in with an identity on top of it is OpenID Connect (its own module).",
          ],
          [
            "Not every app needs it.",
            "RFC 10017 §7.1: a first-party app on one domain can often use a plain session cookie; OAuth was made for third-party and federated access.",
          ],
        ),
      ],
      example: [code("http", "A call with no token", exampleCode.noToken)],
    },
  ),

  // ----- Chapter 2: Authorization code with PKCE -------------------------------------------------
  authorize: step(
    "Off to Shop Accounts",
    "The page makes a secret code_verifier, keeps it, and hashes it into a code_challenge (“verifier kept · challenge sent”). It sends the tab to Shop Accounts’ /authorize. Shop Accounts finds the redirect_uri registered exactly (“redirect_uri exact match ✓”) and stores the challenge with the request (“code_challenge saved (S256)”).",
    {
      body: [
        p(
          "Price Tracker sends you to the shop’s own front desk to ask for the pass. It writes down a secret word and keeps it, and gives the desk only a scrambled version of it. Later, only whoever knows the real secret word can collect the pass.",
        ),
      ],
      example: [
        p(
          "A cloakroom where you keep half of a torn ticket; only the matching half gets the coat back.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "The authorization request (RFC 6749 §4.1.1, RFC 7636 §4.3)",
            "is a browser navigation, so you log in on Shop Accounts’ own page, never on Price Tracker’s. It carries response_type=code (a code, not a token), client_id, redirect_uri, scope, state (a one-time random value bound to this browser) and code_challenge with code_challenge_method=S256.",
          ],
          [
            "PKCE (RFC 7636):",
            "the client makes a random code_verifier of 43–128 characters (§4.1) and sends BASE64URL(SHA256(ASCII(code_verifier))) as the challenge (§4.2). RFC 9700 §2.1.1: public clients MUST use PKCE, and S256 is the only method that doesn’t expose the verifier; OAuth 2.1 removes plain.",
          ],
          [
            "Exact matching:",
            "RFC 9700 §2.1: authorization servers MUST compare redirect URIs by exact string match (localhost ports for native apps aside). Wildcards and prefixes have leaked codes to attacker-controlled pages.",
          ],
        ),
      ],
      example: [
        code("http", "The authorization request, with real PKCE values", exampleCode.authorize),
      ],
    },
  ),

  consent: step(
    "Log in and say yes",
    "Shop Accounts sends its login page. You log in and see “Price Tracker wants to: read your orders”. You allow it (“login ✓ · allow orders:read”).",
    {
      body: [
        p(
          "At the shop’s front desk, you show who you are. The desk asks: “Price Tracker wants to look at your orders. Is that OK?” You say yes. Price Tracker never saw your password.",
        ),
      ],
      example: [p("The bank asks you, not the shop, before it lets the shop take money.")],
    },
    {
      body: [
        list(
          [
            "Authentication happens only at the authorization server.",
            "How (password, passkey, multi-factor) is Shop Accounts’ business; the client never sees credentials. That’s why the password grant is gone (step 8).",
          ],
          [
            "Consent",
            "shows the client’s name and the requested scopes. The server may grant fewer scopes than asked; the token response then lists the granted scope (RFC 6749 §5.1).",
          ],
          [
            "Remembered consent:",
            "many servers skip the screen next time for the same client and scopes, so the flow can finish in one quick redirect.",
          ],
        ),
      ],
      example: [code("text", "The consent screen", exampleCode.consent)],
    },
  ),

  callback: step(
    "The code comes back",
    "Shop Accounts redirects the tab to the registered redirect_uri with a code and the same state. The page compares state with the one it saved (“state matches ✓”) and holds the code (“code · one use, short-lived”).",
    {
      body: [
        p(
          "The desk sends you back to Price Tracker with a small claim ticket. Price Tracker first checks the ticket comes from the visit it started, not from someone else. The ticket alone isn’t the pass yet, and it stops working very soon.",
        ),
      ],
      example: [p("A coat-check ticket that’s only good tonight, and only with your half.")],
    },
    {
      body: [
        list(
          [
            "The authorization response (RFC 6749 §4.1.2)",
            "goes to the exact redirect_uri, with code and the unchanged state.",
          ],
          [
            "The code is short-lived and single-use:",
            "it MUST expire shortly (a maximum of 10 minutes is RECOMMENDED) and the client MUST NOT use it twice.",
          ],
          [
            "CSRF:",
            "clients MUST stop an attacker from feeding their own code into your session (RFC 9700 §2.1). A one-time state bound to the browser does it; PKCE does it too, if the client has made sure the server supports PKCE (§4.7.1). Keeping state is still common, and it can carry where to go back to in the app.",
          ],
          [
            "The code travels in a URL,",
            "which is why it’s useless on its own (scenario “A stolen authorization code”).",
          ],
        ),
      ],
      example: [code("http", "The redirect back", exampleCode.callback)],
    },
  ),

  "token-exchange": step(
    "Swap the code for tokens",
    "The page sends POST /token with the code and its secret code_verifier. Shop Accounts hashes the verifier and compares it with the challenge from step 2 (“SHA-256(verifier) = challenge ✓”), then answers with tokens (“access 10 min · refresh 8 h”).",
    {
      body: [
        p(
          "Price Tracker goes back to the desk with the claim ticket and the secret word it kept. The desk scrambles the secret word the same way and checks it matches the scrambled one from before. It does, so Price Tracker gets the pass, plus a second ticket for getting a new pass later.",
        ),
      ],
      example: [
        p("A parcel locker: the text message tells you which locker, but only the PIN opens it."),
      ],
    },
    {
      body: [
        list(
          [
            "The token request (RFC 6749 §4.1.3, RFC 7636 §4.5)",
            "is a back-channel POST with grant_type=authorization_code, the code, client_id, the redirect_uri (required in OAuth 2.0 if it was in the authorization request; OAuth 2.1 drops it, §10.2) and the code_verifier.",
          ],
          [
            "The server checks",
            "BASE64URL-ENCODE(SHA256(ASCII(code_verifier))) == code_challenge; if not, it MUST answer invalid_grant (RFC 7636 §4.6). It also MUST NOT accept a verifier for a code that had no challenge, so PKCE can’t be switched off (RFC 9700 §4.8).",
          ],
          [
            "A public client",
            "(code in a browser) can’t keep a secret, so it has no client authentication; PKCE is what ties the code to it. A confidential client (a server, like the BFF in step 7) also authenticates itself.",
          ],
          [
            "The response (RFC 6749 §5.1):",
            "access_token, token_type (Bearer), expires_in, and optionally refresh_token and scope. It’s sent with Cache-Control: no-store.",
          ],
        ),
      ],
      example: [code("http", "The token request and response", exampleCode.token)],
    },
  ),

  "call-api": step(
    "Call the API with the token",
    "The page calls GET /orders with Authorization: Bearer at_8Qm…. The Orders API checks the token: not expired, meant for this API, with the scope orders:read (“orders:read · audience ✓”). It answers with your orders.",
    {
      body: [
        p(
          "Price Tracker shows the pass at the orders counter. The counter checks the pass is real, still valid, made for this counter, and allows looking at orders. It is, so Price Tracker gets your order list. It still can’t buy anything.",
        ),
      ],
      example: [
        p("A wristband at a festival gets you into the area it’s for, and only until it expires."),
      ],
    },
    {
      body: [
        list(
          [
            "Bearer tokens",
            "go in the Authorization header (RFC 6750 §2.1). Whoever holds one can use it, so it must be kept secret. They SHOULD NOT go in page URLs (§5.3), and OAuth 2.1 drops the query-string option altogether.",
          ],
          [
            "The resource server MUST check",
            "that the token hasn’t expired and was issued with the right scope for this resource (OAuth 2.1 §5.2). It checks it either by asking the authorization server (introspection, RFC 7662) or by verifying a signed, self-contained token such as a JWT (RFC 9068; JWT internals are their own module).",
          ],
          [
            "Audience:",
            "RFC 9700 §2.3: tokens SHOULD be restricted to one API, and the API MUST refuse tokens that weren’t meant for it, so a token leaked from another API can’t be replayed here.",
          ],
          [
            "Errors (RFC 6750 §3.1):",
            "invalid_token → 401 (expired, revoked, bad), and insufficient_scope → 403.",
          ],
          [
            "Sender-constrained tokens",
            "(DPoP, mutual TLS) bind a token to a key the client holds, so a stolen one is useless; RFC 9700 §2.2.1 says they SHOULD be used (their own topic).",
          ],
        ),
      ],
      example: [code("http", "The API call", exampleCode.api)],
    },
  ),

  // ----- Chapter 3: In the browser ---------------------------------------------------------------
  "where-tokens-live": step(
    "Where the tokens live",
    "Price Tracker adds a BFF on its own domain. The BFF runs the code flow as a confidential client: it swaps the code at Shop Accounts with its own client secret and PKCE, and keeps the tokens (“tokens kept here”). The page gets only a session cookie (“only an HttpOnly cookie”). When the page asks for orders, it calls the BFF with the cookie; the BFF adds the access token and forwards the call to the Orders API.",
    {
      body: [
        p(
          "Instead of carrying the pass in its pocket, where a pickpocket could take it, Price Tracker leaves it with its own guard at home. The page only gets a wristband that the guard recognises. When the page wants your orders, it asks the guard, and the guard shows the pass.",
        ),
      ],
      example: [p("A hotel keeps your passport in the safe and gives you a room card instead.")],
    },
    {
      body: [
        list(
          [
            "RFC 10017 §6 ranks three patterns, in decreasing order of security:",
            "1. Backend for Frontend (BFF): a backend is the confidential client, keeps the tokens and forwards every API call; the browser never sees a token. 2. Token-mediating backend: a backend gets the tokens but hands the access token to the browser, which calls APIs directly. 3. Browser-based client: everything happens in the browser (chapter 2).",
          ],
          [
            "The BFF’s cookie (§6.1.3.2):",
            "Secure and HttpOnly MUST be set; SameSite=Strict, Path=/ and a __Host-Http- name SHOULD be. HttpOnly means no script, including an injected one, can read it.",
          ],
          [
            "What it doesn’t stop:",
            "injected script can still make requests through the page while it’s open, and the BFF will add the token to them (§5.1.4). It can’t take the tokens away and use them later from elsewhere.",
          ],
          [
            "Same name, different job:",
            "the Backend for Frontend module’s BFF shapes data for one front end; this BFF exists to hold OAuth tokens. One backend can do both.",
          ],
          [
            "OpenID Connect",
            "fits on top: with scope=openid the BFF also gets an ID token telling it who logged in (§6.1.2.4; its own module). This step skips the redirects through the browser: they’re the same as chapter 2, now ending at the BFF.",
          ],
        ),
      ],
      example: [code("http", "The session cookie, then a call through the BFF", exampleCode.bff)],
    },
  ),

  refresh: step(
    "Expiry and refresh",
    "Ten minutes later the access token has expired: the Orders API answers 401 (“401 · invalid_token (expired)”). The BFF sends its refresh token to Shop Accounts and gets a new access token and a new refresh token; the old one is now used up (“rt_1 used up → rt_2 issued”). The retry succeeds. Shop Accounts shows the limit (“refresh ends at 8 h, no later”).",
    {
      body: [
        p(
          "The pass only works for a short time, so a stolen one isn’t worth much. When it runs out, the guard uses the second ticket to get a new pass, and gets a new ticket too, because each ticket only works once. After a whole day, even the tickets stop, and you’ll be asked again.",
        ),
      ],
      example: [
        p(
          "A day ticket at the pool: you can go in and out with a new stamp each time, but it ends at closing time.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Refreshing (RFC 6749 §6):",
            "grant_type=refresh_token at the token endpoint. The BFF is a confidential client, so it also authenticates itself (RFC 10017 §6.1.2.2).",
          ],
          [
            "Public clients need more,",
            "because their refresh tokens are bearer tokens a script could steal. The authorization server (RFC 9700 §2.2.2, RFC 10017 §6.3.2.3) MUST rotate refresh tokens on each use or sender-constrain them; with rotation, if both the attacker and the app use the same token, the server sees the reuse and revokes the whole chain (RFC 9700 §4.14.2).",
          ],
          [
            "A maximum lifetime:",
            "the server MUST set one (or an idle expiry), and MUST NOT let rotation stretch it. With 10-minute access tokens and an 8-hour refresh token, the second refresh token lasts 7 h 50 min, and after 8 hours the user logs in again.",
          ],
          [
            "What’s gone:",
            "the implicit grant (tokens straight in the redirect URL) SHOULD NOT be used and the password grant MUST NOT be (RFC 9700 §2.1.2, §2.4); OAuth 2.1 omits both and makes PKCE the default (§10).",
          ],
        ),
      ],
      example: [code("http", "A refresh, with rotation", exampleCode.refresh)],
    },
  ),

  // ----- Scenario: a stolen authorization code ---------------------------------------------------
  "code-without-verifier": step(
    "Redeemed without the verifier",
    "The code from step 4 leaks: it’s in a URL, so browser history, a log or a Referer header can expose it (“code leaked”). The attacker’s server sends it to POST /token with Price Tracker’s public client_id, but without the code_verifier, which never left the page. Shop Accounts refuses (“no code_verifier · invalid_grant”).",
    {
      body: [
        p(
          "Someone picks up the claim ticket and tries to collect the pass. The desk asks for the secret word. They don’t know it, so they get nothing.",
        ),
      ],
      example: [p("Finding someone’s parcel-locker number is no use without the PIN.")],
    },
    {
      body: [
        list(
          [
            "A public client has no secret,",
            "so without PKCE a leaked code is enough to get tokens (RFC 9700 §4.5).",
          ],
          [
            "The challenge from step 2",
            "binds the code to whoever holds the verifier; the server MUST require it (RFC 9700 §2.1.1) and answers 400 with invalid_grant (RFC 7636 §4.6, RFC 6749 §5.2).",
          ],
          ["How codes leak:", "RFC 9700 §4.2–4.3 lists Referer headers and browser history."],
        ),
      ],
      example: [code("http", "The attacker’s token request", exampleCode.stolenCode)],
    },
  ),

  // ----- Scenario: token in localStorage meets XSS -----------------------------------------------
  "token-exfiltrated": step(
    "The token leaves the browser",
    "A browser-based version of Price Tracker keeps its tokens in localStorage. An injected script runs in the page (“script read localStorage”) and sends the access and refresh tokens to the attacker’s server, which calls the Orders API with them and gets your orders (“stolen token · 200 OK”). The API can’t tell it isn’t Price Tracker.",
    {
      body: [
        p(
          "The pass was in the page’s pocket, and a pickpocket got into the page. Now the thief uses the pass from their own home, and keeps renewing it with the ticket.",
        ),
      ],
      example: [p("Leaving your house key under the doormat: anyone who looks there can copy it.")],
    },
    {
      body: [
        list(
          [
            "Injected script has the same rights as the app’s own code,",
            "and localStorage is readable by any script on the origin (RFC 10017 §5, §8.5).",
          ],
          [
            "A stolen refresh token",
            "keeps working until it expires or the server spots reuse (§5.2.1).",
          ],
          [
            "With the BFF",
            "there’s no token in the browser to take. The script can still call the BFF through the page while it’s open (§5.1.4), so preventing XSS (output encoding, CSP) still matters.",
          ],
        ),
      ],
      example: [code("text", "Stored, then stolen", exampleCode.xss)],
    },
  ),
};
