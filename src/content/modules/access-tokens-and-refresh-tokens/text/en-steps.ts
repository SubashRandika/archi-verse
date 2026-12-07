import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { chain, exampleCode, patientThief, raceLog, twoJobs, workingDay } from "./shared";

/**
 * Access Tokens and Refresh Tokens module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/access-tokens-and-refresh-tokens.md (approved 2026-12-07).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Two tokens, two jobs -----------------------------------------------------------
  "why-two": step(
    "Why two?",
    "Tab 1 has both tokens (“access 10 min · refresh 8 h”). It calls the Orders API with one of them (“gets: access token”). Ten minutes later it sends the other to Shop Accounts (“gets: refresh token”), which finds it in its records (“rt_1 · active”) and sends back new tokens.",
    {
      body: [
        p(
          "At the fun fair you get two things: a wristband and a renewal card. You show the wristband at every ride, but it only works for ten minutes. You keep the renewal card in your pocket and show it only at the ticket desk, to get a fresh wristband.",
        ),
      ],
      example: [
        p(
          "You show your bus ticket to every driver, but you only show your bank card at the ticket machine.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "The access token is for APIs",
            "it’s sent on every call, so it has many chances to leak. It’s short-lived, and limited to what the app was allowed.",
          ],
          [
            "The refresh token is for the authorization server only (RFC 6749 §1.5)",
            "it’s never sent to an API. It gets new access tokens without asking the user to sign in again.",
          ],
          [
            "Why not one long-lived token?",
            "Anyone who stole it, anywhere, could use it for hours. With two, the one that travels is worth little, and the one that’s worth a lot hardly travels.",
          ],
          [
            "Refresh tokens are optional",
            "the server MUST decide, based on risk, whether a client gets one (RFC 9700 §4.14.2).",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Two tokens, two jobs",
          twoJobs({
            often: "sent on every call",
            short: "10 min: stolen, it’s soon useless",
            rarely: "sent every 10 minutes",
            long: "8 h: stolen, it’s serious",
          }),
        ),
      ],
    },
  ),

  lifetimes: step(
    "Choosing lifetimes",
    "First, a long-lived access token (“access token: 8 h”): a thief who copies one can use it all day (“stolen: good for 8 h”). Then a short one (“access token: 10 min”): the same thief gets much less (“stolen: good for 10 min”). The price shows at Shop Accounts (“about 48 refreshes in 8 h”).",
    {
      body: [
        p(
          "If wristbands lasted all day, anyone who found yours could go on rides all day. If they last ten minutes, a found one is soon useless. But then you walk to the ticket desk more often.",
        ),
      ],
      example: [
        p(
          "A hotel changes your room card’s code when you check out, so a lost card is only a problem for a day or two.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A short access token limits the damage",
            "a leaked one soon stops working, and so does one whose rights have changed. The price is more refreshes. Minutes to an hour is usual.",
          ],
          [
            "A refresh token needs an end, too",
            "for browser apps the server MUST set a maximum lifetime, or expire it when it’s unused (RFC 10017 §6.3.2.3).",
          ],
          [
            "Rotation doesn’t extend it",
            "if the refresh token has a fixed end, a new one MUST NOT outlive the first (§6.3.2.3). After 10 minutes the second one has 7 h 50 min left.",
          ],
          [
            "Tie it to the sign-in",
            "the refresh token’s life SHOULD follow the user’s session at the authorization server, so signing out there ends it.",
          ],
        ),
      ],
      example: [code("text", "Tokens, from 9 to 5", workingDay({ signIn: "sign in again" }))],
    },
  ),

  // ----- Chapter 2: Refreshing well ----------------------------------------------------------------
  "in-time": step(
    "Refresh in time",
    "Tab 1 refreshes just before the access token runs out (“30 s left · refresh now”), so the next call simply works. Later a call fails anyway (“401 · token refused”). Tab 1 refreshes and tries again, once (“refreshed · retry once”).",
    {
      body: [
        p(
          "Look at your wristband before you queue for a ride. If it’s about to run out, get a new one first, so you aren’t sent away at the gate. And if you’re sent away anyway, get a new one and try once more.",
        ),
      ],
      example: [p("Filling up the car when the light comes on, not when the engine stops.")],
    },
    {
      body: [
        list(
          [
            "Before it expires",
            "note when the token arrived and its expires_in, and refresh a little early (30–60 seconds) to allow for slow networks and clocks. Don’t read the token itself for this: to the client it’s opaque (RFC 9068 §6).",
          ],
          [
            "Check when you need it",
            "not only with a timer: background tabs slow timers down, and laptops sleep.",
          ],
          [
            "After a 401, too",
            "a token can be cancelled at any time, and a client must be prepared for that (RFC 7009 §2.1). Refresh, then retry once. If it fails again, stop (scenario “The refresh loop”).",
          ],
          [
            "Not after a 403",
            "that means the token is fine but isn’t allowed to do this. A new one won’t help.",
          ],
        ),
      ],
      example: [code("text", "Refresh and retry, once", exampleCode.inTime)],
    },
  ),

  "one-refresh": step(
    "Five requests, one refresh",
    "Tab 1 sends five requests at once, just after the token expired, and all five come back (“5 × 401”). Instead of refreshing five times, it refreshes once while the others wait (“1 refresh · 5 waiting”). Then all five try again (“5 × 200”).",
    {
      body: [
        p(
          "Five friends are sent away from five rides at the same moment, because their shared wristband ran out. They don’t all run to the ticket desk. One goes, the others wait, and they all use the new one.",
        ),
      ],
      example: [p("One person gets the drinks for the whole table.")],
    },
    {
      body: [
        list(
          [
            "Keep the refresh as one shared promise",
            "the first caller starts it, everyone else awaits the same one, and it’s cleared when it finishes (a “single-flight” refresh).",
          ],
          [
            "With rotation it’s not only tidier",
            "each refresh token works once, so a second refresh with the same one looks like theft (step 6).",
          ],
          [
            "If the refresh fails",
            "all the waiting requests fail together, and the user signs in once.",
          ],
          [
            "Libraries do this",
            "OAuth client libraries and HTTP interceptors often have it built in; check before writing your own.",
          ],
        ),
      ],
      example: [code("text", "A single-flight refresh", exampleCode.oneRefresh)],
    },
  ),

  "two-tabs": step(
    "Two tabs, one refresh",
    "Both tabs share the same tokens, and both notice they’ve run out. Tab 1 takes a lock (“has the lock”), so Tab 2 has to wait (“waiting for the lock”). Tab 1 refreshes (“rt_1 → rt_2 saved”) and lets go. Tab 2 looks in the shared storage and finds new tokens already there (“already fresh · no call”).",
    {
      body: [
        p(
          "You and your sister share one renewal card. If you both hand it in at the same time, the desk gets cross. So you make a rule: only whoever holds the teddy may go to the desk. The other one waits, then checks: is there a new wristband already?",
        ),
      ],
      example: [p("A shop with one fitting-room key: whoever has the key goes in.")],
    },
    {
      body: [
        list(
          [
            "A promise in one tab can’t stop another tab",
            "tabs that share stored tokens also share the problem: both could send rt_1 at the same moment.",
          ],
          [
            "The Web Locks API (navigator.locks)",
            "it works across an origin’s tabs and workers. There’s one holder at a time, the rest queue, and the lock is released when the callback finishes. It’s been in all major browsers since March 2022, on HTTPS pages.",
          ],
          [
            "Look again once you have the lock",
            "another tab may have refreshed while you waited; using the old refresh token now would spend it twice.",
          ],
          [
            "Shared storage has a price",
            "any script on the page can read it (step 6). Tokens kept only in memory aren’t shared, so each tab signs in on its own.",
          ],
          [
            "A backend has the same race",
            "two requests can reach a BFF together, so it needs a lock too.",
          ],
        ),
      ],
      example: [code("text", "One refresh for all tabs", exampleCode.twoTabs)],
    },
  ),

  // ----- Chapter 3: Keeping them safe --------------------------------------------------------------
  catching: step(
    "Catching a thief",
    "An injected script copies Tab 1’s refresh token (“copied rt_2”), and the attacker uses it first (“rt_2 used → rt_3”). Later Tab 1 sends the same rt_2. Shop Accounts sees it twice (“rt_2 again? · stop”) and cancels everything that came from it (“whole chain cancelled”). Ana has to sign in again (“please sign in again”), and the attacker’s token is worthless (“invalid_grant”).",
    {
      body: [
        p(
          "Someone secretly copied your renewal card and used the copy. Then you hand in yours. The desk says: “This number was already used! One of you isn’t honest, and I can’t tell who.” So it cancels both cards, and asks you to show who you are again.",
        ),
      ],
      example: [
        p(
          "Two people turn up with the same seat number, so the usher checks everyone’s ticket again.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Rotation",
            "each refresh returns a new refresh token and uses up the old one; the server remembers how they’re related (RFC 9700 §4.14.2). Public clients MUST have this, or sender-constrained tokens (§2.2.2).",
          ],
          [
            "Reuse is the alarm",
            "if a used token comes back, two parties have it. The server can’t tell which is the real one, so it revokes the active token, and the user signs in again.",
          ],
          [
            "It works whoever goes first",
            "if Ana’s tab had refreshed first, the attacker’s attempt would have set off the alarm instead.",
          ],
          ["It isn’t instant", "access tokens the thief already got work until they expire."],
          [
            "The client’s duty",
            "once a new refresh token arrives, it MUST throw the old one away (RFC 6749 §6).",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "One token, used twice",
          chain({ attacker: "(the attacker)", again: "again!", cancel: "cancelled" }),
        ),
      ],
    },
  ),

  misses: step(
    "What rotation misses",
    "The script keeps copying the newest token (“copied rt_9”). At noon Ana closes Price Tracker (“12:00 · closed”), so her browser won’t use that token again. The attacker does, and nothing looks wrong (“no reuse · not noticed”). It works until the limit (“17:00 · ends at last”). The safer way is to keep no tokens in the browser (“better: tokens on a server”).",
    {
      body: [
        p(
          "A clever thief waits until you’ve gone home. You won’t hand in your card again today, so the desk never sees the same number twice and never notices. The card only stops when the fair closes. It’s safer not to carry the card at all, and leave it with a grown-up.",
        ),
      ],
      example: [p("A burglar who waits until the family is on holiday.")],
    },
    {
      body: [
        list(
          [
            "Rotation needs two users of one token",
            "an attacker who always has the latest one can wait until the app is closed or offline, or clear the app’s copy. Then there’s no reuse to detect (RFC 10017 §5.1.2).",
          ],
          ["So the maximum lifetime matters", "here it’s what ends the attack, at 17:00."],
          [
            "Keep tokens out of the browser",
            "with a BFF there’s no refresh token to steal (RFC 10017 §6.1, and the OAuth 2.0 module).",
          ],
          [
            "Or tie them to a key",
            "sender-constrained tokens (DPoP, RFC 9449) are useless without the client’s private key.",
          ],
          ["And stop the script", "every one of these attacks starts with injected code (XSS)."],
        ),
      ],
      example: [
        code(
          "text",
          "A patient thief",
          patientThief({
            copies: "the script copies rt_9",
            closes: "Ana closes the tab",
            uses: "the attacker uses rt_9",
            quiet: "nobody sends rt_9 again",
            over: "maximum lifetime: over",
          }),
        ),
      ],
    },
  ),

  ending: step(
    "Ending it",
    "Ana signs out. Tab 1 deletes its tokens and asks Shop Accounts to cancel the refresh token (“rt_7 cancelled”), so nobody can make new access tokens with it (“signed out”). But the last access token is still good for a few minutes, wherever it is (“at_7 · up to 10 min left”).",
    {
      body: [
        p(
          "When you leave the fair, you hand your renewal card back, and the desk tears it up. Nobody can get a new wristband with it. The wristband itself still works for a few minutes, until it runs out.",
        ),
      ],
      example: [
        p(
          "Handing back a library card: you can’t borrow more, but the book in your bag is still in your bag.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Delete and revoke",
            "throwing away your own copy doesn’t cancel a stolen one. POST /revoke with the refresh token does (RFC 7009 §2.1).",
          ],
          [
            "What happens to the access tokens?",
            "The server SHOULD cancel them too, if it can. With JWTs it usually can’t, so they run out by themselves: one more reason to keep them short (§3).",
          ],
          [
            "It answers 200 even for an unknown token (§2.2)",
            "because the goal is already reached.",
          ],
          [
            "Other endings",
            "the server may also revoke refresh tokens after a password change, or a sign-out at the provider (RFC 9700 §4.14.2).",
          ],
        ),
      ],
      example: [code("http", "Cancelling a refresh token", exampleCode.revoke)],
    },
  ),

  // ----- Scenario: the refresh loop ----------------------------------------------------------------
  "asking-forever": step(
    "Asking forever",
    "Ana’s refresh token was cancelled. A call fails, so Tab 1 refreshes; that fails too. This version of Price Tracker doesn’t look at why, and starts again (“401 → refresh → 400 → …”). Shop Accounts sees a flood (“300 requests a minute”), and Ana sees only a spinner (“still loading…”).",
    {
      body: [
        p(
          "Your renewal card was cancelled, but you keep running between the ride and the desk, hoping someone says yes.",
        ),
      ],
      example: [p("Pressing the lift button again and again when the lift is out of order.")],
    },
    {
      body: [
        list(
          [
            "invalid_grant is final",
            "the refresh token is invalid, expired or revoked (RFC 6749 §5.2), so trying again can’t help. Delete the tokens and send the user to sign in.",
          ],
          [
            "Two limits",
            "retry a request once at most, and never refresh because a refresh failed.",
          ],
          [
            "Network errors and 5xx are different",
            "those may be retried, with a growing wait (the Retry and Exponential Backoff module).",
          ],
        ),
      ],
      example: [code("text", "Knowing when to stop", exampleCode.stopLooping)],
    },
  ),

  // ----- Scenario: signed out by mistake -----------------------------------------------------------
  "looks-like-theft": step(
    "It looks like theft",
    "This version has no lock, so both tabs send rt_1 at the same moment. Tab 1’s arrives first. Tab 2’s arrives second, with a token that’s already used up, and Shop Accounts can’t tell it from a thief (“rt_1 twice · theft?”). It cancels everything (“whole chain cancelled”), and both tabs are “signed out”.",
    {
      body: [
        p(
          "You and your sister both handed in the same card at once, and the desk thought one of you had stolen it.",
        ),
      ],
      example: [
        p(
          "A bank blocks your card, because you and your partner both used it at the same time in two cities.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Reuse detection can’t tell a race from an attack",
            "so the client has to prevent the race: a shared promise within a tab (step 4) and a lock across tabs (step 5).",
          ],
          [
            "A lost response does the same",
            "the server has rotated, but the client never got the new token, and sends the old one again.",
          ],
          [
            "Some providers allow a short grace period",
            "they accept the previous token again for a few seconds. That’s their own feature, and it gives a thief the same few seconds.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Two tabs, no lock",
          raceLog({ one: "(first)", two: "(second)", out: "both tabs signed out" }),
        ),
      ],
    },
  ),
};
