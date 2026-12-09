import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Multi-Factor Authentication module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/multi-factor-authentication.md (approved 2026-12-09).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Why one proof isn't enough -------------------------------------------------------
  "password-anyone-can-copy": step(
    "A password anyone can copy",
    "A cycling forum was breached, and Kai used the same password there (“Kai’s password, leaked”). Kai signs in (“signed in ✓”). So does the stranger, from far away. Staff Login only sees a correct password (“password ✓ … but who?”), and lets them in (“signed in as Kai”).",
    {
      body: [
        p(
          "Kai’s treehouse club has a secret password. But Kai said it out loud at the park, and someone heard. Now that someone says the password at the treehouse door, and the door opens! A password only proves that you know the password. It doesn’t prove that you’re Kai.",
        ),
      ],
      example: [
        p("A door code written on a sticky note. Anyone who reads the note can open the door."),
      ],
    },
    {
      body: [
        list(
          [
            "A password is “something you know”",
            "NIST’s words, and anyone who learns it knows it too.",
          ],
          [
            "Leaked passwords get tried everywhere",
            "lists from one breach are tried on other sites (credential stuffing). OWASP calls MFA “by far the best defense” against it.",
          ],
          ["The server can’t tell them apart", "both requests carry the right password."],
          ["Single-factor", "one proof of one kind. MFA adds a proof of a different kind."],
        ),
      ],
      example: [code("text", "The same password, anyone", exampleCode.passwordAnyoneCanCopy)],
    },
  ),

  "three-kinds": step(
    "Three kinds of proof",
    "Staff Login now asks for two kinds of proof. Something Kai knows (“know: password”). Something he has (“have: this phone”). And something he is, which only unlocks the phone (“are: unlocks the phone”). Staff Login needs two different kinds (“two kinds of proof ✓”).",
    {
      body: [
        p(
          "The treehouse gets stricter. You need the password, something you know. And your club badge, something you have. Some clubs also have a doorkeeper who knows your face, something you are. Someone who heard the password still doesn’t have your badge.",
        ),
      ],
      example: [p("A bank card and its PIN. The card alone isn’t enough, and neither is the PIN.")],
    },
    {
      body: [
        list(
          [
            "Three kinds",
            "something you know (a password), something you have (a phone, a security key), something you are (a fingerprint, a face). NIST names all three.",
          ],
          [
            "Two of the same kind aren’t MFA",
            "a password and a security question are both “know”. OWASP: security questions “are no longer recognized as an acceptable authentication factor per NIST SP 800-63”.",
          ],
          [
            "At NIST’s AAL2",
            "two single-factor proofs must include “one physical authenticator”, something you have.",
          ],
          [
            "A fingerprint isn’t sent anywhere",
            "it unlocks the phone or the key, which then proves itself. NIST: a biometric “is not recognized as an authenticator by itself”, and checking it on the device is preferred.",
          ],
        ),
      ],
      example: [code("text", "Two different kinds", exampleCode.threeKinds)],
    },
  ),

  // ----- Chapter 2: Second factors -------------------------------------------------------------------
  "codes-from-phone": step(
    "Codes from the phone",
    "Kai sets up an authenticator app. Staff Login makes a secret and keeps it (“Kai: code secret”); a QR code puts it on the phone (“secret saved”). Next day, after his password, the phone shows a code (“code 287 082 · 30 s”). Kai types it. Staff Login makes the same code from the same secret and the same clock (“same code ✓ · first use”), and he’s in (“signed in ✓”).",
    {
      body: [
        p(
          "Kai and the doorkeeper share a secret recipe. Every half minute, both of them use the recipe and the clock to make a new number. Kai’s phone shows the number, and he says it at the door. The doorkeeper makes the same number. They match! A minute later, that number is useless.",
        ),
      ],
      example: [p("A bank token that shows a new number every time you press it.")],
    },
    {
      body: [
        list(
          [
            "TOTP",
            "the code is HMAC of the shared secret and the number of 30-second steps since 1970, cut down to 6 digits (RFC 6238, RFC 4226).",
          ],
          [
            "The secret is shared once",
            "at setup, usually in a QR code. The server keeps it, so a database leak means new secrets for everyone (OWASP).",
          ],
          [
            "Checking",
            "allow for clock drift and typing time (NIST), and accept each code only once. The same code repeats for 30 seconds, so the server has to remember it.",
          ],
          [
            "Rate limits",
            "NIST: at most 100 failed attempts in a row before that authenticator is disabled.",
          ],
          ["Codes can be phished", "anything Kai types can be typed again by someone else."],
          [
            "SMS codes",
            "NIST calls them “restricted”, because of SIM swaps and intercepted messages (OWASP). Use an app, a push, or a passkey instead.",
          ],
          [
            "Tried out",
            "all six SHA-1 rows of RFC 6238’s test table match. At 59 s and at 31 s the 6-digit code is 287 082; at 61 s it’s a new one.",
          ],
        ),
      ],
      example: [code("text", "How the code is made", exampleCode.codesFromPhone)],
    },
  ),

  "approve-on-phone": step(
    "Approve on the phone",
    "After his password, Staff Login sends a sign-in request to Kai’s phone. The browser shows a number (“number shown: 47”), and the phone asks Kai to type it (“type the number shown”). He types 47 (“47 typed ✓”), the phone sends it back, and Staff Login compares (“number matches ✓”). Kai is in (“signed in ✓”).",
    {
      body: [
        p(
          "Now the doorkeeper rings Kai’s badge, and it buzzes. But the doorkeeper doesn’t just ask “Is that you?”. He shows a number at the door, and Kai has to type that number on his badge. So Kai has to be at the door to know it.",
        ),
      ],
      example: [
        p(
          "A parcel locker that shows a code on the screen, which you type into the app to open it.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Out-of-band",
            "the second factor travels on another channel, straight between the phone and the server (NIST §3.1.3).",
          ],
          [
            "“Tap Approve” alone invites fatigue",
            "NIST no longer accepts approving without moving a secret between the channels, because people approve “to eliminate the annoyance”.",
          ],
          [
            "Number matching",
            "the number shown in the browser must be typed on the phone. CISA recommends it where phishing-resistant MFA isn’t possible yet, though it’s “not as strong”.",
          ],
          [
            "Limits",
            "a sign-in must finish within 10 minutes, and push requests should be limited (NIST).",
          ],
          [
            "Still phishable",
            "a fake page can show the real number too. Only passkeys close that gap.",
          ],
        ),
      ],
      example: [code("json", "The phone’s prompt", exampleCode.approveOnPhone)],
    },
  ),

  passkeys: step(
    "Passkeys",
    "Kai adds a passkey. His phone makes a key pair and keeps the private key; Staff Login stores only the public key (“Kai: public key only”). To sign in, Staff Login sends a challenge, the browser passes it to the phone, and Kai touches the sensor (“fingerprint → sign”). The phone signs the challenge with the site’s name in it. Staff Login checks the signature and the site (“signature ✓ · origin ✓”). No code, no password (“signed in, no code ✓”).",
    {
      body: [
        p(
          "Kai’s badge gets a magic stamp that only works on his own treehouse door. He presses his finger on the badge, and it stamps a picture that the doorkeeper can check. If a pretend treehouse asks for the stamp, the badge simply won’t stamp there. It knows the difference!",
        ),
      ],
      example: [
        p(
          "A house key that only fits your own front door, even if someone builds a copy of your house.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Public-key cryptography",
            "the private key stays in the authenticator (phone, laptop, security key). The server keeps only the public key (MDN).",
          ],
          [
            "The signature covers the challenge and the origin",
            "the origin is the page that asked (MDN). A key made for login.shop.example can’t be used by login.shop-example.com.",
          ],
          [
            "That’s phishing resistance",
            "NIST calls it “verifier name binding” and names WebAuthn as an example. Codes and push “SHALL NOT be considered phishing-resistant”.",
          ],
          [
            "Check user verification",
            "require it, and check the flag on the server. A touch alone isn’t a second factor (OWASP).",
          ],
          [
            "Synced passkeys",
            "a person’s devices can share them through their platform’s account (MDN). Device-bound keys never leave one device.",
          ],
          [
            "NIST",
            "services at AAL2 “SHALL offer” a phishing-resistant option, and AAL3 requires one.",
          ],
        ),
      ],
      example: [code("text", "Signing in with a passkey", exampleCode.passkeys)],
    },
  ),

  // ----- Chapter 3: Living with MFA ------------------------------------------------------------------
  "when-to-ask": step(
    "When to ask",
    "Kai signed in with his passkey this morning, and moves around without being asked again (“no prompt: browsing”). Then he wants to pay a refund out. Staff Login asks for a fresh proof (“step-up for pay-out”). Kai touches the sensor (“fingerprint ✓”), and Staff Login notes the time (“fresh proof at 10:06”).",
    {
      body: [
        p(
          "Once you’re inside the treehouse, nobody asks for your badge every minute. But to open the treasure chest, the doorkeeper checks your badge again. Just for the chest.",
        ),
      ],
      example: [
        p(
          "Your phone stays unlocked while you use it, but the bank app asks for your face before a big payment.",
        ),
      ],
    },
    {
      body: [
        list(
          ["At sign-in", "both factors, once per session."],
          [
            "Step-up",
            "ask again before something sensitive. With SSO, that’s max_age or prompt=login (the Single Sign-On module).",
          ],
          [
            "Reauthentication",
            "NIST at AAL2: at least every 24 hours, and after an hour without activity.",
          ],
          [
            "Assurance levels",
            "AAL2 needs two factors. AAL3 needs a phishing-resistant key that can’t be exported (NIST).",
          ],
          [
            "“Remember this device”",
            "skips the second factor on a known browser. It’s convenient, and a stolen laptop inherits it.",
          ],
        ),
      ],
      example: [code("text", "One day at Staff Login", exampleCode.whenToAsk)],
    },
  ),

  "lost-phone": step(
    "A lost phone",
    "Kai leaves his phone on the bus (“lost on the bus”). He signs in with his password and one of his printed recovery codes (“recovery code ✓”). Staff Login crosses that code out (“code #3 crossed out”) and removes the lost phone’s key (“old phone’s key removed”). Kai adds his new phone (“new phone: new passkey”), and gets an email about it (“email: new factor added”).",
    {
      body: [
        p(
          "Oh no, Kai lost his club badge! But when he joined, he got a little card of spare secret words, and he kept it safe at home. He uses one word to get in, and the doorkeeper crosses it off the list. Then Kai gets a new badge, and the old one stops working.",
        ),
      ],
      example: [p("A spare house key kept with a neighbour you trust.")],
    },
    {
      body: [
        list(
          [
            "Recovery codes",
            "given at setup, kept offline, stored only as hashes, and each one works once. After use, issue a new one (NIST §4.2.1.1).",
          ],
          [
            "More than one factor",
            "a second passkey or a security key means one loss doesn’t lock you out (OWASP).",
          ],
          [
            "Remove the lost device’s key",
            "then tell the person whenever a factor changes (OWASP).",
          ],
          [
            "Recovery is the weak point",
            "NIST warns that help desks invite “social engineering”. Recovery “should be no weaker than regular authentication” (OWASP).",
          ],
        ),
      ],
      example: [code("text", "Recovery codes", exampleCode.lostPhone)],
    },
  ),

  "sign-in-screen": step(
    "The sign-in screen",
    "On the sign-in page, the browser offers Kai’s passkey right in the username field (“passkey autofill offered”). On a borrowed laptop he uses a code instead, and the code field is marked for one-time codes. He mistypes it a few times (“5 wrong: wait 1 min”). After the pause he gets it right (“signed in ✓”).",
    {
      body: [
        p(
          "A good treehouse door has a big, clear sign: “Badge here!” If you get the secret word wrong, it says “Try again”, kindly. And if someone keeps guessing, the door waits a little before it listens again.",
        ),
      ],
      example: [p("A phone that waits a minute after five wrong PINs.")],
    },
    {
      body: [
        list(
          [
            "Passkey autofill",
            'autocomplete="username webauthn" on the field, plus navigator.credentials.get() with mediation: "conditional". The browser offers passkeys in the field’s autofill (MDN).',
          ],
          [
            "Code fields",
            'autocomplete="one-time-code" lets the browser or phone fill the code (MDN). Use inputmode="numeric", not a number input.',
          ],
          [
            "Limit attempts",
            "do it on the server, with pauses, and don’t reset the count when a new code is sent (NIST).",
          ],
          [
            "After a right password and a failed second factor",
            "offer another factor, and tell the person about the attempt, with time and place (OWASP).",
          ],
          [
            "Accessibility",
            "no page time limit shorter than the code’s, and errors that screen readers read out.",
          ],
        ),
      ],
      example: [code("text", "Two sign-in fields", exampleCode.signInScreen)],
    },
  ),

  // ----- Scenario: the look-alike page ---------------------------------------------------------------
  "the-relay": step(
    "The relay",
    "Kai follows a link in an email to a page that looks exactly like Staff Login (“looks like Staff Login”). He types his password and his code. The site passes them on to the real Staff Login as he types (“passes them on, live”). Staff Login sees a right password and a right code (“password ✓ · code ✓”), and the fake site keeps the session (“Kai’s session: stolen”). Now with a passkey: the fake site asks for one, and the phone has none for that address (“no passkey for this site”). There’s nothing to pass on (“nothing to relay”).",
    {
      body: [
        p(
          "Someone builds a pretend treehouse next to the real one. Kai says the password and today’s number at the pretend door. A helper runs to the real door and says them first, and gets in! But Kai’s magic badge won’t stamp at the pretend door, so with the badge, the helper gets nothing.",
        ),
      ],
      example: [
        p(
          "A fake cash machine that reads your card and your PIN, and passes them to the real one.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Adversary in the middle",
            "the fake page relays everything as it’s typed. NIST: codes and push “SHALL NOT be considered phishing-resistant”, because “an impostor verifier could relay an authenticator output”.",
          ],
          [
            "A passkey is bound to the origin",
            "the fake site’s address is different, so the authenticator won’t sign for it (MDN, NIST §3.2.5.2).",
          ],
          [
            "Don’t rely on people spotting the address",
            "NIST defines phishing resistance as working “without relying on the vigilance of the claimant”.",
          ],
          [
            "Number matching doesn’t help here",
            "the same fake page could show the real push number.",
          ],
        ),
      ],
      example: [code("text", "Code against passkey", exampleCode.theRelay)],
    },
  ),

  // ----- Scenario: approve, approve, approve ---------------------------------------------------------
  "buzz-at-night": step(
    "Buzz at 2 a.m.",
    "The stranger has Kai’s password (“Kai’s password, leaked”). Before number matching, Staff Login only asked “Approve?”. At 2 a.m., Kai’s phone buzzes, again and again (“approve? ×6”). Half asleep, he taps Approve to make it stop (“signed in as Kai”). With number matching, the phone asks for the number shown on the sign-in page (“type the number shown”), which only the stranger can see. Kai taps “This wasn’t me” (“wasn’t me: reported”), and Staff Login stops the prompts and locks the password (“prompts stopped · locked”).",
    {
      body: [
        p(
          "Someone who heard the password keeps ringing Kai’s badge in the middle of the night. Buzz, buzz, buzz! Kai is so sleepy that he presses yes, just to make it stop. Now the badge asks for a number that’s written on the door, and Kai isn’t at the door. So he presses “That’s not me!”.",
        ),
      ],
      example: [p("A doorbell that rings until you open the door just to make it stop.")],
    },
    {
      body: [
        list(
          [
            "MFA fatigue",
            "NIST describes attackers who send many requests, hoping one is approved “to eliminate the annoyance”, and no longer accepts plain approval.",
          ],
          ["Number matching", "moves a secret between the channels, which a sleepy tap can’t."],
          [
            "Limit pushes",
            "count them from the last successful sign-in, and stop at a limit (NIST).",
          ],
          [
            "“This wasn’t me”",
            "should end the attempt, lock the password and alert security, because the password is clearly known. OWASP: tell the person about failed second factors.",
          ],
        ),
      ],
      example: [code("text", "One night’s prompts", exampleCode.buzzAtNight)],
    },
  ),
};
