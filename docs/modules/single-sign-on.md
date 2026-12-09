# Module script: Single Sign-On (SSO), one wristband for every ride

- **Status:** Script approved (2026-12-09) and built (2026-12-09), Phase 7.
- **Plan approved** 2026-12-09, with downloads allowed:
  - workforce SSO: Kai and two of the shop's staff apps, not customers;
  - the analogy: a festival wristband;
  - one OIDC app (Orders admin) and one SAML app (Stock app), with one identity provider (Staff Login);
  - two scenarios: "The ticket for another ride" and "The leaver's open tab";
  - five parts, with the Staff directory;
  - content only, so the shorter browser test set.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the
  technical detail with a worked example.
- It follows OpenID Connect (the code flow, ID token checks and signing out of one app are there, and get one line each here) and the access-control modules, with the same staff: Kai, a helper, and Mia, the manager. It leads into Multi-Factor Authentication.
- **Fact check (2026-12-09)**, against sources saved in `.playwright-mcp/sso-facts/`:
  - **OASIS SAML 2.0:** Core (§2.5.1.4 audience; status `PartialLogout`), Profiles (§4.1 Web Browser SSO: §4.1.4.2 response, §4.1.4.3 processing rules, §4.1.4.5 replay, §4.1.5 unsolicited responses; §4.4 Single Logout), Bindings (HTTP-Redirect, HTTP-POST, RelayState).
  - **OWASP:** SAML Security Cheat Sheet (validation list, signature wrapping, unsolicited responses).
  - **NIST SP 800-63C-4** (July 2025), _Federation and Assertions_: "sometimes known as single sign-on", §4.7 sessions and reauthentication, account termination and provisioning.
  - **OpenID Connect:** Core (`prompt`, `max_age`, `auth_time`), Back-Channel Logout, Front-Channel Logout (third-party content), RP-Initiated Logout; the OIDC module's saved texts.
  - **SCIM:** RFC 7643 (the `active` attribute) and RFC 7644 (`PATCH`, `DELETE`).
  - **MDN:** third-party cookies, and the FedCM API.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

---

## Learning objectives

After this module, the learner can:

1. Say what SSO solves: one sign-in, at one identity provider, for many apps.
2. Explain why the second app needs no password: the provider keeps a session of its own.
3. Tell SAML and OIDC apart, and say what each one sends and where.
4. List what an app must check before it trusts an assertion.
5. Explain why the provider's session and each app's session have their own clocks, and how to ask for a fresh sign-in.
6. Sign someone out everywhere, and take a leaver's access away in every app.
7. Name the price of SSO: one sign-in opens everything, and one outage stops every new sign-in.

## The running example

| Thing        | Value (illustrative)                                                                    |
| ------------ | --------------------------------------------------------------------------------------- |
| Kai          | a **helper**, signs in at 9:00                                                          |
| Mia          | the **manager**. Named only: she disables Kai's account in "The leaver's open tab"      |
| Staff Login  | the shop's identity provider. Its session lasts **8 hours**                             |
| Orders admin | speaks **OIDC**. Its session lasts **1 hour**                                           |
| Stock app    | speaks **SAML**. Its session lasts **12 hours**                                         |
| Payroll      | a third app, named only (scenario "The ticket for another ride")                        |
| In the story | Staff Login = the festival's front gate, sign-in = the wristband, app session = a stamp |

## The scene

| Part            | Shape    | Label           | Role                                                                 |
| --------------- | -------- | --------------- | -------------------------------------------------------------------- |
| Kai's browser   | client   | Kai's browser   | Carries every redirect, and the SAML assertion                       |
| Orders admin    | service  | Orders admin    | An OIDC app (**Relying Party**)                                      |
| Stock app       | service  | Stock app       | A SAML app (**Service Provider**). Label below                       |
| Staff Login     | identity | Staff Login     | The **identity provider**: one sign-in and one session for every app |
| Staff directory | database | Staff directory | Who works here, and in which apps. Leaving starts here               |

