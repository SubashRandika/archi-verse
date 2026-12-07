import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { afterSignOut, claimChecks, exampleCode, rotation, twoKinds } from "./shared";

/**
 * JWT module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/jwt.md (approved 2026-12-07).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: What's inside ----------------------------------------------------------------
  "ask-or-read": step(
    "Ask, or read it yourself",
    "Price Tracker calls the Orders API with an opaque token. The API can’t read it (“token: 8xLOxBtZp8 · ?”), so it has to ask Shop Accounts (“asks on every call”). Then Price Tracker calls again with a JWT: the API checks it on the spot, with no call to Shop Accounts (“checked here · no call”).",
    {
      body: [
        p(
          "Imagine a ticket with only a number on it. The person at the door has to phone the office every time: “Is number 8 allowed in?” Now imagine a ticket that says “Ana, orders, until ten past ten”, with the office’s stamp on it. The person at the door can just read it.",
        ),
      ],
      example: [
        p(
          "A cloakroom tag means nothing without the cloakroom. A stamped train ticket can be checked by any inspector.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "An opaque token is only a reference",
            "the API asks the authorization server what it means (token introspection, RFC 7662): a network call, and a dependency, on each request or each cache miss.",
          ],
          [
            "A JWT carries the facts by value (RFC 7519)",
            "claims as JSON, signed by the issuer. The API checks it with the issuer’s public key, which it already has.",
          ],
          [
            "OAuth allows both (OAuth 2.1 §1.4)",
            "an access token’s format is between the authorization server and the API. RFC 9068 defines the JWT format used here.",
          ],
          [
            "The trade",
            "no call per request, but no way to ask “is it still good?” either (step 8).",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Two kinds of token",
          twoKinds({
            opaque: "ask Shop Accounts; cancel any time",
            jwt: "check it here; good till it expires",
          }),
        ),
      ],
    },
  ),

  "three-parts": step(
    "Three parts",
    "Shop Accounts gives Price Tracker a token, and it opens up in front: the header (“alg ES256 · kid 2026-12”), then the payload (“sub 24400320 · orders:read”), then the signature (“64 bytes of proof”). The wires between them are the dots in the token.",
    {
      body: [
        p(
          "The ticket has three pieces. The first says what kind of stamp it has. The second says who it’s for and what they may do. The third is the stamp itself.",
        ),
      ],
      example: [p("A letter with a letterhead, the message, and a signature at the bottom.")],
    },
    {
      body: [
        list(
          [
            "Three base64url parts joined by dots (RFC 7519 §3, RFC 7515)",
            "header.payload.signature. Base64url is an encoding that’s safe in URLs and headers.",
          ],
          [
            "The header",
            "how the token is signed. It holds alg, kid (which key) and typ (at+jwt for an access token, RFC 9068 §2.1).",
          ],
          [
            "The payload",
            "the claims. RFC 7519 §4.1 registers iss, sub, aud, exp, nbf, iat and jti, all optional there; RFC 9068 §2.2 requires iss, exp, aud, sub, client_id, iat and jti in an access token.",
          ],
          ["The signature", "proof over the first two parts, exactly as they’re sent."],
          [
            "Strictly speaking",
            "this is a JWT in the JWS format. A JWT can also be encrypted (JWE), in five parts.",
          ],
        ),
      ],
      example: [code("text", "A real JWT (line breaks added)", exampleCode.wholeToken)],
    },
  ),

  readable: step(
    "Readable, not secret",
    "The header and the payload turn amber: anyone who holds the token can read them, with no key at all (“anyone can read this”). The signature doesn’t hide anything (“proves, doesn’t hide”).",
    {
      body: [
        p(
          "The stamp doesn’t hide the writing. Anyone who finds the ticket can read it, like a postcard. So we never write secrets on it.",
        ),
      ],
      example: [
        p(
          "A postcard with a wax seal: everyone can read it, but nobody can change it without breaking the seal.",
        ),
      ],
    },
    {
      body: [
        list(
          ["Encoding isn’t encryption", "decoding needs no key: two lines in any browser console."],
          [
            "Leave private data out",
            "RFC 7519 §12 calls it the simplest way to avoid privacy problems. No passwords, card numbers or internal notes.",
          ],
          [
            "Clients don’t read access tokens",
            "RFC 9068 §6: the client MUST NOT inspect an access token, because its format may change at any time. A front end that wants a name to show uses the ID token’s claims, or an API.",
          ],
          [
            "Decoding isn’t checking",
            "a front end may decode its own ID token to show a name, but hiding a button isn’t security: only the API’s check counts.",
          ],
        ),
      ],
      example: [code("text", "Reading a payload in the browser console", exampleCode.decode)],
    },
  ),

  // ----- Chapter 2: Trusting it --------------------------------------------------------------------
  signing: step(
    "Signing",
    "Shop Accounts takes the header and the payload, and works on them with a key only it has (“private key · never leaves”). Out comes the signature (“signed: ES256”), and the finished token goes to Price Tracker.",
    {
      body: [
        p(
          "The office has a special stamp that only it owns. It presses the stamp onto the ticket, and the stamp’s picture depends on every letter of the writing. Everyone has a card showing how to check the stamp, but nobody else can make one.",
        ),
      ],
      example: [
        p("A wax seal: anyone can recognise the king’s seal, but only the king has the ring."),
      ],
    },
    {
      body: [
        list(
          [
            "What gets signed",
            "the text base64url(header) + “.” + base64url(payload) (RFC 7515 §5.2). The payload can’t change without changing the signature.",
          ],
          [
            "A key pair (RS256, ES256)",
            "the private key signs, the public key only checks. Any number of APIs can hold the public key, and none of them can make a token. RFC 9068 §2.1 recommends it.",
          ],
          [
            "A shared secret (HS256)",
            "one secret both signs and checks, so everyone who can check can also forge. It’s fine when one service does both. The key MUST be at least 256 bits (RFC 7518 §3.2).",
          ],
          [
            "ES256 or RS256",
            "ES256 signatures are 64 bytes; RS256’s are at least 256. RFC 9068 requires servers to support RS256.",
          ],
        ),
      ],
      example: [code("text", "Three common algorithms", exampleCode.algorithms)],
    },
  ),

  "check-signature": step(
    "Checking the signature",
    "The Orders API fetches Shop Accounts’ public keys once (“keys cached”). Price Tracker calls, and the API finds the right key and checks the signature (“kid 2026-12 · signature ✓”). Then someone edits the payload (“orders:write”). Now the signature doesn’t fit (“doesn’t match ✗”), and the API refuses it (“401 · invalid_token”).",
    {
      body: [
        p(
          "The person at the door looks at the stamp. If even one letter on the ticket was changed, the stamp doesn’t fit the writing any more, and the ticket goes in the bin.",
        ),
      ],
      example: [p("A jigsaw piece: cut it a little differently and it won’t fit.")],
    },
    {
      body: [
        list(
          [
            "Find the key",
            "kid is a hint (RFC 7515 §4.1.4) that picks one key from the issuer’s JWKS.",
          ],
          [
            "Choose the algorithm yourself",
            "the API decides which alg values it accepts, and each key is used with exactly one (RFC 8725 §3.1). It doesn’t just do what the header says (scenario “alg: none”).",
          ],
          [
            "Use the issuer’s keys only",
            "the key MUST belong to iss (RFC 8725 §3.8). Don’t follow key URLs found in the token itself (§3.10).",
          ],
          ["All or nothing", "if any check fails, the JWT MUST be rejected (RFC 7519 §7.2)."],
          [
            "Use a library",
            "jose, java-jwt, PyJWT or Microsoft.IdentityModel, for example. This isn’t code to write by hand.",
          ],
        ),
      ],
      example: [code("text", "Verifying a JWT with jose (JavaScript)", exampleCode.verify)],
    },
  ),

  "check-claims": step(
    "Checking the claims",
    "The signature is fine, so now the API reads what the token says, one claim at a time: “typ at+jwt ✓”, “iss ✓ · aud ✓”, “exp ✓ · 10 min left” and “scope orders:read ✓”. Then it answers with the orders.",
    {
      body: [
        p(
          "A real stamp isn’t enough. The person at the door also checks: is this ticket from our office, for this door, and not out of date? And does it let you do what you’re asking?",
        ),
      ],
      example: [p("A genuine train ticket still has to be for this train, today.")],
    },
    {
      body: [
        list(
          [
            "A valid signature says who wrote it, not that it’s for you",
            "RFC 9068 §4 requires an API to check that typ is at+jwt (so an ID token can’t pass), iss matches exactly, aud names this API, and the time is before exp (a few minutes’ leeway is allowed).",
          ],
          ["No unsigned tokens", "alg: none MUST be rejected (RFC 9068 §4)."],
          [
            "Then authorise",
            "scope says what the client may do; whether Ana may see this particular order is still the API’s decision.",
          ],
          [
            "Errors (RFC 6750 §3.1)",
            "a failed check is 401 with invalid_token; too little scope is 403 with insufficient_scope.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "The checks, claim by claim",
          claimChecks({
            typ: "an access token",
            iss: "the issuer I trust",
            aud: "me",
            exp: "later than now (10:00 UTC)",
            scope: "enough for GET /orders",
          }),
        ),
      ],
    },
  ),

  // ----- Chapter 3: Living with it -----------------------------------------------------------------
  "changing-keys": step(
    "Changing keys",
    "Shop Accounts makes a new key and publishes both (“keys: 2026-12 + 2027-01”). The next token is signed with the new one (“kid 2027-01”). The API doesn’t know that key (“kid 2027-01 · unknown”), so it fetches the keys again (“keys refreshed”) and accepts the token. A token signed with the old key still works too (“old key · still ✓”).",
    {
      body: [
        p(
          "Every so often the office gets a new stamp, in case someone copied the old one. For a little while both stamps are good, so nobody with an older ticket is turned away.",
        ),
      ],
      example: [p("New banknotes come out, and the shops take the old ones for a while too.")],
    },
    {
      body: [
        list(
          [
            "The method (OpenID Connect Core §10.1.1)",
            "add the new key to the JWKS, start signing with it, and show the change with kid. An API that meets an unknown kid fetches the JWKS again.",
          ],
          [
            "Keep the old public key",
            "it SHOULD stay published for a while, at least until the last token signed with it has expired.",
          ],
          [
            "Limit the refetching",
            "made-up kid values could make the API hammer Shop Accounts, so libraries wait between fetches.",
          ],
          [
            "In an emergency",
            "if the private key leaks, remove the key at once: every token it signed stops working, as soon as the APIs’ caches refresh.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "A key change, hour by hour",
          rotation({
            before: "signing with 2026-12",
            publish: "publish the new key first",
            switched: "signing with 2027-01",
            expired: "the last 2026-12 token expires",
            remove: "remove the old key",
          }),
        ),
      ],
    },
  ),

  "no-taking-back": step(
    "You can’t take it back",
    "Ana signs out at Shop Accounts (“10:03 · signed out”). Price Tracker sends the same token again; it’s properly signed and not expired, so the API accepts it (“10:05 · still valid”). Only at ten past ten does it stop (“10:10 · expired”). One remedy: the API keeps a list of tokens to refuse (“denylist: jti 5f1c…”).",
    {
      body: [
        p(
          "Once a stamped ticket is out, the office can’t reach out and tear it up. It works until the time printed on it. So the office makes tickets that only last ten minutes, and you get a fresh one when you need it.",
        ),
      ],
      example: [
        p("A day pass at the zoo works all day, even if you change your mind about going."),
      ],
    },
    {
      body: [
        list(
          [
            "No call means no news",
            "the API never asks Shop Accounts, so it can’t learn that Ana signed out, changed her password or lost her rights.",
          ],
          [
            "Short lifetimes are the main answer",
            "servers SHOULD issue short-lived tokens (OAuth 2.1 §7.1.3.5), with a refresh token to get new ones (its own module).",
          ],
          [
            "A denylist",
            "a list of jti values, kept only until each token’s exp, gives instant revocation, but brings back a lookup on every request.",
          ],
          [
            "Or don’t use a JWT",
            "if you need instant sign-out and have one server, a session cookie or an opaque token is simpler. JWTs pay off when many services check tokens on their own.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "A sign-out the API never hears about",
          afterSignOut({
            issued: "token issued, exp 10:10",
            signedOut: "Ana signs out at Shop Accounts",
            accepted: "(nothing told the API)",
            expired: "invalid_token (expired)",
          }),
        ),
      ],
    },
  ),

  // ----- Scenario: alg: none -----------------------------------------------------------------------
  "checks-itself": step(
    "The token that checks itself",
    "This version of the Orders API reads alg from the token and does what it says. An attacker writes their own token: a header with “alg: none”, a payload that says “sub 24400320 · orders:write”, and a signature that’s “empty”. The API skips the check and lets them cancel an order (“no check · 200 OK”).",
    {
      body: [
        p(
          "The ticket says “please don’t look at my stamp”, and the person at the door didn’t look.",
        ),
      ],
      example: [p("A visitor’s badge that says “no need to check me”.")],
    },
    {
      body: [
        list(
          [
            "The header is written by whoever made the token",
            "it can’t be trusted to choose the check.",
          ],
          [
            "The rules",
            "implementations MUST NOT accept unsigned tokens by default (RFC 7518 §3.6), and an API MUST reject an access token with alg: none (RFC 9068 §4).",
          ],
          [
            "A relative (RFC 8725 §2.1)",
            "changing RS256 to HS256, so that the public key gets used as the secret.",
          ],
          [
            "One fix covers both (§3.1)",
            "the API lists the algorithms it accepts, and each key works with exactly one.",
          ],
        ),
      ],
      example: [code("text", "Who chooses the check?", exampleCode.algNone)],
    },
  ),

  // ----- Scenario: a guessable secret --------------------------------------------------------------
  "cracked-at-home": step(
    "Cracked at home",
    "This version of the shop signs with HS256 and a short secret. The attacker is an ordinary customer with a real token of their own. At home, without calling anyone, they try secrets until one makes the same signature (“secret found: shop2026”). They sign a token as Ana (“sub 24400320”, “signature ✓”), and the API accepts it (“can’t tell · 200 OK”).",
    {
      body: [
        p(
          "The office’s stamp was a potato with a star cut into it. Someone at home looked at their own ticket and carved the same potato.",
        ),
      ],
      example: [p("A lock you can take home and try every combination on.")],
    },
    {
      body: [
        list(
          [
            "One token is enough to test guesses against",
            "it happens offline, with no rate limit and nothing in the logs (RFC 8725 §2.2).",
          ],
          [
            "Use a real key",
            "passwords a person can remember MUST NOT be used as an HS256 key (§3.5). It MUST be at least 256 bits (RFC 7518 §3.2), from a random generator.",
          ],
          ["Or use a key pair", "then there’s no shared secret to guess."],
          [
            "If a secret leaks",
            "change it: every token signed with the old one becomes worthless.",
          ],
        ),
      ],
      example: [code("text", "A weak secret, and a strong one", exampleCode.secret)],
    },
  ),
};
