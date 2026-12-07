import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { compared, exampleCode, story, twoPlaces } from "./shared";

/**
 * Session and Cookie Authentication module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/session-and-cookie-authentication.md (approved 2026-12-07).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Remembering you ----------------------------------------------------------------
  forgets: step(
    "HTTP forgets",
    "Ana’s browser asks for her cart, and Shop server A doesn’t know who’s asking (“who are you?”). It asks once more, a moment later. Nothing was remembered (“who are you, again?”).",
    {
      body: [
        p(
          "Imagine a play centre where the lady at the desk can’t remember faces. Every time you walk up, she says: “Hello! Who are you?” Even if you were there a minute ago.",
        ),
      ],
      example: [p("Phoning a help line and having to explain everything again to a new person.")],
    },
    {
      body: [
        list(
          [
            "HTTP is stateless",
            "each request stands on its own, and nothing in the protocol says that two of them come from the same person.",
          ],
          [
            "So each request must say who it’s from",
            "the browser could send the password every time, but then it would have to keep it. NIST SP 800-63B §5 prefers a session to presenting credentials again and again.",
          ],
          [
            "Two answers are common",
            "a session id, where the server keeps the facts (this module), or a token that carries the facts itself (the JWT module).",
          ],
        ),
      ],
      example: [code("http", "No session, no cart", exampleCode.forgets)],
    },
  ),

  "signing-in": step(
    "Signing in",
    "Ana sends her password, and Shop server A checks it in the Users DB (“password ✓”). It makes up a random number and writes it down in the session store (“8f3a → Ana”). It sends the number back in a cookie, and the browser keeps it (“cookie: 8f3a”).",
    {
      body: [
        p(
          "You tell the lady your name and the secret word, once. She writes in her notebook: “Sticker 8 is Ana”. Then she puts a sticker with the number 8 on your hand. Now you don’t have to say the secret word any more.",
        ),
      ],
      example: [
        p("A coat check: you hand over your coat once, and from then on your number is enough."),
      ],
    },
    {
      body: [
        list(
          [
            "The password is used once",
            "it’s compared with a stored hash, and not kept in the browser.",
          ],
          [
            "The session is a record on the server",
            "which user, since when, and whatever else is needed. The cookie holds only its id.",
          ],
          [
            "The id must be unguessable",
            "at least 64 bits of entropy, or 128 if you generate it yourself, from a cryptographically secure generator (OWASP). Better still, use your framework’s.",
          ],
          [
            "It should mean nothing by itself",
            "a cookie SHOULD contain only an opaque string, and SHALL NOT contain personal information in clear text (NIST SP 800-63B §5.1).",
          ],
          ["Its settings", "Secure, HttpOnly and SameSite have a module of their own, next."],
        ),
      ],
      example: [code("http", "Password in, cookie out", exampleCode.signingIn)],
    },
  ),

  "comes-along": step(
    "The cookie comes along",
    "Ana opens her orders. The browser adds the cookie without being asked (“sent by itself”). Shop server A looks the number up in the session store, finds Ana (“8f3a = Ana ✓”), and sends her orders.",
    {
      body: [
        p(
          "Now, whenever you walk up to the desk, the sticker is simply there on your hand. The lady looks at the number, looks in her notebook, and says: “Ah, hello Ana!”",
        ),
      ],
      example: [p("A hospital wristband: nurses read the number and look up who you are.")],
    },
    {
      body: [
        list(
          [
            "The browser does it",
            "it stores the cookie and sends it with every matching request to that site. No JavaScript is involved, and with HttpOnly none can even read it.",
          ],
          [
            "The server looks it up on each request",
            "that’s the cost of a session, and also its strength. Delete the record and the session is over at once (step 8).",
          ],
          [
            "With fetch",
            'cookies go along to your own origin by default. For another origin you need credentials: "include", and that server must allow it (CORS).',
          ],
          [
            "“By itself” has a danger",
            "the browser may also send the cookie when another site causes the request. RFC 6265 §8.2 calls this ambient authority; defending against it is the CSRF module.",
          ],
        ),
      ],
      example: [code("http", "The cookie, on every request", exampleCode.comesAlong)],
    },
  ),

  // ----- Chapter 2: Where sessions live ------------------------------------------------------------
  "one-store": step(
    "Two servers, one store",
    "First, Shop server A keeps the session in its own memory (“8f3a: only here”). Ana’s next request happens to reach server B, which has never heard of it (“8f3a? don’t know”), so she looks signed out. Then both servers use the shared store, and server B finds her there (“8f3a = Ana ✓”).",
    {
      body: [
        p(
          "The play centre gets a second desk. But the notebook is at the first desk, so the second lady doesn’t know who sticker 8 is. They fix it by putting one notebook in the middle, where both can look.",
        ),
      ],
      example: [p("Two doctors at the same surgery, sharing one set of patient files.")],
    },
    {
      body: [
        list(
          [
            "Several copies of a server share the traffic",
            "a request may reach any of them. A session in one copy’s memory is missing from the others, and lost altogether when that copy restarts (the REST APIs module).",
          ],
          [
            "A shared store is the usual answer",
            "it’s often Redis, with fast lookups and records that expire by themselves.",
          ],
          [
            "The price",
            "it’s one more system, and if it’s down nobody is signed in. Run it redundantly.",
          ],
          [
            "Sticky sessions",
            "these send each user to the same server every time. That hides the problem rather than solving it.",
          ],
          [
            "How far does it scale?",
            "RFC 10017 §6.1.2.3 recommends server-side sessions only for small-scale BFFs. Shared stores serve large sites too, but they do have to be sized and run with care.",
          ],
        ),
      ],
      example: [code("text", "A session in Redis", exampleCode.redis)],
    },
  ),

  "inside-cookie": step(
    "Inside the cookie",
    "A different way: Shop server A writes the facts into the cookie itself and signs it (“signed: user 7”). Ana’s next request reaches server B, which checks the signature and needs no store (“signature ✓ · no lookup”). But there’s nothing on the server to delete (“nothing to cancel”).",
    {
      body: [
        p(
          "Instead of a number, the lady writes “Ana” on your sticker and stamps it. Now any desk can read it, with no notebook. But if she wants to send you home, there’s nothing to cross out.",
        ),
      ],
      example: [p("A paper concert ticket: easy to check at any door, hard to take back.")],
    },
    {
      body: [
        list(
          [
            "A client-side session",
            "the data is in a signed, and often encrypted, cookie. The server stores nothing.",
          ],
          [
            "It’s the same trade as a JWT",
            "no lookup, but little control over sessions that are already out there (RFC 10017 §6.1.2.3). Keep them short, or keep a list of cancelled ones, which is a lookup again.",
          ],
          ["Encrypt it if it holds anything private", "a signature stops changes, not reading."],
          [
            "Space is limited",
            "browsers support at least 4,096 bytes per cookie (RFC 6265 §6.1), often not much more, and it’s sent with every request.",
          ],
          ["Examples", "iron-session, Rails’ cookie store, Auth.js with JWT sessions."],
        ),
      ],
      example: [
        code(
          "text",
          "Where the facts are",
          twoPlaces({
            server: "server-side session",
            client: "client-side session",
            store: "store",
            user: "user 7",
            signature: "signature",
            nothing: "(nothing)",
          }),
        ),
      ],
    },
  ),

  "session-or-token": step(
    "Session or token?",
    "The same request, both ways. With a session, Shop server A looks it up in the store (“session: looked up”), and the shop could end it at any moment (“can cancel at once”). With a token, server B checks it alone (“token: checked here”).",
    {
      body: [
        p(
          "A sticker number is best when there’s one play centre: the lady can cross you out of the notebook any time. A stamped ticket is best when there are lots of different places that should all let you in without phoning each other.",
        ),
      ],
      example: [p("A hotel key card for one hotel; a passport for many countries.")],
    },
    {
      body: [
        list(
          [
            "One website and its own backend? Use a session cookie",
            "it’s simpler, can be cancelled at once, and puts nothing in JavaScript’s reach. RFC 10017 §7.1 says such apps may not need OAuth at all.",
          ],
          [
            "Many APIs, mobile apps or other companies’ apps? Use tokens",
            "each service can check them alone, and cookies don’t travel between sites.",
          ],
          [
            "A front end that needs those APIs? Use both",
            "a BFF gives the browser a session cookie and keeps the tokens behind it (the OAuth 2.0 module).",
          ],
          [
            "Not a reason to choose tokens",
            "“sessions don’t scale” (a shared store does), or “JWTs are more modern”.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Session and token, compared",
          compared({
            sessionName: "session cookie",
            session: [
              "checked with: a lookup",
              "cancelled: at once",
              "other sites: no",
              "in JavaScript’s reach: no",
            ],
            tokenName: "token",
            token: [
              "checked with: a signature",
              "cancelled: when it expires",
              "other sites: yes",
              "in JavaScript’s reach: often",
            ],
          }),
        ),
      ],
    },
  ),

  // ----- Chapter 3: Keeping sessions safe ----------------------------------------------------------
  "new-number": step(
    "A new number at sign-in",
    "Before signing in, Ana already has a session for her cart (“guest: 2c71”). She signs in. Shop server A throws the old number away and makes a new one (“2c71 deleted · 8f3a = Ana”), and her cart moves along. The browser gets the new cookie (“cookie: 8f3a”).",
    {
      body: [
        p(
          "You had a guest sticker, number 2. When you tell the lady who you are, she peels it off and gives you a brand-new one, number 8. So if anyone had seen your old number, it’s no use to them now.",
        ),
      ],
      example: [p("Changing the locks when you move into a new flat.")],
    },
    {
      body: [
        list(
          [
            "Why?",
            "Someone may already know the old id. If it simply becomes “Ana”, they become Ana too. That’s session fixation (RFC 6265 §8.4, and the scenario “The planted session id”).",
          ],
          [
            "The rule",
            "renew the session id after any change of privilege, above all at sign-in (OWASP). NIST says the session secret SHALL be generated in direct response to the authentication.",
          ],
          ["Delete the old one", "copy over only what should survive, such as the cart."],
          [
            "Never accept an id you didn’t create",
            "if an unknown one arrives, ignore it and make a new one.",
          ],
          [
            "Frameworks do it, but not always by default",
            "look for req.session.regenerate(), session_regenerate_id(true) or changeSessionId().",
          ],
        ),
      ],
      example: [code("text", "Renewing the session in Express", exampleCode.regenerate)],
    },
  ),

  ending: step(
    "Ending it",
    "Every session has limits (“30 min idle · 24 h at most”). Ana signs out. Shop server A deletes the session from the store (“8f3a deleted”) and tells the browser to forget the cookie (“signed out”). If the old number ever comes back, it means nothing (“8f3a? don’t know”).",
    {
      body: [
        p(
          "When you go home, the lady crosses your number out of the notebook and takes off your sticker. And if you fall asleep in the ball pit, she crosses it out anyway after a while.",
        ),
      ],
      example: [
        p(
          "A cash machine that gives your card back and ends the visit if you stop pressing buttons.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Two limits, both on the server (OWASP, NIST SP 800-63B §5.2)",
            "an idle timeout since the last request, and an overall one since signing in. For ordinary sites OWASP suggests 15–30 minutes idle; at level 2, NIST recommends at most 1 hour idle and 24 hours overall.",
          ],
          [
            "Don’t rely on the cookie’s expiry (NIST), or on the browser being closed",
            "with “continue where you left off”, session cookies can come back (MDN).",
          ],
          [
            "Signing out means deleting the session on the server",
            "clearing the cookie is only good manners (scenario “Only the cookie was deleted”).",
          ],
          [
            "Sign out everywhere",
            "because sessions are records, you can list a user’s devices and delete them all, for example after a password change. That’s hard to do with tokens.",
          ],
        ),
      ],
      example: [code("http", "Signing out", exampleCode.logout)],
    },
  ),

  // ----- Scenario: the planted session id ----------------------------------------------------------
  "attackers-number": step(
    "The attacker’s own number",
    "The attacker visits the shop and gets a guest number (“guest: 2c71”). They send Ana a link that carries it. This version of the shop accepts ids from links, and keeps the same one when she signs in (“2c71 → Ana”). Now the attacker, who knew it all along, is Ana too (“2c71 = Ana · 200 OK”).",
    {
      body: [
        p(
          "Someone gave you their own sticker before you reached the desk. The lady wrote “Ana” next to that number, and the other person has the same number.",
        ),
      ],
      example: [p("A burglar gives you a padlock as a present, and keeps the spare key.")],
    },
    {
      body: [
        list(
          [
            "Session fixation, in three steps (RFC 6265 §8.4)",
            "plant an id, wait for the victim to sign in with it, use it.",
          ],
          [
            "It needs two mistakes, and fixing either stops it",
            "accepting an id the server didn’t hand to this browser (from a URL, or set by a sibling subdomain), and not renewing it at sign-in.",
          ],
          [
            "The __Host- prefix helps",
            "a cookie whose name starts with it can’t be set from a subdomain.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "How it was done",
          story([
            "the attacker gets id 2c71…",
            "Ana opens /?id=2c71…",
            "Ana signs in: 2c71… = Ana",
            "the attacker uses 2c71…",
          ]),
        ),
      ],
    },
  ),

  // ----- Scenario: only the cookie was deleted -----------------------------------------------------
  "browser-only": step(
    "Gone from the browser only",
    "Someone copied Ana’s cookie on a shared computer (“copied: 8f3a”). Ana signs out, but this version of the shop only clears her browser (“signed out”). The session is still in the store (“8f3a → still Ana”). The attacker uses the copy, and it works (“8f3a = Ana · 200 OK”).",
    {
      body: [
        p(
          "You took your sticker off, but the lady forgot to cross it out of the notebook. Someone with a copy of your sticker can still be you.",
        ),
      ],
      example: [p("Throwing away your copy of a key instead of changing the lock.")],
    },
    {
      body: [
        list(
          [
            "Deleting a cookie doesn’t cancel a copy of it (OWASP)",
            "the server must delete the session, and every id that belongs to it.",
          ],
          [
            "Client-side sessions have this problem by design",
            "there’s nothing on the server to delete (step 5).",
          ],
          [
            "The overall timeout is the safety net",
            "an attacker who keeps using the copy never reaches the idle one.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Signing out, half done",
          story([
            "the cookie is copied: 8f3a…",
            "Ana signs out: cookie cleared",
            "the store still has 8f3a…",
            "the attacker uses 8f3a…",
          ]),
        ),
      ],
    },
  ),
};
