# Module script: Multi-Factor Authentication (MFA), the treehouse club

- **Status:** Script approved (2026-12-09) and built (2026-12-09), Phase 7.
- **Plan approved** 2026-12-09, with downloads allowed:
  - Kai at Staff Login, continuing from Single Sign-On;
  - the analogy: the treehouse club;
  - six parts, with the Stranger's browser and the Look-alike site drawn only while a step uses them;
  - two scenarios: "The look-alike page" and "Approve, approve, approve";
  - SMS codes in one line, not a step;
  - content only, so the shorter browser test set.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the
  technical detail with a worked example.
- It follows Single Sign-On, whose step 8 asks for "password + passkey", and closes the Security Architecture category.
- **Fact check (2026-12-09)**, against sources saved in `.playwright-mcp/mfa-facts/`:
  - **NIST SP 800-63B-4** (July 2025), _Authentication and Authenticator Management_: AAL2 and AAL3 (§2.2, §2.3), look-up secrets (§3.1.2), out-of-band and push (§3.1.3, with the note on "authentication fatigue"), the telephone network (§3.1.3.3), OTPs (§3.1.4, §3.1.5), rate limiting (§3.2.2), biometrics (§3.2.3), phishing resistance (§3.2.5), recovery codes (§4.2.1.1).
  - **RFC 6238** (TOTP) and **RFC 4226** (HOTP).
  - **W3C WebAuthn Level 3**, and **MDN**: Web Authentication API, passkeys, `autocomplete`.
  - **OWASP:** the Multifactor Authentication Cheat Sheet.
  - **CISA:** fact sheets on phishing-resistant MFA and on number matching.
  - _(tried out)_ means the TOTP example was computed here with Node's `crypto`: `.playwright-mcp/mfa-verify.mjs`, results in `mfa-verify.log`. All six SHA-1 rows of RFC 6238's test table match.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

---

## Learning objectives

After this module, the learner can:

1. Explain why a password alone can't tell Kai from someone who has his password.
2. Name the three kinds of proof, and say why two of the same kind aren't MFA.
3. Explain how an authenticator app makes a code, and how the server checks it.
4. Explain push approval, why plain "Approve" invites fatigue, and what number matching changes.
5. Explain why a passkey can't be phished and a code can.
6. Decide when to ask for a second factor, and plan for a lost phone.
7. Build the sign-in screen: code fields, passkey autofill and attempt limits.

## The running example

| Thing          | Value (illustrative)                                                                         |
| -------------- | -------------------------------------------------------------------------------------------- |
| Kai            | a **helper** at the shop. He reused his Staff Login password on a cycling forum              |
| Staff Login    | the shop's identity provider (Single Sign-On module)                                         |
| Kai's phone    | first an authenticator app, then push approvals, then a passkey                              |
| The code       | **287 082**, valid for 30 seconds                                                            |
| Recovery codes | **10**, printed and kept at home                                                             |
| The fake site  | `login.shop-example.com`, one dash away from the real `login.shop.example`                   |
| In the story   | password = the club password, phone = the club badge, fingerprint = the doorkeeper knows you |

## The scene

| Part               | Shape    | Label              | Shown                   | Role                                                         |
| ------------------ | -------- | ------------------ | ----------------------- | ------------------------------------------------------------ |
| Kai's browser      | client   | Kai's browser      | always                  | Where Kai signs in                                           |
| Kai's phone        | mobile   | Kai's phone        | always                  | Authenticator app, push approvals, passkey. Label below      |
| Staff Login        | identity | Staff Login        | always                  | The **verifier**: checks every proof. Label below            |
| Factor store       | database | Factor store       | always                  | Code secrets, passkeys' public keys, hashed recovery codes   |
| Stranger's browser | client   | Stranger's browser | when its wire is used   | Someone who has Kai's password                               |
| Look-alike site    | service  | Look-alike site    | when its wires are used | A fake Staff Login page, scenario "The look-alike page" only |

