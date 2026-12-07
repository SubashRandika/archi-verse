import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * JWT module, English. SERVER ONLY.
 * Source: docs/modules/jwt.md (approved 2026-12-07).
 */
export const en: LocaleText = {
  chapters: {
    inside: "What’s inside",
    trust: "Trusting it",
    living: "Living with it",
  },
  scenarios: {
    "alg-none": {
      title: "alg: none",
      summary:
        "A careless API lets the token choose how it’s checked. An attacker’s token says “don’t check me”, and gets in.",
    },
    "guessable-secret": {
      title: "A guessable secret",
      summary:
        "The shop signs tokens with a short shared secret. An attacker guesses it at home, and signs a token as Ana.",
    },
  },
  steps: enSteps,
  messages: {
    "opaque-call": "GET /orders, with an opaque token",
    introspect: "POST /introspect: what does this token mean?",
    "introspect-200": "It’s Ana’s, and it may read orders",
    "orders-200": "The orders",
    "jwt-call": "GET /orders, with a JWT",
    "token-issued": "The new access token, a JWT",
    decoded: "The header and the payload, decoded",
    "signing-input": "The text that gets signed",
    "jwks-request": "GET the public keys",
    "jwks-response": "The public keys (a JWK Set)",
    "edited-call": "GET /orders, with an edited JWT",
    "401-invalid": "401: the signature doesn’t match",
    "token-new-key": "A token signed with the new key",
    "new-key-call": "GET /orders, with a token from the new key",
    "jwks-two": "Both public keys",
    "401-expired": "401: the token expired",
    "none-call": "Cancel an order, with a token nobody signed",
    "cancelled-200": "Order 1042 is cancelled",
    "forged-call": "GET /orders, with a forged token",
  },
  components: {
    tracker: {
      name: "Price Tracker server",
      kind: "OAuth client",
      beginner: {
        summary: "The helper that carries the ticket.",
        analogy: "Like a friend who takes your train ticket to the gate for you.",
        jobs: ["Gets a ticket from the office", "Shows it at the door"],
      },
      advanced: {
        summary:
          "The OAuth client: gets the token, sends it as a Bearer token, and treats it as opaque.",
        howItWorks:
          "It gets an access token from /token, keeps it on the server, and adds it to each call in the Authorization header. It doesn’t read what’s inside.",
        responsibilities: ["Get tokens", "Send them to the right API", "Keep them safe"],
        inputs: ["Access tokens"],
        outputs: ["API calls with a Bearer token"],
        technologies: ["Any HTTP client"],
        examples: ["Authorization: Bearer eyJ0eXAi…"],
        advantages: ["Works the same with a JWT or an opaque token"],
        limitations: ["Whoever steals its token can use it until it expires"],
      },
      talksTo: ["Shop Accounts", "Orders API"],
    },
    accounts: {
      name: "Shop Accounts",
      kind: "Issuer",
      beginner: {
        summary: "The office that writes and stamps tickets.",
        analogy: "Like a ticket office with its own special stamp.",
        jobs: ["Writes the ticket", "Stamps it", "Shows everyone what its stamp looks like"],
      },
      advanced: {
        summary: "The issuer: holds the private key, signs JWTs and publishes the public keys.",
        howItWorks:
          "It writes the header and the claims, signs them with its private key, and publishes the matching public key at its jwks_uri. Once a token is issued, it isn’t asked about it again.",
        responsibilities: [
          "Protect the private key",
          "Issue short-lived tokens",
          "Publish the public keys",
          "Change keys from time to time",
        ],
        inputs: ["Token requests", "Introspection requests (opaque tokens)"],
        outputs: ["Signed JWTs", "A JWK Set"],
        technologies: ["Keycloak", "Auth0", "Okta", "Microsoft Entra ID", "Amazon Cognito"],
        examples: ["private key · never leaves", "keys: 2026-12 + 2027-01"],
        advantages: ["APIs don’t have to call it for every request"],
        limitations: ["Can’t take back a JWT it has issued"],
      },
      talksTo: ["Price Tracker server", "Orders API"],
    },
    api: {
      name: "Orders API",
      kind: "Resource server",
      beginner: {
        summary: "The door where tickets are checked.",
        analogy: "Like a ticket inspector who knows the office’s stamp by heart.",
        jobs: ["Checks the stamp", "Reads the ticket", "Says yes or no"],
      },
      advanced: {
        summary: "The resource server: verifies the signature and the claims on every request.",
        howItWorks:
          "It keeps the issuer’s public keys in memory, picks one by kid, checks the signature with an algorithm it has chosen itself, and then checks typ, iss, aud, exp and scope.",
        responsibilities: [
          "Verify every token",
          "Accept only the algorithms it lists",
          "Refuse tokens meant for someone else",
        ],
        inputs: ["Requests with a JWT", "The issuer’s public keys"],
        outputs: ["Orders", "401 and 403 errors"],
        technologies: [
          "jose (JavaScript)",
          "java-jwt",
          "Spring Security",
          "PyJWT",
          "Microsoft.IdentityModel (.NET)",
        ],
        examples: ["kid 2026-12 · signature ✓", "401 · invalid_token"],
        advantages: ["No network call per request", "Works even if Shop Accounts is down"],
        limitations: ["Doesn’t hear about sign-outs"],
      },
      talksTo: ["Price Tracker server", "Shop Accounts"],
    },
    header: {
      name: "Header",
      kind: "Part 1 of the token",
      beginner: {
        summary: "The piece that says what kind of stamp this is.",
        analogy: "Like the label on a parcel that says how it was sealed.",
        jobs: ["Says which stamp was used"],
      },
      advanced: {
        summary:
          "A JSON object with alg, kid and typ, base64url-encoded. The signature covers it, but it’s read before that’s checked.",
        howItWorks:
          "The API reads kid to find the right key and typ to see what kind of token it is. It compares alg with the algorithms it allows, and never lets it choose on its own.",
        responsibilities: ["Name the algorithm (alg)", "Name the key (kid)", "Name the type (typ)"],
        inputs: ["The issuer’s choices"],
        outputs: ["Hints for the API"],
        technologies: ["JOSE header (RFC 7515)"],
        examples: ['{"typ":"at+jwt","alg":"ES256","kid":"2026-12"}'],
        advantages: ["Lets keys and algorithms change over time"],
        limitations: ["Anyone can write one, so it can’t be trusted until it’s checked"],
      },
      talksTo: ["Payload"],
    },
    payload: {
      name: "Payload",
      kind: "Part 2 of the token",
      beginner: {
        summary: "The piece that says who you are and what you may do.",
        analogy: "Like the writing on a postcard: anyone can read it.",
        jobs: ["Says who the ticket is for", "Says what it allows, and until when"],
      },
      advanced: {
        summary: "The claims, as a JSON object, base64url-encoded: readable by anyone.",
        howItWorks:
          "Each claim is a name and a value. Some names are registered (iss, sub, aud, exp, iat, jti); others belong to a profile or an app, such as scope and client_id.",
        responsibilities: [
          "Say who it’s about (sub)",
          "Say who it’s for (aud)",
          "Say when it ends (exp)",
        ],
        inputs: ["What the issuer knows"],
        outputs: ["Claims for the API"],
        technologies: ["JWT claims set (RFC 7519)"],
        examples: ["sub 24400320 · orders:read"],
        advantages: ["The API needs no lookup to know who and what"],
        limitations: ["Not secret", "Can be out of date before it expires"],
      },
      talksTo: ["Header", "Signature"],
    },
    signature: {
      name: "Signature",
      kind: "Part 3 of the token",
      beginner: {
        summary: "The stamp that shows the ticket is real.",
        analogy: "Like a wax seal that breaks if anyone changes the letter.",
        jobs: ["Shows who wrote the ticket", "Shows nobody changed it"],
      },
      advanced: {
        summary: "Proof that the issuer wrote the first two parts and nobody changed them since.",
        howItWorks:
          "It’s computed over the encoded header and payload with the issuer’s key. Change one character of either, and it no longer verifies.",
        responsibilities: ["Prove who issued it", "Prove it wasn’t changed"],
        inputs: ["The header and the payload", "A private key (or a shared secret)"],
        outputs: ["64 bytes, for ES256"],
        technologies: ["ES256", "RS256", "HS256"],
        examples: ["signed: ES256", "doesn’t match ✗"],
        advantages: ["Can be checked without asking the issuer"],
        limitations: ["Doesn’t hide the content", "Doesn’t stop a copied token being used"],
      },
      talksTo: ["Payload"],
    },
    attacker: {
      name: "Attacker",
      kind: "Attacker",
      beginner: {
        summary: "Someone trying to get in with a made-up ticket.",
        analogy: "Like a person drawing their own train ticket at home.",
        jobs: ["Makes up tickets", "Hopes nobody checks them properly"],
      },
      advanced: {
        summary: "Forges tokens, using a careless check or a weak secret.",
        howItWorks:
          "It knows the format, which is public, and only needs the API to skip the signature check, or the secret to be guessable.",
        responsibilities: ["Write tokens that look right"],
        inputs: ["The public JWT format", "A real token of its own"],
        outputs: ["Forged tokens"],
        technologies: ["Anything that can send HTTP requests"],
        examples: ["alg: none", "secret found: shop2026"],
        advantages: ["None: it’s here to show what the checks stop"],
        limitations: ["Gets nowhere against a proper check and a strong key"],
      },
      talksTo: ["Orders API"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    opaque: "token: 8xLOxBtZp8 · ?",
    asks: "asks on every call",
    "checked-here": "checked here · no call",
    header: "alg ES256 · kid 2026-12",
    payload: "sub 24400320 · orders:read",
    signature: "64 bytes of proof",
    readable: "anyone can read this",
    proves: "proves, doesn’t hide",
    "private-key": "private key · never leaves",
    signed: "signed: ES256",
    "keys-cached": "keys cached",
    "sig-ok": "kid 2026-12 · signature ✓",
    edited: "orders:write",
    mismatch: "doesn’t match ✗",
    refused: "401 · invalid_token",
    typ: "typ at+jwt ✓",
    "iss-aud": "iss ✓ · aud ✓",
    exp: "exp ✓ · 10 min left",
    scope: "scope orders:read ✓",
    "two-keys": "keys: 2026-12 + 2027-01",
    "new-kid": "kid 2027-01",
    "unknown-kid": "kid 2027-01 · unknown",
    refreshed: "keys refreshed",
    "old-kid": "kid 2026-12",
    "old-ok": "old key · still ✓",
    "signed-out": "10:03 · signed out",
    "still-valid": "10:05 · still valid",
    expired: "10:10 · expired",
    denylist: "denylist: jti 5f1c…",
    "alg-none": "alg: none",
    "forged-claims": "sub 24400320 · orders:write",
    empty: "empty",
    "no-check": "no check · 200 OK",
    cracked: "secret found: shop2026",
    "as-ana": "sub 24400320",
    "sig-forged": "signature ✓",
    "cant-tell": "can’t tell · 200 OK",
  },
  glossary: {
    jwt: {
      term: "JWT",
      definition: "JSON Web Token: a compact, signed token that carries facts (claims) as JSON.",
    },
    "opaque-token": {
      term: "Opaque token",
      definition: "A token that’s only a random reference; its issuer must be asked what it means.",
    },
    "token-introspection": {
      term: "Token introspection",
      definition: "Asking the authorization server whether a token is good and what it allows.",
    },
    header: {
      term: "Header",
      definition: "A JWT’s first part: how it’s signed (alg), with which key (kid), and its type.",
    },
    payload: {
      term: "Payload",
      definition: "A JWT’s second part: its claims, readable by anyone.",
    },
    signature: {
      term: "Signature",
      definition: "A JWT’s third part: proof of who wrote it and that nobody changed it.",
    },
    base64url: {
      term: "Base64url",
      definition: "A way to write any data with letters, digits, - and _, safe in URLs.",
    },
    encoding: {
      term: "Encoding",
      definition: "Writing data in another form that anyone can turn back. It hides nothing.",
    },
    encryption: {
      term: "Encryption",
      definition: "Hiding data so that only someone with the right key can read it.",
    },
    "private-key": {
      term: "Private key",
      definition: "The half of a key pair that signs. Only its owner has it.",
    },
    "public-key": {
      term: "Public key",
      definition: "The half of a key pair that checks signatures. Anyone may have it.",
    },
    "shared-secret": {
      term: "Shared secret (HS256)",
      definition: "One key that both signs and checks, so whoever can check can also forge.",
    },
    kid: {
      term: "Key ID (kid)",
      definition: "A name in the header for the key that signed the token.",
    },
    "signature-verification": {
      term: "Signature verification",
      definition: "Checking that a signature fits the token’s text and the issuer’s key.",
    },
    "registered-claims": {
      term: "Registered claims",
      definition: "Claim names the JWT standard defines: iss, sub, aud, exp, nbf, iat and jti.",
    },
    "explicit-typing": {
      term: "Explicit typing (typ)",
      definition: "Saying what kind of JWT this is, so that one kind can’t pass for another.",
    },
    "key-rotation": {
      term: "Key rotation",
      definition: "Changing the signing key regularly, with both keys accepted for a while.",
    },
    "token-revocation": {
      term: "Token revocation",
      definition: "Making a token stop working before it expires.",
    },
    denylist: {
      term: "Denylist",
      definition: "A list of tokens to refuse even though they haven’t expired.",
    },
    stateless: {
      term: "Stateless",
      definition: "Needing nothing stored between requests: the token brings everything.",
    },
  },
};
