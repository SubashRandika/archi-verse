import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * OpenID Connect module, English. SERVER ONLY.
 * Source: docs/modules/openid-connect.md (approved 2026-12-07).
 */
export const en: LocaleText = {
  chapters: {
    who: "Who signed in?",
    "sign-in": "Signing in",
    accounts: "Accounts and sessions",
  },
  scenarios: {
    "match-by-email": {
      title: "Matching accounts by email",
      summary:
        "Price Tracker looks users up by email. A stranger signs in through another provider with Ana’s unverified address, and gets Ana’s account.",
    },
    "id-token-to-api": {
      title: "The ID token sent to the API",
      summary:
        "A browser-only version sends its ID token to the Orders API. It’s genuine but meant for Price Tracker, so the API refuses it.",
    },
  },
  steps: enSteps,
  messages: {
    "open-app": "Ana opens Price Tracker",
    "orders-token": "GET /orders, with an access token",
    "orders-200": "The orders, but not who is asking",
    "discovery-request": "GET the provider’s configuration",
    "discovery-response": "Shop Accounts’ configuration",
    "jwks-request": "GET the provider’s public keys",
    "jwks-response": "The public keys (a JWK Set)",
    "login-click": "“Sign in with Shop Accounts”",
    "redirect-authorize": "302 to Shop Accounts, with a login cookie",
    "authorize-request": "GET /authorize, with scope=openid and a nonce",
    "login-page": "The login and consent page",
    "login-allow": "Ana logs in and allows it",
    "redirect-code": "302 back to /auth/callback, with the code and state",
    callback: "The code and state reach the server",
    "token-request": "POST /token, with the code, secret and PKCE verifier",
    "token-response": "An access token and an ID token",
    "id-token": "The ID token, decoded",
    "userinfo-request": "GET /userinfo, with the access token",
    "userinfo-response": "Ana’s claims",
    "find-user": "Look up by issuer and subject",
    "no-user": "Not found: a new user",
    "add-user": "Add Ana and her login",
    "set-cookie": "Set-Cookie: Price Tracker’s own session",
    "other-login": "Sign in with Other Login",
    "other-redirect": "302 back to Price Tracker, with Other Login’s code",
    "other-callback": "Other Login’s code reaches the server",
    "other-token-request": "POST /token, at Other Login",
    "other-token-response": "Other Login’s ID token: same email, its own sub",
    "find-other": "Look up Other Login’s issuer and subject",
    "logout-click": "Ana clicks “Sign out”",
    "redirect-logout": "302 to Shop Accounts’ /logout; the cookie is cleared",
    "end-session": "GET /logout, with id_token_hint",
    "redirect-home": "302 back to Price Tracker",
    "shop-logout": "Ana signs out on the shop’s own site",
    "logout-token": "POST a logout token to Price Tracker",
    "logout-200": "200: session ended",
    "stranger-login": "A stranger signs in at Other Login",
    "stranger-token-response": "An ID token with Ana’s email, not verified",
    "find-by-email": "Look up by email (the mistake)",
    "anas-row": "Found: Ana’s account",
    "stranger-cookie": "A session as Ana, for the stranger",
    "id-token-bearer": "GET /orders, with the ID token",
    "401-audience": "401: invalid_token",
  },
  components: {
    browser: {
      name: "Price Tracker page",
      kind: "Browser",
      beginner: {
        summary: "The Price Tracker app, open in your browser.",
        analogy: "Like the shop window you look through.",
        jobs: ["Has the “Sign in” button", "Takes you to the front desk and back"],
      },
      advanced: {
        summary:
          "The front end. Its tab is redirected to the provider and back, and it holds only the Relying Party’s session cookie.",
        howItWorks:
          "It follows redirects: to the server’s /auth/login, on to the provider’s /authorize, back to /auth/callback. The server’s cookies travel with it; the tokens never reach it.",
        responsibilities: [
          "Start the sign-in and the sign-out",
          "Carry the redirects",
          "Keep the session cookie",
        ],
        inputs: ["Redirects", "The session cookie"],
        outputs: ["Requests to the server, with the cookie", "The login at the provider"],
        technologies: ["Any browser"],
        examples: ["signed in · session cookie"],
        advantages: ["No token in the browser to steal", "The app never sees the shop password"],
        limitations: ["Signing in leaves the app for a moment, through redirects"],
      },
      talksTo: ["Price Tracker server", "Shop Accounts", "Other Login"],
    },
    accounts: {
      name: "Shop Accounts",
      kind: "OpenID Provider",
      beginner: {
        summary: "The shop’s front desk, which knows who you are.",
        analogy: "Like a reception that checks your ID and writes you a name card.",
        jobs: ["Checks who you are", "Writes signed name cards", "Reads out your name and email"],
      },
      advanced: {
        summary: "The OpenID Provider: Discovery, login, ID tokens, UserInfo, JWKS and logout.",
        howItWorks:
          "It’s an OAuth 2.0 authorization server that also understands scope=openid. It logs the user in, copies the nonce into an ID token, signs it with its private key and publishes the public key at jwks_uri.",
        responsibilities: [
          "Authenticate the user",
          "Issue signed ID tokens",
          "Publish its configuration and keys",
          "Answer UserInfo requests",
          "Tell Relying Parties about a logout",
        ],
        inputs: ["Authentication and token requests", "Logout requests"],
        outputs: ["ID tokens and access tokens", "Claims about the user", "Logout tokens"],
        technologies: [
          "Keycloak",
          "Auth0",
          "Okta",
          "Microsoft Entra ID",
          "Amazon Cognito",
          "Google Identity",
        ],
        examples: ["issuer: accounts.shop.example", "login ✓ · allow profile, email"],
        advantages: [
          "One login, and one place for multi-factor checks, for many apps",
          "Apps never handle passwords",
        ],
        limitations: ["If it’s down, nobody can sign in", "It knows which apps you use"],
      },
      talksTo: ["Price Tracker page", "Price Tracker server"],
    },
    server: {
      name: "Price Tracker server",
      kind: "Relying Party",
      beginner: {
        summary: "Price Tracker’s back office, which checks the name card and remembers you.",
        analogy: "Like an office that trusts the reception’s name cards, after a good look.",
        jobs: ["Checks the name card", "Remembers who you are", "Forgets you when you sign out"],
      },
      advanced: {
        summary:
          "The Relying Party: a confidential client that runs the sign-in, validates ID tokens, calls UserInfo, stores users by iss + sub, keeps the session and handles logout.",
        howItWorks:
          "It reads the provider’s configuration, saves a nonce, state and PKCE verifier for each sign-in, swaps the code at /token with its client secret, checks the ID token’s claims and signature, and then sets its own session cookie.",
        responsibilities: [
          "Start the sign-in, with a nonce and state",
          "Validate the ID token",
          "Find or create the user",
          "Keep and end its own session",
        ],
        inputs: ["The authorization code", "ID tokens and claims", "Logout tokens"],
        outputs: ["Authentication, token and UserInfo requests", "A session cookie"],
        technologies: [
          "openid-client (Node)",
          "Auth.js",
          "Spring Security",
          "ASP.NET Core OpenIdConnect",
          "Authlib (Python)",
        ],
        examples: ["nonce + state saved", "ID token valid · sub 24400320"],
        advantages: ["Keeps the secret and the tokens on the server", "Stores no passwords"],
        limitations: ["Every check matters: skipping one can let someone else in"],
      },
      talksTo: ["Price Tracker page", "Shop Accounts", "Users DB", "Other Login"],
    },
    api: {
      name: "Orders API",
      kind: "Resource server",
      beginner: {
        summary: "The counter with your orders, which takes passes, not name cards.",
        analogy: "Like a cinema door that wants a ticket, not a passport.",
        jobs: ["Checks the pass", "Says no to name cards"],
      },
      advanced: {
        summary: "A resource server that accepts access tokens meant for it and refuses ID tokens.",
        howItWorks:
          "It checks each Bearer token’s validity, expiry, scope and audience. An ID token fails the audience check, because its aud is the client’s client_id.",
        responsibilities: ["Validate access tokens", "Refuse tokens meant for someone else"],
        inputs: ["Requests with a Bearer token"],
        outputs: ["Orders", "401 errors"],
        technologies: ["Any HTTP API with token validation"],
        examples: ["access token · for this API", "aud = price-tracker · not me"],
        advantages: ["Doesn’t need to know how the user signed in"],
        limitations: ["Without an audience check, it would accept the wrong tokens"],
      },
      talksTo: ["Price Tracker server"],
    },
    db: {
      name: "Users DB",
      kind: "Database",
      beginner: {
        summary: "Price Tracker’s list of the people it knows.",
        analogy: "Like a school’s list of student numbers.",
        jobs: ["Remembers each person’s number from each desk"],
      },
      advanced: {
        summary: "Users, and their logins keyed by (issuer, subject).",
        howItWorks:
          "Each row of user_logins joins one provider’s iss + sub to one of Price Tracker’s own users. A user with two linked providers has two rows.",
        responsibilities: ["Keep each login unique", "Join logins to users"],
        inputs: ["Lookups by issuer and subject"],
        outputs: ["The user’s id, or nothing"],
        technologies: ["PostgreSQL", "MySQL", "Any database"],
        examples: ["new user · iss + sub 24400320", "same email · different user"],
        advantages: ["A changed email doesn’t lock anyone out", "No passwords to leak"],
        limitations: ["Moving to another provider means linking everyone again"],
      },
      talksTo: ["Price Tracker server"],
    },
    other: {
      name: "Other Login",
      kind: "Another OpenID Provider",
      beginner: {
        summary: "Another front desk you could sign in with.",
        analogy: "Like a second club that gives out its own member numbers.",
        jobs: ["Writes its own name cards"],
      },
      advanced: {
        summary:
          "A second OpenID Provider with its own iss; its sub values mean nothing at Shop Accounts.",
        howItWorks:
          "It speaks the same protocol, with its own issuer, keys and users. The same person gets a different sub here, and it decides for itself whether to verify emails.",
        responsibilities: ["Authenticate its own users", "Issue its own ID tokens"],
        inputs: ["Authentication and token requests"],
        outputs: ["ID tokens with its own iss and sub"],
        technologies: ["Any OpenID Provider"],
        examples: ["email not verified"],
        advantages: ["Gives people a choice of login"],
        limitations: ["Its claims are only as good as its own checks"],
      },
      talksTo: ["Price Tracker page", "Price Tracker server"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    who: "signed in? who?",
    "for-this-api": "access token · for this API",
    "role-op": "OpenID Provider · says who",
    "role-rp": "Relying Party · asks who",
    issuer: "issuer: accounts.shop.example",
    cached: "endpoints + keys cached",
    saved: "nonce + state saved",
    consent: "login ✓ · allow profile, email",
    "state-ok": "state ✓",
    tokens: "id_token + access_token",
    "iss-aud": "iss ✓ · aud ✓",
    "exp-nonce": "exp ✓ · nonce ✓",
    signature: "signature ✓ (kid 2026-11)",
    valid: "ID token valid · sub 24400320",
    "sub-matches": "sub matches ✓ · Ana Perera",
    "new-user": "new user · iss + sub 24400320",
    "signed-in": "signed in · session cookie",
    "different-user": "same email · different user",
    "op-signed-out": "signed out at Shop Accounts",
    "signed-in-again": "signed in again",
    "logout-token-ok": "logout token ✓ · session ended",
    unverified: "email not verified",
    "by-email": "matched by email · Ana’s account",
    "wrong-aud": "aud = price-tracker · not me",
  },
  glossary: {
    oidc: {
      term: "OpenID Connect",
      definition: "A standard on top of OAuth 2.0 that tells an app who signed in.",
    },
    "openid-provider": {
      term: "OpenID Provider",
      definition: "The server that signs users in and issues ID tokens: here, Shop Accounts.",
    },
    "relying-party": {
      term: "Relying Party",
      definition:
        "The app that relies on the provider to say who the user is: here, Price Tracker.",
    },
    "id-token": {
      term: "ID token",
      definition: "A signed token for the app, saying who signed in, when and at which provider.",
    },
    discovery: {
      term: "Discovery",
      definition:
        "Reading a provider’s endpoints and settings from /.well-known/openid-configuration.",
    },
    issuer: {
      term: "Issuer",
      definition: "The URL that names a provider; it’s the iss claim in its ID tokens.",
    },
    jwks: {
      term: "JWKS",
      definition: "JSON Web Key Set: a provider’s public keys, for checking its signatures.",
    },
    "openid-scope": {
      term: "openid scope",
      definition: "The scope that turns an OAuth request into an OpenID Connect sign-in.",
    },
    nonce: {
      term: "Nonce",
      definition:
        "A one-time random value that comes back inside the ID token, proving it was made for this sign-in.",
    },
    "token-response-oidc": {
      term: "Token response (OIDC)",
      definition: "OAuth’s answer from /token, with an id_token added.",
    },
    "id-token-validation": {
      term: "ID token validation",
      definition: "Checking iss, aud, exp, nonce and the signature before trusting an ID token.",
    },
    claim: {
      term: "Claim",
      definition: "One statement about the user or the token, such as sub, email or exp.",
    },
    userinfo: {
      term: "UserInfo endpoint",
      definition: "The provider’s URL that returns claims about the user, for an access token.",
    },
    "standard-claims": {
      term: "Standard claims",
      definition: "The claim names OpenID Connect defines, such as name, email and picture.",
    },
    subject: {
      term: "Subject (sub)",
      definition: "The provider’s own identifier for a user; it’s never given to anyone else.",
    },
    "account-linking": {
      term: "Account linking",
      definition: "Connecting logins from two providers to one account, on purpose.",
    },
    "rp-session": {
      term: "RP session",
      definition: "The app’s own sign-in, usually a cookie, separate from the provider’s.",
    },
    "rp-initiated-logout": {
      term: "RP-initiated logout",
      definition: "The app sends the browser to the provider to sign out there too.",
    },
    "back-channel-logout": {
      term: "Back-channel logout",
      definition: "The provider tells the app’s server directly that a user signed out.",
    },
    "logout-token": {
      term: "Logout token",
      definition: "The signed token a provider sends in a back-channel logout.",
    },
  },
};
