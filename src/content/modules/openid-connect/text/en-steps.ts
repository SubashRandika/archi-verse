import { code, leadInList as list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode, tokenChecks, twoTokens } from "./shared";

/**
 * OpenID Connect module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/openid-connect.md (approved 2026-12-07).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Who signed in? ---------------------------------------------------------------
  "what-and-who": step(
    "OAuth says what, OIDC says who",
    "Ana opens Price Tracker, and the server doesn’t know who it is (“signed in? who?”). It can call the Orders API with an access token from the OAuth 2.0 module (“access token · for this API”), but that token doesn’t say who is at the page. Then the two OpenID Connect roles appear: Shop Accounts (“OpenID Provider · says who”) and the server (“Relying Party · asks who”).",
    {
      body: [
        p(
          "Price Tracker can already look at orders, but it doesn’t know who you are. A key to a locker doesn’t say whose hand it’s in. So the shop’s front desk also gives Price Tracker a signed name card: “This is Ana. She just showed me who she is.”",
        ),
      ],
      example: [
        p("A hotel room card opens doors, but the reception’s guest list says who’s staying."),
      ],
    },
    {
      body: [
        list(
          [
            "OpenID Connect is an identity layer on top of OAuth 2.0 (Core §1.3):",
            "the Relying Party (RP, the client) asks the OpenID Provider (OP, the authorization server) to authenticate the user, and gets an ID token with claims about that sign-in, usually with an access token.",
          ],
          ["Ask for it with scope=openid:", "OpenID Connect requests MUST contain it (§3.1.2.1)."],
          [
            "An access token isn’t a sign-in.",
            "It’s meant for an API, may not say who the user is, and might have been issued to another app. Treating “I got a token” as “the user logged in” is the classic OAuth mistake that OpenID Connect fixes.",
          ],
          [
            "Not always needed:",
            "RFC 10017 §7.1: a first-party app can use OpenID Connect to sign in and then a plain session cookie, without access tokens between its own front end and back end.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Two tokens, two jobs",
          twoTokens({ access: "(what it may do)", id: "(who signed in, and when)" }),
        ),
      ],
    },
  ),

  discovery: step(
    "Discovery",
    "Price Tracker’s server fetches Shop Accounts’ configuration from /.well-known/openid-configuration; Shop Accounts shows its name (“issuer: accounts.shop.example”). Then the server fetches its public keys from jwks_uri and keeps both (“endpoints + keys cached”).",
    {
      body: [
        p(
          "Before anyone signs in, Price Tracker reads the front desk’s notice board: where to send people to log in, where to swap tickets, and what the desk’s stamp looks like, so it can spot fake name cards later.",
        ),
      ],
      example: [
        p(
          "Checking a bank’s real website for its phone number, instead of trusting a number in an email.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "The configuration",
            "lives at the issuer URL + /.well-known/openid-configuration (Discovery §4). It lists the issuer, authorization_endpoint, token_endpoint, userinfo_endpoint, jwks_uri, and the supported scopes and algorithms (§3).",
          ],
          [
            "Its issuer MUST be identical",
            "to the URL it was fetched from, and to the iss in every ID token (§4.3).",
          ],
          [
            "jwks_uri",
            "returns the provider’s public signing keys (a JWK Set), each with a kid. Providers rotate keys; clients cache the set and fetch it again when a token names a kid they don’t know.",
          ],
          [
            "Libraries do this for you",
            "(openid-client, Spring Security, ASP.NET Core): you configure the issuer URL and they read the rest.",
          ],
        ),
      ],
      example: [code("http", "Shop Accounts’ configuration", exampleCode.discovery)],
    },
  ),

  // ----- Chapter 2: Signing in -------------------------------------------------------------------
  "auth-request": step(
    "The authentication request",
    "Ana clicks “Sign in with Shop Accounts”. The server makes a nonce, a state and a PKCE verifier, saves them for her browser (“nonce + state saved”), and redirects the tab to /authorize with scope=openid profile email. She logs in and allows it (“login ✓ · allow profile, email”).",
    {
      body: [
        p(
          "Price Tracker sends you to the front desk with a note: “Please tell me who this is, and their name and email.” It also writes a secret number on the note and remembers it, so it can tell later that the name card was made for this visit.",
        ),
      ],
      example: [p("A numbered cloakroom tag: the coat you get back must have your number.")],
    },
    {
      body: [
        list(
          [
            "The same authorization code flow as OAuth (Core §3.1.2.1),",
            "plus openid in the scope. profile and email ask for those claims (§5.4).",
          ],
          [
            "nonce (§2, §15.5.2):",
            "a random value bound to the browser session, for example the hash of a value in an HttpOnly cookie. The provider copies it into the ID token, and the RP checks it, so a token from another sign-in can’t be replayed. It also protects against CSRF (RFC 9700 §2.1).",
          ],
          [
            "state and PKCE",
            "work as in the OAuth 2.0 module; RFC 9700 §2.1.1 recommends PKCE for confidential clients too.",
          ],
          [
            "Useful extras:",
            "prompt=login (log in again), prompt=none (no screens: fail if not already signed in) and max_age (how old the login may be; auth_time then comes back in the ID token).",
          ],
        ),
      ],
      example: [code("http", "The authentication request", exampleCode.authorize)],
    },
  ),

  "code-for-tokens": step(
    "Code for tokens",
    "Shop Accounts redirects the tab back to /auth/callback with a code. The server checks the state (“state ✓”), then swaps the code at /token with its client secret and PKCE verifier. The answer now carries an ID token next to the access token (“id_token + access_token”).",
    {
      body: [
        p(
          "You come back with a claim ticket. Price Tracker takes it to the desk, and this time it gets two things: the pass, and the signed name card.",
        ),
      ],
      example: [
        p(
          "At a conference desk you get both a badge with your name and a ticket for the workshops.",
        ),
      ],
    },
    {
      body: [
        list(
          ["The token request", "is the OAuth one (RFC 6749 §4.1.3), with client authentication."],
          ["The token response", "adds id_token (Core §3.1.3.3), a JWT signed by the provider."],
          [
            "The ID token is for the RP only:",
            "its aud is the RP’s client_id. It isn’t sent to APIs (scenario “The ID token sent to the API”).",
          ],
          [
            "Its exp isn’t the end of the session (§2):",
            "it only limits how long the token may be accepted for signing in. The RP keeps its own session (step 7).",
          ],
        ),
      ],
      example: [code("http", "The token response", exampleCode.tokens)],
    },
  ),

  validate: step(
    "Validate the ID token",
    "The server checks the ID token it just received, one rule at a time: “iss ✓ · aud ✓”, then “exp ✓ · nonce ✓”, then “signature ✓ (kid 2026-11)”. Everything fits, so the server knows who signed in (“ID token valid · sub 24400320”).",
    {
      body: [
        p(
          "Before believing the name card, Price Tracker checks it: made by the right desk, made for Price Tracker, not too old, carrying the secret number from the note, and stamped with the desk’s real stamp. Only then does it believe it’s you.",
        ),
      ],
      example: [p("A shop checks a banknote’s watermark before taking it.")],
    },
    {
      body: [
        list(
          ["iss", "MUST exactly match the issuer from Discovery (Core §3.1.3.7)."],
          [
            "aud",
            "MUST contain the RP’s client_id; a token with extra audiences the RP doesn’t trust MUST be rejected.",
          ],
          [
            "exp:",
            "the current time MUST be before it. A few minutes’ leeway for clock differences is allowed (§2).",
          ],
          ["nonce:", "if one was sent, it MUST be present and the same."],
          [
            "The signature",
            "is checked with the key whose kid matches, from the issuer’s JWKS. A nuance: an ID token received straight from the token endpoint over TLS MAY be trusted without this check; any other MUST be checked, and libraries usually check every one.",
          ],
          [
            "auth_time and acr",
            "say when and how the user logged in, for apps that need a recent or strong login.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "The checks, claim by claim",
          tokenChecks({
            key: "key 2026-11 from /jwks",
            issuer: "issuer from Discovery",
            client: "our client_id",
            now: "now (10:00 UTC)",
            nonce: "the one we sent",
            user: "this is the user",
          }),
        ),
      ],
    },
  ),

  userinfo: step(
    "UserInfo",
    "The server calls GET /userinfo with the access token. Shop Accounts answers with Ana’s details, and the server checks that their sub is the ID token’s (“sub matches ✓ · Ana Perera”).",
    {
      body: [
        p(
          "The name card only says which person you are. For your name and email, Price Tracker asks the desk once more, showing its pass, and the desk reads them out from your details.",
        ),
      ],
      example: [
        p(
          "Your library card number proves it’s you; the librarian looks up your name and address from it.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "UserInfo is an OAuth-protected resource (Core §5.3):",
            "a GET with Authorization: Bearer, over TLS.",
          ],
          [
            "Which claims",
            "depends on the scopes (§5.4): profile (name, picture, locale, …), email (email, email_verified), address, phone. In the code flow they come from UserInfo; providers may also put some into the ID token.",
          ],
          [
            "The sub MUST match",
            "the ID token’s; if it doesn’t, the response MUST NOT be used (§5.3.2).",
          ],
          [
            "email_verified",
            "says whether the provider checked the address. It matters in the scenario “Matching accounts by email”.",
          ],
        ),
      ],
      example: [code("http", "Asking for Ana’s claims", exampleCode.userinfo)],
    },
  ),

  // ----- Chapter 3: Accounts and sessions ----------------------------------------------------------
  "who-is-this": step(
    "Who is this user?",
    "The server looks for Ana in the Users DB by iss + sub, doesn’t find her, and adds her (“new user · iss + sub 24400320”). It gives her browser its own session cookie (“signed in · session cookie”). Later she signs in through Other Login, with the same email. The server looks up Other Login’s iss + sub, and that’s someone new (“same email · different user”).",
    {
      body: [
        p(
          "Price Tracker writes you down as “the person the shop’s desk calls number 24400320”, not by your email, because emails can change hands. If you come in through a different desk, that’s a new visitor, until you connect the two yourself.",
        ),
      ],
      example: [
        p(
          "A school knows you by your student number, not by your name; two children can share a name.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "iss + sub together are the only stable identifier (Core §5.7).",
            "sub is unique and never reassigned within its issuer (§2); emails, phone numbers and usernames can change or be reused, and MUST NOT be used as unique identifiers.",
          ],
          [
            "Linking providers",
            "(Ana using Other Login too) is a separate, deliberate step: while she’s signed in, she signs in with the second provider, and the RP stores both pairs.",
          ],
          [
            "The RP’s own session:",
            "after the sign-in, the server sets an HttpOnly, Secure, SameSite session cookie and keeps the tokens on the server (RFC 10017 §6.1.2.4, the BFF pattern). The ID token’s exp doesn’t end this session.",
          ],
        ),
      ],
      example: [code("sql", "Logins keyed by issuer and subject", exampleCode.userLogins)],
    },
  ),

  "sign-out": step(
    "Signing out, both ways",
    "Ana clicks “Sign out”. The server ends its session and redirects the tab to Shop Accounts, which ends its own session too (“signed out at Shop Accounts”) and sends her back. Another day she’s signed in again (“signed in again”), and signs out on the shop’s own site. Shop Accounts sends Price Tracker’s server a logout token, and the server ends her session (“logout token ✓ · session ended”).",
    {
      body: [
        p(
          "Signing out of Price Tracker also tells the front desk you’ve gone home. And if you tell the desk first, the desk phones Price Tracker so it forgets you too.",
        ),
      ],
      example: [
        p("Handing your visitor badge back at reception, which also tells the office you visited."),
      ],
    },
    {
      body: [
        list(
          [
            "Two sessions:",
            "the RP’s and the provider’s. Ending only the RP’s leaves Ana signed in at Shop Accounts, so the next “Sign in” finishes without a password.",
          ],
          [
            "RP-initiated logout (RP-Initiated Logout §2):",
            "redirect to end_session_endpoint with id_token_hint (RECOMMENDED), post_logout_redirect_uri (registered in advance) and state.",
          ],
          [
            "Back-channel logout (Back-Channel Logout §2):",
            "the provider POSTs a logout token to the RP’s registered URI. It’s a signed JWT with iss, aud, iat, exp, jti, an events claim, and sub or sid (or both). It MUST NOT contain a nonce, so it can’t pass as an ID token. The RP validates it and ends the matching sessions.",
          ],
          [
            "Front-channel logout",
            "(hidden iframes) relies on third-party cookies, which browsers increasingly block; back-channel works server to server.",
          ],
        ),
      ],
      example: [code("http", "Both logouts", exampleCode.logout)],
    },
  ),

  // ----- Scenario: matching accounts by email ------------------------------------------------------
  "matched-by-email": step(
    "Someone else gets Ana’s account",
    "This version of Price Tracker looks people up by email. A stranger signs in through Other Login, where they signed up with Ana’s address without proving it’s theirs (“email not verified”). The server searches the Users DB for that email, finds Ana’s account and signs the stranger in as her (“matched by email · Ana’s account”).",
    {
      body: [
        p(
          "Price Tracker let someone in because the name card from another desk had Ana’s email written on it. That desk never checked the email was really theirs.",
        ),
      ],
      example: [
        p("Giving a parcel to anyone who says the right name, without looking at their ID."),
      ],
    },
    {
      body: [
        list(
          [
            "Emails MUST NOT be used as unique identifiers (Core §5.7);",
            "only iss + sub are stable. Real account takeovers have happened this way, when apps trusted unverified email claims.",
          ],
          ["Key accounts by iss + sub,", "and never link accounts automatically by email."],
          [
            "If you do link,",
            "require email_verified: true from a provider you trust for that domain, and make the user sign in to the existing account first.",
          ],
        ),
      ],
      example: [code("sql", "The wrong lookup, and the right one", exampleCode.byEmail)],
    },
  ),

  // ----- Scenario: the ID token sent to the API ----------------------------------------------------
  "id-token-refused": step(
    "The API refuses it",
    "A browser-only version of Price Tracker sends its ID token to the Orders API. The token is genuine, but it was made for Price Tracker, so the API refuses it (“aud = price-tracker · not me”) and answers 401.",
    {
      body: [
        p(
          "Price Tracker showed its name card at the orders counter instead of its pass. The name card says who you are, but it was made for Price Tracker, so the counter says no.",
        ),
      ],
      example: [
        p("Showing your passport at the cinema: it’s really yours, but it isn’t a ticket."),
      ],
    },
    {
      body: [
        list(
          ["The ID token is for the RP", "(aud = client_id, Core §2); APIs take access tokens."],
          [
            "Why APIs MUST check the audience (RFC 9700 §2.3):",
            "an API that checks only the signature and iss would accept this token, and any other token from the same provider.",
          ],
          [
            "The fix:",
            "send the access token to APIs, and use the ID token only to sign the user in.",
          ],
        ),
      ],
      example: [code("http", "The wrong token", exampleCode.idTokenAtApi)],
    },
  ),
};