**Wires:** Kai's browser → Orders admin, → Stock app and → Staff Login (the redirects); Orders admin → Staff Login and Stock app → Staff Login (server to server); Staff Login → Staff directory. All six are always drawn.

**What you can see:** OIDC and SAML take different roads. Orders admin gets a code through the browser, then fetches its tokens over its own wire to Staff Login. Stock app gets the whole signed assertion through the browser.

**Layout** (look-dev screenshots: `.playwright-mcp/sso/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): Kai on the left; Orders admin above and Stock app below, in the middle; Staff Login on the right, and the Staff directory behind it. The Kai → Staff Login wire runs between the two apps, so Stock app's label sits below it. No wires cross, and nothing overlaps in either theme.

**No engine change and no new shapes:** packets, statuses and badges.

---

## Chapter 1: One sign-in, many apps

### Step 1. A password for every app

**Scene:** before SSO, each app has its own sign-in and its own list of users (at Orders admin and at the Stock app: "own login, own users"). Kai has a password for each (at Kai's browser: "3 apps, 3 passwords"). Ravi left last month. Orders admin removed him, but nobody told the Stock app (amber, at the Stock app: "Ravi left: still a user").

#### Beginner

> At a festival without wristbands, every ride has its own ticket booth. You show who you are at the swings, again at the slide, again at the carousel. You have a pile of tickets in your pocket. And when someone goes home, every booth has to remember to throw their ticket away. One booth always forgets.

> **Like in real life:** a bunch of keys for every door at work, and one of them still opens the door at your old job.

#### Advanced

> - **Every app keeps its own passwords:** many passwords for each person, and the same password reused across apps (general).
> - **Every app is one more place to attack,** and one more password reset for the help desk (general).
> - **Leavers are missed:** an account left behind in one app keeps working. NIST: when an account ends at the provider, it should be ended at every app too.
> - **Federation** lets one person use many apps "without the need to hold or maintain separate authenticators at each" one. NIST: this "is sometimes known as single sign-on".

> **Example:**
>
> ```text
> Orders admin  kai / ••••••• (1)
> Stock app     kai / ••••••• (2)
> Payroll       kai / ••••••• (3)
> Ravi left:    removed in 1 of 3
> ```

**Terms:** Password reuse · Orphaned account

### Step 2. One front desk

**Scene:** Orders admin sends Kai to Staff Login. Staff Login checks the directory (at the Staff directory: "Kai: active staff") and Kai types his password, once (at Staff Login: "password ✓ at 9:00"). Staff Login keeps a session of its own (at Staff Login: "Kai: session, 8 h"). It sends Kai back with a code, and Orders admin swaps the code for tokens over its own wire (at Orders admin: "Kai signed in · 1 h").

#### Beginner

> Now the festival has one front gate. You show who you are there, once, and you get a wristband. The swings don't ask who you are any more. They send you to the gate, the gate sees you, and the swings let you on.

> **Like in real life:** a hotel reception checks your ID once and gives you a key card for your room, the gym and the pool.

#### Advanced

> - **Identity provider (IdP):** the one place that signs people in. Apps trust it instead of keeping passwords. OIDC calls it the OpenID Provider.
> - **Relying Party (OIDC) or Service Provider (SAML):** each app that trusts it.
> - **Two sessions start:** one at Staff Login, kept with its own cookie, and one at Orders admin. NIST: the app "manages its sessions separately from any sessions at the IdP".
> - **The OIDC flow is the one from the OpenID Connect module:** redirect, sign in, code, tokens, ID token checks.
> - **The directory is the source:** Staff Login asks it who works here and which apps they may use.

> **Example:**
>
> ```http
> HTTP/1.1 302 Found
> Location: https://login.shop.example/authorize
>   ?client_id=orders-admin
>   &response_type=code
>   &scope=openid
> ```

**Terms:** Identity provider · Relying party · Identity provider session

### Step 3. The second app, no password

**Scene:** at 9:20, Kai opens the Stock app. It sends him to Staff Login. Staff Login finds its session (at Staff Login: "session found: no prompt"), and sends him straight back with a signed assertion. The Stock app starts its own session (at the Stock app: "Kai signed in · 12 h"). Kai never typed anything (at Kai's browser: "no password typed ✓").

#### Beginner

> You walk to the slide. The slide sends you to the front gate. But the gate sees your wristband at once, and waves you through. You're back at the slide before you know it. You didn't show anything again. That's single sign-on.

> **Like in real life:** showing your wristband at every ride, instead of your passport.

#### Advanced

> - **This is the moment that makes it "single" sign-on:** the provider's session answers the second app without asking Kai again.
> - **Each app still gets its own proof** (an assertion or an ID token) and starts its own session. NIST: a new transaction during a valid provider session creates "a new and separate assertion".
> - **The provider says how old the sign-in is** (NIST). OIDC: `auth_time` in the ID token. SAML: `AuthnInstant`.
> - **Without a session,** the provider would show its sign-in page. OIDC's `prompt=none` asks it never to: it answers `login_required` instead.

> **Example:**
>
> ```text
> 9:00  Orders admin  password typed
> 9:20  Stock app     session found
>                     no password
> ```

**Terms:** Single sign-on

---

## Chapter 2: How apps trust the desk

### Step 4. Two languages: SAML and OIDC

**Scene:** the same front desk, two ways of talking (at Staff Login: "same desk, two languages"). Orders admin gets a code through the browser and fetches its tokens over its own wire (at Orders admin: "tokens by back channel"). The Stock app gets the whole signed XML through the browser, posted in a form (at the Stock app: "assertion via browser").

#### Beginner

> Some rides read the wristband with a scanner. Others look at a stamp on your hand. Both trust the same front gate. They just check it in different ways.

> **Like in real life:** one passport, read by a machine at one airport and by a person at another.

#### Advanced

> - **SAML 2.0** (2005) is signed XML. The app's request (`AuthnRequest`) goes by redirect, squeezed into the URL. The answer (`Response` with an `Assertion`) comes back through the browser in a form that posts itself (Bindings).
> - **The assertion says who and how:** the issuer, the subject, when and how they signed in (`AuthnStatement`), and attributes. With the POST binding, the assertions "MUST be signed" (Profiles).
> - **OIDC** is JSON over OAuth 2.0. Only a short code goes through the browser, and the tokens come over the app's own connection.
> - **Where each fits:** SAML is everywhere in older company apps. OIDC suits newer apps, single-page apps and mobile apps. Most identity providers speak both (general).

> **Example:**
>
> ```text
> <samlp:Response
>   InResponseTo="_req_4f1a">
>  <saml:Assertion ID="_a7c2">
>   <saml:Issuer>
>    https://login.shop.example
>   </saml:Issuer>
>   <ds:Signature>…</ds:Signature>
>   <saml:Subject>kai@…</saml:Subject>
>   …
> ```

**Terms:** SAML · Assertion

### Step 5. Checking the proof

**Scene:** the Stock app checks the assertion before it trusts it, one thing after another (at the Stock app: "signature ✓ · issuer ✓", then "audience ✓ · recipient ✓", then "in time ✓ · new ID ✓"). Later, Kai presses Back, and the browser posts the same form again. The Stock app has seen that assertion's ID before (amber, at the Stock app: "ID seen before: refused"). It sends Kai through Staff Login once more, without a password (at Kai's browser: "signed in again ✓").

#### Beginner

> Before the slide lets you on, it looks closely at your wristband. Is it really from this festival? Is it a slide wristband, not a pony-ride one? Is it from today? Has anyone used it before? Only if everything is right, you may slide.

> **Like in real life:** a cashier who holds a banknote up to the light, checks it's the right currency, and makes sure it isn't a photocopy.

#### Advanced

> - **What a SAML app must check** (Profiles §4.1.4.3):
>   - the signature;
>   - `Recipient` is its own assertion consumer URL;
>   - `NotOnOrAfter` hasn't passed;
>   - `InResponseTo` matches its request.
> - **The Audience must name this app** (Profiles §4.1.4.2, Core §2.5.1.4). OWASP adds: check that `Destination` is exactly this app's address.
> - **Once only:** the app keeps the IDs it has used until they would expire anyway, so a bearer assertion can't be replayed (Profiles §4.1.4.5).
> - **Signature wrapping:** check that the signature covers the very assertion you read, and use the provider's key that you stored, not one sent in the message (OWASP).
> - **Unsolicited responses** (IdP-initiated sign-in) have no request to match, so there's no `InResponseTo` (Profiles §4.1.5). OWASP calls them "inherently less secure": turn them off if you can.
> - **OIDC has the same checks** under other names: `iss`, `aud`, `exp`, `nonce` (OpenID Connect module).

> **Example:**
>
> ```text
> signature   Staff Login's key ✓
> Audience    stock-app ✓
> Recipient   …/saml/acs ✓
> NotOnOrAfter 9:25 > 9:20 ✓
> ID _a7c2    not used before ✓
> ```

**Terms:** Signature check · Assertion replay

### Step 6. Three sessions, three clocks

**Scene:** at 10:05, Orders admin's one-hour session has run out (at Orders admin: "session ended at 10:00"). Kai clicks, goes to Staff Login and comes straight back, still without a password (at Kai's browser: "back on the same page"). Then he wants to pay a refund out, which Orders admin treats as sensitive. It asks for a fresh sign-in (at Staff Login: "fresh sign-in asked"). Kai types his password (at Staff Login: "password ✓ at 10:06"), and Orders admin checks the time (at Orders admin: "signed in at 10:06 ✓").

#### Beginner

> Your wristband lasts all day. But the stamp from the slide fades after an hour. When it's gone, the slide sends you to the gate again, the gate sees your wristband, and you get a new stamp. And for the big roller coaster, the gate checks your face again, even with a wristband. Just to be sure.

> **Like in real life:** a building pass that works all day, but the bank vault asks for your code every time.

#### Advanced

> - **Three clocks:** the provider's session, each app's session, and the assertion's short validity window. They're "independent" (NIST §4.7).
> - **The app's session usually lasts much longer** than the assertion (NIST). Choose its length per app.
> - **When an app's session ends,** it goes back to the provider. If the provider's session is still alive, nothing is asked.
> - **Fresh sign-in:** OIDC's `max_age` or `prompt=login`, then check `auth_time`. SAML's `ForceAuthn`. NIST: the app may ask for a maximum time since the last sign-in.
> - **Keep the place:** remember where Kai was. OIDC uses `state`. SAML uses `RelayState`, which must be no longer than 80 bytes (Bindings), so store a short key, not the address.
> - **Silent renewal in a hidden iframe** needs the provider's cookie in a third-party frame. Firefox and Safari keep such cookies apart or block them by default (MDN). Use a top-level redirect, or a backend that renews tokens (OAuth 2.0 module). FedCM is a new browser API for sign-in without third-party cookies (MDN).

> **Example:**
>
> ```http
> GET /authorize?client_id=orders-admin
>   &response_type=code&scope=openid
>   &max_age=0&state=k7Qx… HTTP/1.1
> Host: login.shop.example
> ```

**Terms:** Session lifetime · Reauthentication · Relay state

---

## Chapter 3: Leaving, and the risks

### Step 7. Signing out everywhere

**Scene:** Kai signs out of Orders admin. It ends its own session (at Orders admin: "session ended") and sends him to Staff Login, which ends its session too (at Staff Login: "session ended"). Then Staff Login tells the Stock app (at the Stock app: "logout request ✓") and counts the answers (at Staff Login: "2 of 2 apps signed out"). Kai is signed out everywhere (at Kai's browser: "signed out everywhere").

#### Beginner

> When you go home, the front gate cuts your wristband. Then it phones every ride you went on: “Kai has gone home, wash off his stamp!” Only then is Kai really gone from the whole festival.

> **Like in real life:** handing in your hotel key card, which also stops it working at the gym and the pool.

#### Advanced

> - **Ending one session ends no other:** "the IdP terminating the subscriber's session at the IdP will not necessarily terminate any sessions" at the apps (NIST §4.7).
> - **The provider is the session authority,** and the apps are the participants. SAML's Single Logout asks it to end the session at every participant (Profiles §4.4).
> - **SAML Single Logout** can go through the browser, from app to app, or server to server. When one app doesn't answer, the result is `PartialLogout` (Core).
> - **OIDC back-channel logout:** the provider posts a signed logout token to each app's server (OpenID Connect module). It doesn't need the browser.
> - **Front-channel logout** loads each app in a hidden iframe, which blocked third-party cookies can break. The specification suggests telling the user when it fails (Front-Channel Logout).
> - **Front end:** after signing out, clear what the page keeps (caches, local storage), and show which apps were signed out (general).

> **Example:**
>
> ```text
> <samlp:LogoutRequest ID="_lo_91"
>   NotOnOrAfter="…">
>  <saml:NameID>kai@…</saml:NameID>
>  <samlp:SessionIndex>
>   _s_77
>  </samlp:SessionIndex>
> </samlp:LogoutRequest>
> ```

**Terms:** Single logout · Back-channel logout

### Step 8. One key to everything

**Scene:** one sign-in now opens every app (amber, at Staff Login: "1 sign-in = every app"). So Staff Login asks for more than a password (at Staff Login: "password + passkey"). Then Staff Login is down for 20 minutes (red, at Staff Login: "down for 20 min"). The Stock app's open session still works (at the Stock app: "session still works"), but Orders admin can't sign anyone in (amber, at Orders admin: "new sign-in: can't").

#### Beginner

> The wristband opens every ride. So if someone steals it, they can go on every ride too! That's why the gate checks extra carefully when it gives you one. And if the gate is closed for a while? Kids who already have a stamp can keep riding. New kids have to wait.

> **Like in real life:** a master key. Very handy, and very important not to lose.

#### Advanced

> - **One account opens every app,** so stealing it is worth more. Protect the sign-in at the provider with strong multi-factor authentication, ideally phishing-resistant, such as passkeys (Multi-Factor Authentication module) (general).
> - **One place for policy:** MFA, blocked accounts and sign-in logs live at the provider, not in every app. That's also SSO's strength (general).
> - **A single point of failure:** when the provider is down, no one can start a new session. Sessions already open keep working, because they're separate (NIST §4.7).
> - **Break-glass accounts:** one or two emergency administrator accounts that don't depend on the provider, locked away and watched (general).
> - **Watch the provider:** its sign-in logs show strange sign-ins across all apps at once (general).

> **Example:**
>
> ```text
> Staff Login down  10:30–10:50
> Stock app   open session ✓
> Orders      new sign-in ✗
> admin       break-glass ✓
> ```

**Terms:** Single point of failure · Break-glass account

---

## Scenarios

### The ticket for another ride (branches from step 5)

This scenario has one step.

1. **Made for Payroll.**
   - _Scene:_ Kai may use Payroll, but no longer the Stock app (at the Staff directory: "Kai: no Stock app"), so Staff Login won't make him a Stock app assertion. But his browser still holds one made for Payroll, signed by Staff Login, and it's posted to the Stock app (at Kai's browser: "Payroll assertion"). The Stock app checks only the signature
     (at the Stock app: "signature ✓ … that's all"), and lets him in (red, at the Stock app: "in with Payroll's ticket"). The team adds the missing checks (at the Stock app: "audience: Payroll ✗"), and the answer is no (amber, at Kai's browser: "403: not for this app").
   - _Beginner:_ Kai has a wristband for the pony ride, not for the slide. The slide only checks that it's a real festival wristband, and lets him on. Oops! Now the slide reads which ride the wristband is for.
   - _Advanced:_ **A real signature isn't enough.** Staff Login signs assertions for every app, so the signature only proves who made it. **The Audience says who it's for:** it "MUST" name the app (Profiles §4.1.4.2), and the condition is valid only if the app is in it (Core §2.5.1.4). **Check `Destination` and `Recipient` too:** OWASP says this "prevents cross-SP assertion replay".
     **Use a library** that runs every check, and test it with an assertion for another app (general).
   - _Example:_

     ```text
     Audience  payroll
     expected  stock-app
     → refuse
     ```

   - _Everyday example:_ a cinema ticket for screen 2, used at screen 5, because nobody reads the screen number.
   - _Terms:_ Audience restriction

### The leaver's open tab (branches from step 7)

This scenario has one step.

1. **The last day.**
   - _Scene:_ it's Kai's last day. Mia disables his account (at the Staff directory: "Kai: disabled"), and Staff Login refuses him from now on (at Staff Login: "Kai: can't sign in"). But his Stock app tab is still open, and that session lasts 12 hours (at the Stock app: "session: 9 h left"). He changes a stock count (red, at the Stock app: "leaver changed stock"). The team connects
     the apps: Staff Login now tells them when someone leaves (at the Stock app: "Kai: deactivated"), the session ends, and Kai's next click is refused (amber, at Kai's browser: "401: signed out").
   - _Beginner:_ Kai goes home for good, and the gate cuts his wristband. But his stamp at the slide is still fresh! He slides one more time. So now the gate phones every ride when someone leaves, and the stamp gets washed off at once.
   - _Advanced:_ **Disabling the account at the provider stops new sign-ins only.** Sessions already open keep going (NIST §4.7). **NIST: the provider "SHOULD signal" the apps** when an account ends, through shared signals or a provisioning API, and the apps "SHALL" act on it. **SCIM** is that API: `PATCH` with `active: false` suspends the user, and `DELETE` removes them (RFC 7643, 7644).
     **When an app hears it,** it ends that user's sessions. **Also:** shorter app sessions, and back-channel logout (step 7).
   - _Example:_

     ```http
     PATCH /scim/v2/Users/kai-2819 HTTP/1.1
     Content-Type: application/scim+json

     { "Operations": [{
         "op": "replace",
         "value": { "active": false } }] }
     ```

   - _Everyday example:_ a door code that's changed on someone's last day, not a month later.
   - _Terms:_ Deprovisioning · SCIM

---

## Components

### Kai's browser (client)

- **Purpose:**
  - _Beginner:_ Kai, with his wristband.
  - _Advanced:_ carries every redirect, the OIDC code and the SAML form post, and holds the provider's session cookie. It never decides anything.
- **Technologies:** any modern browser; Next.js admin apps.

### Orders admin (service)

- **Purpose:**
  - _Beginner:_ a ride that scans the wristband.
  - _Advanced:_ an OIDC Relying Party. Gets a code through the browser, fetches tokens over its own connection, checks the ID token, and keeps a one-hour session. Asks for a fresh sign-in before paying refunds out.
- **Technologies:** Next.js with an OIDC library (Auth.js, openid-client).

### Stock app (service)

- **Purpose:**
  - _Beginner:_ a ride that looks at the stamp.
  - _Advanced:_ a SAML Service Provider. Gets a signed assertion posted through the browser, checks signature, Audience, Recipient, time and ID, and keeps a 12-hour session.
- **Technologies:** an older Java or .NET app with a SAML library; Spring Security SAML, ITfoxtec, or a SAML proxy in front.

### Staff Login (identity)

- **Purpose:**
  - _Beginner:_ the festival's front gate, which hands out the wristbands.
  - _Advanced:_ the identity provider. Signs people in, keeps its own session, issues assertions and ID tokens, coordinates signing out, and tells apps when someone leaves. Speaks SAML and OIDC.
- **Technologies:** Microsoft Entra ID, Okta, Google Workspace, Keycloak, Auth0.

### Staff directory (database)

- **Purpose:**
  - _Beginner:_ the list of everyone who works at the festival.
  - _Advanced:_ who works here, whether their account is active, and which apps they may use. Joining and leaving start here.
- **Technologies:** Active Directory, an LDAP directory, the HR system, the identity provider's own directory.

## Glossary (all terms used above)

Assertion · Assertion replay · Audience restriction · Back-channel logout · Break-glass account · Deprovisioning · Identity provider · Identity provider session · Orphaned account · Password reuse · Reauthentication · Relay state · Relying party · SAML · SCIM · Session lifetime · Signature check · Single logout · Single point of failure · Single sign-on

## Review

1. **All the planned sources were downloaded.** Points marked _(general)_: password reuse and help-desk resets (step 1), where SAML and OIDC each fit (step 4), clearing the page after signing out (step 7), and in step 8 phishing-resistant MFA, one place for policy, break-glass accounts and watching the logs. Also "use a library" in the first scenario. _Recommended: keep them._

2. **Illustrative values:** the session lengths (8 h, 1 h, 12 h), the times, the IDs in the examples, the 20-minute outage, and Ravi's and Kai's leaving. The lengths were chosen to make the story work: the Stock app's long session is what lets the leaver in. _Recommended._

3. **The festival wristband runs through all the steps:** the front gate is Staff Login, the wristband is its session, each ride's stamp is an app's session, and the pony ride is Payroll. _Recommended._

4. **One OIDC app and one SAML app,** side by side, so the two roads are visible: a code through the browser and tokens over the app's own wire, against the whole assertion through the browser. _Recommended._

5. **OIDC isn't taught again.** The code flow, ID token checks and signing out of one app get one line each, with a pointer to the OpenID Connect module. _Recommended._

6. **SAML XML is trimmed** to the parts that matter, with `…` for the rest. Real responses are many times longer. _Recommended._

7. **Step 5's replay uses the Back button,** an everyday cause, instead of an attacker. Signature wrapping is one line of advice, with no example. _Recommended._

8. **The first scenario's assertion for Payroll** is posted to the Stock app without any attack code: the scene says only that it "is posted". The lesson is the missing Audience check. _Recommended._

9. **Front-end points** are spread over the steps: keeping Kai's place (`state`, `RelayState`), silent renewal and third-party cookies, FedCM in one line, and clearing the page after signing out. _Recommended._

10. **Not covered** (one line at most, or not at all): Kerberos and Windows sign-in, WS-Federation, CAS, SAML metadata and key rollover, attribute mapping, just-in-time provisioning, the Shared Signals Framework, FedCM in detail, and cross-company federation. Small code liberties: XML, URLs and IDs are shortened. _Recommended._

## Changes made while building

- **The parts keep their English names in Sinhala,** as in the other modules. The panel names each part's type: Orders admin is a "Relying Party", the Stock app a "Service Provider".
- **Some Advanced bullets were reworded,** because the panel puts a colon after each heading. For example, "SAML 2.0: (2005) is signed XML" now reads "SAML 2.0 (2005): signed XML", and "The app's session usually lasts much longer" became "App sessions outlive assertions".
- **Step 5's nested list** became separate bullets, because the panel shows one level.
- **Three Sinhala badges were shortened** to fit 24 characters. "session found: no prompt" became "session හම්බුණා ✓" ("session found ✓").
