import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Single Sign-On module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/single-sign-on.md (approved 2026-12-09).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: One sign-in, many apps -----------------------------------------------------------
  "password-every-app": step(
    "A password for every app",
    "Before SSO, each app has its own sign-in and its own list of users (“own login, own users”). Kai has a password for each (“3 apps, 3 passwords”). Ravi left last month. Orders admin removed him, but nobody told the Stock app (“Ravi left: still a user”).",
    {
      body: [
        p(
          "At a festival without wristbands, every ride has its own ticket booth. You show who you are at the swings, again at the slide, again at the carousel. You have a pile of tickets in your pocket. And when someone goes home, every booth has to remember to throw their ticket away. One booth always forgets.",
        ),
      ],
      example: [
        p(
          "A bunch of keys for every door at work, and one of them still opens the door at your old job.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Every app keeps its own passwords",
            "many passwords for each person, and the same password reused across apps.",
          ],
          [
            "Every app adds risk",
            "one more place to attack, and more password resets for the help desk.",
          ],
          [
            "Leavers are missed",
            "an account left behind in one app keeps working. NIST: when an account ends at the provider, it should be ended at every app too.",
          ],
          [
            "Federation",
            "one person uses many apps “without the need to hold or maintain separate authenticators at each” one. NIST: this “is sometimes known as single sign-on”.",
          ],
        ),
      ],
      example: [code("text", "Three apps, three passwords", exampleCode.passwordEveryApp)],
    },
  ),

  "one-front-desk": step(
    "One front desk",
    "Orders admin sends Kai to Staff Login. Staff Login checks the directory (“Kai: active staff”) and Kai types his password, once (“password ✓ at 9:00”). Staff Login keeps a session of its own (“Kai: session, 8 h”). It sends Kai back with a code, and Orders admin swaps the code for tokens over its own wire (“Kai signed in · 1 h”).",
    {
      body: [
        p(
          "Now the festival has one front gate. You show who you are there, once, and you get a wristband. The swings don’t ask who you are any more. They send you to the gate, the gate sees you, and the swings let you on.",
        ),
      ],
      example: [
        p(
          "A hotel reception checks your ID once and gives you a key card for your room, the gym and the pool.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Identity provider (IdP)",
            "the one place that signs people in. Apps trust it instead of keeping passwords. OIDC calls it the OpenID Provider.",
          ],
          ["Relying Party (OIDC) or Service Provider (SAML)", "each app that trusts it."],
          [
            "Two sessions start",
            "one at Staff Login, kept with its own cookie, and one at Orders admin. NIST: the app “manages its sessions separately from any sessions at the IdP”.",
          ],
          [
            "The OIDC flow is the one from the OpenID Connect module",
            "redirect, sign in, code, tokens, ID token checks.",
          ],
          [
            "The directory is the source",
            "Staff Login asks it who works here and which apps they may use.",
          ],
        ),
      ],
      example: [code("http", "Orders admin sends Kai to Staff Login", exampleCode.oneFrontDesk)],
    },
  ),

  "second-app": step(
    "The second app, no password",
    "At 9:20, Kai opens the Stock app. It sends him to Staff Login. Staff Login finds its session (“session found: no prompt”), and sends him straight back with a signed assertion. The Stock app starts its own session (“Kai signed in · 12 h”). Kai never typed anything (“no password typed ✓”).",
    {
      body: [
        p(
          "You walk to the slide. The slide sends you to the front gate. But the gate sees your wristband at once, and waves you through. You’re back at the slide before you know it. You didn’t show anything again. That’s single sign-on.",
        ),
      ],
      example: [p("Showing your wristband at every ride, instead of your passport.")],
    },
    {
      body: [
        list(
          [
            "This is the moment that makes it “single” sign-on",
            "the provider’s session answers the second app without asking Kai again.",
          ],
          [
            "Each app still gets its own proof",
            "an assertion or an ID token, and starts its own session. NIST: a new transaction during a valid provider session creates “a new and separate assertion”.",
          ],
          [
            "The provider says how old the sign-in is",
            "auth_time in OIDC’s ID token, AuthnInstant in SAML (NIST).",
          ],
          [
            "Without a session",
            "the provider would show its sign-in page. OIDC’s prompt=none asks it never to: it answers login_required instead.",
          ],
        ),
      ],
      example: [code("text", "One sign-in, two apps", exampleCode.secondApp)],
    },
  ),

  // ----- Chapter 2: How apps trust the desk ----------------------------------------------------------
  "two-languages": step(
    "Two languages: SAML and OIDC",
    "The same front desk, two ways of talking (“same desk, two languages”). Orders admin gets a code through the browser and fetches its tokens over its own wire (“tokens by back channel”). The Stock app gets the whole signed XML through the browser, posted in a form (“assertion via browser”).",
    {
      body: [
        p(
          "Some rides read the wristband with a scanner. Others look at a stamp on your hand. Both trust the same front gate. They just check it in different ways.",
        ),
      ],
      example: [p("One passport, read by a machine at one airport and by a person at another.")],
    },
    {
      body: [
        list(
          [
            "SAML 2.0 (2005)",
            "signed XML. The app’s request (AuthnRequest) goes by redirect, squeezed into the URL. The answer (a Response with an Assertion) comes back through the browser, in a form that posts itself (Bindings).",
          ],
          [
            "The assertion says who and how",
            "the issuer, the subject, when and how they signed in (AuthnStatement), and attributes. With the POST binding, the assertions “MUST be signed” (Profiles).",
          ],
          [
            "OIDC",
            "JSON over OAuth 2.0. Only a short code goes through the browser, and the tokens come over the app’s own connection.",
          ],
          [
            "Where each fits",
            "SAML is everywhere in older company apps. OIDC suits newer apps, single-page apps and mobile apps. Most identity providers speak both.",
          ],
        ),
      ],
      example: [code("text", "A SAML response, trimmed", exampleCode.twoLanguages)],
    },
  ),

  "checking-the-proof": step(
    "Checking the proof",
    "The Stock app checks the assertion before it trusts it, one thing after another (“signature ✓ · issuer ✓”, “audience ✓ · recipient ✓”, “in time ✓ · new ID ✓”). Later, Kai presses Back, and the browser posts the same form again. The Stock app has seen that assertion’s ID before (“ID seen before: refused”). It sends Kai through Staff Login once more, without a password (“signed in again ✓”).",
    {
      body: [
        p(
          "Before the slide lets you on, it looks closely at your wristband. Is it really from this festival? Is it a slide wristband, not a pony-ride one? Is it from today? Has anyone used it before? Only if everything is right, you may slide.",
        ),
      ],
      example: [
        p(
          "A cashier who holds a banknote up to the light, checks it’s the right currency, and makes sure it isn’t a photocopy.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "What a SAML app must check",
            "the signature, that Recipient is its own assertion consumer URL, that NotOnOrAfter hasn’t passed, and that InResponseTo matches its request (Profiles §4.1.4.3).",
          ],
          [
            "The Audience must name this app",
            "as the Profiles (§4.1.4.2) and Core (§2.5.1.4) require. OWASP adds: check that Destination is exactly this app’s address.",
          ],
          [
            "Once only",
            "the app keeps the IDs it has used until they would expire anyway, so a bearer assertion can’t be replayed (Profiles §4.1.4.5).",
          ],
          [
            "Signature wrapping",
            "check that the signature covers the very assertion you read, and use the provider’s key that you stored, not one sent in the message (OWASP).",
          ],
          [
            "Unsolicited responses",
            "when sign-in starts at the provider, there’s no request to match, so no InResponseTo (Profiles §4.1.5). OWASP calls this “inherently less secure”: turn it off if you can.",
          ],
          [
            "OIDC has the same checks",
            "under other names: iss, aud, exp, nonce (the OpenID Connect module).",
          ],
        ),
      ],
      example: [code("text", "The Stock app’s checks", exampleCode.checkingTheProof)],
    },
  ),

  "three-clocks": step(
    "Three sessions, three clocks",
    "At 10:05, Orders admin’s one-hour session has run out (“session ended at 10:00”). Kai clicks, goes to Staff Login and comes straight back, still without a password (“back on the same page”). Then he wants to pay a refund out, which Orders admin treats as sensitive. It asks for a fresh sign-in (“fresh sign-in asked”). Kai types his password (“password ✓ at 10:06”), and Orders admin checks the time (“signed in at 10:06 ✓”).",
    {
      body: [
        p(
          "Your wristband lasts all day. But the stamp from the slide fades after an hour. When it’s gone, the slide sends you to the gate again, the gate sees your wristband, and you get a new stamp. And for the big roller coaster, the gate checks your face again, even with a wristband. Just to be sure.",
        ),
      ],
      example: [
        p("A building pass that works all day, but the bank vault asks for your code every time."),
      ],
    },
    {
      body: [
        list(
          [
            "Three clocks",
            "the provider’s session, each app’s session, and the assertion’s short validity window. They’re “independent” (NIST §4.7).",
          ],
          [
            "App sessions outlive assertions",
            "usually by far (NIST). Choose each app’s session length on purpose.",
          ],
          [
            "When an app’s session ends",
            "the app sends the user back to the provider. If the provider’s session is still alive, nothing is asked.",
          ],
          [
            "Fresh sign-in",
            "OIDC’s max_age or prompt=login, then check auth_time. SAML’s ForceAuthn. NIST: the app may ask for a maximum time since the last sign-in.",
          ],
          [
            "Keep the place",
            "remember where Kai was. OIDC uses state. SAML uses RelayState, which must be no longer than 80 bytes (Bindings), so store a short key, not the address.",
          ],
          [
            "Silent renewal",
            "a hidden iframe needs the provider’s cookie as a third-party cookie. Firefox and Safari keep such cookies apart or block them by default (MDN). Use a top-level redirect, or a backend that renews tokens (the OAuth 2.0 module). FedCM is a new browser API for sign-in without third-party cookies (MDN).",
          ],
        ),
      ],
      example: [code("http", "Asking for a fresh sign-in", exampleCode.threeClocks)],
    },
  ),

  // ----- Chapter 3: Leaving, and the risks -----------------------------------------------------------
  "sign-out-everywhere": step(
    "Signing out everywhere",
    "Kai signs out of Orders admin. It ends its own session (“session ended”) and sends him to Staff Login, which ends its session too. Then Staff Login tells the Stock app (“logout request ✓”) and counts the answers (“2 of 2 apps signed out”). Kai is signed out everywhere (“signed out everywhere”).",
    {
      body: [
        p(
          "When you go home, the front gate cuts your wristband. Then it phones every ride you went on: “Kai has gone home, wash off his stamp!” Only then is Kai really gone from the whole festival.",
        ),
      ],
      example: [
        p("Handing in your hotel key card, which also stops it working at the gym and the pool."),
      ],
    },
    {
      body: [
        list(
          [
            "Ending one session ends no other",
            "“the IdP terminating the subscriber’s session at the IdP will not necessarily terminate any sessions” at the apps (NIST §4.7).",
          ],
          [
            "The provider is the session authority",
            "the apps are the participants. SAML’s Single Logout asks it to end the session at every participant (Profiles §4.4).",
          ],
          [
            "SAML Single Logout",
            "can go through the browser, from app to app, or server to server. When one app doesn’t answer, the result is PartialLogout (Core).",
          ],
          [
            "OIDC back-channel logout",
            "the provider posts a signed logout token to each app’s server (the OpenID Connect module). It doesn’t need the browser.",
          ],
          [
            "Front-channel logout",
            "loads each app in a hidden iframe, which blocked third-party cookies can break. The specification suggests telling the user when it fails.",
          ],
          [
            "Front end",
            "after signing out, clear what the page keeps (caches, local storage), and show which apps were signed out.",
          ],
        ),
      ],
      example: [code("text", "A SAML logout request", exampleCode.signOutEverywhere)],
    },
  ),

  "one-key": step(
    "One key to everything",
    "One sign-in now opens every app (“1 sign-in = every app”). So Staff Login asks for more than a password (“password + passkey”). Then Staff Login is down for 20 minutes (“down for 20 min”). The Stock app’s open session still works (“session still works”), but Orders admin can’t sign anyone in (“new sign-in: can’t”).",
    {
      body: [
        p(
          "The wristband opens every ride. So if someone steals it, they can go on every ride too! That’s why the gate checks extra carefully when it gives you one. And if the gate is closed for a while? Kids who already have a stamp can keep riding. New kids have to wait.",
        ),
      ],
      example: [p("A master key. Very handy, and very important not to lose.")],
    },
    {
      body: [
        list(
          [
            "One account opens every app",
            "so stealing it is worth more. Protect the sign-in at the provider with strong multi-factor authentication, ideally phishing-resistant, such as passkeys (the Multi-Factor Authentication module).",
          ],
          [
            "One place for policy",
            "MFA, blocked accounts and sign-in logs live at the provider, not in every app. That’s also SSO’s strength.",
          ],
          [
            "A single point of failure",
            "when the provider is down, no one can start a new session. Sessions already open keep working, because they’re separate (NIST §4.7).",
          ],
          [
            "Break-glass accounts",
            "one or two emergency administrator accounts that don’t depend on the provider, locked away and watched.",
          ],
          ["Watch the provider", "its sign-in logs show strange sign-ins across all apps at once."],
        ),
      ],
      example: [code("text", "While Staff Login is down", exampleCode.oneKey)],
    },
  ),

  // ----- Scenario: the ticket for another ride -------------------------------------------------------
  "made-for-payroll": step(
    "Made for Payroll",
    "Kai may use Payroll, but no longer the Stock app (“Kai: no Stock app”), so Staff Login won’t make him a Stock app assertion. But his browser still holds one made for Payroll, signed by Staff Login, and it’s posted to the Stock app (“Payroll assertion”). The Stock app checks only the signature (“signature ✓ … that’s all”), and lets him in (“in with Payroll’s ticket”). The team adds the missing checks (“audience: Payroll ✗”), and the answer is no (“403: not for this app”).",
    {
      body: [
        p(
          "Kai has a wristband for the pony ride, not for the slide. The slide only checks that it’s a real festival wristband, and lets him on. Oops! Now the slide reads which ride the wristband is for.",
        ),
      ],
      example: [
        p(
          "A cinema ticket for screen 2, used at screen 5, because nobody reads the screen number.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A real signature isn’t enough",
            "Staff Login signs assertions for every app, so the signature only proves who made it.",
          ],
          [
            "The Audience says who it’s for",
            "it “MUST” name the app (Profiles §4.1.4.2), and the condition is valid only if the app is in it (Core §2.5.1.4).",
          ],
          [
            "Check Destination and Recipient too",
            "OWASP says this “prevents cross-SP assertion replay”.",
          ],
          [
            "Use a library",
            "one that runs every check, and test it with an assertion for another app.",
          ],
        ),
      ],
      example: [code("text", "Whose ticket is it?", exampleCode.madeForPayroll)],
    },
  ),

  // ----- Scenario: the leaver's open tab -------------------------------------------------------------
  "last-day": step(
    "The last day",
    "It’s Kai’s last day. Mia disables his account (“Kai: disabled”), and Staff Login refuses him from now on (“Kai: can’t sign in”). But his Stock app tab is still open, and that session lasts 12 hours (“session: 9 h left”). He changes a stock count (“leaver changed stock”). The team connects the apps: Staff Login now tells them when someone leaves (“Kai: deactivated”), the session ends, and Kai’s next click is refused (“401: signed out”).",
    {
      body: [
        p(
          "Kai goes home for good, and the gate cuts his wristband. But his stamp at the slide is still fresh! He slides one more time. So now the gate phones every ride when someone leaves, and the stamp gets washed off at once.",
        ),
      ],
      example: [p("A door code that’s changed on someone’s last day, not a month later.")],
    },
    {
      body: [
        list(
          [
            "Disabling the account at the provider stops new sign-ins only",
            "sessions already open keep going (NIST §4.7).",
          ],
          [
            "The provider should tell the apps",
            "NIST: it “SHOULD signal” them when an account ends, through shared signals or a provisioning API, and they “SHALL” act on it.",
          ],
          [
            "SCIM",
            "the standard API for this. PATCH with active: false suspends the user, and DELETE removes them (RFC 7643, RFC 7644).",
          ],
          ["The app acts", "it ends that user’s sessions at once."],
          ["Also", "shorter app sessions, and back-channel logout."],
        ),
      ],
      example: [code("http", "Staff Login tells the Stock app", exampleCode.lastDay)],
    },
  ),
};