**Wires:** Kai's browser → Staff Login, Kai's browser → Kai's phone (Kai reading a code, or Bluetooth for a passkey), Kai's phone → Staff Login (push), Staff Login → Factor store: always drawn. Stranger's browser → Staff Login, Kai's browser → Look-alike site and Look-alike site → Staff Login: drawn only while a step uses them.

**What you can see:** the second factor travels by another road. A code goes from the phone to Kai, then through the browser. A push and its answer go straight between the phone and Staff Login. A passkey's signature goes from the phone to the browser, then to Staff Login.

**Layout** (look-dev screenshots: `.playwright-mcp/mfa/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): Kai's browser on the left, his phone below it; Staff Login on the right, with the Factor store behind it; the Look-alike site between Kai and Staff Login, higher up; the Stranger's browser above Staff Login. Staff Login's and the phone's labels sit below them, clear of the wires. No wires cross, and nothing overlaps in either theme.

**No engine change and no new shapes:** packets, statuses, badges and hidden wires (as in the OpenID Connect module). One badge uses a count: "approve? ×{count}".

---

## Chapter 1: Why one proof isn't enough

### Step 1. A password anyone can copy

**Scene:** a cycling forum was breached, and Kai used the same password there (at the Stranger's browser: "Kai's password, leaked"). Kai signs in (at Kai's browser: "signed in ✓"). So does the stranger, from far away. Staff Login only sees a correct password (amber, at Staff Login: "password ✓ … but who?"), and lets them in (red, at the Stranger's browser: "signed in as Kai").

#### Beginner

> Kai's treehouse club has a secret password. But Kai said it out loud at the park, and someone heard. Now that someone says the password at the treehouse door, and the door opens! A password only proves that you know the password. It doesn't prove that you're Kai.

> **Like in real life:** a door code written on a sticky note. Anyone who reads the note can open the door.

#### Advanced

> - **A password is "something you know"** (NIST), and anyone who learns it knows it too.
> - **Leaked passwords get tried everywhere:** lists from one breach are tried on other sites (credential stuffing). OWASP calls MFA "by far the best defense" against it.
> - **The server can't tell them apart:** both requests carry the right password.
> - **Single-factor:** one proof of one kind. MFA adds a proof of a different kind.

> **Example:**
>
> ```http
> POST /login HTTP/1.1
> Host: login.shop.example
>
> user=kai&password=•••••••
> HTTP/1.1 302 Found   ← for Kai
> HTTP/1.1 302 Found   ← and for anyone
> ```

**Terms:** Credential stuffing · Single-factor authentication

### Step 2. Three kinds of proof

**Scene:** Staff Login now asks for two kinds of proof. Something Kai knows (at Kai's browser: "know: password"). Something he has (at Kai's phone: "have: this phone"). And something he is, which only unlocks the phone (at Kai's phone: "are: unlocks the phone"). Staff Login needs two different kinds (at Staff Login: "two kinds of proof ✓").

#### Beginner

> The treehouse gets stricter. You need the password, something you know. And your club badge, something you have. Some clubs also have a doorkeeper who knows your face, something you are. Someone who heard the password still doesn't have your badge.

> **Like in real life:** a bank card and its PIN. The card alone isn't enough, and neither is the PIN.

#### Advanced

> - **Three kinds:** something you know (a password), something you have (a phone, a security key), something you are (a fingerprint, a face). NIST names all three.
> - **Two of the same kind aren't MFA:** a password and a security question are both "know". OWASP: security questions "are no longer recognized as an acceptable authentication factor per NIST SP 800-63".
> - **At NIST's AAL2,** two single-factor proofs must include "one physical authenticator", something you have.
> - **A fingerprint isn't sent anywhere:** it unlocks the phone or the key, which then proves itself. NIST: a biometric "is not recognized as an authenticator by itself", and checking it on the device is preferred.

> **Example:**
>
> ```text
> know  password           ✓
> have  Kai's phone        ✓
> are   fingerprint → phone
> know + know  (question)  ✗ not MFA
> ```

**Terms:** Authentication factor · Multi-factor authentication

---

## Chapter 2: Second factors

### Step 3. Codes from the phone

**Scene:** Kai sets up an authenticator app. Staff Login makes a secret and keeps it (at the Factor store: "Kai: code secret"); a QR code puts it on the phone (at Kai's phone: "secret saved"). Next day, after his password, the phone shows a code (at Kai's phone: "code 287 082 · 30 s"). Kai types it. Staff Login makes the same code from the same secret and the same clock (at Staff Login: "same code ✓ · first use"), and he's in (at Kai's browser: "signed in ✓").

#### Beginner

> Kai and the doorkeeper share a secret recipe. Every half minute, both of them use the recipe and the clock to make a new number. Kai's phone shows the number, and he says it at the door. The doorkeeper makes the same number. They match! A minute later, that number is useless.

> **Like in real life:** a bank token that shows a new number every time you press it.

#### Advanced

> - **TOTP** (RFC 6238): the code is HMAC of the shared secret and the number of 30-second steps since 1970, cut down to 6 digits (RFC 4226).
> - **The secret is shared once,** at setup, usually in a QR code. The server keeps it, so a database leak means new secrets for everyone (OWASP).
> - **Checking:** allow for clock drift and typing time (NIST), and accept each code only once.
> - **Rate limits:** NIST: at most 100 failed attempts in a row before that authenticator is disabled.
> - **Codes can be phished:** anything Kai types can be typed again by someone else (scenario "The look-alike page").
> - **SMS codes** are "restricted" by NIST, because of SIM swaps and intercepted messages (OWASP). Use an app, a push, or a passkey instead.
> - **Tried out:** all six SHA-1 rows of RFC 6238's test table match. At 59 s and at 31 s the 6-digit code is 287 082; at 61 s it's a new one _(tried out)_.

> **Example:**
>
> ```text
> T = floor(unixTime / 30)
> h = HMAC-SHA1(secret, T)
> code = truncate(h) mod 10⁶
> 59 s  → T 1 → 287 082
> 61 s  → T 2 → 359 152
> ```

**Terms:** TOTP · Shared secret

### Step 4. Approve on the phone

**Scene:** after his password, Staff Login sends a sign-in request to Kai's phone. The browser shows a number (at Kai's browser: "number shown: 47"), and the phone asks Kai to type it (at Kai's phone: "type the number shown"). He types 47 (at Kai's phone: "47 typed ✓"), the phone sends it back, and Staff Login compares (at Staff Login: "number matches ✓"). Kai is in (at Kai's browser: "signed in ✓").

#### Beginner

> Now the doorkeeper rings Kai's badge, and it buzzes. But the doorkeeper doesn't just ask “Is that you?”. He shows a number at the door, and Kai has to type that number on his badge. So Kai has to be at the door to know it.

> **Like in real life:** a parcel locker that shows a code on the screen, which you type into the app to open it.

#### Advanced

> - **Out-of-band:** the second factor travels on another channel, straight between the phone and the server (NIST §3.1.3).
> - **"Tap Approve" alone invites fatigue:** NIST no longer accepts approving without moving a secret between the channels, because people approve "to eliminate the annoyance".
> - **Number matching:** the number shown in the browser must be typed on the phone. CISA recommends it where phishing-resistant MFA isn't possible yet, though it's "not as strong".
> - **Limits:** a sign-in must finish within 10 minutes, and push requests SHOULD be limited (NIST).
> - **Still phishable:** a fake page can show the real number too (general). Only passkeys close that gap.

> **Example:**
>
> ```json
> {
>   "prompt": "Sign in to Staff Login?",
>   "enterNumber": true,
>   "expires": "10 min"
> }
> ```

**Terms:** Push approval · Number matching

### Step 5. Passkeys

**Scene:** Kai adds a passkey. His phone makes a key pair and keeps the private key; Staff Login stores only the public key (at the Factor store: "Kai: public key only"). To sign in, Staff Login sends a challenge, the browser passes it to the phone, and Kai touches the sensor (at Kai's phone: "fingerprint → sign"). The phone signs the challenge with the site's name in it. Staff Login checks the signature and the site (at Staff Login: "signature ✓ · origin ✓"). No code, no password (at Kai's browser: "signed in, no code ✓").

#### Beginner

> Kai's badge gets a magic stamp that only works on his own treehouse door. He presses his finger on the badge, and it stamps a picture that the doorkeeper can check. If a pretend treehouse asks for the stamp, the badge simply won't stamp there. It knows the difference!

> **Like in real life:** a house key that only fits your own front door, even if someone builds a copy of your house.

#### Advanced

> - **Public-key cryptography:** the private key stays in the authenticator (phone, laptop, security key). The server keeps only the public key (MDN).
> - **The signature covers the challenge and the origin** of the page that asked (MDN). A key made for `login.shop.example` can't be used by `login.shop-example.com`.
> - **That's phishing resistance:** NIST calls it "verifier name binding" and names WebAuthn as an example. OTP and push "SHALL NOT be considered phishing-resistant".
> - **Check user verification:** require it, and check the flag on the server. A touch alone isn't a second factor (OWASP).
> - **Synced passkeys** can be shared between a person's devices through their platform's account (MDN). Device-bound keys never leave one device.
> - **NIST:** services at AAL2 "SHALL offer" a phishing-resistant option, and AAL3 requires one.

> **Example:**
>
> ```text
> const cred = await navigator
>   .credentials.get({
>     publicKey: {
>       challenge,
>       rpId: "login.shop.example",
>       userVerification: "required",
>     },
>   });
> ```

**Terms:** Passkey · Phishing-resistant

---

## Chapter 3: Living with MFA

### Step 6. When to ask

**Scene:** Kai signed in with his passkey this morning, and moves around without being asked again (at Kai's browser: "no prompt: browsing"). Then he wants to pay a refund out. Staff Login asks for a fresh proof (at Staff Login: "step-up for pay-out"). Kai touches the sensor (at Kai's phone: "fingerprint ✓"), and Staff Login notes the time (at Staff Login: "fresh proof at 10:06").

#### Beginner

> Once you're inside the treehouse, nobody asks for your badge every minute. But to open the treasure chest, the doorkeeper checks your badge again. Just for the chest.

> **Like in real life:** your phone stays unlocked while you use it, but the bank app asks for your face before a big payment.

#### Advanced

> - **At sign-in:** both factors, once per session.
> - **Step-up:** ask again before something sensitive. With SSO, that's `max_age` or `prompt=login` (Single Sign-On module).
> - **Reauthentication:** NIST at AAL2: at least every 24 hours, and after an hour without activity (SHOULD).
> - **Assurance levels:** AAL2 needs two factors. AAL3 needs a phishing-resistant key that can't be exported (NIST).
> - **"Remember this device"** skips the second factor on a known browser. It's convenient, and a stolen laptop inherits it (general).

> **Example:**
>
> ```text
> 09:00  sign-in       password + passkey
> 09:00–10:05  browsing   no prompt
> 10:06  pay a refund  passkey again
> ```

**Terms:** Step-up authentication · Authentication assurance level

### Step 7. A lost phone

**Scene:** Kai leaves his phone on the bus (amber, at Kai's phone: "lost on the bus"). He signs in with his password and one of his printed recovery codes (at Kai's browser: "recovery code ✓"). Staff Login crosses that code out (at the Factor store: "code #3 crossed out") and removes the lost phone's key (at the Factor store: "old phone's key removed"). Kai adds his new phone (at Kai's phone: "new phone: new passkey"), and gets an email about it (at Kai's browser: "email: new factor added").

#### Beginner

> Oh no, Kai lost his club badge! But when he joined, he got a little card of spare secret words, and he kept it safe at home. He uses one word to get in, and the doorkeeper crosses it off the list. Then Kai gets a new badge, and the old one stops working.

> **Like in real life:** a spare house key kept with a neighbour you trust.

#### Advanced

> - **Recovery codes:** given at setup, kept offline, stored only as hashes, and each one works once. After use, issue a new one (NIST §4.2.1.1).
> - **More than one factor:** a second passkey or a security key means one loss doesn't lock you out (OWASP).
> - **Remove the lost device's key,** and tell the person whenever a factor changes (OWASP).
> - **Recovery is the weak point:** NIST warns that help desks invite "social engineering". Check identity at least as strongly as at sign-in. Recovery "should be no weaker than regular authentication" (OWASP).

> **Example:**
>
> ```text
> recovery codes (shown once)
>   4f7k-2m9x  ✓ used 11:40
>   9qz3-t8hc
>   …  10 codes
> stored: hash(code) only
> ```

**Terms:** Recovery code · Account recovery

### Step 8. The sign-in screen

**Scene:** on the sign-in page, the browser offers Kai's passkey right in the username field (at Kai's browser: "passkey autofill offered"). On a borrowed laptop he uses a code instead, and the code field is marked for one-time codes. He mistypes it a few times (at Staff Login: "5 wrong: wait 1 min"). After the pause he gets it right (at Kai's browser: "signed in ✓").

#### Beginner

> A good treehouse door has a big, clear sign: “Badge here!” If you get the secret word wrong, it says “Try again”, kindly. And if someone keeps guessing, the door waits a little before it listens again.

> **Like in real life:** a phone that waits a minute after five wrong PINs.

#### Advanced

> - **Passkey autofill:** `autocomplete="username webauthn"` on the field, plus `navigator.credentials.get()` with `mediation: "conditional"`. The browser offers passkeys in the field's autofill (MDN).
> - **Code fields:** `autocomplete="one-time-code"` lets the browser or phone fill the code (MDN). Use `inputmode="numeric"`, not a number input (general).
> - **Limit attempts** on the server, with pauses, and don't reset the count when a new code is sent (NIST).
> - **After a correct password and a failed second factor,** offer another factor, and tell the person about the attempt, with time and place (OWASP).
> - **Accessibility:** no time limit on the page that's shorter than the code's, and errors read out by screen readers (general).

> **Example:**
>
> ```text
> <input name="username"
>   autocomplete="username webauthn">
>
> <input name="code"
>   inputmode="numeric"
>   autocomplete="one-time-code">
> ```

**Terms:** Conditional mediation · Rate limiting

---

## Scenarios

### The look-alike page (branches from step 3)

This scenario has one step.

1. **The relay.**
   - _Scene:_ Kai follows a link in an email to a page that looks exactly like Staff Login (at the Look-alike site: "looks like Staff Login"). He types his password and his code. The site passes them on to the real Staff Login as he types (at the Look-alike site: "passes them on, live"). Staff Login sees a right password and a right code (at Staff Login: "password ✓ · code ✓"), and the fake site keeps the session (red, at the Look-alike
     site: "Kai's session: stolen"). Now with a passkey: the fake site asks for one, and the phone has none for that address (at Kai's browser: "no passkey for this site"). There's nothing to pass on (amber, at the Look-alike site: "nothing to relay").
   - _Beginner:_ Someone builds a pretend treehouse next to the real one. Kai says the password and today's number at the pretend door. A helper runs to the real door and says them first, and gets in! But Kai's magic badge won't stamp at the pretend door, so with the badge, the helper gets nothing.
   - _Advanced:_ **An adversary-in-the-middle** page relays everything as it's typed. NIST: codes and push "SHALL NOT be considered phishing-resistant", because "an impostor verifier could relay an authenticator output". **A passkey is bound to the origin:** the fake site's address is different, so the authenticator won't sign for it (MDN, NIST §3.2.5.2). **Don't rely on people spotting the address:** NIST defines phishing resistance as working "without relying on the vigilance of the claimant".
     **The same fake page could show the real push number,** so number matching doesn't stop this either (general).
   - _Example:_

     ```text
     real   login.shop.example
     fake   login.shop-example.com
     code     relayed ✗
     passkey  bound to real ✓
     ```

   - _Everyday example:_ a fake cash machine that reads your card and your PIN, and passes them to the real one.
   - _Terms:_ Adversary in the middle

### Approve, approve, approve (branches from step 4)

This scenario has one step.

1. **Buzz at 2 a.m.**
   - _Scene:_ the stranger has Kai's password (at the Stranger's browser: "Kai's password, leaked"). Before number matching, Staff Login only asked "Approve?". At 2 a.m., Kai's phone buzzes, again and again (amber, at Kai's phone: "approve? ×6"). Half asleep, he taps Approve to make it stop (red, at the Stranger's browser: "signed in as Kai"). With number matching, the phone asks for the number shown on the sign-in page
     (at Kai's phone: "type the number shown"), which only the stranger can see. Kai taps "This wasn't me" (at Kai's phone: "wasn't me: reported"), and Staff Login stops the prompts and locks the password (at Staff Login: "prompts stopped · locked").
   - _Beginner:_ Someone who heard the password keeps ringing Kai's badge in the middle of the night. Buzz, buzz, buzz! Kai is so sleepy that he presses yes, just to make it stop. Now the badge asks for a number that's written on the door, and Kai isn't at the door. So he presses “That's not me!”.
   - _Advanced:_ **MFA fatigue:** NIST describes attackers who send many requests, hoping one is approved "to eliminate the annoyance", and no longer accepts plain approval. **Number matching** moves a secret between the channels, which a sleepy tap can't. **Limit pushes** since the last successful sign-in (NIST, SHOULD). **"This wasn't me"** should end the attempt, lock the password and alert security,
     because the password is clearly known (OWASP: notify the person of failed second factors) (general).
   - _Example:_

     ```text
     02:03  approve?  ignored
     02:04  approve?  ignored
     …
     02:09  approve?  approved ✗
     ```

   - _Everyday example:_ a doorbell that rings until you open the door just to make it stop.
   - _Terms:_ MFA fatigue

---

## Components

### Kai's browser (client)

- **Purpose:**
  - _Beginner:_ Kai at the treehouse door.
  - _Advanced:_ the sign-in page: password, code field, passkey autofill. Shows the number for number matching, and passes challenges to the phone for passkeys.
- **Technologies:** any modern browser; a Next.js sign-in page using WebAuthn.

### Kai's phone (mobile)

- **Purpose:**
  - _Beginner:_ Kai's club badge.
  - _Advanced:_ the "something you have": an authenticator app (TOTP), push approvals, and a passkey. Unlocked by Kai's fingerprint or face, which never leaves the phone.
- **Technologies:** iOS and Android passkeys, Google Authenticator, Microsoft Authenticator, security keys such as YubiKey.

### Staff Login (identity)

- **Purpose:**
  - _Beginner:_ the doorkeeper, who checks every proof.
  - _Advanced:_ the verifier. Checks passwords, codes, push answers and passkey signatures, limits attempts, asks again before sensitive actions, and runs recovery.
- **Technologies:** Microsoft Entra ID, Okta, Google Workspace, Keycloak, Auth0; or a library such as SimpleWebAuthn in your own app.

### Factor store (database)

- **Purpose:**
  - _Beginner:_ the doorkeeper's locked notebook.
  - _Advanced:_ TOTP secrets (encrypted), passkeys' public keys and IDs, hashed recovery codes, and the list of each person's factors.
- **Technologies:** the identity provider's own store; PostgreSQL with encrypted columns.

### Stranger's browser (client)

- **Purpose:**
  - _Beginner:_ someone who heard Kai's password.
  - _Advanced:_ an attacker with a leaked password, trying it at Staff Login. Shown only in step 1 and in "Approve, approve, approve".
- **Technologies:** any browser.

### Look-alike site (service)

- **Purpose:**
  - _Beginner:_ the pretend treehouse.
  - _Advanced:_ a phishing page that relays what Kai types to the real Staff Login. Shown only in "The look-alike page".
- **Technologies:** illustrative only.

## Glossary (all terms used above)

Account recovery · Adversary in the middle · Authentication assurance level · Authentication factor · Conditional mediation · Credential stuffing · MFA fatigue · Multi-factor authentication · Number matching · Passkey · Phishing-resistant · Push approval · Rate limiting · Recovery code · Shared secret · Single-factor authentication · Step-up authentication · TOTP

## Review

1. **All the planned sources were downloaded.** Points marked _(general)_: a fake page can show the real push number (step 4 and the first scenario), "remember this device" (step 6), `inputmode="numeric"` and the accessibility points (step 8), and locking the password after "This wasn't me" (second scenario). _Recommended: keep them._

2. **Illustrative values:** the code 287 082 (it's RFC 6238's test secret at 59 seconds, cut to 6 digits), the number 47, the times, the 10 recovery codes, the attempt limit of 5 and the one-minute pause, "×6" prompts, and the fake address. _Recommended._

3. **The treehouse club runs through all the steps:** the password is the club password, the phone is the club badge, the fingerprint is the doorkeeper knowing your face, the passkey is a stamp that only works on the real door, and recovery codes are spare secret words. _Recommended._

4. **The fake address** `login.shop-example.com` is shown in step 5 and the first scenario, to make origin binding concrete. `shop-example.com` is an illustrative name, not a real site we point at. _Recommended._

5. **SMS is one bullet in step 3,** with NIST's "restricted" and OWASP's reasons. No scenario. _Recommended._

6. **Push before number matching** appears only in the second scenario, as the old way. The main path shows number matching, as NIST now requires. _Recommended._

7. **The stranger and the look-alike site** are drawn only while they act: step 1 and the second scenario for the stranger, the first scenario for the site. _Recommended._

8. **The front end** gets its own step (8), plus passkey code in step 5. Code is trimmed: no types, no error handling. _Recommended._

9. **What trying things out confirmed:** the TOTP steps, the truncation and the 30-second window all match RFC 6238's table, and the same code repeats within a window (so "only once" has to be enforced by the server, not by the code). _Recommended: say so in step 3, as written._

10. **Not covered** (one line at most, or not at all): HOTP counters in detail, smart cards and client certificates, attestation, risk-based or adaptive MFA, MFA for APIs and machines, passwordless email links, and FIDO2 hardware details. _Recommended._

## Changes made while building

- **The Stranger's browser and the Look-alike site are always drawn,** dimmed when not in focus. Only their wires are hidden until used, as in the OpenID Connect module, because the engine hides wires, not parts. Every step frames all six parts, so the camera never jumps.
- **The parts keep their English names in Sinhala,** as in the other modules. The panel calls the phone a "Phone" and the look-alike site a "Phishing site".
- **Some Advanced bullets were reworded,** because the panel puts a colon after each heading. For example, "A password is "something you know": (NIST), and…" now reads "…: NIST's words, and anyone who learns it knows it too."
- **Step 1's example is plain text,** because it shows two responses side by side, which isn't a real HTTP exchange.
- **Three Sinhala badges were shortened** to fit 24 characters, for example "Kai's password, leaked" became "Kai ගේ password leak".
- **"approve? ×6" counts up** from 1 to 6 as the prompts arrive, using the badge count.
